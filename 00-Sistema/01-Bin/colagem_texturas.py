"""Texturas do estilo Colagem (ref. 102 papel-vintage-colagem-codigo). Gera uma vez, todo vídeo reaproveita.
  python -I colagem_texturas.py [fotos_de_paisagem/*.jpg ...]
Saída: 00-Sistema/03-Assets/10-Texturas/colagem/  (o produzir.py copia para public/texturas/colagem)
  papel_0..3.jpg  1300x2300 creme + fibra + aquarela verde-água + manchas
  sol.png         disco ocre com grão e borda irregular
  colina_0..7.png faixas de papel rasgado (cor chapada ou foto de paisagem) com sombra
  folha_0..5.png  folhas de outono soltas (confete do estilo)"""
import glob, math, os, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

AQUI = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(AQUI, "..", "03-Assets", "10-Texturas", "colagem")
os.makedirs(D, exist_ok=True)
W, H = 1300, 2300


def ruido(w, h, esc, seed):
    r = np.random.default_rng(seed)
    a = r.random((max(2, h // esc), max(2, w // esc)))
    return np.asarray(Image.fromarray((a * 255).astype("uint8")).resize((w, h), Image.BICUBIC)).astype(float) / 255


def fbm(w, h, seed, oit=((180, .5), (60, .25), (18, .15), (5, .1))):
    return sum(ruido(w, h, e, seed + i) * p for i, (e, p) in enumerate(oit))


def papel(i):
    rng = np.random.default_rng(100 + i)
    base = np.array([229, 221, 206], float)
    img = np.ones((H, W, 3)) * base
    g = fbm(W, H, 10 + i * 7)
    img += (g[..., None] - .5) * 22
    img += (rng.random((H, W, 1)) - .5) * 10  # grão fino
    # aquarela verde-água: manchas com borda mais escura (pigmento acumulado)
    cor = np.array([158, 196, 184], float)
    m = np.zeros((H, W))
    for k in range(rng.integers(5, 8)):
        cx, cy = rng.uniform(-.1, 1.1) * W, rng.uniform(-.05, .45) * H
        rx, ry = rng.uniform(.18, .38) * W, rng.uniform(.06, .14) * H
        yy, xx = np.mgrid[0:H, 0:W]
        m = np.maximum(m, 1 - ((xx - cx) ** 2 / rx ** 2 + (yy - cy) ** 2 / ry ** 2))
    m = np.clip(m + (fbm(W, H, 50 + i, ((120, .6), (30, .3), (8, .1))) - .5) * 1.1, 0, 1)
    m = np.where(m > .35, np.clip((m - .35) * 2.2, 0, 1), 0)
    borda = np.clip(1 - np.abs(m - .12) * 9, 0, 1) * (m > 0)
    alfa = (m * .55 + borda * .25)[..., None]
    img = img * (1 - alfa) + cor * alfa
    # manchas de envelhecimento (foxing) e bordas
    for k in range(rng.integers(8, 16)):
        cx, cy, r = rng.uniform(0, W), rng.uniform(.3, 1) * H, rng.uniform(4, 26)
        yy, xx = np.ogrid[0:H, 0:W]
        d = np.clip(1 - np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r, 0, 1)
        img -= d[..., None] * np.array([30, 45, 60]) * .5
    yy, xx = np.mgrid[0:H, 0:W]
    vig = ((xx / W - .5) ** 2 + (yy / H - .5) ** 2)
    img -= vig[..., None] * 55
    Image.fromarray(img.clip(0, 255).astype("uint8")).save(os.path.join(D, f"papel_{i}.jpg"), quality=90)


def rasgo(w, h, seed, amp=14, topo=True, onda=0):
    """máscara de papel rasgado: borda de cima irregular (fibra branca na borda)"""
    r = random.Random(seed)
    pts, y = [], h * .18
    for x in range(0, w + 8, 8):
        y += r.uniform(-amp, amp) * .5
        y = min(max(y, h * .05), h * .45)
        yo = y + math.sin(x / w * math.pi * 2 * (onda or 1) + seed) * (h * .08 if onda else 0)
        pts.append((x, yo + r.uniform(-3, 3)))
    pts += [(w, h), (0, h)]
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).polygon(pts, fill=255)
    return m


def colina(i, fotos):
    w, h = 1500, 760
    r = np.random.default_rng(300 + i)
    m = rasgo(w, h, 300 + i, amp=r.uniform(8, 22), onda=r.uniform(.6, 1.6))
    if fotos and i % 2 == 0:
        f = Image.open(fotos[(i // 2) % len(fotos)]).convert("RGB")
        f = ImageOps.fit(f, (w, h), centering=(r.uniform(.2, .8), .95))
        a = np.asarray(f).astype(float)
        a = a * .78 + np.array([229, 214, 186]) * .22  # desbota para o papel
        tex = Image.fromarray(a.clip(0, 255).astype("uint8"))
    else:
        cores = [(126, 139, 94), (196, 160, 150), (171, 146, 96), (104, 118, 80), (205, 180, 140), (150, 160, 120), (186, 128, 110), (92, 102, 74)]
        c = np.array(cores[i % len(cores)], float)
        g = fbm(w, h, 400 + i, ((90, .5), (25, .3), (6, .2)))
        a = np.ones((h, w, 3)) * c + (g[..., None] - .5) * 46
        # vincos de papel (listras diagonais claras)
        yy, xx = np.mgrid[0:h, 0:w]
        a += (np.sin((xx * .6 + yy) / r.uniform(40, 90)) > .995)[..., None] * 8
        tex = Image.fromarray(a.clip(0, 255).astype("uint8"))
    o = tex.convert("RGBA")
    # fibra branca na borda rasgada
    bf = m.filter(ImageFilter.MaxFilter(9))
    branca = Image.new("RGBA", (w, h), (244, 238, 226, 255)); branca.putalpha(bf)
    o.putalpha(m)
    s = Image.new("RGBA", (w, h + 30), (0, 0, 0, 0))
    sh = Image.new("RGBA", (w, h), (40, 30, 20, 0)); sh.putalpha(bf.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * .45)))
    s.alpha_composite(sh, (0, 14)); s.alpha_composite(branca, (0, 0)); s.alpha_composite(o, (0, 0))
    s.save(os.path.join(D, f"colina_{i}.png"))


def sol():
    n = 760; r = np.random.default_rng(7)
    yy, xx = np.mgrid[0:n, 0:n]; c = n / 2
    ang = np.arctan2(yy - c, xx - c)
    raio = n * .47 + np.sin(ang * 7) * 2 + (r.random((n, n)) - .5) * 1.2
    d = np.sqrt((xx - c) ** 2 + (yy - c) ** 2)
    alfa = np.clip((raio - d) * 1.5, 0, 1)
    g = fbm(n, n, 77, ((60, .5), (14, .3), (4, .2)))
    cor = np.array([201, 163, 80], float) + (g[..., None] - .5) * 40
    cor -= (d / n)[..., None] * 18
    a = np.dstack([cor.clip(0, 255), alfa * 255]).astype("uint8")
    Image.fromarray(a, "RGBA").save(os.path.join(D, "sol.png"))


def folhas():
    cores = [(181, 96, 52), (204, 150, 64), (120, 132, 70), (160, 70, 44), (214, 178, 96), (96, 110, 62)]
    for i, c in enumerate(cores):
        s = 240; im = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        pts = [(s / 2 + math.sin(t) * s * .26 * (1 - abs(math.cos(t)) * .1) * (1 + .12 * math.sin(t * 5 + i)), s / 2 - math.cos(t) * s * .44) for t in np.linspace(0, 2 * math.pi, 60)]
        d.polygon(pts, fill=c + (255,))
        d.line([(s / 2, s * .08), (s / 2, s * .95)], fill=tuple(int(v * .7) for v in c) + (255,), width=4)
        for k in range(5):
            y = s * (.25 + k * .13); d.line([(s / 2, y), (s / 2 + s * .18, y - s * .08)], fill=tuple(int(v * .75) for v in c) + (255,), width=2); d.line([(s / 2, y), (s / 2 - s * .18, y - s * .08)], fill=tuple(int(v * .75) for v in c) + (255,), width=2)
        a = np.asarray(im).astype(float); g = fbm(s, s, 900 + i, ((20, .6), (5, .4)))
        a[..., :3] += (g[..., None] - .5) * 40
        Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA").save(os.path.join(D, f"folha_{i}.png"))


if __name__ == "__main__":
    fotos = sys.argv[1:]
    for i in range(4): papel(i)
    sol(); folhas()
    for i in range(8): colina(i, fotos)
    fs = sorted(glob.glob(os.path.join(D, "*.*")))
    T = Image.new("RGB", (6 * 220, ((len(fs) + 5) // 6) * 220), (90, 90, 90))
    for k, f in enumerate(fs):
        a = Image.open(f).convert("RGBA"); a.thumbnail((210, 210)); T.paste(a, (k % 6 * 220, k // 6 * 220), a)
    T.save(os.path.join(D, "..", "_colagem_folha.jpg")); print(len(fs), "texturas em", os.path.abspath(D))
