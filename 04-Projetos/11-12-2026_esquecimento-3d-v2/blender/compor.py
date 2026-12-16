# junta céu (em cima) + chão (embaixo) na linha do horizonte, como a referência (camadas 2,5D)
import sys
from PIL import Image, ImageDraw, ImageFilter
ceu, chao, saida, W, H = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
hz = int(H * 0.5)
c = Image.open(ceu).convert('RGB').resize((W, H)); g = Image.open(chao).convert('RGB')
g = g.resize((W, int(g.height * W / g.width)))
out = c.copy()
y0 = hz - int(H * 0.02)
mask = Image.new('L', g.size, 255); d = ImageDraw.Draw(mask)
fade = int(H * 0.06)
for y in range(fade): d.line([(0, y), (W, y)], fill=int(255 * y / fade))
out.paste(g.crop((0, 0, W, H - y0)), (0, y0), mask.crop((0, 0, W, H - y0)))
# fio laranja fino do horizonte
fx = Image.new('RGB', (W, H), (0, 0, 0)); fd = ImageDraw.Draw(fx); fd.rectangle([0, y0 - 2, W, y0 + 3], fill=(255, 150, 80))
for k in range(int(H*0.12)):
    a = (1 - k / (H*0.12)) ** 2.2; fd.line([(0, y0 - k), (W, y0 - k)], fill=(int(150*a), int(60*a), int(55*a)))
fx = fx.filter(ImageFilter.GaussianBlur(4))
from PIL import ImageChops
out = ImageChops.add(out, fx.point(lambda v: int(v * 0.75)))
out.save(saida, quality=92)
