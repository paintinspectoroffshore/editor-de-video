"""MotionForge no projeto X-GO: 15 estilos de Reel 9:16 em HTML + GSAP (motionforge, MIT), cards MF-* do Studio.

Uso:
  python 00-Sistema/01-Bin/motionforge.py estilos                      # lista os 15 (id do card, slug, nome)
  python 00-Sistema/01-Bin/motionforge.py novo <slug> <estilo>         # 04-Projetos/<data>_<slug>/cena/ (cópia da cena modelo do estilo)
  python 00-Sistema/01-Bin/motionforge.py previa <slug> [t1,t2,...]    # quadros + previa/_MOSAICO.jpg (sem render inteiro)
  python 00-Sistema/01-Bin/motionforge.py render <slug>                # previa/motionforge.mp4 (com audio/narracao.wav se existir)
  python 00-Sistema/01-Bin/motionforge.py entrega <slug> [--sem-enviar] # render + trilha + −14 LUFS -> 06-Videos-Prontos/NN-<slug>.mp4 + Hermes
  python 00-Sistema/01-Bin/motionforge.py demos [--todos] [MF-01 ...]  # renderiza as demos dos cards (02-Referencias/04-Colecoes/08-Motionforge/demos)

Estilo = <estilo> pode ser o slug (clay-look) ou o id do card (MF-01).
A cena é 01-Ferramentas/18-MotionForge/estilos/<slug>/index.html: timeline GSAP pausada, tudo em função do tempo.
Contrato da cena, guia de cada estilo e como sincronizar com a voz: skill `motionforge` e
02-Referencias/04-Colecoes/08-Motionforge/LEIA.md. Motor: 01-Ferramentas/18-MotionForge/render.mjs (Chrome headless + ffmpeg).
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
BIN = Path(__file__).resolve().parent
RAIZ = BIN.parents[1]
MF = RAIZ / "01-Ferramentas" / "18-MotionForge"
DEMOS = RAIZ / "02-Referencias" / "04-Colecoes" / "08-Motionforge" / "demos"
MUSICA = RAIZ / "00-Sistema" / "03-Assets" / "07-Musica"
ESTILOS = {  # id do card: (slug motionforge, nome pt-BR)
    "MF-01": ("clay-look", "Massinha (stop motion de clay)"),
    "MF-02": ("retro-anime-cel", "Anime retrô (cel dos anos 80/90)"),
    "MF-03": ("pixel-quest", "Missão pixel (jogo 8-bit)"),
    "MF-04": ("y2k-chrome", "Cromo Y2K (interface anos 2000)"),
    "MF-05": ("watercolor-wash", "Aquarela"),
    "MF-06": ("paper-cutout", "Recorte de papel em camadas"),
    "MF-07": ("rubber-hose-toon", "Desenho animado anos 30 (rubber hose)"),
    "MF-08": ("neon-noir", "Neon noir"),
    "MF-09": ("true-crime-board", "Mural de investigação (true crime)"),
    "MF-10": ("passport-stamps", "Carimbos de passaporte"),
    "MF-11": ("gig-poster-grunge", "Pôster de show grunge"),
    "MF-12": ("ink-crosshatch", "Nanquim e hachura"),
    "MF-13": ("cosmos-scale", "Escala do cosmos (3D)"),
    "MF-14": ("archival-newsreel", "Cinejornal de arquivo"),
    "MF-15": ("receipt-roll", "Cupom fiscal"),
}
sys.path.insert(0, str(BIN))


def _slug_estilo(x: str) -> str:
    if x.upper() in ESTILOS:
        return ESTILOS[x.upper()][0]
    if any(s == x for s, _ in ESTILOS.values()):
        return x
    sys.exit(f"✗ estilo '{x}' não existe. Rode: motionforge.py estilos")


def _node() -> str:
    n = shutil.which("node")
    if not n:
        sys.exit("✗ node não encontrado (rode o instalar.ps1).")
    if not (MF / "node_modules" / "gsap").exists():
        print("… instalando o motor MotionForge (npm install, 1ª vez)")
        subprocess.run([shutil.which("npm.cmd") or shutil.which("npm") or "npm", "install", "--no-audit", "--no-fund"], cwd=MF, check=True)
    return n


def _pasta(slug: str) -> Path:
    try:
        from pastas import achar  # type: ignore
        p = achar(RAIZ / "04-Projetos", slug)
        if p:
            return Path(p)
    except Exception:
        pass
    achadas = sorted((RAIZ / "04-Projetos").glob(f"*_{slug}"))
    if not achadas:
        sys.exit(f"✗ projeto {slug} não existe (rode: motionforge.py novo {slug} <estilo>)")
    return achadas[-1]


def _render(cena: Path, mp4: Path, audio: Path | None = None) -> Path:
    mp4.parent.mkdir(parents=True, exist_ok=True)
    cmd = [_node(), str(MF / "render.mjs"), "video", str(cena), str(mp4)]
    if audio and audio.exists():
        cmd += ["--audio", str(audio)]
    subprocess.run(cmd, check=True)
    return mp4


def _mosaico(pasta_q: Path, saida: Path) -> None:
    qs = sorted(pasta_q.glob("q*.jpg"))
    if not qs:
        return
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(pasta_q / "q%02d.jpg"), "-vf", f"scale=270:480,tile={len(qs)}x1",
                    "-frames:v", "1", str(saida)], check=True)


def main(a: list[str]) -> None:
    if not a or a[0] in ("-h", "--help", "ajuda"):
        print(__doc__); return
    cmd = a[0]
    if cmd == "estilos":
        for k, (s, n) in ESTILOS.items():
            print(f"  {k}  {s:20} {n}")
    elif cmd == "novo":
        if len(a) < 3:
            sys.exit("uso: motionforge.py novo <slug> <estilo>")
        slug, est = a[1], _slug_estilo(a[2])
        d = RAIZ / "04-Projetos" / f"{date.today():%d-%m-%Y}_{slug}"
        cena = d / "cena"
        if cena.exists():
            sys.exit(f"✗ {cena} já existe")
        shutil.copytree(MF / "estilos" / est, cena, ignore=shutil.ignore_patterns("assets"))
        (d / "PROJETO.json").write_text(
            '{\n "motor": "motionforge",\n "estilo": "%s",\n "etapas": ["roteiro", "voz (opcional: padrao01.py voz)", "cena/index.html", "previa", "entrega"]\n}\n' % est,
            encoding="utf-8")
        __import__("mundos").gravar(d, next((k for k, v in ESTILOS.items() if v[0] == est), a[2]))   # lei do mundo novo + passo a passo
        print(f"✓ {cena}\\index.html (estilo {est}). Guia: 01-Ferramentas/18-MotionForge/estilos/{est}/STYLE.md")
        print("  Edite textos e cenas mantendo a timeline pausada; ajuste data-duration ao tamanho da fala.")
    elif cmd == "previa":
        d = _pasta(a[1])
        __import__("design_check").exigir(d)   # skill direcao-de-arte
        tempos = a[2] if len(a) > 2 else None
        if not tempos:
            m = re.search(r'data-duration="([\d.]+)"', (d / "cena" / "index.html").read_text(encoding="utf-8"))
            dur = float(m.group(1)) if m else 4.5
            tempos = ",".join(f"{dur * k / 6:.2f}" for k in range(1, 6))
        q = d / "previa" / "quadros"
        shutil.rmtree(q, ignore_errors=True)
        subprocess.run([_node(), str(MF / "render.mjs"), "quadros", str(d / "cena"), str(q), tempos], check=True)
        _mosaico(q, d / "previa" / "_MOSAICO.jpg")
        print(f"✓ {d / 'previa' / '_MOSAICO.jpg'}")
    elif cmd == "render":
        d = _pasta(a[1])
        __import__("design_check").exigir(d)   # skill direcao-de-arte
        print(f"✓ {_render(d / 'cena', d / 'previa' / 'motionforge.mp4', d / 'audio' / 'narracao.wav')}")
    elif cmd == "entrega":
        d = _pasta(a[1])
        __import__("design_check").exigir(d, final=True)   # skill direcao-de-arte
        bruto = _render(d / "cena", d / "previa" / "motionforge.mp4", d / "audio" / "narracao.wav")
        prontos = RAIZ / "06-Videos-Prontos"
        nums = [int(m.group(1)) for f in list(prontos.glob("*.mp4")) + list((prontos / "_publicados").glob("*.mp4"))
                if (m := re.match(r"(\d+)-", f.name))]
        final = prontos / f"{max(nums, default=0) + 1}-{a[1]}.mp4"
        import sons; trilha = sons.trilha_do_projeto(d)
        tem_voz = (d / "audio" / "narracao.wav").exists()
        if tem_voz:  # voz já está no bruto: trilha baixa por baixo
            fc = "[1:a]volume=0.06[m];[0:a][m]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.7,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
        else:
            fc = "[1:a]volume=0.5,alimiter=limit=0.7,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(bruto), "-i", str(trilha), "-filter_complex", fc, "-map", "0:v", "-map", "[a]",
                        "-c:v", "copy", "-c:a", "aac", "-aac_coder", "twoloop", "-b:a", "192k", "-shortest", str(final)], check=True)
        print(f"✓ final: {final}")
        if "--sem-enviar" not in a:
            subprocess.run([sys.executable, str(BIN / "enviar.py"), "reel", a[1]])
    elif cmd == "demos":
        DEMOS.mkdir(parents=True, exist_ok=True)
        alvo = [x.upper() for x in a[1:] if x.upper() in ESTILOS] or list(ESTILOS)
        tmp = RAIZ / ".tmp-agente" / "motionforge-demos"
        for k in alvo:
            out = DEMOS / f"{k}.mp4"
            if out.exists() and "--todos" not in a and len(a) <= 1:
                continue
            s = ESTILOS[k][0]
            cena = tmp / s
            shutil.rmtree(cena, ignore_errors=True)
            shutil.copytree(MF / "estilos" / s, cena, ignore=shutil.ignore_patterns("assets"))
            print(f"▶ {k} {s}")
            bruto = _render(cena, tmp / f"{k}.mp4")
            dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(bruto)],
                                       capture_output=True, text=True).stdout.strip() or 4.5)
            fc = (f"[1:a]atrim=start=31:duration={dur},asetpts=PTS-STARTPTS,afade=t=in:d=0.3,afade=t=out:st={max(0, dur - 0.8)}:d=0.8,"
                  "alimiter=limit=0.7,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.85[a]")
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(bruto), "-i", str(MUSICA / "synthwave_sun-in-your-eyes.mp3"),
                            "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-aac_coder", "twoloop",
                            "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(out)], check=True)
        shutil.rmtree(tmp, ignore_errors=True)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
