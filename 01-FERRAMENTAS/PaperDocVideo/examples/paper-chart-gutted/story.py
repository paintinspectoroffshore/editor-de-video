"""Paper Doc · PAPER CHART · "Who would be gutted?" (Superhuman PMF survey, First Round
Review) + kota-shop analogy. Chart paper; bars rise in stepped hops; camera punches in."""
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))
from paperdoc.world import *
from paperdoc.doc import cut, photo, tape_label, card, newsprint
from paperdoc.collage import torn, rng, m_circle, m_arrow
HERE = os.path.dirname(os.path.abspath(__file__))

VO = os.path.join(HERE, "voice.mp3")
v = Voice(os.path.join(HERE, "words.json"))
world = World(grid_world(3400, 6200))
L = lambda txt, after=0: v.times(txt, after)

P = dict(intro=(900, 800), mail=(2350, 900), survey=(2300, 2150), chart=(1000, 2750),
         kota=(2250, 4000), market=(900, 4450), close=(2300, 5450))


def say(text, x, y, red=False, size=104, after=0):
    world.words(text, L(text, after), x, y, size, RED if red else INK)


def src(text, x, y, t):
    im = Image.new("RGBA", (1000, 46), (0, 0, 0, 0)); ImageDraw.Draw(im).text((0, 0), text, font=font(F_SERIF, 30), fill=(120, 118, 112))
    world.piece((im, Image.new("RGBA", im.size, (0, 0, 0, 0))), x + 20, y, t, sound=None)


# camera
world.look(0, *P["intro"], 1.0)
world.look(3.4, *P["mail"], 1.0)
world.look(8.1, *P["survey"], 1.0)
world.look(16.1, P["chart"][0], P["chart"][1] - 80, 0.8)
world.look(21.3, 820, 2900, 1.15)
world.look(24.5, P["chart"][0], P["chart"][1] - 80, 0.8)
world.look(30.6, *P["kota"], 1.0)
world.look(35.9, *P["market"], 1.0)
world.look(39.7, *P["close"], 1.0)

# 0 · the question
x, y = P["intro"]
world.piece(cut("laptop", w=600), x, y - 300, 0.1)
say("How do you know people", x, y + 120, size=92)
say("actually need what you built?", x, y + 230, red=True, size=92)
world.pen(m_circle(x, y - 330, 360, 250, seed=2), t=2.4, dur=0.5, width=7)

# 1 · an email startup asked one question
x, y = P["mail"]
world.piece(cut("envelopes", w=560), x, y - 300, 3.5, rot=-3)
world.piece(tape_label("AN EMAIL STARTUP", 54), x - 150, y - 620, 3.9, rot=-3)
src("Source: First Round Review, “How Superhuman Built an Engine to Find Product/Market Fit”", x - 30, y - 800, 3.6)
say("Superhuman asked its users", x, y + 80, size=96)
say("one question.", x, y + 195, red=True, size=130)

# 2 · the survey card + three boxes
x, y = P["survey"]
world.piece(card([("ONE QUESTION", "head"), ("How would you feel if you", "body"), ("could no longer use this?", "body")], w=880, seed=6), x, y - 420, 8.2, rot=-1)
opts = [("Very disappointed", 11.4), ("Somewhat disappointed", 13.1), ("Not disappointed", 14.8)]
def boxes(c, t, cam, x=x, y=y):
    cx, cy, z = cam
    d = ImageDraw.Draw(c); fb = font(F_SERIF_R, int(54 * z))
    for k, (lab, tk) in enumerate(opts):
        if t < tk: continue
        bx, by = (x - 380 - cx) * z + W / 2, (y - 80 + k * 150 - cy) * z + H / 2
        d.rectangle((bx, by, bx + 70 * z, by + 70 * z), outline=INK, width=max(2, int(5 * z)))
        d.text((bx + 110 * z, by + 2 * z), lab, font=fb, fill=INK)
world.fn(boxes, 11.4)
world.pen([(x - 372, y - 50), (x - 340, y - 10), (x - 290, y - 110)], t=12.2, dur=0.35, width=12)

# 3-5 · the chart
cx0, base = P["chart"][0], P["chart"][1] + 400
PX = 14  # px per percent
B1, B2 = cx0 - 220, cx0 + 260
def chart(c, t, cam):
    cx, cy, z = cam
    sx = lambda X: (X - cx) * z + W / 2; sy = lambda Y: (Y - cy) * z + H / 2
    d = ImageDraw.Draw(c); f = font(F_SANS, int(34 * z)); fb = font(F_SERIF, int(96 * z))
    d.line((sx(cx0 - 560), sy(base), sx(cx0 + 560), sy(base)), fill=INK, width=max(3, int(6 * z)))
    d.line((sx(cx0 - 560), sy(base), sx(cx0 - 560), sy(base - 100 * PX)), fill=INK, width=max(3, int(6 * z)))
    for p in (0, 20, 40, 60, 80, 100):
        d.text((sx(cx0 - 640), sy(base - p * PX) - 18 * z), f"{p}", font=f, fill=(120, 118, 112))
    if t > 17.6:  # 40% dashed line
        q = min(1, (t - 17.6) / 0.6); xe = cx0 - 560 + 1120 * q
        X = cx0 - 560
        while X < xe:
            d.line((sx(X), sy(base - 40 * PX), sx(min(X + 40, xe)), sy(base - 40 * PX)), fill=RED, width=max(3, int(7 * z))); X += 70
        if t > 18.5: d.text((sx(cx0 + 420), sy(base - 40 * PX) - 110 * z), "40%", font=fb, fill=RED)
    for bx, tgt, t0, col in ((B1, 22, 22.4, INK), (B2, 58, 29.3, RED)):
        if t < t0: continue
        q = math.floor(min(1, (t - t0) / 0.7) * 6) / 6
        hgt = tgt * PX * q
        d.rectangle((sx(bx - 130), sy(base - hgt), sx(bx + 130), sy(base)), fill=col)
        if q >= 1: d.text((sx(bx - 110), sy(base - hgt) - 120 * z), f"{tgt}%", font=fb, fill=col)
    if t > 22.4: d.text((sx(B1 - 110), sy(base) + 20 * z), "FIRST SCORE", font=f, fill=INK)
    if t > 29.3: d.text((sx(B2 - 110), sy(base) + 20 * z), "LATER", font=f, fill=RED)
world.fn(chart, 16.2)
world.piece(tape_label("YOU'RE ONTO SOMETHING", 44, red=True), cx0 - 260, base - 40 * PX - 80, 20.2, rot=-2)
say("They studied the people who loved it.", cx0, base + 200, size=84, after=24)
world.pen(m_arrow(B1 + 160, base - 22 * PX - 160, B2 - 160, base - 58 * PX - 40, bend=-0.3, seed=5), t=29.9, dur=0.5, width=9)

# 6 · kota shop
x, y = P["kota"]
world.piece(cut("kota", w=560), x, y - 300, 30.7, enter="drop")
world.piece(tape_label("THE KOTA SHOP ON YOUR CORNER", 46), x, y - 640, 31.2, rot=-2)
say("If it closed tomorrow,", x, y + 80, size=100)
say("who would be gutted?", x, y + 195, red=True, size=124)

# 7 · your market
x, y = P["market"]
world.piece(photo("ppl-street", w=560, seed=4), x, y - 360, 36.0, rot=2)
say("Those people are your market.", x, y + 60, size=92)
say("Not everyone else.", x, y + 175, red=True, size=124)

# 8 · close
x, y = P["close"]
world.piece(card([("ASK YOUR USERS", "head"), ("How would you feel if you", "body"), ("could no longer use this?", "body")], w=820, seed=9), x, y - 380, 39.8, rot=1.5)
say("Then share your score", x, y + 40, size=100, after=41)
world.piece(tape_label("ON VERSION ONE", 60), x, y + 220, 43.2, rot=-2)
world.piece(tape_label("versionone.co.za", 64, red=True), x, y + 360, 43.75, rot=-1)

if __name__ == "__main__":
    print(render(world, VO, sys.argv[1], music=sys.argv[2] if len(sys.argv) > 2 else None, music_start=float(sys.argv[3]) if len(sys.argv) > 3 else 0))
