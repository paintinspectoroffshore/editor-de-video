"""Leva GitHub 4 (16/12/2026): 19 estilos RS, RV, BP, BF, IM, PR, PD, PX com os mesmos 3 comandos, em Windows.

  python 00-Sistema/01-Bin/leva4.py novo    <slug> <CARD>          # pasta em 04-Projetos com o código do exemplo em peca/
  python 00-Sistema/01-Bin/leva4.py quadros <slug> 1.5,4,8         # quadros parados -> previa/quadros/ + previa/_QUADROS.jpg
  python 00-Sistema/01-Bin/leva4.py render  <slug> [--fim S] [--voz arquivo]   # -> previa/final.mp4 (exige DESIGN.md e prancha)

Motores (01-Ferramentas/): ReelSkills (RS), ReverseEngineerVideo (RV), BlenderFilmMaking (BF), BlenderProcedural (BP),
IdeaToMotion (IM), PaperReel (PR), PaperDocVideo (PD), ParallaxDoc (PX). Skill: estilos-github-4.
"""
from __future__ import annotations

import re
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
RAIZ = Path(__file__).resolve().parents[2]
F = RAIZ / "01-Ferramentas"


def _motor(nome):
    """Pasta NN-Nome do motor: acha pelo nome, sem depender do número."""
    return next(iter(sorted(F.glob("[0-9][0-9]-" + nome))), None) or sys.exit(f"✗ motor {nome} não está em 01-Ferramentas/")


CHROME = next((c for c in ("C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
                           "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe") if Path(c).exists()), "")
MODULOS = {"RV": ["29-SinalNeon", "07-Cartum3D"], "PR": ["06-CarrosselVivo", "09-ClaudeMotion"]}   # node_modules que já existem: nada de npm install


def _rodar(cmd, cwd=RAIZ, **env):
    e = {**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1", **{k: str(v) for k, v in env.items()}}
    if subprocess.run([str(c) for c in cmd], cwd=cwd, env=e).returncode:
        sys.exit("✗ falhou: " + " ".join(str(c) for c in cmd)[:300])


def _node_path(sigla):
    p = next((F / m / "node_modules" for m in MODULOS[sigla] if (F / m / "node_modules").exists()), None)
    return p or sys.exit(f"✗ falta node_modules em 01-Ferramentas/{MODULOS[sigla][0]} (rode npm install lá)")


def _blender():
    b = shutil.which("blender") or next((str(p) for p in sorted(Path("C:/Program Files/Blender Foundation").glob("*/blender.exe"), reverse=True)), None)
    return b or sys.exit("✗ Blender não encontrado (winget install BlenderFoundation.Blender)")


def _projeto(slug):
    import github_motion as G
    pasta = G._achar(slug)
    card = json.loads((pasta / "PROJETO.json").read_text(encoding="utf-8"))["card"]
    return pasta, pasta / "peca", card, card[:2]


def novo(slug, card):
    import github_motion as G
    card = card.upper()
    G.gh_novo(slug, card)
    pasta, peca, _, s = _projeto(slug)
    if s == "RS":   # o estilo só desenha com o kit: monta a página que o render abre
        kit = os.path.relpath(_motor("ReelSkills") / "kit", peca).replace("\\", "/") + "/"
        shutil.copy2(peca / "story.js", peca / "estilo-do-exemplo.js")
        shutil.copy2(_motor("ReelSkills") / "story" / "rocket.js", peca / "brief.js")
        # o exemplo fala por globalThis.ROCKET_STORY; troque as frases em brief.js (sem mudar o nome)
        (peca / "index.html").write_text(f"""<!doctype html><meta charset="utf-8"><title>{slug}</title>
<style>html,body{{margin:0;background:#000;overflow:hidden}}canvas{{display:block}}</style>
<canvas id="c" width="720" height="1280"></canvas>
<script src="brief.js"></script>
<script>window.RS_KIT = '{kit}'; window.RS_SCALE = +(new URLSearchParams(location.search).get('scale') || 1); window.RS_PACK = 'story.js';</script>
<script src="{kit}pixel-font.js"></script><script src="{kit}story-kit.js"></script>
""", encoding="utf-8")
    if s == "IM":   # a voz do exemplo é francesa (Kokoro): a nossa é a do Well, entra no fim
        pj = peca / "project.json"
        d = json.loads(pj.read_text(encoding="utf-8"))
        d.pop("voice", None)
        d["lang"] = "pt"
        for c in d["scenes"]:
            for k in ("vo", "say", "voAt"):
                c.pop(k, None)
        pj.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Depois: leva4.py quadros {slug} 1,3 · leva4.py render {slug}")


def _folha(arqs, saida):
    from PIL import Image
    ims = [Image.open(a).convert("RGB") for a in arqs]
    h = 640 if ims[0].height > ims[0].width else 360
    ims = [i.resize((round(i.width * h / i.height), h)) for i in ims]
    col = min(len(ims), 6 if h == 640 else 3)
    f = Image.new("RGB", (ims[0].width * col, h * -(-len(ims) // col)))
    for n, i in enumerate(ims):
        f.paste(i, (n % col * ims[0].width, n // col * h))
    f.save(saida, quality=88)


def quadros(slug, tempos):
    pasta, peca, card, s = _projeto(slug)
    q = pasta / "previa" / "quadros"
    shutil.rmtree(q, ignore_errors=True)
    q.mkdir(parents=True)
    if s == "RS":
        _rodar(["node", _motor("ReelSkills") / "scripts/render-video.mjs", peca / "index.html", "--stills", tempos, "--stills-dir", q, "--gpu"])
    elif s == "RV":
        _rodar(["node", _motor("ReverseEngineerVideo") / "scripts/render.cjs", peca / "src", q, "--frames", tempos, "--gpu"], NODE_PATH=_node_path(s), CHROME=CHROME)
    elif s == "PR":
        _pr_build(peca)
        _rodar(["node", _motor("PaperReel") / "tools/still.mjs", peca, tempos, q / "todos.png", "--scale", "0.5"], NODE_PATH=_node_path(s), CHROME=CHROME)
    elif s == "PD":
        _pd(peca, pasta / "previa" / "_pd.mp4", PD_QUADROS=tempos, PD_SAIDA=q)
    elif s == "IM":
        _motion("stills", peca, "--at", tempos)
        for a in sorted((peca / ".motion-stills").glob("frame-*.png")):
            if "sheet" not in a.name and "contact" not in a.name:
                shutil.copy2(a, q / a.name)
    elif s == "PX":
        shutil.rmtree(_hf(peca, s) / ".hyperframes" / "artifacts", ignore_errors=True)
        _rodar(["cmd", "/c", "npx", "--yes", "hyperframes", "snapshot", "--at", tempos, "--describe", "false"], cwd=_hf(peca, s))
        for a in sorted((_hf(peca, s) / ".hyperframes/artifacts/snapshots").glob("*/frame-*.png")):
            shutil.copy2(a, q / a.name)
    elif s == "BF":
        _rodar([_blender(), "-b", "--factory-startup", "-P", peca / "film.py", "--", "--stills", "--draft", "--out", q], cwd=peca, PYTHONPATH=_bf_path(), LL_LIGHT="1")
    else:
        sys.exit("✗ BP-01 é exemplo de leitura (personagem do autor): siga a skill estilos-github-4 §BP e renderize pelo Blender")
    arqs = sorted([*q.rglob("*.png"), *q.rglob("*.jpg")], key=lambda a: [float(n.replace("_", ".")) for n in re.findall(r"\d+(?:[._]\d+)?", a.stem)] or [0])
    if not arqs:
        sys.exit("✗ nenhum quadro saiu")
    _folha(arqs, pasta / "previa" / "_QUADROS.jpg")
    print(f"✅ {(pasta / 'previa' / '_QUADROS.jpg').relative_to(RAIZ)} ({len(arqs)} quadro(s))")


def _hf(peca, s):
    return peca / "film" if s == "PX" and (peca / "film").exists() else peca


def _motion(cmd, peca, *a):
    """CLI do IdeaToMotion com as peças (hyperframes, gsap, three…) guardadas dentro do projeto, fora do git."""
    casa, cli = _motor("IdeaToMotion") / ".toolchain", _motor("IdeaToMotion") / "skills/idea-to-motion/scripts/motion.mjs"
    env = {"MOTION_HOME": casa, "HYPERFRAMES_BROWSER_PATH": CHROME}
    if not (casa / "node_modules").exists():
        _rodar(["node", cli, "setup"], **env)
    _rodar(["node", cli, cmd, peca, *a], **env)


def _bf_path():
    k = _motor("BlenderFilmMaking") / ".claude/skills"
    return os.pathsep.join(str(k / d / "scripts") for d in ("blender-film", "blender-film-making"))


def _pd(peca, saida, voz=None, **env):
    if voz:
        shutil.copy2(voz, peca / "voice.mp3")
    _rodar([sys.executable, peca / "story.py", saida], cwd=peca, PYTHONPATH=_motor("PaperDocVideo"), **env)
    for lixo in saida.parent.glob("*_trabalho"):
        shutil.rmtree(lixo, ignore_errors=True)


def _pr_build(peca):
    _rodar(["node", _motor("PaperReel") / "tools/build.mjs", peca], NODE_PATH=_node_path("PR"))


def render(slug, *a):
    pasta, peca, card, s = _projeto(slug)
    __import__("design_check").exigir(pasta, final=True)   # skill direcao-de-arte
    op = dict(zip(a[::2], a[1::2]))
    sai, voz = pasta / "previa" / "final.mp4", op.get("--voz")
    sai.parent.mkdir(exist_ok=True)
    if s == "RS":
        _rodar(["node", _motor("ReelSkills") / "scripts/render-video.mjs", peca / "index.html", "--out", sai, "--size", "1080x1920", "--query", "scale=1.5", "--gpu", *(["--audio", voz] if voz else [])])
    elif s == "RV":
        if "--fim" not in op:
            sys.exit("diga a duração: --fim SEGUNDOS")
        _rodar(["node", _motor("ReverseEngineerVideo") / "scripts/render.cjs", peca / "src", sai, "--end", op["--fim"], "--workers", "2", "--gpu", *(["--audio", voz] if voz else [])],
               NODE_PATH=_node_path(s), CHROME=CHROME)
    elif s == "PR":
        _pr_build(peca)
        _rodar(["node", _motor("PaperReel") / "tools/export.mjs", peca, "--workers", "3", "--gpu", "--no-captions"], NODE_PATH=_node_path(s), CHROME=CHROME)
        shutil.copy2(peca / "renders" / "final.mp4", sai)
    elif s == "PD":
        _pd(peca, sai, voz)
    elif s == "IM":
        _motion("final", peca)
        shutil.copy2(max(peca.rglob("*.mp4"), key=lambda p: p.stat().st_mtime), sai)
    elif s == "PX":
        _rodar(["cmd", "/c", "npx", "--yes", "hyperframes", "render", "-o", sai, "-w", "auto"], cwd=_hf(peca, s))
    else:
        sys.exit("✗ filme do Blender: renderize por cena (skill estilos-github-4 §BF/BP); Cycles na GTX 750 leva horas, comece por 'quadros'")
    print(f"✅ {sai.relative_to(RAIZ)}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    fn = {"novo": novo, "quadros": quadros, "render": render}.get(a[0] if a else "")
    if not fn or len(a) < (2 if a[0] == "render" else 3):
        sys.exit(__doc__)
    t0 = time.time()
    fn(*a[1:])
    if a[0] == "render":
        __import__("velocidade").registrar("leva4", "render", a[1], time.time() - t0)
