# style-motion — a Claude Code skill for motion graphics in any style

Give Claude a reference image or video, and it makes a motion graphic in that style. AI draws each
scene as **separate transparent layers** on [fal.ai](https://fal.ai); Claude Code animates the layers
**in code** with [Remotion](https://www.remotion.dev). No image-to-video: the art stays consistent,
and every movement is editable and repeatable.

![Three scenes from the example video](examples/tulip-mania/tulip-frames.png)

The example above is a 10.5-second vertical video about Tulip Mania (1637). Its whole fal.ai bill was
**$0.56**: 14 images and 11 background removals. Video: [`examples/tulip-mania/tulip-mania.mp4`](examples/tulip-mania/tulip-mania.mp4).

## How it works

1. **Lock a style.** `learn` turns reference frames into a `style.json`: palette, image prompts,
   layout, ornaments, motion preset and typography. Every scene reuses it, so the look does not drift.
2. **Plan scenes as parts.** One entry per voice-over beat: headline, caption, and the hero, props and
   backdrop that will each become a separate layer.
3. **Generate layers on fal.ai.** A composed plate plus isolated cut-outs per scene
   (`nano-banana/edit` with your style refs, then `birefnet` background removal). Cached and cost-logged.
4. **Animate in code.** A Remotion composition stacks paper, circles, backdrop, hero, props, orbit ring,
   sparkles and type; layers enter on staggered springs, drift for parallax and cross-dissolve.
5. **Render.** QA stills first, then the MP4 in 9x16, 4x5, 1x1 or 16x9.

![Four layouts across formats](examples/layouts.jpg)
*Same scene, different layouts and formats: orbit 9x16, fullbleed 9x16, split 9x16, stack 1x1, split 16x9.*

![Cut-out layers](examples/tulip-mania/cutouts.png)

## Requirements

- [Claude Code](https://claude.com/claude-code)
- A [fal.ai](https://fal.ai) API key (`FAL_KEY`)
- Node 18+ and a Remotion project (`npx create-video@latest`), ffmpeg
- Python 3.9+; `pip install -r requirements.txt` (only `learn` needs OpenCV/NumPy)

Optional: connect fal.ai to Claude Code through its hosted MCP server so Claude can browse models and
run one-off generations while you design a style:

```bash
claude mcp add --transport http fal-ai https://mcp.fal.ai/mcp --header "Authorization: Bearer $FAL_KEY"
```

## Install

```bash
git clone https://github.com/ArtimindStudio/claude-style-motion-skill
mkdir -p your-project/.claude/skills
cp -R claude-style-motion-skill/style-motion your-project/.claude/skills/
cd your-project
export FAL_KEY=...                    # or put FAL_KEY=... in .env
export STYLE_MOTION_REMOTION=my-video # your Remotion project folder (default: remotion_studio)
python .claude/skills/style-motion/scripts/style_motion.py install
python .claude/skills/style-motion/scripts/style_motion.py doctor
```

For a personal install available in every project, copy `style-motion` into `~/.claude/skills/`
instead and run the commands from your project root.

## Use

In Claude Code: `/style-motion a 3-scene short about <topic> in vintage-collage, 9x16`. Or by hand:

```bash
alias sm='python .claude/skills/style-motion/scripts/style_motion.py'
sm learn my-style reference.mp4                 # then edit styles/my-style/style.json
sm new my-video --style my-style --format 9x16 --scenes 3
# fill production_hub/my-video/04_data/style_motion.json
sm assets my-video --scene 1                    # check one scene first
sm assets my-video
sm render my-video --still                      # QA stills
sm render my-video                              # MP4
sm cost my-video                                # fal.ai spend
```

See [`style-motion/SKILL.md`](style-motion/SKILL.md) for the full workflow and
[`style-motion/references/style-authoring.md`](style-motion/references/style-authoring.md) for every
style field. The example plan is in [`examples/tulip-mania/style_motion.json`](examples/tulip-mania/style_motion.json).

## Included styles

| Style | Look |
|---|---|
| `vintage-collage` | copperplate engraving cut-outs, torn antique maps, forest-green and gold circles, mono headline, caption pill |
| `vintage-collage-editorial` | same art with 19th-century editorial type: small-caps plate line, serif headline, italic caption |
| `_template` | blank starting point for your own style |

Use references you have the right to use. Generated images follow fal.ai's and the model provider's terms.

## License

MIT — see [LICENSE](LICENSE). Made by [Artimind Studio](https://aiartimind.com).
