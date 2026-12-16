"""sound.py - original score + sound effects for LITTLE LIGHT, synthesised from scratch with numpy.

Every instrument is built here (additive strings/horn/clarinet, Karplus-Strong harp & pizzicato, inharmonic
bells, noise-based wind/cymbal/thumps, convolution reverb from a synthetic impulse). No samples.
Timings come from film.py frame numbers: t = (frame - 1) / 24.

    <blender python> sound.py soundtrack.wav
"""
import sys
import wave

import numpy as np

SR = 48000
DUR = 20.0
N = int(SR * (DUR + 3.0))            # tail room for reverb, trimmed at the end
rng = np.random.default_rng(4)
dry = np.zeros((N, 2))
wet = np.zeros((N, 2))               # reverb send


def fr(frame):
    return (frame - 1) / 24.0


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)


NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}


def m(name):
    """'F#5' -> midi."""
    return NOTE[name[:-1].replace("Bb", "A#").replace("Eb", "D#")] + 12 * (int(name[-1]) + 1)


def put(sig, t, gain=1.0, pan=0.0, send=0.25):
    i = int(t * SR)
    if i >= N or i < 0:
        return
    sig = sig[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    st = np.stack([sig * l, sig * r], axis=1) * gain
    dry[i:i + len(sig)] += st
    wet[i:i + len(sig)] += st * send


def env(n, a, r, curve=1.0):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    na, nr = min(na, n), min(nr, n)
    e[:na] = np.linspace(0, 1, na) ** curve
    e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e


def lowpass(x, fc):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / (1 + (f / fc) ** 4), len(x))


def band(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * (1 / (1 + (lo / np.maximum(f, 1e-6)) ** 4)) / (1 + (f / hi) ** 4), len(x))


# ------------------------------------------------------------------ instruments
def strings(note, dur, vel=0.5, attack=0.5, release=0.8, bright=1.0, trem=0.0):
    """Ensemble: 6 detuned additive saws with individual vibrato, body low-pass."""
    f0 = hz(note)
    n = int((dur + release) * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    nh = int(min(24, 9000 / f0))
    for v in range(6):
        det = 2 ** (rng.normal(0, 7) / 1200)
        vib = 1 + 0.004 * np.sin(2 * np.pi * rng.uniform(4.6, 5.8) * t + rng.uniform(0, 6)) * np.minimum(1, t / 0.4)
        ph = 2 * np.pi * np.cumsum(f0 * det * vib) / SR + rng.uniform(0, 6)
        for h in range(1, nh + 1):
            out += np.sin(h * ph) / h ** (1.25 / bright ** 0.3) * (1 if h % 2 else 0.8)
    out = lowpass(out, 1800 * bright + f0 * 2) / 6
    e = env(n, attack, release, 1.6)
    if trem:
        e *= 1 - trem * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t + rng.uniform(0, 6)))
    return out * e * vel


def horn(note, dur, vel=0.5):
    f0 = hz(note)
    n = int((dur + 0.5) * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * f0 * t + 0.003 * np.sin(2 * np.pi * 4.5 * t)
    out = sum(np.sin(h * ph) * a for h, a in [(1, 1), (2, 0.55), (3, 0.38), (4, 0.2), (5, 0.1), (6, 0.05)])
    return lowpass(out, 1400) * env(n, 0.12, 0.5, 1.4) * vel * 0.4


def clarinet(note, dur, vel=0.5, to=None):
    """Hollow reed: odd harmonics, breath, optional glide to another note."""
    n = int((dur + 0.25) * SR)
    t = np.arange(n) / SR
    f = np.full(n, hz(note))
    if to is not None:
        g = np.clip((t - dur * 0.35) / (dur * 0.3), 0, 1)
        f = hz(note) * (hz(to) / hz(note)) ** (g * g * (3 - 2 * g))
    f *= 1 + 0.005 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.3)
    ph = 2 * np.pi * np.cumsum(f) / SR
    out = sum(np.sin(h * ph) / h ** 1.3 for h in (1, 3, 5, 7, 9)) + 0.12 * np.sin(2 * ph)
    out += band(rng.normal(0, 1, n), 1500, 5000) * 0.03
    return lowpass(out, 2600) * env(n, 0.07, 0.25, 1.2) * vel * 0.5


def bell(note, dur=1.8, vel=0.5, soft=False):
    """Celesta / glockenspiel: inharmonic partials with independent decays."""
    f0 = hz(note)
    n = int(dur * SR)
    t = np.arange(n) / SR
    parts = [(1, 1.0, 1.0), (2.0, 0.35, 1.6), (3.01, 0.22, 2.4), (4.2, 0.12, 3.5), (5.43, 0.07, 5.0)] if soft else \
            [(1, 1.0, 1.0), (2.76, 0.45, 1.8), (5.40, 0.25, 3.0), (8.93, 0.10, 5.0)]
    out = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * d * 2.2 / dur * 2) for r, a, d in parts if f0 * r < 18000)
    k = int(0.004 * SR)
    out[:k] *= np.linspace(0, 1, k)
    return out * vel * 0.5


def pluck(note, dur=1.6, vel=0.5, bright=0.5):
    """Karplus-Strong string (harp / pizzicato)."""
    f0 = hz(note)
    n = int(dur * SR)
    p = int(round(SR / f0))
    buf = lowpass(rng.uniform(-1, 1, p + 2), 1500 + 9000 * bright)[:p]
    out = np.empty(n)
    reps = n // p + 1
    damp = 0.996 - 0.02 * (1 - bright) * (f0 / 800)
    cur = buf
    chunks = []
    for _ in range(reps):
        chunks.append(cur)
        cur = damp * 0.5 * (cur + np.roll(cur, 1))
    out = np.concatenate(chunks)[:n]
    return out * env(n, 0.002, 0.15) * vel


def thump(f0=70, dur=0.35, vel=0.6, noise=0.25):
    n = int(dur * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f0 * (1 + 1.5 * np.exp(-t * 40))) / SR
    out = np.sin(ph) * np.exp(-t * 14) + band(rng.normal(0, 1, n), 200, 2500) * np.exp(-t * 60) * noise
    return out * vel


def noise_swell(dur, lo, hi, attack, release, vel=0.3):
    n = int(dur * SR)
    return band(rng.normal(0, 1, n), lo, hi) * env(n, attack, release, 2.0) * vel


def wind(dur, vel=0.12):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = rng.normal(0, 1, n)
    a = band(x, 180, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t + 1))
    b = band(x, 500, 1600) * (0.35 + 0.35 * np.sin(2 * np.pi * 0.21 * t + 3)) * 0.5
    return (a + b) * vel


def chirp(f0, f1, dur=0.16, vel=0.3):
    """Pip's tiny voice: a soft formant 'oo'."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    g = t / dur
    f = f0 * (f1 / f0) ** (g ** 0.7) * (1 + 0.02 * np.sin(2 * np.pi * 28 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    out = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    return lowpass(out, 3200) * np.sin(np.pi * g) ** 0.6 * vel


def buzz(dur, f0=170, f1=230, vel=0.1):
    """Firefly wings."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 + (f1 - f0) * np.sin(np.pi * t / dur) ** 2
    ph = 2 * np.pi * np.cumsum(f) / SR
    out = np.sign(np.sin(ph)) * 0.5 + np.sin(ph)
    return band(out, 300, 3500) * np.sin(np.pi * t / dur) ** 0.5 * vel * (0.7 + 0.3 * np.sin(2 * np.pi * 31 * t))


def chord(notes, t, dur, vel=0.3, pan_spread=0.28, **kw):
    for i, nn in enumerate(notes):
        pan = pan_spread * (i / max(1, len(notes) - 1) * 2 - 1)
        put(strings(m(nn), dur, vel, **kw), t, 1.0, pan, send=0.35)


# ------------------------------------------------------------------ ACT 1: alone (0 - 7.5 s)  cold, thin, D minor
put(wind(8.5), 0.0, 1.0, -0.2, send=0.1)
put(wind(8.0, 0.08), 0.3, 1.0, 0.4, send=0.1)
chord(["D2", "A2"], 0.0, 7.2, 0.22, trem=0.35, attack=1.2, bright=0.5)
put(strings(m("A5"), 6.8, 0.045, attack=2.0, bright=0.6, trem=0.5), 0.2, 1, 0.5, send=0.6)
put(strings(m("D#5"), 2.6, 0.035, attack=1.5, bright=0.5, trem=0.5), 3.6, 1, -0.5, send=0.6)      # unease
for t, nn in [(0.45, "D6"), (1.25, "A5"), (2.0, "F5")]:
    put(bell(m(nn), 2.2, 0.20, soft=True), t, 1, 0.25, send=0.7)
# twig snap (f61) -> flinch
t = fr(61)
put(band(rng.normal(0, 1, int(0.05 * SR)), 1500, 9000) * np.exp(-np.arange(int(0.05 * SR)) / SR * 90), t - 0.04, 0.5, -0.6, send=0.5)
put(pluck(m("D2"), 1.2, 0.55, 0.3), t, 1, 0, send=0.3)
chord(["D4", "D#4", "A4"], t, 0.25, 0.22, attack=0.02, release=0.5, bright=1.3)
put(chirp(700, 980, 0.11, 0.16), t + 0.05, 1, 0.1)
# the falling light (f70 - f130): sputtering, descending glass notes
fall = ["A6", "G6", "F6", "E6", "D6", "C6", "A5", "G5", "F5", "E5", "D5"]
ts = np.linspace(fr(72), fr(127), len(fall)) + rng.normal(0, 0.05, len(fall))
for i, (t, nn) in enumerate(zip(ts, fall)):
    if i in (3, 8):
        continue                                         # the light cuts out
    put(bell(m(nn), 0.9, 0.10 + 0.012 * i), t, 1, -0.7 + 0.12 * i, send=0.6)
    put(bell(m(nn) + 0.35, 0.5, 0.05), t + 0.06, 1, -0.6 + 0.12 * i, send=0.6)
put(buzz(fr(128) - fr(96), 150, 210, 0.035), fr(96), 1, -0.2, send=0.3)
put(chirp(520, 860, 0.2, 0.2), fr(102), 1, 0.1)          # Pip: "ooh?"
for f_, v in [(130, 0.30), (134, 0.0), (138, 0.16)]:      # landing + one bounce on the leaf
    if v:
        put(bell(m("D7"), 0.5, v), fr(f_), 1, 0.2, send=0.5)
        put(band(rng.normal(0, 1, 2400), 800, 5000) * np.exp(-np.arange(2400) / SR * 120) * v, fr(f_), 1, 0.2)
put(chirp(900, 1500, 0.12, 0.24), fr(130) + 0.03, 1, 0.1)                               # "eep!"
put(noise_swell(0.42, 400, 2500, 0.2, 0.2, 0.10), fr(131), 1, 0.0)                      # hop back
put(thump(75, 0.3, 0.5), fr(141), 1, -0.1, send=0.2)
put(pluck(m("A1"), 0.9, 0.5, 0.25), fr(150), 1, 0, send=0.3)                            # cap yanked down
put(thump(180, 0.12, 0.2, 0.6), fr(150), 1, 0.1)
n = int(1.1 * SR)                                                                         # trembling
tt = np.arange(n) / SR
put(np.sin(2 * np.pi * 73 * tt) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 15 * tt))) * env(n, 0.3, 0.5) * 0.10, fr(152), 1, 0, send=0.3)
put(clarinet(m("D4"), 0.42, 0.26, to=m("F4")), fr(170), 1, 0.15, send=0.5)              # peek: "hm?"

# ------------------------------------------------------------------ ACT 2: rescue (7.5 - 12 s)  tender, still minor
chord(["D3", "A3", "F4"], 7.45, 2.5, 0.20, attack=0.6)
chord(["A#2", "F3", "D4", "F4"], 10.0, 1.2, 0.20, attack=0.4)
chord(["A3", "E4"], 11.2, 0.5, 0.13, attack=0.3, release=0.9, bright=0.6)
for t, nn, d in [(7.6, "F4", 0.42), (8.05, "A4", 0.42), (8.5, "D5", 0.85), (9.4, "C5", 0.28), (9.7, "A#4", 0.28), (10.0, "A4", 1.05)]:
    put(clarinet(m(nn), d, 0.34), t, 1, 0.1, send=0.55)
put(buzz(fr(207) - fr(196), 160, 300, 0.10), fr(196), 1, 0.35, send=0.3)                # it tries to fly ...
put(bell(m("A6"), 0.5, 0.10), fr(201), 1, 0.35, send=0.5)
put(bell(m("D6"), 0.4, 0.10), fr(209), 1, 0.35, send=0.4)                               # ... and flops
put(thump(240, 0.08, 0.10, 0.8), fr(209), 1, 0.35)
for f_, nn in [(231, "D2"), (247, "A#1")]:                                              # two brave hops
    put(thump(80, 0.28, 0.42), fr(f_), 1, -0.15, send=0.2)
    put(pluck(m(nn), 1.0, 0.4, 0.3), fr(f_), 1, 0, send=0.3)
    put(noise_swell(0.36, 400, 2500, 0.18, 0.16, 0.07), fr(f_) - 0.36, 1, -0.1)
put(chirp(620, 520, 0.22, 0.16), fr(258), 1, -0.1)                                       # "oh ..."
for t in (fr(272), fr(272) + 0.42):                                                      # the light is almost gone
    put(thump(48, 0.4, 0.34, 0.0), t, 1, 0, send=0.25)
    put(thump(48, 0.3, 0.2, 0.0), t + 0.13, 1, 0, send=0.25)
for f_, v in [(240, 0.07), (262, 0.05), (274, 0.03)]:
    put(bell(m("A6"), 0.6, v), fr(f_), 1, 0.3, send=0.6)

# ------------------------------------------------------------------ ACT 3: warmth (12 - 15.5 s)  D major blooms
gl = ["D3", "F#3", "A3", "D4", "E4", "F#4", "A4", "B4", "D5", "E5", "F#5", "A5", "D6"]
for i, nn in enumerate(gl):                                                              # harp glissando as the glow swells
    put(pluck(m(nn), 1.8, 0.16 + 0.012 * i, 0.6), fr(280) + 0.062 * i ** 1.08, 1, -0.5 + i / 12, send=0.5)
chord(["D2", "D3", "A3", "F#4", "A4", "D5"], 12.25, 1.5, 0.21, attack=0.7)
chord(["G2", "D3", "B3", "D4", "G4"], 13.75, 1.25, 0.21, attack=0.35)
chord(["A2", "E3", "A3", "C#4", "E4"], 15.0, 0.55, 0.20, attack=0.3)
theme = [(12.6, "F#5", 0.3), (12.9, "A5", 0.3), (13.2, "D6", 0.6), (13.8, "C#6", 0.3), (14.1, "B5", 0.3), (14.4, "A5", 0.7)]
for t, nn, d in theme:
    put(bell(m(nn), 1.6, 0.30, soft=True), t, 1, 0.15, send=0.6)
    put(bell(m(nn) + 12, 1.0, 0.07), t, 1, -0.2, send=0.7)
    put(clarinet(m(nn) - 12, d, 0.14), t, 1, -0.25, send=0.5)
put(chirp(500, 900, 0.26, 0.2), fr(300), 1, 0.0)                                         # "ooooh!"
put(buzz(fr(372) - fr(296), 190, 250, 0.03), fr(296), 1, 0.2, send=0.3)
for f_ in (348, 357):                                                                    # giggles
    for k in range(3):
        put(chirp(880 + 90 * k, 1250 + 110 * k, 0.075, 0.17), fr(f_) + 0.085 * k, 1, 0.05)
for f_ in (354, 363):
    put(thump(95, 0.16, 0.18), fr(f_), 1, 0, send=0.2)
for i in range(14):                                                                      # the firefly's loop: sparkle trail
    put(bell(m(["A6", "D7", "F#7", "E7", "B6"][i % 5]), 0.7, 0.06), fr(334) + i * 0.115, 1, np.sin(i * 0.45) * 0.8, send=0.7)

# ------------------------------------------------------------------ ACT 4: the glade wakes (15.5 - 20 s)
chord(["B2", "F#3", "D4", "F#4", "B4"], 15.5, 0.7, 0.20, attack=0.3)
chord(["A2", "E3", "C#4", "E4", "A4", "C#5"], 16.1, 0.6, 0.24, attack=0.25, bright=1.2)
arp = ["B3", "D4", "F#4", "B4", "D5", "F#5", "A4", "C#5", "E5", "A5", "C#6", "E6", "A6"]
for i, nn in enumerate(arp):                                                             # spiral upward
    put(pluck(m(nn), 1.4, 0.2 + 0.01 * i, 0.65), 15.55 + i * 0.088, 1, -0.6 + i * 0.1, send=0.5)
n = int(0.75 * SR)                                                                         # timpani roll into the flash
tt = np.arange(n) / SR
put(np.sin(2 * np.pi * 110 * tt) * (0.55 + 0.45 * np.sin(2 * np.pi * 17 * tt)) * (tt / 0.75) ** 2 * 0.3, fr(402) - 0.75, 1, 0, send=0.3)
put(noise_swell(0.9, 3000, 12000, 0.85, 0.05, 0.10), fr(402) - 0.9, 1, 0, send=0.5)
T0 = fr(402)                                                                               # FLASH
put(noise_swell(3.2, 2500, 13000, 0.01, 3.0, 0.16), T0, 1, 0, send=0.6)                 # cymbal wash
put(thump(55, 0.7, 0.5, 0.1), T0, 1, 0, send=0.3)
chord(["G1", "G2", "D3", "B3", "D4", "G4", "B4", "D5"], T0, 1.15, 0.26, attack=0.06, bright=1.3)
chord(["F#2", "D3", "A3", "D4", "F#4", "A4", "D5"], T0 + 1.2, 0.65, 0.25, attack=0.2, bright=1.2)
chord(["A1", "A2", "E3", "G3", "C#4", "E4", "A4"], T0 + 1.9, 0.55, 0.25, attack=0.2, bright=1.2)
chord(["D2", "A2", "D3", "A3", "F#4", "A4", "D5", "F#5"], fr(462), 1.3, 0.25, attack=0.15, release=1.6, bright=1.1)
for nn, t, d in [("G3", T0, 1.1), ("D4", T0, 1.1), ("F#3", T0 + 1.2, 0.6), ("A3", T0 + 1.9, 0.5), ("D3", fr(462), 1.3), ("A3", fr(462), 1.3)]:
    put(horn(m(nn), d, 0.5), t, 1, -0.3, send=0.5)
tutti = [(T0 + 0.1, "B5", 0.38), (T0 + 0.5, "D6", 0.38), (T0 + 0.9, "E6", 0.28), (T0 + 1.2, "F#6", 0.66), (T0 + 1.9, "E6", 0.28),
         (T0 + 2.2, "C#6", 0.28), (fr(462), "D6", 1.2)]
for t, nn, d in tutti:
    put(strings(m(nn), d, 0.15, attack=0.08, release=0.35, bright=1.5), t, 1, -0.2, send=0.5)
    put(strings(m(nn) - 12, d, 0.12, attack=0.08, release=0.35, bright=1.2), t, 1, 0.2, send=0.5)
    put(bell(m(nn), 1.4, 0.22, soft=True), t, 1, 0.3, send=0.6)
penta = ["D6", "E6", "F#6", "A6", "B6", "D7", "E7", "F#7", "A7"]
for i in range(150):                                                                     # hundreds of lights answer
    u = rng.uniform(0, 1)
    t = T0 + 0.1 + 2.9 * u ** 0.8
    v = 0.085 * (1 - 0.6 * u) * rng.uniform(0.4, 1.0)
    put(bell(m(penta[rng.integers(len(penta))]), rng.uniform(0.5, 1.2), v), t, 1, rng.uniform(-0.95, 0.95), send=0.8)
put(chirp(480, 820, 0.3, 0.18), fr(412), 1, 0.0)                                         # "woooow"
put(thump(80, 0.28, 0.3), fr(437), 1, 0, send=0.2)                                       # joyful hop
put(noise_swell(0.4, 400, 2500, 0.2, 0.18, 0.06), fr(427), 1, 0)
put(bell(m("A6"), 1.6, 0.2), fr(462), 1, 0.1, send=0.7)                                  # it lands on his cap
put(bell(m("D7"), 1.8, 0.16), fr(462) + 0.09, 1, 0.2, send=0.7)
put(chirp(820, 1040, 0.13, 0.12), fr(467), 1, 0.0)                                       # contented little "mm"

# ------------------------------------------------------------------ hall reverb + master
n_ir = int(2.6 * SR)
tt = np.arange(n_ir) / SR
for ch in range(2):
    ir = rng.normal(0, 1, n_ir) * np.exp(-tt * 2.6)
    ir[: int(0.012 * SR)] = 0
    ir = band(ir, 180, 5200)
    ir /= np.sqrt(np.sum(ir ** 2))
    L = N + n_ir
    rev = np.fft.irfft(np.fft.rfft(wet[:, ch], L) * np.fft.rfft(ir, L), L)[:N]
    dry[:, ch] += rev * 0.9
mix = dry[: int(DUR * SR)]
for ch in range(2):
    mix[:, ch] = band(mix[:, ch], 28, 17000)
k = int(0.02 * SR)
mix[:k] *= np.linspace(0, 1, k)[:, None]
fo = int(0.9 * SR)
mix[-fo:] *= (np.linspace(1, 0, fo) ** 1.5)[:, None]
mix = np.tanh(mix * 1.6) / np.tanh(1.6)                      # gentle glue, no hard clipping
mix *= 10 ** (-1.5 / 20) / np.max(np.abs(mix))               # -1.5 dBFS peak
out = sys.argv[-1] if sys.argv[-1].endswith(".wav") else "soundtrack.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
rms = 20 * np.log10(np.sqrt(np.mean(mix ** 2)))
print(f"{out}: {DUR:.1f}s peak {20 * np.log10(np.max(np.abs(mix))):.1f} dBFS rms {rms:.1f} dBFS")
