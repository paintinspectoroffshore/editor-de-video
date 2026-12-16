"""OpenMontage no projeto X-GO (01-Ferramentas/20-OpenMontage, AGPL-3.0, uso local).

Uso:
  python 00-Sistema/01-Bin/openmontage.py temas
  python 00-Sistema/01-Bin/openmontage.py novo <slug> [tema]        # 04-Projetos/<data>_<slug>/openmontage.json (modelo 9:16)
  python 00-Sistema/01-Bin/openmontage.py render <slug|arquivo.json> [saida.mp4]
  python 00-Sistema/01-Bin/openmontage.py entrega <slug>            # render + −14 LUFS -> 06-Videos-Prontos/NN-<slug>.mp4 + envia ao Hermes
  python 00-Sistema/01-Bin/openmontage.py exemplos                  # renderiza os 4 exemplos do Studio (cards OM-*)

O json é o "props" da composição Explainer do OpenMontage: {theme, width, height, cuts:[{type, in_seconds, out_seconds, ...}]}.
Tipos de cena: 01-Ferramentas/20-OpenMontage/remotion-composer/SCENE_TYPES.md. Imagens: caminho relativo ao projeto (copiado para public/xgo/).
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
BIN = Path(__file__).resolve().parent
RAIZ = BIN.parents[1]
OM = RAIZ / "01-Ferramentas" / "20-OpenMontage"
COMP = OM / "remotion-composer"
EXEMPLOS = RAIZ / "02-Referencias" / "04-Colecoes" / "09-Openmontage" / "exemplos"
DEMOS = RAIZ / "02-Referencias" / "04-Colecoes" / "09-Openmontage" / "demos"
TEMAS = {
    "flat-motion-graphics": "Flat motion: roxo/rosa no escuro, rápido, números grandes (Reels/TikTok).",
    "clean-professional": "Limpo profissional: azul no claro, gráficos e caixas de dica (finanças, educação).",
    "minimalist-diagram": "Diagrama minimalista: terminal e barras, deliberado (tutorial técnico, instalação).",
    "anime-ghibli": "Anime Ghibli: fotos/ilustrações com partículas e luz quente, lento (história, emoção).",
}

sys.path.insert(0, str(BIN))


def _npx() -> str:
    for n in ("npx.cmd", "npx"):
        if shutil.which(n):
            return shutil.which(n)
    sys.exit("✗ npx não encontrado (instale o Node pelo instalar.ps1).")


def _pasta(slug: str) -> Path:
    try:
        from pastas import achar  # type: ignore
        p = achar("04-Projetos", slug)
        if p:
            return Path(p)
    except Exception:
        pass
    achadas = sorted((RAIZ / "04-Projetos").glob(f"*_{slug}"))
    if not achadas:
        sys.exit(f"✗ projeto {slug} não existe (rode: openmontage.py novo {slug})")
    return achadas[-1]


def _preparar(props: dict, base: Path) -> Path:
    """Copia imagens/vídeos citados para public/xgo/ e grava o props final."""
    pub = COMP / "public" / "xgo"
    pub.mkdir(parents=True, exist_ok=True)

    def troca(v: str) -> str:
        if not isinstance(v, str) or v.startswith(("http", "xgo/")) or not re.search(r"\.(png|jpe?g|webp|mp4|mov|mp3|wav)$", v, re.I):
            return v
        src = (base / v) if not Path(v).is_absolute() else Path(v)
        if not src.exists():
            sys.exit(f"✗ arquivo não existe: {src}")
        shutil.copy2(src, pub / src.name)
        return "xgo/" + src.name

    def anda(o):
        if isinstance(o, dict):
            return {k: anda(v) for k, v in o.items()}
        if isinstance(o, list):
            return [anda(v) for v in o]
        return troca(o)

    props = anda(props)
    # os componentes do OpenMontage foram desenhados para 1080 px de altura: em 9:16 desenhamos em 720×1280
    # e o render sai com --scale 1.5 (1080×1920), tudo 1,5× maior e legível no celular.
    if (props.get("width"), props.get("height")) in ((1080, 1920), (None, None)):
        props["width"], props["height"] = 720, 1280
    saida = COMP / "public" / "xgo" / "_props.json"
    saida.write_text(json.dumps(props, ensure_ascii=False), encoding="utf-8")
    return saida


def render(props_json: Path, mp4: Path) -> Path:
    props_json, mp4 = props_json.resolve(), mp4.resolve()  # o render roda dentro do compositor
    props = json.loads(props_json.read_text(encoding="utf-8"))
    if props.get("theme") not in TEMAS:
        print(f"⚠️ tema '{props.get('theme')}' fora da lista; usando o padrão do OpenMontage")
    p = _preparar(props, props_json.parent)
    mp4.parent.mkdir(parents=True, exist_ok=True)
    print(f"render OpenMontage · {props.get('theme')} · {len(props.get('cuts', []))} cenas → {mp4.name}")
    r = subprocess.run([_npx(), "remotion", "render", "src/index.tsx", "Explainer", str(mp4), "--props", str(p),
                        "--codec", "h264", "--log", "error", "--scale", "1.5" if json.loads(p.read_text(encoding="utf-8"))["height"] == 1280 else "1"], cwd=COMP)
    if r.returncode or not mp4.exists():
        sys.exit("✗ render falhou")
    print(f"✓ {mp4} ({mp4.stat().st_size // 1024} KB)")
    return mp4


def main(a: list[str]) -> None:
    if not a or a[0] in ("-h", "--help", "ajuda"):
        print(__doc__); return
    cmd = a[0]
    if cmd == "temas":
        for k, v in TEMAS.items():
            print(f"  {k:22} {v}")
    elif cmd == "novo":
        slug, tema = a[1], (a[2] if len(a) > 2 else "flat-motion-graphics")
        from datetime import date
        d = RAIZ / "04-Projetos" / f"{date.today():%d-%m-%Y}_{slug}"
        d.mkdir(parents=True, exist_ok=True)
        modelo = {"flat-motion-graphics": "OM-FLAT", "clean-professional": "OM-CLEAN", "minimalist-diagram": "OM-DIAGRAMA", "anime-ghibli": "OM-ANIME"}.get(tema, "OM-FLAT")
        j = json.loads((EXEMPLOS / f"{modelo}.json").read_text(encoding="utf-8"))
        j["theme"] = tema
        (d / "openmontage.json").write_text(json.dumps(j, ensure_ascii=False, indent=1), encoding="utf-8")
        __import__("mundos").gravar(d, modelo)   # lei do mundo novo + passo a passo
        print(f"✓ {d}\\openmontage.json (modelo {modelo}; troque os textos e tempos pela fala)")
    elif cmd == "render":
        alvo = Path(a[1])
        j = alvo if alvo.suffix == ".json" else _pasta(a[1]) / "openmontage.json"
        if alvo.suffix != ".json":
            __import__("design_check").exigir(j.parent)   # skill direcao-de-arte
        out = Path(a[2]) if len(a) > 2 else j.parent / "previa" / "openmontage.mp4"
        render(j, out)
    elif cmd == "entrega":
        pasta = _pasta(a[1])
        __import__("design_check").exigir(pasta, final=True)   # skill direcao-de-arte
        bruto = render(pasta / "openmontage.json", pasta / "previa" / "openmontage.mp4")
        prontos = RAIZ / "06-Videos-Prontos"
        nums = [int(m.group(1)) for f in list(prontos.glob("*.mp4")) + list((prontos / "_publicados").glob("*.mp4"))
                if (m := re.match(r"(\d+)-", f.name))]
        final = prontos / f"{max(nums, default=0) + 1}-{a[1]}.mp4"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(bruto), "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1:LRA=11",
                        "-c:a", "aac", "-b:a", "192k", str(final)], check=True)
        print(f"✓ final: {final}")
        if "--sem-enviar" not in a:
            subprocess.run([sys.executable, str(BIN / "enviar.py"), "reel", a[1]])
    elif cmd == "exemplos":
        DEMOS.mkdir(parents=True, exist_ok=True)
        for j in sorted(EXEMPLOS.glob("OM-*.json")):
            if "--todos" in a or not (DEMOS / f"{j.stem}.mp4").exists():
                render(j, DEMOS / f"{j.stem}.mp4")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
