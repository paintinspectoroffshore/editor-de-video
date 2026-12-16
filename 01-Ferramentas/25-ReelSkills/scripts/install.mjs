#!/usr/bin/env node
// Install style packs as agent skills.
//
//   node scripts/install.mjs --target ~/.claude/skills --all
//   node scripts/install.mjs --target ./.claude/skills --only cut-paper,line-graph,ps1-lowpoly
//   node scripts/install.mjs --target ./.claude/skills --family paper-and-print
//   node scripts/install.mjs --target ./skills --all --agents-md ./AGENTS.md     agents without a skills folder
//   add --dry-run to see what would be copied
//
// Always installed next to the styles: the core skills, the style chooser, and reel-skills-kit/ (runtime, renderer, QA check and a working template).
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { ROOT, families, loadPacks, packDir } from '../catalog/index.mjs';

const argv = process.argv.slice(2), has = (n) => argv.includes(n), opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; }, stop = (m) => { console.error(m); process.exit(2); };
const expand = (p) => resolve(p.startsWith('~') ? join(homedir(), p.slice(1)) : p);
if (!opt('--target') || has('--help')) stop('usage: node scripts/install.mjs --target <skills folder> (--all | --only id,id | --family name) [--agents-md AGENTS.md] [--dry-run]');
const target = expand(opt('--target')), dry = has('--dry-run'), all = loadPacks();

let chosen;
if (has('--all')) chosen = all;
else if (opt('--only')) { const ids = opt('--only').split(',').map((s) => s.trim()), unknown = ids.filter((id) => !all.some((p) => p.id === id)); if (unknown.length) stop('unknown style: ' + unknown.join(', ')); chosen = all.filter((p) => ids.includes(p.id)); }
else if (opt('--family')) { if (!families[opt('--family')]) stop('unknown family. Choose from: ' + Object.keys(families).join(', ')); chosen = all.filter((p) => p.family === opt('--family')); }
else stop('choose --all, --only or --family');

const copy = (from, to) => { console.log(`${dry ? 'would copy' : 'copy'}  ${relative(ROOT, from)}  ->  ${to}`); if (!dry) { mkdirSync(dirname(to), { recursive: true }); cpSync(from, to, { recursive: true }); } };
for (const p of chosen) for (const f of ['SKILL.md', 'story.js', 'pack.json', 'preview.png', 'storyboard.jpg', 'spectrum.js']) if (existsSync(join(packDir(p), f))) copy(join(packDir(p), f), join(target, `reel-skills-${p.id}`, f));
for (const c of readdirSync(join(ROOT, 'core'))) copy(join(ROOT, 'core', c), join(target, `reel-skills-${c}`));
copy(join(ROOT, 'router', 'choose-style'), join(target, 'reel-skills-choose-style'));
// the kit keeps the folder layout of the repo, so the paths inside its files stay true
for (const f of ['LICENSE', 'kit/story-kit.js', 'kit/story-3d.js', 'kit/pixel-font.js', 'kit/word-captions.js', 'kit/vendor/three.min.js', 'story/rocket.js', 'scripts/render-video.mjs', 'scripts/qa-video.mjs', 'scripts/lib/chrome.mjs', 'scripts/lib/encode.mjs', 'scripts/lib/sfx.mjs', 'scripts/lib/inspect.mjs', 'template', 'docs/reference.md']) copy(join(ROOT, f), join(target, 'reel-skills-kit', f));

if (opt('--agents-md')) {
  const file = expand(opt('--agents-md')), start = '<!-- reel-skills:start -->', end = '<!-- reel-skills:end -->', at = relative(dirname(file), target).split('\\').join('/') || '.';
  const block = [start, '## reel-skills video styles', '', `Skills live in \`${at}/\`. Before you make a vertical video, read \`reel-skills-choose-style/SKILL.md\` if the user has not chosen a look, then the \`SKILL.md\` of the chosen style, then \`reel-skills-house-rules/SKILL.md\` and \`reel-skills-qa-gate/SKILL.md\`.`, '', ...chosen.map((p) => `- \`reel-skills-${p.id}/SKILL.md\`: ${p.title}. ${p.tagline}`), end].join('\n');
  const body = existsSync(file) ? readFileSync(file, 'utf8') : '', a = body.indexOf(start), b = body.indexOf(end), next = a >= 0 && b > a ? body.slice(0, a) + block + body.slice(b + end.length) : (body ? body.trimEnd() + '\n\n' : '') + block + '\n';
  console.log(`${dry ? 'would write' : 'write'}  ${file}`); if (!dry) writeFileSync(file, next);
}
console.log(`\n${dry ? 'dry run: ' : ''}${chosen.length} style(s), ${readdirSync(join(ROOT, 'core')).length} core skills, the chooser and the kit -> ${target}`);
