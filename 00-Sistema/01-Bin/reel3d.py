"""Reel 3D em three.js (estilo do atlas 28). Motor: 01-Ferramentas/24-Reel3D; cada vídeo só tem cena.js.

  reel3d.py voz <slug>               ROTEIRO.md -> narração com tempos (sem a conferência lenta do Whisper)
  reel3d.py previa <slug> 1 5 9 ...  quadros nesses instantes -> previa/_MOSAICO.jpg
  reel3d.py final <slug>             render + som -> 06-Videos-Prontos/NN-slug.mp4 + previa/_FINAL.jpg
"""
import json, re, shutil, subprocess, sys, time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
sys.path.insert(0, str(AQUI))
import pastas, produzir as p, padrao01  # noqa: E402

MOTOR = RAIZ / "01-Ferramentas/24-Reel3D"
ASSETS = RAIZ / "00-Sistema/03-Assets"


def voz(slug):
    p.ouvir = lambda d: None
    padrao01.voz(slug)


def preparar(d):
    r = p.ler_roteiro(d)
    w = json.loads((d / "audio/narracao.words.json").read_text(encoding="utf-8"))
    ini, t = [], 0
    for c in r["cenas"]:
        ini.append(round(t, 3)); t += c["duracao"]
    (MOTOR / "src/tempos.json").write_text(json.dumps({"ini": ini, "total": round(t, 3), "palavras": w}, ensure_ascii=False), encoding="utf-8")
    for velho in (MOTOR / "src").glob("cena_*.js"): velho.unlink()
    for f in d.glob("cena*.js"): shutil.copy2(f, MOTOR / "src" / f.name)   # cena.js + módulos cena_*.js
    shutil.rmtree(MOTOR / "src/img", ignore_errors=True)   # imagens do vídeo (assets/img) → /src/img/ na página
    if (d / "assets/img").is_dir(): shutil.copytree(d / "assets/img", MOTOR / "src/img")
    return ini


def render(*args):
    r = subprocess.run(["node", "render.mjs", *args], cwd=MOTOR, capture_output=True, text=True, encoding="utf-8", errors="replace")
    linhas = [l for l in r.stdout.splitlines() if re.search(r"cena pronta|^vídeo|\[erro|\[página\]|AVISO", l)]
    print("\n".join(linhas[:12]))
    if r.returncode and "vídeo" not in r.stdout and args[0] == "video":
        sys.exit((r.stdout + r.stderr)[-1500:])


def folha(entrada, saida, vf="scale=270:-1,tile=6x2"):
    saida.parent.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", *entrada, "-vf", vf, "-frames:v", "1", "-update", "1", str(saida)], check=True)
    print("folha:", saida)


def previa(slug, tempos):
    d = p.achar_projeto(slug); __import__('design_check').exigir(d); ini = preparar(d)   # skill direcao-de-arte
    total = json.loads((MOTOR / "src/tempos.json").read_text(encoding="utf-8"))["total"]
    ts = tempos or [str(round((a + b) / 2, 1)) for a, b in zip(ini, ini[1:] + [total])]
    render("at", *ts, "--q=rascunho", "--w=540")
    arqs = sorted((MOTOR / "out/teste").glob("t*.jpg"))
    lista = MOTOR / "out/lista.txt"
    lista.write_text("".join(f"file '{a.as_posix()}'\nduration 1\n" for a in arqs), encoding="utf-8")
    cols = min(6, len(arqs))
    folha(["-f", "concat", "-safe", "0", "-i", str(lista)], d / "previa/_MOSAICO.jpg", f"scale=270:-1,tile={cols}x{-(-len(arqs) // cols)}")


def final(slug):
    t0 = time.time()
    d = p.achar_projeto(slug); __import__('design_check').exigir(d, final=True); ini = preparar(d)   # skill direcao-de-arte
    render("video")
    video = MOTOR / "out/reel.mp4"
    dur = p.duracao(video)
    nome = pastas.slug_de(d.name)
    prontos = RAIZ / "06-Videos-Prontos"
    ja = list(prontos.glob(f"*-{nome}.mp4"))
    if ja:
        destino = ja[0]
    else:
        nums = [int(m.group(1)) for f in prontos.rglob("*.mp4") if (m := re.match(r"(\d+)-", f.name))]
        destino = prontos / f"{max(nums, default=0) + 1:02d}-{nome}.mp4"
    import sons; escolhida = p.ler_roteiro(d).get("trilha"); musica = sons.trilha_do_projeto(d, dur) if escolhida in sons.PADRAO else ASSETS / "musica" / escolhida
    ent = ["-i", str(video), "-i", str(d / "audio/narracao.wav"), "-stream_loop", "-1", "-i", str(musica)]
    efeitos = [("impacto.mp3", 0.0, 0.35)] + [("whoosh.wav", max(0, t - 0.3), 0.22) for t in ini[1:]]
    filtro = [f"[2:a]atrim=0:{dur},volume=0.07,afade=t=out:st={dur - 1.2}:d=1.2[m]", "[1:a]aresample=48000[v]"]
    nomes = ["[v]", "[m]"]
    for i, (arq, t, vol) in enumerate(efeitos):
        som, ganho = sons.variante(arq, i, d.name); vol = round(vol * ganho, 4); ent += ["-i", str(som)]
        ms = int(t * 1000); filtro.append(f"[{i + 3}:a]aresample=48000,volume={vol},adelay={ms}|{ms}[e{i}]"); nomes.append(f"[e{i}]")
    filtro.append("".join(nomes) + f"amix=inputs={len(nomes)}:duration=longest:normalize=0,atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *ent, "-filter_complex", ";".join(filtro), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", str(destino)], check=True)
    folha(["-i", str(destino)], d / "previa/_FINAL.jpg", f"fps=12/{dur},scale=270:-1,tile=6x2")
    shutil.rmtree(MOTOR / "out", ignore_errors=True)
    print(f"PRONTO {destino.name} · {dur:.1f}s · {destino.stat().st_size / 1e6:.0f} MB · render + som em {(time.time() - t0) / 60:.1f} min")


if __name__ == "__main__":
    if len(sys.argv) < 3: sys.exit(__doc__)
    p.achar_ffmpeg()
    acao, slug = sys.argv[1], sys.argv[2]
    if acao == "previa": previa(slug, sys.argv[3:])
    else: {"voz": voz, "final": final}[acao](slug)
