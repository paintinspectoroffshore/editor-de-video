"""Write words.json from script.json without any audio, to block out and test beats early.

    python3 scripts/fake_timing.py path/to/story-folder [words_per_second=2.6]

Uses the same gaps as prep_vo.py, so beats built on fake timing carry over to the real take.
"""
import json, os, sys

folder = sys.argv[1] if len(sys.argv) > 1 else "."
wps = float(sys.argv[2]) if len(sys.argv) > 2 else 2.6
lines = [l["text"] for l in json.load(open(os.path.join(folder, "script.json")))["lines"]]
words, t = [], 0.1
for k, line in enumerate(lines):
    if k: t += 0.45 + (0.35 if k == len(lines) - 1 else 0)
    ws = line.split(); d = len(ws) / wps; w8 = [len(w) + 2 for w in ws]; tot = sum(w8); acc = 0
    for w, n in zip(ws, w8): words.append([w, round(t + 0.04 + (d - 0.2) * acc / tot, 3)]); acc += n
    t += d
json.dump(words, open(os.path.join(folder, "words.json"), "w"))
print(f"words.json: {len(words)} words, about {t:.1f}s")
