# Reference

- [pack.json](#packjson)
- [The brief](#the-brief)
- [RS.define](#rsdefine)
- [The clock k](#the-clock-k)
- [Drawing helpers](#drawing-helpers)
- [3D helpers](#3d-helpers)
- [Sound names](#sound-names)
- [Commands](#commands)

## pack.json

Checked by `npm run validate`. Unknown fields are an error.

| Field | Type | Meaning |
|---|---|---|
| `id`, `family`, `title` | text | `id` is the folder name, lower case with dashes. `family` is a key of `catalog/families.json` |
| `tagline` | text | one sentence: what it looks like |
| `best`, `avoid` | text | when to use it, when not |
| `stack` | list | what the example in this repo runs on |
| `alternatives` | list | other tools that suit the look |
| `cost` | text | money and hardware |
| `motion` | text | how things move |
| `rules` | list, 3 or more | what must stay true in every scene |
| `pitfalls` | list | known mistakes |
| `sources` | list | where the look comes from |
| `authorTested` | true / false | the author published a real video in this look |
| `inferred` | true / false | the method was worked out from reference reels |
| `sourceEntry` | number, optional | entry on the its-applied-ai styles page |
| `studies` | list, optional | folders in `studies/` |
| `direction` | object | see below |

`direction`:

| Field | Meaning |
|---|---|
| `concept` | the idea that only works in this style. Must differ from every other pack |
| `palette` | list of `{ "hex": "#rrggbb", "use": "its job" }`. Every colour must appear in `story.js` |
| `type`, `light`, `material`, `camera`, `transition`, `sound` | one or two concrete sentences each |
| `hero` | the second of the video that becomes `preview.png` |
| `scenes` | six entries `{ beat, shot, action, camera }` in the order pad, tanks, liftoff, turn, staging, orbit |

Phrases that sound like direction but decide nothing ("beautiful lighting", "smooth animation", "make it cinematic") are rejected. Write what a second person would need to draw the same picture.

## The brief

`story/rocket.js` sets `globalThis.ROCKET_STORY`. Your own video sets `globalThis.STORY` (see `template/brief.js`), which wins.

| Field | Meaning |
|---|---|
| `beats[].line` | one sentence. `*word*` is emphasised |
| `beats[].seconds` | length of this beat, optional. Default: `beat` |
| `beats[].words` | `[{ word, key, start, end }]` in seconds from the start of the video, optional. Use it with a real voice |
| `beat`, `fps`, `duration` | default beat length, frames per second, total (worked out when left out) |
| `marks` | rocket story only: times inside a beat that all styles hit |
| `telemetry(q)` | rocket story only: height, speed and weight at `q` = 0 to 1 of the ascent |

## RS.define

```js
RS.define({
  scenes: [(g, k) => { /* draw */ }, /* one per beat */],
});
```

| Option | Meaning |
|---|---|
| `scenes` | one function per beat, drawing in 720 x 1280 coordinates |
| `init(RS)` | runs once before the first frame, may be async |
| `before`, `after` | `(g, k)`, drawn under and over every scene |
| `res: [w, h]` | draw small and scale up with hard pixels |
| `small(canvas, k)` | work on the small picture: palette, dither |
| `step: 12` | 12 drawings per second; captions stay smooth |
| `open: 0.9` | start the first scene 0.9 s in, so that frame 0 is never an empty page |
| `creep: 0.02` | push in by 2 % during every beat, so a finished picture does not stand still |
| `transition`, `transDur` | a name or `(g, A, B, q, k)`. Names: `cut fade dip flash whip rise slide wipe iris blocks blinds pixelate zoom tear page glitch` |
| `finish`, `post` | `(g, k)` at full size, under and over the caption |
| `caption` | options for `RS.caption`, or your own `(g, k)` |
| `sound` | `{ music, bpm, root, bed, ui, cut, hit, open, end, wave, boom, vol, extra }`. `extra` is a list of cues `{ t, k, vol }` |
| `three: true` | load three.js and `kit/story-3d.js` before `init` |
| `spectrum: true` | load the pack's `spectrum.js` for `RS.audio(t)` |

Caption options: `font size weight style color hi dim x y align maxw lh ls upper lower stroke sw shadow blur dx dy rot pop popFrom single jit maxLines`, `box { fill r px py per stroke sw }`, `hiBox { fill r px py }`. For pixel fonts use `caption: (g, k) => RS.pixelCaption(g, k, { px, y, hi, color, outline, box })`.

## The clock k

| Field | Meaning |
|---|---|
| `i`, `u`, `p`, `t` | beat number, seconds into the beat, 0 to 1 through the beat, seconds into the video |
| `beat`, `words`, `active` | the beat, its timed words, index of the word being said |
| `fl` | a value that changes 24 times per second, for flicker |
| `fill`, `pct` | rocket: tank level 0 to 1, counter 0 to 90 |
| `ign`, `eng2` | rocket: power of the first and second engine |
| `rise`, `tilt`, `sep` | rocket: height above the pad, lean, progress of the separation |
| `spd`, `kms` | rocket: speed as a number and as text |
| `q`, `tel` | rocket: progress of the mission, telemetry at that point |
| `shake`, `shakeAmt` | rocket: camera shake in pixels, its strength |

## Drawing helpers

Everything is on `RS`. `g` is a canvas 2D context.

| Group | Helpers |
|---|---|
| Maths | `clamp lerp seg(t, a, b, ease) K(t, keys) E.<ease> hash rng noise bez rgb mix lum` |
| Canvases | `mk layer(name) cache(name, draw)` |
| Texture and finish | `grain vignette scan vgrad bloom halftone palettize BAYER` |
| Shapes | `text disc rr poly line arrow wobble circlePts stars lattice border put smoke plume` |
| The hero | `rocket(g, { x, y, s, rot, f1, f2, cut, fill, sep, ... }, paint) painter(colours) heroSprite stand silhouette unit PART PTS hull points` |
| The Earth | `LAND landPath orbit orbitPath` |
| Captions | `caption pixelCaption fits` |
| Sound | `cues audio(t)` |

Eases: `lin in2 in3 out2 out3 out5 io io3 back bounce elastic`. The comments above each function in [kit/story-kit.js](../kit/story-kit.js) give the arguments.

## 3D helpers

On `R3`, available with `three: true`. `R3.make(options)` returns a world `w`; call `w.render(k)` and draw the returned canvas. Building blocks: `box rbox cyl mesh instances merge tex env earthTex landAt latLon sun lump outline rocket pad pose CAM ARC`. A custom hero returns `{ group, body, lower, upper, front, lox, fuel, inside, bell2, f1, f2 }`, so the clock can pose it. `w.project(x, y, z)` and `w.onHero(x, y, z, part)` give page coordinates for labels. Details are in the comments of [kit/story-3d.js](../kit/story-3d.js).

## Sound names

`boom thud whoosh riser blip tick pop coin snap bonk swish chime count go engine rumble fire sparkle step whistle boing stinger music`. Music styles: `pulse chip epic synth lofi`. Unknown names stop the render. Parameters are listed at the top of [scripts/lib/sfx.mjs](../scripts/lib/sfx.mjs).

## Commands

| Command | What it does |
|---|---|
| `npm run play` | local server for the comparison page and the player (`--port 4173`) |
| `npm run build` | write every generated file |
| `npm run images` | also `docs/overview.jpg` and `docs/wall.webp` (ffmpeg) |
| `npm run validate` | check the repo |
| `npm test` | unit tests |
| `npm run stills`, `npm run videos` | render all packs |
| `npm run check-videos` | measure the showcase videos, write `catalog/qa.json` |
| `npm run spectrum` | rebuild the sound levels `audio-viz` draws from |

`scripts/render-story.mjs <ids> | --family name | --all`

| Flag | Meaning |
|---|---|
| `--sheet file.jpg` | contact sheet, 12 moments per pack; `--at 1,5,9` picks your own |
| `--stills` | `preview.png`, `thumb.jpg`, `storyboard.jpg` in the pack folder |
| `--video` | `showcase/rocket/<id>.mp4` |
| `--jobs 4` | packs in parallel |
| `--missing` | only packs without a video |
| `--cpu` | software renderer: slower, the same pixels on every run |
| `--scale 1.5 --out folder` | draw at 1080 x 1920 and write somewhere else |

`scripts/render-video.mjs page.html`: renders any page that defines `window.renderAt(t)`. Run it without arguments for its flags. `scripts/install.mjs`: see [install-agents.md](install-agents.md). `scripts/qa-video.mjs video.mp4 [--size 1080x1920] [--sheet out.jpg]`: the automatic half of the QA gate.

`CHROME=/path/to/chrome` picks another browser binary.
