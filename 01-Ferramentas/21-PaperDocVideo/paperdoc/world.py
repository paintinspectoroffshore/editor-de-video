"""Paper Doc world engine: one big paper world, a camera that travels it.

Pushes Paper Doc past hard cuts:
- Long Desk: the whole story laid out on one tall sheet, camera glides down it.
- Paper Map: a 2D street map, camera flies stop to stop along a red route.
- Paper Chart: chart paper, bars rise in stepped hops, camera punches in.
Everything is timed to the voice: words on screen appear on the spoken word
(ASR word times), pieces land on anchor words. 12 fps on twos, grain on top.
"""
import json, math, os, re, shutil, subprocess
from .partes import Partes
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from .doc import (cut, photo, tape_label, card, newsprint, font, _line_img, grain, F_SERIF, F_SERIF_R, F_SANS,
                 INK, PAPER, RED, DARK, W, H, FPS)
from .collage import put, _paste, jit, slap, draw_marker, m_circle, m_arrow, mix_audio, rng, torn


PADW = 1188  # multiple of grid step 54


def norm(w):
    return re.sub(r"[^a-z0-9%]", "", w.lower())


class Voice:
    def __init__(self, words_json):
        self.w = [(norm(a), t) for a, t in json.load(open(words_json))]
        self.ptr = 0

    def at(self, phrase, after=0.0):
        """Time of the first word of `phrase` (first match at/after `after`)."""
        ws = [norm(x) for x in phrase.split()]
        for i, (a, t) in enumerate(self.w):
            if t + 1e-6 < after: continue
            if a == ws[0] and all(i + k < len(self.w) and self.w[i + k][0] == ws[k] for k in range(1, min(len(ws), 3))):
                return t
        raise KeyError(phrase)

    def times(self, phrase, after=0.0):
        """Per-word times for an on-screen phrase (falls back to +0.22 s steps)."""
        ws = phrase.split(); t0 = self.at(" ".join(ws[:2]) if len(ws) > 1 else ws[0], after)
        i0 = next(i for i, (a, t) in enumerate(self.w) if abs(t - t0) < 1e-6)
        out, j = [], i0
        for k, wd in enumerate(ws):
            nw = norm(wd)
            hit = next((m for m in range(j, min(j + 4, len(self.w))) if self.w[m][0] == nw), None)
            if hit is not None: out.append(self.w[hit][1]); j = hit + 1
            else: out.append((out[-1] + 0.22) if out else t0)
        return out


def grid_world(w, h, base=PAPER, line=(222, 219, 212), step=54, seed=0):
    im = Image.new("RGB", (w, h), base); d = ImageDraw.Draw(im)
    for x in range(0, w, step): d.line((x, 0, x, h), fill=line, width=1)
    for y in range(0, h, step): d.line((0, y, w, y), fill=line, width=1)
    blot = Image.effect_noise((max(2, w // 24), max(2, h // 24)), 38).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(40))
    a = np.asarray(im, np.float32) + (np.asarray(blot, np.float32)[..., None] - 128) * 0.12
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


class World:
    def __init__(self, bgimg):
        self.bg = bgimg; self.els = []; self.cam = []  # cam keys: (t, cx, cy, z)
        self.events = []

    # ---- elements (world coords, times in seconds) ----
    def piece(self, p, x, y, t, rot=0, enter="slap", depth=1.0, sound="slap"):
        self.els.append(dict(k="p", p=p, x=x, y=y, t=t, rot=rot, enter=enter, depth=depth))
        if sound: self.events.append((t, sound))
        return self

    def words(self, text, times, x, y, size=110, color=INK, align="c", dark=False):
        """Text that appears word by word on given times. color RED or INK."""
        self.els.append(dict(k="w", text=text, times=times, x=x, y=y, size=size, color=color, align=align)); return self

    def pen(self, strokes, t, dur=0.5, width=8, color=RED):
        self.els.append(dict(k="m", s=strokes, t=t, dur=dur, w=width, color=color)); return self

    def fn(self, f, t=0):
        self.els.append(dict(k="f", f=f, t=t)); return self

    def look(self, t, cx, cy, z=1.0):
        self.cam.append((t, cx, cy, z)); return self

    # ---- camera ----
    def camera(self, t, move=0.7):
        keys = sorted(self.cam)
        prev = keys[0]
        for k in keys:
            if k[0] <= t: prev = k
        nxt = next((k for k in keys if k[0] > prev[0]), None)
        cx, cy, z = prev[1:]
        # move to prev from the key before it, during [prev.t, prev.t+move] in stepped hops
        i = keys.index(prev)
        if i > 0 and t < prev[0] + move:
            a = keys[i - 1]; q = (t - prev[0]) / move
            q = math.floor(q * 6) / 6  # stepped, on twos feel
            q = q * q * (3 - 2 * q)
            cx = a[1] + (prev[1] - a[1]) * q; cy = a[2] + (prev[2] - a[2]) * q; z = a[3] + (prev[3] - a[3]) * q
        # slow drift while holding
        hold = t - prev[0]
        z *= 1 + 0.012 * min(hold, 4)
        return cx, cy, z


def _scaled(piece, z, cache):
    z = round(z, 2)  # X-GO: mesmo tamanho em qualquer ordem de quadros (vários processos)
    key = (id(piece[0]), z)
    if key not in cache:
        im, sh = piece
        if abs(z - 1) > 0.01:
            sz = (max(1, int(im.width * z)), max(1, int(im.height * z)))
            im, sh = im.resize(sz, Image.BILINEAR), sh.resize(sz, Image.BILINEAR)
        cache[key] = (im, sh)
    return cache[key]


def prep(world):
    if getattr(world, "bgp", None) is None:
        BW, BH = world.bg.size
        big = grid_world(BW + 2 * PADW, BH + 2 * PADW); big.paste(world.bg, (PADW, PADW)); world.bgp = big


def frame(world, fi, cache):
    t = fi / FPS
    cx, cy, z = world.camera(t)
    # background crop
    vw, vh = W / z, H / z
    x0, y0 = cx - vw / 2, cy - vh / 2
    bgc = world.bgp.crop((int(x0) + PADW, int(y0) + PADW, int(x0 + vw) + PADW, int(y0 + vh) + PADW)).resize((W, H), Image.BILINEAR)
    c = bgc.convert("RGBA")
    hold = fi // 2
    for i, el in enumerate(world.els):
        lt = t - el["t"] if "t" in el else 0
        if el["k"] == "p":
            if lt < 0: continue
            lf = int(lt * FPS)
            d = el["depth"]
            sx = (el["x"] - cx) * z * d + W / 2; sy = (el["y"] - cy) * z * d + H / 2
            if el["enter"] == "drop":
                seq = [-300, -140, -36, 12, 0]; sy += seq[min(lf, 4)] * z; s, lift = 1.0, (1.5 if lf < 3 else 1.0)
            else:
                s, lift = slap(lf)
            im, sh = _scaled(el["p"], z * d, cache)
            if sx + im.width < -200 or sx - im.width > W + 200 or sy + im.height < -200 or sy - im.height > H + 200: continue
            jx, jy, jr = jit((i, hold), 3, 0.5)
            put(c, (im, sh), sx + jx, sy + jy, el["rot"] + jr, s, lift)
        elif el["k"] == "w":
            ws = el["text"].split(); k = sum(1 for tt in el["times"] if tt <= t)
            if k <= 0: continue
            size = int(el["size"] * z)
            txt = " ".join(ws[:k]); full = el["text"]
            fw = _line_img(full, size, el["color"]).width
            if fw > W - 120:
                size = int(size * (W - 120) / fw); fw = _line_img(full, size, el["color"]).width
            im = _line_img(txt, size, el["color"])
            sx = (el["x"] - cx) * z + W / 2; sy = (el["y"] - cy) * z + H / 2
            x = sx - fw / 2 if el["align"] == "c" else sx
            _paste(c, im, int(x), int(sy))
        elif el["k"] == "m":
            if lt < 0: continue
            strokes = el["s"] if not isinstance(el["s"][0], tuple) else [el["s"]]
            ss = [[((px - cx) * z + W / 2, (py - cy) * z + H / 2) for px, py in s] for s in strokes]
            draw_marker(c, ss, min(1, (lt + 0.05) / el["dur"]), max(2, int(el["w"] * z)), el["color"])
        elif el["k"] == "f":
            if lt < 0: continue
            el["f"](c, t, (cx, cy, z))
    return grain(c, fi)


def render(world, voice_mp3, out, music=None, music_start=0.0, tail=1.2, workdir=None):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", voice_mp3],
                               capture_output=True, text=True).stdout) + tail
    n = int(dur * FPS)
    if os.environ.get("PD_SECONDS"): n = min(n, int(float(os.environ["PD_SECONDS"]) * FPS))  # quick partial render
    fd = (workdir or out) + "_frames"; pt = Partes(fd, FPS)
    cache = {}
    prep(world)
    for fi in range(n):
        if not pt.faz(fi): continue
        frame(world, fi, cache).save(os.path.join(fd, f"{fi:05d}.jpg"), quality=90)
    pt.fim()
    fx = os.path.join(fd, "fx.wav"); mix_audio([(t * FPS, s) for t, s in world.events], n, fx)
    # mix: voice (-16 LUFS-ish), fx low, music bed ducked
    inputs = ["-i", voice_mp3, "-i", fx]
    split = ",asplit=2[v][vs]" if music else "[v]"
    filt = "[0:a]aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100,apad" + split + ";[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.35[f];"
    if music:
        inputs += ["-ss", str(music_start), "-i", music]
        filt += (f"[2:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.16,afade=t=in:d=1,afade=t=out:st={dur-2.2}:d=2.2[m];"
                 "[m][vs]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md];"
                 "[v][f][md]amix=inputs=3:normalize=0,alimiter=limit=0.9[a]")
    else:
        filt += "[v][f]amix=inputs=2:normalize=0:duration=shortest[a]"
    wav = os.path.join(fd, "mix.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error"] + inputs + ["-filter_complex", filt, "-map", "[a]", "-t", str(dur), wav], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fd, "%05d.jpg"), "-i", wav,
                    "-r", "30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "28", "-preset", "medium", "-c:a", "aac", "-b:a", "160k",
                    "-shortest", out], check=True)
    shutil.rmtree(fd, ignore_errors=True)
    return n
