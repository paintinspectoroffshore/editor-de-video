"""Motores do GitHub no X-GO Studio (leva de 11/12/2026): HyperFrames (blocos), Animate (cth9191), Claude Motion (whaleyxbt).

Uso:
  python 00-SISTEMA/bin/github_motion.py indice            # registry do HyperFrames -> FERRAMENTAS/Studio/04-estilos/hyperframes.json
  python 00-SISTEMA/bin/github_motion.py previas           # baixa as prévias mp4 oficiais -> REFERÊNCIAS/CATALOGO/_HYPERFRAMES/previas/
  python 00-SISTEMA/bin/github_motion.py hf-novo <slug> <bloco>    # PROJETOS/<data>_<slug>/cena/ com o código do bloco (editar em PT-BR)
  python 00-SISTEMA/bin/github_motion.py an-novo <slug> <estilo>   # PROJETOS/<data>_<slug>/peca/ com a demo do estilo Animate
  python 00-SISTEMA/bin/github_motion.py an-render <slug>          # build + export da peça Animate -> previa/final.mp4

Repos originais (só leitura, fora do git): FERRAMENTAS/refs-motion/gh-*/ (clone raso; reclonar se sumir).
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
REFS = RAIZ / "FERRAMENTAS" / "refs-motion"
HF_REG = REFS / "gh-hyperframes" / "registry"
INDICE = RAIZ / "FERRAMENTAS" / "Studio" / "04-estilos" / "hyperframes.json"
PREVIAS = RAIZ / "REFERÊNCIAS" / "CATALOGO" / "_HYPERFRAMES" / "previas"
ANIMATE = RAIZ / ".claude" / "skills" / "animate"
AN_DEMOS = RAIZ / "FERRAMENTAS" / "Animate" / "demos"
PW_SHIM = RAIZ / "FERRAMENTAS" / "Animate" / "pw-shim"


def _pasta_nova(slug: str) -> Path:
    import pastas  # DD-MM-AAAA_slug
    p = RAIZ / "PROJETOS" / pastas.nome_novo(slug)
    p.mkdir(parents=True, exist_ok=True)
    return p


def _achar(slug: str) -> Path:
    c = sorted(p for p in (RAIZ / "PROJETOS").glob(f"*_{slug}") if p.is_dir())
    if not c:
        sys.exit(f"pasta do projeto '{slug}' não encontrada em PROJETOS/")
    return c[-1]


def indice():
    if not HF_REG.exists():
        sys.exit("falta o clone: git clone --depth 1 https://github.com/heygen-com/hyperframes FERRAMENTAS/refs-motion/gh-hyperframes")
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
                                  "Card HF-<nome> no Studio só aparece se a prévia existir em REFERÊNCIAS/CATALOGO/_HYPERFRAMES/previas/.",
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
    print(f"✅ {peca.relative_to(RAIZ)} (estilo {estilo}). Edite src/scenes.js (textos PT-BR) seguindo a skill animate; "
          f"depois: python 00-SISTEMA/bin/github_motion.py an-render {slug}")


def an_render(slug: str):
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


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    cmd = a[0]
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
    else:
        sys.exit(__doc__)
