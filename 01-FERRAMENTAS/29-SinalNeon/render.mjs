// node render.mjs <pasta do projeto> quadros [0.5 2 ...] [--q=rascunho] [--saida=dir]
// node render.mjs <pasta do projeto> video saida.mp4 [--q=rascunho] [--de=s --ate=s]
// node render.mjs <pasta do projeto> determinismo
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url)), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' };
const av = process.argv.slice(2), F = Object.fromEntries(av.filter(a => a.startsWith('--')).map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.join('=') || true]; }));
const [proj, modo, ...resto] = av.filter(a => !a.startsWith('--')), PROJ = path.resolve(proj), RC = JSON.parse(fs.readFileSync(path.join(ROOT, 'identidade/RENDER_CONFIG.json'), 'utf8'));
const nq = F.q || 'final', Q = RC[nq], W = +(F.w || Q.w), H = Math.round(W * 16 / 9), FPS = +(F.fps || Q.fps);

const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]), [b, r] = u.startsWith('/projeto/') ? [PROJ, u.slice(9)] : [ROOT, u.slice(1)], f = path.join(b, r);
  if (!(f + path.sep).startsWith(b + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
  rs.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(rs);
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const dirs = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
const CH = [process.env.CHROME_PATH, ...dirs.map(d => path.join(d, 'Google/Chrome/Application/chrome.exe')), ...dirs.map(d => path.join(d, 'Microsoft/Edge/Application/msedge.exe'))].find(p => p && fs.existsSync(p));
const br = await puppeteer.launch({ executablePath: CH, headless: true, protocolTimeout: 600000, args: [...RC.gpu, '--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-watchdog'] });
const sair = async c => { await br.close().catch(() => { }); srv.close(); process.exit(c); };
const pg = await br.newPage(); let erro = 0;
pg.on('pageerror', e => { erro = 1; console.log('[erro]', e.message || e); });
pg.on('console', m => { if (['error', 'warn', 'warning'].includes(m.type()) && !/404|GPU stall/.test(m.text())) console.log('[página]', m.text().slice(0, 700)); });
await pg.setViewport({ width: W, height: H }); const t0 = Date.now();
await pg.goto(`http://127.0.0.1:${srv.address().port}/src/index.html?q=${nq}&w=${W}&fps=${FPS}`);
for (let i = 0; i < 900 && !erro && !(await pg.evaluate(() => window.ready)); i++) await new Promise(r => setTimeout(r, 200));
if (erro) await sair(1);
const inf = await pg.evaluate(() => ({ g: window.gpuInfo, d: window.DURATION, c: window.CENAS }));
console.log(`pronto em ${((Date.now() - t0) / 1000).toFixed(1)}s · ${W}x${H}@${FPS} · ${inf.d.toFixed(2)}s · ${inf.g}`);
console.log(inf.c.map(c => `${c.id} ${c.ini.toFixed(2)}-${c.fim.toFixed(2)} (${c.tr})`).join(' | '));
const pega = t => pg.evaluate((t, q) => { window.renderAt(t); return window.grab(q); }, t, Q.jpeg).then(b => Buffer.from(b, 'base64'));

if (modo === 'quadros') {
  const d = path.resolve(F.saida || path.join(PROJ, 'previa/quadros')); fs.mkdirSync(d, { recursive: true });
  const ts = resto.length ? resto.map(Number) : inf.c.map(c => c.ini + (c.fim - c.ini) * .62);
  for (const t of ts) { const a = Date.now(); fs.writeFileSync(path.join(d, `t${t.toFixed(2).padStart(6, '0')}.jpg`), await pega(t)); console.log('quadro', t.toFixed(2), Date.now() - a, 'ms'); }
}
if (modo === 'determinismo') { // vai e volta no tempo: o mesmo instante tem que dar o mesmo quadro (tolerância: arredondamento da GPU)
  const ts = [.13, .41, .77, .93, .55].map(f => Math.round(f * inf.d * FPS) / FPS), r = await pg.evaluate(ts => {
    const c = document.getElementById('tela'), k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const g = k.getContext('2d', { willReadFrequently: true });
    const p = t => { window.renderAt(t); g.drawImage(c, 0, 0); return g.getImageData(0, 0, k.width, k.height).data; }, A = ts.map(p), B = [...ts].reverse().map(p).reverse();
    return A.map((a, i) => { let m = 0, n = 0; for (let j = 0; j < a.length; j++) { const d = Math.abs(a[j] - B[i][j]); if (d > m) m = d; if (d > 2) n++; } return { t: ts[i], max: m, pct: 100 * n / a.length }; }); }, ts);
  for (const x of r) console.log(`t=${x.t.toFixed(2)} diferença máx ${x.max}/255 · ${x.pct.toFixed(4)}% dos valores acima de 2`);
  const ruim = r.filter(x => x.pct > .02); console.log(ruim.length ? 'REPROVADO' : 'determinismo ok (5/5)'); if (ruim.length) erro = 1;
}
if (modo === 'video') {
  const de = Math.round((F.de || 0) * FPS), ate = Math.round((F.ate || inf.d) * FPS), tv = Date.now();
  const vf = 'scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv';
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', vf, '-c:v', 'libx264', '-crf', String(Q.crf), '-preset', Q.preset, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', resto[0]], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fim = new Promise(r => ff.on('close', r));
  for (let i = de; i < ate && !erro; i++) {
    if (!ff.stdin.write(await pega(i / FPS))) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - de + 1) % (FPS * 2) === 0) { const s = (Date.now() - tv) / 1000; console.log(`${i - de + 1}/${ate - de} · ${s.toFixed(0)}s · faltam ~${((ate - i) * s / (i - de + 1)).toFixed(0)}s`); }
  }
  ff.stdin.end(); if (await fim) erro = 1; console.log('vídeo', resto[0], ((Date.now() - tv) / 1000).toFixed(0) + 's');
}
await sair(erro);
