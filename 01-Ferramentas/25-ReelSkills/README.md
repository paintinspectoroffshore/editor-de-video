# reel-skills

**66 video styles for AI agents. One short story, told 66 times, so you can see what each style really does.**

Every style pack holds a working 24 second example with sound, the code that draws it, its art direction, a six-scene storyboard, and a `SKILL.md` your agent can read. Free, MIT licensed, no npm packages.

<p align="center"><img src="docs/wall.webp" alt="Twelve styles playing the same second of the rocket story side by side: cut paper, PS1 low-poly, stickman, blueprint, claymation, ink zine, toy bricks, city night, 16-bit pixel art, glossy space, bauhaus, chalkboard" width="100%"></p>

The story is always the same: *how does a rocket reach orbit?* Pad, tanks, lift-off, gravity turn, staging, orbit. Same six lines, same timing, same rocket. Everything else belongs to the style: paper gets scissors and shadows, the chalkboard gets a hand that writes, the PS1 disc gets wobbly polygons and a menu chip.

## Start

```bash
git clone --depth 1 https://github.com/satyaxbt/reel-skills.git && cd reel-skills
npm run play          # opens nothing by itself: go to http://localhost:4173/
```

That page plays any styles you pick side by side, locked to the same second. No install step, just Node 22 or newer.

**Give three looks to your agent:**

```bash
node scripts/install.mjs --target ~/.claude/skills --only cut-paper,line-graph,kinetic-black
```

Then ask: *"Make a 35 second vertical video about why ships float, in the cut paper style."* If you name no style, the chooser skill asks a few questions and shows three candidates. Other agents: [docs/install-agents.md](docs/install-agents.md).

**Make your own video by hand:** copy [template/](template/), write your lines in `brief.js`, draw your scenes in `story.js`, render. It is a complete small video that has nothing to do with rockets. See [docs/make-a-video.md](docs/make-a-video.md).

## What you get

| | |
|---|---|
| [styles/](styles/) | 66 packs in 7 families. Each one: `README.md`, `SKILL.md`, `story.js`, `pack.json`, preview, storyboard |
| [showcase/](showcase/) | the 66 finished videos, the side-by-side page and the live player |
| [story/rocket.js](story/rocket.js) | the master brief: script, timing, facts with sources. Every style follows it |
| [kit/](kit/) | the small runtime the packs share: clock, captions, transitions, sound cues, the rocket's shape in 2D and 3D |
| [template/](template/) | a working starter for your own story |
| [core/](core/), [router/](router/) | skills every video needs: house rules, QA gate, failure log, captions, host in the corner, style chooser |
| [studies/](studies/) | seven longer experiments with other subjects (a pixel engine, a brick rocket that builds itself, a paper collage) |
| [scripts/](scripts/) | render, measure, build, install, validate |

## Gallery

<!-- gallery:start -->
**66 styles, one story.** Every picture is a frame of the same 24 second rocket story, drawn by the code in this repo. Click a picture for the art direction, the storyboard and the video.

### Data & charts (10)

Numbers that move: lines, races, maps, equations, distributions.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/bar-race/"><img src="styles/data-and-charts/bar-race/thumb.jpg" width="150" alt="Bar chart race"></a><br><sub><b>Bar chart race</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/data-3d/"><img src="styles/data-and-charts/data-3d/thumb.jpg" width="150" alt="Data in 3D"></a><br><sub><b>Data in 3D</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/kinetic-black/"><img src="styles/data-and-charts/kinetic-black/thumb.jpg" width="150" alt="Kinetic type on black"></a><br><sub><b>Kinetic type on black</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/line-graph/"><img src="styles/data-and-charts/line-graph/thumb.jpg" width="150" alt="Line graph"></a><br><sub><b>Line graph</b> · shipped</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/map-route/"><img src="styles/data-and-charts/map-route/thumb.jpg" width="150" alt="Map route"></a><br><sub><b>Map route</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/math-manim/"><img src="styles/data-and-charts/math-manim/thumb.jpg" width="150" alt="Math lecture"></a><br><sub><b>Math lecture</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/probability-physics/"><img src="styles/data-and-charts/probability-physics/thumb.jpg" width="150" alt="Probability &amp; physics sim"></a><br><sub><b>Probability &amp; physics sim</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/stat-reveal/"><img src="styles/data-and-charts/stat-reveal/thumb.jpg" width="150" alt="Stat reveal"></a><br><sub><b>Stat reveal</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/timeline-rail/"><img src="styles/data-and-charts/timeline-rail/thumb.jpg" width="150" alt="Timeline rail"></a><br><sub><b>Timeline rail</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/versus/"><img src="styles/data-and-charts/versus/thumb.jpg" width="150" alt="Versus"></a><br><sub><b>Versus</b></sub></td></tr>
</table>

### Paper, print & hand (10)

Things that look cut, inked, chalked or drafted by a person.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/collage-annotated/"><img src="styles/paper-and-print/collage-annotated/thumb.jpg" width="150" alt="Annotated collage"></a><br><sub><b>Annotated collage</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/blueprint/"><img src="styles/paper-and-print/blueprint/thumb.jpg" width="150" alt="Blueprint"></a><br><sub><b>Blueprint</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/boil-line/"><img src="styles/paper-and-print/boil-line/thumb.jpg" width="150" alt="Boiling line"></a><br><sub><b>Boiling line</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/chalkboard/"><img src="styles/paper-and-print/chalkboard/thumb.jpg" width="150" alt="Chalkboard"></a><br><sub><b>Chalkboard</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/cut-paper/"><img src="styles/paper-and-print/cut-paper/thumb.jpg" width="150" alt="Cut paper"></a><br><sub><b>Cut paper</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/ink-zine/"><img src="styles/paper-and-print/ink-zine/thumb.jpg" width="150" alt="Ink zine (riso)"></a><br><sub><b>Ink zine (riso)</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/paper-relief-map/"><img src="styles/paper-and-print/paper-relief-map/thumb.jpg" width="150" alt="Paper relief map"></a><br><sub><b>Paper relief map</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/retro-collage/"><img src="styles/paper-and-print/retro-collage/thumb.jpg" width="150" alt="Retro collage"></a><br><sub><b>Retro collage</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/single-line-art/"><img src="styles/paper-and-print/single-line-art/thumb.jpg" width="150" alt="Single line art"></a><br><sub><b>Single line art</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/vox-editorial/"><img src="styles/paper-and-print/vox-editorial/thumb.jpg" width="150" alt="Vox editorial collage"></a><br><sub><b>Vox editorial collage</b></sub></td></tr>
</table>

### Flat, sticker & explainer (9)

Bold shapes, cartoon logic, fast readable explainers.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/bauhaus-beat/"><img src="styles/flat-and-sticker/bauhaus-beat/thumb.jpg" width="150" alt="Bauhaus beat"></a><br><sub><b>Bauhaus beat</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/cartoon-explainer/"><img src="styles/flat-and-sticker/cartoon-explainer/thumb.jpg" width="150" alt="Cartoon explainer"></a><br><sub><b>Cartoon explainer</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/flat-vector/"><img src="styles/flat-and-sticker/flat-vector/thumb.jpg" width="150" alt="Flat vector"></a><br><sub><b>Flat vector</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/isometric-2-5d/"><img src="styles/flat-and-sticker/isometric-2-5d/thumb.jpg" width="150" alt="Isometric 2.5D"></a><br><sub><b>Isometric 2.5D</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/shape-morph/"><img src="styles/flat-and-sticker/shape-morph/thumb.jpg" width="150" alt="Shape morph"></a><br><sub><b>Shape morph</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/sticker-explainer/"><img src="styles/flat-and-sticker/sticker-explainer/thumb.jpg" width="150" alt="Sticker explainer"></a><br><sub><b>Sticker explainer</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/stickman/"><img src="styles/flat-and-sticker/stickman/thumb.jpg" width="150" alt="Stickman"></a><br><sub><b>Stickman</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/tool-reel-host/"><img src="styles/flat-and-sticker/tool-reel-host/thumb.jpg" width="150" alt="Tool reel with a host"></a><br><sub><b>Tool reel with a host</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/variety-captions/"><img src="styles/flat-and-sticker/variety-captions/thumb.jpg" width="150" alt="Variety-show captions"></a><br><sub><b>Variety-show captions</b></sub></td></tr>
</table>

### Game & retro eras (11)

Pixels, polygons, plastic, tape and phosphor.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/pixel-16bit/"><img src="styles/game-and-retro/pixel-16bit/thumb.jpg" width="150" alt="16-bit pixel art"></a><br><sub><b>16-bit pixel art</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/lego-brick/"><img src="styles/game-and-retro/lego-brick/thumb.jpg" width="150" alt="Brick toy"></a><br><sub><b>Brick toy</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/claymation/"><img src="styles/game-and-retro/claymation/thumb.jpg" width="150" alt="Claymation"></a><br><sub><b>Claymation</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/crt-matrix/"><img src="styles/game-and-retro/crt-matrix/thumb.jpg" width="150" alt="CRT matrix green"></a><br><sub><b>CRT matrix green</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/low-poly-city/"><img src="styles/game-and-retro/low-poly-city/thumb.jpg" width="150" alt="Low-poly city"></a><br><sub><b>Low-poly city</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/pixel-diorama/"><img src="styles/game-and-retro/pixel-diorama/thumb.jpg" width="150" alt="Pixel diorama"></a><br><sub><b>Pixel diorama</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/ps1-lowpoly/"><img src="styles/game-and-retro/ps1-lowpoly/thumb.jpg" width="150" alt="PS1 low-poly"></a><br><sub><b>PS1 low-poly</b> · shipped</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/ps2-y2k/"><img src="styles/game-and-retro/ps2-y2k/thumb.jpg" width="150" alt="PS2 / Y2K chrome"></a><br><sub><b>PS2 / Y2K chrome</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/roblox-blocky/"><img src="styles/game-and-retro/roblox-blocky/thumb.jpg" width="150" alt="Roblox-style 3D"></a><br><sub><b>Roblox-style 3D</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/synthwave-vhs/"><img src="styles/game-and-retro/synthwave-vhs/thumb.jpg" width="150" alt="Synthwave + VHS"></a><br><sub><b>Synthwave + VHS</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/game-story-shorts/"><img src="styles/game-and-retro/game-story-shorts/thumb.jpg" width="150" alt="Voxel game shorts"></a><br><sub><b>Voxel game shorts</b></sub></td></tr>
</table>

### 3D & cinematic (13)

Lit 3D scenes: toon, product, moody, miniature, replay.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/billboard-2-5d/"><img src="styles/3d-and-cinematic/billboard-2-5d/thumb.jpg" width="150" alt="2.5D billboards"></a><br><sub><b>2.5D billboards</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/city-night-glow/"><img src="styles/3d-and-cinematic/city-night-glow/thumb.jpg" width="150" alt="City night glow"></a><br><sub><b>City night glow</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/cutaway-xray/"><img src="styles/3d-and-cinematic/cutaway-xray/thumb.jpg" width="150" alt="Cutaway / X-ray"></a><br><sub><b>Cutaway / X-ray</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/landing-replay/"><img src="styles/3d-and-cinematic/landing-replay/thumb.jpg" width="150" alt="Event replay"></a><br><sub><b>Event replay</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/glossy-space/"><img src="styles/3d-and-cinematic/glossy-space/thumb.jpg" width="150" alt="Glossy space"></a><br><sub><b>Glossy space</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/process-3d-host/"><img src="styles/3d-and-cinematic/process-3d-host/thumb.jpg" width="150" alt="Glowing process + host"></a><br><sub><b>Glowing process + host</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/hero-object-doc/"><img src="styles/3d-and-cinematic/hero-object-doc/thumb.jpg" width="150" alt="Hero object (documentary)"></a><br><sub><b>Hero object (documentary)</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/liminal-horror/"><img src="styles/3d-and-cinematic/liminal-horror/thumb.jpg" width="150" alt="Liminal space"></a><br><sub><b>Liminal space</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/miniature-room/"><img src="styles/3d-and-cinematic/miniature-room/thumb.jpg" width="150" alt="Miniature diorama"></a><br><sub><b>Miniature diorama</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/case-file-moody/"><img src="styles/3d-and-cinematic/case-file-moody/thumb.jpg" width="150" alt="Moody case file"></a><br><sub><b>Moody case file</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/product-spin/"><img src="styles/3d-and-cinematic/product-spin/thumb.jpg" width="150" alt="Product spin"></a><br><sub><b>Product spin</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/terrain-flyover/"><img src="styles/3d-and-cinematic/terrain-flyover/thumb.jpg" width="150" alt="Terrain flyover"></a><br><sub><b>Terrain flyover</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/cartoon-3d/"><img src="styles/3d-and-cinematic/cartoon-3d/thumb.jpg" width="150" alt="Toon 3D"></a><br><sub><b>Toon 3D</b> · shipped</sub></td></tr>
</table>

### UI, type & abstract (9)

Interfaces, HUDs, glass, glitch, particles, logos.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/audio-viz/"><img src="styles/ui-type-abstract/audio-viz/thumb.jpg" width="150" alt="Audio visualiser"></a><br><sub><b>Audio visualiser</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/aurora-glass/"><img src="styles/ui-type-abstract/aurora-glass/thumb.jpg" width="150" alt="Aurora &amp; glass"></a><br><sub><b>Aurora &amp; glass</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/cyber-hud/"><img src="styles/ui-type-abstract/cyber-hud/thumb.jpg" width="150" alt="Cyber HUD"></a><br><sub><b>Cyber HUD</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/glitch-cut/"><img src="styles/ui-type-abstract/glitch-cut/thumb.jpg" width="150" alt="Glitch cut"></a><br><sub><b>Glitch cut</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/glow-particles/"><img src="styles/ui-type-abstract/glow-particles/thumb.jpg" width="150" alt="Glow particles"></a><br><sub><b>Glow particles</b></sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/kinetic-quote/"><img src="styles/ui-type-abstract/kinetic-quote/thumb.jpg" width="150" alt="Kinetic quote"></a><br><sub><b>Kinetic quote</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/liquid-motion/"><img src="styles/ui-type-abstract/liquid-motion/thumb.jpg" width="150" alt="Liquid motion"></a><br><sub><b>Liquid motion</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/logo-reveal/"><img src="styles/ui-type-abstract/logo-reveal/thumb.jpg" width="150" alt="Logo reveal"></a><br><sub><b>Logo reveal</b></sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/ui-launch/"><img src="styles/ui-type-abstract/ui-launch/thumb.jpg" width="150" alt="UI launch"></a><br><sub><b>UI launch</b></sub></td></tr>
</table>

### Pixel, dot & ASCII (4)

Images made of tiny things: pixels, LEDs, characters, code.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/ascii-art/"><img src="styles/pixel-dot-ascii/ascii-art/thumb.jpg" width="150" alt="ASCII art"></a><br><sub><b>ASCII art</b> · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/code-live-split/"><img src="styles/pixel-dot-ascii/code-live-split/thumb.jpg" width="150" alt="Code live split"></a><br><sub><b>Code live split</b> · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/dot-matrix-art/"><img src="styles/pixel-dot-ascii/dot-matrix-art/thumb.jpg" width="150" alt="Dot-matrix art"></a><br><sub><b>Dot-matrix art</b> · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/pixel-science-3d/"><img src="styles/pixel-dot-ascii/pixel-science-3d/thumb.jpg" width="150" alt="Pixel science 3D"></a><br><sub><b>Pixel science 3D</b> · inferred</sub></td></tr>
</table>

<!-- gallery:end -->

More views: [all storyboards on one page](docs/storyboards.md), [gallery with video links](docs/gallery.md), [every style as one image](docs/overview.jpg).

## How honest is it?

- **Every picture here comes out of the code here.** No mock-ups, no generated images, no borrowed footage. (One study, the paper collage, uses AI-generated paper pieces and says so.)
- **showcase** means the rocket story is rendered in this repo and nothing more. **shipped** means the author has also published real videos in that look: three packs. **inferred** means the method was worked out from reference reels: four packs.
- **The sound is synthesised in code and was checked by meter, not by ear**: loudness and peak level are measured for all 66 videos. There is no voice-over.
- The two numbers in the story have [sources](story/rocket.js). Curves in the chart styles are a simplified ascent, not a flight log.
- What was wrong before and what changed, format by format: [docs/audit.md](docs/audit.md).

## Documentation

| Read this | When |
|---|---|
| [Start here](docs/start-here.md) | first visit |
| [Choose a style](docs/choose-a-style.md) | you have a topic and no look |
| [Make a video](docs/make-a-video.md) | you want to build one, by hand or with an agent |
| [Install for agents](docs/install-agents.md) | Claude Code, Codex, Cursor and others |
| [Showcase](showcase/README.md) | how one story became 66 videos, how to compare and re-render them |
| [Architecture](docs/architecture.md) | how the parts fit together |
| [Reference](docs/reference.md) | fields of `pack.json`, options of `RS.define`, commands and flags |
| [Rigging](docs/RIGGING.md) | moving a character built from parts |
| [Audit](docs/audit.md), [provenance](docs/provenance.md), [credits](docs/credits.md) | where things come from and how they were checked |
| [Contributing](CONTRIBUTING.md) | add or improve a style |

Bahasa Indonesia: [README.id.md](README.id.md).

## Requirements

Looking needs nothing but a browser. Installing packs and the local server need [Node.js](https://nodejs.org) 22 or newer. Rendering also needs Chrome or Edge, and [ffmpeg](https://ffmpeg.org). A graphics card makes 3D styles faster; it is not required.

## Licence

[MIT](LICENSE). Third-party parts and the works that inspired a look are listed in [docs/credits.md](docs/credits.md).
