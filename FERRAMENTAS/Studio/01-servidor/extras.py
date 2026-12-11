"""Extras do X-GO Studio: limpar Inbox, excluir carrossel (Lixeira), fila visual do Hermes e redes via Composio.

Segurança: nenhuma chave sai daqui (composio.key e hermes.json são lidos só pelo servidor). A fila do Hermes só muda por
ação explícita do dono no painel (agendar/desagendar/descartar/legenda); o servidor nunca publica sozinho.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path

import nucleo as N

# ---------------------------------------------------------------- Inbox: apagar um ou todos
_FIM = ("concluído", "concluido", "erro", "interrompido", "aguardando aprovação", "cancelado", "na fila")


def apagar_pedido(pid: str) -> dict:
    p = N.ler_pedido(pid, com_log=False)
    if not p:
        raise ValueError("pedido não encontrado")
    if p.get("status") == "rodando":
        N.parar(pid)
    for arq in N.PEDIDOS.glob(f"{pid}.*"):
        arq.unlink(missing_ok=True)
    for arq in N.LOGS.glob(f"{pid}*"):
        arq.unlink(missing_ok=True)
    return {"ok": True, "apagados": 1}


def limpar_inbox(so_finalizados: bool = False) -> dict:
    n = 0
    for p in N.listar_pedidos():
        if so_finalizados and p.get("status") in ("rodando", "na fila"):
            continue
        apagar_pedido(p["id"])
        n += 1
    return {"ok": True, "apagados": n}


# ---------------------------------------------------------------- excluir projeto/carrossel → Lixeira do Windows (dá para desfazer)
def excluir_pasta(nome: str, tipo: str = "carrossel") -> dict:
    base = N.MIDIA["carrosseis" if tipo == "carrossel" else "projetos"].resolve()
    alvo = (base / Path(nome or "").name).resolve()
    if alvo.parent != base or not alvo.is_dir() or not Path(nome or "").name:
        raise ValueError("pasta não encontrada")
    ps = ("Add-Type -AssemblyName Microsoft.VisualBasic; [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory("
          "$env:XG_ALVO, 'OnlyErrorDialogs', 'SendToRecycleBin')")
    r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps], env={**__import__("os").environ, "XG_ALVO": str(alvo)},
                       capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120, creationflags=N.NO_WINDOW)
    if alvo.exists():
        raise RuntimeError("não consegui mover para a Lixeira: " + (r.stderr.strip()[-200:] or "sem detalhe"))
    N._cache.pop("projetos", None)
    return {"ok": True, "lixeira": True, "pasta": alvo.name}


# ---------------------------------------------------------------- excluir arquivo (vídeo pronto, imagem, envio do novo reel) → Lixeira
def excluir_arquivo(area: str, nome: str) -> dict:
    bases = {"prontos": N.MIDIA["prontos"], "biblioteca": N.BIBLIO, "inbox": N.INBOX}
    if area not in bases:
        raise ValueError("área desconhecida")
    base = bases[area].resolve()
    rel = Path(str(nome or "").replace("\\", "/"))
    if area == "inbox":  # aceita o caminho que o upload devolveu (VIDEO BRUTO/_inbox/arquivo)
        rel = Path(rel.name)
    alvo = (base / rel).resolve()
    if not rel.name or base not in alvo.parents or not alvo.is_file():
        raise ValueError("arquivo não encontrado")
    ps = ("Add-Type -AssemblyName Microsoft.VisualBasic; [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile("
          "$env:XG_ALVO, 'OnlyErrorDialogs', 'SendToRecycleBin')")
    r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps], env={**__import__("os").environ, "XG_ALVO": str(alvo)},
                       capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120, creationflags=N.NO_WINDOW)
    if alvo.exists():
        raise RuntimeError("não consegui mover para a Lixeira: " + (r.stderr.strip()[-200:] or "sem detalhe"))
    for k in ("projetos", "provas", "prontos"):
        N._cache.pop(k, None)
    return {"ok": True, "lixeira": True, "arquivo": alvo.name}


# ---------------------------------------------------------------- fila do Hermes (visual)
_PONTE_FILA = r'''
import importlib, importlib.util, json, os, sys
from pathlib import Path
_p = Path(os.environ.get("HERMES_HOME") or Path.home() / ".hermes") / "plugins" / "instagram-autopilot"
_s = importlib.util.spec_from_file_location("instagram_autopilot", _p / "__init__.py", submodule_search_locations=[str(_p)])
_m = importlib.util.module_from_spec(_s); sys.modules["instagram_autopilot"] = _m; _s.loader.exec_module(_m)
fila = importlib.import_module("instagram_autopilot.fila")

def g(r, k):
    try:
        return r[k]
    except Exception:
        return None

def item(r):
    v = fila.view(r)
    v.update(slug=g(r, "slug"), capa=g(r, "capa_url") or "", previa=g(r, "previa_url") or "", legenda=g(r, "legenda") or "",
             modo_id=g(r, "modo"), publish_ts=g(r, "publish_at") or 0, sugestao_ts=g(r, "sugestao") or 0, tem_story=g(r, "story") not in (None, "", "[]"))
    return v

def main(a):
    ac = a["acao"]
    if ac == "listar":
        onde = "1=1" if a.get("tudo") else "status IN ('recebendo','aguardando','agendado','publicando','ajustar','erro','incerto')"
        return {"ok": True, "fila": [item(r) for r in fila._rows(onde)][-60:], "modos": fila.MODO_TEXTO}
    pid = int(a["id"])
    if ac == "plano":
        p = fila.plan(pid, a.get("quando"), a.get("modo"), a.get("story"))
        return {"ok": True, **p, "publica_em": fila.when(p["publish_at"])}
    if ac == "agendar":
        return {"ok": True, "post": item(fila.approve(pid, a.get("quando"), a.get("modo"), a.get("story")))}
    if ac == "desagendar":
        return {"ok": True, "post": item(fila.unschedule(pid))}
    if ac == "descartar":
        return {"ok": True, "post": item(fila.discard(pid))}
    if ac == "legenda":
        return {"ok": True, "post": item(fila.set_caption(pid, a["legenda"]))}
    return {"ok": False, "erro": "ação desconhecida"}

try:
    print(json.dumps(main(A), ensure_ascii=False, default=str))
except Exception as e:
    print(json.dumps({"ok": False, "erro": str(e)}, ensure_ascii=False))
'''
_ACOES_FILA = {"listar", "plano", "agendar", "desagendar", "descartar", "legenda"}


def _hermes(dados: dict) -> dict:
    sys.path.insert(0, str(N.BIN))
    import enviar  # noqa: E402  (usa a mesma conexão SSH do enviar.py; a chave fica só na memória)
    N.CACHE.mkdir(parents=True, exist_ok=True)
    arq = N.CACHE / f"ponte-fila-{uuid.uuid4().hex[:8]}.py"
    arq.write_text(f"import json\nA = json.loads({json.dumps(dados, ensure_ascii=False)!r})\n" + _PONTE_FILA, encoding="utf-8")
    try:
        saida = enviar.remoto("PYTHONIOENCODING=utf-8 LC_ALL=C.UTF-8 python3 -B -", arq)
        return json.loads(saida.strip().splitlines()[-1])
    except SystemExit as e:  # enviar.remoto encerra com mensagem amigável
        return {"ok": False, "erro": str(e.code or e)}
    finally:
        arq.unlink(missing_ok=True)


def hermes_fila(tudo: bool = False, forcar: bool = False) -> dict:
    if not (N.RAIZ / "00-SISTEMA" / "segredos" / "hermes.json").exists():
        return {"ok": False, "erro": "Hermes não configurado (falta 00-SISTEMA/segredos/hermes.json)", "fila": []}
    chave = "hermes_tudo" if tudo else "hermes"
    if forcar:
        N._cache.pop(chave, None)
    d = N.em_cache(chave, 45, lambda: _hermes({"acao": "listar", "tudo": tudo}))
    capas = N._prontos_por_slug()
    for it in d.get("fila") or []:  # capa local de reserva (miniatura do MP4 pronto)
        if not it.get("capa") and it.get("slug") in capas:
            it["capa_local"] = "/api/miniatura?u=" + urllib.request.quote(capas[it["slug"]], safe="")
    return d


def hermes_acao(acao: str, pid, quando: str = "", modo: str = "", story=None, legenda: str = "") -> dict:
    if acao not in _ACOES_FILA - {"listar"}:
        raise ValueError("ação inválida")
    d = {"acao": acao, "id": int(pid)}
    if quando:
        d["quando"] = str(quando)[:40]
    if modo:
        d["modo"] = str(modo)[:20]
    if story is not None:
        d["story"] = bool(story)
    if acao == "legenda":
        d["legenda"] = str(legenda)[:2200]
    r = _hermes(d)
    if acao != "plano":
        N._cache.pop("hermes", None)
        N._cache.pop("hermes_tudo", None)
    return r


# ---------------------------------------------------------------- redes (YouTube, LinkedIn, TikTok) via Composio
COMPOSIO = "https://backend.composio.dev/api/v3.1"
CHAVE_CX = N.RAIZ / "00-SISTEMA" / "segredos" / "composio.key"
ARQ_REDES = N.DADOS / "redes.json"
USUARIO = "xgo-studio-dono"
REDES = {
    "youtube": {"nome": "YouTube", "gerenciado": True, "stats": ("YOUTUBE_GET_CHANNEL_STATISTICS", {"mine": True, "part": "statistics"}),
                "campos": ("subscriberCount", "subscriber_count")},
    "linkedin": {"nome": "LinkedIn", "gerenciado": True, "stats": ("LINKEDIN_GET_MY_INFO", {}), "campos": ("followers", "follower_count", "firstDegreeSize")},
    "tiktok": {"nome": "TikTok", "gerenciado": False, "stats": ("TIKTOK_GET_USER_STATS", {"fields": ["follower_count", "following_count", "likes_count", "video_count"]}),
               "campos": ("follower_count",)},
}
GUIA_CHAVE = ("Crie uma conta grátis em platform.composio.dev, copie a API key (Settings › API Keys) e cole no arquivo "
              "00-SISTEMA/segredos/composio.key. Depois clique em Vincular de novo.")
GUIA_TIKTOK = ("O TikTok não tem login pronto no Composio: crie um app em developers.tiktok.com (Login Kit, escopo user.info.stats), "
               "crie no Composio uma auth config do TikTok com o client key/secret desse app e clique em Vincular de novo.")


def _cx(metodo: str, caminho: str, corpo: dict | None = None) -> dict:
    chave = CHAVE_CX.read_text(encoding="utf-8").strip() if CHAVE_CX.exists() else ""
    if not chave:
        raise RuntimeError(GUIA_CHAVE)
    req = urllib.request.Request(COMPOSIO + caminho, method=metodo, data=json.dumps(corpo).encode() if corpo is not None else None,
                                 headers={"x-api-key": chave, "Content-Type": "application/json", "User-Agent": "xgo-studio"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        corpo_erro = e.read()[:400].decode("utf-8", "replace")
        raise RuntimeError(f"Composio respondeu {e.code}: {corpo_erro}") from None


def _redes() -> dict:
    return N.ler_json(ARQ_REDES, {}) or {}


def redes_estado() -> dict:
    r = _redes()
    return {"chave": CHAVE_CX.exists(), "guia_chave": GUIA_CHAVE,
            "redes": {k: {"nome": v["nome"], "status": (r.get(k) or {}).get("status", "desligado"), "numero": (r.get(k) or {}).get("numero"),
                          "rotulo": (r.get(k) or {}).get("rotulo"), "atualizado": (r.get(k) or {}).get("atualizado"),
                          "precisa_app": not v["gerenciado"]} for k, v in REDES.items()}}


def _auth_config(rede: str) -> str:
    r = _redes()
    if (r.get(rede) or {}).get("auth_config_id"):
        return r[rede]["auth_config_id"]
    lista = _cx("GET", f"/auth_configs?toolkit_slug={rede}")
    itens = lista.get("items") or lista.get("data") or []
    ac = next((i.get("id") for i in itens if (i.get("toolkit") or {}).get("slug", rede) == rede), None)
    if not ac:
        if not REDES[rede]["gerenciado"]:
            raise RuntimeError(GUIA_TIKTOK)
        novo = _cx("POST", "/auth_configs", {"toolkit": {"slug": rede}, "auth_config": {"type": "use_composio_managed_auth", "credentials": {}}})
        ac = (novo.get("auth_config") or novo).get("id")
    r.setdefault(rede, {})["auth_config_id"] = ac
    N.gravar_json(ARQ_REDES, r)
    return ac


def vincular(rede: str) -> dict:
    if rede not in REDES:
        raise ValueError("rede desconhecida")
    if not CHAVE_CX.exists():
        return {"ok": True, "precisa_chave": True, "guia": GUIA_CHAVE}
    try:
        ac = _auth_config(rede)
        link = _cx("POST", "/connected_accounts/link", {"auth_config_id": ac, "user_id": USUARIO})
    except Exception as e:  # nunca devolve erro cru: explica o que falta
        guia = GUIA_TIKTOK if rede == "tiktok" else f"O Composio recusou o pedido ({str(e)[:160]}). Confira a API key em 00-SISTEMA/segredos/composio.key e tente de novo."
        return {"ok": True, "precisa_app": True, "guia": guia}
    r = _redes()
    r.setdefault(rede, {}).update(conta_id=link.get("connected_account_id"), status="aguardando login")
    N.gravar_json(ARQ_REDES, r)
    return {"ok": True, "url": link.get("redirect_url")}


def _achar_num(obj, campos):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k in campos and str(v).replace(".", "").isdigit():
                return int(float(v))
            n = _achar_num(v, campos)
            if n is not None:
                return n
    elif isinstance(obj, list):
        for v in obj:
            n = _achar_num(v, campos)
            if n is not None:
                return n
    return None


def atualizar_rede(rede: str) -> dict:
    if rede not in REDES:
        raise ValueError("rede desconhecida")
    r = _redes()
    conta = (r.get(rede) or {}).get("conta_id")
    if not conta:
        raise RuntimeError("rede ainda não vinculada: clique em Vincular")
    st = _cx("GET", f"/connected_accounts/{conta}").get("status", "")
    r[rede]["status"] = "conectado" if st == "ACTIVE" else ("aguardando login" if st in ("INITIATED", "INITIALIZING") else st.lower() or "?")
    if st == "ACTIVE":
        slug, args = REDES[rede]["stats"]
        out = _cx("POST", f"/tools/execute/{slug}", {"connected_account_id": conta, "user_id": USUARIO, "arguments": args})
        n = _achar_num(out.get("data"), REDES[rede]["campos"])
        r[rede].update(numero=n, rotulo="inscritos" if rede == "youtube" else "seguidores", atualizado=time.strftime("%d/%m %H:%M"))
        if n is None and not out.get("successful", True):
            r[rede]["erro"] = str(out.get("error"))[:200]
    N.gravar_json(ARQ_REDES, r)
    return {"ok": True, **redes_estado()["redes"][rede]}


# ---------------------------------------------------------------- painel do sistema (Visão geral e Configurações)
import os
import shutil


def _ambiente() -> dict:
    """verificar.py (o mesmo check do hook de início): itens ✅/⚠️/❌ e o resultado."""
    rc, out = N._rodar_py(["00-SISTEMA/bin/verificar.py"], timeout=90)
    itens = []
    for l in out.splitlines():
        m = re.match(r"\s*(✅|⚠️|❌)\s*(.+?)(?::\s*(.*?))?(?:\s*→\s*(.*))?$", l)
        if m:
            itens.append({"ok": m.group(1) == "✅", "aviso": m.group(1) == "⚠️", "nome": m.group(2).strip(), "detalhe": (m.group(3) or "")[:60], "acao": m.group(4) or ""})
    res = next((l.split(":", 1)[1].strip() for l in out.splitlines() if l.startswith("RESULTADO")), "")
    return {"resultado": res, "itens": itens, "pronto": "PRONTO" in res}


def _ultimo_video() -> dict | None:
    l = N._prontos_mp4()
    if not l:
        return None
    p = l[0]
    rel = p.relative_to(N.MIDIA["prontos"]).as_posix()
    from datetime import datetime
    url = N.url_midia("prontos", rel)
    return {"nome": p.stem, "video": url, "poster": "/api/miniatura?u=" + urllib.request.quote(url, safe=""),
            "mb": round(p.stat().st_size / 1048576, 1), "quando": datetime.fromtimestamp(p.stat().st_mtime).isoformat(timespec="minutes"),
            "publicado": "_publicados" in rel, "ritmo": (N.ler_json(N.CACHE / "ritmo.json", {}) or {}).get(p.name)}


def medir_ritmo() -> dict:
    """Roda ritmo.py no último vídeo (cadência, respiro, gancho, trechos mortos) e guarda o resumo."""
    l = N._prontos_mp4()
    if not l:
        raise RuntimeError("nenhum vídeo pronto")
    rc, out = N._rodar_py(["00-SISTEMA/bin/ritmo.py", str(l[0])], timeout=240)
    linhas = [x.rstrip() for x in out.splitlines() if x.strip()][-14:]
    d = N.ler_json(N.CACHE / "ritmo.json", {}) or {}
    d[l[0].name] = {"linhas": linhas, "ok": rc == 0, "quando": time.strftime("%d/%m %H:%M")}
    N.gravar_json(N.CACHE / "ritmo.json", d)
    return {"ok": rc == 0, "video": l[0].stem, **d[l[0].name]}


def _git() -> dict:
    try:
        r = subprocess.run(["git", "-C", str(N.RAIZ), "status", "--porcelain=v1", "-b"], capture_output=True, text=True, encoding="utf-8",
                           errors="replace", timeout=20, creationflags=N.NO_WINDOW)
        linhas = r.stdout.splitlines()
        ramo = linhas[0].replace("## ", "").split("...")[0] if linhas else "?"
        return {"ramo": ramo, "alterados": max(0, len(linhas) - 1)}
    except Exception:
        return {"ramo": None, "alterados": None}


def _pasta_mb(p: Path) -> float | None:
    if not p.exists():
        return None
    total = 0
    for raiz, _, arqs in os.walk(p):
        for a in arqs:
            try:
                total += os.path.getsize(os.path.join(raiz, a))
            except OSError:
                pass
    return round(total / 1048576, 1)


def _blender() -> str | None:
    for c in [shutil.which("blender"), *map(str, Path("C:/Program Files/Blender Foundation").glob("*/blender.exe"))]:
        if c and Path(c).exists():
            return Path(c).parent.name if "Blender Foundation" in c else "no PATH"
    return None


def sistema(forcar: bool = False) -> dict:
    if forcar:
        for k in ("sis_amb", "sis_pesado"):
            N._cache.pop(k, None)
    seg = N.RAIZ / "00-SISTEMA" / "segredos"
    chaves = [{"nome": n, "ok": (seg / a).exists()} for n, a in (("ElevenLabs (voz)", "elevenlabs.key"), ("Instagram (API)", "instagram.json"),
              ("Hermes (fila)", "hermes.json"), ("Telegram (piloto)", "telegram.key"), ("Composio (YouTube/LinkedIn/TikTok)", "composio.key"))]
    disco = shutil.disk_usage(N.RAIZ)

    def pesado():
        return {"cache_3d_mb": _pasta_mb(N.RAIZ / "00-SISTEMA" / "cache" / "obj3d"), "cache_mb": _pasta_mb(N.RAIZ / "00-SISTEMA" / "cache"),
                "blender": _blender(), "git": _git()}
    hermes = N._cache.get("hermes")
    if not hermes and (seg / "hermes.json").exists() and "hermes" not in N._renovando:  # busca a fila em segundo plano
        N._renovando.add("hermes")
        threading.Thread(target=lambda: (hermes_fila(), N._renovando.discard("hermes")), daemon=True).start()
    fila = (hermes[1].get("fila") if hermes and hermes[1].get("ok") else None)
    proximos = sorted([f for f in (fila or []) if f.get("status") == "agendado"], key=lambda f: f.get("publish_ts") or 0)[:3]
    voz = None
    try:
        t = (N.BIN / "padrao01.py").read_text(encoding="utf-8")[:3000]
        m = re.search(r'VOZ = dict\(motor="(\w+)", id="(\w+)", modelo="([\w.]+)"', t)
        voz = {"motor": m.group(1), "modelo": m.group(3), "nome": "Well (clonada)" if m.group(2).startswith("i8rv") else m.group(2)[:6] + "…", "tempo": "1.28–1.36", "final": "1.15"} if m else None
    except Exception:
        pass
    pv = N.provas()
    return {
        "ambiente": N.em_cache("sis_amb", 900, _ambiente),
        "chaves": chaves,
        "voz": voz, "eleven": N.ler_json(N.CACHE / "eleven.json"),
        "hermes": {"configurado": (seg / "hermes.json").exists(), "lido": fila is not None,
                   "aguardando": len([f for f in fila or [] if f.get("status") == "aguardando"]),
                   "agendados": len([f for f in fila or [] if f.get("status") == "agendado"]),
                   "erros": len([f for f in fila or [] if f.get("status") in ("erro", "incerto")]),
                   "proximos": [{"titulo": f["titulo"], "quando": f.get("publica_em"), "capa": f.get("capa")} for f in proximos]},
        "ultimo": _ultimo_video(),
        "disco": {"livre_gb": round(disco.free / 1e9, 1), "total_gb": round(disco.total / 1e9, 1), "pct_usado": round(100 * disco.used / disco.total)},
        "provas": {k: len(v) for k, v in pv.items()},
        "pedidos": {"abertos": len([p for p in N.listar_pedidos() if p["status"] in ("na fila", "rodando")]), "total": len(N.listar_pedidos())},
        **N.em_cache("sis_pesado", 600, pesado),
    }


# ---------------------------------------------------------------- memória: editar, excluir, criar (com MEMORY.md coerente)
def _codificar(p: Path) -> str:
    return re.sub(r"[^A-Za-z0-9]", "-", str(p))


MEM_VIVA = Path.home() / ".claude" / "projects" / _codificar(N.RAIZ) / "memory"   # a memória que o Claude lê
MEM_COPIA = N.RAIZ / "_memoria-claude"                                              # cópia portátil do projeto


def mem_bases() -> list[Path]:
    return [b for b in (MEM_VIVA, MEM_COPIA) if b.exists()]


def _mem_arq(arquivo: str) -> str:
    nome = Path(arquivo or "").name
    if not re.fullmatch(r"[A-Za-z0-9_.\-]+\.md", nome) or nome == "MEMORY.md":
        raise ValueError("nome de memória inválido")
    return nome


def _fm(txt: str) -> dict:
    m = re.match(r"---\s*\n(.*?)\n---", txt, re.S)
    out = {}
    for l in (m.group(1) if m else "").splitlines():
        if ":" in l and not l.startswith(" "):
            k, v = l.split(":", 1)
            out[k.strip()] = v.strip().strip('"')
    return out


def _indice(base: Path, nome: str, linha: str | None):
    idx = base / "MEMORY.md"
    linhas = idx.read_text(encoding="utf-8").splitlines() if idx.exists() else []
    novas, achou = [], False
    for l in linhas:
        if f"]({nome})" in l:
            achou = True
            if linha:
                novas.append(linha)
            continue
        novas.append(l)
    if linha and not achou:
        novas.append(linha)
    idx.write_text("\n".join(novas).rstrip() + "\n", encoding="utf-8")


def _linha_indice(nome: str, txt: str) -> str:
    fm = _fm(txt)
    return f"- [{fm.get('name', Path(nome).stem)}]({nome}) — {fm.get('description', '').strip()[:150]}"


def mem_salvar(arquivo: str, texto: str, nova: bool = False) -> dict:
    nome = _mem_arq(arquivo)
    if not (texto or "").strip():
        raise ValueError("texto vazio")
    bases = mem_bases() or [MEM_COPIA]
    if nova and any((b / nome).exists() for b in bases):
        raise ValueError("já existe uma memória com esse nome")
    if not nova and not any((b / nome).exists() for b in bases):
        raise ValueError("memória não encontrada")
    for b in bases:
        if nova or (b / nome).exists():
            (b / nome).write_text(texto.rstrip() + "\n", encoding="utf-8")
            _indice(b, nome, _linha_indice(nome, texto))
    return {"ok": True, "arquivo": nome}


def mem_criar(titulo: str, descricao: str, tipo: str, corpo: str) -> dict:
    slug = N.slug_ok(titulo)
    if not slug:
        raise ValueError("dê um título")
    tipo = tipo if tipo in ("user", "feedback", "project", "reference") else "feedback"
    txt = f"---\nname: {slug}\ndescription: {descricao.strip() or titulo}\nmetadata:\n  type: {tipo}\n---\n\n{corpo.strip()}\n"
    return mem_salvar(slug + ".md", txt, nova=True)


def mem_apagar(arquivo: str) -> dict:
    nome = _mem_arq(arquivo)
    feitos = 0
    for b in mem_bases():
        alvo = b / nome
        if alvo.exists():
            ps = ("Add-Type -AssemblyName Microsoft.VisualBasic; [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile("
                  "$env:XG_ALVO, 'OnlyErrorDialogs', 'SendToRecycleBin')")
            subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps], env={**os.environ, "XG_ALVO": str(alvo)},
                           capture_output=True, timeout=60, creationflags=N.NO_WINDOW)
            if alvo.exists():
                raise RuntimeError("não consegui mover para a Lixeira")
            _indice(b, nome, None)
            feitos += 1
    if not feitos:
        raise ValueError("memória não encontrada")
    return {"ok": True, "lixeira": True}


# ---------------------------------------------------------------- contas configuráveis (Conexões): grava a chave no arquivo, nunca devolve o valor
SEG = N.RAIZ / "00-SISTEMA" / "segredos"
CONTAS = {
    "elevenlabs": {"nome": "ElevenLabs (voz)", "arq": "elevenlabs.key", "tipo": "texto",
                   "campos": [("chave", "API key da ElevenLabs", True)], "link": "https://elevenlabs.io/app/settings/api-keys",
                   "ajuda": "Entre na ElevenLabs › Settings › API Keys › Create key. Sem chave, a voz cai para o edge-tts (grátis)."},
    "instagram": {"nome": "Instagram (API oficial)", "arq": "instagram.json", "tipo": "json",
                  "campos": [("token", "Token de usuário da Meta (EAA…)", True), ("token_sistema", "Token de sistema da Meta (EAA…)", True),
                             ("usuario", "Usuário do Instagram (sem @)", False), ("versao", "Versão da API (ex.: v24.0)", False),
                             ("ig_user_id", "ID da conta Instagram Business", False), ("page_id", "ID da página do Facebook", False),
                             ("token_pagina", "Token da página (EAA…)", True)],
                  "link": "https://developers.facebook.com/tools/explorer/",
                  "ajuda": "Gere os tokens no Meta for Developers (Graph API Explorer / usuário do sistema no Business). Deixe em branco o que não quer trocar."},
    "hermes": {"nome": "Hermes (fila e publicação)", "arq": "hermes.json", "tipo": "json",
               "campos": [("servidor", "Servidor (usuario@endereco-da-vps)", False), ("chave", "Caminho da chave SSH no cofre (nunca a chave)", False)],
               "link": None, "ajuda": "Endereço da VPS do Hermes e o CAMINHO da chave SSH no cofre. A chave em si nunca vem para cá."},
    "telegram": {"nome": "Telegram (aprovação antiga)", "arq": "telegram.key", "tipo": "texto",
                 "campos": [("chave", "Token do bot (@BotFather)", True)], "link": "https://t.me/BotFather",
                 "ajuda": "Opcional e antigo: hoje a aprovação é pelo app do Hermes."},
    "composio": {"nome": "Composio (YouTube, LinkedIn, TikTok)", "arq": "composio.key", "tipo": "texto",
                 "campos": [("chave", "API key do Composio", True)], "link": "https://dashboard.composio.dev/",
                 "ajuda": "Conta grátis no Composio › Settings › API Keys. Com ela, o Vincular de cada rede abre o login oficial."},
}
_FALSO = re.compile(r"COLE_AQUI|TOKEN_DE|ID_DA|seu\.perfil|usuario@endereco|caminho da chave", re.I)


def _preenchido(v) -> bool:
    return bool(str(v or "").strip()) and not _FALSO.search(str(v))


def contas_estado() -> dict:
    out = {}
    for cid, c in CONTAS.items():
        f = SEG / c["arq"]
        campos = []
        dados = {}
        if f.exists() and c["tipo"] == "json":
            try:
                dados = json.loads(f.read_text(encoding="utf-8") or "{}")
            except Exception:
                dados = {}
        for nome, rot, secreto in c["campos"]:
            if c["tipo"] == "json":
                ok = _preenchido(dados.get(nome))
            else:
                ok = f.exists() and _preenchido(f.read_text(encoding="utf-8", errors="ignore"))
            campos.append({"nome": nome, "rotulo": rot, "secreto": secreto, "preenchido": ok})
        out[cid] = {"nome": c["nome"], "arquivo": "00-SISTEMA/segredos/" + c["arq"], "link": c["link"], "ajuda": c["ajuda"],
                    "configurado": all(x["preenchido"] for x in campos), "parcial": any(x["preenchido"] for x in campos), "campos": campos}
    return out


def _testar_conta(cid: str) -> str:
    try:
        if cid == "elevenlabs":
            d = N.saldo_eleven()
            return f"✓ ElevenLabs respondeu: {N.ler_json(N.CACHE / 'eleven.json', {}).get('restam', '?')} créditos" if d else "⚠️ sem resposta"
        if cid == "instagram":
            d = N.instagram()
            return f"✓ Instagram ok: {d.get('seguidores')} seguidores" if d.get("ok") else "⚠️ a Meta recusou: confira os tokens"
        if cid == "hermes":
            d = hermes_fila(forcar=True)
            return f"✓ Hermes respondeu: {len(d.get('fila') or [])} posts na fila" if d.get("ok") else "⚠️ o Hermes não respondeu: " + str(d.get("erro", ""))[:120]
        if cid == "composio":
            _cx("GET", "/auth_configs?limit=1")
            return "✓ Composio aceitou a chave. Agora clique em Vincular perfil na rede."
    except Exception as e:
        return "⚠️ teste falhou: " + str(e)[:160]
    return "✓ salvo"


def conta_salvar(cid: str, valores: dict) -> dict:
    c = CONTAS.get(cid)
    if not c:
        raise ValueError("conta desconhecida")
    valores = {k: str(v).strip() for k, v in (valores or {}).items() if str(v or "").strip()}
    validos = {n for n, _, _ in c["campos"]}
    valores = {k: v for k, v in valores.items() if k in validos}
    if not valores:
        raise ValueError("preencha pelo menos um campo")
    if any(len(v) > 4000 or "\n" in v for v in valores.values()):
        raise ValueError("valor inválido")
    SEG.mkdir(parents=True, exist_ok=True)
    f = SEG / c["arq"]
    if f.exists():  # guarda a versão anterior (desfazer manual), também fora do git
        shutil.copy2(f, f.with_name(f.name + ".anterior"))
    if c["tipo"] == "json":
        try:
            atual = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
        except Exception:
            atual = {}
        atual.update(valores)
        f.write_text(json.dumps(atual, ensure_ascii=False, indent=1), encoding="utf-8")
    else:
        f.write_text(valores["chave"] + "\n", encoding="utf-8")
    for k in ("sis_pesado", "sis_amb", "hermes", "eleven"):
        N._cache.pop(k, None)
    return {"ok": True, "teste": _testar_conta(cid), "estado": contas_estado()[cid]}
