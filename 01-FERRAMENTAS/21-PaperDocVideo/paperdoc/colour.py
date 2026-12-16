"""Colour Paper Doc: one paper colour per idea, yellow number tape, stamps.

Two looks share every beat you write:
  STYLE = "colour"  (default) coloured grid papers, full-colour cut-outs, yellow number tape.
  STYLE = "classic" cream and charcoal grid only, black-and-white halftone cut-outs, red tape.
Pick with Story(__file__, style="classic") or PD_STYLE=classic on the command line.

Importing this module switches the doc engine to colour papers:
  kinds: paper (cream grid), dark (charcoal grid), red, blue, yellow, orange, green, purple.
On every coloured or dark paper the spoken line turns cream with a yellow second half;
on cream paper it stays black with a red second half.
"""
import os
import numpy as np
from PIL import Image, ImageDraw

from . import doc
from .doc import W, INK, RED, F_SANS, font, fit, torn, find
from .collage import _shadow, photocopy_cut

YEL = (246, 205, 40)
PEN = (40, 70, 210)
CREAM = (250, 246, 236)
COL = {"red": (217, 58, 58), "blue": (47, 111, 219), "yellow": (243, 194, 60), "orange": (228, 87, 46),
       "green": (46, 139, 87), "purple": (142, 91, 214)}
LIGHT_TEXT = {"red", "blue", "orange", "green", "purple", "dark"}
STYLE = os.environ.get("PD_STYLE", "colour")
CLASSIC_DARK = {"dark", "purple"}   # in classic, these become charcoal paper; every other colour becomes cream


def set_style(style):
    global STYLE
    if style: STYLE = style


def classic(): return STYLE == "classic"


def is_dark(kind):
    k = str.__str__(kind)
    return (k in CLASSIC_DARK) if classic() else (k in LIGHT_TEXT)


class K(str):
    """Beat kind. Compares equal to "dark" when the paper needs light text."""
    def __eq__(s, o): return (o == "dark" and is_dark(s)) or str.__eq__(s, o)
    __hash__ = str.__hash__


_orig_bg = doc.bg
def bg(kind):
    k = str.__str__(kind)
    if classic(): return _orig_bg("dark" if k in CLASSIC_DARK else "paper")
    if k in COL:
        if k not in doc._BG:
            c = COL[k]; doc._BG[k] = doc._grid(c, tuple(max(0, v - 16) for v in c))
        return doc._BG[k].copy().convert("RGBA")
    return _orig_bg(k)


def draw_line(c, el, lt, dark):
    """Spoken line, word by word: first half cream/black, second half yellow/red."""
    if "fs" not in el:
        sz = el["size"]
        while max(doc._line_img(el["a"], sz, INK).width, doc._line_img(el["b"] or "", sz, INK).width) > W - 110: sz -= 4
        el["fs"] = sz
    words_a = el["a"].split(); words_b = (el["b"] or "").split()
    shown = max(0, lt // el["step"] + 1)
    a_txt = " ".join(words_a[:shown]); b_txt = " ".join(words_b[: max(0, shown - len(words_a))])
    y = el["y"]
    hi = ((240, 84, 84) if classic() else YEL) if dark else RED
    for txt, colr, full in ((a_txt, CREAM if dark else INK, el["a"]), (b_txt, hi, el["b"] or "")):
        if not full: continue
        if txt:
            im = doc._line_img(txt, el["fs"], colr); fullw = doc._line_img(full, el["fs"], colr).width
            x0 = el["x"] if el["x"] is not None else (W - fullw) // 2
            doc._paste(c, im, int(x0), int(y))
        y += int(el["fs"] * 1.02)


doc.bg = bg
doc.draw_line = draw_line


# ---------------- pieces ----------------
def tape(text, size=50, col=INK, fg=(250, 250, 248), seed=0):
    """Torn tape label. Black by default; pass col=RED, CREAM or YEL."""
    if classic() and col not in (INK, RED, CREAM): col, fg = INK, (250, 250, 248)   # classic: black or red tape only
    f = font(F_SANS, size); tw = f.getbbox(text)[2]
    im = Image.new("RGB", (int(tw + size * 0.8), int(size * 1.55)), col)
    ImageDraw.Draw(im).text((im.width / 2, im.height / 2 + 1), text, font=f, fill=fg, anchor="mm")
    return torn(im, seed=("t", text, seed), rim=0, rough=3)


def ytape(text, size=54):
    """Yellow tape: numbers and the one fact to remember."""
    if classic(): return tape(text, size, RED, (250, 250, 248))
    return tape(text, size, YEL, INK)


def wtape(text, size=40):
    """Cream tape: names and labels on coloured paper."""
    return tape(text, size, CREAM, INK)


def lcut(name, w=None, h=None):
    """Full-colour cut-out (no halftone) with a soft shadow. The colour look."""
    im = fit(Image.open(find(name)).convert("RGBA"), w, h)
    if classic(): im = photocopy_cut(im, 6)   # black-and-white halftone, the photocopy look
    return im, _shadow(im.getchannel("A"), 12, 0.38)


def stamp(text, size=90, col=RED):
    """Rubber stamp with a broken ink edge, for verdicts: SENT BACK, NOT A PURCHASE."""
    if classic() and col != RED: col = (240, 84, 84)
    f = font(F_SANS, size); tw = f.getbbox(text)[2]
    im = Image.new("RGBA", (int(tw) + 56, int(size * 1.7)), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle((4, 4, im.width - 5, im.height - 5), outline=col + (235,), width=8)
    d.text((im.width / 2, im.height / 2), text, font=f, fill=col + (235,), anchor="mm")
    n = np.random.default_rng(5).random((im.height, im.width)) > 0.13
    a = np.asarray(im.getchannel("A")) * n; im.putalpha(Image.fromarray(a.astype(np.uint8)))
    return im, Image.new("RGBA", im.size, (0, 0, 0, 0))
