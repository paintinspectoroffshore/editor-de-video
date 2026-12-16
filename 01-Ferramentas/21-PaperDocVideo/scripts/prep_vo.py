"""Join voiced lines into one track and write word timings.

    python3 scripts/prep_vo.py path/to/story-folder

Reads <folder>/script.json and <folder>/vo/01.mp3, 02.mp3 ... (one file per line, in order).
Each line is trimmed, levelled to -16 LUFS, joined with 0.45 s gaps (+0.35 s before the
closing line), and breaths between words are dipped 20 dB. Writes:
  <folder>/voice.wav     the joined voice-over
  <folder>/words.json    [[word, seconds], ...]  character-proportional timing inside each line
For exact timings, replace words.json with a forced-alignment or ASR output in the same shape.
"""
import numpy as np, subprocess, json, os, sys, glob

SR = 48000
GAP, CLOSE_GAP = 0.45, 0.35


def load(p):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-af',
                          'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                          '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    err = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
                         input=x.tobytes(), capture_output=True).stderr.decode()
    I = float([l for l in err.splitlines() if l.strip().startswith('I:')][-1].split()[1])
    return (x * 10 ** ((-16 - I) / 20)).astype(np.float32)


def mute_breaths(y):
    """Dip everything more than 34 dB under the loudest speech by 20 dB, with soft edges."""
    fr = int(0.02 * SR); n = len(y) // fr
    db = 20 * np.log10(np.sqrt((y[:n * fr].reshape(n, fr) ** 2).mean(1) + 1e-12)); sp = db > db.max() - 34
    i = 0
    while i < n:
        if not sp[i]:
            j = i
            while j < n and not sp[j]: j += 1
            if j - i < 6 and i > 0 and j < n: sp[i:j] = True
            i = j
        else: i += 1
    pad = sp.copy()
    for i in np.where(sp)[0]: pad[max(0, i - 3):min(n, i + 6)] = True
    g = np.repeat(np.where(pad, 1.0, 10 ** (-20 / 20)), fr); g = np.concatenate([g, np.full(len(y) - len(g), g[-1])])
    k = int(0.06 * SR); ker = np.hanning(2 * k + 1); ker /= ker.sum(); g = np.convolve(g, ker, mode='same')
    return (y * g).astype(np.float32), (g < 0.5).mean()


def main(folder):
    lines = [l["text"] for l in json.load(open(os.path.join(folder, "script.json")))["lines"]]
    files = sorted(glob.glob(os.path.join(folder, "vo", "[0-9][0-9].*")))
    if len(files) != len(lines): sys.exit(f"{len(lines)} lines in script.json but {len(files)} files in vo/")
    parts, words, t = [np.zeros(int(0.1 * SR), np.float32)], [], 0.1
    for k, (line, f) in enumerate(zip(lines, files)):
        if k:
            g = GAP + (CLOSE_GAP if k == len(lines) - 1 else 0)
            parts.append(np.zeros(int(g * SR), np.float32)); t += g
        x = load(f); d = len(x) / SR
        ws = line.split(); w8 = [len(w) + 2 for w in ws]; tot = sum(w8); acc = 0
        for w, n in zip(ws, w8): words.append([w, round(t + 0.04 + (d - 0.2) * acc / tot, 3)]); acc += n
        parts.append(x); t += d
    y, muted = mute_breaths(np.concatenate(parts))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    os.path.join(folder, 'voice.wav')], input=y.tobytes(), check=True)
    json.dump(words, open(os.path.join(folder, 'words.json'), 'w'))
    print(f"voice.wav {len(y)/SR:.2f}s, {len(words)} words, breaths dipped on {100*muted:.1f}% of frames")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
