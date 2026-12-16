"""Paper Doc · PAPER MAP · "Give me your laptop" (Collison installation, Airbnb NY,
Paul Graham 'Do Things that Don't Scale' 2013) + spaza analogy + 24 of 29 help asks.
A paper street map; the camera flies stop to stop along a red dotted route."""
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))
from paperdoc.world import *
from paperdoc.doc import cut, photo, tape_label, card, newsprint
from paperdoc.collage import torn, rng, m_circle, m_arrow
HERE = os.path.dirname(os.path.abspath(__file__))

VO = os.path.join(HERE, "voice.mp3")
v = Voice(os.path.join(HERE, "words.json"))
MW, MH = 3800, 10600
S = [(1000 + (220 if i % 4 == 2 else 0), 1000 + i * 900) if i % 2 == 0 else (2700 - (200 if i % 4 == 3 else 0), 1000 + i * 900) for i in range(11)]
L = lambda txt, after=0: v.times(txt, after)
T = [0.0, 3.2, 7.8, 12.55, 15.55, 21.95, 26.15, 29.85, 32.05, 36.65, 42.5]


def map_world():
    im = grid_world(MW, MH); d = ImageDraw.Draw(im)
    road, edge = (250, 249, 245), (205, 202, 195)
    xs, ys = [450, 1850, 3300], list(range(500, MH, 1400))
    for x in xs:
        d.rectangle((x - 46, 0, x + 46, MH), fill=edge); d.rectangle((x - 40, 0, x + 40, MH), fill=road)
    for y in ys:
        d.rectangle((0, y - 46, MW, y + 46), fill=edge); d.rectangle((0, y - 40, MW, y + 40), fill=road)
    d.line((0, 9800, MW, 2000), fill=edge, width=96); d.line((0, 9800, MW, 2000), fill=road, width=84)
    f = font(F_SANS, 30)
    for i, (nm, x, y) in enumerate([("MAIN RD", 1300, 1875), ("CHURCH ST", 3335, 3150), ("STATION RD", 600, 4675),
                                    ("MARKET ST", 2500, 6075), ("RANK", 1885, 8300), ("HIGH ST", 2400, 9275)]):
        d.text((x, y), nm, font=f, fill=(170, 167, 160))
    # little block hatching
    r = rng("blocks")
    for _ in range(300):
        x, y = r.randint(0, MW), r.randint(0, MH)
        d.rectangle((x, y, x + r.randint(40, 120), y + r.randint(30, 90)), outline=(214, 211, 204), width=2)
    return im


world = World(map_world())


def say(text, x, y, red=False, size=104, after=0):
    world.words(text, L(text, after), x, y, size, RED if red else INK)


def src(text, x, y, t):
    im = Image.new("RGBA", (980, 46), (0, 0, 0, 0)); ImageDraw.Draw(im).text((0, 0), text, font=font(F_SERIF, 30), fill=(120, 118, 112))
    world.piece((im, Image.new("RGBA", im.size, (0, 0, 0, 0))), x + 20, y, t, sound=None)


def pin(x, y, t, n):
    p = Image.new("RGBA", (84, 84), (0, 0, 0, 0)); d = ImageDraw.Draw(p)
    d.ellipse((4, 4, 80, 80), fill=RED); d.text((42, 42), str(n), font=font(F_SANS, 38), fill=(250, 250, 248), anchor="mm")
    world.piece((p, Image.new("RGBA", p.size, (0, 0, 0, 0))), x, y, t, enter="drop", sound=None)


# red dotted route between stops, drawn just before each move
for i in range(len(S) - 1):
    (x0, y0), (x1, y1) = S[i], S[i + 1]
    mx, my = (x0 + x1) / 2 + (y1 - y0) * 0.18, (y0 + y1) / 2 - (x1 - x0) * 0.18
    pts = [((1 - q) ** 2 * x0 + 2 * (1 - q) * q * mx + q * q * x1, (1 - q) ** 2 * y0 + 2 * (1 - q) * q * my + q * q * y1) for q in [k / 40 for k in range(41)]]
    dashes = [pts[k:k + 2] for k in range(0, 40, 2)]
    world.pen(dashes, t=T[i + 1] - 0.35, dur=0.3, width=9)

for i, (x, y) in enumerate(S):
    world.look(T[i], x, y, 1.0)

# 0 · two brothers, payments online
x, y = S[0]
world.piece(cut("laptop", w=640), x, y - 260, 0.05)
world.piece(tape_label("PAYMENTS, ONLINE", 56), x - 160, y - 560, 1.8, rot=-3)
src("Source: Paul Graham, “Do Things that Don't Scale”, 2013", x - 60, y - 760, 0.1)
say("Two brothers built a way", x, y + 200, size=92)
say("to take payments online.", x, y + 310, red=True, size=92)

# 1 · "I'll try it later"
x, y = S[1]
world.piece(card([("SOMEONE SAID", "head"), ("“Sounds cool.", "quote"), ("I'll try it later.”", "quote")], w=760, seed=3, hi=["later.”"]), x, y - 240, 3.3, rot=2)
say("They didn't wait.", x, y + 260, red=True, size=130)

# 2 · give me your laptop
x, y = S[2]
world.piece(cut("laptop", w=700), x, y - 220, 7.9, enter="drop")
world.piece(cut("hand-point-cut", w=420), x + 300, y - 30, 9.3, rot=-12)
world.piece(tape_label("SET IT UP ON THE SPOT", 50, red=True), x - 120, y + 120, 10.6, rot=-2)
say("“Right then.", x, y + 300, size=100)
say("Give me your laptop.”", x, y + 410, red=True, size=110)

# 3 · Collison installation
x, y = S[3]
world.piece(card([("INVESTORS CALLED IT", "head"), ("The Collison", "big"), ("installation.", "big")], w=820, seed=4, hi=["installation."]), x, y - 120, 12.65, rot=-1.5)
world.piece(cut("penhand", w=380), x + 330, y + 160, 13.6, rot=-8)

# 4 · Airbnb door to door
x, y = S[4]
world.piece(photo("skyline", w=900, seed=7), x, y - 360, 15.6, rot=-1.5, depth=0.92)
world.piece(cut("door", h=560), x - 210, y - 140, 17.9, enter="drop")
world.piece(cut("door", h=500), x + 220, y - 120, 18.5, enter="drop", rot=2)
world.piece(tape_label("NEW YORK", 54), x + 230, y - 560, 19.0, rot=3)
world.piece(tape_label("BETTER LISTINGS", 50, red=True), x, y + 190, 20.6, rot=-2)
say("The founders went door to door.", x, y + 330, size=92)

# 5 · do things that don't scale
x, y = S[5]
world.piece(card([("PAUL GRAHAM, TO FOUNDERS", "head"), ("Do things that", "big"), ("don't scale.", "big")], w=860, seed=5, hi=["don't scale."]), x, y - 120, 22.0, rot=1.5)
world.pen(m_circle(x + 110, y + 10, 260, 80, seed=9), t=25.0, dur=0.5, width=7)

# 6 · spaza owner
x, y = S[6]
world.piece(photo("shop-spaza", w=620, seed=2), x - 140, y - 300, 26.2, rot=-2)
world.piece(cut("counter", w=520), x + 200, y - 40, 26.6, enter="drop")
say("The spaza owner knows", x, y + 300, size=92)
say("every customer by name.", x, y + 410, red=True, size=96)


# 7 · nobody finds that shop on Google
x, y = S[7]
def search(c, t, cam, x=x, y=y):
    cx, cy, z = cam
    sx = lambda X: (X - cx) * z + W / 2; sy = lambda Y: (Y - cy) * z + H / 2
    d = ImageDraw.Draw(c); fb = font(F_SERIF_R, int(54 * z))
    x0, y0, x1, y1 = sx(x - 400), sy(y - 360), sx(x + 400), sy(y - 220)
    d.rounded_rectangle((x0, y0, x1, y1), int(70 * z), fill=(250, 250, 248), outline=(190, 188, 182), width=max(2, int(3 * z)))
    typed = "spaza near me"[: max(0, int((t - 30.0) * 14))]
    d.text((x0 + 60 * z, y0 + 34 * z), typed, font=fb, fill=INK)
    if t > 31.4:
        d.text((x0 + 60 * z, y1 + 50 * z), "No results.", font=fb, fill=RED)
world.fn(search, 29.9)
say("Nobody finds that shop", x, y + 120, size=100)
say("on Google.", x, y + 235, red=True, size=130)

# 8 · first 10 users won't find you
x, y = S[8]
for k in range(10):
    world.piece(cut("suitman", h=240, red=(k < 1)), x - 450 + k * 100, y - 360 + (k % 2) * 50, 32.6 + k * 0.08, sound="slap" if k % 3 == 0 else None)
say("Your first ten users won't find you.", x, y - 60, size=80, after=32)
say("You go and find them.", x, y + 120, red=True, size=120)

# 9 · 24 of 29
x, y = S[9]
def slip(i):
    im = Image.new("RGB", (120, 84), (246, 244, 238)); d = ImageDraw.Draw(im)
    d.text((12, 6), "ASK", font=font(F_SANS, 22), fill=INK)
    for k in range(2): d.rectangle((12, 42 + k * 16, 104 - k * 30, 49 + k * 16), fill=(190, 188, 182))
    return torn(im, seed=("slip", i), rim=0, rough=3)
SL = [(x - 390 + (i % 6) * 156, y - 640 + (i // 6) * 120) for i in range(29)]
FIRST = sorted(set(range(29)) - {4, 11, 17, 22, 27})
for i, (px, py) in enumerate(SL):
    world.piece(slip(i), px, py, 36.7 + i * 0.05, rot=rng("r", i).uniform(-5, 5), sound="slap" if i % 4 == 0 else None)
def boxes(c, t, cam, SL=SL):
    cx, cy, z = cam
    k = min(len(FIRST), int((t - 39.6) * 20))
    for i in FIRST[:max(0, k)]:
        px, py = SL[i]; a, b = (px - cx) * z + W / 2, (py - cy) * z + H / 2
        ImageDraw.Draw(c).rectangle((a - 56 * z, b - 38 * z, a + 56 * z, b + 38 * z), outline=RED, width=max(3, int(7 * z)))
world.fn(boxes, 39.6)
src("Source: open help asks on Version One, 16 Nov 2026", x - 80, y - 760, 36.7)
world.piece(tape_label("24 OF 29", 110, red=True), x, y + 20, 38.2, rot=-2)
say("help asks were for first users.", x, y + 200, size=84)

# 10 · close
x, y = S[10]
world.piece(cut("hand-phone-cut", h=520), x, y - 330, 42.6, enter="drop")
say("Be someone's first user.", x, y + 60, size=104)
say("Or ask for yours.", x, y + 180, red=True, size=130)
world.piece(tape_label("versionone.co.za", 64, red=True), x, y + 400, 46.6, rot=-1)

if __name__ == "__main__":
    print(render(world, VO, sys.argv[1], music=sys.argv[2] if len(sys.argv) > 2 else None, music_start=float(sys.argv[3]) if len(sys.argv) > 3 else 0))
