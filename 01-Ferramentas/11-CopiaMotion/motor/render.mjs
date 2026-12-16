// Render determinístico do CopiaMotion: cada cena é um <cena>.js na pasta do projeto com window.seek(t).
//   node render.mjs <pasta_projeto> <cena> quadros 0.5 1.2 ...   -> <pasta>/saida/<cena>_NN.jpg
//   node render.mjs <pasta_projeto> <cena> video <dur> [fps] [larg] [alt] -> <pasta>/saida/<cena>_mudo.mp4
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const MOTOR = path.dirname(fileURLToPath(import.meta.url)), CM = path.dirname(MOTOR), RAIZ = path.resolve(CM, '../..');
const puppeteer = (await import(pathToFileURL(path.join(RAIZ, '01-Ferramentas/19-Motor3D/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js')))).default;
const [PROJ, cena, modo, ...args] = process.argv.slice(2);
const P = path.resolve(PROJ);
const cfg = fs.existsSync(path.join(P, 'cenas.json')) ? JSON.parse(fs.readFileSync(path.join(P, 'cenas.json'), 'utf8')) : {};
const [LW, LH] = cfg._formato || [1080, 1920];
const ROTAS = {
  '/m/': MOTOR, '/p/': P, '/three/': path.join(RAIZ, '01-Ferramentas/19-Motor3D/node_modules/three'), '/motor3d/': path.join(RAIZ, '01-Ferramentas/19-Motor3D/src'),
  '/kit/': path.join(RAIZ, '01-Ferramentas/26-Refs-motion/claude-animation-skills/kit/fonts'), '/serif/': path.join(RAIZ, '01-Ferramentas/09-ClaudeMotion/node_modules/@fontsource/instrument-serif/files'),
};
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]); const pre = Object.keys(ROTAS).find((p) => u.startsWith(p));
  const f = pre && path.join(ROTAS[pre], u.slice(pre.length));
  if (!f || !f.startsWith(ROTAS[pre]) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const perfil = path.join(CM, '.tmp', 'chrome');
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, userDataDir: perfil, protocolTimeout: 600000, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-watchdog', '--disable-breakpad', `--disk-cache-dir=${path.join(perfil, 'cache')}`] });
try {
  const page = await browser.newPage(); await page.setViewport({ width: LW, height: LH });
  page.on('pageerror', (e) => console.log('[erro]', e.message)); page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('404')) console.log('[console]', m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/m/index.html?c=${cena}&w=${LW}&h=${LH}`);
  await page.waitForFunction('window.ready === true', { timeout: 90000 });
  const dir = path.join(P, 'saida'); fs.mkdirSync(dir, { recursive: true });
  const quadro = async (t) => { await page.evaluate((t) => window.seek(t), t); return page.screenshot({ type: 'jpeg', quality: 94, optimizeForSpeed: true }); };
  if (modo === 'quadros') {
    let i = 0; for (const a of args) fs.writeFileSync(path.join(dir, `${cena}_${String(i++).padStart(2, '0')}.jpg`), await quadro(Number(a)));
    console.log('quadros', args.length);
  } else {
    const dur = Number(args[0]), fps = Number(args[1] || 60), n = Math.round(dur * fps), saida = path.join(dir, `${cena}_mudo.mp4`);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-vf', 'unsharp=5:5:0.35:5:5:0', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) { if (!ff.stdin.write(await quadro(i / fps))) await new Promise((ok) => ff.stdin.once('drain', ok)); }
    ff.stdin.end(); await new Promise((ok) => ff.on('close', ok)); console.log('vídeo', saida, n);
  }
} finally { await browser.close(); server.close(); }
