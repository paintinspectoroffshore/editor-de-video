// Motor MotionForge do X-GO Studio: renderiza uma cena HTML+GSAP (formato motionforge/HyperFrames) para MP4.
// Sem CLI do HyperFrames: abre a cena num Chrome headless, dá seek na timeline pausada quadro a quadro
// (window.__timelines.main + evento "hf-seek" que o mf-three.js escuta), tira o print e manda ao ffmpeg.
//
// Uso:
//   node render.mjs preparar <pasta_cena>                       copia assets (gsap, three, fontes, base.css, runtime)
//   node render.mjs video    <pasta_cena> <saida.mp4> [--fps 30] [--audio a.mp3]
//   node render.mjs quadros  <pasta_cena> <pasta_saida> 0.5,2,4  um JPG por instante (prévia/mosaico)
// A pasta da cena precisa ter index.html (copiado de estilos/<slug>/ e editado). Tudo em função do tempo.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const NM = path.join(AQUI, 'node_modules');
const [cmd, cenaArg, ...resto] = process.argv.slice(2);
if (!cmd || !cenaArg) { console.error('uso: node render.mjs preparar|video|quadros <pasta_cena> ...'); process.exit(1); }
const CENA = path.resolve(cenaArg);
const opt = (k, d) => { const i = resto.indexOf(k); return i >= 0 ? resto[i + 1] : d; };

// ---------- 1. assets da cena (cópias reproduzíveis, não versionar) ----------
function preparar() {
  const html = fs.readFileSync(path.join(CENA, 'index.html'), 'utf8');
  const A = path.join(CENA, 'assets'), V = path.join(A, 'vendor'), F = path.join(A, 'fonts');
  for (const d of [A, V, F]) fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(AQUI, 'motor', 'base.css'), path.join(A, 'base.css'));
  fs.copyFileSync(path.join(AQUI, 'motor', 'mf-runtime.js'), path.join(A, 'mf-runtime.js'));
  fs.copyFileSync(path.join(NM, 'gsap', 'dist', 'gsap.min.js'), path.join(V, 'gsap.min.js'));
  if (html.includes('three')) {
    fs.copyFileSync(path.join(AQUI, 'motor', 'mf-three.js'), path.join(V, 'mf-three.js'));
    fs.copyFileSync(path.join(NM, 'three', 'build', 'three.module.js'), path.join(V, 'three.module.min.js'));
    fs.copyFileSync(path.join(NM, 'three', 'build', 'three.core.js'), path.join(V, 'three.core.js'));
    fs.cpSync(path.join(NM, 'three', 'examples', 'jsm'), path.join(V, 'three-addons'), { recursive: true });
  }
  // fontes citadas no html e no base.css: <familia>-<subset>-<peso>-<estilo>.woff2 → @fontsource/<familia>/files/
  const css = fs.readFileSync(path.join(A, 'base.css'), 'utf8');
  const nomes = new Set([...(html + css).matchAll(/fonts\/([a-z0-9-]+\.woff2)/g)].map(m => m[1]));
  let faltam = 0;
  for (const n of nomes) {
    const fam = n.replace(/-(latin|latin-ext|cyrillic|cyrillic-ext|greek|greek-ext|vietnamese)-\d+-(normal|italic)\.woff2$/, '');
    const src = path.join(NM, '@fontsource', fam, 'files', n);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(F, n)); else { faltam++; console.warn('⚠️ fonte ausente:', n); }
  }
  console.log(`assets prontos (${nomes.size - faltam}/${nomes.size} fontes)`);
}

// ---------- 2. servidor local + navegador ----------
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp4': 'video/mp4', '.webp': 'image/webp' };
async function abrir() {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
    const p = path.join(CENA, rel);
    if (!p.startsWith(CENA) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const WIN = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
  const CHROME = [process.env.CHROME_PATH, ...WIN.map(d => path.join(d, 'Google', 'Chrome', 'Application', 'chrome.exe')),
    ...WIN.map(d => path.join(d, 'Microsoft', 'Edge', 'Application', 'msedge.exe')), '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
  if (!CHROME) { console.error('Chrome/Edge não encontrado (defina CHROME_PATH).'); process.exit(1); }
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 600000,
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-watchdog', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage();
  page.on('console', m => { if (['error', 'warn', 'warning'].includes(m.type())) console.log('[página]', m.text()); });
  page.on('pageerror', e => console.log('[erro na página]', e.message));
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html`, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => window.__timelines && Object.keys(window.__timelines).length > 0, { timeout: 60000 });
  const info = await page.evaluate(() => {
    const root = document.querySelector('[data-composition-id]');
    const tl = window.__timelines.main || Object.values(window.__timelines)[0];
    return { dur: Number(root?.dataset.duration) || tl.duration(), w: Number(root?.dataset.width) || 1080, h: Number(root?.dataset.height) || 1920 };
  });
  await page.setViewport({ width: info.w, height: info.h, deviceScaleFactor: 1 });
  const fechar = async () => { await browser.close().catch(() => {}); server.close(); };
  return { page, info, fechar };
}

// seek determinístico: timeline GSAP + clipes por data-start/duration + evento hf-seek (cenas three.js)
async function irPara(page, t) {
  await page.evaluate(async (t) => {
    const tl = window.__timelines.main || Object.values(window.__timelines)[0];
    tl.seek(t, false);
    for (const el of document.querySelectorAll('.clip[data-start]')) {
      const s = Number(el.dataset.start) || 0, d = Number(el.dataset.duration);
      el.style.visibility = t >= s && (!d || t < s + d) ? '' : 'hidden';
    }
    const esperas = [];
    window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t, waitUntil: (p) => esperas.push(p) } }));
    await Promise.all(esperas);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, t);
}

async function video(saida, fps, audio) {
  const { page, info, fechar } = await abrir();
  const n = Math.round(info.dur * fps);
  const args = ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  if (audio) args.push('-i', audio, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-aac_coder', 'twoloop', '-b:a', '192k', '-shortest');
  args.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', saida);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await irPara(page, i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 30 === 0) process.stdout.write(`\r  quadro ${i}/${n}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await fechar();
  console.log(`\r  ${n} quadros em ${((Date.now() - t0) / 1000).toFixed(1)}s → ${saida}`);
}

async function quadros(pasta, tempos) {
  fs.mkdirSync(pasta, { recursive: true });
  const { page, fechar } = await abrir();
  for (const [i, t] of tempos.entries()) {
    await irPara(page, t);
    await page.screenshot({ path: path.join(pasta, `q${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 88 });
  }
  await fechar();
  console.log(`${tempos.length} quadros em ${pasta}`);
}

if (cmd === 'preparar') preparar();
else if (cmd === 'video') { preparar(); await video(path.resolve(resto[0]), Number(opt('--fps', 30)), opt('--audio')); }
else if (cmd === 'quadros') { preparar(); await quadros(path.resolve(resto[0]), resto[1].split(',').map(Number)); }
else { console.error('comando desconhecido:', cmd); process.exit(1); }
