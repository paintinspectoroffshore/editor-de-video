"""sound.py - original score + sound effects for STAR KITTEN, synthesised from scratch with numpy.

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



def mew(f0, f1, f2, dur=0.32, vel=0.22):
    """Tiny kitten voice: a gliding, formant-filtered sawish tone."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    u = t / dur
    f = f0 + (f1 - f0) * np.sin(np.pi * np.clip(u * 1.4, 0, 1) / 2) + (f2 - f1) * np.clip((u - 0.6) / 0.4, 0, 1)
    f = f * (1 + 0.012 * np.sin(2 * np.pi * 6.5 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph) / k ** 1.1 for k in range(1, 9))
    x = band(x, 700, 2600) * 1.6 + band(x, 2600, 4200) * 0.5
    return x * np.sin(np.pi * u) ** 0.6 * vel


def purr(dur, vel=0.2):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = lowpass(rng.normal(0, 1, n), 420) * 3.0 + 0.4 * np.sin(2 * np.pi * 52 * t)
    am = (0.5 + 0.5 * np.sin(2 * np.pi * 24 * t)) ** 3 * (0.75 + 0.25 * np.sin(2 * np.pi * 0.7 * t))
    return band(x * am, 40, 600) * env(n, 0.6, 0.8) * vel


def arp(notes, t0, step, vel=0.2, dur=1.4, pan0=-0.4, pan1=0.4, inst=bell, send=0.6):
    for i, nn in enumerate(notes):
        put(inst(m(nn), dur, vel), t0 + i * step, 1.0, pan0 + (pan1 - pan0) * i / max(1, len(notes) - 1), send=send)


# ------------------------------------------------------------------ ACT 1: the dark room (f1-84)  D minor, thin and cold
put(wind(9.0, 0.07), 0.0, 1.0, -0.5, send=0.1)                       # weather behind the glass, all the way to the bloom
put(wind(8.0, 0.05), 6.0, 1.0, -0.6, send=0.1)
chord(["D2", "A2"], 0.0, 3.6, 0.20, trem=0.3, attack=1.0, bright=0.5)
put(strings(m("A5"), 3.3, 0.04, attack=1.5, bright=0.6, trem=0.4), 0.1, 1, 0.5, send=0.6)
for nn, t in (("A5", 0.5), ("F5", 1.15), ("D5", 1.8)):               # lonely falling motif
    put(bell(m(nn), 2.0, 0.16, soft=True), t, 1, 0.2, send=0.7)
put(mew(620, 700, 470, 0.42, 0.12), fr(28), 1, 0.1, send=0.35)       # the sigh
put(bell(m("E7"), 1.4, 0.16), fr(44), 1, -0.5, send=0.8)             # glint!
put(bell(m("B6"), 1.2, 0.08), fr(44) + 0.07, 1, -0.4, send=0.8)
put(pluck(m("D4"), 0.6, 0.25), fr(50), 1, 0.1)                        # ear flick, head turn
put(noise_swell(0.3, 500, 4000, 0.2, 0.1, 0.10), fr(66), 1, 0.0)      # hop-turn
put(thump(90, 0.2, 0.25, 0.3), fr(74), 1, 0.1, send=0.15)

# ------------------------------------------------------------------ ACT 2: the find (f85-180)  playful pizzicato, then tender
for i, nn in enumerate(["D3", "E3", "F3", "G3", "A3", "Bb3"]):         # wiggle wiggle...
    put(pluck(m(nn), 0.5, 0.30 + 0.03 * i, 0.4), fr(88 + 3 * i), 1, -0.2 + 0.08 * i, send=0.2)
put(noise_swell(0.42, 400, 5000, 0.3, 0.1, 0.16), fr(105), 1, 0.0)    # pounce
put(thump(75, 0.3, 0.5, 0.3), fr(117), 1, -0.2, send=0.2)
put(bell(m("G6"), 1.2, 0.2), fr(119), 1, -0.4, send=0.7)              # the star skitters
put(bell(m("C7"), 1.0, 0.14), fr(121), 1, -0.5, send=0.7)
put(bell(m("E7"), 0.9, 0.10), fr(124), 1, -0.6, send=0.7)
put(mew(640, 980, 880, 0.24, 0.16), fr(122), 1, 0.0, send=0.3)        # eep!
put(pluck(m("A3"), 0.5, 0.3), fr(134), 1, 0.2)
put(pluck(m("E4"), 0.5, 0.3), fr(143), 1, 0.0)                        # bat
put(bell(m("A6"), 1.4, 0.2), fr(144), 1, -0.4, send=0.7)
put(bell(m("D7"), 1.2, 0.12), fr(147), 1, -0.5, send=0.7)
chord(["F3", "A3", "C4"], fr(148), 1.7, 0.14, attack=0.6, bright=0.6)
put(clarinet(m("A4"), 0.5, 0.20), fr(152), 1, 0.2, send=0.4)          # curious little phrase
put(clarinet(m("C5"), 0.45, 0.20), fr(163), 1, 0.2, send=0.4)
put(clarinet(m("D5"), 0.7, 0.22), fr(172), 1, 0.2, send=0.4)

# ------------------------------------------------------------------ ACT 3: the climb (f181-288)  each hop a step up the harmony
STEPS = [(190, 200, ["D3", "A3", "F4"], "A4"), (209, 219, ["F3", "C4", "A4"], "C5"),
         (229, 239, ["Bb2", "F3", "D4", "Bb4"], "D5"), (251, 262, ["C3", "G3", "E4", "C5"], "G5")]
for f0, f1, ch, top in STEPS:
    put(noise_swell(0.4, 500, 5000, 0.28, 0.1, 0.10), fr(f0 - 1), 1, 0.0)
    put(pluck(m(top) - 12, 0.5, 0.3, 0.6), fr(f0), 1, -0.1, send=0.3)
    put(clarinet(m(top) - 5, (f1 - f0) / 24.0, 0.16, to=m(top)), fr(f0), 1, 0.25, send=0.4)   # whoop up
    put(thump(80, 0.25, 0.45, 0.3), fr(f1), 1, 0.1, send=0.2)
    chord(ch, fr(f1), 0.95, 0.20, attack=0.05, release=0.5, bright=0.9)
    put(bell(m(top) + 12, 1.2, 0.14), fr(f1), 1, 0.3, send=0.6)
for i, f in enumerate(range(183, 250, 6)):                            # tiptoe bass
    put(pluck(m(["D2", "A2", "F2", "A2", "F2", "C3", "A2", "C3", "Bb1", "F2", "D2", "F2"][i % 12]), 0.4, 0.22, 0.3), fr(f), 1, -0.3, send=0.15)
chord(["C3", "G3", "D4", "F4"], fr(262), 1.2, 0.16, trem=0.9, attack=0.1, bright=0.8)       # teeter!
for i, nn in enumerate(["G4", "F4", "E4", "D4", "E4", "C4"]):
    put(pluck(m(nn), 0.4, 0.26, 0.5), fr(264 + 4 * i), 1, 0.3 * (-1) ** i, send=0.2)
put(mew(700, 820, 640, 0.2, 0.08), fr(266), 1, 0.2, send=0.3)

# ------------------------------------------------------------------ ACT 4: the star goes up (f289-372)  held breath -> bloom
chord(["C3", "G3", "D4"], fr(289), 2.5, 0.12, attack=0.8, release=0.8, bright=0.5)
put(horn(m("G3"), 2.2, 0.10), fr(292), 1, -0.3, send=0.5)
arp(["C4", "E4", "G4", "C5", "E5", "G5", "C6", "E6"], fr(306), 1.3 / 24 * 1.15, 0.20, 1.0, -0.4, 0.4, inst=pluck, send=0.45)   # the big stretch
put(bell(m("G6"), 1.6, 0.22), fr(330), 1, 0.3, send=0.7)              # tink - it is on
put(strings(m("C6"), 0.9, 0.03, attack=0.4, bright=0.5, trem=0.6), fr(334), 1, 0.3, send=0.7)   # ...nothing
put(bell(m("C7"), 0.5, 0.10), fr(348), 1, 0.35, send=0.7)             # flicker
put(bell(m("E7"), 0.5, 0.12), fr(351), 1, 0.35, send=0.7)
put(noise_swell(0.5, 2500, 11000, 0.45, 0.05, 0.10), fr(345), 1, 0.2, send=0.5)
BLOOM = fr(354)
chord(["F2", "C3", "F3", "A3", "C4", "F4", "A4"], BLOOM, 2.6, 0.24, attack=0.25, release=1.0, bright=1.1)
put(horn(m("F3"), 2.4, 0.18), BLOOM, 1, -0.3, send=0.5)
put(horn(m("C4"), 2.4, 0.14), BLOOM, 1, 0.3, send=0.5)
arp(["F5", "A5", "C6", "F6", "A6", "C7"], BLOOM, 0.07, 0.22, 2.2, 0.0, 0.5)
put(thump(55, 0.6, 0.3, 0.1), BLOOM, 1, 0, send=0.3)
put(mew(560, 900, 780, 0.34, 0.15), fr(358), 1, -0.2, send=0.4)       # oh!

# ------------------------------------------------------------------ ACT 5: the room wakes (f373-480)  F major lullaby
T5 = fr(373)
arp(["C7", "A6", "G6", "F6", "D6", "C6", "A5", "G5", "F5", "D5", "C5", "A4"], fr(376), 3 / 24.0, 0.15, 1.8, 0.5, -0.2)   # lights ripple down
chord(["F2", "C3", "A3", "C4", "F4"], T5, 1.6, 0.22, attack=0.3, release=0.5, bright=0.9)
chord(["Bb2", "F3", "Bb3", "D4", "F4"], T5 + 1.5, 1.2, 0.22, attack=0.2, release=0.5, bright=0.9)
chord(["C3", "G3", "Bb3", "E4", "G4"], T5 + 2.6, 0.95, 0.22, attack=0.2, release=0.4, bright=0.9)
chord(["F2", "C3", "F3", "A3", "C4", "G4"], T5 + 3.45, 2.6, 0.24, attack=0.2, release=1.6, bright=0.9)
MEL = [("A5", 0.0, 0.5), ("C6", 0.5, 0.5), ("F6", 1.0, 0.75), ("E6", 1.75, 0.25), ("D6", 2.0, 0.5), ("C6", 2.5, 0.5),
       ("A5", 3.0, 0.5), ("Bb5", 3.5, 0.5), ("G5", 4.0, 0.9), ("F5", 4.9, 2.0)]
for nn, b, d in MEL:
    t = T5 + 0.15 + b * 0.70
    put(bell(m(nn), 1.8, 0.22), t, 1, 0.15, send=0.65)
    put(strings(m(nn) - 12, d * 0.70 + 0.25, 0.10, attack=0.12, release=0.3, bright=1.0), t, 1, -0.15, send=0.5)
put(horn(m("F3"), 3.5, 0.13), T5 + 0.2, 1, -0.35, send=0.5)
put(horn(m("C4"), 2.0, 0.10), T5 + 3.45, 1, 0.35, send=0.5)
put(thump(85, 0.2, 0.25, 0.3), fr(393), 1, 0.2, send=0.15)            # happy hop
put(mew(660, 940, 720, 0.36, 0.13), fr(430), 1, 0.2, send=0.4)        # mrrp?
put(purr(1.9, 0.5), fr(440), 1, 0.2, send=0.1)
arp(["F6", "A6", "C7", "F7"], fr(462), 0.11, 0.10, 2.0, 0.2, 0.6)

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
