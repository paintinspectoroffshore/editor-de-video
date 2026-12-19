// Prova ao vivo da entrega: emite um link assinado de 15 min (igual ao do e-mail de compra), baixa o ZIP do site
// e confere tamanho e sha256 com o que foi publicado. Nada é comprado; o link e a chave nunca são impressos.
//   node 10-Teste-Venda/baixar_ao_vivo.mjs [--so-inicio]   (--so-inicio: só os primeiros 8 MB, ~30 s)
import {readFileSync} from 'node:fs';
import {createHash, createHmac} from 'node:crypto';

const LOJA = 'D:/PROJETOS/1- Projetos/3- Agentes/14-X-GO BOTS/08-referencia-externa/loja-xgo-agentes/LANDPAGE';
const env = Object.fromEntries(readFileSync(LOJA + '/.env', 'utf8').split(/\r?\n/).map(l => l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/)).filter(Boolean)
  .map(m => [m[1], m[2].trim().replace(/^(['"])(.*)\1$/, '$2')]));
const salt = (env.STORE_DOWNLOAD_SALT || env.LICENSE_SALT || '').trim();
if (salt.length < 16) throw Error('sem STORE_DOWNLOAD_SALT no .env da loja');
const man = JSON.parse(readFileSync(LOJA + '/scripts/large-files.json', 'utf8'))['XGO-Studio.zip'];
const g = {file: 'XGO-Studio.zip', sku: 'x-go-studio', order: 'homologacao-' + Date.now(), expiresAt: Math.floor(Date.now() / 1000) + 900};
const t = createHmac('sha256', 'loja-download-v1|' + salt).update([g.file, g.sku, g.order, g.expiresAt].join('\n')).digest('base64url');
const url = `https://xgoos.com.br/loja/d/${g.file}?o=${g.order}&e=${g.expiresAt}&t=${t}`;
const so = process.argv.includes('--so-inicio');
const s0 = Date.now();
const r = await fetch(url, {headers: {'User-Agent': 'xgo-homologacao'}});
console.log('HTTP', r.status, r.headers.get('content-type'), 'tamanho anunciado', r.headers.get('content-length'));
if (r.status !== 200) process.exit(1);
const h = createHash('sha256'); let n = 0;
const LIM = 8 * 1024 * 1024;
for await (let c of r.body) {
  if (so && n + c.length > LIM) c = c.subarray(0, LIM - n);
  h.update(c); n += c.length;
  if (so && n >= LIM) break;
  if (!so && n % (50 * 1024 * 1024) < c.length) console.log(`  ${(n / 1e6).toFixed(0)} MB…`);
}
const seg = (Date.now() - s0) / 1000;
if (so) {
  const ini = createHash('sha256').update(readFileSync(LOJA + '/loja/d/' + man.chunks[0])).digest('hex');
  console.log(h.digest('hex') === ini ? '✅' : '❌', 'primeiros 8 MB iguais ao publicado', `${seg.toFixed(0)} s`);
  process.exit(0);
}
const ok = n === man.bytes && h.digest('hex') === man.sha256;
console.log(ok ? '✅' : '❌', `ZIP baixado ${n} bytes (esperado ${man.bytes}), sha256 ${ok ? 'confere' : 'DIFERENTE'}, ${(seg / 60).toFixed(1)} min`);
process.exit(ok ? 0 : 1);
