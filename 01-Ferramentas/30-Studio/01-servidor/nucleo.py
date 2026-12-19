"""Núcleo do X-GO Studio: lê o projeto (estilos, atlas, catálogo, projetos, skills) e dispara o Claude Code.

Usado pelo servidor web (servidor.py) e pelo servidor MCP (03-mcp/mcp_studio.py): uma fonte só.
Nada aqui lê o conteúdo de 00-Sistema/08-Segredos/ (só confere se o arquivo existe).
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import uuid
from datetime import datetime, timedelta
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
RAIZ = STUDIO.parents[1]
BIN = RAIZ / "00-Sistema" / "01-Bin"
DADOS = STUDIO / "08-dados"
PEDIDOS = DADOS / "pedidos"
LOGS = DADOS / "logs"
CACHE = DADOS / "cache"
BIBLIO = DADOS / "biblioteca"
for _d in (PEDIDOS, LOGS, CACHE, BIBLIO):
    _d.mkdir(parents=True, exist_ok=True)

ATLAS = RAIZ / ".claude" / "skills" / "motion-3d-por-referencia" / "atlas"
CATALOGO = RAIZ / "02-Referencias" / "02-Catalogo"        # 00-Indices + 01-3D ... 14-Outros (NN_nome dentro)
COLECOES = RAIZ / "02-Referencias" / "04-Colecoes"
FRAMES_DIR = RAIZ / "02-Referencias" / "03-Frames"            # por tipo de vídeo
MIDIA = {  # raiz pública /midia/<nome>/... -> pasta real (só leitura)
    "atlas": ATLAS,
    "prontos": RAIZ / "06-Videos-Prontos",
    "projetos": RAIZ / "04-Projetos",
    "carrosseis": RAIZ / "05-Carrosseis",
    "frames": FRAMES_DIR,
    "colecoes": COLECOES,
    "catalogo": CATALOGO,
    "biblioteca": BIBLIO,
    "ref": STUDIO / "06-referencia-video",
    "carrossel-ref": RAIZ / ".claude" / "skills" / "criador-de-carrosseis",  # capas da aula + acervo (modelos C37–C45)
}
PY = sys.executable or "python"
if PY.lower().endswith("pythonw.exe"):  # rodando sem janela: filhos usam python.exe (com CREATE_NO_WINDOW)
    PY = PY[:-len("pythonw.exe")] + "python.exe"
NO_WINDOW = 0x08000000 if os.name == "nt" else 0


# ---------------------------------------------------------------- utilidades
def ler_json(p: Path, padrao=None):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception:
        return padrao


def gravar_json(p: Path, dado) -> None:
    tmp = Path(str(p) + ".tmp")
    tmp.write_text(json.dumps(dado, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, p)


def url_midia(raiz: str, rel: Path | str) -> str:
    from urllib.parse import quote
    return f"/midia/{raiz}/" + quote(str(rel).replace("\\", "/"))


def caminho_midia(raiz: str, rel: str) -> Path | None:
    """Resolve /midia/<raiz>/<rel> para um arquivo real, sem sair da pasta (evita ../)."""
    base = MIDIA.get(raiz)
    if not base:
        return None
    p = (base / rel).resolve()
    try:
        p.relative_to(base.resolve())
    except ValueError:
        return None
    return p if p.is_file() else None


def _rel_ou_none(raiz: str, rel: str | None):
    if not rel:
        return None
    r, _, resto = rel.partition("/")
    if caminho_midia(r, resto):
        return url_midia(r, resto)
    if r == "prontos" and caminho_midia(r, "_publicados/" + resto):  # vídeo já postado foi movido
        return url_midia(r, "_publicados/" + resto)
    return None


def _prontos_mp4():
    """Vídeos prontos + já publicados (06-Videos-Prontos/ e 06-Videos-Prontos/_publicados/), mais novos primeiro."""
    base = MIDIA["prontos"]
    arqs = list(base.glob("*.mp4")) + list((base / "_publicados").glob("*.mp4"))
    return sorted(arqs, key=lambda p: p.stat().st_mtime, reverse=True)


def slug_base(s: str) -> str:
    """Nome do trabalho sem número, versão ou sobra (212-vaga-dos-agentes-v2 → vaga-dos-agentes)."""
    s = re.sub(r"^\d+\s*-\s*", "", s or "").strip().lower()
    while True:
        n = re.sub(r"[-_ ](v\d+|final|nov[oa]|copia|corrigid[oa]|refeito|antig[oa])$", "", s)
        if n == s or not n:
            return s
        s = n


def um_de_cada(lst: list, chave) -> list:
    """Fica o primeiro de cada chave (mande a lista já com o mais novo na frente)."""
    vistos, out = set(), []
    for x in lst:
        k = chave(x)
        if k not in vistos:
            vistos.add(k)
            out.append(x)
    return out


def prontos_unicos() -> list[Path]:
    """Vídeos prontos sem versão repetida: de v1 e v2 do mesmo trabalho, vale a mais nova. Nenhum arquivo é apagado."""
    return um_de_cada(_prontos_mp4(), lambda p: slug_base(p.stem))


def slug_ok(s: str) -> str:
    import unicodedata
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", s)).strip("-")[:60]


_cache: dict = {}


_renovando: set = set()


def em_cache_fundo(chave: str, seg: float, fn, padrao):
    """Nunca bloqueia: 1ª chamada devolve a última leitura salva em disco (ou `padrao`) e calcula numa thread.
    Usado no que roda `claude` (Node leva de 2 s a 100 s na partida e travava a Visão geral)."""
    if chave + ":fn" not in _cache:
        arq = CACHE / f"_{chave}.json"
        semente = ler_json(arq)
        _cache.setdefault(chave, (0.0, padrao if semente is None else semente))

        def gravar(fn=fn):
            v = fn()
            try:
                gravar_json(arq, v)
            except Exception:
                pass
            return v
        _cache[chave + ":fn"] = gravar
    return em_cache(chave, seg, _cache[chave + ":fn"])


def fixar(chave: str, valor):
    """Leitura que acabou de ser feita de verdade: vale já, na memória e no disco."""
    _cache[chave] = (time.time(), valor)
    gravar_json(CACHE / f"_{chave}.json", valor)
    return valor


def em_cache(chave: str, seg: float, fn):
    """Cache com renovação em segundo plano: vencido, devolve o valor antigo na hora e recalcula numa thread."""
    agora = time.time()
    v = _cache.get(chave)
    if v and agora - v[0] < seg:
        return v[1]
    if v and chave not in _renovando:
        _renovando.add(chave)

        def renovar():
            try:
                _cache[chave] = (time.time(), fn())
            finally:
                _renovando.discard(chave)
        threading.Thread(target=renovar, daemon=True).start()
        return v[1]
    if v:
        return v[1]
    dado = fn()
    _cache[chave] = (agora, dado)
    return dado


# ---------------------------------------------------------------- estilos
# Prova de estilo: projeto com vídeo final pronto/publicado cujo montar.py/roteiro.json usa a marca do estilo.
REGRAS_PROVA = [("103", ("isometrico",)), ("102", ("colagem",)), ("01-D", ("q.recorte", "papercraft", "papel rasgado")),
                ("01-B", ("q.fala",)), ("01-C", ("pixel",)), ("01-R", ("repo_video",)), ("P", ("pincel",)),
                ("HQ", ('"composicao": "hq"', "hq(")), ("01-M", ("mesa=1", '"mesa": 1')), ("01-3D", ("q.obj",)), ("01", ("quadro",))]


def provas():
    def calc():
        prontos, out = _prontos_por_slug(), {}
        for pasta in sorted(MIDIA["projetos"].iterdir(), reverse=True):
            m = re.match(r"(?:\d{2}-\d{2}-\d{4}|\d{4}-\d{2}-\d{2})_(.+)$", pasta.name)
            if not m or m.group(1) not in prontos:
                continue
            txt = ""
            for arq in ("montar.py", "roteiro.json"):
                f = pasta / arq
                if f.exists():
                    txt += f.read_text(encoding="utf-8", errors="ignore")[:20000].lower()
            for eid, chaves in REGRAS_PROVA:
                if any(c in txt for c in chaves):
                    out.setdefault(eid, []).append({"video": prontos[m.group(1)], "titulo": m.group(1), "pasta": pasta.name})
        return out
    return em_cache("provas", 600, calc)


def motores() -> dict:
    """Ficha de cada motor (04-estilos/motores.json): tecnologia, skill, referência, modelo, comandos, validação."""
    return ler_json(STUDIO / "04-estilos" / "motores.json", {"motores": {}}).get("motores", {})


def ficha_txt(e: dict | None) -> str:
    """Texto curto da ficha do motor do card, injetado no pedido ao Claude."""
    m = motores().get((e or {}).get("motor") or "")
    if not m:
        return ""
    sub = lambda x: x.replace("<id>", e["id"])
    return ("\nFICHA DO CARD " + e["id"] + f" · motor {m['nome']} ({m['tecnologia']}); skill `{m['skill']}`; formato {m.get('formato', e.get('formato'))}.\n"
            f"- Para que serve: {m['serve_para']}\n- Referência (leia antes de criar): " + " · ".join(sub(r) for r in m["referencia"]) + "\n"
            f"- Modelo de projeto: {m['modelo_projeto']}\n- Comandos (00-Sistema/01-Bin): " + " → ".join(m["comandos"]) + "\n"
            f"- Validar antes de mostrar: {m['validar']}\n- Manual do agente: 01-Ferramentas/30-Studio/05-docs/00-MANUAL-DO-AGENTE.md (leia só a seção do motor).")


def _producao():
    reg = ler_json(STUDIO / "04-estilos" / "estilos.json", {"estilos": []})["estilos"]
    pv = provas()
    out = []
    for i, e in enumerate(reg, 1):
        out.append({
            "id": e["id"], "numero": i, "nome": e["nome"], "familia": e["familia"], "selo": "Do estúdio",
            "formato": e["formato"], "duracao_s": None, "descricao": e["descricao"], "bom_para": e.get("bom_para", ""),
            "video": _rel_ou_none("", e.get("video")), "poster": _rel_ou_none("", e.get("poster")),
            "skill": e.get("skill"), "comando": " ".join(["python"] + e["comando_novo"]) if e.get("comando_novo") else None,
            "comando_novo": e.get("comando_novo"), "grupo": "estilos", "status": e.get("status", ""),
            "passos": e.get("passos", []), "_prompt": e.get("prompt", ""), "entrega": e.get("entrega"),
            "previa_imgs": [u for u in (_rel_ou_none("", x) for x in e.get("previa_imgs") or []) if u],
            "provas": (pv.get(e.get("prova_de") or e["id"]) or [])[:8], "n_provas": len(pv.get(e.get("prova_de") or e["id"]) or []),
            "motor": e.get("motor"), "motor_nome": (motores().get(e.get("motor") or "") or {}).get("nome"),
        })
        if not out[-1]["video"] and out[-1]["provas"]:
            out[-1]["video"] = out[-1]["provas"][0]["video"]
    return out


OPUS_GUIA = RAIZ / "01-Ferramentas" / "26-Refs-motion" / "lemo-opuscar" / "styles"
OPUS_DEMOS = FRAMES_DIR / "15-Opuscar" / "demos"


def _capa_demo(base: str):
    """Capa do card = quadro do vídeo de demo (gera o .jpg na 1ª vez com ffmpeg); sem demo, None."""
    mp4, jpg = OPUS_DEMOS / f"{base}.mp4", OPUS_DEMOS / f"{base}.jpg"
    if not mp4.exists():
        return None
    if not jpg.exists() or jpg.stat().st_mtime < mp4.stat().st_mtime:
        try:
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", "6", "-i", str(mp4), "-frames:v", "1",
                            "-vf", "scale=480:-2", "-q:v", "4", str(jpg)], timeout=20, check=False,
                           creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        except (OSError, subprocess.SubprocessError):
            return None
    return _rel_ou_none("", f"frames/15-Opuscar/demos/{base}.jpg")


def _assin_demos() -> str:
    """Muda quando entra/sai/regrava um vídeo de demo ou o estilos.json: o card mostra o vídeo novo na hora, sem reiniciar."""
    try:
        hf = STUDIO / "04-estilos" / "hyperframes.json"
        return str(sum(int(f.stat().st_mtime) + f.stat().st_size for f in OPUS_DEMOS.glob("*.mp4"))
                   + (int(hf.stat().st_mtime) if hf.exists() else 0)
                   + int((STUDIO / "04-estilos" / "estilos.json").stat().st_mtime))
    except OSError:
        return "0"
VIAB = {"🟢": "pronto (SVG/CSS no Remotion)", "🟡": "pronto (precisa de textura/arte)", "🔴": "pronto via estilo reserva"}


def _opuscar():
    md = RAIZ / "02-Referencias" / "01-Docs" / "01-Estilo-e-Direcao" / "OPUSCAR.md"
    if not md.exists():
        return []
    conf = ler_json(STUDIO / "04-estilos" / "opuscar.json", {}) or {}
    equiv, reserva, comps = conf.get("equivale", {}), conf.get("reserva", {}), conf.get("composicoes", {})
    txt = md.read_text(encoding="utf-8")
    parte = txt.split("## Os 99", 1)[-1]
    out = []
    for linha in parte.splitlines():
        c = [x.strip() for x in linha.strip().strip("|").split("|")]
        if len(c) < 7 or not c[0].isdigit():
            continue
        num, slug, nome, fam, uso, viab, poster = c[:7]
        slug = slug.strip("`")
        nome = conf.get("nome", {}).get(slug) or nome.replace("⭐", "").strip()
        poster = poster.strip("`")
        guia = f"01-Ferramentas/26-Refs-motion/lemo-opuscar/styles/{slug}/STYLE.md"
        res = reserva.get(slug)
        comp = comps.get(slug)
        extra = (f"\n- Este estilo é 🔴 nesta máquina (GTX 750): produza pelo card reserva {res}, levando a paleta, a tipografia e o movimento nativo de `{slug}`."
                 if res else "")
        out.append({
            "id": f"OP-{int(num):02d}", "numero": int(num), "nome": nome, "familia": fam, "selo": "Opuscar",
            "formato": "9:16", "demo_formato": "16:9" if slug in conf.get("demo_horizontal", []) else "9:16", "duracao_s": None, "descricao": conf.get("descricao", {}).get(slug) or f"Estilo de filme Opuscar `{slug}` · {fam}. {uso}",
            "bom_para": uso, "video": _rel_ou_none("", f"frames/15-Opuscar/demos/{int(num):02d}_{slug}.mp4"), "poster": _capa_demo(f"{int(num):02d}_{slug}") or _rel_ou_none("", f"frames/15-Opuscar/{poster}"),
            "skill": "opuscar", "comando": "python 00-Sistema/01-Bin/produzir.py novo <slug>",
            "comando_novo": ["00-Sistema/01-Bin/produzir.py", "novo", "<slug>"], "grupo": "estilos",
            "status": f"{viab} {VIAB.get(viab, '')}".strip(), "viab": viab, "slug_opuscar": slug, "guia": guia,
            "equivale": equiv.get(slug), "reserva": res, "composicao": comp,
            "destaque": "⭐" in linha,
            "passos": [f"ler {guia} (Essência, Cor, Tipo, Movimento) + pôster", "roteiro (aprovação)", "voz Well (padrao01.py voz)",
                       f"composição {comp or 'src/opuscar/<Estilo>.tsx'} no Remotion", "padrao01.py previa/entrega (Hermes)"],
            "_prompt": (f"Quero um Reel 9:16 no estilo Opuscar \"{nome}\" (`{slug}`, card OP-{int(num):02d}), com a skill opuscar, sobre: [TEMA DO VÍDEO].\n\n"
                        f"- Guia do estilo: {guia} + pôster 02-Referencias/03-Frames/15-Opuscar/{poster}.\n"
                        + (f"- Composição pronta: {comp} (01-Ferramentas/27-Remotion/src/opuscar/).\n" if comp else "")
                        + f"- Gancho: [FRASE OU \"proponha 3\"].\n- O que precisa aparecer: [PONTOS PRINCIPAIS].\n"
                        f"- Conclusão: [DESFECHO OU PERGUNTA].\n- Duração: até [SEGUNDOS] s.{extra}"),
        })
    return out


def validar_estilos():
    """Confere cada card de reel 9:16 (estúdio + Opuscar): arquivos, motor, skill, guia, pôster/vídeo e reserva.
    Devolve {id: {"ok": bool, "falhas": [...]}}. Usado pela galeria (selo) e por 07-testes/validar_estilos.py."""
    def calc():
        lst = todos_estilos()
        ids = {e["id"] for e in lst}
        mm = motores()
        skills = RAIZ / ".claude" / "skills"
        res = {}
        for e in lst:
            if e["grupo"] != "estilos" or "9:16" not in (e.get("formato") or ""):
                continue
            f = []
            if not mm.get(e.get("motor") or ""):
                f.append("motor sem ficha")
            if e.get("skill") and not (skills / e["skill"] / "SKILL.md").exists():
                f.append(f"skill {e['skill']} ausente")
            if e.get("comando_novo") and not (RAIZ / e["comando_novo"][0]).exists():
                f.append("script do comando ausente")
            if e.get("video") and not caminho_midia(*_split_midia(e["video"])):
                f.append("vídeo de prova sumiu")
            if e["selo"] == "Opuscar":
                if not (RAIZ / e["guia"]).exists():
                    f.append("STYLE.md ausente")
                if not e.get("poster"):
                    f.append("pôster ausente")
                if e.get("reserva") and e["reserva"] not in ids:
                    f.append(f"reserva {e['reserva']} não existe")
                if e.get("equivale") and e["equivale"] not in ids:
                    f.append(f"equivalente {e['equivale']} não existe")
            elif not (e.get("video") or e.get("previa_imgs")):
                f.append("sem vídeo de prova")
            res[e["id"]] = {"ok": not f, "falhas": f}
        return res
    return em_cache("validar:" + _assin_demos(), 300, calc)


def _split_midia(url: str):
    u = url.split("/midia/", 1)[-1] if "/midia/" in url else url
    raiz, _, resto = u.partition("/")
    from urllib.parse import unquote
    return raiz, unquote(resto)


ATLAS_PILOTO = ("/motion-3d-por-referencia atlas:{n:02d} ({nome}). Siga a skill pela porta do atlas: rode `{cmd}` "
                "(pasta, MÉTODO e código prontos) e pule a perícia. Do exemplo ficam o look, a técnica e o acabamento; "
                "objetos, cenário, personagens, história e textos são novos, feitos para o meu tema.\n\n"
                "Meu tema ou roteiro: [DIGA O SEU TEMA EM 1 FRASE]\nFormato: [16:9 / 9:16 VERTICAL / 4:5]\nDuração: [8 s]\n\n")


def _curto(txt: str, n: int) -> str:
    """Legenda resumida: 1ª frase; se ainda passar de n, corta na palavra com reticências."""
    t = re.split(r"(?<=[.!?:])\s", (txt or "").strip(), maxsplit=1)[0].rstrip(":")
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(",;") + "…"


def _atlas():
    out = []
    for f in sorted(ATLAS.glob("*/ficha.json")):
        d = ler_json(f, {}) or {}
        pasta = f.parent.name
        prompt = (f.parent / "PROMPT.md").read_text(encoding="utf-8") if (f.parent / "PROMPT.md").exists() else ""
        out.append({
            "id": f"3D-{int(d.get('numero', 0)):02d}", "numero": int(d.get("numero", 0)), "nome": d.get("nome", pasta),
            "familia": d.get("estilo", ""), "tipo": d.get("tipo", ""), "selo": "3D", "formato": d.get("proporcao", "16:9"),
            "duracao_s": d.get("duracao_s"), "descricao": d.get("descricao", ""), "bom_para": d.get("bom_para", ""),
            "video": _rel_ou_none("", f"atlas/{pasta}/previa.mp4"), "poster": _rel_ou_none("", f"atlas/{pasta}/poster.jpg"),
            "skill": "motion-3d-por-referencia", "comando": f"python .claude/skills/motion-3d-por-referencia/scripts/atlas.py {int(d.get('numero', 0))}",
            "comando_novo": ["00-Sistema/01-Bin/mundos.py", "novo", "<slug>", f"3D-{int(d.get('numero', 0)):02d}"], "grupo": "3d", "status": "aprovado " + d.get("aprovado_em", ""), "pasta_atlas": pasta,
            "passos": [f"atlas.py {int(d.get('numero', 0))} (ficha, MÉTODO, código para copiar)", "scripts/novo-projeto.py", "apagar o mundo do exemplo e montar as cenas do DESIGN.md", "node render.mjs cards (prancha)", "node render.mjs (vídeo)"],
            "estilo": d.get("estilo", ""), "formato_txt": d.get("formato", ""), "aprovado_em": d.get("aprovado_em", ""),
            "resumo": _curto(d.get("descricao", ""), 110), "bom_curto": _curto(d.get("bom_para", ""), 90),
            "cola": f"/motion-3d-por-referencia atlas:{int(d.get('numero', 0)):02d} ({d.get('nome', pasta)}). Meu tema: ",
            "_prompt": prompt,
        })
    return out


def _inspiracao():
    nomes = {}
    ind = CATALOGO / "00-Indices" / "INDICE.md"
    if ind.exists():
        for linha in ind.read_text(encoding="utf-8").splitlines():
            c = [x.strip() for x in linha.strip().strip("|").split("|")]
            if len(c) >= 4 and c[0].isdigit():
                nomes[c[1].strip("`")] = (c[2], c[3], c[4] if len(c) > 4 else "")
    out = []
    for d in sorted(CATALOGO.glob("[0-9]*/[0-9]*_*")):
        if not d.is_dir():
            continue
        num, _, slug = d.name.partition("_")
        nome, tipo, pegar = nomes.get(slug, (slug.replace("-", " ").capitalize(), "visual", ""))
        poster = None
        for cand in (f"frames/{d.parent.name}/{d.name}.jpg", f"catalogo/{d.parent.name}/{d.name}/frame.jpg"):
            poster = poster or _rel_ou_none("", cand)
        video = _rel_ou_none("", f"catalogo/{d.parent.name}/{d.name}/video.mp4")
        out.append({
            "id": f"INS-{d.name}", "numero": int(num) if num.isdigit() else 0, "nome": nome.strip("`"), "familia": tipo,
            "selo": "Inspiração", "formato": "9:16", "duracao_s": None, "descricao": pegar, "bom_para": pegar,
            "video": video, "poster": poster, "skill": "catalogo", "comando": "python 00-Sistema/01-Bin/padrao01.py novo <slug>",
            "comando_novo": ["00-Sistema/01-Bin/padrao01.py", "novo", "<slug>"], "grupo": "inspiracao", "status": tipo,
            "passos": [f"ler 02-Referencias/02-Catalogo/{d.parent.name}/{d.name}/ (REF.md, DNA.md, BIBLIOTECA se houver)", "produzir no padrão 01 com a gramática da referência"],
            "_prompt": (f"Quero um Reel inspirado na referência {num} \"{nome}\" do catálogo (02-Referencias/02-Catalogo/{d.parent.name}/{d.name}/: leia REF.md e DNA.md; "
                        f"estudo, não cópia) sobre: [TEMA DO VÍDEO].\n\n- O que pegar da referência: [{pegar or 'RITMO, CORES, TRANSIÇÕES'}].\n"
                        f"- Gancho: [FRASE OU \"proponha 3\"].\n- Duração: até [SEGUNDOS] s."),
        })
    return out


def _meus():
    base = MIDIA["prontos"]
    out = []
    for p in prontos_unicos():
        m = re.match(r"(\d+)\s*-\s*(.+)\.mp4$", p.name)
        num, slug = (int(m.group(1)), m.group(2).strip()) if m else (0, p.stem)
        out.append({
            "id": f"MEU-{p.stem}", "numero": num, "nome": slug.replace("-", " ").capitalize(), "familia": "Vídeo pronto",
            "selo": "Seu", "formato": "9:16", "duracao_s": None, "descricao": f"06-Videos-Prontos/{p.name}",
            "bom_para": "Fazer outro vídeo no mesmo estilo deste.", "video": url_midia("prontos", p.relative_to(base).as_posix()), "poster": None,
            "skill": "quadro", "comando": "python 00-Sistema/01-Bin/padrao01.py novo <slug>",
            "comando_novo": ["00-Sistema/01-Bin/padrao01.py", "novo", "<slug>"], "grupo": "meus", "status": "pronto",
            "passos": [f"achar o projeto de origem em 04-Projetos/*_{slug}", "copiar o montar.py como modelo", "padrao01.py novo/voz/previa/entrega"],
            "_prompt": (f"Quero um vídeo novo no MESMO ESTILO de 06-Videos-Prontos/{p.name} (ache o projeto de origem em 04-Projetos/*_{slug} e "
                        f"use o montar.py dele como modelo) sobre: [TEMA DO VÍDEO].\n\n- Gancho: [FRASE OU \"proponha 3\"].\n- Duração: até [SEGUNDOS] s."),
        })
    return out


HF_INDICE = STUDIO / "04-estilos" / "hyperframes.json"
def _hyperframes():
    """Blocos/exemplos do HyperFrames (heygen-com/hyperframes, Apache-2.0) com prévia oficial baixada (github_motion.py)."""
    d = ler_json(HF_INDICE, {"itens": []}) or {"itens": []}
    out = []
    tipos = {"block": "bloco", "component": "componente", "example": "exemplo"}
    for i, it in enumerate(d.get("itens", []), 1):
        video = _rel_ou_none("", f"colecoes/06-Hyperframes/previas/{it['nome']}.mp4")
        if not video:
            continue
        w, hh = it.get("w") or 1920, it.get("h") or 1080
        fmt = "9:16" if hh > w else ("1:1" if hh == w else "16:9")
        nome = it.get("titulo_pt") or it.get("titulo") or it["nome"]
        desc = it.get("descricao_pt") or it.get("descricao", "")
        tags = ", ".join(it.get("tags", [])[:6])
        tipo = tipos.get(it.get("tipo"), it.get("tipo"))
        out.append({
            "id": f"HF-{it['nome']}", "numero": i, "nome": nome, "familia": f"HyperFrames (GitHub) · {tipo}", "selo": "HyperFrames",
            "formato": fmt, "duracao_s": it.get("duracao"), "descricao": desc + " Prévia original (texto em inglês; traduzir ao usar).",
            "bom_para": tags, "video": video, "poster": None, "skill": "hyperframes-registry", "motor": "hyperframes",
            "comando": f"python 00-Sistema/01-Bin/github_motion.py hf-novo <slug> {it['nome']}",
            "comando_novo": ["00-Sistema/01-Bin/github_motion.py", "hf-novo", "<slug>", it["nome"]], "grupo": "estilos",
            "status": "SOB PEDIDO", "passos": [f"github_motion.py hf-novo <slug> {it['nome']}", "textos e variáveis em PT-BR (skill hyperframes-registry)",
                                               "npx hyperframes lint + preview (skill hyperframes-cli)", "npx hyperframes render", "enviar.py reel"],
            "_prompt": (f"Quero um vídeo com o bloco HyperFrames \"{nome}\" (`{it['nome']}`, card HF-{it['nome']}), skills hyperframes + hyperframes-registry, sobre: [TEMA].\n\n"
                        f"- Formato: {fmt} ({w}x{hh}), {it.get('duracao')} s na prévia.\n- Comece com: python 00-Sistema/01-Bin/github_motion.py hf-novo <slug> {it['nome']}\n"
                        f"- Textos na tela: [FRASES EM PT-BR] (traduza tudo que vier em inglês).\n- Cores/marca: [X-GO ou outra].\n\nPare na prévia para eu aprovar."),
        })
    return out


def todos_estilos():
    def calc():
        lst = _atlas() + _producao() + _opuscar() + _hyperframes() + _inspiracao() + _meus()
        por_grupo = {"3d": "motor3d", "inspiracao": "catalogo", "meus": "meu-video"}
        mm = motores()
        for e in lst:  # todo card tem motor (ficha no pedido + PROJETO.json)
            if not e.get("motor"):
                e["motor"] = "opuscar" if e.get("skill") == "opuscar" else por_grupo.get(e["grupo"])
            e.setdefault("motor_nome", (mm.get(e.get("motor") or "") or {}).get("nome"))
        lst.sort(key=lambda e: e.get("selo") == "Opuscar" and not e.get("video"))  # Opuscar com demo antes dos sem demo
        return lst
    return em_cache("estilos:" + _assin_demos(), 300, calc)


def _publico(e):
    d = {k: v for k, v in e.items() if not k.startswith("_") and k != "comando_novo"}
    if d.get("video") and not d.get("poster"):  # capa gerada do próprio vídeo (ffmpeg, cache)
        from urllib.parse import quote
        d["poster"] = "/api/miniatura?u=" + quote(d["video"], safe="")
    return d


# Mesmo visual de outro card (só muda o texto ou o formato): fora das galerias; continuam valendo pelo id.
REPETIDOS = set(ler_json(STUDIO / "04-estilos" / "repetidos.json", {}) or {})


def _tem_blender() -> bool:
    return bool(shutil.which("blender") or list(Path("C:/Program Files/Blender Foundation").glob("*/blender.exe")))


def _remotion_tem(nome: str) -> bool:
    def calc():
        src = next(RAIZ.glob("01-[Ff]*/27-Remotion")) / "src"
        return "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in src.rglob("*.tsx"))
    return nome in em_cache("remotion-src", 3600, calc)


def falta_no_card(e: dict) -> list[str]:
    """Regra do dono (16/12/2026): só aparece para escolher o modelo COMPLETO, que dá para produzir neste PC. Lista vazia = completo.
    O card incompleto continua valendo pelo id e nas pastas, como referência."""
    m, cmd, f = motores().get(e.get("motor") or "") or {}, str(e.get("comando") or ""), []
    if not e.get("video"): f.append("vídeo de exemplo")
    if not (e.get("skill") and (RAIZ / ".claude/skills" / e["skill"] / "SKILL.md").exists()): f.append("skill")
    if not (m.get("tecnologia") and m.get("comandos")): f.append("motor")
    if not e.get("descricao"): f.append("descrição da arte")
    if not e.get("passos"): f.append("passo a passo")
    s = re.search(r"00-Sistema/01-Bin/\w+\.py", cmd)
    if not cmd or (s and not (RAIZ / s[0]).exists()): f.append("comando")
    if "gh-novo" in cmd and "· " in str(e.get("referencia") or ""):
        if not (RAIZ / e["referencia"].split("· ", 1)[1].strip()).exists(): f.append("código do exemplo")
    if e.get("selo") == "Opuscar":
        c = re.findall(r"composição (Opuscar\w+)", " ".join(e.get("passos") or []))
        if not c or not _remotion_tem(c[0]): f.append("código do exemplo")
    if str(e.get("motor") or "").startswith("blender") and not _tem_blender(): f.append("Blender instalado")
    if e.get("motor") in ("vox-collage-broll", "style-motion"): f.append("serviço pago de imagem")
    return f


def _enquadre() -> dict:
    """enquadrar.py: onde está a ação em cada vídeo vertical, para a tela de exibição mostrar na horizontal."""
    return em_cache("enquadre", 60, lambda: ler_json(STUDIO / "04-estilos" / "enquadre.json", {}) or {})


def estilos(grupo: str | None = None, busca: str = "", todos: bool = False):
    lst = todos_estilos()
    if grupo:
        lst = [e for e in lst if e["grupo"] == grupo]
    lst = [e for e in lst if e["grupo"] != "estilos" or (todos and e.get("selo") != "Opuscar") or not falta_no_card(e)]
    if not todos:  # só o que tem vídeo real de prova (estilo sem vídeo não entra); Opuscar entra pelo pôster + validação
        val = validar_estilos()
        lst = [e for e in lst if ((e.get("video") or e.get("previa_imgs")) and e.get("status") != "novo")
               or (e.get("selo") == "Opuscar" and (val.get(e["id"]) or {}).get("ok"))]
    lst = [e for e in lst if not e.get("equivale") and e["id"] not in REPETIDOS]  # Opuscar que já é card do estúdio não aparece duplicado
    vistos, unicos = set(), []
    for e in lst:  # mesmo nome ou mesmo vídeo de prova = duplicado (fica o primeiro)
        k1, k2 = e["nome"].strip().lower(), e.get("video") or e.get("poster")
        if k1 in vistos or (k2 and k2 in vistos):
            continue
        vistos.update({k1} | ({k2} if k2 else set()))
        unicos.append(e)
    lst = unicos
    if busca:
        b = busca.lower()
        lst = [e for e in lst if b in (e["nome"] + " " + e["familia"] + " " + e["descricao"] + " " + e["id"]).lower()]
    val = validar_estilos()
    out = []
    for e in lst:
        d = _publico(e)
        if e["id"].startswith("HF-"):
            d["peca"] = True  # bloco para usar dentro de um vídeo, não é um modelo de vídeo
        q = _enquadre().get(e.get("video") or "")
        if q and "c" in q:
            d["enquadre"] = {k: q[k] for k in ("p", "c", "k")}
        if e["id"] in val:
            d["validado"] = val[e["id"]]["ok"]
        out.append(d)
    return out


def _mundos():
    """00-Sistema/01-Bin/mundos.py (lei do mundo novo, passo a passo, palavras proibidas): a mesma fonte das travas de render."""
    if "mundos" not in sys.modules:
        import importlib.util
        sp = importlib.util.spec_from_file_location("mundos", RAIZ / "00-Sistema" / "01-Bin" / "mundos.py")
        m = importlib.util.module_from_spec(sp)
        sp.loader.exec_module(m)
        sys.modules["mundos"] = m
    return sys.modules["mundos"]


_LACUNA_TEMA = re.compile(r"\[(?:DIGA O SEU TEMA[^\]]*|TEMA(?:,| DO V[ÍI]DEO)?[^\]]*|OBJETO/PRODUTO)\]")


def passos_do_card(e: dict) -> list[dict]:
    return _mundos().passos(e["id"], e["nome"], e.get("skill") or "quadro", e.get("comando"), e.get("passos") or [],
                            carrossel=e.get("formato") == "4:5" or "carross" in str(e.get("motor") or ""))


def pedido_do_card(e: dict) -> str:
    """Pedido completo de um card, igual para todos: tema, lei, passo a passo e, por último, a ficha técnica do exemplo."""
    mu = _mundos()
    lac = "[TEMA DO VÍDEO]"
    base = _LACUNA_TEMA.sub("(o meu pedido, no topo)", e["_prompt"].strip())
    if e["grupo"] == "3d":  # os "Exemplo: …" das lacunas descrevem o mundo da referência: fora do pedido
        base = re.sub(r"<!-- lei-do-mundo -->.*?<!-- /lei-do-mundo -->\s*", "", base, flags=re.S)
        base = re.sub(r"\s*(?:Ex(?:emplo|\.)s?:|ex\.:)[^\]]*(?=\])", "", base)
        base = base.replace("## Meu tema", "## O que o exemplo pede para preencher (tire tudo do meu roteiro)")
    cab = (ATLAS_PILOTO.format(n=e["numero"], nome=e["nome"], cmd=e["comando"]) if e["grupo"] == "3d"
           else f"Quero uma peça nova com o look do card {e['id']} ({e['nome']}), skill `{e.get('skill')}`.\n\nMeu tema ou roteiro: {lac}\n")
    tec = mu.tecnica(e["id"])
    return (cab.strip() + "\n\n" + mu.lei(e["id"]) + (f"- O que este card empresta: {tec}.\n" if tec else "") + "\n"
            + mu.passos_txt(passos_do_card(e))
            + "\n\nFICHA TÉCNICA DO EXEMPLO (serve só para o look e a técnica; todo objeto, cenário, personagem, história ou texto "
              "citado daqui para baixo é do exemplo e deve ser trocado pelo do meu roteiro)\n" + base)


def estilo(eid: str):
    e = next((x for x in todos_estilos() if x["id"].lower() == str(eid).lower()), None)
    if not e:
        return None
    pub, mu, ps = _publico(e), _mundos(), passos_do_card(e)
    pub["prompts"] = {
        "prompt": pedido_do_card(e),
        "perguntas": (f"Use \"{e['nome']}\" ({e['id']}, skill {e['skill']}) só como referência de look.\n\nMeu tema: [DIGA O SEU TEMA EM 1 FRASE].\n\n"
                      f"Antes de produzir, me faça as perguntas essenciais que faltarem e preencha você as lacunas deste estilo.\n\n"
                      + mu.lei(e["id"]) + "\n" + mu.passos_txt(ps)),
        "referencia": "",
    }
    mt = motores().get(e.get("motor") or "") or {}
    pub["ficha_motor"] = {"nome": mt.get("nome") or e.get("motor"), "tecnologia": mt.get("tecnologia"), "comandos": mt.get("comandos") or [], "passos": e.get("passos") or []}
    pub["mundo"] = {"proibido": mu.proibidas(e["id"]), "tecnica": mu.tecnica(e["id"]), "passos": ps}
    return pub


# ---------------------------------------------------------------- projetos
def _prontos_por_slug():
    idx = {}
    for base in (MIDIA["prontos"], MIDIA["prontos"] / "_publicados"):
        for p in base.glob("*.mp4") if base.exists() else []:
            m = re.match(r"\d+\s*-\s*(.+)\.mp4$", p.name)
            if m:
                rel = p.relative_to(MIDIA["prontos"]).as_posix()
                idx.setdefault(m.group(1).strip(), url_midia("prontos", rel))
    return idx


ETAPAS_REEL = ["pasta criada", "roteiro", "voz", "prévia pronta", "final pronto"]


def _estilo_de(pasta: Path) -> str:
    pj = ler_json(pasta / "PROJETO.json", None)
    if isinstance(pj, dict):  # {"estilo": {"id"}} (Studio) ou {"card": "CV-01", "estilo": "texto"} (github_motion, motionforge)
        est = pj.get("estilo")
        eid = est.get("id") if isinstance(est, dict) else pj.get("card") or est
        if eid:
            return str(eid)
    m = pasta / "montar.py"
    if m.exists():
        t = m.read_text(encoding="utf-8", errors="ignore")[:6000].lower()
        for chave, nome in (("poster104", "104"), ("estilos10", "105"), ("isometrico", "103"), ("colagem", "102"), ("quadro", "01")):
            if chave in t:
                return nome
    if (pasta / "roteiro.json").exists():
        return "Traço/legado"
    return "—"


def _data_de(nome: str):
    m = re.match(r"(\d{2})-(\d{2})-(\d{4})_", nome) or re.match(r"(\d{4})-(\d{2})-(\d{2})_", nome)
    if not m:
        return None
    a, b, c = m.groups()
    return f"{c}-{b}-{a}" if len(a) == 2 else f"{a}-{b}-{c}"


def _reel(p: Path, prontos):
    slug = p.name.split("_", 1)[-1]
    etapa = 0
    if (p / "ROTEIRO.md").exists() or (p / "roteiro.json").exists():
        etapa = 1
    aud = p / "audio"
    if aud.is_dir() and any(aud.glob("*.mp3")) or (aud.is_dir() and any(aud.glob("*.wav"))):
        etapa = 2
    mos = p / "previa" / "_MOSAICO.jpg"
    if mos.exists():
        etapa = 3
    final = prontos.get(slug)
    if final:
        etapa = 4
    rel = p.name
    if not mos.exists():  # sem mosaico: usa a prancha ou qualquer quadro da prévia como capa
        mos = next((p / "previa" / n for n in ("_PRANCHA.jpg", "_FINAL.jpg") if (p / "previa" / n).exists()),
                   next(iter(sorted((p / "previa").glob("*.jpg"))), mos) if (p / "previa").is_dir() else mos)
    return {
        "pasta": p.name, "slug": slug, "data": _data_de(p.name), "tipo": "reels", "estilo": _estilo_de(p),
        "etapa": ETAPAS_REEL[etapa], "etapa_n": etapa, "status": ETAPAS_REEL[etapa],
        "mosaico": url_midia("projetos", f"{rel}/previa/{mos.name}") if mos.exists() else None,
        "final": url_midia("projetos", f"{rel}/previa/_FINAL.jpg") if (p / "previa" / "_FINAL.jpg").exists() else None,
        "video": final, "atualizado": datetime.fromtimestamp(p.stat().st_mtime).isoformat(timespec="minutes"),
    }


def _carrossel(p: Path):
    slug = p.name.split("_", 1)[-1]
    etapa, estilo_c = 0, "—"
    if (p / "carrossel-animado.json").exists():
        etapa, estilo_c = 1, "C01"
    elif (p / "carrossel.json").exists():
        etapa, estilo_c = 1, "C-EST"
    paginas = sorted((p / "paginas").glob("pagina*.mp4")) if (p / "paginas").is_dir() else []
    slides = sorted((p / "slides").glob("*.jpg")) if (p / "slides").is_dir() else []
    mos = p / "_MOSAICO.jpg"
    if paginas or slides or mos.exists():
        etapa = 3
    return {
        "pasta": p.name, "slug": slug, "data": _data_de(p.name), "tipo": "carrosseis", "estilo": estilo_c,
        "etapa": ["pasta criada", "roteiro", "", "prévia pronta"][etapa], "etapa_n": etapa,
        "status": ["pasta criada", "json pronto", "", "prévia pronta"][etapa],
        "mosaico": url_midia("carrosseis", f"{p.name}/_MOSAICO.jpg") if mos.exists() else url_midia("carrosseis", f"{p.name}/slides/{slides[0].name}") if slides else None, "final": None,
        "video": url_midia("carrosseis", f"{p.name}/paginas/{paginas[0].name}") if paginas else None,
        "paginas": [url_midia("carrosseis", f"{p.name}/paginas/{x.name}") for x in paginas],
        "slides": [url_midia("carrosseis", f"{p.name}/slides/{x.name}") for x in slides],
        "atualizado": datetime.fromtimestamp(p.stat().st_mtime).isoformat(timespec="minutes"),
    }


def projetos(tipo: str = "todos", tudo: bool = False):
    """Um card por trabalho, só com imagem real (tudo=True traz também as versões antigas e as pastas sem prévia)."""
    def calc():
        prontos = _prontos_por_slug()
        r = [_reel(p, prontos) for p in MIDIA["projetos"].iterdir() if p.is_dir() and not p.name.startswith((".", "_"))]
        c = [_carrossel(p) for p in MIDIA["carrosseis"].iterdir() if p.is_dir() and not p.name.startswith((".", "_"))]
        return r, c
    r, c = em_cache("projetos", 15, calc)
    lst = r if tipo == "reels" else c if tipo == "carrosseis" else r + c
    lst = sorted(lst, key=lambda x: (x["data"] or "", x["atualizado"]), reverse=True)
    return lst if tudo else um_de_cada([x for x in lst if x["video"] or x["mosaico"]], lambda x: (x["tipo"], slug_base(x["slug"])))


def projeto(pasta: str, tipo: str = "reels"):
    base = MIDIA["carrosseis" if tipo == "carrosseis" else "projetos"]
    p = (base / pasta).resolve()
    if p.parent != base.resolve() or not p.is_dir():
        return None
    info = _carrossel(p) if tipo == "carrosseis" else _reel(p, _prontos_por_slug())
    def ler(n, lim=20000):
        f = p / n
        return f.read_text(encoding="utf-8", errors="ignore")[:lim] if f.exists() else None
    info["roteiro"] = ler("ROTEIRO.md") or ler("carrossel-animado.json") or ler("carrossel.json")
    info["legenda"] = ler("legenda.txt") or ler("LEGENDA.md")
    info["arquivos"] = sorted(x.name + ("/" if x.is_dir() else "") for x in p.iterdir())[:80]
    info["caminho"] = str(p)
    return info


# ---------------------------------------------------------------- outras telas
def biblioteca():
    vids = []
    for p in prontos_unicos():
        st = p.stat()
        vids.append({"nome": p.name, "url": url_midia("prontos", p.relative_to(MIDIA["prontos"]).as_posix()), "poster": None,
                     "publicado": p.parent.name == "_publicados",
                     "tamanho_mb": round(st.st_size / 1e6, 1), "data": datetime.fromtimestamp(st.st_mtime).isoformat(timespec="minutes")})
    imgs = [{"nome": p.name, "url": url_midia("biblioteca", p.name), "data": datetime.fromtimestamp(p.stat().st_mtime).isoformat(timespec="minutes")}
            for p in sorted(BIBLIO.glob("*.png"), key=lambda x: x.stat().st_mtime, reverse=True)]
    return {"videos": vids, "imagens": imgs}


def _frontmatter(txt: str) -> dict:
    m = re.match(r"^---\s*\n(.*?)\n---", txt, re.S)
    out = {}
    if m:
        chave = None
        for linha in m.group(1).splitlines():
            if linha.startswith((" ", "	")) and chave:  # continuação de bloco (> ou |)
                out[chave] = (out[chave] + " " + linha.strip()).strip()
                continue
            k, _, v = linha.partition(":")
            if not _:
                continue
            chave = k.strip()
            v = v.strip()
            out[chave] = "" if v in (">", "|", ">-", "|-") else v.strip('"').strip("'")
    return out


def skills():
    """Só relê os 140 SKILL.md quando algum muda (antes: 0,65 s a cada abertura da tela)."""
    arqs = sorted((RAIZ / ".claude" / "skills").glob("*/SKILL.md"))
    pt = STUDIO / "04-estilos" / "skills-pt.json"
    assin = hash(tuple((f.parent.name, f.stat().st_mtime_ns) for f in [*arqs, pt] if f.exists()))
    if _cache.get("skills", (None,))[0] != assin:
        _cache["skills"] = (assin, _ler_skills())
    return _cache["skills"][1]


def _ler_skills():
    out = []
    for f in sorted((RAIZ / ".claude" / "skills").glob("*/SKILL.md")):
        fm = _frontmatter(f.read_text(encoding="utf-8", errors="ignore")[:4000])
        out.append({"nome": fm.get("name", f.parent.name), "descricao": fm.get("description", "")[:400], "pasta": f.parent.name})
    pt = ler_json(STUDIO / "04-estilos" / "skills-pt.json", {}) or {}
    for s in out:  # tradução PT-BR (título, descrição curta e categoria); o original fica em descricao_original
        t = pt.get(s["nome"]) or pt.get(s["pasta"])
        if t:
            s.update(titulo=t.get("titulo"), categoria=t.get("categoria"), descricao_original=s["descricao"], descricao=t.get("descricao") or s["descricao"])
    return out


def memoria(arquivo: str | None = None):
    import extras as _X
    base = (_X.mem_bases() or [RAIZ / "08-Memoria-Claude"])[0]
    if arquivo:
        p = (base / arquivo).resolve()
        if p.parent != base.resolve() or p.suffix != ".md" or not p.exists():
            return None
        return {"arquivo": p.name, "texto": p.read_text(encoding="utf-8", errors="ignore")}
    out = []
    for f in sorted(base.glob("*.md")):
        t = f.read_text(encoding="utf-8", errors="ignore")
        fm = _frontmatter(t)
        if f.name == "MEMORY.md":
            continue
        out.append({"arquivo": f.name, "titulo": fm.get("name", f.stem), "descricao": fm.get("description", ""),
                    "tipo": (re.search(r"type:\s*(\w+)", t) or [None, ""])[1]})
    return out


def _versao_claude():
    exe = shutil.which("claude")
    if not exe:
        return None
    try:
        r = subprocess.run([exe, "--version"], capture_output=True, text=True, timeout=20, creationflags=NO_WINDOW)
        return (r.stdout or "").strip().split("\n")[0] or "instalado"
    except Exception:
        return "instalado"


def mcp_registrado() -> bool:
    d = ler_json(RAIZ / ".mcp.json", {}) or {}
    return "xgo-studio" in (d.get("mcpServers") or {})


def conexoes():
    seg = RAIZ / "00-Sistema" / "08-Segredos"
    def existe(n):
        f = seg / n
        return f.exists() and f.stat().st_size > 0
    def prog(nome, exe, acao):
        w = shutil.which(exe)
        return {"id": exe, "nome": nome, "tipo": "programa", "ok": bool(w), "detalhe": "encontrado" if w else "não encontrado", "acao": "" if w else acao}
    claude_v = em_cache_fundo("claude_v", 600, _versao_claude, None)
    lst = [
        {"id": "claude", "nome": "Claude Code (conta)", "tipo": "assistente",
         "ok": bool(claude_v) and bool(em_cache_fundo("auth", 60, _auth_status, {}).get("loggedIn")),
         "detalhe": (claude_v or "não encontrado") + (" · conectado" if em_cache_fundo("auth", 60, _auth_status, {}).get("loggedIn") else " · sem login"),
         "acao": "" if em_cache_fundo("auth", 60, _auth_status, {}).get("loggedIn") else "clique em Conectar com o Claude (no topo desta tela)"},
        {"id": "mcp", "nome": "Servidor MCP xgo-studio", "tipo": "ponte", "ok": mcp_registrado(),
         "detalhe": ("registrado em .mcp.json · " + ("liberado para o Claude Code" if "xgo-studio" in ((ler_json(RAIZ / ".claude" / "settings.local.json", {}) or {}).get("enabledMcpjsonServers") or []) else "o botão Conectar com o Claude libera")) if mcp_registrado() else "não registrado",
         "acao": "" if mcp_registrado() else "acrescente xgo-studio no .mcp.json da raiz"},
        prog("FFmpeg", "ffmpeg", "rode instalar.ps1"), prog("yt-dlp", "yt-dlp", "rode instalar.ps1"),
        prog("Node.js", "node", "rode instalar.ps1"), prog("Python", "python", "rode instalar.ps1"),
        {"id": "remotion", "nome": "Motor Remotion", "tipo": "motor", "ok": (RAIZ / "01-Ferramentas/27-Remotion/node_modules").is_dir(),
         "detalhe": "01-Ferramentas/27-Remotion", "acao": "npm install em 01-Ferramentas/27-Remotion"},
        {"id": "motor3d", "nome": "Motor 3D (three.js)", "tipo": "motor", "ok": (RAIZ / "01-Ferramentas/19-Motor3D").is_dir(),
         "detalhe": "01-Ferramentas/19-Motor3D", "acao": ""},
        {"id": "atlas", "nome": "Atlas de motions 3D", "tipo": "acervo", "ok": ATLAS.is_dir(), "detalhe": f"{len(list(ATLAS.glob('*/ficha.json')))} motions", "acao": ""},
    ]
    for arq, nome, acao in (("elevenlabs.key", "ElevenLabs (voz)", "cole a chave em 00-Sistema/08-Segredos/elevenlabs.key (sem chave a voz cai para edge-tts)"),
                            ("instagram.json", "Instagram (API oficial)", "preencha 00-Sistema/08-Segredos/instagram.json"),
                            ("hermes.json", "Hermes (fila e publicação)", "preencha 00-Sistema/08-Segredos/hermes.json"),
                            ("telegram.key", "Telegram", "cole a chave em 00-Sistema/08-Segredos/telegram.key")):
        ok = existe(arq)
        lst.append({"id": arq, "nome": nome, "tipo": "chave", "ok": ok, "detalhe": "chave presente (não é mostrada)" if ok else "sem chave", "acao": "" if ok else acao})
    return lst


# ---------------------------------------------------------------- uso real (registros locais)
_uso = {"claude": ler_json(CACHE / "uso-claude.json") or {"calculando": True}}


def _calc_uso_claude():
    base = Path.home() / ".claude" / "projects"
    corte = time.time() - 7 * 86400
    corte_iso = datetime.utcfromtimestamp(corte).strftime("%Y-%m-%dT%H:%M:%S")
    msgs, tokens, sessoes, ultima = 0, 0, set(), ""
    for f in base.glob("*/*.jsonl") if base.exists() else []:
        try:
            if f.stat().st_mtime < corte:
                continue
            with f.open(encoding="utf-8", errors="ignore") as fh:
                for linha in fh:
                    if '"type":"assistant"' not in linha:
                        continue
                    try:
                        d = json.loads(linha)
                    except Exception:
                        continue
                    ts = d.get("timestamp", "")
                    if ts < corte_iso:
                        continue
                    msgs += 1
                    tokens += int(((d.get("message") or {}).get("usage") or {}).get("output_tokens") or 0)
                    sessoes.add(d.get("sessionId"))
                    ultima = max(ultima, ts)
        except Exception:
            continue
    return {"mensagens_7d": msgs, "tokens_saida_7d": tokens, "sessoes_7d": len(sessoes), "ultima": ultima[:16].replace("T", " "),
            "fonte": "registros locais do Claude Code (~/.claude/projects)"}


def atualizar_uso(bloquear=False):
    def job():
        try:
            _uso["claude"] = _calc_uso_claude()
            gravar_json(CACHE / "uso-claude.json", _uso["claude"])
        except Exception as ex:
            _uso["claude"] = None
            print("uso:", ex, file=sys.stderr)
        _uso["quando"] = time.time()
    if bloquear:
        job()
    elif time.time() - _uso.get("quando", 0) > 600 and not _uso.get("rodando"):
        _uso["rodando"] = True
        threading.Thread(target=lambda: (job(), _uso.update(rodando=False)), daemon=True).start()


def _rodar_py(args, timeout=60):
    r = subprocess.run([PY, "-X", "utf8", *args], cwd=RAIZ, capture_output=True, text=True, encoding="utf-8",
                       errors="replace", timeout=timeout, creationflags=NO_WINDOW)
    return r.returncode, (r.stdout or "") + (r.stderr or "")


def saldo_eleven():
    """Consulta o saldo (GET de assinatura; não gasta crédito). A chave é lida pelo próprio eleven.py e nunca sai."""
    if not os.environ.get("ELEVENLABS_API_KEY") and not any((RAIZ / "00-Sistema" / "08-Segredos").glob("elevenlabs*.key")):   # PC sem chave (comprador novo): não é erro
        return {"sem_chave": True, "msg": "ElevenLabs não conectada: a voz usa a edge-tts grátis. Conecte em Conexões."}
    codigo = "import sys,json; sys.path.insert(0, sys.argv[1]); import eleven; print(json.dumps(eleven.saldo(), ensure_ascii=False))"
    rc, out = _rodar_py(["-c", codigo, str(BIN)], timeout=40)
    try:
        d = json.loads(out.strip().splitlines()[-1])
        d["quando"] = datetime.now().isoformat(timespec="minutes")
        gravar_json(CACHE / "eleven.json", d)
        return d
    except Exception:
        raise RuntimeError("não consegui ler o saldo: " + out.strip()[-300:])


def instagram():
    if not (RAIZ / "00-Sistema" / "08-Segredos" / "instagram.json").exists():
        raise RuntimeError("Instagram não vinculado: preencha 00-Sistema/08-Segredos/instagram.json")
    rc, out = _rodar_py([str(BIN / "insta.py"), "conferir"], timeout=60)
    m = re.search(r"([\d.]+)\s*seguidores", out, re.I) or re.search(r"seguidores\D{0,10}([\d.]+)", out, re.I)
    d = {"saida": out.strip()[-1500:], "seguidores": m.group(1) if m else None, "quando": datetime.now().isoformat(timespec="minutes"), "ok": rc == 0}
    gravar_json(CACHE / "instagram.json", d)
    return d


def agenda():
    rc, out = _rodar_py([str(BIN / "enviar.py"), "status"], timeout=60)
    return {"ok": rc == 0, "saida": out.strip()[-6000:]}


def _contagens():
    return {
        "projetos": len(projetos("reels")), "carrosseis": len(projetos("carrosseis")),
        "prontos": len(prontos_unicos()),
        "estilos": len(estilos("estilos")),
        "atlas": len(estilos("3d")),
        "inspiracao": len(estilos("inspiracao")),
        "meus": len(estilos("meus")),
        "skills": len(skills()), "biblioteca": len(prontos_unicos()) + len(list(BIBLIO.glob("*.png"))),
    }


def estado():
    atualizar_uso()
    cont = em_cache("contagens", 15, _contagens)  # ~900 leituras de disco: refeito por trás, sem segurar a tela
    ig = (RAIZ / "00-Sistema" / "08-Segredos" / "instagram.json").exists()
    aud = [
        {"rede": "youtube", "nome": "YouTube", "vinculado": False, "dados": None, "acao": "Vincular perfil"},
        {"rede": "instagram", "nome": "Instagram", "vinculado": ig, "dados": ler_json(CACHE / "instagram.json") if ig else None,
         "acao": "Atualizar" if ig else "Vincular perfil"},
        {"rede": "tiktok", "nome": "TikTok", "vinculado": False, "dados": None, "acao": "Vincular perfil"},
        {"rede": "linkedin", "nome": "LinkedIn", "vinculado": False, "dados": None, "acao": "Vincular perfil"},
    ]
    claude_v = em_cache_fundo("claude_v", 600, _versao_claude, None)
    return {
        "marca": marca(), "contagens": cont,
        "uso": {"claude": _uso.get("claude"), "eleven": ler_json(CACHE / "eleven.json"), "codex": None},
        "audiencia": aud,
        "assistente": {"claude_cli": bool(claude_v), "logado": bool(em_cache_fundo("auth", 60, _auth_status, {}).get("loggedIn")),
                       "versao": claude_v, "mcp_registrado": mcp_registrado()},
        "pedidos_abertos": len([p for p in listar_pedidos() if p["status"] in ("na fila", "rodando")]),
    }


# ---------------------------------------------------------------- config
CONFIG_PADRAO = {"motor": "fundo", "modelo": "sonnet", "porta": 4340, "abrir_navegador": True,
                 # personalização (aplicada no navegador)
                 "cor": "ciano", "cor2": "azul", "cor_cc": "ambar", "banner1": "#0e3a4a", "banner2": "#102a5c",
                 # layout Carta (16/12/2026): chaves próprias; as de cima seguem valendo no layout anterior (02-app/anterior)
                 "carta_tema": "cinema", "carta_cor": "padrao", "carta_cor2": "padrao", "carta_cc": "padrao", "carta_banner1": "padrao", "carta_banner2": "padrao",
                 "tema": "escuro", "densidade": "normal", "aba_inicial": "home", "autoplay": True,
                 "som_fim": True, "aviso_fim": True, "confirmar_envio": False, "aprimorar_padrao": False,
                 "duracao_padrao": 45, "formato_padrao": "9:16", "orbe_estilo": "orbe", "so_validados": True,
                 # deixa 1 processo `claude` sempre ligado (pedido começa ~5 s antes, mas gasta RAM/CPU o tempo todo)
                 "aquecer_claude": False,
                 # onde a Agenda publica: hermes (app do Hermes), instagram (API oficial direto, agenda do Studio) ou ambos
                 "publicador": "instagram", "modo_padrao": "normal",
                 # inicia o Studio junto com o Windows (para a agenda publicar mesmo sem abrir o painel)
                 "ligar_windows": False,
                 # quem usa: entra em todo pedido ao agente
                 "marca_nome": "", "marca_perfil": "", "marca_dono": "", "marca_loja": "", "marca_cta": ""}


def marca() -> dict:
    c = config()
    return {"nome": c["marca_nome"] or "X-GO Studio", "perfil": c["marca_perfil"], "dono": c["marca_dono"], "loja": c["marca_loja"], "cta": c["marca_cta"]}


def _ligar_com_windows(liga: bool) -> None:
    """Atalho na pasta Inicializar do usuário: só existe enquanto a opção estiver marcada."""
    f = Path(os.environ["APPDATA"]) / "Microsoft/Windows/Start Menu/Programs/Startup/X-GO Studio.cmd"
    if liga:
        exe = Path(PY).with_name("pythonw.exe")
        f.write_text(f'@echo off\nchcp 65001 >nul\nstart "" "{exe if exe.exists() else PY}" "{STUDIO / "01-servidor" / "servidor.py"}" --sem-abrir\n', encoding="utf-8")
    else:
        f.unlink(missing_ok=True)


def config(novo: dict | None = None):
    c = {**CONFIG_PADRAO, **(ler_json(DADOS / "config.json", {}) or {})}
    if novo:
        for k in CONFIG_PADRAO:
            if k in novo:
                v = novo[k]
                # cores: nome da paleta ou #rrggbb (nada de CSS livre)
                if k in ("cor", "cor2", "cor_cc", "banner1", "banner2", "carta_cor", "carta_cor2", "carta_cc", "carta_banner1", "carta_banner2") and not (isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}|[a-z]{3,10}", v)):
                    continue
                if k.startswith("marca_"):
                    v = str(v or "").strip()[:200]
                c[k] = v
        if "ligar_windows" in novo:
            _ligar_com_windows(bool(novo["ligar_windows"]))
        gravar_json(DADOS / "config.json", c)
    return c


# ---------------------------------------------------------------- criar projeto (custo zero)
def criar_projeto(estilo_id: str, slug: str):
    e = next((x for x in todos_estilos() if x["id"].lower() == str(estilo_id).lower()), None)
    if not e:
        raise ValueError(f"estilo {estilo_id} não existe")
    if not e.get("comando_novo"):
        raise ValueError(f"o estilo {e['nome']} não cria pasta de projeto (é motion 3D: o Claude cria pela skill {e['skill']})")
    s = slug_ok(slug)
    if not s:
        raise ValueError("slug vazio: use letras, números e hífen")
    hoje = datetime.now().strftime("%d-%m-%Y")
    args = [a.replace("<slug>", s).replace("<data>", hoje) for a in e["comando_novo"]]
    antes = {p.name for p in MIDIA["projetos"].iterdir()} | {p.name for p in MIDIA["carrosseis"].iterdir()}
    rc, out = _rodar_py(args, timeout=120)
    depois = {p.name for p in MIDIA["projetos"].iterdir()} | {p.name for p in MIDIA["carrosseis"].iterdir()}
    novas = sorted(depois - antes)
    pasta = novas[0] if novas else next((n for n in depois if n.endswith("_" + s)), None)
    _cache.pop("projetos", None)
    tipo = "carrosseis" if (MIDIA["carrosseis"] / (pasta or "")).is_dir() and pasta else "reels"
    if pasta:  # projeto inteligente: a pasta já sabe o seu estilo, motor, referência e etapas
        raiz_p = MIDIA[tipo if tipo == "carrosseis" else "projetos"] / pasta
        m = motores().get(e.get("motor") or "", {})
        gravar_json(raiz_p / "PROJETO.json", {
            "slug": s, "criado": datetime.now().isoformat(timespec="seconds"), "estilo": {"id": e["id"], "nome": e["nome"]},
            "motor": e.get("motor"), "motor_nome": m.get("nome"), "tecnologia": m.get("tecnologia"), "skill": m.get("skill") or e.get("skill"),
            "referencia": [r.replace("<id>", e["id"]) for r in m.get("referencia", [])], "modelo_projeto": m.get("modelo_projeto"),
            "validar": m.get("validar"), "formato": m.get("formato") or e.get("formato"),
            "etapas": [{"etapa": x, "status": "pendente"} for x in ("roteiro (aprovação do dono)", "voz", "imagens", "prévia (aprovação do dono)", "final", "Hermes (ok do dono no app)")],
            "comandos": m.get("comandos") or e.get("passos", []),
        })
        _mundos().gravar(raiz_p, e["id"], passos_do_card(e))   # PASSO-A-PASSO.md + marca da demo
    return {"ok": rc == 0 and bool(pasta), "pasta": pasta, "tipo": tipo, "comando": "python " + " ".join(args), "saida": out.strip()[-2000:]}


# ---------------------------------------------------------------- pedidos e ponte com o Claude Code
_proc: dict[str, subprocess.Popen] = {}
_trava = threading.Lock()

REGRAS = ("\n\n---\nPedido {id} do X-GO Studio (aba {aba}{estilo_txt}).\n"
          "Regras: siga o CLAUDE.md do projeto{skill_txt}. Se precisar de pasta nova, use a ferramenta MCP "
          "`studio_criar_projeto` (ou o comando do estilo). Pare na primeira aprovação do dono (roteiro/prévia) e "
          "registre o andamento com `studio_pedido_atualizar` (id {id}: status, pasta, resumo em PT-BR). "
          "Não gaste créditos da ElevenLabs, não renderize o final e não envie nada ao Hermes sem o OK do dono, "
          "a menos que este pedido diga que o dono aprovou.\n"
          "Você é o piloto; o projeto é o motor. Cada card tem um MOTOR com referência, modelo, comandos e validação "
          "(bloco FICHA DO CARD abaixo; manual: 01-Ferramentas/30-Studio/05-docs/00-MANUAL-DO-AGENTE.md, §2 para escolher o motor quando não houver card). "
          "Sem card: vídeo sem estilo → `quadro`; pôster suíço → `poster104`; 105–114 → `estilos10.py`; números/gráficos/terminal por json → `openmontage`; "
          "3D/Atlas → `motion-3d-por-referencia`; link para copiar estilo → `catalogo`; carrossel → `carrossel-animado`; estilo de filme → `opuscar`; "
          "vídeo longo → cortes.py. A pasta do projeto tem PROJETO.json: marque cada etapa como `feito` ao concluir. Anexos estão em 07-Video-Bruto/_inbox.\n"
          "O dono acompanha você AO VIVO na Conversa do painel e responde por lá (a sessão continua). Por isso: "
          "1) comece com UMA linha em PT-BR: `Plano: skill <nome> · modelo <o seu> · <3 passos curtos>`; "
          "2) campo entre colchetes que ficou sem preencher: escolha você a opção mais sensata e diga qual escolheu; "
          "3) se o pedido já disser duração/formato, use; 4) ao parar para aprovação, termine com uma pergunta curta "
          "que se responde com \"ok\" ou com a troca desejada; 5) aqui ninguém aprova comando: use comandos simples, "
          "UM por chamada (sem `;`, sem variáveis `A=...`), caminhos absolutos entre aspas, e Read/Write/Edit/Glob para ler e "
          "gravar arquivos; nunca grave dentro de `.claude/` (as skills são só leitura).")


def _ped_arq(pid):
    return PEDIDOS / f"{pid}.json"


def ler_pedido(pid: str, com_log=True):
    if not re.fullmatch(r"[\w-]{6,40}", pid or ""):
        return None
    d = ler_json(_ped_arq(pid))
    if not d:
        return None
    if d["status"] == "rodando" and d.get("os_pid") and pid not in _proc:  # só pedidos que este servidor lançou
        if not _vivo(d.get("os_pid")):
            d["status"] = "interrompido"
            gravar_json(_ped_arq(pid), d)
    if com_log:
        lg = LOGS / f"{pid}.log"
        d["log"] = "\n".join(lg.read_text(encoding="utf-8", errors="replace").splitlines()[-200:]) if lg.exists() else ""
        if not d["log"] and d.get("historico"):  # pedidos da fila: andamento registrado pelo MCP
            d["log"] = "\n".join(f"• {h['quando'][11:16]} {h.get('status') or ''} {h.get('pasta') or ''} {h.get('resumo') or ''}".strip()
                                 for h in d["historico"])
    return d


def _vivo(os_pid):
    if not os_pid:
        return False
    try:
        r = subprocess.run(["tasklist", "/FI", f"PID eq {os_pid}", "/NH"], capture_output=True, text=True, timeout=10, creationflags=NO_WINDOW)
        return str(os_pid) in r.stdout
    except Exception:
        return False


def listar_pedidos(status: str | None = None):
    out = []
    for f in sorted(PEDIDOS.glob("*.json"), key=lambda x: x.stat().st_mtime, reverse=True)[:200]:
        d = ler_json(f)
        if not d:
            continue
        if status and d.get("status") != status:
            continue
        out.append({k: d.get(k) for k in ("id", "criado", "aba", "estilo_id", "titulo", "motor", "modelo", "status", "pasta", "resumo", "sessao", "skill")})
    return out


def atualizar_pedido(pid: str, **campos):
    with _trava:
        d = ler_json(_ped_arq(pid))
        if not d:
            raise ValueError(f"pedido {pid} não existe")
        for k, v in campos.items():
            if v is not None and k in ("status", "pasta", "resumo"):
                d[k] = v
        d.setdefault("historico", []).append({"quando": datetime.now().isoformat(timespec="seconds"), **{k: v for k, v in campos.items() if v}})
        gravar_json(_ped_arq(pid), d)
    return d


def _mcp_config_arq() -> Path:
    """Config MCP com caminho absoluto, usada no `claude -p` (carrega o xgo-studio sem depender de aprovação)."""
    arq = CACHE / "mcp-claude.json"
    gravar_json(arq, {"mcpServers": {"xgo-studio": {"command": PY, "args": [str(STUDIO / "03-mcp" / "mcp_studio.py")]}}})
    return arq


FERRAMENTAS_FUNDO = ["mcp__xgo-studio", "Read", "Glob", "Grep", "Edit", "Write", "Skill", "WebSearch", "WebFetch",
                     "Bash(python:*)", "Bash(python -X utf8:*)", "Bash(node:*)", "Bash(npx:*)", "Bash(ffmpeg:*)", "Bash(ffprobe:*)", "Bash(yt-dlp:*)", "Bash(ls:*)",
                     # utilitários de arquivo (o pedido roda sem ninguém para aprovar; nada de rm/apagar)
                     "Bash(cd:*)", "Bash(mkdir:*)", "Bash(cp:*)", "Bash(cat:*)", "Bash(head:*)", "Bash(tail:*)", "Bash(wc:*)",
                     "Bash(grep:*)", "Bash(sed -n:*)", "Bash(echo:*)", "Bash(test:*)", "Bash(du:*)", "Bash(find:*)",
                     "PowerShell(New-Item:*)", "PowerShell(Copy-Item:*)", "PowerShell(Get-ChildItem:*)", "PowerShell(Test-Path:*)",
                     "PowerShell(python:*)", "PowerShell(node:*)", "PowerShell(npx:*)", "PowerShell(ffmpeg:*)", "PowerShell(ffprobe:*)"]


def _linha_evento(ev: dict) -> list[str]:
    t = ev.get("type")
    if t == "system" and ev.get("subtype") == "init":
        return [f"▶ sessão {ev.get('session_id', '')[:8]} · modelo {ev.get('model', '')} · {len(ev.get('mcp_servers') or [])} servidor(es) MCP"]
    if t == "assistant":
        out = []
        for b in (ev.get("message") or {}).get("content") or []:
            if b.get("type") == "text" and b.get("text", "").strip():
                out.append("💬 " + b["text"].strip())
            elif b.get("type") == "tool_use":
                inp = b.get("input") or {}
                resumo = inp.get("command") or inp.get("file_path") or inp.get("pattern") or inp.get("skill") or json.dumps(inp, ensure_ascii=False)[:160]
                out.append(f"🔧 {b.get('name')}: {str(resumo)[:220]}")
        return out
    if t == "user":
        for b in (ev.get("message") or {}).get("content") or []:
            if isinstance(b, dict) and b.get("type") == "tool_result" and b.get("is_error"):
                c = b.get("content")
                txt = c if isinstance(c, str) else json.dumps(c, ensure_ascii=False)
                return ["⚠️ " + txt[:300]]
        return []
    if t == "result":
        return [f"✅ fim ({ev.get('subtype')}) · {round((ev.get('duration_ms') or 0) / 1000)} s · custo US$ {ev.get('total_cost_usd', 0):.3f}",
                "RESULTADO: " + str(ev.get("result") or "").strip()]
    return []


# ---------------------------------------------------------------- motor do Claude (rápido)
# Cada pedido "em segundo plano" roda num processo `claude -p --input-format stream-json`. Para não esperar a partida
# (~50 s com 17 MCP globais; ~12 s enxuto), o servidor deixa 1 processo AQUECIDO por modelo, já com ganchos e MCP
# carregados: o pedido só escreve a mensagem no stdin (~4 s até a 1ª resposta). Depois do resultado, o processo fica
# vivo QUENTE_SESSAO s: a resposta do dono ("ok") vai no mesmo processo, sem --resume frio.
QUENTE_POOL_S = 30 * 60      # renova o aquecido (pega CLAUDE.md/skills novos)
QUENTE_SESSAO_S = 10 * 60    # mantém a conversa viva para a resposta do dono
MAX_CONVERSAS = 3            # conversas vivas ao mesmo tempo (cada uma ~200 MB)
_motores: list = []          # todos os vivos
_quentes: dict = {}          # modelo -> motor livre (sem sessão)
_sessoes: dict = {}          # session_id -> motor ocioso com essa conversa
_trava_m = threading.Lock()


def _cmd_claude(modelo: str, sessao: str | None = None) -> list[str]:
    cmd = [shutil.which("claude") or "claude", "-p", "--input-format", "stream-json", "--output-format", "stream-json", "--verbose",
           "--mcp-config", str(_mcp_config_arq()), "--strict-mcp-config",
           "--permission-mode", "acceptEdits", "--allowedTools", *FERRAMENTAS_FUNDO]
    if modelo and modelo != "padrao":
        cmd += ["--model", modelo]
    if sessao:
        cmd += ["--resume", sessao]
    return cmd


class _Motor:
    def __init__(self, modelo: str, sessao: str | None = None):
        self.modelo, self.sessao = modelo, sessao
        self.pid = None            # pedido atual
        self.inicio = 0.0
        self.resultado = ""
        self.retry = None          # (texto, já tentou)
        self.criado = self.livre_desde = time.time()
        self.proc = subprocess.Popen(_cmd_claude(modelo, sessao), cwd=RAIZ, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                     stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace",
                                     env={**os.environ, "PYTHONIOENCODING": "utf-8"}, creationflags=NO_WINDOW)
        with _trava_m:
            _motores.append(self)
        threading.Thread(target=self._ler, daemon=True).start()

    def vivo(self):
        return self.proc.poll() is None

    def mandar(self, pid: str, texto: str):
        self.pid, self.inicio, self.resultado = pid, time.time(), ""
        _proc[pid] = self.proc
        self.proc.stdin.write(json.dumps({"type": "user", "message": {"role": "user", "content": texto}}, ensure_ascii=False) + "\n")
        self.proc.stdin.flush()

    def fechar(self):
        try:
            self.proc.stdin.close()
        except Exception:
            pass

    def _ler(self):
        for linha in self.proc.stdout:
            linha = linha.strip()
            pid = self.pid
            if not linha or not pid:  # eventos dos ganchos antes do pedido: descarta
                continue
            try:
                ev = json.loads(linha)
            except Exception:
                with (LOGS / f"{pid}.log").open("a", encoding="utf-8") as fh:
                    fh.write(linha + "\n")
                continue
            if ev.get("session_id") and ev.get("type") == "system":
                self.sessao = ev["session_id"]
                with _trava:
                    d = ler_json(_ped_arq(pid))
                    if d and d.get("sessao") != self.sessao:
                        d["sessao"] = self.sessao
                        gravar_json(_ped_arq(pid), d)
            linhas = _linha_evento(ev)
            if linhas:
                with (LOGS / f"{pid}.log").open("a", encoding="utf-8") as fh:
                    fh.write("\n".join(linhas) + "\n")
            if ev.get("type") == "result":
                self.resultado = str(ev.get("result") or "")
                rapido = (ev.get("duration_ms") or 0) < 3000
                if _sem_login(self.resultado) and rapido and not (self.retry and self.retry[1]):
                    self.pid = None
                    self._repetir(pid)  # disputa de token entre processos: tenta 1x num motor novo
                    self.fechar()
                    break
                self.pid = None
                _proc.pop(pid, None)
                _finalizar(pid, 0 if ev.get("subtype") == "success" else 1, self.resultado, self.inicio)
                self.livre_desde = time.time()
                if self.sessao:
                    sobra = []
                    with _trava_m:
                        _sessoes[self.sessao] = self
                        livres = sorted((m for m in _sessoes.values() if m.pid is None), key=lambda m: m.livre_desde)
                        while len(livres) > MAX_CONVERSAS:  # poupa memória: fecha as conversas paradas há mais tempo
                            v = livres.pop(0)
                            sobra.append(v)
                            for k, x in list(_sessoes.items()):
                                if x is v:
                                    _sessoes.pop(k, None)
                    for v in sobra:
                        v.fechar()
        rc = self.proc.wait()
        with _trava_m:
            if self in _motores:
                _motores.remove(self)
            for k, v in list(_sessoes.items()):
                if v is self:
                    _sessoes.pop(k, None)
            for k, v in list(_quentes.items()):
                if v is self:
                    _quentes.pop(k, None)
        if self.pid:  # morreu no meio (parado, erro)
            _proc.pop(self.pid, None)
            _finalizar(self.pid, rc, self.resultado, self.inicio)
            self.pid = None

    def _repetir(self, pid):
        d = ler_json(_ped_arq(pid)) or {}
        with (LOGS / f"{pid}.log").open("a", encoding="utf-8") as fh:
            fh.write("⏳ login ocupado por outro pedido; tentando de novo…\n")
        time.sleep(2)
        m = _Motor(self.modelo, d.get("sessao") if d.get("aba") == "chat" else None)
        m.retry = (d.get("prompt", ""), True)
        m.mandar(pid, d.get("prompt", ""))
        d["os_pid"] = m.proc.pid
        gravar_json(_ped_arq(pid), d)


SEM_LOGIN = "O Claude Code deste PC está sem login: clique em \"Claude Code · conectar\" no topo da tela, entre na sua conta e envie de novo."


def _sem_login(txt: str) -> bool:
    t = (txt or "").lower()
    return any(x in t for x in ("not logged in", "/login", "failed to authenticate", "oauth session expired", "authentication_error"))


def _aquecer(modelo: str):
    """Garante 1 motor livre e pronto para `modelo` (roda em segundo plano)."""
    if not shutil.which("claude"):
        return
    with _trava_m:
        m = _quentes.get(modelo)
        if m and m.vivo():
            return
        _quentes[modelo] = None  # reserva
    try:
        novo = _Motor(modelo)
    except Exception:
        with _trava_m:
            _quentes.pop(modelo, None)
        return
    with _trava_m:
        _quentes[modelo] = novo


def iniciar_motores():
    """Chamado na partida do servidor: aquece o modelo padrão e liga o zelador."""
    if config().get("aquecer_claude"):
        threading.Thread(target=_aquecer, args=(config().get("modelo") or "sonnet",), daemon=True).start()

    def zelador():
        while True:
            time.sleep(60)
            agora = time.time()
            with _trava_m:
                velhos = [m for k, m in list(_sessoes.items()) if m.pid is None and agora - m.livre_desde > QUENTE_SESSAO_S]
                for k, m in list(_sessoes.items()):
                    if m in velhos:
                        _sessoes.pop(k, None)
                frios = [(k, m) for k, m in list(_quentes.items()) if m and m.pid is None and agora - m.criado > QUENTE_POOL_S]
                for k, _ in frios:
                    _quentes.pop(k, None)
            for m in velhos:
                m.fechar()
            for k, m in frios:
                m.fechar()
                if config().get("aquecer_claude"):
                    _aquecer(k)
    threading.Thread(target=zelador, daemon=True).start()


def desligar_motores():
    with _trava_m:
        todos = list(_motores)
    for m in todos:
        try:
            subprocess.run(["taskkill", "/PID", str(m.proc.pid), "/T", "/F"], capture_output=True, creationflags=NO_WINDOW, timeout=10)
        except Exception:
            pass


def motores_estado():
    with _trava_m:
        return {"quentes": {k: bool(m and m.vivo()) for k, m in _quentes.items()},
                "conversas_vivas": len(_sessoes), "processos": len(_motores)}


def _pegar_motor(modelo: str, sessao: str | None):
    with _trava_m:
        if sessao:
            m = _sessoes.get(sessao)
            if m and m.vivo() and m.pid is None:
                _sessoes.pop(sessao, None)
                return m, "conversa viva"
        else:
            m = _quentes.get(modelo)
            if m and m.vivo() and m.pid is None:
                _quentes.pop(modelo, None)
                if config().get("aquecer_claude"):
                    threading.Thread(target=_aquecer, args=(modelo,), daemon=True).start()
                return m, "aquecido"
    if not sessao and config().get("aquecer_claude"):
        threading.Thread(target=_aquecer, args=(modelo,), daemon=True).start()
    return _Motor(modelo, sessao), "partida a frio"


def _finalizar(pid: str, rc: int, resultado: str, inicio: float):
    d = ler_json(_ped_arq(pid)) or {}
    pasta = d.get("pasta")
    if not pasta:  # pasta nova criada durante o pedido
        novas = [p for base in (MIDIA["projetos"], MIDIA["carrosseis"]) for p in base.iterdir() if p.is_dir() and p.stat().st_ctime >= inicio - 2]
        if novas:
            pasta = max(novas, key=lambda p: p.stat().st_ctime).name
    final = d.get("status") if d.get("status") not in ("rodando", "na fila") else ("concluído" if rc == 0 else "erro")
    if d.get("status") == "parado":
        final = "parado"
    d.update(status=final, pasta=pasta, resultado=resultado[-4000:], fim=datetime.now().isoformat(timespec="seconds"), codigo_saida=rc)
    if _sem_login(resultado):
        d["status"] = "erro"
        d["resumo"] = SEM_LOGIN
    if not d.get("resumo") and resultado:
        d["resumo"] = resultado.strip()[:300]
    gravar_json(_ped_arq(pid), d)
    _cache.pop("projetos", None)


def _quem_usa() -> str:
    """Marca e entrega deste PC: o agente não supõe o dono original nem o Hermes."""
    m = marca()
    txt = [f"{r}: {m[k]}" for k, r in (("dono", "dono"), ("perfil", "perfil"), ("loja", "loja ou site"), ("cta", "CTA falado no fim")) if m[k]]
    out = "\nMarca deste Studio (vale no lugar de qualquer nome, perfil, loja ou CTA escrito nos manuais): " + (
        "; ".join(txt) if txt else "ainda não preenchida. Pergunte nome e perfil antes do roteiro e não use a marca citada nos manuais") + "."
    if not (RAIZ / "00-Sistema" / "08-Segredos" / "hermes.json").exists():
        out += ("\nEste PC não usa o Hermes: onde os manuais dizem \"enviar ao Hermes\", o mesmo comando `enviar.py` põe o post na Agenda do Studio "
                "como aguardando, e o dono agenda a publicação direta no Instagram.")
    return out


def enviar(aba: str, prompt: str, motor: str = "fundo", modelo: str = "sonnet", estilo_id: str | None = None,
           titulo: str | None = None, sessao: str | None = None, simular: bool = False):
    prompt = (prompt or "").strip()
    if not prompt:
        raise ValueError("prompt vazio")
    if motor not in ("fundo", "janela", "fila", "codex"):
        raise ValueError("motor deve ser fundo, janela, fila ou codex")
    e = estilo(estilo_id) if estilo_id else None
    pid = datetime.now().strftime("%Y%m%d-%H%M%S-") + uuid.uuid4().hex[:4]
    regras = REGRAS.format(id=pid, aba=aba, estilo_txt=f", estilo {e['id']} {e['nome']}" if e else "",
                           skill_txt=f" e a skill `{e['skill']}`" if e and e.get("skill") else "")
    regras += _quem_usa()
    cria = bool(e) or aba not in ("chat", "website", "apresentacao")
    if cria and _mundos().MARCA not in prompt:  # regra imutável: mesmo com o texto editado, nenhum pedido de criação sai sem a lei
        regras = "\n\n" + _mundos().lei(e["id"] if e else "") + ("\n" + _mundos().passos_txt(e["mundo"]["passos"]) if e else "") + regras
    final = prompt + ("" if aba == "chat" and not e else regras + ficha_txt(e))
    d = {"id": pid, "criado": datetime.now().isoformat(timespec="seconds"), "aba": aba, "estilo_id": estilo_id,
         "titulo": (titulo or (e["nome"] if e else prompt.splitlines()[0]))[:120], "motor": motor, "modelo": modelo,
         "skill": (e or {}).get("skill"), "texto": prompt[:600],
         "status": "na fila", "pasta": None, "resumo": "", "prompt": final, "sessao": sessao}
    gravar_json(_ped_arq(pid), d)
    (PEDIDOS / f"{pid}.prompt.txt").write_text(final, encoding="utf-8")
    if motor == "codex":  # Codex CLI (OpenAI) numa janela, mesma pasta e mesmo pedido
        cx = shutil.which("codex")
        if not cx:
            atualizar_pedido(pid, status="erro", resumo="Codex CLI não encontrado no PATH (instale com: npm i -g @openai/codex)")
            return ler_pedido(pid)
        ps = (f"Set-Location -LiteralPath '{RAIZ}'; $p = Get-Content -Raw -Encoding UTF8 -LiteralPath '{PEDIDOS / (pid + '.prompt.txt')}'; codex $p")
        cmd = ["powershell", "-NoExit", "-NoProfile", "-Command", ps]
        d.update(status="aberto na janela", comando="codex (janela)")
        gravar_json(_ped_arq(pid), d)
        if not simular:
            subprocess.Popen(cmd, cwd=RAIZ, creationflags=0x00000010)
        return d
    exe = shutil.which("claude")
    if motor == "fila":
        return d
    if not exe:
        atualizar_pedido(pid, status="erro", resumo="Claude Code (claude) não encontrado no PATH")
        return ler_pedido(pid)
    mcp = _mcp_config_arq()
    if motor == "janela":
        ps = (f"Set-Location -LiteralPath '{RAIZ}'; $p = Get-Content -Raw -Encoding UTF8 -LiteralPath '{PEDIDOS / (pid + '.prompt.txt')}'; "
              f"claude --mcp-config '{mcp}'" + (f" --model {modelo}" if modelo != "padrao" else "") + " $p")
        cmd = ["powershell", "-NoExit", "-NoProfile", "-Command", ps]
        d.update(status="aberto na janela", comando=" ".join(cmd))
        gravar_json(_ped_arq(pid), d)
        if not simular:
            subprocess.Popen(cmd, cwd=RAIZ, creationflags=0x00000010)  # CREATE_NEW_CONSOLE
        return d
    # sem login o pedido não anda: avisa na hora, em vez de abrir um Claude que só vai falhar
    if not simular and not em_cache_fundo("auth", 60, _auth_status, {}).get("loggedIn") and not fixar("auth", _auth_status()).get("loggedIn"):
        atualizar_pedido(pid, status="erro", resumo=SEM_LOGIN)
        return ler_pedido(pid)
    # fundo: motor aquecido (ou conversa viva), eventos em fluxo e log legível ao vivo
    d.update(status="rodando", comando="claude -p (stream-json, só MCP xgo-studio)")
    gravar_json(_ped_arq(pid), d)
    if simular:
        return d
    m, como = _pegar_motor(modelo, sessao)
    (LOGS / f"{pid}.log").write_text(f"⏳ {datetime.now():%H:%M:%S} enviando ao Claude Code ({modelo} · {como})…\n", encoding="utf-8")
    d.update(os_pid=m.proc.pid, partida=como)
    gravar_json(_ped_arq(pid), d)
    m.mandar(pid, final)
    return d


def abrir_terminal(pid: str):
    """Abre uma janela do Claude Code (terminal) continuando a MESMA sessão do pedido: dá para ver tudo e conversar."""
    d = ler_pedido(pid, com_log=False)
    if not d:
        raise ValueError("pedido não existe")
    if not d.get("sessao"):
        raise ValueError("a sessão ainda não começou; espere alguns segundos")
    if d.get("status") == "rodando":
        raise ValueError("o Claude ainda está trabalhando neste pedido; espere ele parar (ou clique em Parar) e abra de novo")
    if not shutil.which("claude"):
        raise ValueError("Claude Code (claude) não encontrado no PATH")
    mcp = _mcp_config_arq()
    ps = (f"Set-Location -LiteralPath '{RAIZ}'; $Host.UI.RawUI.WindowTitle = 'Claude Code · pedido {pid}'; "
          f"claude --resume {d['sessao']} --mcp-config '{mcp}'" + (f" --model {d['modelo']}" if d.get("modelo") not in (None, "padrao") else ""))
    subprocess.Popen(["powershell", "-NoExit", "-NoProfile", "-Command", ps], cwd=RAIZ, creationflags=0x00000010)
    return {"ok": True, "sessao": d["sessao"]}


def parar(pid: str):
    proc = _proc.get(pid)
    d = ler_json(_ped_arq(pid))
    if not d:
        raise ValueError("pedido não existe")
    alvo = proc.pid if proc else d.get("os_pid")
    if alvo and d["status"] == "rodando":
        subprocess.run(["taskkill", "/PID", str(alvo), "/T", "/F"], capture_output=True, creationflags=NO_WINDOW)
    atualizar_pedido(pid, status="parado")
    return ler_pedido(pid)


def salvar_imagem(nome: str, png: str):
    import base64
    s = slug_ok(nome) or "imagem"
    if not png.startswith("data:image/png;base64,"):
        raise ValueError("esperado PNG em base64")
    dado = base64.b64decode(png.split(",", 1)[1])
    if len(dado) > 25_000_000:
        raise ValueError("imagem grande demais")
    p = BIBLIO / f"{datetime.now():%Y%m%d-%H%M%S}_{s}.png"
    p.write_bytes(dado)
    return {"ok": True, "nome": p.name, "url": url_midia("biblioteca", p.name)}


def abrir_pasta(caminho: str):
    p = Path(caminho)
    if not p.is_absolute():  # aceita "04-Projetos/x", ou só o nome da pasta do projeto/carrossel
        cands = [RAIZ / caminho, MIDIA["projetos"] / caminho, MIDIA["carrosseis"] / caminho]
        p = next((c for c in cands if c.exists()), cands[0])
    p = p.resolve()
    p.relative_to(RAIZ.resolve())  # só dentro do projeto
    if not p.exists():
        raise ValueError("pasta não existe")
    os.startfile(str(p))  # noqa: S606 (Windows)
    return {"ok": True}


IMAGENS = (".jpg", ".jpeg", ".png", ".webp")


def miniatura(url: str, fundo: bool = False) -> Path | None:
    """Capa JPG 480 px de um vídeo ou imagem /midia/... (ffmpeg, com cache). Imagem que já é leve volta como está."""
    from urllib.parse import unquote
    import hashlib
    m = re.match(r"^/midia/([^/]+)/(.+)$", unquote(url or ""))
    if not m:
        return None
    src = caminho_midia(m.group(1), m.group(2))
    if not src or src.suffix.lower() not in (".mp4", ".webm", ".mov") + IMAGENS:
        return None
    st = src.stat()
    img = src.suffix.lower() in IMAGENS
    if img and st.st_size < 70_000:
        return src
    meio = "06-Hyperframes" in src.parts or m.group(1) == "prontos"  # começo parecido entre vídeos: capa do meio
    # sem o caminho na chave: mover ou renomear a pasta não joga fora as capas prontas
    h = hashlib.sha1(f"{src.name}{st.st_size}{st.st_mtime_ns}{'meio' if meio else ''}".encode()).hexdigest()[:16]
    out = CACHE / "miniaturas" / f"{h}.jpg"
    if out.exists():
        return out
    with _trava_m1:
        tr = _fazendo.setdefault(h, threading.Lock())
    try:
        with tr:  # a mesma capa pedida 2x é feita 1x só
            if out.exists():
                return out
            if fundo:  # o aquecimento cede a vez para o que está na tela
                while _na_tela[0]:
                    time.sleep(.1)
                return _gerar_mini(src, out, meio, img, BAIXA)
            with _trava_m1:
                _na_tela[0] += 1
            try:
                with _sem_ff:
                    return _gerar_mini(src, out, meio, img)
            finally:
                with _trava_m1:
                    _na_tela[0] -= 1
    finally:
        _fazendo.pop(h, None)


_sem_ff = threading.Semaphore(4)  # 8 núcleos: 4 capas por vez
_trava_m1, _fazendo, _na_tela = threading.Lock(), {}, [0]
BAIXA = 0x00004000 if os.name == "nt" else 0  # BELOW_NORMAL_PRIORITY_CLASS


def _gerar_mini(src: Path, out: Path, meio: bool = False, img: bool = False, prio: int = 0):
    out.parent.mkdir(exist_ok=True)
    ff = shutil.which("ffmpeg")
    if not ff:
        return src if img else None
    tempos = ["0"] if img else ["1.5", "0"]
    if meio and not img:
        r = subprocess.run([shutil.which("ffprobe") or "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)],
                           capture_output=True, text=True, timeout=20, creationflags=NO_WINDOW)
        try:
            tempos.insert(0, f"{float(r.stdout) * .5:.2f}")
        except ValueError:
            pass
    tmp = out.with_name(out.stem + ".parte.jpg")  # só vira capa quando termina: nunca serve arquivo pela metade
    for t in tempos:
        # -noaccurate_seek: usa o quadro-chave mais perto, sem decodificar segundos de vídeo à toa
        busca = [] if img else ["-noaccurate_seek", "-ss", t]
        subprocess.run([ff, "-nostdin", "-v", "error", "-y", "-threads", "2", *busca, "-i", str(src), "-frames:v", "1", "-vf", "scale='min(480,iw)':-2", "-q:v", "4", "-update", "1", str(tmp)],
                       capture_output=True, timeout=60, creationflags=NO_WINDOW | prio)
        if tmp.exists() and tmp.stat().st_size:
            tmp.replace(out)
            return out
    return src if img else None


def aquecer():
    """Roda em segundo plano ao ligar o servidor: deixa estado, listas e capas prontas (abre rápido)."""
    from concurrent.futures import ThreadPoolExecutor
    try:
        estado(); skills(); memoria()
        us = []
        for e in todos_estilos():
            us.append(e.get("poster") or e.get("video"))
        us += [v["url"] for v in biblioteca()["videos"]]
        for p in projetos("todos"):
            us.append(p.get("video") or (p.get("slides") or [None])[0] or p.get("mosaico"))
        with ThreadPoolExecutor(2) as ex:
            list(ex.map(lambda u: _tenta(miniatura, u, True), dict.fromkeys(u for u in us if u)))
        velhas = time.time() - 30 * 86400  # capas de arquivos que sumiram ou mudaram
        usadas = {p.name for p in (_tenta(miniatura, u, True) for u in us if u) if p}
        for f in (CACHE / "miniaturas").glob("*.jpg"):
            if f.name not in usadas and f.stat().st_mtime < velhas:
                f.unlink(missing_ok=True)
    except Exception as ex:
        print("aquecer:", ex, file=sys.stderr)


def _tenta(fn, *a):
    try:
        return fn(*a)
    except Exception:
        return None


# ---------------------------------------------------------------- conexão com o Claude (botão "Conectar com o Claude")
_login: dict = {"proc": None, "saida": "", "url": None, "inicio": 0.0}


def _auth_status() -> dict:
    exe = shutil.which("claude")
    if not exe:
        return {"loggedIn": False, "erro": "Claude Code (claude) não encontrado no PATH"}
    try:
        r = subprocess.run([exe, "auth", "status"], capture_output=True, text=True, encoding="utf-8", errors="replace",
                           timeout=30, creationflags=NO_WINDOW)
        return json.loads(r.stdout[r.stdout.index("{"):])
    except Exception as ex:
        return {"loggedIn": False, "erro": f"não li o status: {ex}"}


def mcp_liberar() -> bool:
    """Libera o servidor xgo-studio do .mcp.json para as sessões do Claude Code deste projeto (settings.local.json, fora do git)."""
    arq = RAIZ / ".claude" / "settings.local.json"
    d = ler_json(arq, {}) or {}
    lst = d.get("enabledMcpjsonServers") or []
    if "xgo-studio" in lst:
        return False
    d["enabledMcpjsonServers"] = lst + ["xgo-studio"]
    gravar_json(arq, d)
    return True


def mcp_saude() -> dict:
    """Aperto de mão MCP de verdade com o servidor xgo-studio (initialize + tools/list)."""
    msgs = [{"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}}, {"jsonrpc": "2.0", "id": 2, "method": "tools/list"}]
    try:
        r = subprocess.run([PY, str(STUDIO / "03-mcp" / "mcp_studio.py")], input="\n".join(json.dumps(m) for m in msgs) + "\n",
                           capture_output=True, text=True, encoding="utf-8", timeout=30, creationflags=NO_WINDOW)
        linhas = [json.loads(l) for l in r.stdout.splitlines() if l.strip()]
        ferr = [t["name"] for t in linhas[-1]["result"]["tools"]]
        return {"ok": True, "ferramentas": ferr}
    except Exception as ex:
        return {"ok": False, "erro": str(ex)}


def claude_conexao() -> dict:
    proc = _login.get("proc")
    rodando = bool(proc and proc.poll() is None)
    if proc and not rodando and _login.get("lido") is not proc:  # o login acabou de terminar: lê na hora
        _login["lido"] = proc
        fixar("auth", _auth_status())
    st = em_cache("auth", 60, _auth_status)
    loc = ler_json(RAIZ / ".claude" / "settings.local.json", {}) or {}
    saida = _login["saida"]
    return {
        "logado": bool(st.get("loggedIn")), "metodo": st.get("authMethod"), "plano": st.get("subscriptionType"),
        "expira": st.get("loginExpiresAt"), "erro": st.get("erro"),
        "login_em_andamento": rodando and not st.get("loggedIn"), "url": _login["url"],
        "pede_codigo": rodando and "Paste code" in saida,
        "ultima_msg": saida.strip().splitlines()[-1][:200] if saida.strip() else "",
        "mcp": {"registrado": mcp_registrado(), "liberado": "xgo-studio" in (loc.get("enabledMcpjsonServers") or []) or bool(loc.get("enableAllProjectMcpServers"))},
    }


def _matar_logins_orfaos():
    """Fecha "claude auth login" que ficaram parados (ex.: de antes de reiniciar o Studio). Só esse comando, nada mais."""
    if os.name != "nt":
        return
    ps = ("Get-CimInstance Win32_Process | Where-Object { $_.Name -ne 'powershell.exe' -and $_.CommandLine -match 'auth login --claudeai' } | "
          "ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }")
    try:
        subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps], capture_output=True, timeout=30, creationflags=NO_WINDOW)
    except Exception:
        pass


def claude_conectar() -> dict:
    """Botão "Conectar com o Claude": libera o MCP e abre o login no navegador (o dono entra com a própria conta)."""
    mcp_liberar()
    _cache.pop("auth", None)
    if _auth_status().get("loggedIn"):
        return {**claude_conexao(), "mcp_teste": mcp_saude()}
    proc = _login.get("proc")
    if proc and proc.poll() is None and time.time() - (_login.get("inicio") or 0) > 900:  # login esquecido há 15 min: recomeça
        proc.kill()
        proc = None
    if not (proc and proc.poll() is None):
        _matar_logins_orfaos()
        exe = shutil.which("claude")
        if not exe:
            raise RuntimeError("Claude Code (claude) não está instalado neste PC")
        _login.update(saida="", url=None, inicio=time.time())
        proc = subprocess.Popen([exe, "auth", "login", "--claudeai"], cwd=RAIZ, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace", creationflags=NO_WINDOW)
        _login["proc"] = proc

        def ler():
            buf = ""
            while True:
                ch = proc.stdout.read(1)
                if not ch:
                    break
                buf += ch
                _login["saida"] = buf[-4000:]
                m = re.search(r"https://\S+", buf)
                if m and not _login["url"] and ch in " \n":
                    _login["url"] = m.group(0)
            _cache.pop("auth", None)
        threading.Thread(target=ler, daemon=True).start()
        for _ in range(30):  # espera a URL aparecer (o navegador já abre sozinho)
            if _login["url"]:
                break
            time.sleep(0.2)
    return claude_conexao()


def claude_codigo(codigo: str) -> dict:
    proc = _login.get("proc")
    codigo = (codigo or "").strip()
    if not (proc and proc.poll() is None):
        raise RuntimeError("não há login em andamento: clique em Conectar com o Claude")
    if not codigo or len(codigo) > 400:
        raise ValueError("código inválido")
    proc.stdin.write(codigo + "\n")
    proc.stdin.flush()
    for _ in range(40):
        if proc.poll() is not None:
            break
        time.sleep(0.25)
    _cache.pop("auth", None)
    return claude_conexao()


# ---------------------------------------------------------------- upload (anexos de verdade: o Claude recebe o caminho)
INBOX = RAIZ / "07-Video-Bruto" / "_inbox"
EXT_UPLOAD = {".mp4", ".mov", ".webm", ".mkv", ".m4v", ".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp3", ".wav", ".m4a", ".pdf", ".txt", ".md", ".json", ".svg"}


def receber_arquivo(nome: str, tamanho: int, fluxo) -> dict:
    nome = Path(nome or "").name
    ext = Path(nome).suffix.lower()
    if not nome or ext not in EXT_UPLOAD:
        raise ValueError("tipo de arquivo não aceito: " + (ext or "sem extensão"))
    if tamanho <= 0 or tamanho > 2_000_000_000:
        raise ValueError("tamanho inválido (máx. 2 GB)")
    base = re.sub(r"[^\w.\- ]", "_", Path(nome).stem)[:60].strip() or "anexo"
    INBOX.mkdir(parents=True, exist_ok=True)
    destino = INBOX / f"{datetime.now():%d-%m-%Y_%H%M%S}_{base}{ext}"
    falta = tamanho
    with open(destino, "wb") as f:
        while falta > 0:
            bloco = fluxo.read(min(1 << 20, falta))
            if not bloco:
                break
            f.write(bloco)
            falta -= len(bloco)
    if falta:
        destino.unlink(missing_ok=True)
        raise ValueError("envio interrompido")
    return {"ok": True, "caminho": destino.relative_to(RAIZ).as_posix(), "bytes": tamanho}
