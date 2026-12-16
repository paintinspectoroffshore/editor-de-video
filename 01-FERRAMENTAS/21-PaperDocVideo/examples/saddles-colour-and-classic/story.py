"""Paper Doc · COLOUR and CLASSIC (hard cuts) · "We don't sell saddles" (Slack memo, 2013) + taxi analogy.

The same voice-over and word timings as ../long-desk-saddles, cut beat by beat instead of one camera move.
One file, two looks:
    python3 story.py saddles-colour.mp4                      # coloured papers, full-colour cut-outs
    PD_STYLE=classic python3 story.py saddles-classic.mp4    # cream + charcoal, black-and-white halftone
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))
from paperdoc.story import Story
from paperdoc.colour import tape, ytape, wtape, lcut, stamp, CREAM
from paperdoc.collage import m_arrow, m_circle
from paperdoc.doc import W, RED, INK

s = Story(__file__)          # finds voice.mp3 + words.json next to this file
MEMO = "Source: Stewart Butterfield's memo to the Slack team, 2013"


@s.beat("In 2013,", "red", source=MEMO)
def b1(b, x):
    b.add(tape("2013", 110, CREAM, INK), 300, 380, t=0, rot=-4, sound="tape")
    b.add(lcut("hands-devices/laptop-open-blank-screen", w=640), W / 2, 820, t=x.at("small"), rot=-3, enter="drop")
    b.line("A small team.", "A chat app.", y=1150, t=x.at("team"), size=130, step=2)


@s.beat("Their founder", "paper", source=MEMO)
def b2(b, x):
    b.add(tape("MEMO · TO THE TEAM", 50), 380, 340, t=0, rot=-3, sound="tape")
    b.add(lcut("penhand", w=460), 760, 700, t=x.at("memo."), rot=-10, enter="slide", frm=(300, 0))
    b.line("“We don't sell", "saddles here.”", y=960, t=x.at("We"), size=140, step=2)


@s.beat("Think about it.", "orange")
def b3(b, x):
    b.add(lcut("saddle", w=620), W / 2, 700, t=0, rot=-4, enter="drop")
    b.pen([[(260, 430), (820, 980)], [(820, 430), (260, 980)]], t=x.at("saddle."), dur=5, width=14, color=INK)
    b.line("Nobody wakes up", "wanting a saddle.", y=1150, t=x.at("Nobody"), size=120, step=2)


@s.beat("They want to ride,", "green")
def b4(b, x):
    b.add(lcut("horse", w=820), W / 2, 700, t=0, rot=2, enter="drop")
    b.add(wtape("TO RIDE", 64), 260, 1120, t=0, rot=-3, sound="tape")
    b.add(wtape("FASTER", 64), 560, 1220, t=x.at("faster,"), rot=2, sound="tape")
    b.add(ytape("FREE", 80), 850, 1120, t=x.at("free."), rot=-2, sound="tape")


@s.beat("The saddle is", "paper")
def b5(b, x):
    b.add(lcut("saddle", w=320), 280, 640, t=0, rot=-5, enter="drop")
    b.add(lcut("horse", w=440), 780, 640, t=x.at("just"), rot=3, enter="drop")
    b.pen(m_arrow(420, 560, 600, 540, bend=-0.3, seed=2), t=x.at("how"), dur=5, width=9)
    b.line("The saddle is just", "how you get there.", y=1000, t=x.at("just"), size=110, step=2)


@s.beat("So, Slack", "blue", source=MEMO)
def b6(b, x):
    b.add(lcut("envelopes", w=520), 330, 620, t=0, rot=-4, enter="drop")
    b.add(stamp("NOT MESSAGES", 66, RED), 330, 700, t=x.at("messages."), rot=-8, sound="slap")
    b.add(wtape("LESS EMAIL", 60), 760, 520, t=x.at("less"), rot=3, sound="tape")
    b.add(ytape("A TEAM IN SYNC", 64), 700, 700, t=x.at("team"), rot=-2, sound="tape")
    b.line("Slack didn't sell", "messages.", y=1000, t=x.at("didn't"), size=130, step=2)


@s.beat("Same here at home.", "yellow")
def b7(b, x):
    b.add(tape("SAME HERE AT HOME", 54), W / 2, 340, t=0, rot=-2, sound="tape")
    b.add(lcut("vehicles/minibus-taxi-white", w=820), W / 2, 760, t=x.at("taxi"), rot=-2, enter="drop")
    b.line("Nobody buys a taxi seat.", "They buy getting home before dark.", y=1080, t=x.at("Nobody"), size=90, step=2)


@s.beat("So look at", "dark")
def b8(b, x):
    b.add(wtape("YOUR LANDING PAGE", 54), 400, 340, t=0, rot=-3, sound="tape")
    b.add(lcut("hands-devices/laptop-open-blank-screen", w=760), W / 2, 760, t=0, rot=-2, enter="drop")
    b.add(wtape("SADDLE", 70), 360, 1120, t=x.at("saddle"), rot=-3, sound="tape")
    b.add(ytape("RIDE", 90), 740, 1120, t=x.at("ride?"), rot=3, sound="tape")
    b.pen(m_circle(740, 1120, 170, 80, seed=4), t=x.at("ride?") + 4, dur=6, width=8)


@s.beat("Write one line", "purple")
def b9(b, x):
    b.add(wtape("ONE LINE", 60), 300, 340, t=0, rot=-3, sound="tape")
    b.add(lcut("penhand", w=440), 760, 700, t=0, rot=-8, enter="slide", frm=(300, 0))
    b.line("What changes for your user.", "Not what you built.", y=1000, t=x.at("what"), size=100, step=2)


@s.beat("Then share it", "dark", sub=False)
def b10(b, x):
    b.add(wtape("SHARE IT ON VERSION ONE", 54), W / 2, 420, t=0, rot=-2, sound="tape")
    b.line("Ask early adopters", "if it lands.", y=700, t=x.at("ask"), size=130, step=2)
    b.add(tape("versionone.co.za", 70, RED), W / 2, 1150, t=x.at("Version1.co.za"), rot=-2, sound="tape")


s.end("@DistinctLee")

if __name__ == "__main__":
    s.main()
