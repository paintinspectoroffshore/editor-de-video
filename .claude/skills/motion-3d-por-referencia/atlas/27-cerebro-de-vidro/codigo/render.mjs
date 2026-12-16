// Renderiza a cena three.js com o Chrome sem janela (Windows, macOS ou Linux) e junta com o ffmpeg.
//   node render.mjs at 0.5 2.3       -> quadros avulsos em out/teste/
//   node render.mjs cards            -> um JPG por momento-chave (window.KEYS) em cards/
//   node render.mjs video            -> out/<nome>.mp4 (H.264, yuv420p, +faststart, sem áudio)
//   QUALIDADE=rascunho node render.mjs at 3   -> menos subquadros (iteração rápida)
// Precisa de three + puppeteer-core: rode "npm install" aqui, ou defina NM=caminho/da/node_modules.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const NOME = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).name;
function achaNM() {
  const cand = [process.env.NM, path.join(ROOT, 'node_modules')];
  let d = ROOT; for (let i = 0; i < 9; i++) { cand.push(path.join(d, '01-Ferramentas', '19-Motor3D', 'node_modules')); d = path.dirname(d); }
  return cand.find(p => p && fs.existsSync(path.join(p, 'three')) && fs.existsSync(path.join(p, 'puppeteer-core')));
}
const NM = achaNM();
if (!NM) { console.error('Rode "npm install" nesta pasta (three + puppeteer-core) ou defina NM=caminho/node_modules.'); process.exit(1); }
const puppeteer = createRequire(path.join(NM, 'x.js'))('puppeteer-core');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0]);
  let file = rel.startsWith('/node_modules/') ? path.join(NM, rel.slice(14)) : path.join(ROOT, rel);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const CHROME = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
if (!CHROME) { console.error('Chrome não encontrado. Defina CHROME_PATH.'); process.exit(1); }
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 900000,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-watchdog', '--disable-features=CalculateNativeWinOcclusion'] });
const page = await browser.newPage();
const dim = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'dim.json'), 'utf8'));
await page.setViewport({ width: dim.W, height: dim.H, deviceScaleFactor: 1 });
page.on('console', m => { const t = m.type(); if (t === 'error' || t === 'warning') console.log('[pagina]', m.text()); });
page.on('pageerror', e => console.log('[erro]', e.message));
await page.goto(`http://127.0.0.1:${port}/src/index.html?q=${process.env.QUALIDADE || 'final'}`);
await page.waitForFunction('window.ready === true', { timeout: 300000 });
const grab = async (file, q = 0.95) => fs.writeFileSync(file, Buffer.from(await page.evaluate(qq => window.grab(qq), q), 'base64'));
const mode = process.argv[2] || 'at';
if (mode === 'cards') {
  fs.mkdirSync(path.join(ROOT, 'cards'), { recursive: true });
  for (const k of await page.evaluate(() => window.KEYS)) { await page.evaluate(t => window.renderAt(t), k.t); await grab(path.join(ROOT, 'cards', k.id + '.jpg'), 0.93); console.log('card', k.id, k.t); }
}
if (mode === 'at') {
  const dir = path.join(ROOT, 'out', 'teste'); fs.mkdirSync(dir, { recursive: true });
  for (const a of process.argv.slice(3)) { const t = Number(a), t0 = Date.now(); await page.evaluate(t => window.renderAt(t), t); await grab(path.join(dir, 't' + t.toFixed(2).padStart(5, '0') + '.jpg'), 0.93); console.log('quadro', t, (Date.now() - t0) + 'ms'); }
}
if (mode === 'video') {
  const FPS = await page.evaluate(() => window.FPS), dur = await page.evaluate(() => window.DURATION), n = Math.round(dur * FPS);
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  const out = path.join(ROOT, 'out', NOME + '.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.renderAt(t), i / FPS);
    const b = Buffer.from(await page.evaluate(() => window.grab(0.97)), 'base64');
    if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 24 === 0) console.log('quadro', i, '/', n, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('video', out, n, 'quadros', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await browser.close(); server.close();
