# Showcase: one story, 66 styles

A style is easier to judge when the subject stays the same. So every pack tells the same story, and only the style changes.

- **[rocket/](rocket/)** holds the finished videos: 720 x 1280, 30 fps, 24 seconds, with sound. One per pack, named after its id.
- **[index.html](index.html)** plays any set of styles side by side, locked to the same second. Open it from disk or run `npm run play`. Click a video to hear it, use the six beat buttons to jump, or pick a whole family. The address bar remembers your selection, so you can send a link.
- **[player.html](player.html)** draws one style live from its code: `player.html?pack=paper-and-print/cut-paper&play`.
- All storyboards as still pictures: [docs/storyboards.md](../docs/storyboards.md).

## The master brief

[`story/rocket.js`](../story/rocket.js) is the single source of truth. It fixes what may not change:

| Beat | Line | Must be on screen |
|---|---|---|
| On the pad | How does a rocket reach *orbit?* | the whole rocket, upright, on a pad; the question |
| Inside the tanks | About *90%* of its weight is fuel and oxygen. | two tanks, one warm, one cool; the number 90% |
| Lift-off | Gas blasts *down,* so the rocket goes up. | exhaust going down, rocket going up |
| The gravity turn | Then it tips over, to race *sideways.* | the rocket tilting, its curved path |
| Staging | Tank empty? *Drop it.* Lighter is faster. | the lower stage falling away, the second engine lighting |
| Orbit | At *7.8 km/s,* it falls around the Earth. | the Earth, the path, the upper stage going around, 7.8 km/s |

It also fixes the hero (a stubby two-stage rocket: white hull, red nose and fins, one round window on the upper stage, a band on the lower one), the marks inside each beat (ignition at 0.35 s, lift-off at 0.9 s, separation at 1.2 s, second engine at 2.0 s), the facts with their sources, and the list of simplifications.

## What each style decides

Everything you can see or hear. It is written down in the `direction` part of the pack's `pack.json` and shown in its `README.md`:

1. **Concept**: the idea that only works in this style. The chalkboard solves an equation; the cyber HUD finds a target; the bar race lets fuel and speed compete.
2. **Palette** with the job of each colour, **type**, **light**, **material**, **camera**, **transition**, **sound**.
3. **Six scenes**, each with shot, action and camera.

The hero may be rebuilt in bricks, clay, letters or dots, but it keeps its parts, so you always recognise it.

## Render it again

```bash
node scripts/render-story.mjs cut-paper --sheet out/look.jpg      # 12 moments on one sheet: look here first
node scripts/render-story.mjs cut-paper --stills --video          # preview, thumbnail, storyboard and video
node scripts/render-story.mjs --family game-and-retro --video     # one family
npm run videos                                                    # all 66 (about 40 minutes on a laptop with a GTX 1650)
npm run check-videos                                              # measure them, write catalog/qa.json
```

## Notes

- **Sound** is built by a small offline synth ([scripts/lib/sfx.mjs](../scripts/lib/sfx.mjs)) from one cue sheet that each style voices in its own way. Loudness and peak were measured on every file; nobody has signed them off by ear.
- **There is no voice.** The captions are timed by word length. With a voice track you would put its word times into the brief.
- **Pixels can differ by a hair** between two runs on a graphics card, because the card rounds blends differently. Add `--cpu` for the software renderer.
- **Characters are dummies** made for this repo. No real person, brand, logo or game asset appears. "Roblox-style" and "PS1" describe a look.
