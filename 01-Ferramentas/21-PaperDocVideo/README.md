# Paper Doc video

Voiced 9:16 documentary collages, rendered in Python. Cut-outs drop onto grid paper, tape labels carry the
names and numbers, the spoken line types on with the voice, and every fact shows its source.
No camera, no face, no After Effects: Pillow draws every frame and ffmpeg mixes the sound.

![The five Paper Doc looks](examples/gallery.jpg)

This repo is also an agent skill: [SKILL.md](SKILL.md) has the look, the workflow (research, script,
storyboard, voice, beats, render, clips, captions) and an engine cheat sheet.

## The looks

All four examples are voiced. The first three use the same voice-over ("We don't sell saddles"), so you can
compare the looks side by side.

| Look | What it does | Example | Preview |
| --- | --- | --- | --- |
| **Colour** | Hard cuts, one paper colour per idea, full-colour cut-outs, yellow number tape | [`saddles-colour-and-classic`](examples/saddles-colour-and-classic/story.py) | [mp4](examples/saddles-colour-and-classic/preview-colour.mp4), [sheet](examples/saddles-colour-and-classic/sheet-colour.jpg) |
| **Classic** | The same beats on cream and charcoal grid, black-and-white halftone cut-outs, red tape. One switch: `PD_STYLE=classic` | [`saddles-colour-and-classic`](examples/saddles-colour-and-classic/story.py) | [mp4](examples/saddles-colour-and-classic/preview-classic.mp4), [sheet](examples/saddles-colour-and-classic/sheet-classic.jpg) |
| **Long Desk** | The whole story on one tall sheet; the camera glides down it and a red thread joins the scenes | [`long-desk-saddles`](examples/long-desk-saddles/story.py) | [mp4](examples/long-desk-saddles/preview.mp4) |
| **Paper Map** | A paper street map; the camera flies stop to stop along a red dotted route | [`paper-map-laptop`](examples/paper-map-laptop/story.py) | [mp4](examples/paper-map-laptop/preview.mp4) |
| **Paper Chart** | Chart paper; bars rise in stepped hops and the camera punches in on the number | [`paper-chart-gutted`](examples/paper-chart-gutted/story.py) | [mp4](examples/paper-chart-gutted/preview.mp4) |

Colour and Classic use `paperdoc/story.py` (beats that start on spoken words). Long Desk, Paper Map and
Paper Chart use `paperdoc/world.py` (one big paper world and a camera that moves through it).

## Quick start

```bash
pip install -r requirements.txt      # Pillow and numpy. You also need ffmpeg on your PATH.

python3 examples/saddles-colour-and-classic/story.py colour.mp4
PD_STYLE=classic python3 examples/saddles-colour-and-classic/story.py classic.mp4
python3 examples/paper-map-laptop/story.py map.mp4
```

Work fast with `ONLY="2,3"` (render only those beats) and `TIMES=1` (print when each beat starts) for
Colour and Classic, and `PD_SECONDS=8` (first 8 seconds only) for the world looks.

## Plug in a voice

The picture is timed to the voice, so the voice comes first. A story folder needs two things:

- `voice.wav`, `voice.mp3` or `voice.m4a`: the finished voice-over (found automatically, in that order)
- `words.json`: when each word is spoken, `[["In", 0.0], ["2013,", 0.3], ["a", 1.5], ...]` in seconds

There are three ways to get them.

**1. Record or generate one file per line** (best for two voices). Put the lines in `script.json`, save
`vo/01.mp3`, `vo/02.mp3` ... (any format ffmpeg reads, from your phone, a mic or any text-to-speech), then

```bash
python3 scripts/prep_vo.py stories/my-story
```

It trims each line, levels it to -16 LUFS, joins the lines with short gaps, dips the breaths and writes
`voice.wav` plus `words.json`.

**2. Let ElevenLabs voice it.** Pick a voice per line in `script.json` (`"voice": "A"` or `"B"`), then

```bash
ELEVENLABS_API_KEY=... VOICE_A=<voice id> VOICE_B=<voice id> \
  python3 scripts/voice_elevenlabs.py stories/my-story          # writes vo/01.mp3 ...
python3 scripts/prep_vo.py stories/my-story
```

Add `"say": "Mix It"` to a line to change how a name is spoken while the screen keeps `"text"`. Re-voice one
line with `--only 3`. Keys stay in your environment, never in the repo.

**3. Bring one finished take.** Drop it in as `voice.mp3` and make `words.json` with any speech-to-text that
gives word timestamps (Whisper, ElevenLabs Scribe and others), in the shape above. This is how the examples
here were made: their `words.json` comes from speech-to-text on the real take.

No voice yet? `python3 scripts/fake_timing.py stories/my-story` writes `words.json` from the script at a
normal speaking pace, so you can build and check the beats first. Without a voice file the render has
paper sound effects only. Add `MUSIC=bed.m4a` for a music bed, ducked under the voice. The final mix is -14 LUFS.

## Cut-outs from the distinctUI asset library

Paper Doc works with the [distinctUI asset library](https://distinctui.com/library.html): 1,500+ AI-made
pictures, most of them transparent cut-outs (people, animals, food, objects, devices, vehicles, scenes),
many of them South African. Every picture has a stable link and there is a JSON API with no key.

Use a library id anywhere a cut-out name goes. It downloads once into `assets/library/` and the render
carries on, so a story works on a fresh clone:

```python
b.add(lcut("vehicles/minibus-taxi-white", w=600), 540, 900, t=x.at("taxi"), enter="drop")   # colour
b.add(cut("vehicles/minibus-taxi-white", w=600), ...)                                        # halftone
```

Find ids from the command line:

```bash
python3 scripts/assets.py search minibus taxi       # cut-outs that match every word
python3 scripts/assets.py search spaza --all        # include full scenes
python3 scripts/assets.py get food-africa/kota      # download now
python3 scripts/assets.py folders
```

The same search is at `https://distinctui.com/api/assets?q=minibus+taxi&cutout=true`, and an MCP server at
`https://distinctui.com/mcp` gives agents `search_assets`, `get_asset` and `list_asset_folders`. Your own
pictures work too: put PNGs with transparency in `assets/cutouts/`, or point `PD_ASSETS=/path/a:/path/b` at
your folders.

## Start your own

```bash
cp -r templates/story stories/my-story      # script.json + a seven-beat story.py
# write script.json, add a voice (above), then shape the beats in story.py
TIMES=1 python3 stories/my-story/story.py
ONLY="1,2" python3 stories/my-story/story.py test.mp4
python3 stories/my-story/story.py out.mp4
python3 scripts/contact_sheet.py out.mp4 sheet.jpg
scripts/magic_clips.sh out.mp4 clip1.mp4 12.0 38.5      # 20-30 s clips on beat boundaries
```

`templates/storyboard.html` is a storyboard page to fill in before you render: frames, script line by line,
fact check, clips, captions and the picks still open.

## What's here

| Path | What it is |
| --- | --- |
| `paperdoc/collage.py` | Paper layer: photocopy halftone, torn edges, shadows, stepped motion, marker strokes, paper sound effects |
| `paperdoc/doc.py` | Beat engine: grid paper, grain, spoken lines, tape labels, cards, sources, frame renderer |
| `paperdoc/colour.py` | Colour and Classic looks: papers, tapes, cut-outs, stamps |
| `paperdoc/story.py` | Ties beats to word timings, subtitles, end card, audio mix |
| `paperdoc/world.py` | Long Desk, Paper Map and Paper Chart: one paper world, a moving camera |
| `paperdoc/library.py` | distinctUI asset library search and download |
| `scripts/` | `voice_elevenlabs.py`, `prep_vo.py`, `fake_timing.py`, `assets.py`, `contact_sheet.py`, `magic_clips.sh` |
| `templates/` | Starter story, storyboard page, captions |
| `examples/` | Four voiced examples with previews |
| `assets/cutouts/` | Generated cut-outs used by the examples |
| `fonts/` | Instrument Serif and Bricolage Grotesque (SIL Open Font License) |

Rendering takes about 1 to 2 minutes per 10 seconds of video on a laptop CPU.

## Licence

Code: MIT. Fonts: SIL Open Font License 1.1 (see `fonts/`). The cut-outs in `assets/cutouts/` were generated
with an image model for this project and are free to use. Check the distinctUI library page for its own terms.
The example scripts and voice-overs are © Lethabo Ntshudisane, included as demos.
