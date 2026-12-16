"""X-GO Studio: servidor local (só 127.0.0.1). Sem dependências: biblioteca padrão do Python.

    python 01-Ferramentas/30-Studio/01-servidor/servidor.py [--porta 4340] [--sem-abrir]

Serve o app (02-app), a API (05-docs/03-API.md) e as mídias do projeto (/midia/...), com Range para vídeo.
"""
from __future__ import annotations

import hashlib
import json
import mimetypes
import re
import sys
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

# Nenhum processo filho abre janela (bash.exe do enviar.remoto, ssh, ffmpeg, git, claude...).
# Exceção: o motor "janela", que pede CREATE_NEW_CONSOLE de propósito.
if sys.platform == "win32":
    import subprocess as _sp
    _popen_init = _sp.Popen.__init__

    def _popen_escondido(self, *a, **k):
        fl = k.get("creationflags", 0) or 0
        if not fl & 0x00000010:
            k["creationflags"] = fl | 0x08000000
        _popen_init(self, *a, **k)
    _sp.Popen.__init__ = _popen_escondido

sys.path.insert(0, str(Path(__file__).resolve().parent))
import nucleo as N
import extras as X  # noqa: E402
import agenda_ig as A  # noqa: E402
import contas as C  # noqa: E402

APP = N.STUDIO / "02-app"
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("video/mp4", ".mp4")


_pacotes: dict = {}


def _pacote(tipo: str) -> tuple[str, bytes]:
    """Junta os JS (ou CSS) do index.html, na mesma ordem, em 1 arquivo: 33 pedidos viram 2. Refeito quando algum muda."""
    html = (APP / "index.html").read_text(encoding="utf-8")
    exp = r'<script defer src="(js/[\w-]+\.js)"></script>' if tipo == "js" else r'<link rel="stylesheet" href="(css/[\w-]+\.css)">'
    arqs = [APP / a for a in re.findall(exp, html)]
    assin = "|".join(f"{a.name}{a.stat().st_mtime_ns}" for a in arqs)
    if _pacotes.get(tipo, ("",))[0] != assin:
        corpo = ("\n;\n" if tipo == "js" else "\n").join(f"/* {a.name} */\n" + a.read_text(encoding="utf-8-sig") for a in arqs).encode("utf-8")
        _pacotes[tipo] = (assin, hashlib.sha1(corpo).hexdigest()[:12], corpo)
    return _pacotes[tipo][1], _pacotes[tipo][2]


def _index() -> bytes:
    """index.html com os pacotes no lugar dos arquivos soltos (abrir com ?solto=1 usa os soltos, para depurar)."""
    html = (APP / "index.html").read_text(encoding="utf-8")
    for tipo, exp, tag in (("css", r'(?:<link rel="stylesheet" href="css/[\w-]+\.css">\s*)+', '<link rel="stylesheet" href="css/_pacote.css?v=%s">\n'),
                           ("js", r'(?:<script defer src="js/[\w-]+\.js"></script>\s*)+', '<script defer src="js/_pacote.js?v=%s"></script>\n')):
        html = re.sub(exp, lambda m, t=tag % _pacote(tipo)[0]: t, html, count=1)
    return html.encode("utf-8")


class Erro(Exception):
    def __init__(self, msg, cod=400):
        super().__init__(msg)
        self.cod = cod


class Studio(BaseHTTPRequestHandler):
    server_version = "XGOStudio/1.0"
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True  # cabeçalho + corpo saem juntos, sem esperar o ACK do Windows
    wbufsize = 64 * 1024

    def handle_one_request(self):
        try:
            super().handle_one_request()
        except ConnectionError:  # o navegador desistiu (trocou de tela): não é erro
            self.close_connection = True

    def log_message(self, fmt, *args):  # log curto
        if "/api/" in self.path and not self.path.startswith("/api/pedidos/"):
            sys.stderr.write("%s %s\n" % (self.command, self.path[:120]))

    # ------------------------------------------------ respostas
    def _json(self, dado, cod=200):
        corpo = json.dumps(dado, ensure_ascii=False).encode("utf-8")
        self.send_response(cod)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Cache-Control", "no-store")
        if cod >= 400 and self.command == "POST":
            self.close_connection = True
        if self.close_connection:
            self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(corpo)

    def _bytes(self, corpo: bytes, tipo: str, cache: str):
        self.send_response(200)
        self.send_header("Content-Type", tipo + "; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Cache-Control", cache)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(corpo)

    def _arquivo(self, p: Path, cache="no-store"):
        st = p.stat()
        tam = st.st_size
        etag = '"%x-%x"' % (int(st.st_mtime_ns), tam)
        if cache != "no-store" and self.headers.get("If-None-Match") == etag:  # nada mudou: 304 sem corpo
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        tipo = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
        if tipo.startswith("text/") or tipo in ("text/javascript", "application/json", "image/svg+xml"):
            tipo += "; charset=utf-8"
        rng = self.headers.get("Range")
        ini, fim = 0, tam - 1
        m = re.match(r"bytes=(\d*)-(\d*)", rng or "")
        if m and tam:
            if m.group(1):
                ini = int(m.group(1))
                fim = int(m.group(2)) if m.group(2) else tam - 1
            elif m.group(2):
                ini = max(0, tam - int(m.group(2)))
            fim = min(fim, tam - 1)
            if ini > fim:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{tam}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            self.send_response(206)
            self.send_header("Content-Range", f"bytes {ini}-{fim}/{tam}")
        else:
            self.send_response(200)
        n = fim - ini + 1
        self.send_header("Content-Type", tipo)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(n))
        self.send_header("Cache-Control", cache)
        if cache != "no-store":
            self.send_header("ETag", etag)
        self.end_headers()
        if self.command == "HEAD":
            return
        with p.open("rb") as fh:
            fh.seek(ini)
            while n > 0:
                bloco = fh.read(min(256 * 1024, n))
                if not bloco:
                    break
                try:
                    self.wfile.write(bloco)
                except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
                    return
                n -= len(bloco)

    # ------------------------------------------------ GET
    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        cam = unquote(u.path)
        try:
            if cam == "/api/miniatura":  # poster JPG de um vídeo (ffmpeg, cache)
                p = N.miniatura(q.get("u", ""))
                if not p:
                    raise Erro("sem miniatura", 404)
                return self._arquivo(p, "max-age=600, stale-while-revalidate=604800")  # aparece na hora e confere por trás
            if cam.startswith("/api/"):
                return self._json(self._get_api(cam[5:], q))
            if cam.startswith("/midia/"):
                _, _, raiz, rel = cam.split("/", 3) if cam.count("/") >= 3 else ("", "", "", "")
                p = N.caminho_midia(raiz, rel)
                if not p:
                    raise Erro("arquivo não encontrado", 404)
                return self._arquivo(p, "max-age=300" if p.suffix.lower() in (".mp4", ".webm", ".mov") else "max-age=300, stale-while-revalidate=604800")
            if cam in ("/", "/index.html", "") and "solto" not in q:
                return self._bytes(_index(), "text/html", "no-cache")
            if cam in ("/js/_pacote.js", "/css/_pacote.css"):
                t = cam.rsplit(".", 1)[1]
                return self._bytes(_pacote(t)[1], "text/javascript" if t == "js" else "text/css", "max-age=31536000, immutable")
            rel = "index.html" if cam in ("/", "") else cam.lstrip("/")
            p = (APP / rel).resolve()
            p.relative_to(APP.resolve())
            if not p.is_file():
                raise Erro("página não encontrada", 404)
            return self._arquivo(p, "no-cache")  # revalida por ETag: troca de tela/recarga sem rebaixar JS/CSS
        except Erro as e:
            self._json({"ok": False, "erro": str(e)}, e.cod)
        except ValueError:
            self._json({"ok": False, "erro": "caminho inválido"}, 400)
        except Exception as e:  # nunca derruba o servidor
            self._json({"ok": False, "erro": f"erro interno: {e}"}, 500)

    def _get_api(self, r, q):
        if r == "motores":
            return N.motores_estado()
        if r == "estado":
            return N.estado()
        if r == "estilos/validar":
            return N.validar_estilos()
        if r == "estilos":
            return N.estilos(q.get("grupo"), q.get("busca", ""), q.get("todos") == "1")
        if r.startswith("estilo/"):
            e = N.estilo(r[7:])
            if not e:
                raise Erro("estilo não encontrado", 404)
            return e
        if r == "projetos":
            return N.projetos(q.get("tipo", "todos"), q.get("tudo") == "1")
        if r.startswith("projeto/"):
            p = N.projeto(r[8:], q.get("tipo", "reels"))
            if not p:
                raise Erro("projeto não encontrado", 404)
            return p
        if r == "biblioteca":
            return N.biblioteca()
        if r == "skills":
            return N.skills()
        if r == "memoria":
            return N.memoria()
        if r.startswith("memoria/"):
            m = N.memoria(r[8:])
            if not m:
                raise Erro("memória não encontrada", 404)
            return m
        if r == "conexoes":
            return N.conexoes()
        if r == "config":
            return N.config()
        if r == "claude/conexao":
            return N.claude_conexao()
        if r == "agenda-ig/fila":
            return A.listar(q.get("tudo") == "1")
        if r == "agenda-ig/prontos":
            return A.prontos()
        if r == "agenda-ig/conta":
            return A.conta_ok()
        if r == "hermes/fila":
            return X.hermes_fila(q.get("tudo") == "1", q.get("forcar") == "1")
        if r == "redes":
            return X.redes_estado()
        if r == "contas":
            return C.estado()
        if r == "sistema":
            return X.sistema(q.get("forcar") == "1")
        if r == "pedidos":
            return N.listar_pedidos(q.get("status"))
        if r.startswith("pedidos/"):
            p = N.ler_pedido(r[8:])
            if not p:
                raise Erro("pedido não encontrado", 404)
            return p
        raise Erro("rota não existe", 404)

    # ------------------------------------------------ POST
    def do_POST(self):
        try:
            caminho = urlparse(self.path).path
            if caminho in ("/api/vida", "/api/vida/sai"):  # batida de vida: inofensiva, sendBeacon não manda header
                _vida_marcar(caminho.endswith("/sai"))
                self._json({"ok": True})
                return
            orig = self.headers.get("Origin")
            porta = self.server.server_address[1]
            if self.headers.get("X-Studio") != "1" or (orig and orig not in (f"http://127.0.0.1:{porta}", f"http://localhost:{porta}")):
                raise Erro("pedido recusado: só o próprio Studio pode enviar ações", 403)
            n = int(self.headers.get("Content-Length") or 0)
            if urlparse(self.path).path == "/api/upload":  # arquivo cru (vídeo/imagem) → 07-Video-Bruto/_inbox
                self._json(N.receber_arquivo(unquote(self.headers.get("X-Nome") or ""), n, self.rfile))
                return
            if n > 30_000_000:
                raise Erro("corpo grande demais", 413)
            corpo = json.loads(self.rfile.read(n) or b"{}") if n else {}
            self._json(self._post_api(unquote(urlparse(self.path).path)[5:], corpo))
        except Erro as e:
            self.close_connection = True  # corpo pode não ter sido lido: não reaproveita a conexão
            self._json({"ok": False, "erro": str(e)}, e.cod)
        except (ValueError, RuntimeError) as e:
            self._json({"ok": False, "erro": str(e)}, 400)
        except Exception as e:
            self.close_connection = True
            self._json({"ok": False, "erro": f"erro interno: {e}"}, 500)

    def _post_api(self, r, c):
        if r == "enviar":
            return N.enviar(c.get("aba", "studio"), c.get("prompt", ""), c.get("motor") or N.config()["motor"],
                            c.get("modelo") or N.config()["modelo"], c.get("estilo_id"), c.get("titulo"))
        if r == "chat":
            return N.enviar("chat", c.get("mensagem", ""), "fundo", c.get("modelo") or N.config()["modelo"],
                            titulo="Conversa: " + (c.get("mensagem", "")[:60]), sessao=c.get("sessao"))
        m = re.fullmatch(r"pedidos/([\w-]+)/terminal", r)
        if m:
            return N.abrir_terminal(m.group(1))
        m = re.fullmatch(r"pedidos/([\w-]+)/parar", r)
        if m:
            return N.parar(m.group(1))
        if r == "projeto/novo":
            return N.criar_projeto(c.get("estilo_id", ""), c.get("slug", ""))
        if r == "uso/eleven":
            return N.saldo_eleven()
        if r == "audiencia/instagram":
            return N.instagram()
        if r == "agenda":
            return N.agenda()
        if r == "imagem":
            return N.salvar_imagem(c.get("nome", "imagem"), c.get("png", ""))
        if r == "config":
            return N.config(c)
        if r == "abrir":
            return N.abrir_pasta(c.get("caminho", ""))
        m_c = re.fullmatch(r"contas/(\w+)/(salvar|testar|desconectar|religar|entrar)", r)
        if m_c:
            cid, ac = m_c.groups()
            return C.salvar(cid, c.get("valores") or {}) if ac == "salvar" else C.testar(cid, c.get("mensagem", True) is not False) if ac == "testar" else getattr(C, ac)(cid)
        if r == "memoria/nova":
            return X.mem_criar(c.get("titulo", ""), c.get("descricao", ""), c.get("tipo", ""), c.get("texto", ""))
        if r.startswith("memoria/") and r.endswith("/salvar"):
            return X.mem_salvar(unquote(r[8:-7]), c.get("texto", ""))
        if r.startswith("memoria/") and r.endswith("/apagar"):
            return X.mem_apagar(unquote(r[8:-7]))
        if r == "sistema/ritmo":
            return X.medir_ritmo()
        if r == "pedidos/limpar":
            return X.limpar_inbox(bool(c.get("so_finalizados")))
        m = re.fullmatch(r"pedidos/([\w-]+)/apagar", r)
        if m:
            return X.apagar_pedido(m.group(1))
        if r == "arquivo/excluir":
            return X.excluir_arquivo(c.get("area", ""), c.get("nome", ""))
        if r == "pasta/excluir":
            return X.excluir_pasta(c.get("nome", ""), c.get("tipo", "carrossel"))
        if r == "agenda-ig/acao":
            ac, iid = c.get("acao", ""), str(c.get("id") or "")
            if ac == "adicionar":
                return A.adicionar(c.get("arquivo", ""), c.get("quando", ""), c.get("modo") or "", c.get("legenda"))
            if ac == "plano":
                return A.conferir(iid, c.get("quando", ""), c.get("modo", ""))
            if ac == "agendar":
                return A.agendar(iid, c.get("quando", ""), c.get("modo", ""))
            if ac == "desagendar":
                return A.desagendar(iid)
            if ac == "descartar":
                return A.descartar(iid)
            if ac == "legenda":
                return A.mudar(iid, legenda=c.get("legenda", ""))
            if ac == "mudar":
                return A.mudar(iid, c.get("quando") or None, c.get("modo") or None, c.get("legenda"))
            raise ValueError("ação inválida")
        if r == "hermes/acao":
            return X.hermes_acao(c.get("acao", ""), c.get("id"), c.get("quando", ""), c.get("modo", ""), c.get("story"), c.get("legenda", ""))
        m = re.fullmatch(r"redes/(\w+)/(vincular|atualizar)", r)
        if m:
            return X.vincular(m.group(1)) if m.group(2) == "vincular" else X.atualizar_rede(m.group(1))
        if r == "desligar":
            N.desligar_motores()
            threading.Timer(0.3, N._servidor.shutdown).start()
            return {"ok": True}
        if r == "claude/conectar":
            return N.claude_conectar()
        if r == "claude/codigo":
            return N.claude_codigo(c.get("codigo", ""))
        if r == "claude/mcp":
            return N.mcp_saude()
        raise Erro("rota não existe", 404)


_vida = {"batida": 0.0, "sai": 0.0, "viu": False}
VIDA_SEM_BATIDA = 150.0  # s sem batida (alto: Chrome segura timers de aba escondida até 1/min); o fechamento real vem pelo "sai"
VIDA_APOS_SAI = 8.0      # s depois do "sai" sem nova batida (recarregar manda batida logo)


def _vida_marcar(sai: bool):
    import time
    agora = time.time()
    if sai:
        _vida["sai"] = agora
    else:
        _vida["batida"] = agora
        _vida["viu"] = True


def _vida_vigia():
    """Desliga tudo quando a janela do Studio fecha (só depois de ao menos 1 batida)."""
    import os
    import time
    while True:
        time.sleep(1)
        if not _vida["viu"]:
            continue
        agora = time.time()
        b, sai = _vida["batida"], _vida["sai"]
        if (agora - b > VIDA_SEM_BATIDA or (sai > b and agora - sai > VIDA_APOS_SAI)) and not A.tem_agendado():  # post agendado segura o servidor ligado
            try:
                N.desligar_motores()
                threading.Timer(0.3, N._servidor.shutdown).start()
            finally:
                time.sleep(1.5)
                os._exit(0)


class _Servidor(ThreadingHTTPServer):
    """Porta exclusiva: um segundo Studio não consegue abrir a mesma porta (no Windows o reuse deixaria)."""
    allow_reuse_address = False

    def server_bind(self):
        import socket
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


def main():
    if sys.stdout is None or sys.stderr is None:  # pythonw (sem janela): log em arquivo
        N.LOGS.mkdir(parents=True, exist_ok=True)
        log = open(N.LOGS / "servidor.log", "a", encoding="utf-8", buffering=1)
        sys.stdout = sys.stdout or log
        sys.stderr = sys.stderr or log
    porta = N.config()["porta"]
    if "--porta" in sys.argv:
        porta = int(sys.argv[sys.argv.index("--porta") + 1])
    url = f"http://127.0.0.1:{porta}/"
    try:  # porta ocupada = já está rodando: só abre o navegador (bind é instantâneo; testar conexão no Windows leva ~2 s)
        srv = _Servidor(("127.0.0.1", porta), Studio)
    except OSError:
        if "--sem-abrir" not in sys.argv:
            webbrowser.open(url)
        return
    N._servidor = srv
    srv.daemon_threads = True
    (N.DADOS / "servidor.url").write_text(url, encoding="utf-8")
    print(f"X-GO Studio no ar: {url}  (Ctrl+C para parar)", flush=True)
    N.atualizar_uso()
    N.iniciar_motores()  # deixa o Claude aquecido: pedido começa em segundos
    threading.Thread(target=_vida_vigia, daemon=True).start()
    A.iniciar()  # agendador da agenda própria (Instagram direto)
    threading.Thread(target=N.aquecer, daemon=True).start()
    threading.Thread(target=lambda: (N.provas(), X.sistema()), daemon=True).start()
    if "--sem-abrir" not in sys.argv and N.config().get("abrir_navegador", True):
        threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()  # porta já escuta: abre na hora
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        N.desligar_motores()


if __name__ == "__main__":
    main()
