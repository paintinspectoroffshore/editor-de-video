"""Photocopy-collage stop-motion toolkit: the paper layer under Paper Doc.

Any image (image gen, Lee's photos, app screenshots) goes through the same
treatment: halftone + photocopy contrast, torn paper edge or scissor cut-out,
masking tape, marker that draws itself on, torn label strips. A tiny scene
engine lays pieces out on crumpled paper at 12 fps with stepped motion.
"""
import math, os, random
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps, ImageChops

W, H, FPS = 1080, 1920, 12
HERE = os.path.dirname(os.path.abspath(__file__))
INK = (20, 20, 20)
PAPER = (250, 250, 248)
FONTS = os.path.join(HERE, "..", "fonts")
FONT_B = os.path.join(FONTS, "BricolageGrotesque-Bold.ttf")
# Optional handwriting font for marker_text(); falls back to Bricolage if you have not added one.
FONT_M = os.environ.get("PD_MARKER_FONT", FONT_B)


def font(size, marker=False):
    return ImageFont.truetype(FONT_M if marker else FONT_B, size)


def rng(*seed):
    return random.Random(repr(seed))


# ---------------- image treatments ----------------
def photocopy(im, cell=6, mix=0.12, contrast=1.15, angle=15):
    """Halftone dots over a punchy grey photocopy. Returns RGB."""
    g = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=2)
    g = Image.eval(g, lambda v: max(0, min(255, int((v - 128) * contrast + 128))))
    w, h = g.size
    big = g.rotate(angle, Image.BICUBIC, expand=True, fillcolor=255)
    a = np.asarray(big, dtype=np.float32) / 255.0
    gh, gw = a.shape[0] // cell, a.shape[1] // cell
    cells = a[: gh * cell, : gw * cell].reshape(gh, cell, gw, cell).mean(axis=(1, 3))
    S = 3
    dots = Image.new("L", (big.width * S, big.height * S), 255)
    d = ImageDraw.Draw(dots)
    rmax = cell * S * 0.72
    for j in range(gh):
        for i in range(gw):
            r = rmax * math.sqrt(max(0.0, 1 - cells[j, i]))
            if r > 0.6:
                cx, cy = (i + 0.5) * cell * S, (j + 0.5) * cell * S
                d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=0)
    dots = dots.resize(big.size, Image.LANCZOS).rotate(-angle, Image.BICUBIC, fillcolor=255)
    x0, y0 = (dots.width - w) // 2, (dots.height - h) // 2
    dots = dots.crop((x0, y0, x0 + w, y0 + h))
    toner = Image.eval(g, lambda v: 255 if v > 200 else v)  # blown-out whites like a copier
    out = Image.blend(dots, ImageChops.multiply(dots, toner), mix)
    # copier grain
    n = (np.random.default_rng(w * h).normal(0, 7, (h, w))).astype(np.int16)
    out = Image.fromarray(np.clip(np.asarray(out, np.int16) + n, 0, 255).astype(np.uint8))
    return Image.merge("RGB", [Image.eval(out, lambda v: int(20 + v * (248 - 20) / 255))] * 3)


def _shadow(alpha, blur=10, strength=0.33):
    sh = Image.new("RGBA", alpha.size, (0, 0, 0, 255))
    sh.putalpha(alpha.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * strength)))
    return sh


def torn(im, seed=0, rim=9, rough=10):
    """Torn photocopy: ragged edges and a white paper rim. Returns (rgba, shadow)."""
    w, h = im.size
    pad = rim + rough + 4
    r = rng("torn", seed)

    def edge(n):
        vals, v = [], 0.0
        for _ in range(n):
            v = max(-rough, min(rough, v + r.uniform(-3.2, 3.2)))
            vals.append(v)
        return vals

    def poly(inset):
        pts = []
        top, right, bot, left = edge(w // 6 + 1), edge(h // 6 + 1), edge(w // 6 + 1), edge(h // 6 + 1)
        for i, v in enumerate(top): pts.append((pad + i * 6, pad + inset + v))
        for i, v in enumerate(right): pts.append((pad + w - inset + v, pad + i * 6))
        for i, v in enumerate(reversed(bot)): pts.append((pad + w - i * 6, pad + h - inset + v))
        for i, v in enumerate(reversed(left)): pts.append((pad + inset + v, pad + h - i * 6))
        return pts

    size = (w + pad * 2, h + pad * 2)
    outer = Image.new("L", size, 0); ImageDraw.Draw(outer).polygon(poly(-rim), fill=255)
    inner = Image.new("L", size, 0); ImageDraw.Draw(inner).polygon(poly(rim * 0.4), fill=255)
    inner = ImageChops.multiply(inner, outer)
    out = Image.new("RGBA", size, PAPER + (255,)); out.putalpha(outer)
    photo = Image.new("RGBA", size, (0, 0, 0, 0)); photo.paste(im.convert("RGBA"), (pad, pad))
    photo.putalpha(inner)
    out.alpha_composite(photo)
    return out, _shadow(outer)


def scissor(rgba, border=8):
    """Cut-out with a thin white scissor edge (hands, objects). Returns (rgba, shadow)."""
    a = rgba.getchannel("A").point(lambda v: 255 if v > 100 else 0)
    pad = border * 3
    size = (rgba.width + pad * 2, rgba.height + pad * 2)
    big = Image.new("L", size, 0); big.paste(a, (pad, pad))
    edge = big.filter(ImageFilter.MaxFilter(border * 2 + 1)).filter(ImageFilter.GaussianBlur(1))
    edge = edge.point(lambda v: 255 if v > 120 else 0)
    out = Image.new("RGBA", size, PAPER + (255,)); out.putalpha(edge)
    inner = Image.new("RGBA", size, (0, 0, 0, 0)); inner.paste(rgba, (pad, pad))
    inner.putalpha(big)
    out.alpha_composite(inner)
    return out, _shadow(edge)


def photocopy_cut(rgba, cell=6):
    """Halftone an RGBA cut-out but keep its alpha."""
    a = rgba.getchannel("A")
    flat = Image.new("RGB", rgba.size, (255, 255, 255)); flat.paste(rgba, mask=a)
    pc = photocopy(flat, cell).convert("RGBA"); pc.putalpha(a)
    return pc


def tape(w=200, h=58, seed=0):
    r = rng("tape", seed)
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    pts = [(0, 0)]
    for y in range(0, h, 6): pts.append((r.uniform(0, 7), y))
    pts.append((0, h))
    pts = [(r.uniform(0, 7), 0)] + [(w - r.uniform(0, 7), y) for y in range(0, h + 1, 6)] + \
          [(r.uniform(0, 7), y) for y in range(h, -1, -6)]
    ImageDraw.Draw(im).polygon(pts, fill=(222, 222, 216, 205))
    noise = Image.effect_noise((w, h), 18).convert("L")
    tex = Image.new("RGBA", (w, h), (205, 205, 198, 0)); tex.putalpha(noise.point(lambda v: int(v * 0.12)))
    im.alpha_composite(tex)
    im.putalpha(ImageChops.multiply(im.getchannel("A"), Image.new("L", (w, h), 255)))
    return im, _shadow(im.getchannel("A"), 4, 0.12)


def strip(text, size=64, dark=True, seed=0):
    """A word torn out of paper, label-maker style."""
    f = font(size)
    tw = f.getbbox(text)[2]
    im = Image.new("RGB", (int(tw + size * 0.9), int(size * 1.6)), INK if dark else PAPER)
    ImageDraw.Draw(im).text((im.width / 2, im.height / 2 + 2), text, font=f, fill=PAPER if dark else INK, anchor="mm")
    return torn(im, seed=("s", text, seed), rim=4 if dark else 2, rough=4)


def pill(text, size=66):
    f = font(size)
    tw = f.getbbox(text)[2]
    w, h = int(tw + size * 1.1), int(size * 1.75)
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), h // 2, fill=INK)
    ImageDraw.Draw(im).text((w / 2, h / 2 + 2), text, font=f, fill=PAPER, anchor="mm")
    return im, _shadow(im.getchannel("A"), 10, 0.25)


@lru_cache(maxsize=4)
def paper_bg(path):
    im = Image.open(path).convert("RGB")
    r = max(W / im.width, H / im.height)
    im = im.resize((math.ceil(im.width * r), math.ceil(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    im = ImageOps.autocontrast(ImageOps.grayscale(im.crop((x, y, x + W, y + H))), cutoff=1)
    im = Image.eval(im, lambda v: int(214 + v * 40 / 255))
    return Image.merge("RGB", [im] * 3).convert("RGBA")


# ---------------- marker that draws itself ----------------
def wobble(pts, seed, amt=3):
    r = rng("wob", seed)
    return [(x + r.uniform(-amt, amt), y + r.uniform(-amt, amt)) for x, y in pts]


def m_circle(cx, cy, rx, ry, turns=1.12, seed=0):
    r = rng("c", seed); start = r.uniform(0, 6.28)
    n = 70
    return wobble([(cx + rx * math.cos(start + t * 6.28 * turns / n) * (1 + 0.04 * t / n),
                    cy + ry * math.sin(start + t * 6.28 * turns / n)) for t in range(n + 1)], seed, 2)


def m_arrow(x0, y0, x1, y1, bend=0.25, seed=0):
    mx, my = (x0 + x1) / 2 - (y1 - y0) * bend, (y0 + y1) / 2 + (x1 - x0) * bend
    pts = [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1)
           for t in [i / 30 for i in range(31)]]
    ang = math.atan2(y1 - pts[-3][1], x1 - pts[-3][0])
    head = [(x1 - 46 * math.cos(ang - 0.5), y1 - 46 * math.sin(ang - 0.5)), (x1, y1),
            (x1 - 46 * math.cos(ang + 0.5), y1 - 46 * math.sin(ang + 0.5))]
    return [wobble(pts, seed, 1.5), head]


def m_heart(cx, cy, s, seed=0):
    pts = [(cx + s * 16 * math.sin(t) ** 3 / 16, cy - s * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16)
           for t in [i / 40 * 6.28 for i in range(41)]]
    return wobble(pts, seed, 1.5)


def m_wave(x0, y0, w, h, n=14, seed=0):
    r = rng("w", seed); pts = []
    for i in range(n):
        x = x0 + i * w / n; a = h * (0.25 + 0.75 * abs(math.sin(i * 0.9 + r.uniform(0, 1))))
        pts += [(x, y0 - a / 2), (x + w / n / 2, y0 + a / 2)]
    return pts


def draw_marker(canvas, strokes, progress, width=10, color=INK):
    """strokes: list of point lists. progress 0..1 across all strokes in order."""
    if progress <= 0: return
    if strokes and isinstance(strokes[0], tuple): strokes = [strokes]
    total = sum(len(s) for s in strokes); left = progress * total
    d = ImageDraw.Draw(canvas)
    for s in strokes:
        k = int(min(len(s), left)); left -= len(s)
        if k >= 2:
            d.line(s[:k], fill=color, width=width, joint="curve")
            for p in (s[0], s[k - 1]):
                d.ellipse((p[0] - width / 2, p[1] - width / 2, p[0] + width / 2, p[1] + width / 2), fill=color)
        if left <= 0: break


def marker_text(canvas, text, x, y, size, progress, rot=-4):
    """Handwritten words revealed letter by letter."""
    n = int(len(text) * min(1, progress))
    if n <= 0: return
    f = font(size, marker=True)
    im = Image.new("RGBA", (int(f.getbbox(text)[2] + 40), int(size * 1.6)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((20, size * 0.2), text[:n], font=f, fill=INK)
    im = im.rotate(rot, Image.BICUBIC, expand=True)
    _paste(canvas, im, int(x - im.width / 2), int(y - im.height / 2))


# ---------------- placing pieces ----------------
def _paste(canvas, im, x, y):
    l, t = max(0, -x), max(0, -y)
    r, b = min(im.width, canvas.width - x), min(im.height, canvas.height - y)
    if r > l and b > t:
        canvas.alpha_composite(im, (x + l, y + t), (l, t, r, b))


def put(canvas, piece, cx, cy, rot=0.0, scale=1.0, lift=1.0):
    """Paste (rgba, shadow) centred at cx, cy. lift>1 = bigger shadow offset (just landing)."""
    im, sh = piece
    if scale != 1.0:
        sz = (max(1, int(im.width * scale)), max(1, int(im.height * scale)))
        im, sh = im.resize(sz, Image.BILINEAR), sh.resize(sz, Image.BILINEAR)
    if rot:
        im = im.rotate(rot, Image.BICUBIC, expand=True); sh = sh.rotate(rot, Image.BICUBIC, expand=True)
    x, y = int(cx - im.width / 2), int(cy - im.height / 2)
    _paste(canvas, sh, x + int(8 * lift), y + int(12 * lift))
    _paste(canvas, im, x, y)


def jit(seed, amt=4, rot=0.8):
    r = rng("j", seed)
    return r.uniform(-amt, amt), r.uniform(-amt, amt), r.uniform(-rot, rot)


SLAP = [(1.22, 3.0), (1.06, 1.6), (0.985, 1.0), (1.0, 1.0)]   # (scale, shadow lift) per frame
def slap(t):
    if t < 0: return None
    return SLAP[min(t, len(SLAP) - 1)]


def slide(t, n=4):
    """0..1 in stepped hops with overshoot."""
    seq = [0.0, 0.32, 0.72, 1.06, 1.0]
    return seq[min(max(t, 0), len(seq) - 1)] if n == 4 else min(1, max(0, t / n))


def mix_audio(events, total_frames, path, sr=44100):
    """Paper slaps and tape rips as short noise bursts."""
    import wave
    n = int(total_frames / FPS * sr) + sr
    buf = np.zeros(n, dtype=np.float32)
    g = np.random.default_rng(7)
    for f, kind in events:
        L = int(sr * (0.09 if kind == "tape" else 0.05))
        noise = g.standard_normal(L).astype(np.float32)
        env = np.exp(-np.linspace(0, 6 if kind == "tape" else 10, L)).astype(np.float32)
        k = 3 if kind == "tape" else 9
        click = np.convolve(noise * env, np.ones(k) / k, mode="same") * (0.5 if kind == "tape" else 1.0)
        s = int(f / FPS * sr)
        buf[s:s + L] += click[: max(0, min(L, n - s))]
    buf = np.clip(buf / (np.abs(buf).max() + 1e-6) * 0.45, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((buf * 32767).astype(np.int16).tobytes())
