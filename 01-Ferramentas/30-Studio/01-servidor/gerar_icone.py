"""Gera xgo-studio.ico/.png: X grosso neon (degradê azul->roxo) em fundo escuro."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops

S = 1024
OUT = Path(__file__).resolve().parent.parent / "02-app" / "img"


def degrade():
    g = Image.new("RGB", (S, S))
    px = g.load()
    c1, c2, c3 = (0, 200, 255), (30, 144, 255), (139, 44, 255)
    c4 = (177, 77, 255)
    for y in range(S):
        for x in range(S):
            t = (x + y) / (2 * S - 2)
            # mistura simples: azul ciano -> azul -> roxo -> roxo claro
            stops = [(0, c1), (.35, c2), (.7, c3), (1, c4)]
            for i in range(3):
                if stops[i][0] <= t <= stops[i + 1][0]:
                    u = (t - stops[i][0]) / (stops[i + 1][0] - stops[i][0])
                    a, b = stops[i][1], stops[i + 1][1]
                    break
            px[x, y] = tuple(int(a[k] + (b[k] - a[k]) * u) for k in range(3))
    return g


def main():
    fundo = Image.new("RGB", (S, S), (6, 6, 14))
    m = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(m)
    p, w = 250, 150
    d.line([(p, p), (S - p, S - p)], fill=255, width=w)
    d.line([(S - p, p), (p, S - p)], fill=255, width=w)
    r = w // 2
    for pt in [(p, p), (S - p, S - p), (S - p, p), (p, S - p)]:
        d.ellipse([pt[0] - r, pt[1] - r, pt[0] + r, pt[1] + r], fill=255)
    cor = degrade()
    img = fundo.copy()
    for raio, forca in [(90, .55), (45, .7), (20, .9)]:  # glow em camadas
        glow = m.filter(ImageFilter.GaussianBlur(raio)).point(lambda v: int(v * forca))
        img = Image.composite(cor, img, glow)
    img = Image.composite(cor, img, m)
    # borda neon clara: miolo um pouco mais escuro, aro brilhante
    miolo = m.filter(ImageFilter.MinFilter(41))
    aro = ImageChops.subtract(m, miolo).filter(ImageFilter.GaussianBlur(4))
    claro = Image.blend(cor, Image.new("RGB", (S, S), (255, 255, 255)), .45)
    img = Image.composite(claro, img, aro)
    escuro = Image.blend(cor, Image.new("RGB", (S, S), (6, 6, 14)), .55)
    img = Image.composite(escuro, img, miolo.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * .6)))
    OUT.mkdir(parents=True, exist_ok=True)
    img.resize((256, 256), Image.LANCZOS).save(OUT / "xgo-studio.png")
    img.save(OUT / "xgo-studio.ico", sizes=[(s, s) for s in (16, 24, 32, 48, 64, 128, 256)])
    print("ok", OUT)


if __name__ == "__main__":
    main()
