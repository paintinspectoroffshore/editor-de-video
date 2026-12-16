"""Paper Doc: documentary collage reels (9:16), rendered frame by frame with Pillow + ffmpeg.

Built on the photocopy-collage toolkit (collage.py).
Adds: grid paper (light and dark), animated grain, italic serif spoken lines with a red
second half, black/red tape labels, "Source:" lines, red-printed figures, red pen marks,
paper cards, slow push-in on full-photo backgrounds. 9:16, 12 fps on twos.
"""
import math, os, sys, shutil, subprocess
from .partes import Partes
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
from .collage import (photocopy, photocopy_cut, torn, _shadow, put, _paste, jit, slap, slide,
                     draw_marker, m_circle, m_arrow, mix_audio, rng, W, H, FPS)

# Cut-out folders, searched in order. Add your own with PD_ASSETS="/path/a:/path/b".
LIBRARY_DIR = os.path.join(HERE, "..", "assets", "library")   # downloads from the distinctUI asset library land here
ASSET_DIRS = [p for p in os.environ.get("PD_ASSETS", "").split(":") if p] + [os.path.join(HERE, "..", "assets", "cutouts"), LIBRARY_DIR]
SRC = ASSET_DIRS[-1]
F_SERIF = os.path.join(HERE, "../fonts/InstrumentSerif-Italic.ttf")
F_SERIF_R = os.path.join(HERE, "../fonts/InstrumentSerif-Regular.ttf")
F_SANS = os.path.join(HERE, "../fonts/BricolageGrotesque-Bold.ttf")
INK = (18, 18, 18)
PAPER = (240, 238, 232)
RED = (206, 38, 38)
DARK = (34, 35, 36)


def font(path, size):
    return ImageFont.truetype(path, size)


# ---------------- backgrounds ----------------
def _grid(base, line, step=54):
    im = Image.new("RGB", (W, H), base)
    d = ImageDraw.Draw(im)
    for x in range(0, W, step): d.line((x, 0, x, H), fill=line, width=1)
    for y in range(0, H, step): d.line((0, y, W, y), fill=line, width=1)
    n = np.random.default_rng(3).normal(0, 5, (H // 4, W // 4))
    n = Image.fromarray(np.clip(128 + n, 0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    blot = Image.effect_noise((W // 16, H // 16), 40).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(30))
    a = np.asarray(im, np.float32)
    a += (np.asarray(n, np.float32)[..., None] - 128) * 0.6 + (np.asarray(blot, np.float32)[..., None] - 128) * 0.10
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def newsprint(w, h, dark=False, seed=0):
    """A torn strip of fake newsprint (grey text lines), sits behind objects."""
    r = rng("news", seed)
    base = (60, 61, 62) if dark else (228, 226, 220)
    ink = (88, 89, 90) if dark else (196, 194, 188)
    im = Image.new("RGB", (w, h), base); d = ImageDraw.Draw(im)
    y = 14
    while y < h - 10:
        x = 12
        while x < w - 30:
            L = r.randint(18, 70); d.rectangle((x, y, min(w - 12, x + L), y + 5), fill=ink); x += L + r.randint(6, 12)
        y += 15
    return torn(im, seed=("np", seed), rim=0, rough=7)


_BG = {}
def bg(kind):
    if kind not in _BG:
        if kind == "paper": _BG[kind] = _grid(PAPER, (222, 219, 212))
        elif kind == "dark": _BG[kind] = _grid(DARK, (48, 49, 50))
    return _BG[kind].copy().convert("RGBA")


_GRAIN = []
def grain(c, t):
    if not _GRAIN:
        g = np.random.default_rng(11)
        for i in range(4):
            n = g.normal(0, 13, (H // 2, W // 2))
            im = Image.fromarray(np.clip(128 + n, 0, 255).astype(np.uint8)).resize((W, H), Image.NEAREST)
            _GRAIN.append(im)
    rgb = c.convert("RGB")
    a = np.asarray(rgb, np.int16) + (np.asarray(_GRAIN[(t // 2) % 4], np.int16)[..., None] - 128) // 2
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


# ---------------- pieces ----------------
def find(name):
    """Path of a cut-out by name across ASSET_DIRS (png, webp, jpg).

    A name with a slash, like "vehicles/minibus-taxi-white", is a distinctUI asset library id:
    if it is not on disk yet it is downloaded once into assets/library/ (see paperdoc/library.py).
    """
    for d in ASSET_DIRS:
        for ext in (".png", ".webp", ".jpg"):
            p = os.path.join(d, name + ext)
            if os.path.exists(p): return p
    if "/" in name:
        from .library import download
        return download(name)
    raise FileNotFoundError(f"cut-out '{name}' not found in {ASSET_DIRS}")


def load(name):
    return Image.open(find(name)).convert("RGBA")


def fit(im, w=None, h=None):
    r = (w / im.width) if w else (h / im.height)
    return im.resize((max(1, int(im.width * r)), max(1, int(im.height * r))), Image.LANCZOS)


def cut(name, w=None, h=None, red=False, cell=6):
    """Halftone cut-out with a soft drop shadow (no white rim: placed-in look)."""
    im = fit(load(name), w, h)
    pc = photocopy_cut(im, cell)
    if red:
        g = pc.convert("L"); a = pc.getchannel("A")
        arr = np.asarray(g, np.float32)[..., None] / 255.0
        col = (np.array(RED, np.float32) * (1 - arr) * 0.9 + np.array(PAPER, np.float32) * arr * 0.35 + np.array(RED, np.float32) * arr * 0.65)
        pc = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).convert("RGBA"); pc.putalpha(a)
    return pc, _shadow(pc.getchannel("A"), 12, 0.38)


def photo(name, w=None, h=None, seed=0, red_rim=False):
    im = fit(load(name).convert("RGB"), w, h)
    return torn(photocopy(im, 5), seed=("ph", name, seed), rim=8, rough=11)


def full_photo(name, dark=0.0):
    im = load(name).convert("RGB")
    r = max(W / im.width, H / im.height)
    im = im.resize((math.ceil(im.width * r), math.ceil(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    im = ImageOps.grayscale(im.crop((x, y, x + W, y + H)))
    im = Image.eval(im, lambda v: int(v * (1 - dark)))
    return Image.merge("RGB", [im] * 3)


def tape_label(text, size=46, red=False, seed=0):
    f = font(F_SANS, size)
    tw = f.getbbox(text)[2]
    im = Image.new("RGB", (int(tw + size * 0.8), int(size * 1.55)), RED if red else INK)
    ImageDraw.Draw(im).text((im.width / 2, im.height / 2 + 1), text, font=f, fill=(250, 250, 248), anchor="mm")
    return torn(im, seed=("tl", text, seed), rim=0, rough=3)


def card(lines, w=640, pad=46, seed=0, hi=None):
    """A paper document card. lines: list of (text, kind) kind in head/body/big/small/quote."""
    fs = {"head": (F_SANS, 34), "big": (F_SERIF_R, 76), "body": (F_SERIF_R, 46), "small": (F_SERIF, 30), "quote": (F_SERIF_R, 62)}
    rows, y = [], pad
    for text, kind in lines:
        p, s = fs[kind]; f = font(p, s)
        words, cur, out = text.split(), "", []
        for wd in words:
            t = (cur + " " + wd).strip()
            if f.getbbox(t)[2] > w - pad * 2 and cur: out.append(cur); cur = wd
            else: cur = t
        out.append(cur)
        for o in out: rows.append((o, f, y, kind)); y += int(s * 1.18)
        y += int(s * 0.35)
    im = Image.new("RGB", (w, y + pad - 10), (246, 244, 238)); d = ImageDraw.Draw(im)
    for o, f, yy, kind in rows:
        if hi and any(h in o for h in hi):
            for h in hi:
                if h in o:
                    x0 = pad + f.getbbox(o[: o.index(h)])[2] if o.index(h) else pad
                    x1 = pad + f.getbbox(o[: o.index(h) + len(h)])[2]
                    d.rectangle((x0 - 4, yy + f.size * 0.2, x1 + 4, yy + f.size * 1.05), fill=(240, 196, 196))
        d.text((pad, yy), o, font=f, fill=(110, 110, 110) if kind == "small" else INK)
    return torn(im, seed=("card", seed, lines[0][0]), rim=0, rough=5)


# ---------------- beat engine ----------------
class Beat:
    def __init__(self, secs, bg="paper", photo_bg=None, push=0.05, source=None, dark_photo=0.35):
        self.n = int(round(secs * FPS)); self.kind = bg; self.els = []
        self.photo_bg = full_photo(photo_bg, dark_photo) if photo_bg else None; self.push = push
        self.source = source

    def add(self, piece, x, y, t=0, rot=0, enter="slap", frm=(0, 0), sound="slap", scale=1.0, drift=(0, 0)):
        self.els.append(dict(k="p", p=piece, x=x, y=y, t=t, rot=rot, enter=enter, frm=frm, sound=sound, scale=scale, drift=drift)); return self

    def line(self, a, b=None, y=1450, t=4, size=118, step=3, x=None, align="c"):
        """Spoken line: words of a (black) then b (red) appear one per `step` frames."""
        self.els.append(dict(k="l", a=a, b=b, y=y, t=t, size=size, step=step, x=x, align=align)); return self

    def pen(self, strokes, t, dur=6, width=8, color=RED):
        self.els.append(dict(k="m", s=strokes, t=t, dur=dur, w=width, color=color)); return self

    def fn(self, f, t=0):
        self.els.append(dict(k="f", f=f, t=t)); return self


def _line_img(text, size, color):
    f = font(F_SERIF, size)
    bb = f.getbbox(text)
    im = Image.new("RGBA", (bb[2] + 20, int(size * 1.35)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((10, 0), text, font=f, fill=color)
    return im


def draw_line(c, el, lt, dark):
    if "fs" not in el:
        sz = el["size"]
        while max(_line_img(el["a"], sz, INK).width, _line_img(el["b"] or "", sz, INK).width) > W - 110: sz -= 4
        el["fs"] = sz
    el = dict(el, size=el["fs"])
    words_a = el["a"].split(); words_b = (el["b"] or "").split()
    shown = max(0, lt // el["step"] + 1)
    a_txt = " ".join(words_a[:shown]); b_txt = " ".join(words_b[: max(0, shown - len(words_a))])
    col = (244, 242, 236) if dark else INK
    y = el["y"]
    for txt, colr, full in ((a_txt, col, el["a"]), (b_txt, RED if not dark else (240, 84, 84), el["b"] or "")):
        if not full: continue
        if txt:
            im = _line_img(txt, el["size"], colr)
            fullw = _line_img(full, el["size"], colr).width
            x0 = el["x"] if el["x"] is not None else (W - fullw) // 2
            # soft paper-coloured halo for legibility over photos
            _paste(c, im, int(x0), int(y))
        y += int(el["size"] * 1.02)


def render(beats, out, end=None):
    fd = out + "_frames"; pt = Partes(fd, FPS)
    events, gi = [], 0
    for bi, b in enumerate(beats):
        for el in b.els:
            if el["k"] == "p" and el["sound"]: events.append((gi + el["t"], el["sound"]))
        events.append((gi, "slap"))
        base = bg(b.kind)
        for t in range(b.n):
            if not pt.faz(gi): gi += 1; continue
            if b.photo_bg is not None:
                s = 1 + b.push * t / max(1, b.n)
                ph = b.photo_bg.resize((int(W * s), int(H * s)), Image.BILINEAR)
                x, y = (ph.width - W) // 2, (ph.height - H) // 2
                c = ph.crop((x, y, x + W, y + H)).convert("RGBA")
            else:
                c = base.copy()
            if b.source:
                f = font(F_SERIF, 30)
                ImageDraw.Draw(c).text((72, 168), b.source, font=f, fill=(150, 150, 150) if b.kind == "dark" or b.photo_bg else (120, 118, 112))
            for i, el in enumerate(b.els):
                lt = t - el["t"]
                if lt < 0: continue
                hold = (bi, i, t // 2)
                if el["k"] == "p":
                    if el["enter"] == "slide":
                        q = slide(lt); fx, fy = el["frm"]
                        x, y, s, lift = el["x"] + fx * (1 - q), el["y"] + fy * (1 - q), el["scale"], 1.3 if q < 1 else 1.0
                    elif el["enter"] == "drop":
                        seq = [-260, -120, -30, 12, 0]; dy = seq[min(lt, 4)]
                        x, y, s, lift = el["x"], el["y"] + dy, el["scale"], 1.5 if lt < 3 else 1.0
                    else:
                        s0, lift = slap(lt); x, y, s = el["x"], el["y"], el["scale"] * s0
                    dx, dy = el["drift"]; x += dx * t / b.n; y += dy * t / b.n
                    jx, jy, jr = jit(hold, 3, 0.6)
                    put(c, el["p"], x + jx, y + jy, el["rot"] + jr, s, lift)
                elif el["k"] == "l":
                    draw_line(c, el, lt, b.kind == "dark" or b.photo_bg is not None)
                elif el["k"] == "m":
                    draw_marker(c, el["s"], min(1, (lt + 1) / el["dur"]), el["w"], el["color"])
                elif el["k"] == "f":
                    el["f"](c, lt, hold)
            grain(c, gi).save(os.path.join(fd, f"{gi:05d}.jpg"), quality=90)
            gi += 1
    pt.fim()
    wav = os.path.join(fd, "fx.wav"); mix_audio(events, gi, wav)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fd, "%05d.jpg"),
                    "-i", wav, "-r", "30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "21", "-c:a", "aac", "-shortest", out], check=True)
    return fd, gi


def end_card(mark="@yourhandle", sub=None, url=None, secs=2.6):
    b = Beat(secs, "paper")
    b.add(tape_label(mark, 84), W / 2, 880, t=0)
    if sub: b.line(sub[0], sub[1], y=1000, t=3, size=72, step=2)
    if url: b.add(tape_label(url, 44, red=True, seed=2), W / 2, 1230, t=8, rot=-2)
    return b
