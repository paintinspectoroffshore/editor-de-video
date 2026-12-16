"""<Title>: colour Paper Doc.

1. Write script.json.  2. python3 scripts/fake_timing.py <this folder>  (or voice it, then prep_vo.py)
3. One @s.beat per line or idea. The phrase is the first spoken words of that beat.
4. ONLY="1,2" python3 story.py test.mp4   to check beats fast; then render the whole thing.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))  # repo root
from paperdoc.story import Story
from paperdoc.colour import tape, ytape, wtape, lcut, stamp, CREAM, YEL
from paperdoc.doc import W, RED, INK

s = Story(__file__)
SRC = "Source: <publisher, title, date>"


@s.beat("Hook: a real", "red", source=SRC)
def b1(b, x):
    b.add(tape("WHO · WHAT", 46, CREAM, INK), 400, 330, t=0, rot=-3, sound="tape")
    b.line("Short first half.", "Red/yellow second half.", y=470, t=0, size=140, step=2)
    b.add(lcut("laptop-open-blank-screen", w=640), W / 2, 1000, t=x.at("surprise"), rot=-3, enter="drop")
    b.add(ytape("THE NUMBER", 80), W / 2, 1420, t=x.at("number"), rot=-2, sound="tape")


@s.beat("Who or what", "paper", source=SRC)
def b2(b, x):
    b.add(tape("NAME", 110), W / 2, 420, t=0, rot=-3, sound="tape")
    b.add(lcut("magnifying-glass", h=520), W / 2, 820, t=x.at("facts"), rot=-8, enter="drop")


@s.beat("Before:", "orange")
def b3(b, x):
    b.line("How it", "used to be.", y=600, t=0, size=120, step=2)


@s.beat("What changed,", "green", source=SRC)
def b4(b, x):
    b.add(ytape("ONE NUMBER", 90), W / 2, 700, t=x.at("number."), rot=-2, sound="tape")


@s.beat("The part another", "dark")
def b5(b, x):
    b.add(wtape("THE PART TO STEAL", 50), 380, 330, t=0, rot=-3, sound="tape")
    b.add(lcut("padlock", h=460), 330, 760, t=0, rot=-5, enter="drop")
    # Any distinctUI asset library id works as a name; it downloads once into assets/library/
    b.add(lcut("vehicles/minibus-taxi-white", w=460), 760, 800, t=x.at("builder"), rot=3, enter="drop")


@s.beat("The lesson", "paper")
def b6(b, x):
    b.line("The lesson", "in one line.", y=600, t=0, size=130, step=2)
    b.add(stamp("THE VERDICT", 80), W / 2, 1000, t=x.at("line."), rot=-6, sound="slap")


@s.beat("Closing question", "dark", sub=False)
def b7(b, x):
    b.add(lcut("mountain-flag-peak", h=440), W / 2, 440, t=0, rot=-3, enter="drop")
    b.line("Closing", "question?", y=900, t=0, size=130, step=2)
    b.add(tape("TELL US BELOW", 70, RED), W / 2, 1420, t=x.at("Tell"), rot=-3, sound="tape")


s.end("@yourhandle")

if __name__ == "__main__":
    s.main()
