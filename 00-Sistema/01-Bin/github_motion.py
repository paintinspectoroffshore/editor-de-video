"""Motores do GitHub no X-GO Studio: HyperFrames (blocos), Animate (cth9191), Claude Motion (whaleyxbt) (leva 11/12/2026);
Claude Video (Felpborges, CV-*) e Animation Styles (deenukhan, AS-*) (leva 13/12/2026).

Uso:
  python 00-Sistema/01-Bin/github_motion.py indice            # registry do HyperFrames -> 01-Ferramentas/30-Studio/04-estilos/hyperframes.json
  python 00-Sistema/01-Bin/github_motion.py previas           # baixa as prévias mp4 oficiais -> 02-Referencias/04-Colecoes/06-Hyperframes/previas/
  python 00-Sistema/01-Bin/github_motion.py hf-novo <slug> <bloco>    # 04-Projetos/<data>_<slug>/cena/ com o código do bloco (editar em PT-BR)
  python 00-Sistema/01-Bin/github_motion.py an-novo <slug> <estilo>   # 04-Projetos/<data>_<slug>/peca/ com a demo do estilo Animate
  python 00-Sistema/01-Bin/github_motion.py an-render <slug>          # build + export da peça Animate -> previa/final.mp4
  python 00-Sistema/01-Bin/github_motion.py cv-novo <slug> CV-NN      # 04-Projetos/<data>_<slug>/cena/ = peça do estilo Claude Video + ESTILO.md
  python 00-Sistema/01-Bin/github_motion.py cv-render <slug> [high]   # npx hyperframes render (rascunho; high = final) -> previa/final.mp4
  python 00-Sistema/01-Bin/github_motion.py as-novo <slug> AS-NN      # 04-Projetos/<data>_<slug>/filme/ (projeto Remotion; node_modules em junção)
  python 00-Sistema/01-Bin/github_motion.py as-render <slug> [--final] [--frames]  # render do filme (ou do estilo puro) -> previa/final.mp4
  python 00-Sistema/01-Bin/github_motion.py gh-novo <slug> <ID>      # MC/TS/MS/CF/DC/DE (leva 14/12): copia o exemplo do card para peca/ + PROJETO.json

Repos originais (só leitura, fora do git): 01-Ferramentas/26-Refs-motion/gh-*/ (clone raso; reclonar se sumir).
Leva 3 (MC/MS/TS/CF/DC/DE) já vive no git: 01-Ferramentas/17-Mechanism|Machine|TrueStoryVideo|CinematicFilm|DocumentaryCollage|Decoder.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).parent))
REFS = RAIZ / "01-Ferramentas" / "26-Refs-motion"
HF_REG = REFS / "gh-hyperframes" / "registry"
INDICE = RAIZ / "01-Ferramentas" / "30-Studio" / "04-estilos" / "hyperframes.json"
PREVIAS = RAIZ / "02-Referencias" / "04-Colecoes" / "06-Hyperframes" / "previas"
ANIMATE = RAIZ / ".claude" / "skills" / "animate"
AN_DEMOS = RAIZ / "01-Ferramentas" / "02-Animate" / "demos"
PW_SHIM = RAIZ / "01-Ferramentas" / "02-Animate" / "pw-shim"
CVIDEO = RAIZ / "01-Ferramentas" / "10-ClaudeVideo"
ASTYLES = RAIZ / "01-Ferramentas" / "03-AnimationStyles"
HF_VER = "0.8.181"  # versão que o claude-video usa (scripts/render.sh)
CV_MAPA = {"CV-01": "app-de-design", "CV-02": "app-de-motion", "CV-03": "aviao-em-codigo", "CV-04": "barco-e-montanha",
           "CV-05": "diagrama-azul-marinho", "CV-06": "dirigivel-a-lapis", "CV-07": "documento-vira-video", "CV-08": "editor-ia",
           "CV-09": "festival-da-lua", "CV-10": "giz-de-cera", "CV-11": "interface-escura-3d", "CV-12": "livro-pop-up",
           "CV-13": "porto-de-nova-york", "CV-14": "sessao-na-mesa", "CV-15": "showreel"}


def _pasta_nova(slug: str) -> Path:
    import pastas  # DD-MM-AAAA_slug
    p = RAIZ / "04-Projetos" / pastas.nome_novo(slug)
    p.mkdir(parents=True, exist_ok=True)
    return p


def _achar(slug: str) -> Path:
    c = sorted(p for p in (RAIZ / "04-Projetos").glob(f"*_{slug}") if p.is_dir())
    if not c:
        sys.exit(f"pasta do projeto '{slug}' não encontrada em 04-Projetos/")
    return c[-1]


def indice():
    if not HF_REG.exists():
        sys.exit("falta o clone: git clone --depth 1 https://github.com/heygen-com/hyperframes 01-Ferramentas/26-Refs-motion/gh-hyperframes")
    itens = []
    for f in sorted(HF_REG.glob("*/*/registry-item.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        txt = f.read_text(encoding="utf-8")
        urls = re.findall(r"https://[^\"\s]+\.mp4", txt)
        prev = next((u for u in urls if u.endswith("preview.mp4")), urls[0] if urls else None)
        dm = d.get("dimensions") or {}
        itens.append({
            "nome": d["name"], "tipo": d["type"].split(":")[-1], "titulo": d.get("title", d["name"]),
            "descricao": d.get("description", ""), "tags": d.get("tags", []),
            "w": dm.get("width"), "h": dm.get("height"), "duracao": d.get("duration"),
            "pasta": f.parent.relative_to(HF_REG).as_posix(), "previa_url": prev,
        })
    INDICE.write_text(json.dumps({"_leia": "Gerado por github_motion.py indice (registry do heygen-com/hyperframes, Apache-2.0). "
                                  "Card HF-<nome> no Studio só aparece se a prévia existir em 02-Referencias/04-Colecoes/06-Hyperframes/previas/.",
                                  "itens": itens}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(itens)} itens ({sum(1 for i in itens if i['previa_url'])} com prévia) -> {INDICE.relative_to(RAIZ)}")


def previas():
    d = json.loads(INDICE.read_text(encoding="utf-8"))
    PREVIAS.mkdir(parents=True, exist_ok=True)
    ok = falhou = pulou = 0
    for it in d["itens"]:
        u = it.get("previa_url")
        if not u or not u.startswith("https://static.heygen.ai/"):
            continue
        alvo = PREVIAS / f"{it['nome']}.mp4"
        if alvo.exists() and alvo.stat().st_size > 1000:
            pulou += 1
            continue
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "xgo-studio/1.0"})
            with urllib.request.urlopen(req, timeout=60) as r, open(alvo, "wb") as o:
                shutil.copyfileobj(r, o)
            ok += 1
        except Exception as e:  # noqa: BLE001
            falhou += 1
            print(f"⚠️ {it['nome']}: {e}")
    tam = sum(p.stat().st_size for p in PREVIAS.glob("*.mp4")) / 1e6
    print(f"prévias: {ok} baixadas, {pulou} já existiam, {falhou} falharam · {tam:.0f} MB em {PREVIAS.relative_to(RAIZ)}")


def hf_novo(slug: str, bloco: str):
    d = {i["nome"]: i for i in json.loads(INDICE.read_text(encoding="utf-8"))["itens"]}
    if bloco.upper().startswith("HF-"):
        bloco = bloco[3:]
    if bloco not in d:
        sys.exit(f"bloco '{bloco}' não existe no índice (veja {INDICE.relative_to(RAIZ)})")
    pasta = _pasta_nova(slug)
    cena = pasta / "cena"
    shutil.copytree(HF_REG / d[bloco]["pasta"], cena, dirs_exist_ok=True)
    (pasta / "PROJETO.json").write_text(json.dumps({"motor": "hyperframes", "bloco": bloco, "etapas": [
        "roteiro", "textos PT-BR na cena", "npx hyperframes lint/preview", "npx hyperframes render", "enviar.py reel"]},
        ensure_ascii=False, indent=1), encoding="utf-8")
    __import__('mundos').gravar(_achar(slug), 'HF-' + bloco)   # lei do mundo novo + passo a passo
    print(f"✅ {cena.relative_to(RAIZ)} ({d[bloco]['w']}x{d[bloco]['h']}, {d[bloco]['duracao']} s)\n"
          f"Próximo (skills hyperframes-registry + hyperframes-cli): o bloco é uma composição solta; monte o projeto "
          f"(npx hyperframes init na pasta do vídeo, ou npx hyperframes add {bloco}), traduza textos/variáveis para PT-BR, "
          f"npx hyperframes lint e npx hyperframes render.")


def an_novo(slug: str, estilo: str):
    mapa = {"AN-01": "cut-paper", "AN-02": "crosshatch", "AN-03": "riso", "AN-04": "sketchbook",
            "AN-05": "math", "AN-06": "pixel", "AN-07": "isometric"}
    estilo = mapa.get(estilo.upper(), estilo)
    origem = AN_DEMOS / estilo if (AN_DEMOS / estilo).exists() else ANIMATE / "styles" / estilo / "demo"
    if not origem.exists():
        sys.exit(f"estilo '{estilo}' não existe (opções: {', '.join(mapa.values())})")
    peca = _pasta_nova(slug) / "peca"
    shutil.copytree(origem, peca, dirs_exist_ok=True)
    __import__('mundos').gravar(peca.parent, next((k for k, v in mapa.items() if v == estilo), 'AN'))   # lei do mundo novo + passo a passo
    print(f"✅ {peca.relative_to(RAIZ)} (estilo {estilo}). Edite src/scenes.js (textos PT-BR) seguindo a skill animate; "
          f"depois: python 00-Sistema/01-Bin/github_motion.py an-render {slug}")


def an_render(slug: str):
    __import__('design_check').exigir(_achar(slug), final=True)   # skill direcao-de-arte
    peca = _achar(slug) / "peca"
    env = {**os.environ, "NODE_PATH": str(PW_SHIM)}
    for passo in (["node", "tools/build.mjs", str(peca)], ["node", "tools/export.mjs", str(peca), "--workers", "4"]):
        r = subprocess.run(passo, cwd=ANIMATE, env=env)
        if r.returncode:
            sys.exit(f"falhou: {' '.join(passo[:2])}")
    out = peca.parent / "previa"
    out.mkdir(exist_ok=True)
    shutil.copy2(peca / "renders" / "final.mp4", out / "final.mp4")
    print(f"✅ {(out / 'final.mp4').relative_to(RAIZ)}")


def cv_novo(slug: str, card: str):
    estilo = CV_MAPA.get(card.upper(), card)
    origem = CVIDEO / "estilos" / estilo
    if not (origem / "projeto").exists():
        sys.exit(f"estilo '{card}' não existe (opções: {', '.join(f'{k}={v}' for k, v in CV_MAPA.items())})")
    pasta = _pasta_nova(slug)
    cena = pasta / "cena"
    shutil.copytree(origem / "projeto", cena, dirs_exist_ok=True)
    for f in ("ESTILO.md", "LEIA-ME.md", "CREDITOS.md"):
        if (origem / f).exists():
            shutil.copy2(origem / f, cena / f)
    (pasta / "PROJETO.json").write_text(json.dumps({"motor": "claude-video", "estilo": estilo, "card": card.upper(), "etapas": [
        "5 perguntas", "cards parados (aprovação)", "cena/index.html com o tema em PT-BR", "cv-render rascunho + mosaico",
        "cv-render high", "enviar.py reel"]}, ensure_ascii=False, indent=1), encoding="utf-8")
    __import__('mundos').gravar(pasta, card)   # lei do mundo novo + passo a passo
    print(f"✅ {cena.relative_to(RAIZ)} (estilo {estilo}). Leia cena/ESTILO.md (lei da peça) e a skill claude-video; "
          f"a cena da pessoa é NOVA (o código copiado é apoio). Depois: python 00-Sistema/01-Bin/github_motion.py cv-render {slug}")


def cv_render(slug: str, qual: str = "draft"):
    pasta = _achar(slug)
    __import__('design_check').exigir(pasta, final=qual != "draft")   # skill direcao-de-arte
    out = pasta / "previa"
    out.mkdir(exist_ok=True)
    cmd = f'npx --yes hyperframes@{HF_VER} render "{pasta / "cena"}" -o "{out / "final.mp4"}" -q {qual} -w auto --quiet'
    if subprocess.run(cmd, shell=True, cwd=RAIZ).returncode:
        sys.exit("falhou o render do HyperFrames (rode npx hyperframes lint na pasta cena)")
    print(f"✅ {(out / 'final.mp4').relative_to(RAIZ)} ({qual})")


def _as_id(card: str) -> str:
    n = card.upper().removeprefix("AS-").zfill(2)
    lista = subprocess.run(["node", "scripts/render.mjs", "--list"], cwd=ASTYLES, capture_output=True, text=True, encoding="utf-8").stdout
    m = re.search(rf"^\s*{n}\s+([a-z0-9-]+)", lista, re.M)
    if not m:
        sys.exit(f"estilo {card} não achado (npm run list em {ASTYLES.relative_to(RAIZ)})")
    return f"{n}-{m.group(1)}"


def as_novo(slug: str, card: str):
    if not (ASTYLES / "node_modules").exists():
        sys.exit(f"falta npm install em {ASTYLES.relative_to(RAIZ)}")
    sid = _as_id(card)
    pasta = _pasta_nova(slug)
    filme = pasta / "filme"
    if filme.exists():
        sys.exit(f"{filme.relative_to(RAIZ)} já existe")
    subprocess.run(["node", str(ASTYLES / "scripts" / "new-project.mjs"), str(filme)], check=True, cwd=RAIZ)
    # node_modules compartilhado (junção do Windows, sem admin): nada de npm install por vídeo
    subprocess.run(["cmd", "/c", "mklink", "/J", str(filme / "node_modules"), str(ASTYLES / "node_modules")], check=True, capture_output=True)
    (pasta / "PROJETO.json").write_text(json.dumps({"motor": "animation-styles", "estilo": sid, "card": card.upper(), "etapas": [
        "tabela das 6 batidas", f"src/films/{slug}.tsx (copiar o componente de {sid})", "as-render --frames (conferir quadros)",
        "as-render --final", "enviar.py reel"]}, ensure_ascii=False, indent=1), encoding="utf-8")
    __import__('mundos').gravar(pasta, card)   # lei do mundo novo + passo a passo
    print(f"✅ {filme.relative_to(RAIZ)} (estilo {sid}). Skill animation-styles: copie o componente (src/catalog.ts diz o arquivo) para "
          f"src/films/{slug}.tsx, troque as formas, registre em src/films/index.ts. Depois: python 00-Sistema/01-Bin/github_motion.py as-render {slug}")


def as_render(slug: str, extra: list[str]):
    pasta = _achar(slug)
    __import__('design_check').exigir(pasta, final=True)   # skill direcao-de-arte
    filme = pasta / "filme"
    pj = json.loads((pasta / "PROJETO.json").read_text(encoding="utf-8"))
    films = (filme / "src" / "films" / "index.ts").read_text(encoding="utf-8")
    alvo = slug if re.search(rf"[\"']{re.escape(slug)}[\"']", films) else pj["estilo"]
    if subprocess.run(["node", "scripts/render.mjs", alvo, *extra], cwd=filme).returncode:
        sys.exit("falhou o render (npm run check na pasta filme)")
    mp4s = sorted((filme / "out").rglob("*.mp4"), key=lambda p: p.stat().st_mtime)
    if mp4s and "--frames" not in extra:
        (pasta / "previa").mkdir(exist_ok=True)
        shutil.copy2(mp4s[-1], pasta / "previa" / "final.mp4")
        print(f"✅ {(pasta / 'previa' / 'final.mp4').relative_to(RAIZ)} ({alvo})")
    else:
        print(f"✅ saída em {(filme / 'out').relative_to(RAIZ)} ({alvo})")


def gh_novo(slug: str, card: str):
    """Cards da leva 14/12 (Mechanism, True Story, Machine, Cinematic, Doc. Collage, Decoder): o caminho do exemplo vem do card."""
    est = json.loads((RAIZ / "01-Ferramentas" / "30-Studio" / "04-estilos" / "estilos.json").read_text(encoding="utf-8"))["estilos"]
    c = next((e for e in est if e["id"] == card.upper()), None)
    if not c:
        sys.exit(f"card {card} não existe em estilos.json")
    origem = RAIZ / c["referencia"].split("· ", 1)[1].strip()
    if not origem.exists():
        sys.exit(f"falta a pasta: {origem.relative_to(RAIZ)} (o caminho vem do campo referencia do card; confira a pasta em 01-Ferramentas/)")
    pasta = _pasta_nova(slug)
    peca = pasta / "peca"
    if origem.is_dir():
        shutil.copytree(origem, peca, dirs_exist_ok=True, ignore=shutil.ignore_patterns("*.mp4", "node_modules", ".git"))
    else:
        peca.mkdir(exist_ok=True)
        shutil.copy2(origem, peca / origem.name)
    (pasta / "PROJETO.json").write_text(json.dumps({"motor": c["motor"], "card": c["id"], "skill": c["skill"], "origem": str(origem.relative_to(RAIZ)),
                                                     "etapas": c["passos"]}, ensure_ascii=False, indent=1), encoding="utf-8")
    __import__('mundos').gravar(pasta, card)   # lei do mundo novo + passo a passo
    print(f"✅ {peca.relative_to(RAIZ)} (de {origem.relative_to(RAIZ)}). Siga a skill {c['skill']}; passos: " + " → ".join(c["passos"][1:]))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    cmd = a[0]
    import time; _t = time.time()
    if cmd == "indice":
        indice()
    elif cmd == "previas":
        previas()
    elif cmd == "hf-novo" and len(a) == 3:
        hf_novo(a[1], a[2])
    elif cmd == "an-novo" and len(a) == 3:
        an_novo(a[1], a[2])
    elif cmd == "an-render" and len(a) == 2:
        an_render(a[1])
    elif cmd == "cv-novo" and len(a) == 3:
        cv_novo(a[1], a[2])
    elif cmd == "cv-render" and len(a) in (2, 3):
        cv_render(a[1], a[2] if len(a) == 3 else "draft")
    elif cmd == "as-novo" and len(a) == 3:
        as_novo(a[1], a[2])
    elif cmd == "gh-novo" and len(a) == 3:
        gh_novo(a[1], a[2])
    elif cmd == "as-render" and len(a) >= 2:
        as_render(a[1], a[2:])
    else:
        sys.exit(__doc__)
    if cmd.endswith("-render"):
        import velocidade; velocidade.registrar(cmd.split("-")[0], "render", a[1], time.time() - _t)
