"""Voice each line of script.json with ElevenLabs text-to-speech, alternating voices.

    ELEVENLABS_API_KEY=... VOICE_A=<voice id> VOICE_B=<voice id> \
        python3 scripts/voice_elevenlabs.py path/to/story-folder [--only 3,9]

Writes <folder>/vo/01.mp3, 02.mp3 ... Each line's "voice" field (A or B) picks the voice.
Optional "say" field on a line: text to speak instead of "text" (spell names for sound,
e.g. "Mix It" for Mxit) while the screen keeps "text". Costs credits: re-run single
lines with --only rather than the whole script.
Then run scripts/prep_vo.py on the same folder.
"""
import json, os, sys, urllib.request

folder = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "."
only = None
if "--only" in sys.argv: only = {int(i) for i in sys.argv[sys.argv.index("--only") + 1].split(",")}
key = os.environ["ELEVENLABS_API_KEY"]
voices = {"A": os.environ["VOICE_A"], "B": os.environ.get("VOICE_B", os.environ["VOICE_A"])}
model = os.environ.get("ELEVENLABS_MODEL", "eleven_multilingual_v2")
os.makedirs(os.path.join(folder, "vo"), exist_ok=True)
for k, line in enumerate(json.load(open(os.path.join(folder, "script.json")))["lines"], 1):
    if only and k not in only: continue
    body = json.dumps({"text": line.get("say", line["text"]), "model_id": model}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voices[line.get('voice', 'A')]}",
                                 data=body, headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    out = os.path.join(folder, "vo", f"{k:02d}.mp3")
    with urllib.request.urlopen(req) as r, open(out, "wb") as f: f.write(r.read())
    print(out)
