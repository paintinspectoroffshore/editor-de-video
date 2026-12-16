# mede cor mediana por zona (ref × nosso), em grade 108×192
import sys, statistics as st
from PIL import Image
Z = {'ceu_topo': (0, 0, 108, 40), 'ceu_horiz': (0, 52, 108, 62), 'chao_esq': (0, 125, 25, 170), 'chao_dir': (85, 125, 108, 170), 'pad': (20, 95, 90, 110), 'telhado': (40, 82, 70, 92)}
for n in sys.argv[1:]:
    im = Image.open(n).convert('RGB').resize((108, 192))
    print(n.split('/')[-1][:14].ljust(14), ' '.join(f"{k}={tuple(int(st.median(c)) for c in zip(*[im.getpixel((x, y)) for x in range(b[0], b[2]) for y in range(b[1], b[3])]))}" for k, b in Z.items()))
