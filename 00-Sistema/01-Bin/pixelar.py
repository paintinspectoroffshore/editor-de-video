"""Figuras em pixel art (estilo ref. "botão de desfazer": contorno azul-marinho, cores chapadas, relevo 3D).
Fonte: Noto Emoji (Google, Apache 2.0, sem crédito obrigatório).
  python pixelar.py <proj> nome=1f916 nome2=1f680 ... [--px 40] [--folha]
Saída: <proj>/assets/fotos/<nome>.png (já em pixel, ampliado em blocos) + _PIXEL.jpg (folha).
"""
import os, sys, io, urllib.request
from PIL import Image, ImageFilter

URL = "https://fonts.gstatic.com/s/e/notoemoji/latest/{}/512.png"
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "07-Cache", "06-Noto")
TINTA = (29, 32, 51, 255)      # contorno azul-marinho da referência
RELEVO = (60, 64, 92, 255)     # lateral 3D (um tom acima do contorno)


def baixa(cod):
    os.makedirs(CACHE, exist_ok=True)
    f = os.path.join(CACHE, cod + ".png")
    if not os.path.exists(f):
        req = urllib.request.Request(URL.format(cod.replace("-", "_")), headers={"User-Agent": "Mozilla/5.0"})
        open(f, "wb").write(urllib.request.urlopen(req, timeout=30).read())
    return Image.open(f).convert("RGBA")


# paleta tirada da referência (robô pixel do slide "botão de desfazer"): creme, laranja, céu, cinza, tinta azul-marinho
PAL = ["#fbf3e2", "#f3dfbc", "#e2c294", "#c79a68", "#8a5a3b", "#5b3a2a",      # creme → marrom
       "#ffffff", "#dcdad6", "#aaa6a6", "#6e6a72",                            # brancos e cinzas
       "#f2c14e", "#e8973a", "#e0673a", "#c8452c", "#9c2f26",                 # amarelo → vermelho
       "#9fd3f7", "#4fa6ee", "#2e72d2", "#1f4a9a",                            # céu → azul
       "#8fd18a", "#3fa45b", "#2b7a43",                                       # verdes
       "#f4b7a2", "#d98a8a", "#b56aa8", "#7a4fa0"]                            # pele/rosa/roxo
PRGB = [tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) for h in PAL]


def _perto(c):
    r, g, b = c
    return min(PRGB, key=lambda p: 2 * (p[0] - r) ** 2 + 4 * (p[1] - g) ** 2 + 3 * (p[2] - b) ** 2)


def _mistura(c, d, k): return tuple(round(c[i] * (1 - k) + d[i] * k) for i in range(3))


def pixel(im, px=34, cores=0, esc=14, prof=1):
    """pixel art no estilo da referência: paleta fixa, contorno grosso, sombra embaixo/direita, brilho em cima/esquerda,
    linhas internas onde as cores mudam muito."""
    im = im.crop(im.getbbox())
    w, h = im.size; k = px / max(w, h)
    pq = im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    W, H = pq.size; A_ = pq.getchannel("A").load(); src = pq.convert("RGB").load()
    on = [[A_[x, y] > 120 for x in range(W)] for y in range(H)]
    cor = [[_perto(src[x, y]) if on[y][x] else None for x in range(W)] for y in range(H)]
    tinta = TINTA[:3]
    out = Image.new("RGBA", (W + 2 + prof, H + 2 + prof), (0, 0, 0, 0)); o = out.load()
    def ok(x, y): return 0 <= x < W and 0 <= y < H and on[y][x]
    # relevo e contorno
    for y in range(H):
        for x in range(W):
            if not on[y][x]: continue
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    X, Y = x + 1 + dx, y + 1 + dy
                    for d in range(1, prof + 1):
                        if o[X + d, Y + d][3] == 0: o[X + d, Y + d] = RELEVO
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    o[x + 1 + dx, y + 1 + dy] = TINTA
    def dist(a, b): return sum((a[i] - b[i]) ** 2 for i in range(3)) ** .5
    for y in range(H):
        for x in range(W):
            if not on[y][x]: continue
            c = cor[y][x]
            # linha interna: borda entre cores muito diferentes (desenha no lado mais escuro)
            lin = False
            for nx, ny in ((x + 1, y), (x, y + 1)):
                if ok(nx, ny):
                    n = cor[ny][nx]
                    if dist(c, n) > 150 and sum(c) < sum(n): lin = True
            if lin: c = _mistura(c, tinta, .85)
            elif not ok(x + 1, y) or not ok(x, y + 1): c = _mistura(c, tinta, .32)      # sombra
            elif not ok(x - 1, y) or not ok(x, y - 1): c = _mistura(c, (255, 255, 255), .38)  # brilho
            o[x + 1, y + 1] = c + (255,)
    return out.resize((out.width * esc, out.height * esc), Image.NEAREST)


if __name__ == "__main__":
    proj = sys.argv[1]; args = sys.argv[2:]
    px = int(args[args.index("--px") + 1]) if "--px" in args else 34
    dst = os.path.join(proj, "assets", "fotos"); os.makedirs(dst, exist_ok=True)
    feitos = []
    for a in args:
        if "=" not in a: continue
        nome, cod = a.split("=")
        p_ = px
        if ":" in cod: cod, p_ = cod.split(":"); p_ = int(p_)
        im = pixel(baixa(cod), p_)
        im.save(os.path.join(dst, nome + ".png"))
        sb = Image.new("L", (im.width + 120, im.height + 120), 0); sb.paste(im.getchannel("A"), (60, 60))  # sombra dura (pixel), formato do recortar.py
        sh = Image.new("RGBA", sb.size, (29, 32, 51, 0)); sh.putalpha(sb.point(lambda v: int(v * .28)))
        sh.resize((sh.width // 2, sh.height // 2), Image.NEAREST).save(os.path.join(dst, nome + "_s.png"))
        feitos.append((nome, im)); print(f"  {nome}: {im.size}")
    if feitos:
        cel = 260; f = Image.new("RGB", (cel * min(6, len(feitos)), cel * ((len(feitos) + 5) // 6)), (242, 239, 230))
        for i, (n, im) in enumerate(feitos):
            t = im.copy(); t.thumbnail((cel - 20, cel - 20), Image.NEAREST)
            f.paste(t, ((i % 6) * cel + 10, (i // 6) * cel + 10), t)
        f.save(os.path.join(proj, "_PIXEL.jpg"), quality=88); print("folha: _PIXEL.jpg")
