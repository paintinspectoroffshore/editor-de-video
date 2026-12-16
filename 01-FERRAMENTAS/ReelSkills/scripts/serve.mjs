#!/usr/bin/env node
// A local web server for the player and the comparison page. Only this computer can reach it.   npm run play   [--port 4173]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = normalize(join(fileURLToPath(new URL('.', import.meta.url)), '..')), i = process.argv.indexOf('--port'), port = i > 0 ? +process.argv[i + 1] : 4173;
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.md': 'text/plain; charset=utf-8' };
createServer((req, res) => {
  let path; try { path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname))); } catch { path = ''; }
  if (path === ROOT || path === ROOT + sep) { res.writeHead(302, { location: '/showcase/' }); return res.end(); } if (path.endsWith(sep)) path += 'index.html';
  if (!path.startsWith(ROOT) || path.includes(sep + '.') || !existsSync(path) || !statSync(path).isFile()) { res.writeHead(404); return res.end('not found'); }
  const size = statSync(path).size, head = { 'content-type': TYPE[extname(path)] || 'application/octet-stream', 'accept-ranges': 'bytes', 'cache-control': 'no-cache' }, m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');   // ranges: browsers need them to seek in a video
  if (!m) { res.writeHead(200, { ...head, 'content-length': size }); return createReadStream(path).pipe(res); }
  const a = m[1] ? +m[1] : Math.max(0, size - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1; if (a > b) { res.writeHead(416, { 'content-range': `bytes */${size}` }); return res.end(); }
  res.writeHead(206, { ...head, 'content-range': `bytes ${a}-${b}/${size}`, 'content-length': b - a + 1 }); createReadStream(path, { start: a, end: b }).pipe(res);
}).on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `port ${port} is in use, try --port ${port + 1}` : e.message); process.exit(1); })
  .listen(port, '127.0.0.1', () => console.log(`compare the styles:  http://localhost:${port}/showcase/\none style, live:     http://localhost:${port}/showcase/player.html?pack=paper-and-print/cut-paper&play\nCtrl+C stops it.`));
