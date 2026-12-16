"""Ponte com o sistema X-GO: deixa o carrossel no formato que o enviar.py (Hermes) e o Studio já leem.
Uso (de dentro da pasta do projeto, depois da entrega A ou B aprovada):  python scripts/entregar.py
  resultados/estatico/slide-NN.png -> slides/slide-NN.jpg   (carrossel estático)
  resultados/slide-NN.mp4          -> paginas/paginaNN.mp4  (carrossel vivo: o enviar.py publica os vídeos)
Confere a legenda.txt (regras do projeto: até 600 caracteres, até 5 hashtags, sem créditos/fontes).
Depois: python 00-Sistema/01-Bin/enviar.py carrossel <slug>  (da raiz do projeto de vídeos)."""
import pathlib, re, shutil, sys
from PIL import Image
for s in (sys.stdout, sys.stderr):
    s.reconfigure(encoding='utf-8', errors='replace')
P = pathlib.Path.cwd()
pngs = sorted((P / 'resultados' / 'estatico').glob('slide-*.png'))
mp4s = sorted((P / 'resultados').glob('slide-*.mp4'))
if not pngs and not mp4s:
    sys.exit('✗ nada em resultados/: rode node scripts/render.mjs stills (e python scripts/vivo.py para o vivo)')
if pngs:
    (P / 'slides').mkdir(exist_ok=True)
    for f in pngs:
        Image.open(f).convert('RGB').save(P / 'slides' / (f.stem + '.jpg'), quality=95)
    print(f'✓ {len(pngs)} slides → slides/')
if mp4s:
    (P / 'paginas').mkdir(exist_ok=True)
    for f in mp4s:
        shutil.copy2(f, P / 'paginas' / f'pagina{f.stem.split("-")[-1]}.mp4')
    print(f'✓ {len(mp4s)} vídeos → paginas/ (o enviar.py publica como carrossel de vídeos)')
leg = P / 'legenda.txt'
if not leg.exists():
    print('⚠ falta legenda.txt (o enviar.py recusa sem ela)')
else:
    t = leg.read_text(encoding='utf-8')
    tags = re.findall(r'#\w+', t)
    erros = [m for m, ok in [(f'{len(t)} caracteres (máx. 600)', len(t) <= 600), (f'{len(tags)} hashtags (máx. 5)', len(tags) <= 5),
                             ('tem crédito/fonte na legenda', not re.search(r'(?i)\b(fonte|cr[eé]dito|foto:)', t))] if not ok]
    print('✓ legenda ok' if not erros else '⚠ legenda: ' + '; '.join(erros))
n = len(mp4s or pngs)
print(('✓' if 2 <= n <= 10 else '✗') + f' {n} itens (Instagram aceita de 2 a 10)')
print(f'próximo: python 00-Sistema/01-Bin/enviar.py carrossel {P.name.split("_", 1)[-1]}')
