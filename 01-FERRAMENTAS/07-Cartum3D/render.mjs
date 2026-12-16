// node render.mjs <projeto> quadros [t…] [--w=1080] [--saida=dir]
// node render.mjs <projeto> video saida.mp4 [--w=1080] [--fps=30] [--de=s --ate=s]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const ROOT = path.dirname(fileURLToPath(import.meta.url)), NM = path.join(ROOT, '../29-SinalNeon/node_modules');
const puppeteer = (await import('file:///' + createRequire(path.join(NM, 'x.js')).resolve('puppeteer-core').replace(/\\/g, '/'))).default;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const av = process.argv.slice(2), F = Object.fromEntries(av.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [proj, modo, ...resto] = av.filter(a => !a.startsWith('--')), PROJ = path.resolve(proj), W = +(F.w || 1080), H = Math.round(W * 16 / 9), FPS = +(F.fps || 30);
const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]), [b, r] = u.startsWith('/projeto/') ? [PROJ, u.slice(9)] : u.startsWith('/node_modules/') ? [NM, u.slice(14)] : [ROOT, u.slice(1)], f = path.join(b, r);
  if (!(f + path.sep).startsWith(b + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
  rs.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(rs);
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const CH = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).flatMap(d => [path.join(d, 'Google/Chrome/Application/chrome.exe'), path.join(d, 'Microsoft/Edge/Application/msedge.exe')]).find(p => fs.existsSync(p));
const br = await puppeteer.launch({ executablePath: CH, headless: true, protocolTimeout: 600000, args: ['--force_high_performance_gpu', '--ignore-gpu-blocklist', '--enable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-watchdog'] });
const sair = async c => { await br.close().catch(() => { }); srv.close(); process.exit(c); };
const pg = await br.newPage(); let erro = 0;
pg.on('pageerror', e => { erro = 1; console.log('[erro]', e.stack || e); });
pg.on('console', m => { if (['error', 'warn', 'warning'].includes(m.type()) && !/404|GPU stall/.test(m.text())) console.log('[página]', m.text().slice(0, 900)); });
await pg.setViewport({ width: W, height: H }); await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?w=${W}`);
const pronto = () => pg.evaluate(() => !!window.pronto);
for (let i = 0; i < 300 && !erro && !(await pronto()); i++) await new Promise(r => setTimeout(r, 200));
if (erro || !(await pronto())) await sair(1);
const inf = await pg.evaluate(() => ({ d: window.DUR, t: window.TEMPOS, g: window.gpu })), pega = t => pg.evaluate(t => window.foto(t), t).then(b => Buffer.from(b, 'base64'));
console.log(inf.g);
if (modo === 'quadros') {
  const d = path.resolve(F.saida || path.join(PROJ, 'previa/quadros')); fs.mkdirSync(d, { recursive: true });
  for (const t of resto.length ? resto.map(Number) : inf.t) { const a = Date.now(); fs.writeFileSync(path.join(d, `t${t.toFixed(2).padStart(6, '0')}.jpg`), await pega(t)); console.log('quadro', t, Date.now() - a, 'ms'); }
} else {
  const a = Math.round((+F.de || 0) * FPS), z = Math.round((+F.ate || inf.d) * FPS), t0 = Date.now();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=in_range=full:out_color_matrix=bt709:out_range=tv,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', resto[0]], { stdio: ['pipe', 'inherit', 'inherit'] }), fim = new Promise(r => ff.on('close', r));
  for (let i = a; i < z && !erro; i++) { if (!ff.stdin.write(await pega(i / FPS))) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 60 === 59) console.log(i - a + 1, '/', z - a, Math.round((Date.now() - t0) / 1000) + 's'); }
  ff.stdin.end(); if (await fim) erro = 1;
}
await sair(erro);
