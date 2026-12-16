#!/usr/bin/env node
// Write every generated file: the README.md and SKILL.md of each pack, the gallery in README.md, docs/gallery.md, docs/storyboards.md,
// docs/provenance.md, docs/audit.md and showcase/styles.js. The source is styles/*/*/pack.json, story/rocket.js and catalog/.
//
//   node scripts/build.mjs               write what changed
//   node scripts/build.mjs --images      also docs/overview.jpg (one still per style) and docs/wall.webp (12 styles playing side by side). Needs ffmpeg
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadPacks, packDir } from '../catalog/index.mjs';
import { ffmpeg, sheet } from './lib/encode.mjs';
import { pages } from './lib/pages.mjs';

let changed = 0; const all = Object.entries(pages());
for (const [file, text] of all) { const f = join(ROOT, file); if (existsSync(f) && readFileSync(f, 'utf8').replace(/\r\n/g, '\n') === text) continue; writeFileSync(f, text); changed++; }
console.log(`${all.length} generated files, ${changed} updated`);

if (process.argv.includes('--images')) {
  sheet(loadPacks().map((p) => join(packDir(p), 'preview.png')), join(ROOT, 'docs/overview.jpg'), { cols: 13, cell: [150, 268], gap: 6 });
  // twelve looks that are far apart, all at the same second of the story
  const WALL = ['cut-paper', 'ps1-lowpoly', 'stickman', 'blueprint', 'claymation', 'ink-zine', 'lego-brick', 'city-night-glow', 'pixel-16bit', 'glossy-space', 'bauhaus-beat', 'chalkboard'], w = 150, h = 266;
  const pos = WALL.map((_, i) => `${(i % 6) * (w + 4)}_${Math.floor(i / 6) * (h + 4)}`).join('|');
  ffmpeg([...WALL.flatMap((id) => ['-i', join(ROOT, 'showcase/rocket', id + '.mp4')]), '-filter_complex', `${WALL.map((_, i) => `[${i}:v]fps=8,scale=${w}:${h}:flags=lanczos[v${i}]`).join(';')};${WALL.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${WALL.length}:layout=${pos}:fill=0x111318`, '-an', '-c:v', 'libwebp_anim', '-quality', '36', '-compression_level', '6', '-loop', '0', join(ROOT, 'docs/wall.webp')]);
  console.log('wrote docs/overview.jpg and docs/wall.webp');
}
