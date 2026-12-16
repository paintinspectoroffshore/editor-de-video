#!/usr/bin/env node
// Measure the soundtrack of every pack that declares `spectrum: true` and write styles/<family>/<id>/spectrum.js.
// The bars of an audio visualiser have to come from the audio. Run this again after a change to the sound of such a pack.
//   node scripts/build-spectrum.mjs           write        node scripts/build-spectrum.mjs --check      fail when a file is out of date
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadPacks, ROOT } from '../catalog/index.mjs';
import { openPage } from './lib/chrome.mjs';
import { renderCues } from './lib/sfx.mjs';

const FPS = 30, BANDS = 48, WAVE = 64, N = 4096, check = process.argv.includes('--check'), clamp = (x) => Math.min(1, Math.max(0, x)); let bad = 0;
/** power spectrum of N samples (radix-2 FFT, Hann window) */
function power(x) {
  const re = x.map((v, i) => v * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1)))), im = new Float64Array(N);
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) [re[i], re[j]] = [re[j], re[i]]; }
  for (let l = 2; l <= N; l <<= 1) for (let i = 0; i < N; i += l) for (let k = 0; k < l / 2; k++) { const a = (-2 * Math.PI * k) / l, c = Math.cos(a), s = Math.sin(a), p = i + k, q = p + l / 2, r = re[q] * c - im[q] * s, m = re[q] * s + im[q] * c; re[q] = re[p] - r; im[q] = im[p] - m; re[p] += r; im[p] += m; }
  return Float64Array.from({ length: N / 2 }, (_, i) => Math.hypot(re[i], im[i]) / (N / 4));
}
for (const p of loadPacks()) {
  const dir = join(ROOT, 'styles', p.family, p.id), story = join(dir, 'story.js'); if (!existsSync(story) || !/\bspectrum: true\b/.test(readFileSync(story, 'utf8'))) continue;
  const file = join(dir, 'spectrum.js'); if (!existsSync(file) && !check) writeFileSync(file, "window.RS_SPECTRUM = { fps: 30, bands: 48, wave: 64, frames: 1, data: btoa('\\0'.repeat(112)) };\n");
  const tab = await openPage(join(ROOT, 'showcase', 'player.html'), { query: `pack=${p.family}/${p.id}`, gpu: true }), meta = JSON.parse(await tab.evaluate('JSON.stringify(window.SHOWCASE)')); await tab.close();
  const { L, R, sampleRate: sr } = renderCues(meta.cues, meta.duration), mono = Float64Array.from(L, (v, i) => (v + R[i]) / 2), frames = meta.duration * FPS, out = Buffer.alloc(frames * (BANDS + WAVE)), edge = (b) => 40 * (12000 / 40) ** (b / BANDS); let prev = new Float64Array(BANDS);
  for (let f = 0; f < frames; f++) {
    const at = Math.round((f / FPS) * sr), P = power(Float64Array.from({ length: N }, (_, i) => mono[at + i - N / 2] || 0));
    for (let b = 0; b < BANDS; b++) { const a = Math.floor((edge(b) * N) / sr), z = Math.max(a + 1, Math.ceil((edge(b + 1) * N) / sr)); let m = 0; for (let i = a; i < z; i++) m = Math.max(m, P[i]); const v = clamp((20 * Math.log10(m + 1e-6) + 66 + b * 0.35) / 56), s = v > prev[b] ? 0.35 * prev[b] + 0.65 * v : 0.7 * prev[b] + 0.3 * v; prev[b] = s; out[f * (BANDS + WAVE) + b] = Math.round(s * 255); }
    for (let i = 0; i < WAVE; i++) out[f * (BANDS + WAVE) + BANDS + i] = Math.round((clamp((mono[at + i * 12] || 0) * 0.5 + 0.5)) * 255);
  }
  const text = `// Made by scripts/build-spectrum.mjs from the rendered soundtrack of this pack. Do not edit.\nwindow.RS_SPECTRUM = { fps: ${FPS}, bands: ${BANDS}, wave: ${WAVE}, frames: ${frames}, data: '${out.toString('base64')}' };\n`;
  if (check) { const ok = existsSync(file) && readFileSync(file, 'utf8') === text; if (!ok) bad++; console.log((ok ? 'ok    ' : 'STALE ') + p.id); } else { writeFileSync(file, text); console.log('wrote ' + p.id + '/spectrum.js'); }
}
process.exit(bad ? 1 : 0);
