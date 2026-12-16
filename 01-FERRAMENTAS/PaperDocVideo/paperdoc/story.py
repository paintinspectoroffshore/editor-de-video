"""Story: tie beats to the voice-over's word timings and render the video.

    from paperdoc.story import Story
    from paperdoc.colour import *
    s = Story(__file__)                      # reads words.json (+ voice.wav if present) next to the file
    @s.beat("One engineer. Four", "red", source="Source: ...")
    def b1(b, x):
        b.line("One engineer.", "Four months.", y=470, t=0, size=140, step=2)
        b.add(ytape("26 MILLION CLIENTS", 80), 540, 1420, t=x.at("26"), rot=-2, sound="tape")
    s.end("@yourhandle")
    if __name__ == "__main__": s.main()

Each beat starts on the first word of its phrase and runs until the next beat's phrase.
x.at("word") gives the frame (inside the beat) where that word is spoken, so pieces land on the word.

Run:  python3 story.py out.mp4
Env:  PD_STYLE=classic   the classic look (cream/charcoal, halftone, red tape) instead of colour
      WORK=/tmp/pd       scratch folder for frames
      ONLY="3,4"         render only these beats (1-based), silent, for quick checks
      TIMES=1            print each beat's start time and exit
      MUSIC=bed.m4a MS=0 optional music bed (ducked to 0.13) and its start second
"""
import os, re, sys, json, subprocess

from . import doc
from .doc import Beat, render, FPS, W, font, F_SERIF_R
from . import colour
from .colour import K, CREAM, tape, is_dark
from PIL import ImageDraw

LEAD = 0.35  # seconds of picture before the first word


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower().replace("’", "'"))


class Ctx:
    def __init__(s, story, b, i0): s.story, s.b, s.i0 = story, b, i0

    def at(s, phrase):
        """Frame offset inside this beat where `phrase` is spoken."""
        T = s.story.T; i = s.story.wi(phrase, s.i0)
        return max(0, int(round((T[i] - T[s.i0]) * FPS)))


class Story:
    def __init__(s, anchor, words="words.json", voice=None, style=None):
        here = os.path.dirname(os.path.abspath(anchor))
        colour.set_style(os.environ.get("PD_STYLE") or style)
        s.words_path = os.path.join(here, words)
        # voice: voice.wav, voice.mp3 or voice.m4a next to the story (or pass a file name)
        cands = [voice] if voice else ["voice.wav", "voice.mp3", "voice.m4a"]
        s.voice = next((os.path.join(here, c) for c in cands if os.path.exists(os.path.join(here, c))), os.path.join(here, cands[0]))
        W_ = json.load(open(s.words_path))
        s.SW = [w for w, _ in W_]; s.T = [t for _, t in W_]
        if os.path.exists(s.voice):
            s.vdur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', s.voice],
                                          capture_output=True, text=True).stdout)
        else:
            s.vdur = s.T[-1] + 0.6
        s.beats, s._end = [], None

    def wi(s, phrase, start=0):
        ps = [norm(x) for x in phrase.split()]
        for i in range(start, len(s.SW)):
            if [norm(x) for x in s.SW[i:i + len(ps)]] == ps: return i
        raise ValueError(f"phrase not found in words.json: {phrase!r}")

    def beat(s, phrase, kind="paper", source=None, sub=True):
        """Decorator. phrase = first words of the beat as spoken. kind = paper colour."""
        def deco(f): s.beats.append((phrase, f, kind, source, sub)); return f
        return deco

    def end(s, handle, secs=2.4, kind="paper"):
        """Closing card: one black tape with your handle."""
        s._end = (handle, secs, kind)

    def subtitle(s, b, ctx, i0, i1, y=1600, dark=False):
        """Running subtitle: the last 7 spoken words, serif, near the bottom."""
        ws = list(range(i0, i1))
        def f(c, lt, hold):
            now = s.T[ctx.i0] + lt / FPS
            shown = [k for k in ws if s.T[k] <= now + 0.05]
            if not shown: return
            last = shown[-1]; grp = [k for k in shown if k > last - 7]
            txt = " ".join(s.SW[k] for k in grp)
            fo = font(F_SERIF_R, 50); w = fo.getbbox(txt)[2]
            ImageDraw.Draw(c).text(((W - w) // 2, y), txt, font=fo, fill=CREAM if dark else (38, 38, 38))
        b.fn(f, t=0)

    def build(s):
        starts = [s.wi(p) for p, *_ in s.beats] + [len(s.SW)]
        assert starts == sorted(starts), f"beats out of order: {starts}"
        out = []
        for k, (p, f, kind, source, sub) in enumerate(s.beats):
            i0, i1 = starts[k], starts[k + 1]
            t0 = 0 if k == 0 else s.T[i0] + LEAD - 0.12
            t1 = (s.T[i1] + LEAD - 0.12) if i1 < len(s.SW) else s.vdur + LEAD + 0.5
            b = Beat(t1 - t0, K(kind), source=source)
            x = Ctx(s, b, i0); f(b, x)
            if sub: s.subtitle(b, x, i0, i1, dark=is_dark(kind))
            if k == 0:
                for el in b.els:
                    if el["k"] != "f" and el["t"] > 0: el["t"] += int(LEAD * FPS)
            out.append(b)
        if s._end:
            handle, secs, kind = s._end
            e = Beat(secs, K(kind)); e.add(tape(handle, 96), W / 2, 900, t=0, rot=-2, sound="tape"); out.append(e)
        only = os.environ.get('ONLY')
        if only: out = [out[int(i) - 1] for i in only.split(',')]
        return out

    def main(s, argv=None):
        argv = argv or sys.argv[1:]
        if os.environ.get('TIMES'):
            for p, *_ in s.beats: print(f"{s.T[s.wi(p)]:7.2f}s  {p}")
            print(f"voice ends {s.vdur:.2f}s"); return
        if not argv: sys.exit("usage: python3 story.py out.mp4")
        out = argv[0]
        work = os.environ.get('WORK') or os.path.splitext(os.path.abspath(out))[0] + '_trabalho'; os.makedirs(work, exist_ok=True)
        silent = os.path.join(work, 'silent.mp4')
        fd, n = render(s.build(), silent); dur = n / FPS
        if os.environ.get('ONLY'):
            os.replace(silent, out); print(out, round(dur, 2)); return
        have_voice = os.path.exists(s.voice); music = os.environ.get('MUSIC')
        inp = ['-i', silent]; mix = ["[0:a]volume=0.5[f]"]; labels = ["[f]"]
        if have_voice:
            d = int(LEAD * 1000); inp += ['-i', s.voice]
            mix.append(f"[1:a]adelay={d}|{d},aresample=44100,aformat=channel_layouts=stereo,apad[v]"); labels.insert(0, "[v]")
        else:
            print("no voice file next to the story: rendering with paper sound effects only")
        if music:
            k = len(inp) // 2
            inp += ['-stream_loop', '-1', '-ss', os.environ.get('MS', '0'), '-i', music]
            mix.append(f"[{k}:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.13,afade=t=in:d=1,afade=t=out:st={dur-2.5}:d=2.5[m]")
            labels.append("[m]")
        filt = ";".join(mix) + ";" + "".join(labels) + f"amix=inputs={len(labels)}:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=7[a]"
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inp, '-filter_complex', filt, '-map', '0:v', '-map', '[a]',
                        '-t', str(dur), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', out], check=True)
        print(out, round(dur, 2))
