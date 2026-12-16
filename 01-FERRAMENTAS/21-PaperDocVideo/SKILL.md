---
name: paper-doc-video
description: Make a Paper Doc video, a voiced 9:16 documentary collage of cut-outs on coloured grid paper with tape labels, stamps and a source on every beat. Storyboard first, then render with Python.
---

# Paper Doc video

A Paper Doc is a short vertical documentary (45 to 100 s) told on paper: full-colour cut-outs drop onto grid paper,
torn tape labels carry names and numbers, the spoken line types on in an italic serif, and every factual beat shows
its source. One or two voices read the script. It works for news takes, case studies, book lessons and founder stories,
with no camera and no face.

Engine, scripts and four voiced examples: https://github.com/VenusOne-Lee/paper-doc-video

## Pick a look

| Look | Engine | Best for |
| --- | --- | --- |
| Colour | `paperdoc/story.py` | Default. News takes, case studies, lessons. One paper colour per idea |
| Classic | `paperdoc/story.py` with `PD_STYLE=classic` | Same beats in cream, charcoal, halftone and red. Serious or historical stories |
| Long Desk | `paperdoc/world.py` | One story told top to bottom on a single sheet, camera glides down |
| Paper Map | `paperdoc/world.py` | Journeys, places, step-by-step stories, camera flies stop to stop |
| Paper Chart | `paperdoc/world.py` | A story about one number: bars rise, camera punches in |

`examples/saddles-colour-and-classic` and `examples/long-desk-saddles` share one voice-over, so the looks can be
compared side by side. Start a Colour or Classic story from `templates/story/`; start a world story by copying
the closest world example.

## The look

- **9:16, 1080x1920, 12 fps on twos** (stepped motion), exported at 30 fps. Film grain on every frame.
- **One paper colour per idea.** `paper` (cream grid) for quotes and setup, `red` hook, `orange` before/after,
  `green` the build, `blue` the win, `yellow` the comparison, `purple` the doubt, `dark` (charcoal) for the part to
  steal and the closing question. Do not repeat a colour back to back.
- **Spoken line** in Instrument Serif italic, two halves: first half black (cream on colour), second half red
  (yellow on colour). It types on word by word with the voice. Keep each half under about 22 characters.
- **Tape labels** (Bricolage Grotesque Bold): black for who/what, red for books and quotes, cream on coloured
  paper, **yellow for the number** you want remembered. Slightly rotated, -3 to +3 degrees.
- **Cut-outs** are full-colour objects on transparent backgrounds (`lcut`), one or two per beat, landing with a
  drop. Generic objects only: laptop, book, padlock, trophy, phone in hand. No brand logos, no real faces of
  people who did not agree to be in it.
- **Stamps** for verdicts ("NOT A SOFTWARE PURCHASE", "0 INCIDENTS SO FAR"). One per video, two at most.
- **Source line** top left on every beat that states a fact: "Source: Publisher, title". Books: "Title · Chapter".
- **Subtitle** of the last 7 spoken words near the bottom, so it plays muted.
- **Ends** on a dark beat with the closing question and a red "TELL US BELOW" tape, then a 2.4 s handle card.
- Paper slaps and tape rips are synthesised under every landing. Music bed optional, ducked to 0.13.

## Workflow

1. **Research and fact-check first.** List every claim with a source. Hedge what you cannot confirm
   ("reported", "so far", "about"). Never put a number on screen you cannot source.
2. **Script.** 8 to 13 lines, 150 to 230 words. Hook with a real number in the first 3 seconds. Shape:
   what happened, what changed, what another builder can use, closing question. Alternate voices A and B line
   by line, A first. Plain words, short sentences. Spell names for sound in a `say` field (e.g. "Mix It").
3. **Storyboard before any render** (`templates/storyboard.html`): frames with paper colour, tapes and cut-outs
   per beat, the script line by line with what lands on which word, a fact-check table, 2 to 4 short clips,
   captions, and the open picks with your recommendation. Get the person's picks and script OK before voicing,
   because voices cost credits.
4. **Voice first, then picture.** A story folder needs `voice.wav|mp3|m4a` and `words.json`
   (`[["word", seconds], ...]`). Three ways in:
   - one file per line in `vo/01.mp3 ...` (a recording or any TTS), then `python3 scripts/prep_vo.py <folder>`:
     trims, levels to -16 LUFS, joins with 0.45 s gaps, dips breaths 20 dB, writes `voice.wav` + `words.json`;
   - ElevenLabs: `ELEVENLABS_API_KEY=... VOICE_A=<id> VOICE_B=<id> python3 scripts/voice_elevenlabs.py <folder>`
     (per-line `"voice": "A"|"B"`, optional `"say"` for pronunciation, `--only 3` to redo one line), then prep_vo.py;
   - one finished take as `voice.mp3` plus `words.json` from any speech-to-text with word timestamps.
   To block out beats before voicing, `scripts/fake_timing.py <folder>` writes timing from the script.
   Never put API keys or voice IDs in story files.
5. **Beats.** Copy `templates/story/` to a new folder. One `@s.beat("first spoken words", "colour", source=...)`
   per idea. Inside, land pieces on words with `t=x.at("word")`. Check with `TIMES=1 python3 story.py` and
   render a few beats with `ONLY="1,4" python3 story.py test.mp4`.
6. **Render** `python3 story.py out.mp4` (add `MUSIC=bed.m4a`). Output is mixed to -14 LUFS. Make a contact
   sheet with `scripts/contact_sheet.py` and look at it before sending.
7. **Clips.** Cut 2 to 4 clips of 20 to 30 s on beat boundaries with `scripts/magic_clips.sh`, each one able to
   stand alone (a number, a quote, the question).
8. **Captions.** Curious hook, a real number, the closing question. TikTok gets `#fyp` plus up to 4 hashtags;
   other platforms get none. No emojis.
9. **Nothing posts without the owner's explicit OK.**

## Engine cheat sheet

```python
from paperdoc.story import Story
from paperdoc.colour import tape, ytape, wtape, lcut, stamp, CREAM, YEL
from paperdoc.doc import W, RED, INK
s = Story(__file__)                                   # words.json (+ voice.wav) next to this file

@s.beat("Same here at home.", "yellow", source="Source: ...")
def b7(b, x):
    b.add(tape("SAME HERE AT HOME", 54), W/2, 340, t=0, rot=-2, sound="tape")
    b.add(lcut("vehicles/minibus-taxi-white", w=820), W/2, 760, t=x.at("taxi"), rot=-2, enter="drop")
    b.line("Nobody buys a taxi seat.", "They buy getting home before dark.", y=1080, t=x.at("Nobody"), size=90, step=2)
    b.add(ytape("BEFORE DARK", 80), W/2, 1420, t=x.at("dark."), rot=-2, sound="tape")
    b.pen([[(180, 1330), (500, 1310), (900, 1330)]], t=x.at("home"), dur=6, width=10)
s.end("@yourhandle")
if __name__ == "__main__": s.main()
```

- `b.add(piece, x, y, t, rot, enter="slap"|"drop"|"slide", frm=(dx,dy), sound="slap"|"tape"|None)`: x, y are the centre.
- `b.line(a, b, y, t, size, step)`: the spoken line; shrinks to fit the width.
- `b.pen(strokes, t, dur, width)`: red marker that draws itself. `m_circle`, `m_arrow` in `paperdoc.collage`.
- Safe area: keep content between y 300 and 1500; the source line sits at y 168, subtitles at y 1600.
- Cut-outs: `assets/cutouts/` plus any folders in `PD_ASSETS="/a:/b"`. Make new ones with an image model on a
  flat #00FF00 background and key it out, or use any PNG with transparency.
- **distinctUI asset library** (https://distinctui.com/library.html, 1,500+ AI-made cut-outs and scenes, many
  South African): use an id like `"vehicles/minibus-taxi-white"` as the name in `lcut()` or `cut()`; it downloads
  once into `assets/library/`. Find ids with `python3 scripts/assets.py search minibus taxi`, the JSON API
  `https://distinctui.com/api/assets?q=...&cutout=true`, or the MCP tools `search_assets`, `get_asset`,
  `list_asset_folders` at `https://distinctui.com/mcp`. Look there before generating a new picture.
- Quick checks: `ONLY="2,3"` and `TIMES=1` for Colour/Classic; `PD_SECONDS=8` for world looks.

## Checks before sending

- Every number on screen is in the fact-check table with a source; hedges are in the voice and on screen.
- Beats start on the right words (`TIMES=1`), nothing sits under the subtitle, no tape runs off the edge.
- No logos, no private names or details, no claims about people beyond what the source says.
- Loudness about -14 LUFS, breaths dipped, the last beat is the question.
