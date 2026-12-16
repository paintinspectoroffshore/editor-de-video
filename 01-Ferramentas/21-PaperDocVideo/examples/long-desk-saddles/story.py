"""Paper Doc · LONG DESK · "We don't sell saddles" (Slack memo 2013) + taxi analogy.
One tall sheet, camera glides down it, red thread joins the scenes."""
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))
from paperdoc.world import *
from paperdoc.doc import cut, photo, tape_label, card, newsprint
from paperdoc.collage import torn, rng, m_circle, m_arrow
HERE = os.path.dirname(os.path.abspath(__file__))

VO = os.path.join(HERE, "voice.mp3")
v = Voice(os.path.join(HERE, "words.json"))
WW, SEC = 1400, 2000
ys = [900 + i * SEC for i in range(10)]
world = World(grid_world(WW, ys[-1] + 1100))
CX = WW / 2
L = lambda txt, after=0: v.times(txt, after)


def say(text, y, red=False, size=112, after=0):
    world.words(text, L(text, after), CX, y, size, RED if red else INK)


def src(text, y, t):
    world.fn(lambda c, tt, cam: None, t)  # placeholder (source drawn as piece below)
    im = Image.new("RGBA", (900, 50), (0, 0, 0, 0)); ImageDraw.Draw(im).text((0, 0), text, font=font(F_SERIF, 30), fill=(120, 118, 112))
    world.piece((im, Image.new("RGBA", im.size, (0, 0, 0, 0))), CX - 70, y, t, enter="slap", sound=None)


# thread: a red pen line that runs down the desk between scenes
for i in range(9):
    y0, y1 = ys[i] + 520, ys[i + 1] - 560
    xs = [CX + 260 * math.sin((k / 20) * math.pi * 1.0 + i) for k in range(21)]
    pts = [(xs[k], y0 + (y1 - y0) * k / 20) for k in range(21)]
    world.pen(pts, t=[4.5, 10.3, 13.8, 18.0, 20.7, 26.9, 32.6, 37.3, 42.3][i], dur=0.6, width=6)

# 0 · 2013, a chat app
t0 = 0.0
world.look(0, CX, ys[0], 1.0)
world.piece(newsprint(1100, 300, seed=1), CX, ys[0] - 120, 0.0, sound=None, depth=0.92)
world.piece(cut("laptop", w=700), CX, ys[0] - 160, 0.1)
world.piece(tape_label("2013", 96, red=True), CX - 330, ys[0] - 560, 0.32, rot=-4)
src("Source: Stewart Butterfield's memo to the Slack team, 2013", ys[0] - 760, 0.2)
say("a small team was about to launch", ys[0] + 300, size=92)
say("a chat app.", ys[0] + 400, red=True, size=120)

# 1 · the memo
world.look(4.6, CX, ys[1], 1.0)
world.piece(card([("MEMO · TO THE TEAM", "head"), ("We don't sell saddles here.", "big"), ("Stewart Butterfield, 2013", "small")], w=860, seed=1, hi=["saddles here."]), CX, ys[1] - 180, 4.7, rot=-2)
world.piece(cut("penhand", w=420), CX + 360, ys[1] + 120, 5.4, rot=-10)
say("Their founder wrote the team a memo.", ys[1] + 330, size=84)

# 2 · nobody wants a saddle
world.look(10.4, CX, ys[2], 1.05)
world.piece(cut("saddle", w=640), CX, ys[2] - 200, 10.5)
world.pen([[(CX - 290, ys[2] - 470), (CX + 290, ys[2] + 70)], [(CX + 290, ys[2] - 470), (CX - 290, ys[2] + 70)]], t=13.2, dur=0.5, width=12)
say("Nobody wakes up", ys[2] + 250)
say("wanting a saddle.", ys[2] + 370, red=True)

# 3 · they want to ride
world.look(13.85, CX, ys[3], 1.0)
world.piece(cut("horse", w=900), CX, ys[3] - 230, 14.4, enter="drop")
world.piece(tape_label("TO RIDE", 60), CX - 330, ys[3] + 220, 14.48, rot=-3)
world.piece(tape_label("FASTER", 60), CX + 20, ys[3] + 300, 16.16, rot=2)
world.piece(tape_label("FREE", 60, red=True), CX + 330, ys[3] + 220, 17.36, rot=-2)

# 4 · saddle is just how you get there
world.look(18.1, CX, ys[4], 1.0)
world.piece(cut("saddle", w=300), CX - 320, ys[4] - 220, 18.2)
world.piece(cut("horse", w=420), CX + 280, ys[4] - 240, 18.3)
world.pen(m_arrow(CX - 150, ys[4] - 260, CX + 60, ys[4] - 280, bend=-0.3, seed=2), t=19.4, dur=0.5, width=8)
say("The saddle is just", ys[4] + 200)
say("how you get there.", ys[4] + 320, red=True)

# 5 · Slack didn't sell messages
world.look(20.8, CX, ys[5], 1.0)
world.piece(cut("envelopes", w=520), CX - 220, ys[5] - 280, 21.2, rot=-4)
world.pen([[(CX - 470, ys[5] - 480), (CX + 30, ys[5] - 80)], [(CX + 30, ys[5] - 480), (CX - 470, ys[5] - 80)]], t=22.4, dur=0.45, width=11)
world.piece(tape_label("LESS EMAIL", 54), CX + 300, ys[5] - 380, 23.84, rot=3)
world.piece(tape_label("A TEAM IN SYNC", 54, red=True), CX + 260, ys[5] - 220, 25.2, rot=-2)
say("Slack didn't sell", ys[5] + 180)
say("messages.", ys[5] + 300, red=True)

# 6 · taxi
world.look(26.95, CX, ys[6], 1.0)
world.piece(photo("skyline", w=980, seed=3), CX, ys[6] - 280, 27.1, rot=1.5, depth=0.9)
world.piece(cut("taxi", w=820), CX, ys[6] - 120, 28.48, enter="drop")
say("Nobody buys a taxi seat.", ys[6] + 250, size=100)
say("They buy getting home before dark.", ys[6] + 370, red=True, size=88)

# 7 · landing page: saddle or ride?
world.look(32.6, CX, ys[7], 1.05)
world.piece(cut("laptop", w=820), CX, ys[7] - 200, 32.8)
def page(c, t, cam):
    cx, cy, z = cam
    sx = lambda x: (x - cx) * z + W / 2; sy = lambda y: (y - cy) * z + H / 2
    d = ImageDraw.Draw(c); f = font(F_SANS, int(30 * z)); fb = font(F_SERIF_R, int(46 * z))
    x0, y0 = sx(CX - 290), sy(ys[7] - 420)
    d.text((x0, y0), "YOUR LANDING PAGE", font=f, fill=(210, 208, 202))
    if t > 35.68: d.rounded_rectangle((x0, y0 + 60 * z, x0 + 250 * z, y0 + 130 * z), int(30 * z), fill=(240, 238, 232)); d.text((x0 + 28 * z, y0 + 70 * z), "saddle", font=fb, fill=INK)
    if t > 36.4: d.rounded_rectangle((x0 + 290 * z, y0 + 60 * z, x0 + 540 * z, y0 + 130 * z), int(30 * z), fill=RED); d.text((x0 + 340 * z, y0 + 70 * z), "ride", font=fb, fill=(250, 250, 248))
world.fn(page, 33.76)
world.pen(m_circle(CX + 125, ys[7] - 298, 170, 70, seed=4), t=36.6, dur=0.5, width=7)
say("Are you selling the saddle,", ys[7] + 230, size=96)
say("or the ride?", ys[7] + 345, red=True, size=130)

# 8 · write one line
world.look(37.35, CX, ys[8], 1.0)
world.piece(card([("ONE LINE", "head"), ("What changes for your user:", "body"), ("________________________", "body")], w=820, seed=8), CX, ys[8] - 250, 37.44, rot=-1.5)
world.piece(cut("penhand", w=380), CX + 300, ys[8] - 120, 38.1, rot=-8)
say("Not what you built.", ys[8] + 250, red=True, size=120)
world.pen([(CX - 330, ys[8] + 330), (CX + 330, ys[8] + 320)], t=41.2, dur=0.4, width=8)

# 9 · close
world.look(42.4, CX, ys[9], 1.0)
world.piece(tape_label("SHARE IT ON VERSION ONE", 50), CX, ys[9] - 330, 42.9, rot=-2)
say("Ask early adopters", ys[9] - 160, size=104)
say("if it lands.", ys[9] - 50, red=True, size=130)
world.piece(tape_label("versionone.co.za", 64, red=True), CX, ys[9] + 220, 46.88, rot=-1)

if __name__ == "__main__":
    out = sys.argv[1]
    print(render(world, VO, out, music=sys.argv[2] if len(sys.argv) > 2 else None, music_start=float(sys.argv[3]) if len(sys.argv) > 3 else 0))
