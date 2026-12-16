#!/usr/bin/env node
// Check the whole repo without a browser or ffmpeg. Run it before every commit; CI runs it too.   node scripts/validate.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { createContext, runInContext } from 'node:vm';
import { ROOT, families, loadPacks, packDir } from '../catalog/index.mjs';
import { STUDY, pages } from './lib/pages.mjs';
import { CUES } from './lib/sfx.mjs';
import '../story/rocket.js';

const errors = [], fail = (where, what) => errors.push(`${where}: ${what}`), read = (f) => readFileSync(f, 'utf8'), STORY = globalThis.ROCKET_STORY, packs = loadPacks();
const isText = (v, min = 1) => typeof v === 'string' && v.trim().length >= min, isList = (v, min = 1) => Array.isArray(v) && v.length >= min && v.every((x) => isText(x));

// ---- words that sound like direction and say nothing
const EMPTY = /\b(cinematic (lighting|feel|look|shot)|beautiful|stunning|breathtaking|eye-?catching|visually (appealing|striking|rich)|professional (transitions?|look|quality|lighting)|smooth (animation|transitions?|motion|camera)|high[- ]quality|dynamic (camera|shots?)|make it (pop|cinematic)|amazing|modern feel|sleek)\b/i;
const strings = (v, path = '') => (typeof v === 'string' ? [[path, v]] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => strings(x, path ? `${path}.${k}` : k)) : []);

// ---- pack.json: the fields docs/reference.md describes
const TEXT = ['id', 'family', 'title', 'tagline', 'best', 'avoid', 'cost', 'motion'], LISTS = ['stack', 'alternatives', 'rules', 'pitfalls', 'sources'], OPTIONAL = ['sourceEntry', 'studies'], KNOWN = [...TEXT, ...LISTS, ...OPTIONAL, 'authorTested', 'inferred', 'direction'];
const DIRECTION = ['concept', 'type', 'light', 'material', 'camera', 'transition', 'sound'];
const image = (f) => { const b = readFileSync(f); if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; for (let i = 2; i < b.length; ) { const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + n; } return [0, 0]; };
const hasColour = (src, hex) => { const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), short = [1, 3, 5].every((i) => hex[i] === hex[i + 1]) ? '#' + hex[1] + hex[3] + hex[5] + "'" : null; if (src.includes(hex) || (short && src.includes(short)) || src.replace(/, /g, ',').includes(n.join(','))) return true;
  return [...src.matchAll(/vec3\(([\d.,\s]+)\)/g)].some((m) => { const v = m[1].split(',').map(Number); return v.length === 3 && v.every((x, i) => Math.abs(Math.min(1, x) * 255 - n[i]) < 14); }); };   // shader colours

const seen = new Set(), concepts = new Map();
for (const p of packs) {
  const dir = packDir(p), where = `styles/${p.family}/${p.id}`, d = p.direction || {}; if (seen.has(p.id)) fail(where, 'id is used twice'); seen.add(p.id);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) fail(where, 'id must be lower case words joined by dashes'); if (!existsSync(join(dir, 'pack.json'))) fail(where, 'folder name and id differ');
  for (const k of Object.keys(p)) if (!KNOWN.includes(k)) fail(where, `unknown field "${k}" in pack.json`); for (const k of TEXT) if (!isText(p[k])) fail(where, `"${k}" is missing`); for (const k of LISTS) if (!isList(p[k])) fail(where, `"${k}" must be a list of texts`);
  for (const k of ['authorTested', 'inferred']) if (typeof p[k] !== 'boolean') fail(where, `"${k}" must be true or false`); if (p.rules?.length < 3) fail(where, 'needs at least 3 rules');
  for (const k of DIRECTION) if (!isText(d[k], 8)) fail(where, `direction.${k} is missing`); if (!(d.hero >= 0 && d.hero < STORY.duration)) fail(where, 'direction.hero must be a second of the story');
  if (concepts.has(d.concept)) fail(where, `same concept as ${concepts.get(d.concept)}`); concepts.set(d.concept, p.id);
  if (!(d.palette?.length >= 2)) fail(where, 'direction.palette needs at least 2 colours');
  if (d.scenes?.map((s) => s.beat).join() !== STORY.beats.map((b) => b.id).join()) fail(where, 'direction.scenes must cover the six beats in order'); else d.scenes.forEach((s) => ['shot', 'action', 'camera'].forEach((k) => isText(s[k], 4) || fail(where, `scene ${s.beat}: "${k}" is missing`)));
  for (const [path, s] of strings(p)) if (EMPTY.test(s)) fail(where, `${path} uses an empty phrase: "${s.match(EMPTY)[0]}"`);
  if (p.studies?.some((s) => !STUDY[s])) fail(where, 'names a study that does not exist');

  const missing = ['story.js', 'preview.png', 'thumb.jpg', 'storyboard.jpg'].filter((f) => !existsSync(join(dir, f))); if (missing.length) { fail(where, 'missing ' + missing.join(', ')); continue; }
  if (image(join(dir, 'preview.png')).join('x') !== STORY.size.join('x')) fail(where, 'preview.png must be ' + STORY.size.join('x')); for (const f of ['thumb.jpg', 'storyboard.jpg']) if (!image(join(dir, f))[0]) fail(where, f + ' is not a readable JPEG');
  for (const f of readdirSync(dir)) if (!['pack.json', 'story.js', 'spectrum.js', 'README.md', 'SKILL.md', 'preview.png', 'thumb.jpg', 'storyboard.jpg'].includes(f)) fail(where, `unexpected file ${f}`);
  const video = join(ROOT, 'showcase/rocket', p.id + '.mp4'); if (!existsSync(video) || statSync(video).size < 1e5) fail(where, `showcase/rocket/${p.id}.mp4 is missing`);

  // story.js: load it with a stand-in for the kit and look at what it hands to RS.define
  const src = read(join(dir, 'story.js')); for (const c of d.palette || []) if (!/^#[0-9a-f]{6}$/.test(c.hex) || !isText(c.use)) fail(where, 'a palette entry needs hex (#rrggbb) and use'); else if (!hasColour(src.toLowerCase(), c.hex)) fail(where, `palette colour ${c.hex} (${c.use}) is not used in story.js`);
  if (/Math\.random\(|Date\.now\(|performance\.now\(|new Date\(/.test(src)) fail(where, 'story.js must not use Math.random or the clock');
  let def = null; const any = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : k === Symbol.iterator ? function* () {} : k === 'length' ? 0 : any), apply: () => any, construct: () => any }), RS = new Proxy({ define: (x) => { def = x; }, W: 720, H: 1280 }, { get: (t, k) => (k in t ? t[k] : any) });
  try { const ctx = createContext({ RS, PX: any, console }); ctx.window = ctx; ctx.globalThis = ctx; runInContext(src, ctx, { timeout: 4000 }); } catch (e) { if (e instanceof SyntaxError || e.name === 'SyntaxError') fail(where, 'story.js does not parse: ' + e.message); }
  if (!def && !/RS\.define\(/.test(src)) fail(where, 'story.js does not call RS.define');
  if (def) { if (def.scenes?.length !== STORY.beats.length) fail(where, 'story.js needs six scenes'); const s = def.sound || {}; for (const k of [s.ui, s.cut, s.hit, s.open, s.end, ...(Array.isArray(s.extra) ? s.extra.map((c) => c.k) : [])]) if (typeof k === 'string' && !CUES.includes(k)) fail(where, `unknown sound "${k}"`); if (typeof s.music === 'string' && !CUES.music.includes(s.music)) fail(where, `unknown music "${s.music}"`); }
}

// ---- the brief: what every style has to show
if (STORY.beats.length * STORY.beat !== STORY.duration) fail('story/rocket.js', 'beats and duration do not add up');
for (const b of STORY.beats) { for (const k of ['id', 'name', 'line', 'purpose', 'action']) if (!isText(b[k])) fail('story/rocket.js', `beat ${b.id}: ${k} is missing`); if (!isList(b.mustShow)) fail('story/rocket.js', `beat ${b.id}: mustShow is missing`); }
for (const f of STORY.facts) if (!isText(f.source) || !isText(f.checked)) fail('story/rocket.js', `a fact has no source or date: ${f.claim}`);

// ---- catalogue data
const ids = new Set(packs.map((p) => p.id)), audit = JSON.parse(read(join(ROOT, 'catalog/audit.json'))), qa = JSON.parse(read(join(ROOT, 'catalog/qa.json'))).videos;
for (const id of ids) { if (!isText(audit[id]?.was) || !isText(audit[id]?.now)) fail('catalog/audit.json', `no entry for ${id}`); if (!qa[id]) fail('catalog/qa.json', `${id} has not been measured, run npm run check-videos`); else if (qa[id].verdict.startsWith('fail')) fail('catalog/qa.json', `${id}: ${qa[id].verdict}`); }
for (const id of [...Object.keys(audit), ...Object.keys(qa)]) if (!ids.has(id)) fail('catalog', `${id} is not a pack`);
for (const s of Object.keys(STUDY)) for (const f of [`studies/${s}/index.html`, `studies/videos/${s}.mp4`]) if (!existsSync(join(ROOT, f))) fail('studies', `${f} is missing`);

// ---- skills
const skills = [...packs.map((p) => [`styles/${p.family}/${p.id}/SKILL.md`, `reel-skills-${p.id}`]), ...['core', 'router'].flatMap((r) => readdirSync(join(ROOT, r)).map((n) => [`${r}/${n}/SKILL.md`, `reel-skills-${n}`]))];
for (const [f, name] of skills) { const m = existsSync(join(ROOT, f)) && read(join(ROOT, f)).match(/^---\r?\nname: (.+)\r?\ndescription: (.+)\r?\n---/); if (!m) fail(f, 'front matter must be "name" and a one-line "description"'); else { if (m[1].trim() !== name) fail(f, `name should be ${name}`); if (m[2].length > 1000) fail(f, 'description is longer than 1000 characters'); } }
const chooser = read(join(ROOT, 'router/choose-style/SKILL.md')), named = new Set([...chooser.split('\n').filter((l) => l.startsWith('| ')).join('\n').matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]));
for (const id of named) if (!ids.has(id)) fail('router/choose-style/SKILL.md', `unknown style ${id}`); for (const id of ids) if (!named.has(id)) fail('router/choose-style/SKILL.md', `never suggests ${id}`);

// ---- generated files are up to date
for (const [f, text] of Object.entries(pages())) if (!existsSync(join(ROOT, f)) || read(join(ROOT, f)).replace(/\r\n/g, '\n') !== text) fail(f, 'is out of date, run npm run build');

// ---- every text file: links, private names, attribution, leftovers
const DENY = [/co-authored-by/i, /generated with \[?claude/i, /\bsatya(?!xbt\/reel-skills)/i, /oktav/i, /keluarga[- ]joko/i, /\.env\.local/i, /C:\\\\?Users/i], LEFT = /\b(TODO|FIXME|XXX|lorem ipsum)\b/;
const text = new Set(['.md', '.mjs', '.js', '.json', '.yml', '.html', '.py', '.css']), files = []; const walk = (dir) => { for (const n of readdirSync(dir)) { if (['node_modules', '.git', 'vendor', 'out'].includes(n)) continue; const p = join(dir, n); if (statSync(p).isDirectory()) walk(p); else if (text.has(extname(n))) files.push(p); } }; walk(ROOT);
let links = 0;
for (const f of files) {
  const t = read(f), name = relative(ROOT, f).replace(/\\/g, '/'); if (name !== 'scripts/validate.mjs') { for (const re of DENY) if (re.test(t)) fail(name, `matches the deny-list: ${re}`); if (LEFT.test(t)) fail(name, `has a leftover "${t.match(LEFT)[0]}"`); }
  if (extname(f) !== '.md') continue;
  const prose = t.replace(/```[\s\S]*?```/g, ''), targets = [...prose.matchAll(/\]\(([^)\s]+)\)/g), ...prose.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of targets) { if (/^(https?:|mailto:|#)/.test(raw)) continue; const [path, anchor] = raw.split('#'), to = resolve(dirname(f), decodeURIComponent(path)); links++; if (!existsSync(to)) fail(name, `broken link ${raw}`); else if (anchor && to.endsWith('.md') && !read(to).split('\n').some((l) => /^#+ /.test(l) && l.replace(/^#+ /, '').toLowerCase().replace(/[^\w\- ]/g, '').trim().replace(/ /g, '-') === anchor)) fail(name, `no heading for ${raw}`); }
}

console.log(`${packs.length} styles in ${Object.keys(families).length} families, ${skills.length} skills, ${files.length} text files, ${links} local links`);
for (const e of errors) console.log('FAIL  ' + e); console.log(errors.length ? `\n${errors.length} problem(s)` : 'ok'); process.exit(errors.length ? 1 : 0);
