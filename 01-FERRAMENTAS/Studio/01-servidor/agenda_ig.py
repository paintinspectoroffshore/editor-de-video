"""Agenda própria do X-GO Studio: publica no Instagram pela API oficial (insta.py), sem o Hermes.

Para quem não usa o Hermes (ou quer as duas filas). Os dados ficam em 08-dados/agenda-ig.json.
Fluxo (igual ao Hermes): aguardando (seu ok) → agendado (com horário) → publicando → publicado | erro.
Só publica o que o dono agendou (botão Agendar no painel = o ok). O agendador roda dentro do servidor do Studio,
então o Studio precisa estar ligado no horário. O MCP xgo-studio usa este mesmo módulo (o Claude gere a fila).
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import threading
import time
import uuid
from datetime import datetime
from pathlib import Path
from urllib.parse import quote

import nucleo as N

ARQ = N.DADOS / "agenda-ig.json"
INSTA = N.BIN / "insta.py"
MODOS = {"teste": "Reel de TESTE (só não seguidores)", "normal": "Reel normal (feed + aba Reels)", "sem_feed": "Só na aba Reels"}
MAX_LEGENDA, MAX_TAGS = 600, 5
ATRASO_MAX = 6 * 3600   # s: PC desligado no horário por mais que isso = não publica fora de hora, pede novo horário
_trava = threading.Lock()


# ---------------------------------------------------------------- arquivo
def _ler() -> list:
    d = N.ler_json(ARQ, [])
    return d if isinstance(d, list) else []


def _gravar(fila: list) -> None:
    tmp = ARQ.with_suffix(".tmp")
    tmp.write_text(json.dumps(fila, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, ARQ)


def _mexer(iid: str, fn):
    with _trava:
        fila = _ler()
        it = next((x for x in fila if x["id"] == iid), None)
        if not it:
            raise ValueError(f"item {iid} não está na agenda")
        fn(it)
        it["mudado"] = datetime.now().isoformat(timespec="seconds")
        _gravar(fila)
        return dict(it)


# ---------------------------------------------------------------- de onde vêm os posts
def _pasta_do_slug(slug: str) -> Path | None:
    for base in (N.MIDIA["projetos"], N.MIDIA["carrosseis"]):
        achadas = sorted(base.glob(f"*_{slug}"), key=lambda p: p.stat().st_mtime, reverse=True)
        if achadas:
            return achadas[0]
    return None


def _legenda_da_pasta(p: Path | None) -> str:
    if not p:
        return ""
    for n in ("legenda.txt", "LEGENDA.md"):
        if (p / n).exists():
            return (p / n).read_text(encoding="utf-8", errors="replace").strip()
    return ""


def _duracao(mp4: Path) -> float | None:
    try:
        r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
                           capture_output=True, text=True, timeout=20, creationflags=N.NO_WINDOW)
        return round(float(r.stdout.strip()), 1)
    except Exception:
        return None


def prontos() -> list:
    """Vídeos prontos (06-VIDEOS-PRONTOS/NN-slug.mp4, ainda não publicados) e carrosséis com slides, para pôr na agenda."""
    na_fila = {x.get("arquivo") for x in _ler() if x.get("status") not in ("descartado",)}
    out = []
    for p in [x for x in N.prontos_unicos() if x.parent == N.MIDIA["prontos"]][:60]:
        m = re.match(r"(\d+)\s*-\s*(.+)\.mp4$", p.name)
        slug = m.group(2).strip() if m else p.stem
        out.append({"tipo": "reel", "slug": slug, "arquivo": p.relative_to(N.RAIZ).as_posix(), "nome": p.name,
                    "na_agenda": p.relative_to(N.RAIZ).as_posix() in na_fila, "legenda": bool(_legenda_da_pasta(_pasta_do_slug(slug))),
                    "capa": "/api/miniatura?u=" + quote(N.url_midia("prontos", p.name), safe="")})
    for p in sorted(N.MIDIA["carrosseis"].iterdir(), key=lambda x: x.stat().st_mtime, reverse=True)[:30] if N.MIDIA["carrosseis"].is_dir() else []:
        pasta, slides = _paginas(p)
        if p.is_dir() and slides:
            rel = pasta.relative_to(N.RAIZ).as_posix()
            out.append({"tipo": "carrossel", "slug": p.name.split("_", 1)[-1], "arquivo": rel, "nome": p.name, "na_agenda": rel in na_fila,
                        "legenda": bool(_legenda_da_pasta(p)), "slides": len(slides),
                        "capa": _capa_carrossel(p.name, slides[0])})
    return out


def _paginas(p: Path) -> tuple[Path, list[Path]]:
    """Páginas do carrossel: as animadas (paginas/*.mp4) ou os slides .jpg."""
    for sub, padrao in (("paginas", "pagina*.mp4"), ("slides", "*.jpg")):
        l = sorted((p / sub).glob(padrao))
        if l:
            return p / sub, l
    return p / "slides", []


def _capa_carrossel(nome: str, arq: Path) -> str:
    u = N.url_midia("carrosseis", f"{nome}/{arq.parent.name}/{arq.name}")
    return u if arq.suffix == ".jpg" else "/api/miniatura?u=" + quote(u, safe="")


def tem_agendado() -> bool:
    """Há post com horário marcado? Enquanto houver, o servidor continua ligado mesmo com a janela fechada."""
    return any(x.get("status") in ("agendado", "publicando") for x in _ler())


# ---------------------------------------------------------------- regras da legenda
def checar_legenda(txt: str) -> list[str]:
    avisos = []
    if not txt.strip():
        avisos.append("sem legenda (crie legenda.txt na pasta do projeto ou edite aqui)")
    if len(txt) > MAX_LEGENDA:
        avisos.append(f"legenda com {len(txt)} caracteres (máx. {MAX_LEGENDA})")
    n = len(re.findall(r"(?<!\w)#\w+", txt))
    if n > MAX_TAGS:
        avisos.append(f"{n} hashtags (máx. {MAX_TAGS})")
    if re.search(r"(?im)^\s*(fontes?|cr[ée]ditos?)\s*:", txt):
        avisos.append("legenda com fontes/créditos (regra: ficam fora da legenda)")
    return avisos


# ---------------------------------------------------------------- ações
def listar(tudo: bool = False) -> dict:
    fila = _ler()
    if not tudo:
        fila = [x for x in fila if x.get("status") not in ("publicado", "descartado")]
    for it in fila:
        it["publica_em"] = datetime.fromtimestamp(it["publish_ts"]).strftime("%d/%m/%Y %H:%M") if it.get("publish_ts") else ""
        it["modo"] = MODOS.get(it.get("modo_id"), it.get("modo_id"))
        it["avisos"] = checar_legenda(it.get("legenda", ""))
    return {"ok": True, "fila": fila, "modos": MODOS, "agendador": _agendador_vivo, "fonte": "instagram"}


def adicionar(arquivo: str, quando: str = "", modo: str = "", legenda: str | None = None) -> dict:
    """Põe um post pronto na agenda como 'aguardando' (o seu ok vem depois, no Agendar)."""
    alvo = (N.RAIZ / arquivo).resolve()
    if N.RAIZ.resolve() not in alvo.parents or not alvo.exists():
        raise ValueError("arquivo fora do projeto ou inexistente")
    tipo = "reel" if alvo.suffix.lower() == ".mp4" else "carrossel"
    if tipo == "carrossel" and not 2 <= len(_paginas(alvo.parent)[1]) <= 10:
        raise ValueError("o carrossel precisa de 2 a 10 páginas")
    if tipo == "reel":
        m = re.match(r"(\d+)\s*-\s*(.+)\.mp4$", alvo.name)
        slug = m.group(2).strip() if m else alvo.stem
        pasta = _pasta_do_slug(slug)
        capa = "/api/miniatura?u=" + quote(N.url_midia("prontos", alvo.name), safe="") if alvo.parent == N.MIDIA["prontos"] else None
    else:
        pasta = alvo.parent
        slug = pasta.name.split("_", 1)[-1]
        alvo, pags = _paginas(pasta)
        capa = _capa_carrossel(pasta.name, pags[0])
    leg = legenda if legenda is not None else _legenda_da_pasta(pasta)
    sug = _ts(quando) if quando else None
    it = {"id": uuid.uuid4().hex[:6], "criado": datetime.now().isoformat(timespec="seconds"), "tipo": tipo, "titulo": slug,
          "slug": slug, "arquivo": alvo.relative_to(N.RAIZ.resolve()).as_posix(), "pasta": pasta.name if pasta else None,
          "status": "aguardando", "modo_id": modo if modo in MODOS else N.config()["modo_padrao"], "legenda": leg[:2200],
          "sugestao_ts": sug, "publish_ts": None, "capa_local": capa, "duracao_s": _duracao(alvo) if tipo == "reel" else None,
          "link": None, "erro": None}
    with _trava:
        fila = _ler()
        if any(x.get("arquivo") == it["arquivo"] and x.get("status") not in ("descartado", "publicado", "erro") for x in fila):
            raise ValueError("esse post já está na agenda")
        fila.append(it)
        _gravar(fila)
    return {"ok": True, "item": it, "avisos": checar_legenda(leg)}


def _ts(quando: str) -> float:
    q = (quando or "").strip()
    if not q or q.lower() == "agora":
        return time.time()
    for f in ("%Y-%m-%dT%H:%M", "%Y-%m-%d %H:%M", "%d/%m/%Y %H:%M", "%Y-%m-%dT%H:%M:%S"):
        try:
            return datetime.strptime(q, f).timestamp()
        except ValueError:
            pass
    raise ValueError("horário inválido (use AAAA-MM-DD HH:MM)")


def conferir(iid: str, quando: str = "", modo: str = "") -> dict:
    """Ensaio: confere arquivo, legenda, horário e a conta, sem publicar nem gravar nada."""
    it = next((x for x in _ler() if x["id"] == iid), None)
    if not it:
        raise ValueError("item não está na agenda")
    erros = []
    if not (N.RAIZ / it["arquivo"]).exists():
        erros.append("arquivo sumiu: " + it["arquivo"])
    erros += checar_legenda(it.get("legenda", ""))
    ts = _ts(quando) if quando else (it.get("publish_ts") or it.get("sugestao_ts") or time.time())
    if ts < time.time() - 60:
        erros.append("horário no passado (vai publicar assim que agendar)")
    conta = conta_ok()
    if not conta["ok"]:
        erros.append(conta["erro"])
    return {"ok": not erros, "erro": "; ".join(erros) if erros else None, "publica_em": datetime.fromtimestamp(ts).strftime("%d/%m/%Y %H:%M"),
            "modo": modo or it.get("modo_id"), "conta": conta.get("conta")}


_conta_cache = {"t": 0, "v": None}


def conta_ok() -> dict:
    if _conta_cache["v"] and time.time() - _conta_cache["t"] < 600:
        return _conta_cache["v"]
    import contas
    if not contas._ler("instagram").get("token"):
        v = {"ok": False, "erro": "Instagram ainda não conectado"}
    else:
        r = subprocess.run([N.PY, "-X", "utf8", str(INSTA), "conferir"], cwd=N.RAIZ, capture_output=True, text=True,
                           encoding="utf-8", errors="replace", timeout=60, creationflags=N.NO_WINDOW)
        txt = (r.stdout + r.stderr).strip()
        conta = re.search(r"(@[\w.]+)[^\n]*", txt)
        v = {"ok": r.returncode == 0 and "✗" not in txt, "conta": conta.group(0) if conta else None,
             "erro": None if r.returncode == 0 else (txt.splitlines() or ["falha ao conferir a conta"])[-1]}
    _conta_cache.update(t=time.time(), v=v)
    return v


def agendar(iid: str, quando: str = "", modo: str = "") -> dict:
    """O ok do dono: entra no agendador com horário (vazio = agora)."""
    ts = _ts(quando)

    def f(it):
        if it["status"] not in ("aguardando", "agendado", "erro"):
            raise ValueError(f"não dá para agendar um item {it['status']}")
        it.update(status="agendado", publish_ts=ts, erro=None)
        if modo in MODOS:
            it["modo_id"] = modo
    return {"ok": True, "item": _mexer(iid, f)}


def desagendar(iid: str) -> dict:
    def f(it):
        if it["status"] != "agendado":
            raise ValueError("item não está agendado")
        it.update(status="aguardando", publish_ts=None)
    return {"ok": True, "item": _mexer(iid, f)}


def descartar(iid: str) -> dict:
    def f(it):
        if it["status"] == "publicando":
            raise ValueError("já está publicando")
        it["status"] = "descartado"
    return {"ok": True, "item": _mexer(iid, f)}


def mudar(iid: str, quando: str | None = None, modo: str | None = None, legenda: str | None = None) -> dict:
    """Muda horário (mantém o status), modo e/ou legenda."""
    def f(it):
        if it["status"] in ("publicando", "publicado"):
            raise ValueError(f"item já {it['status']}")
        if legenda is not None:
            it["legenda"] = legenda[:2200]
        if modo:
            if modo not in MODOS:
                raise ValueError("modo inválido: " + ", ".join(MODOS))
            it["modo_id"] = modo
        if quando:
            it["publish_ts" if it["status"] == "agendado" else "sugestao_ts"] = _ts(quando)
    return {"ok": True, "item": _mexer(iid, f)}


def publicar_agora(iid: str) -> dict:
    """Antecipa para agora um item JÁ agendado pelo dono. Não publica o que só está aguardando o ok."""
    it = next((x for x in _ler() if x["id"] == iid), None)
    if not it:
        raise ValueError("item não está na agenda")
    if it["status"] != "agendado":
        raise ValueError("só publica item já agendado pelo dono (status 'agendado'); este está " + it["status"])
    _mexer(iid, lambda x: x.update(publish_ts=time.time()))
    threading.Thread(target=_rodada, daemon=True).start()
    return {"ok": True, "aviso": "publicação iniciada; acompanhe o status na Agenda"}


# ---------------------------------------------------------------- agendador
_agendador_vivo = False


def _publicar(it: dict) -> tuple[bool, str, str | None]:
    leg = N.CACHE / f"agenda-{it['id']}.txt"
    leg.parent.mkdir(parents=True, exist_ok=True)
    leg.write_text(it.get("legenda", ""), encoding="utf-8")
    alvo = N.RAIZ / it["arquivo"]
    if it["tipo"] == "reel":
        cmd = [N.PY, "-X", "utf8", str(INSTA), "reel", str(alvo), str(leg)]
        if it.get("modo_id") == "teste":
            cmd += ["--teste", "MANUAL"]
        if it.get("modo_id") == "sem_feed":
            cmd += ["--sem-feed"]
    else:
        cmd = [N.PY, "-X", "utf8", str(INSTA), "carrossel", str(alvo), str(leg)]
    try:
        r = subprocess.run(cmd, cwd=N.RAIZ, capture_output=True, text=True, encoding="utf-8", errors="replace",
                           timeout=1800, creationflags=N.NO_WINDOW)
        txt = (r.stdout + "\n" + r.stderr).strip()
    finally:
        leg.unlink(missing_ok=True)
    link = re.search(r"https://www\.instagram\.com/\S+", txt)
    ok = r.returncode == 0 and "publicad" in txt.lower()
    return ok, txt[-600:], link.group(0) if link else None


def _rodada():
    agora = time.time()
    with _trava:
        fila = _ler()
        vez = [x for x in fila if x.get("status") == "agendado" and (x.get("publish_ts") or 0) <= agora]
        tarde = [x for x in vez if agora - x["publish_ts"] > ATRASO_MAX]
        for x in vez:
            x["status"] = "publicando"
        for x in tarde:
            x.update(status="erro", erro=f"o PC estava desligado em {datetime.fromtimestamp(x['publish_ts']):%d/%m às %H:%M}. Escolha outro horário e agende de novo")
        if vez:
            _gravar(fila)
        vez = [x for x in vez if x not in tarde]
    for it in vez:
        try:
            ok, log, link = _publicar(it)
        except Exception as e:
            ok, log, link = False, str(e), None
        _mexer(it["id"], lambda x: x.update(status="publicado" if ok else "erro", link=link, erro=None if ok else log[-300:],
                                            publicado_em=datetime.now().isoformat(timespec="seconds") if ok else None))


def iniciar():
    """Thread do agendador (servidor do Studio). Confere a cada 60 s."""
    global _agendador_vivo
    if _agendador_vivo:
        return
    _agendador_vivo = True
    with _trava:  # se o servidor caiu no meio de uma publicação, marca para conferir
        fila = _ler()
        mudou = False
        for x in fila:
            if x.get("status") == "publicando":
                x.update(status="erro", erro="o Studio desligou durante a publicação: confira no Instagram antes de agendar de novo")
                mudou = True
        if mudou:
            _gravar(fila)

    def laco():
        while True:
            try:
                _rodada()
            except Exception as e:  # nunca derruba o agendador
                print("agenda-ig:", e, flush=True)
            time.sleep(60)
    threading.Thread(target=laco, daemon=True).start()
