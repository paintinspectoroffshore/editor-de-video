// Cópia da ref. 2, 0–6 s: dedo em corte apertando a tecla Return, câmera contínua.
// Mundo = tela em t=1,0 s (medido no quadro da ref.). Câmera: tela = S + z·(mundo − K), K = centro da tesoura.
import { $, clamp, lerp, ease, suave, prog, rnd, chave, legenda, grupos } from '/m/comum.js';

const K = [306, 1152];
const CAM = [[0, 1.15, 351, 1121], [1.0, 1, 306, 1152], [1.15, 1, 306, 1152], [1.6, .6, 256, 1480], [2.55, .62, 262, 1470], [2.95, 1.62, 490, 1170], [3.2, 1.69, 500, 1161], [4.4, 1.8, 504, 1098], [5.4, 1.96, 548, 976], [5.8, 1.78, 700, 1214], [6.2, 1.76, 704, 1222]];
const TIP = [452, 1094];
const KEY = 1088; // topo da tecla (mundo): a ponta do dedo achata aqui
const LEG = grupos([
  [0.00, 1.32, ['Imagine@0 an@0.3 AI@0.45', 'so@0.62 *fast@0.94']],
  [1.32, 2.50, ['that@1.36 the@1.62 *answer@1.74', 'shows@2.02 up@2.34']],
  [2.50, 3.34, ['before@2.52 your@2.86 finger@3.10']],
  [3.34, 4.64, ['leaves@3.36 the@3.66 *button.@3.80']],
  [4.64, 8.60, ['Someone@4.66 just@4.84', '*open-sourced@5.04']],
]);

const DEFS = `<defs>
<linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dce1"/><stop offset=".5" stop-color="#aeb2b9"/><stop offset="1" stop-color="#7d8188"/></linearGradient>
<linearGradient id="aluE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9399"/><stop offset="1" stop-color="#4b4e54"/></linearGradient>
<linearGradient id="dis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a7e85"/><stop offset="1" stop-color="#3c3f45"/></linearGradient>
<linearGradient id="tcap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3c42"/><stop offset="1" stop-color="#1b1c20"/></linearGradient>
<linearGradient id="mad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4127"/><stop offset=".25" stop-color="#4e2f1c"/><stop offset="1" stop-color="#2c1a10"/></linearGradient>
<linearGradient id="pele" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a5524f"/><stop offset=".5" stop-color="#c46f69"/><stop offset="1" stop-color="#b05c57"/></linearGradient>
<radialGradient id="ponta" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3ea"/><stop offset=".45" stop-color="#ffd9cc" stop-opacity=".75"/><stop offset="1" stop-color="#ffcfc0" stop-opacity="0"/></radialGradient>
<pattern id="osso" width="11" height="11" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#d6d0bb"/><circle cx="3" cy="3" r="1.9" fill="#9b988a"/><circle cx="8.5" cy="8.5" r="1.9" fill="#9b988a"/></pattern>
<pattern id="risca" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="9" height="9" fill="#2b2d32"/><rect width="3" height="9" fill="#34373c"/></pattern>
<pattern id="aro" width="7" height="40" patternUnits="userSpaceOnUse"><rect width="7" height="40" fill="#d27d75"/><rect width="3.5" height="40" fill="#f6d9d0"/></pattern>
<linearGradient id="carne" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a4243"/><stop offset=".75" stop-color="#b5585a"/><stop offset="1" stop-color="#cc6f6c"/></linearGradient>
<linearGradient id="roxo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a4de8"/><stop offset="1" stop-color="#7c72ff"/></linearGradient>
<pattern id="led" width="8" height="18" patternUnits="userSpaceOnUse"><rect width="8" height="18" fill="#2a2c31"/><circle cx="4" cy="5" r="2" fill="#e8e8ea"/><circle cx="4" cy="13" r="1.6" fill="#d24a4a"/></pattern>
<filter id="bl8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="bl20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="bl40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="som" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#000" flood-opacity=".55"/></filter>
</defs>`;

// ---------------- peças do mundo
function mesa() {
  let g = `<rect x="-1400" y="1562" width="3900" height="1400" fill="url(#mad)"/><rect x="-1400" y="1560" width="3900" height="6" fill="#86573a" opacity=".7"/>`;
  for (let i = 0; i < 40; i++) { const y = 1580 + rnd(i) * 900; g += `<path d="M-1400 ${y} C-200 ${y + rnd(i + 1) * 14 - 7} 900 ${y + rnd(i + 2) * 12 - 6} 2500 ${y + rnd(i + 3) * 10 - 5}" stroke="${rnd(i + 5) > .5 ? '#2a170c' : '#7a4c2e'}" stroke-width="${1 + rnd(i + 4) * 3.5}" opacity=".45" fill="none"/>`; }
  return g + `<ellipse cx="400" cy="1566" rx="760" ry="26" fill="#000" opacity=".6" filter="url(#bl20)"/>`;
}
function chassi() {
  let bat = ''; for (let y = 1392; y < 1518; y += 7) bat += `<rect x="-400" y="${y}" width="1062" height="1.6" fill="#30333a"/>`;
  let gr = ''; for (let x = 704; x < 958; x += 8.5) gr += `<rect x="${x}" y="1392" width="3.4" height="124" rx="1" fill="#3a3d44"/>`;
  let pcb = ''; [1330, 1336, 1342, 1348, 1356, 1362].forEach((y, i) => { for (let x = -400; x < 960; x += 24 + rnd(i * 50 + x) * 50) pcb += `<rect x="${x}" y="${y}" width="${18 + rnd(x + i) * 60}" height="${i % 2 ? 1.6 : 2.4}" fill="${i % 3 ? '#9a6430' : '#d08a3c'}"/>`; });
  for (let i = 0; i < 26; i++) { const x = -390 + i * 52 + rnd(i) * 14; pcb += `<rect x="${x}" y="1327" width="2" height="${16 + rnd(i + 3) * 22}" fill="#b5762f"/>`; }
  let pads = ''; for (let i = 0; i < 16; i++) { const x = -380 + i * 84 + rnd(i + 40) * 20; pads += `<rect x="${x}" y="${1366 + (i % 2) * 4}" width="15" height="8" fill="#c69256"/>`; }
  const res = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="10" fill="#efe9dc"/><rect x="${x}" y="${y}" width="4" height="10" fill="#b07a45"/><rect x="${x + w - 4}" y="${y}" width="4" height="10" fill="#b07a45"/>`;
  const pecas = res(16, 1307, 22) + res(-70, 1306, 26) + res(568, 1307, 22) + res(620, 1308, 16) + res(790, 1308, 18) + `<rect x="47" y="1303" width="34" height="14" rx="2" fill="#1a1b1e" stroke="#e8e8ea" stroke-width="1.2"/><rect x="666" y="1284" width="40" height="28" rx="2" fill="#1d1e21"/><rect x="716" y="1284" width="40" height="28" rx="2" fill="#1d1e21"/>`;
  let bolas = ''; for (let x = 104; x < 520; x += 20) bolas += `<ellipse cx="${x}" cy="1322" rx="7.4" ry="4.6" fill="#e3e4e7"/><ellipse cx="${x - 1.5}" cy="1320.6" rx="3" ry="1.6" fill="#fff"/>`;
  let die = ''; for (let x = 178; x < 436; x += 5.4) die += `<rect x="${x}" y="1284" width="2.6" height="11" fill="${(x | 0) % 3 ? '#2f7f6d' : '#c7a35a'}"/>`;
  let pts = ''; for (let x = 180; x < 436; x += 10) pts += `<circle cx="${x}" cy="1297.5" r="1.6" fill="#f2f2f2"/>`;
  const vent = (x) => { let v = `<rect x="${x}" y="1281" width="55" height="17" rx="2" fill="#1c1d21"/>`; for (let k = 0; k < 4; k++) v += `<rect x="${x + 5}" y="${1284 + k * 3.6}" width="45" height="1.3" fill="#6d7078"/>`; return v; };
  let tr = ''; for (let k = 0; k < 4; k++) tr += `<path d="M${120 + k * 6} ${1303 + k * 3} L${190 + k * 40} ${1303 + k * 3} L${230 + k * 40} ${1314}" stroke="#c6893c" stroke-width="1.3" fill="none" opacity=".8"/><path d="M${490 - k * 6} ${1303 + k * 3} L${420 - k * 40} ${1303 + k * 3}" stroke="#c6893c" stroke-width="1.3" fill="none" opacity=".8"/>`;
  return `
  <rect x="-400" y="1206" width="1396" height="342" fill="#121316"/>
  <rect x="-400" y="1226" width="878" height="5" fill="#d08a2c"/><path d="M58 1229 L58 1300" stroke="#d08a2c" stroke-width="4"/>
  <rect x="180" y="1206" width="30" height="24" rx="3" fill="#f2e1aa"/>
  <path d="M842 1300 C872 1270 890 1200 915 1150" stroke="#c07a2a" stroke-width="3.5" fill="none"/>
  <rect x="-400" y="1326" width="1360" height="50" fill="#24180f"/>${pcb}${pads}
  <rect x="93" y="1300" width="432" height="17" rx="2" fill="#3c6834"/>${tr}${bolas}
  <rect x="176" y="1282" width="262" height="15" fill="#2a5a50"/>${die}${pts}
  <rect x="96" y="1250" width="424" height="32" rx="6" fill="url(#alu)"/><rect x="96" y="1250" width="424" height="4" rx="2" fill="#f4f5f7" opacity=".9"/>
  ${vent(107)}${vent(452)}
  <text x="306" y="1274" text-anchor="middle" font-family="IN" font-weight="700" font-size="22" letter-spacing="1" fill="#3a3c42">M5</text>
  ${pecas}
  <rect x="-400" y="1386" width="1062" height="135" rx="10" fill="#1f2125"/>${bat}<rect x="-400" y="1386" width="1062" height="3" fill="#3c3f46"/>
  <rect x="698" y="1386" width="266" height="135" rx="6" fill="#18191c"/>${gr}
  <rect x="-400" y="1521" width="1396" height="27" rx="6" fill="url(#aluE)"/><rect x="-400" y="1521" width="1396" height="3" fill="#b8bbc1"/>
  <rect x="960" y="1206" width="30" height="342" fill="url(#aluE)"/>
  <rect x="-200" y="1548" width="120" height="12" rx="4" fill="#0c0c0e"/><rect x="760" y="1548" width="120" height="12" rx="4" fill="#0c0c0e"/>`;
}
function topo(t, desce) {
  let fins = ''; for (let x = 604; x < 770; x += 16) fins += `<rect x="${x}" y="1084" width="8" height="46" rx="2" fill="#c8cbd0"/><rect x="${x}" y="1084" width="3" height="46" fill="#eef0f2" opacity=".6"/>`;
  const verde = prog(t, .95, .12) * (1 - prog(t, 1.55, .2));
  const d = desce, dm = desce * .6;
  return `
  <rect x="-400" y="1188" width="1367" height="18" fill="url(#alu)"/><line x1="-400" x2="967" y1="1197" y2="1197" stroke="#8d9096" stroke-width="1.5" stroke-dasharray="6 5"/>
  <rect x="567" y="1080" width="279" height="122" rx="8" fill="url(#dis)"/>${fins}<ellipse cx="705" cy="1172" rx="96" ry="14" fill="#18191c"/>
  <rect x="92" y="1102" width="26" height="86" rx="5" fill="url(#alu)"/><rect x="92" y="1102" width="7" height="86" fill="#eef0f2" opacity=".5"/>
  <path d="M-160 1124 L-160 1100 Q-160 1092 -152 1092 L68 1092 Q76 1092 76 1100 L76 1124" fill="none" stroke="#2c2e33" stroke-width="12"/>
  <ellipse cx="306" cy="1192" rx="80" ry="18" fill="#3cff9a" opacity="${.85 * verde}" filter="url(#bl8)"/><rect x="270" y="1182" width="72" height="8" rx="3" fill="#7dffbf" opacity="${verde}"/>
  <path d="M223 1188 L252 1136 Q259 ${1124 + dm} 274 ${1124 + dm} L338 ${1124 + dm} Q353 ${1124 + dm} 360 1136 L389 1188 Z" fill="#3a3d44" fill-opacity=".75" stroke="#e6e8eb" stroke-width="7" stroke-linejoin="round"/>
  <path d="M236 1182 L258 1142 L354 1142 L376 1182 Z" fill="#545861" opacity=".5"/>
  <g stroke-linecap="round">
   <path d="M183 1180 L428 ${1112 + dm}" stroke="#3b3e44" stroke-width="14"/><path d="M183 1180 L428 ${1112 + dm}" stroke="#e4e6ea" stroke-width="9"/>
   <path d="M429 1180 L184 ${1112 + dm}" stroke="#3b3e44" stroke-width="14"/><path d="M429 1180 L184 ${1112 + dm}" stroke="#f1f2f4" stroke-width="9"/>
  </g>
  <circle cx="183" cy="1180" r="8" fill="#e8eaee" stroke="#3b3e44" stroke-width="3"/><circle cx="429" cy="1180" r="8" fill="#e8eaee" stroke="#3b3e44" stroke-width="3"/>
  <path d="M166 1188 L166 1172 L180 1172" stroke="#d9dbe0" stroke-width="3.5" fill="none"/><path d="M446 1188 L446 1172 L432 1172" stroke="#d9dbe0" stroke-width="3.5" fill="none"/>
  <g transform="translate(0 ${d})">
   <rect x="287" y="1104" width="40" height="22" rx="3" fill="#25262a"/>
   <path d="M140 1126 L140 1100 Q140 1090 150 1090 L466 1090 Q476 1090 476 1100 L476 1126" fill="none" stroke="#2b2d32" stroke-width="16"/>
   <rect x="140" y="1088" width="336" height="18" rx="8" fill="url(#risca)"/><rect x="150" y="1089" width="316" height="2.5" rx="1" fill="#6d7077"/>
   <rect x="148" y="1112" width="14" height="10" rx="2" fill="#1b1c20"/><rect x="454" y="1112" width="14" height="10" rx="2" fill="#1b1c20"/>
  </g>`;
}
function tampa() {
  return `<g transform="translate(927 1134) rotate(12.6)">
   <rect x="-30" y="-1700" width="60" height="1700" rx="14" fill="#2c2e33"/><rect x="-30" y="-1700" width="14" height="1700" fill="#55585e"/>
   <rect x="-5" y="-1700" width="10" height="1660" fill="url(#led)"/>
  </g><circle cx="927" cy="1134" r="38" fill="#26282c" stroke="#5f6268" stroke-width="5"/><circle cx="927" cy="1134" r="16" fill="#3a3c41"/>`;
}
function dedo(t, z) {
  const lv = ease(prog(t, 3.5, .7)), lx = -95 * lv - 40 * prog(t, 4.2, .8), ly = -215 * lv - 60 * prog(t, 4.2, .8);  // sobe quase reto (medido)
  const F = `translate(${TIP[0] + lx} ${TIP[1] + ly}) rotate(-50) translate(-55 0) scale(.9 1)`;
  const OUT = 'M-170 -1800 L-170 -140 Q-170 30 0 30 Q170 30 170 -140 L170 -1800 Z';
  const IN_ = 'M-146 -1800 L-146 -140 Q-146 6 0 6 Q146 6 146 -140 L146 -1800 Z';
  let cel = '';
  const grupo = (u, v, r, k) => { let g = ''; for (let j = 0; j < k; j++) { const a = j * 2.1, rr = r * (1 - j * .18); g += `<circle cx="${u + Math.cos(a) * r * .55 * j}" cy="${v + Math.sin(a) * r * .55 * j}" r="${rr}" fill="#e9b38d" fill-opacity=".9" stroke="#c4886a" stroke-width="2.2"/>`; } return g; };
  for (let i = 0; i < 46; i++) { const u = -132 + Math.pow(rnd(i + 1), 1.5) * 150, v = -150 - rnd(i + 2) * 1500, r = 11 + rnd(i + 3) * 15; cel += grupo(u, v, r, 1 + (rnd(i + 7) > .6) + (rnd(i + 8) > .85)); }
  for (let i = 0; i < 12; i++) cel += grupo(108 + rnd(i + 60) * 26, -260 - rnd(i + 61) * 1300, 9 + rnd(i + 62) * 7, 1);
  const bpx = Math.max(0, z - 1.25) * 10 + prog(t, 3.6, .7) * 10, esc = 1 - .6 * prog(t, 3.7, .7);
  const brilho = 1 - prog(t, 3.55, .4);
  return `<clipPath id="dc"><path transform="${F}" d="${OUT}"/></clipPath><clipPath id="chao"><rect x="-1400" y="-3000" width="4000" height="${3000 + KEY}"/></clipPath>
   <filter id="dB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${bpx / z}"/><feComponentTransfer><feFuncR type="linear" slope="${esc}"/><feFuncG type="linear" slope="${esc}"/><feFuncB type="linear" slope="${esc}"/></feComponentTransfer></filter>
   <g filter="url(#dB)" opacity="${1 - prog(t, 4.7, .3)}"><g clip-path="url(#chao)" filter="url(#som)"><g transform="${F}">
   <path d="${OUT}" fill="#a9504c"/>
   <path d="M-158 -1800 L-158 -140 Q-158 18 0 18 Q158 18 158 -140 L158 -1800" fill="none" stroke="url(#aro)" stroke-width="22"/>
   <path d="${IN_}" fill="url(#carne)"/>
   <path d="M-134 -1800 L-134 -140 Q-134 -6 0 -6 Q134 -6 134 -140 L134 -1800" fill="none" stroke="#e6a093" stroke-width="12" opacity=".55"/>
   <clipPath id="clipd"><path d="${IN_}"/></clipPath>
   <g clip-path="url(#clipd)">${cel}
    <path d="M8 -1800 L8 -330 Q8 -215 52 -215 Q96 -215 96 -330 L96 -1800 Z" fill="url(#osso)" stroke="#efe6cc" stroke-width="9"/>
    <path d="M8 -1800 L8 -330 Q8 -215 52 -215 Q96 -215 96 -330 L96 -1800" fill="none" stroke="#a7a28f" stroke-width="2" stroke-dasharray="2 5"/>
    <path d="M-60 -1120 L-60 -930" stroke="#d4ccc8" stroke-width="24" stroke-linecap="round" opacity=".85"/>
    <path d="M-104 -1750 L-92 -110" stroke="#8a1f27" stroke-width="4"/><path d="M-90 -1500 L-80 -300" stroke="#a7343a" stroke-width="2" opacity=".6"/>
    <ellipse cx="0" cy="-30" rx="165" ry="120" fill="url(#ponta)" opacity="${.2 + .45 * brilho}"/>
   </g></g>
   <rect x="-1400" y="${KEY - 13}" width="4000" height="13" fill="url(#aro)" clip-path="url(#dc)" opacity="${1 - prog(t, 3.45, .1)}"/></g></g>`;
}

// ---------------- interface (tela)
function cronometro(x, y, v, sub, op, esc = 1) {
  if (op <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${esc})" opacity="${op}"><circle cx="0" cy="0" r="22" fill="none" stroke="#e8e9ec" stroke-width="3.5"/><rect x="-5" y="-33" width="10" height="7" rx="2" fill="#e8e9ec"/><path d="M0 0 L${Math.sin(v * 40) * 14} ${-Math.cos(v * 40) * 14}" stroke="#e8e9ec" stroke-width="3" stroke-linecap="round"/>
   <text x="40" y="20" font-family="MO" font-weight="500" font-size="62" fill="#5ee3a0" letter-spacing="1">${v.toFixed(3)}<tspan font-size="40" dx="22" fill="#a9abb2">s</tspan></text>
   <text x="-2" y="66" font-family="IN" font-weight="500" font-size="30" fill="#a7a9b0">${sub}</text></g>`;
}
function rotulo(x, y, tx, ty, txt, op) {
  if (op <= 0) return '';
  return `<g opacity="${op}"><path d="M${tx} ${ty + 12} L${x} ${y}" stroke="#fff" stroke-width="2" opacity=".9"/><circle cx="${x}" cy="${y}" r="5.5" fill="#fff"/><text x="${tx}" y="${ty}" text-anchor="middle" font-family="IN" font-weight="600" font-size="32" fill="#fff">${txt}</text></g>`;
}
function linhaDados(x, y, w, rot, val, pct, op, nova) {
  if (op <= 0) return '';
  const cor = nova ? '#5ee3a0' : '#f2f3f5';
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:112px;opacity:${op};background:#141518;border:1.5px solid #34363c;border-right:none;border-radius:6px 0 0 0">
   <div style="position:absolute;left:26px;top:12px;font:500 26px MO;color:#8d8f96;letter-spacing:.5px">${rot}</div>
   <div style="position:absolute;left:26px;top:44px;font:700 42px IN;color:#fff">${val}</div>
   <div style="position:absolute;right:44px;top:20px;font:700 62px IN;color:${nova ? '#5ee3a0' : '#fff'}">${pct === null ? '' : Math.round(pct) + '<span style="font:500 32px IN;color:#a9abb2;margin-left:14px">%</span>'}</div>
   <div style="position:absolute;left:0;bottom:-3px;height:6px;width:${(w - 40) * (pct || 0) / 100}px;background:${cor};box-shadow:0 0 ${nova ? 12 : 0}px ${cor}"></div>
   <div style="position:absolute;right:-2px;top:18px;width:14px;height:76px;background:#4fdc8f;box-shadow:0 0 18px #4fdc8f"></div></div>`;
}
const PASSO = (t, a, alvo) => t < a + .04 ? null : alvo * (1 - Math.pow(1 - clamp((t - a) / .3), 3));

function pilha(t) {
  const n = Math.round(clamp((t - 5.42) / .32) * 9);
  if (n <= 0) return '';
  let g = '';
  for (let i = 0; i < n; i++) {
    const y = 1238 - i * 34;
    g += `<polygon points="182,${y} 418,${y} 444,${y - 14} 208,${y - 14}" fill="${i % 2 ? '#c9c5ff' : '#8f86ff'}"/><rect x="182" y="${y}" width="236" height="10" fill="${i % 2 ? '#a8a2ff' : 'url(#roxo)'}"/><polygon points="418,${y} 444,${y - 14} 444,${y - 4} 418,${y + 10}" fill="#3f35b8"/><line x1="186" x2="414" y1="${y + 1}" y2="${y + 1}" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
  }
  const o = prog(t, 5.68, .15);
  if (o > 0) g += `<g opacity="${o}"><polygon points="250,904 360,904 382,890 272,890" fill="#f2f3f5"/><rect x="250" y="904" width="110" height="6" fill="#c9cbd0"/>${[285, 312, 339].map((x) => `<ellipse cx="${x}" cy="897" rx="7" ry="3" fill="#47e39a"/>`).join('')}</g>`;
  return g;
}

window.seek = (t) => {
  const [z, sx, sy] = chave(CAM, t);
  const M = (p) => [sx + z * (p[0] - K[0]), sy + z * (p[1] - K[1])];
  // fundo com bokeh (paralaxe leve)
  const px = (sx - 306) * .15, py = (sy - 1152) * .15;
  $('fundo').innerHTML = `<svg width="1080" height="1920"><defs><radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#20232a"/><stop offset="1" stop-color="#0b0c0f"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#bg)"/>
   <circle cx="${864 + px}" cy="${828 + py}" r="80" fill="#b8733a" opacity=".32" filter="url(#bl40)"/><circle cx="${1040 + px}" cy="${640 + py}" r="60" fill="#a56a37" opacity=".25" filter="url(#bl40)"/>
   <circle cx="${560 + px}" cy="${560 + py}" r="110" fill="#8d98ad" opacity=".12" filter="url(#bl40)"/><circle cx="${150 + px}" cy="${920 + py}" r="90" fill="#8d98ad" opacity=".1" filter="url(#bl40)"/><circle cx="${330 + px}" cy="${760 + py}" r="50" fill="#c07a3e" opacity=".18" filter="url(#bl40)"/></svg>`;
  const desce = t < 3.55 ? 12 : 12 * (1 - ease((t - 3.55) / .25));
  const sai = ease(prog(t, 5.3, .4)), osai = 1 - prog(t, 5.35, .4);
  $('cena').innerHTML = `<svg width="1080" height="1920">${DEFS}<g transform="translate(${sx} ${sy}) scale(${z}) translate(${-K[0]} ${-K[1]})">${mesa()}${chassi()}<g transform="translate(0 ${-sai * 460})" opacity="${osai}">${topo(t, desce)}${dedo(t, z)}${tampa()}</g>${pilha(t)}</g></svg>`;

  // interface
  let svg = '', html = '';
  const cont = clamp(.147 + (t - 1.3) * .3164, 0, .495);
  const [tx, ty] = M(TIP);
  const CR = [[1.2, 527, 697, 1], [1.62, 400, 1180, .86], [2.9, 400, 1180, .86], [3.1, 680, 1530, 1], [6, 680, 1530, 1]];
  const [cx0, cy0, ce] = chave(CR, t), oc = prog(t, .85, .15) * (1 - prog(t, 4.95, .15));
  const [kx, ky] = M([476, 1092]);
  if (t < 1.35) svg += `<path d="M756 790 L528 790 L${tx} ${ty}" stroke="#fff" stroke-width="2" fill="none" opacity="${oc * .9 * (1 - prog(t, 1.25, .1))}"/>`;
  else if (t < 2.95) svg += `<path d="M${cx0 + 10} ${cy0 + 72} L${tx} ${ty}" stroke="#fff" stroke-width="2" opacity="${oc * .8}"/>`;
  else svg += `<path d="M${cx0 - 4} ${cy0 - 40} L${kx} ${ky}" stroke="#fff" stroke-width="2" opacity="${oc * .9}"/><circle cx="${kx}" cy="${ky}" r="5.5" fill="#fff" opacity="${oc}"/><path d="M${cx0 - 4} ${cy0 - 40} L${cx0 + 230} ${cy0 - 40}" stroke="#fff" stroke-width="2" opacity="${oc * .55}"/>`;
  svg += cronometro(cx0, cy0, cont, 'Kev-4B, Apple M5', oc, ce);
  const oS = prog(t, 3.2, .15) * (1 - prog(t, 3.75, .15));
  if (oS > 0) svg += `<g opacity="${oS}"><path d="M${kx} ${ky} L890 870" stroke="#fff" stroke-width="2"/><text x="842" y="858" font-family="IN" font-weight="600" font-size="30" fill="#e8e9ec">still down</text></g>`;
  // rótulos
  const oR = prog(t, .25, .2) * (1 - prog(t, 1.3, .15));
  svg += rotulo(tx, ty + 6, 672, 912, 'Return key', oR);
  const [cx_, cy_] = M([440, 1262]); svg += rotulo(cx_, cy_, 525, 1452, 'Apple M5, running Kev-4B', prog(t, .3, .2) * (1 - prog(t, 1.3, .15)));
  // "return" sobre a tecla depois que o dedo sai
  const oT = prog(t, 4.25, .25) * (1 - prog(t, 5.3, .2));
  if (oT > 0) { const [rx, ry] = M([320, 1088]); svg += `<g opacity="${oT}"><ellipse cx="${rx}" cy="${ry - 60}" rx="${70 * z}" ry="${40 * z}" fill="#cfd6e6" opacity=".22" filter="url(#bl20)"/><text x="${rx}" y="${ry - 100 * z / 1.8}" text-anchor="middle" font-family="IN" font-weight="600" font-size="38" fill="#fff">return</text>${Array.from({ length: 7 }, (_, i) => `<rect x="${rx - 50 + i * 15}" y="${ry - 40 * z / 1.8}" width="6" height="${22 * z / 1.8}" fill="#fff" opacity=".85"/>`).join('')}</g>`; }
  // painel de dados: cada linha entra no seu tempo e a % conta até o valor (medido a 10 quadros/s)
  const oP = 1 - prog(t, 2.92, .1);
  const rows = [['department · choice', 'returns', 47, 1.58, 873], ['escalate · noul', 'yes', 93, 1.78, 750], ['frustration · score', 'Frustrated', 56, 2.08, 627]];
  rows.forEach(([r, v, alvo, a, y], i) => { const nova = i === 2 ? t < 2.6 : t < rows[i + 1][3]; html += linhaDados(121, y, 716, r, v, PASSO(t, a, alvo), prog(t, a, .05) * oP, nova); });
  const oL = prog(t, 5.7, .2);
  if (oL > 0) { const [ax, ay] = M([182, 897]), [bx, by] = M([182, 1100]), [qx, qy] = M([182, 1238]); svg += `<g opacity="${oL}" font-family="IN" font-weight="600" font-size="26" fill="#e8e9ec"><text x="${ax - 150}" y="${ay + 8}">pointer head</text><text x="${bx - 160}" y="${by + 8}">LoRA adapter</text><text x="${qx - 200}" y="${qy + 8}">Qwen3.5-4B-Base</text></g>`; }
  $('ui').innerHTML = `<svg width="1080" height="1920" style="position:absolute">${DEFS}${svg}</svg>` + html;
  $('vin').style.background = 'linear-gradient(rgba(12,13,16,.9) 0,rgba(12,13,16,.6) 12%,rgba(12,13,16,0) 26%)';
  legenda(t, LEG);
};
