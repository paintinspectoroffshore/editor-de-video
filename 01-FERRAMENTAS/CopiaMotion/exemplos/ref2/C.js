// Cópia da ref. 2, 21,5–24,4 s: pilha de camadas (modelo), passadas em verde, palavras uma a uma, depois a pilha achata ("1 pass").
import { $, clamp, lerp, ease, prog, rnd, legenda, grupos } from '/m/comum.js';

const INI = 21.5;
const LEG = grupos([
  [21.4, 23.26, ['Like@21.5 Jev,@21.75', 'it@22.22 never@22.3 chats.@22.6']],
  [23.26, 24.2, ['It@23.28 only@23.4 *decides:@23.75']],
  [24.5, 26, ['*yes@24.5']],
]);
const TOK = ["I'm", 'sorry', 'to', 'hear', 'that', 'your', 'shoes', 'got', 'late'];

// fundo: barras cinza (tipo equalizador), mais visíveis embaixo
let FUNDO = '';
for (let r = 0; r < 56; r++) for (let c = 0; c < 14; c++) {
  const y = 300 + r * 29, x = -30 + c * 80, l = 30 + Math.pow(rnd(r * 31 + c), 1.6) * 52;
  const a = clamp((y - 420) / 600) * (.3 + rnd(r + c * 7) * .3);
  FUNDO += `<rect x="${x}" y="${y}" width="70" height="20" rx="3" fill="rgb(${l},${l},${l + 2})" opacity="${a.toFixed(2)}"/>`;
}

function laje(x0, y, w, h, esp, verde, topoVerde, op) {
  const sk = 17, cor = verde ? '#2f9e6c' : '#3a3b3f', faixa = verde ? '#7dffc0' : '#8e8f94';
  return `<g opacity="${op}">${verde ? `<polygon points="${x0 + sk},${y} ${x0 + w + sk},${y} ${x0 + w},${y + h} ${x0},${y + h}" fill="#3dffa0" opacity=".35" filter="url(#bv)"/>` : ''}
   <polygon points="${x0 + sk},${y} ${x0 + w + sk},${y} ${x0 + w},${y + h} ${x0},${y + h}" fill="${cor}"/>
   <polygon points="${x0 + sk},${y} ${x0 + w + sk},${y} ${x0 + w},${y + h} ${x0},${y + h}" fill="url(#${verde ? 'hv' : 'hc'})" opacity=".9"/>
   ${topoVerde ? `<polygon points="${x0 + sk + 30},${y - 1} ${x0 + w * .78 + sk},${y - 1} ${x0 + w * .78 + sk - 4},${y + 5} ${x0 + sk + 26},${y + 5}" fill="#3fbf85"/>` : ''}
   <rect x="${x0}" y="${y + h}" width="${w}" height="${esp}" fill="${verde ? '#1d6b48' : '#1f2023'}"/>
   <line x1="${x0 + w * .3}" x2="${x0 + w * .55}" y1="${y + h + esp + 2}" y2="${y + h + esp + 2}" stroke="${faixa}" stroke-width="2" opacity=".6"/></g>`;
}
function cubo(x, y, op) {
  return `<g transform="translate(${x} ${y})" opacity="${op}">
   <ellipse cx="74" cy="80" rx="120" ry="90" fill="#e0489a" opacity=".16" filter="url(#bp)"/>
   <polygon points="12,22 136,22 148,8 24,8" fill="#f58ac6"/><polygon points="136,22 148,8 148,120 136,134" fill="#b8327c"/>
   <rect x="12" y="22" width="124" height="112" fill="#e65aa8"/><rect x="12" y="22" width="124" height="112" fill="url(#mp)"/>
   <rect x="60" y="28" width="28" height="14" fill="#9c2766"/>
   <text x="74" y="104" text-anchor="middle" font-family="IN" font-weight="700" font-size="34" fill="#fff"><tspan font-size="30">⚙</tspan> Jev</text></g>`;
}

window.seek = (tt) => {
  const t = tt + INI;
  const ach = ease(prog(t, 22.9, .35));                      // pilha achata e sobe
  const n = clamp(Math.floor((t - 21.8) * 9) + 1, 0, 9);      // passadas
  const pos = ((t - 21.8) * 9 % 1) * 13 - 2;                  // faixa verde descendo
  const passando = t > 21.8 && t < 22.9;
  const x0 = lerp(270, 270, ach), w = lerp(400, 382, ach), passo = lerp(56, 21, ach), y0 = lerp(583, 600, ach);
  const h = lerp(19, 9, ach), esp = lerp(6, 3, ach);
  let s = `<defs>
   <pattern id="hc" width="22" height="19" patternUnits="userSpaceOnUse" patternTransform="skewX(-40)"><rect width="22" height="19" fill="transparent"/><rect x="4" width="11" height="19" fill="#86878c" opacity=".55"/></pattern>
   <pattern id="hv" width="22" height="19" patternUnits="userSpaceOnUse" patternTransform="skewX(-40)"><rect x="4" width="11" height="19" fill="#b8ffdc" opacity=".7"/></pattern>
   <pattern id="mp" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#7a1d52" opacity=".35"/></pattern>
   <filter id="bv" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="10"/></filter><filter id="bp" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="28"/></filter></defs>`;
  const entra = prog(t, 21.3, .2);
  for (let i = 0; i < 10; i++) {
    const verde = passando && Math.abs(i - pos) < 1.5;
    s += laje(x0, y0 + i * passo, w, h, esp, verde, i === 0, entra);
  }
  if (ach > .5) s += `<polygon points="${x0 + 40},${y0 - 6} ${x0 + w - 60},${y0 - 6} ${x0 + w - 70},${y0 + 4} ${x0 + 30},${y0 + 4}" fill="#3dffa0" opacity="${.35 * ach}" filter="url(#bv)"/>`;
  const yBase = y0 + 9 * passo + h + esp + 30;
  s += `<text x="356" y="${yBase + 32}" font-family="IN" font-weight="500" font-size="31" fill="#e6e6ea" opacity="${entra}"><tspan fill="#8b7dff">✦</tspan> Qwen3.5-4B-Base</text>`;
  // colchete + palavras (só no modo "chat")
  const oc = prog(t, 21.85, .2) * (1 - ach);
  if (oc > 0) {
    s += `<g opacity="${oc}" stroke="#cfd0d4" stroke-width="2" fill="none"><path d="M${x0 + w + 12} ${y0 + 10} L691 ${y0 + 10} L691 1188 L464 1188 L464 1210"/><path d="M248 1250 L248 1119 L262 1119"/></g>
     <text x="713" y="838" font-family="MO" font-size="56" fill="#fff" opacity="${oc}">${n}<tspan dx="20">passes</tspan></text>`;
    let x = 90;
    TOK.slice(0, n).forEach((w_, i) => { const ww = 22 + w_.length * 19; const ult = i === n - 1;
      s += `<g opacity="${oc}"><rect x="${x}" y="1213" width="${ww}" height="46" rx="4" fill="${ult ? 'rgba(61,220,151,.15)' : '#0f1012'}" stroke="${ult ? '#3ddc97' : '#55565b'}" stroke-width="2"/><text x="${x + 11}" y="1246" font-family="MO" font-size="31" fill="#f0f0f2">${w_}</text></g>`; x += ww + 6; });
    s += `<text x="119" y="1313" font-family="IN" font-weight="500" font-size="31" fill="#dcdce0" opacity="${oc}">a chat model: one pass per word</text>`;
  }
  // Jev: cubo rosa + "1 pass"
  const cy = lerp(832, 663, ach);
  s += cubo(86, cy, prog(t, 21.3, .2));
  s += `<text x="100" y="${cy + 180}" font-family="MO" font-size="34" fill="#f0f0f2" opacity="${prog(t, 22.0, .2)}">1 pass</text>`;
  const on = prog(t, 23.25, .25);
  if (on > 0) s += `<g opacity="${on}"><line x1="702" x2="702" y1="678" y2="720" stroke="#fff" stroke-width="2"/><text x="720" y="720" font-family="IN" font-weight="500" font-size="33" fill="#fff">nothing is</text><text x="720" y="760" font-family="IN" font-weight="500" font-size="33" fill="#fff">generated</text><text x="720" y="830" font-family="MO" font-size="34" fill="#f0f0f2">1 pass</text></g>`;
  // ponteiro + painel de decisão (24,1 s+)
  const ph = prog(t, 24.05, .2), pn = prog(t, 24.2, .25);
  if (ph > 0) s += `<g opacity="${ph}"><line x1="${x0 + w + 20}" x2="700" y1="${y0}" y2="${y0}" stroke="#cfd0d4" stroke-width="2"/><text x="712" y="${y0 + 10}" font-family="IN" font-weight="500" font-size="30" fill="#fff">pointer head</text><line x1="248" x2="248" y1="${y0 + 10}" y2="${lerp(y0 + 10, 912, ease(pn))}" stroke="#3ddc97" stroke-width="3"/><line x1="248" x2="${x0}" y1="${y0 + 10}" y2="${y0 + 10}" stroke="#3ddc97" stroke-width="3"/></g>`;
  if (pn > 0) s += `<g opacity="${pn}" transform="translate(0 ${(1 - ease(pn)) * 30})"><rect x="112" y="912" width="888" height="160" rx="14" fill="#141517" stroke="#2c2d31" stroke-width="2"/><rect x="140" y="950" width="80" height="6" rx="3" fill="#3a3b40"/><text x="232" y="960" font-family="IN" font-weight="500" font-size="26" fill="#8d8e93">· noul</text><text x="140" y="1022" font-family="IN" font-weight="700" font-size="40" fill="#fff">yes</text><text x="222" y="1022" font-family="IN" font-weight="500" font-size="24" fill="#8d8e93">p(yes)</text>
   <text x="480" y="972" font-family="IN" font-weight="500" font-size="28" fill="#e6e6ea">yes</text><text x="480" y="1024" font-family="IN" font-weight="500" font-size="28" fill="#8d8e93">no</text>
   <line x1="660" x2="900" y1="964" y2="964" stroke="#2f3034" stroke-width="3"/><line x1="660" x2="900" y1="1016" y2="1016" stroke="#2f3034" stroke-width="3"/><line x1="640" x2="${640 + 40 * ease(pn)}" y1="964" y2="964" stroke="#3ddc97" stroke-width="5" stroke-linecap="round"/><circle cx="${640 + 40 * ease(pn)}" cy="964" r="20" fill="#3ddc97" opacity=".3" filter="url(#bv)"/><circle cx="${640 + 40 * ease(pn)}" cy="964" r="8" fill="#e9fff4"/></g>`;
  $('fundo').innerHTML = `<svg width="1080" height="1920"><defs><filter id="fb"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect width="1080" height="1920" fill="#0b0b0c"/><g filter="url(#fb)">${FUNDO}</g></svg>`;
  $('cena').innerHTML = `<svg width="1080" height="1920">${s}</svg>`;
  $('vin').style.background = 'linear-gradient(#000 0,rgba(0,0,0,.6) 16%,rgba(0,0,0,0) 26%)';
  legenda(t, LEG);
};
