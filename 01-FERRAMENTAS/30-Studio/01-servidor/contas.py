"""Contas do X-GO Studio: conectar, testar de verdade, trocar e desconectar cada serviço.

"Conectado" aqui quer dizer que o serviço RESPONDEU no último teste, não que existe um arquivo de chave.
Nenhum valor de chave sai deste módulo. Desconectar não apaga: guarda o arquivo como .desligado (Religar desfaz).
Resultado dos testes: 08-dados/cache/conexoes.json.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

import extras as X
import nucleo as N

SEG = N.RAIZ / "00-Sistema" / "08-Segredos"
ARQ_TESTES = N.CACHE / "conexoes.json"
ARQ_CHAT = N.DADOS / "telegram-chat.json"
_FALSO = re.compile(r"COLE_AQUI|TOKEN_DE|ID_DA|seu\.perfil|usuario@endereco|caminho da chave", re.I)
_trava = threading.Lock()

# campos: (nome, rótulo, secreto, obrigatório)
CONTAS = {
    "elevenlabs": {"nome": "ElevenLabs", "faz": "Voz dos vídeos", "arq": "elevenlabs_01.key", "tipo": "texto",
                   "tambem": ["elevenlabs_01.env", "elevenlabs.key"],
                   "campos": [("chave", "API key da ElevenLabs", True, True), ("voz", "ID da voz que narra (opcional)", False, False)],
                   "link": "https://elevenlabs.io/app/settings/api-keys",
                   "ajuda": "Na ElevenLabs: Settings › API Keys › Create key. Sem chave, a voz cai para a edge-tts, que é grátis."},
    "instagram": {"nome": "Instagram", "faz": "Publicação e números", "arq": "instagram.json", "tipo": "json",
                  "campos": [("token", "Token de acesso da Meta (começa com EAA)", True, True),
                             ("usuario", "Usuário do Instagram, sem @ (só se a conta tiver mais de um)", False, False)],
                  "link": "https://developers.facebook.com/tools/explorer/",
                  "ajuda": "Precisa de conta Profissional ligada a uma página do Facebook. Gere o token com as permissões instagram_basic, "
                           "instagram_content_publish, pages_show_list e pages_read_engagement. O resto o Studio descobre sozinho."},
    "hermes": {"nome": "Hermes", "faz": "Agente opcional de aprovação", "arq": "hermes.json", "tipo": "json",
               "campos": [("servidor", "Servidor (usuario@endereco-da-vps)", False, True), ("chave", "Caminho da chave SSH no cofre (nunca a chave)", False, True)],
               "link": None, "ajuda": "Opcional. Sem o Hermes, a Agenda publica direto no Instagram."},
    "telegram": {"nome": "Telegram", "faz": "Avisos no celular (opcional)", "arq": "telegram.key", "tipo": "texto",
                 "campos": [("chave", "Token do bot (@BotFather)", True, True)], "link": "https://t.me/BotFather",
                 "ajuda": "Crie o bot no @BotFather, cole o token aqui e mande um “oi” para o seu bot. O teste envia uma mensagem de verdade."},
    "composio": {"nome": "Composio", "faz": "Ponte para YouTube, LinkedIn e TikTok", "arq": "composio.key", "tipo": "texto",
                 "campos": [("chave", "API key do Composio", True, True)], "link": "https://dashboard.composio.dev/",
                 "ajuda": "Conta grátis no Composio › Settings › API Keys. Com ela, cada rede abre o login oficial."},
}
LOGIN = {"claude": {"nome": "Claude Code", "faz": "Assistente que cria os vídeos"}, "codex": {"nome": "Codex", "faz": "Assistente alternativo da OpenAI"}}
ORDEM = ["claude", "codex", "elevenlabs", "instagram", "hermes", "youtube", "tiktok", "linkedin", "composio", "telegram"]


# ---------------------------------------------------------------- leitura
def _preenchido(v) -> bool:
    return bool(str(v or "").strip()) and not _FALSO.search(str(v))


def _ler(cid: str) -> dict:
    """Campos gravados (uso interno; nunca devolvido para a tela)."""
    c = CONTAS[cid]
    f = SEG / c["arq"]
    if c["tipo"] == "json":
        d = N.ler_json(f, {}) or {}
        return {k: v for k, v in d.items() if _preenchido(v)} if isinstance(d, dict) else {}
    for nome in [c["arq"], *c.get("tambem", [])]:
        p = SEG / nome
        if p.exists():
            t = p.read_text(encoding="utf-8", errors="ignore").strip()
            m = re.search(r"=\s*(\S+)", t) if nome.endswith(".env") else None
            t = m.group(1) if m else t
            if _preenchido(t):
                return {"chave": t}
    return {}


def _testes() -> dict:
    return N.ler_json(ARQ_TESTES, {}) or {}


def _anotar(cid: str, ok: bool | None, msg: str = "") -> dict:
    with _trava:
        d = _testes()
        if ok is None:
            d.pop(cid, None)
        else:
            d[cid] = {"ok": ok, "msg": msg[:300], "ts": time.time()}
        N.gravar_json(ARQ_TESTES, d)
    return {"ok": ok, "msg": msg}


def _codex() -> dict:
    exe = shutil.which("codex")
    if not exe:
        return {"instalado": False, "logado": False}
    r = subprocess.run([exe, "login", "status"], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=30, creationflags=N.NO_WINDOW)
    return {"instalado": True, "logado": r.returncode == 0}


def estado() -> dict:
    """Uma linha por conta, na ordem da tela. status: conectado | testar | erro | desligado | instalar."""
    testes, out = _testes(), {}
    auth = N.em_cache_fundo("auth", 60, N._auth_status, {})
    codex = N.em_cache_fundo("codex", 60, _codex, {})
    redes = X.redes_estado()
    for cid in ORDEM:
        t = testes.get(cid)
        if cid in LOGIN:
            base = dict(LOGIN[cid])
            tem = bool(auth.get("loggedIn")) if cid == "claude" else bool(codex.get("logado"))
            instalado = bool(N.em_cache_fundo("claude_v", 600, N._versao_claude, None)) if cid == "claude" else bool(codex.get("instalado"))
            st = "conectado" if tem and (not t or t["ok"]) else "erro" if tem else "desligado" if instalado else "instalar"
            base.update(login=True, religar=False, conta=auth.get("email") if cid == "claude" else None)
        elif cid in X.REDES:
            r = redes["redes"][cid]
            st = "conectado" if r["status"] == "conectado" else "desligado"
            if r["status"] == "aguardando login":
                st = "testar"
            base = {"nome": r["nome"], "faz": "Números do perfil", "rede": True, "religar": False, "precisa": None if redes["chave"] else "composio"}
        else:
            c, d = CONTAS[cid], _ler(cid)
            campos = [{"nome": n, "rotulo": rot, "secreto": s, "obrigatorio": ob,
                       "preenchido": n in d if not (cid == "elevenlabs" and n == "voz") else bool(_voz())} for n, rot, s, ob in c["campos"]]
            tem = all(x["preenchido"] for x in campos if x["obrigatorio"])
            st = "desligado" if not tem else "testar" if not t else "conectado" if t["ok"] else "erro"
            base = {"nome": c["nome"], "faz": c["faz"], "campos": campos, "link": c["link"], "ajuda": c["ajuda"],
                    "arquivo": "00-Sistema/08-Segredos/" + c["arq"], "religar": not tem and any((SEG / (n + ".desligado")).exists() for n in _arquivos(cid)),
                    "configurado": tem, "parcial": any(x["preenchido"] for x in campos), "conta": ("@" + d["usuario"]) if cid == "instagram" and d.get("usuario") else None}
        out[cid] = {**base, "id": cid, "status": st, "teste": None if st == "desligado" else t}
    return out


# ---------------------------------------------------------------- testes reais
def _http(url: str, corpo: dict | None = None, cab: dict | None = None) -> dict:
    req = urllib.request.Request(url, data=json.dumps(corpo).encode() if corpo is not None else None,
                                 headers={"Content-Type": "application/json", "User-Agent": "xgo-studio", **(cab or {})})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        raise RuntimeError({401: "chave recusada: confira ou gere outra", 403: "sem permissão para esta chave", 404: "não encontrado: confira a chave"}.get(e.code, f"o serviço respondeu {e.code}")) from None
    except urllib.error.URLError:
        raise RuntimeError("sem resposta: confira a internet") from None


def _t_claude(msg: bool) -> str:
    st = N.fixar("auth", N._auth_status())
    if not st.get("loggedIn"):
        raise RuntimeError(st.get("erro") or "sem login neste PC")
    if not msg:
        return "Login ativo"
    r = subprocess.run([shutil.which("claude"), "-p", "Responda somente: Conexão funcionando.", "--model", "haiku"], cwd=N.CACHE, capture_output=True, text=True,
                       encoding="utf-8", errors="replace", timeout=120, stdin=subprocess.DEVNULL, creationflags=N.NO_WINDOW)
    if r.returncode or not r.stdout.strip():
        raise RuntimeError("o login existe, mas o Claude não respondeu: " + (r.stderr or r.stdout).strip()[-140:])
    return "Mensagem enviada. O Claude respondeu: " + r.stdout.strip()[:80]


def _t_codex(msg: bool) -> str:
    st = N.fixar("codex", _codex())
    if not st["instalado"]:
        raise RuntimeError("o Codex não está instalado neste PC")
    if not st["logado"]:
        raise RuntimeError("sem login neste PC")
    if not msg:
        return "Login ativo"
    r = subprocess.run([shutil.which("codex"), "exec", "--skip-git-repo-check", "--sandbox", "read-only", "Responda somente: Conexão funcionando."], cwd=N.CACHE,
                       capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=180, stdin=subprocess.DEVNULL, creationflags=N.NO_WINDOW)
    if r.returncode or not r.stdout.strip():
        raise RuntimeError("o login existe, mas o Codex não respondeu")
    return "Mensagem enviada. O Codex respondeu: " + r.stdout.strip().splitlines()[-1][:80]


def _voz() -> str | None:
    return ((N.ler_json(SEG / "vozes.json", {}) or {}).get("01") or {}).get("well")


def _t_elevenlabs(msg: bool) -> str:
    d = N.saldo_eleven()
    txt = f"{d['restam']:,} créditos".replace(",", ".") + f", plano {d.get('plano')}"
    voz = _voz()
    if msg and voz:
        try:
            v = _http("https://api.elevenlabs.io/v1/voices/" + urllib.parse.quote(voz), cab={"xi-api-key": _ler("elevenlabs")["chave"]})
            txt += f". Voz “{v.get('name')}” pronta"
        except RuntimeError:
            raise RuntimeError("a chave funciona, mas a voz escolhida não existe nesta conta: troque o ID da voz") from None
    return txt


def _t_instagram(msg: bool) -> str:
    import agenda_ig as A
    A._conta_cache.update(t=0, v=None)
    d = N.instagram()
    s = d["saida"]
    if not d["ok"]:
        raise RuntimeError((s.splitlines() or ["a Meta recusou o token"])[-1].lstrip("✗ ")[:200])
    if not d.get("seguidores"):
        raise RuntimeError("o token vale, mas nenhuma conta Profissional do Instagram foi encontrada nele")
    if "permissões:" in s and "instagram_content_publish" not in s:
        raise RuntimeError("o token lê a conta, mas falta a permissão instagram_content_publish para publicar")
    conta = re.search(r"@[\w.]+", s)
    cota = re.search(r"cota: (\S+) de (\S+)", s)
    exp = re.search(r"expira em (-?\d+) dias", s)
    return " · ".join(x for x in (f"{conta.group(0) if conta else 'conta'} pode publicar", f"{cota.group(1)} de {cota.group(2)} posts hoje" if cota else "",
                                  f"token vence em {exp.group(1)} dias" if exp else "") if x)


def _t_hermes(msg: bool) -> str:
    d = X.hermes_fila(forcar=True)
    if not d.get("ok"):
        raise RuntimeError("o Hermes não respondeu: " + str(d.get("erro", ""))[:160])
    return f"Respondeu com {len(d.get('fila') or [])} posts na fila"


def _t_telegram(msg: bool) -> str:
    base = "https://api.telegram.org/bot" + _ler("telegram")["chave"] + "/"
    bot = _http(base + "getMe")["result"]["username"]
    if not msg:
        return f"Bot @{bot} ativo"
    salvo = N.ler_json(ARQ_CHAT, {}) or {}
    chat = salvo.get("chat") if salvo.get("bot") == bot else None
    if not chat:
        ups = [u["message"]["chat"]["id"] for u in _http(base + "getUpdates").get("result", []) if (u.get("message") or {}).get("chat", {}).get("type") == "private"]
        if not ups:
            raise RuntimeError(f"abra o Telegram, mande “oi” para @{bot} e teste de novo")
        chat = ups[-1]
        N.gravar_json(ARQ_CHAT, {"bot": bot, "chat": chat})
    _http(base + "sendMessage", {"chat_id": chat, "text": "Teste do X-GO Studio: conexão funcionando."})
    return f"Mensagem enviada por @{bot}. Confira no seu Telegram"


def _t_composio(msg: bool) -> str:
    X._cx("GET", "/auth_configs?limit=1")
    return "Chave aceita. Agora conecte as redes"


def _t_rede(rede: str) -> str:
    r = X.atualizar_rede(rede)
    if r["status"] != "conectado":
        raise RuntimeError("o login ainda não foi concluído")
    return f"{r['numero']} {r.get('rotulo') or 'seguidores'}" if r.get("numero") is not None else "Login ativo"


def testar(cid: str, mensagem: bool = True) -> dict:
    """Fala com o serviço de verdade. mensagem=False é a conferência silenciosa ao abrir a tela (não gasta nem envia nada)."""
    if cid not in ORDEM:
        raise ValueError("conta desconhecida")
    if cid in CONTAS and not _ler(cid):
        raise ValueError("ainda não conectado")
    try:
        msg = _t_rede(cid) if cid in X.REDES else globals()["_t_" + cid](mensagem)
        r = _anotar(cid, True, msg)
    except subprocess.TimeoutExpired:
        r = _anotar(cid, False, "demorou demais para responder")
    except Exception as e:
        r = _anotar(cid, False, _limpo(str(e)))
    return {**r, "estado": estado()[cid]}


def _limpo(txt: str) -> str:
    """Nenhuma mensagem de erro leva chave junto."""
    for cid in CONTAS:
        for v in _ler(cid).values():
            if len(str(v)) > 12:
                txt = txt.replace(str(v), "•••")
    return re.sub(r"(EAA|sk_|bot\d+:)[\w-]{8,}", "•••", txt)


# ---------------------------------------------------------------- conectar, trocar, desconectar
def _arquivos(cid: str) -> list[str]:
    return [CONTAS[cid]["arq"], *CONTAS[cid].get("tambem", [])]


def _esquecer(cid: str) -> None:
    """Tira da memória e do disco o que era da conta anterior (saldo, seguidores, fila)."""
    import agenda_ig as A
    for k in ("sis_pesado", "sis_amb", "hermes", "hermes_tudo", "eleven"):
        N._cache.pop(k, None)
    A._conta_cache.update(t=0, v=None)
    arq = {"elevenlabs": N.CACHE / "eleven.json", "instagram": N.CACHE / "instagram.json", "telegram": ARQ_CHAT}.get(cid)
    if arq:
        arq.unlink(missing_ok=True)
    _anotar(cid, None)


def salvar(cid: str, valores: dict) -> dict:
    c = CONTAS.get(cid)
    if not c:
        raise ValueError("conta desconhecida")
    validos = {n for n, *_ in c["campos"]} | ({"ig_user_id", "page_id", "versao", "token_sistema", "token_pagina"} if cid == "instagram" else set())
    valores = {k: str(v).strip() for k, v in (valores or {}).items() if k in validos and str(v or "").strip()}
    if not valores:
        raise ValueError("preencha pelo menos um campo")
    if any(len(v) > 4000 or "\n" in v for v in valores.values()):
        raise ValueError("valor inválido")
    SEG.mkdir(parents=True, exist_ok=True)
    f = SEG / c["arq"]
    if f.exists():
        shutil.copy2(f, f.with_name(f.name + ".anterior"))
    if cid == "elevenlabs" and valores.get("voz"):
        vz = N.ler_json(SEG / "vozes.json", {}) or {}
        vz.setdefault("01", {})["well"] = valores["voz"]
        N.gravar_json(SEG / "vozes.json", vz)
    if c["tipo"] == "json":
        atual = N.ler_json(f, {}) or {}
        if cid == "instagram" and valores.get("token") and valores["token"] != atual.get("token"):  # conta nova: nada da antiga fica
            for k in ("ig_user_id", "page_id", "usuario", "token_pagina", "token_usuario", "token_sistema"):
                atual.pop(k, None)
        atual.update(valores)
        N.gravar_json(f, atual)
        if cid == "instagram" and not atual.get("ig_user_id"):
            N._rodar_py([str(N.BIN / "insta.py"), "descobrir"], timeout=60)
    elif valores.get("chave"):
        f.write_text(valores["chave"] + "\n", encoding="utf-8")
    _esquecer(cid)
    r = testar(cid, True) if _ler(cid) else {"ok": False, "msg": "falta a chave", "estado": estado()[cid]}
    return {"ok": True, "teste_ok": r["ok"], "teste": ("✓ " if r["ok"] else "⚠️ ") + r["msg"], "estado": r["estado"]}


def desconectar(cid: str) -> dict:
    if cid == "claude" or cid == "codex":
        exe = shutil.which(cid)
        if not exe:
            raise RuntimeError("não está instalado neste PC")
        subprocess.run([exe, *(["auth", "logout"] if cid == "claude" else ["logout"])], capture_output=True, timeout=40, stdin=subprocess.DEVNULL, creationflags=N.NO_WINDOW)
        ainda = N.fixar("auth", N._auth_status()).get("loggedIn") if cid == "claude" else N.fixar("codex", _codex())["logado"]
        if ainda:
            raise RuntimeError("o login continua ativo: tente pelo terminal")
    elif cid in X.REDES:
        r = X._redes()
        conta = (r.get(cid) or {}).get("conta_id")
        if conta:
            try:
                X._cx("DELETE", f"/connected_accounts/{conta}")
            except RuntimeError as e:
                if " 404" not in str(e):
                    raise
        r[cid] = {k: v for k, v in (r.get(cid) or {}).items() if k == "auth_config_id"}
        N.gravar_json(X.ARQ_REDES, r)
    elif cid in CONTAS:
        for nome in _arquivos(cid):
            f = SEG / nome
            if f.exists():
                f.replace(f.with_name(nome + ".desligado"))
    else:
        raise ValueError("conta desconhecida")
    if cid in CONTAS:
        _esquecer(cid)
    else:
        _anotar(cid, None)
    return {"ok": True, "estado": estado()[cid]}


def religar(cid: str) -> dict:
    """Volta a última conta desconectada (arquivos .desligado)."""
    if cid not in CONTAS:
        raise ValueError("esta conta religa pelo login")
    n = 0
    for nome in _arquivos(cid):
        d = SEG / (nome + ".desligado")
        if d.exists() and not _preenchido((SEG / nome).read_text(encoding="utf-8", errors="ignore") if (SEG / nome).exists() else ""):
            d.replace(SEG / nome)
            n += 1
    if not n:
        raise RuntimeError("não há conta anterior guardada")
    _esquecer(cid)
    r = testar(cid, False)
    return {"ok": True, "estado": r["estado"]}


_login_codex: dict = {"proc": None}


def entrar(cid: str) -> dict:
    """Abre o login oficial no navegador (Claude ou Codex). A pessoa entra com a própria conta."""
    if cid == "claude":
        _anotar("claude", None)
        return N.claude_conectar()
    if cid != "codex":
        raise ValueError("esta conta entra por chave")
    exe = shutil.which("codex")
    if not exe:
        return {"instalar": "npm install -g @openai/codex"}
    p = _login_codex["proc"]
    if not (p and p.poll() is None):
        _login_codex["proc"] = subprocess.Popen([exe, "login"], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=N.NO_WINDOW)
    _anotar("codex", None)
    return {"aguardando": True}
