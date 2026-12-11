"""Entrega B (vivo), de ponta a ponta, no Windows (equivale ao vivo.sh do Mac).
Uso (de dentro da pasta do projeto):  python scripts/vivo.py [all|02,03]
beats → música (-14 LUFS, loop circular) → MP4 por slide → folhas por batida → testes → preview."""
import os, subprocess, sys, pathlib
for s in (sys.stdout, sys.stderr):
    s.reconfigure(encoding="utf-8", errors="replace")

SL = sys.argv[1] if len(sys.argv) > 1 else 'all'
PY = [sys.executable, '-X', 'utf8']
env = {**os.environ, 'PYTHONUTF8': '1'}


def rodar(cmd):
    print('▶', ' '.join(cmd[-3:]), flush=True)
    r = subprocess.run(cmd, env=env)
    if r.returncode:
        sys.exit(f'✗ falhou: {" ".join(cmd)}')


rodar(['node', 'scripts/render.mjs', 'cues'])              # audio/beats.json com duração e acertos de cada slide
rodar(PY + ['scripts/musica.py'])                          # audio/slide-NN.wav em -14 LUFS, loop circular
rodar(['node', 'scripts/render.mjs', 'video', SL])         # resultados/slide-NN.mp4 + resultados/quadros/slide-NN/
folhas = pathlib.Path('resultados/folhas'); folhas.mkdir(parents=True, exist_ok=True)
for d in sorted(pathlib.Path('resultados/quadros').glob('slide-*')):
    rodar(PY + ['scripts/folha-batidas.py', str(d), str(folhas / f'{d.name}-batidas.jpg')])
rodar(PY + ['scripts/testes-vivo.py'])                     # quadro 0 = PNG, loop, som
rodar(PY + ['scripts/preview.py'])
print('vivo pronto: resultados/slide-NN.mp4 · resultados/folhas/ · resultados/testes/ · preview.html')
