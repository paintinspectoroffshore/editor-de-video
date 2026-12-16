#!/usr/bin/env node
// Measure every example video in showcase/rocket/ and write the result to catalog/qa.json, which docs/audit.md is built from.
//   node scripts/check-videos.mjs            all packs        node scripts/check-videos.mjs cut-paper stickman    some
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadPacks } from '../catalog/index.mjs';
import { inspect } from './lib/inspect.mjs';
import '../story/rocket.js';

const FILE = join(ROOT, 'catalog/qa.json'), names = process.argv.slice(2), packs = loadPacks().filter((p) => !names.length || names.includes(p.id)), T = globalThis.ROCKET_STORY.duration;
const old = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')).videos : {}, videos = names.length ? old : {}; let bad = 0; const queue = [...packs];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let p; (p = queue.shift()); ) {
    const f = join(ROOT, 'showcase/rocket', p.id + '.mp4'); if (!existsSync(f)) { bad++; console.log(`FAIL  ${p.id}  no video`); delete videos[p.id]; continue; }
    const { rows, facts } = await inspect(f, { size: globalThis.ROCKET_STORY.size, seconds: [T - 0.1, T + 0.1] }), fail = rows.filter((r) => r.status === 'fail'), warn = rows.filter((r) => r.status === 'warn'), remark = [...fail, ...warn].map((r) => `${r.name}: ${r.detail}`).join('; ');
    const verdict = fail.length ? 'fail: ' + remark : warn.length ? 'pass, remark: ' + remark : 'pass'; if (fail.length) bad++; videos[p.id] = { verdict, ...facts }; console.log(`${fail.length ? 'FAIL' : warn.length ? 'WARN' : 'ok  '}  ${p.id}  ${facts.lufs} LUFS  ${facts.peak} dBTP  ${facts.megabytes} MB  ${remark}`);
  }
}));
writeFileSync(FILE, JSON.stringify({ date: new Date().toISOString().slice(0, 10), videos: Object.fromEntries(Object.entries(videos).sort()) }, null, 1) + '\n');
console.log(`${packs.length - bad}/${packs.length} videos pass`); process.exit(bad ? 1 : 0);
