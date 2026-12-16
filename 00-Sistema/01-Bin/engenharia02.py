"""ESTILO 02 · CORTE DE ENGENHARIA (skill corte-engenharia). Motor: 01-Ferramentas/07-Cartum3D + engenharia.js.
  engenharia02.py novo <slug>            pasta com ROTEIRO.md, maquinas.js, quadros.js e montar.py de partida + passo a passo
  engenharia02.py voz <slug>             voz Well + filme.json (segundo de cada palavra)
  engenharia02.py prancha <slug> [t...]  1 quadro por fala -> previa/_PRANCHA.jpg (com tempos dados: previa/_QUADROS.jpg)
  engenharia02.py rascunho <slug>        filme inteiro em 360 px, ~15 s -> previa/rascunho.mp4 + _RASCUNHO.jpg (2 quadros por segundo)
  engenharia02.py final <slug>           1080p + som em -14 LUFS -> 06-Videos-Prontos/NN-<slug>.mp4 + previa/_FINAL.jpg (~9 s por segundo de vídeo). Rode em segundo plano"""
import json, re, shutil, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import design_check, mundos, pastas, produzir as p, sinal116 as s1  # noqa: E401,E402
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parents[2]; MOTOR = RAIZ / "01-Ferramentas/07-Cartum3D"; PROJ, PRONTOS = RAIZ / "04-Projetos", RAIZ / "06-Videos-Prontos"
ROTEIRO = """titulo: {t}
clima: tecnico
tempo: 1.3
tempoFinal: 1.14
duracaoMax: 46
destaques:
pronuncia:

1. Gancho: número ou afirmação que prende, sem pedir nada.
2. Por fora parece simples. Por dentro, outra coisa.
3. Primeira peça: o que é e o que faz.
4. Peça dentro da peça, com o número que impressiona.
5. O problema que ela cria e como a máquina resolve.
6. Por que isso importa para quem assiste.
7. O limite ou a virada, e uma pergunta.
8. Meu nome é Well Machado e, se você gosta de evoluir e aprender, me segue porque todo dia tem algo novo por aqui.

## Fontes
"""


def node(*a):
    if subprocess.run(["node", str(MOTOR / "render.mjs"), *map(str, a)]).returncode: sys.exit("✗ render falhou (erro acima)")


def mosaico(v, saida, fps, cols=8): subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(v), "-vf", f"fps={fps},scale=270:-1,tile={cols}x{{}}".format(max(1, -(-round(dur(v) * fps) // cols))), "-frames:v", "1", str(saida)], check=True); print("folha:", saida.relative_to(RAIZ))
def dur(v): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(v)], capture_output=True, text=True).stdout)


def novo(slug):
    if not re.fullmatch(r"[a-z0-9-]+", slug): sys.exit("✗ slug só com letras minúsculas, números e hífen")
    d = PROJ / pastas.nome_novo(slug)
    if d.exists(): sys.exit(f"✗ já existe: {d.name}")
    (d / "previa").mkdir(parents=True)
    for f in ("maquinas.js", "quadros.js", "montar.py"): shutil.copy(MOTOR / "modelo02" / f, d / f)
    (d / "ROTEIRO.md").write_text(ROTEIRO.format(t=slug.replace("-", " ").capitalize()), encoding="utf-8"); mundos.gravar(d, "02")
    print(f"✅ 04-Projetos/{d.name}/ · leia a skill corte-engenharia e troque maquinas.js inteiro pelas peças do tema")


def voz(slug):
    s1.voz(slug); d = p.achar_projeto(slug); subprocess.run([sys.executable, str(d / "montar.py"), "audio"], check=True)


def prancha(slug, *ts):
    d = p.achar_projeto(slug); q = d / "previa/quadros"; shutil.rmtree(q, ignore_errors=True); node(d, "quadros", *ts, "--w=540", f"--saida={q}")
    s1.folha(sorted(q.glob("*.jpg")), d / ("previa/_QUADROS.jpg" if ts else "previa/_PRANCHA.jpg"), 4, 540); shutil.rmtree(q)


def rascunho(slug):
    d = p.achar_projeto(slug); v = d / "previa/rascunho.mp4"; node(d, "video", v, "--w=360", "--fps=15"); mosaico(v, d / "previa/_RASCUNHO.jpg", 2, 10)


def final(slug):
    d = p.achar_projeto(slug); design_check.exigir(d, final=True); m = d / "previa/_mudo.mp4"; node(d, "video", m)
    velho = [f for f in PRONTOS.glob("*.mp4") if re.fullmatch(r"\d+-" + re.escape(slug) + r"\.mp4", f.name)]; n = 1 + max([int(x.group(1)) for f in PRONTOS.rglob("*.mp4") if (x := re.match(r"(\d+)-", f.name))] or [0])   # número visto só no fim: outra sessão pode ter usado
    v = velho[0] if velho else PRONTOS / f"{n:02d}-{slug}.mp4"; subprocess.run([sys.executable, str(d / "montar.py"), "final", str(m), str(v)], check=True); m.unlink(); (d / "previa/rascunho.mp4").unlink(missing_ok=True)
    mosaico(v, d / "previa/_FINAL.jpg", 24 / dur(v)); print("pronto:", v.relative_to(RAIZ), f"{dur(v):.1f} s")


if __name__ == "__main__":
    a = sys.argv[1:]; f = {"novo": novo, "voz": voz, "prancha": prancha, "rascunho": rascunho, "final": final}.get(a[0] if a else "")
    f(*a[1:]) if f and len(a) > 1 else sys.exit(__doc__)
