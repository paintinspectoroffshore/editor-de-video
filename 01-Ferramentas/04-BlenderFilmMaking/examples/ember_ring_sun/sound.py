"""EMBER AND THE RING SUN - score. Every hit is timed from film.py frame numbers with sy.fr(frame): retime both together.

    /Applications/Blender.app/Contents/Resources/*/python/bin/python3.* sound.py soundtrack.wav
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".claude", "skills", "blender-film-making", "scripts"))
import synth as sy  # noqa: E402

sy.init(10.0)
m, fr, put = sy.m, sy.fr, sy.put

# ---- afraid (f1-64): cold city. Open fifth in D, tremolo, a low hum, one lonely bell
sy.chord(["D2", "A2", "D3"], 0.0, 3.4, 0.20, trem=0.45, attack=0.6, release=0.9, bright=0.5)
put(sy.buzz(2.6, 55, 58, 0.05), 0.0, 1, 0.0, send=0.5)
put(sy.bell(m("A5"), 2.0, 0.13, soft=True), fr(6), 1, -0.3, send=0.7)
put(sy.bell(m("F5"), 2.0, 0.11, soft=True), fr(34), 1, 0.3, send=0.7)
# the flying car screams past behind (overhead at f21) and Ember flinches (f18)
put(sy.noise_swell(0.75, 300, 6000, 0.36, 0.38, 0.30), fr(13), 1, 0.3, send=0.3)
put(sy.buzz(0.7, 240, 130, 0.10), fr(14), 1, 0.2, send=0.3)
put(sy.chirp(900, 1500, 0.12, 0.20), fr(18), 1, 0.0, send=0.3)
# the sky light sputters (f50-74)
for f, v in ((50, 0.10), (55, 0.12), (61, 0.12), (68, 0.14), (74, 0.18)):
    put(sy.buzz(0.07, 90, 60, v), fr(f), 1, -0.3, send=0.5)

# ---- sky (f65-96): the patch dies. A falling line, the floor drops out
put(sy.clarinet(m("A4"), 1.3, 0.22, to=m("D4")), fr(66), 1, -0.2, send=0.6)
sy.chord(["Bb1", "F2", "D3"], fr(72), 2.0, 0.22, trem=0.3, attack=0.5, release=0.8, bright=0.45)
put(sy.thump(52, 0.6, 0.40, 0.1), fr(74), 1, 0.0, send=0.5)
put(sy.chirp(700, 520, 0.20, 0.14), fr(84), 1, 0.0, send=0.3)

# ---- brave (f97-168): gulp, resolve, stand, breathe in, flame
put(sy.thump(110, 0.14, 0.22, 0.05), fr(108), 1, 0.0, send=0.2)                      # gulp
for i, (f, n) in enumerate(((112, "D3"), (116, "F3"), (120, "A3"))):                 # pizzicato steps up
    put(sy.pluck(m(n), 1.0, 0.26 + 0.04 * i, 0.6), fr(f), 1, -0.2 + 0.2 * i, send=0.35)
sy.chord(["G2", "D3", "G3", "Bb3"], fr(114), 1.2, 0.20, attack=0.3, release=0.4, bright=0.8)
sy.chord(["A2", "E3", "A3", "C#4"], fr(122), 1.3, 0.26, attack=0.12, release=0.5, bright=1.0)      # stands tall
put(sy.noise_swell(0.35, 800, 5000, 0.22, 0.1, 0.10), fr(118), 1, 0.0)                # wings open
put(sy.noise_swell(0.50, 400, 3000, 0.46, 0.04, 0.16), fr(135), 1, 0.0, send=0.2)     # breath in
sy.chord(["A2", "E3", "G3", "C#4", "E4"], fr(136), 0.6, 0.22, attack=0.4, release=0.15, bright=1.1, trem=0.5)
put(sy.noise_swell(0.95, 200, 2600, 0.06, 0.8, 0.34), fr(149), 1, -0.2, send=0.35)    # the flame
put(sy.thump(70, 0.4, 0.5, 0.3), fr(149), 1, 0.0, send=0.3)
put(sy.chirp(600, 1300, 0.18, 0.16), fr(149), 1, 0.0, send=0.3)
# the spark climbs (f162-185): a rising run of bells, drifting up and away
sy.arp(["D5", "E5", "F#5", "A5", "B5", "D6", "E6", "F#6", "A6"], fr(162), (fr(185) - fr(162)) / 9.5, 0.12, 0.9, 0.0, -0.4, send=0.8)
sy.chord(["D2", "A2"], fr(169), 0.8, 0.14, trem=0.6, attack=0.3, release=0.3, bright=0.5)

# ---- relight (f186): the patch blazes, bloom into D major
put(sy.thump(60, 0.9, 0.6, 0.2), fr(186), 1, 0.0, send=0.5)
put(sy.noise_swell(1.6, 300, 7000, 0.05, 1.4, 0.16), fr(186), 1, 0.0, send=0.6)
sy.chord(["D2", "A2", "D3", "F#3", "A3", "D4", "F#4"], fr(186), 2.6, 0.30, attack=0.15, release=1.2, bright=1.2)
put(sy.horn(m("D4"), 1.2, 0.30), fr(187), 1, 0.2, send=0.5)
put(sy.horn(m("A4"), 1.6, 0.30), fr(196), 1, -0.2, send=0.5)
sy.arp(["D6", "F#6", "A6", "D7"], fr(186), 0.07, 0.16, 1.6, -0.5, 0.5)
put(sy.chirp(800, 1700, 0.16, 0.18), fr(193), 1, 0.0, send=0.4)                       # a cheer

# ---- gold (f205-240): a small lullaby, then home
for f, n, v in ((205, "F#5", 0.20), (210, "A5", 0.20), (215, "D6", 0.22), (221, "B5", 0.18), (227, "A5", 0.20), (233, "D6", 0.22)):
    put(sy.bell(m(n), 1.6, v, soft=True), fr(f), 1, 0.15, send=0.7)
sy.chord(["G2", "D3", "G3", "B3", "D4"], fr(205), 1.0, 0.22, attack=0.25, release=0.4, bright=1.0)
sy.chord(["D2", "A2", "D3", "F#3", "A3", "D4"], fr(227), 1.6, 0.26, attack=0.2, release=1.0, bright=1.0)
put(sy.chirp(900, 1400, 0.10, 0.16), fr(227), 1, 0.0, send=0.3)                       # happy squeak on the smile
put(sy.chirp(1200, 1600, 0.10, 0.14), fr(230), 1, 0.0, send=0.3)

sy.master(sys.argv[-1] if sys.argv[-1].endswith(".wav") else "soundtrack.wav")
