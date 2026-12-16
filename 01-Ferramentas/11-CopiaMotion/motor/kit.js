// KIT do estilo "ref. 2" (diagrama técnico escuro, câmera contínua): peças medidas nas cenas A/B/C, prontas para qualquer tema.
// Cada peça devolve SVG (ou HTML) já posicionado; o tempo t entra para animar. Medidas e tempos: copia/DNA-REF2.md.
import { clamp, lerp, ease, prog, rnd } from '/m/comum.js';

export const COR = { fundo: '#0b0b0c', verde: '#3ddc97', verdeLuz: '#5ee3a0', rosa: '#e65aa8', roxo: '#7c72ff', texto: '#f0f0f2', cinza: '#8d8f96', linha: '#cfd0d4' };

export const FILTROS = `<filter id="kv" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="kp" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="28"/></filter>
<filter id="kb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<pattern id="khc" width="22" height="19" patternUnits="userSpaceOnUse" patternTransform="skewX(-40)"><rect x="4" width="11" height="19" fill="#86878c" opacity=".55"/></pattern>
<pattern id="khv" width="22" height="19" patternUnits="userSpaceOnUse" patternTransform="skewX(-40)"><rect x="4" width="11" height="19" fill="#b8ffdc" opacity=".7"/></pattern>
<pattern id="kmp" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#7a1d52" opacity=".35"/></pattern>`;

// fundo: grade de blocos desfocada (tipo teclado), some para o topo
export function fundoGrade() {
  let g = '';
  for (let r = 0; r < 56; r++) for (let c = 0; c < 14; c++) {
    const y = 300 + r * 29, x = -30 + c * 80, l = 30 + Math.pow(rnd(r * 31 + c), 1.6) * 52;
    const a = clamp((y - 420) / 600) * (.3 + rnd(r + c * 7) * .3);
    g += `<rect x="${x}" y="${y}" width="70" height="20" rx="3" fill="rgb(${l},${l},${l + 2})" opacity="${a.toFixed(2)}"/>`;
  }
  return `<svg width="1080" height="1920"><defs><filter id="kfb"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect width="1080" height="1920" fill="${COR.fundo}"/><g filter="url(#kfb)">${g}</g></svg>`;
}
// fundo: bokeh quente/frio com paralaxe (px, py = deslocamento da câmera * 0,15)
export function fundoBokeh(px = 0, py = 0) {
  const b = [[864, 828, 80, '#b8733a', .32], [1040, 640, 60, '#a56a37', .25], [560, 560, 110, '#8d98ad', .12], [150, 920, 90, '#8d98ad', .1], [330, 760, 50, '#c07a3e', .18]];
  return `<svg width="1080" height="1920"><defs><radialGradient id="kbg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#20232a"/><stop offset="1" stop-color="#0b0c0f"/></radialGradient>${FILTROS}</defs><rect width="1080" height="1920" fill="url(#kbg)"/>${b.map(([x, y, r, c, o]) => `<circle cx="${x + px}" cy="${y + py}" r="${r}" fill="${c}" opacity="${o}" filter="url(#kb)"/>`).join('')}</svg>`;
}
export const VINHETA = 'linear-gradient(#000 0,rgba(0,0,0,.6) 16%,rgba(0,0,0,0) 26%)';

// cronômetro "0.000 s" verde + subtítulo
export function cronometro(x, y, v, sub, op = 1, esc = 1, un = 's') {
  if (op <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${esc})" opacity="${op}"><circle r="22" fill="none" stroke="#e8e9ec" stroke-width="3.5"/><rect x="-5" y="-33" width="10" height="7" rx="2" fill="#e8e9ec"/><path d="M0 0 L${Math.sin(v * 40) * 14} ${-Math.cos(v * 40) * 14}" stroke="#e8e9ec" stroke-width="3" stroke-linecap="round"/>
   <text x="40" y="20" font-family="MO" font-weight="500" font-size="62" fill="${COR.verdeLuz}" letter-spacing="1">${v.toFixed(3).replace('.', ',')}<tspan font-size="40" dx="22" fill="#a9abb2">${un}</tspan></text>
   <text x="-2" y="66" font-family="IN" font-weight="500" font-size="30" fill="#a7a9b0">${sub}</text></g>`;
}
// rótulo com fio fino até um ponto (bolinha na ponta)
export function rotulo(px, py, tx, ty, txt, op = 1, ancora = 'middle') {
  if (op <= 0) return '';
  return `<g opacity="${op}"><path d="M${tx} ${ty + 12} L${px} ${py}" stroke="#fff" stroke-width="2" opacity=".9"/><circle cx="${px}" cy="${py}" r="5.5" fill="#fff"/><text x="${tx}" y="${ty}" text-anchor="${ancora}" font-family="IN" font-weight="600" font-size="32" fill="#fff">${txt}</text></g>`;
}
// painel de dados: entra no tempo a, a % conta até o alvo em 0,3 s; linha mais nova fica verde
export const conta = (t, a, alvo) => t < a + .04 ? null : alvo * (1 - Math.pow(1 - clamp((t - a) / .3), 3));
export function linhaDados(x, y, w, rot, val, pct, op, nova) {
  if (op <= 0) return '';
  const cor = nova ? COR.verdeLuz : '#f2f3f5';
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:112px;opacity:${op};background:#141518;border:1.5px solid #34363c;border-right:none;border-radius:6px 0 0 0">
   <div style="position:absolute;left:26px;top:12px;font:500 26px MO;color:${COR.cinza};letter-spacing:.5px">${rot}</div>
   <div style="position:absolute;left:26px;top:44px;font:700 42px IN;color:#fff">${val}</div>
   <div style="position:absolute;right:44px;top:20px;font:700 62px IN;color:${nova ? COR.verdeLuz : '#fff'}">${pct === null ? '' : Math.round(pct) + '<span style="font:500 32px IN;color:#a9abb2;margin-left:14px">%</span>'}</div>
   <div style="position:absolute;left:0;bottom:-3px;height:6px;width:${(w - 40) * (pct || 0) / 100}px;background:${cor};box-shadow:0 0 ${nova ? 12 : 0}px ${cor}"></div>
   <div style="position:absolute;right:-2px;top:18px;width:14px;height:76px;background:#4fdc8f;box-shadow:0 0 18px #4fdc8f"></div></div>`;
}
// várias linhas de dados empilhadas (cada uma [rótulo, valor, %, tempo]); some em tFim
export function painelDados(t, x, yBase, w, linhas, tFim = 99) {
  const o = 1 - prog(t, tFim, .1);
  return linhas.map(([r, v, alvo, a], i) => linhaDados(x, yBase - i * 123, w, r, v, conta(t, a, alvo), prog(t, a, .05) * o, i === linhas.length - 1 ? t < a + .5 : t < linhas[i + 1][3])).join('');
}
// pilha isométrica de camadas (modelo de IA, rede, servidor): passadas em verde descendo, achata com ach 0..1
export function pilha(t, { x = 270, y = 583, w = 400, n = 10, ach = 0, passada = null, op = 1, rotulo: rot = '', estrela = '✦' } = {}) {
  const passo = lerp(56, 21, ach), h = lerp(19, 9, ach), esp = lerp(6, 3, ach), sk = 17;
  let s = '';
  for (let i = 0; i < n; i++) {
    const yy = y + i * passo, v = passada !== null && Math.abs(i - passada) < 1.5, cor = v ? '#2f9e6c' : '#3a3b3f';
    const pts = `${x + sk},${yy} ${x + w + sk},${yy} ${x + w},${yy + h} ${x},${yy + h}`;
    s += `<g opacity="${op}">${v ? `<polygon points="${pts}" fill="#3dffa0" opacity=".35" filter="url(#kv)"/>` : ''}<polygon points="${pts}" fill="${cor}"/><polygon points="${pts}" fill="url(#${v ? 'khv' : 'khc'})" opacity=".9"/>${i === 0 ? `<polygon points="${x + sk + 30},${yy - 1} ${x + w * .78 + sk},${yy - 1} ${x + w * .78 + sk - 4},${yy + 5} ${x + sk + 26},${yy + 5}" fill="#3fbf85"/>` : ''}<rect x="${x}" y="${yy + h}" width="${w}" height="${esp}" fill="${v ? '#1d6b48' : '#1f2023'}"/></g>`;
  }
  const yb = y + (n - 1) * passo + h + esp + 30;
  if (rot) s += `<text x="${x + 86}" y="${yb + 32}" font-family="IN" font-weight="500" font-size="31" fill="#e6e6ea" opacity="${op}"><tspan fill="#8b7dff">${estrela}</tspan> ${rot}</text>`;
  return s;
}
// caixa isométrica com brilho (produto, agente, serviço)
export function caixa(x, y, txt, op = 1, cor = COR.rosa) {
  return `<g transform="translate(${x} ${y})" opacity="${op}"><ellipse cx="74" cy="80" rx="120" ry="90" fill="${cor}" opacity=".16" filter="url(#kp)"/>
   <polygon points="12,22 136,22 148,8 24,8" fill="#fff" opacity=".35"/><polygon points="12,22 136,22 148,8 24,8" fill="${cor}" opacity=".75"/><polygon points="136,22 148,8 148,120 136,134" fill="#000" opacity=".25"/><polygon points="136,22 148,8 148,120 136,134" fill="${cor}" opacity=".7"/>
   <rect x="12" y="22" width="124" height="112" fill="${cor}"/><rect x="12" y="22" width="124" height="112" fill="url(#kmp)"/><rect x="60" y="28" width="28" height="14" fill="#000" opacity=".3"/>
   <text x="74" y="104" text-anchor="middle" font-family="IN" font-weight="700" font-size="32" fill="#fff">${txt}</text></g>`;
}
// fichas de palavras (tokens) aparecendo uma a uma; a última fica verde
export function fichas(lista, n, x, y, op = 1) {
  let s = '';
  lista.slice(0, n).forEach((p, i) => { const w = 22 + p.length * 19, ult = i === n - 1; s += `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="46" rx="4" fill="${ult ? 'rgba(61,220,151,.15)' : '#0f1012'}" stroke="${ult ? COR.verde : '#55565b'}" stroke-width="2"/><text x="${x + 11}" y="${y + 33}" font-family="MO" font-size="31" fill="#f0f0f2">${p}</text></g>`; x += w + 6; });
  return s;
}
// painel de decisão (sim/não) com controle deslizante verde
export function painelDecisao(t, a, x, y, { titulo = '· não', sim = 'sim', p = 'p(sim)', l1 = 'sim', l2 = 'não', pos = null } = {}) {
  const pn = prog(t, a, .25); if (pn <= 0) return '';
  const k = x + 528 + (pos === null ? 40 * ease(pn) : 260 * clamp(pos));   // pos 0..1 = posição livre do controle (ex.: indeciso)
  return `<g opacity="${pn}" transform="translate(0 ${(1 - ease(pn)) * 30})"><rect x="${x}" y="${y}" width="888" height="160" rx="14" fill="#141517" stroke="#2c2d31" stroke-width="2"/><rect x="${x + 28}" y="${y + 38}" width="80" height="6" rx="3" fill="#3a3b40"/><text x="${x + 120}" y="${y + 48}" font-family="IN" font-weight="500" font-size="26" fill="#8d8e93">${titulo}</text><text x="${x + 28}" y="${y + 110}" font-family="IN" font-weight="700" font-size="40" fill="#fff">${sim}</text><text x="${x + 32 + sim.length * 24}" y="${y + 110}" font-family="IN" font-weight="500" font-size="24" fill="#8d8e93">${p}</text>
   <text x="${x + 368}" y="${y + 60}" font-family="IN" font-weight="500" font-size="28" fill="#e6e6ea">${l1}</text><text x="${x + 368}" y="${y + 112}" font-family="IN" font-weight="500" font-size="28" fill="#8d8e93">${l2}</text>
   <line x1="${x + 548}" x2="${x + 788}" y1="${y + 52}" y2="${y + 52}" stroke="#2f3034" stroke-width="3"/><line x1="${x + 548}" x2="${x + 788}" y1="${y + 104}" y2="${y + 104}" stroke="#2f3034" stroke-width="3"/>
   <line x1="${x + 528}" x2="${k}" y1="${y + 52}" y2="${y + 52}" stroke="${COR.verde}" stroke-width="5" stroke-linecap="round"/><circle cx="${k}" cy="${y + 52}" r="20" fill="${COR.verde}" opacity=".3" filter="url(#kv)"/><circle cx="${k}" cy="${y + 52}" r="8" fill="#e9fff4"/></g>`;
}
// colchete + contador grande "N passes"
export function contador(x, y, n, palavra, op = 1) {
  return op > 0 ? `<text x="${x}" y="${y}" font-family="MO" font-size="56" fill="#fff" opacity="${op}">${n}<tspan dx="20">${palavra}</tspan></text>` : '';
}
