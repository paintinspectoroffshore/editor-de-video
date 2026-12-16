// "Agente de IA por dentro" — mundo próprio: robô estagiário numa oficina à noite, cabeça em corte.
// Linguagem do 115 (câmera contínua, corte transversal, fio fino + rótulo, legenda); objetos desenhados do zero.
import { $, clamp, lerp, ease, prog, chave, legenda, grupos } from '/m/comum.js';
import { COR, FILTROS, VINHETA } from '/m/kit.js';

const LEG = grupos([
  [0, 1.8, ['Quando@0 um@.21 *agente@.3', 'de@.64 IA@.73 trabalha@.97 sozinho,@1.36']],
  [1.8, 2.8, ['o@1.82 que@1.88 acontece@1.97', 'lá@2.34 *dentro?@2.46']],
  [2.8, 4.18, ['No@2.83 meio,@3.02', 'o@3.45 *cérebro:@3.58']],
  [4.18, 6.1, ['um@4.2 modelo@4.29 que@4.69 só@4.81', 'prevê@4.96 a@5.26 próxima@5.38 *palavra.@5.69']],
  [6.1, 7.35, ['Em@6.17 volta,@6.47', 'um@6.9 *loop:@7.0']],
  [7.35, 9.1, ['pensa,@7.38 age,@7.91', 'confere@8.42 o@8.58 resultado.@8.62']],
  [9.1, 9.75, ['E@9.14 *repete.@9.22']],
  [9.75, 11.3, ['Pra@9.77 agir,@10.01', 'usa@10.43 *ferramentas:@10.62']],
  [11.3, 12.85, ['busca,@11.37 código,@11.83', '*API.@12.36']],
  [12.85, 14.8, ['Pra@12.87 lembrar,@13.05 consulta@13.52', 'uma@13.88 *memória@14.0 longa,@14.31']],
  [14.8, 15.7, ['fora@14.88 da@15.06', 'conversa.@15.15']],
  [15.7, 17.55, ['Moral:@15.73 o@16.34 modelo@16.58', 'é@16.86 o@16.98 *cérebro.@17.1']],
  [17.55, 18.8, ['O@17.59 agente@17.71', 'é@18.17 o@18.23 *loop.@18.29']],
  [18.8, 20.95, ['Você@18.83 deixaria@19.05 um@19.41 agente@19.5', 'responder@19.95 seus@20.29 *e-mails?@20.44']],
  [20.95, 21.95, ['Meu@20.97 nome@21.15 é@21.26', '*Well@21.34 Machado@21.47']],
  [21.95, 23.6, ['e,@21.97 se@22.13 você@22.2 gosta@22.42', 'de@22.63 evoluir@22.71 e@23.02 aprender,@23.07']],
  [23.6, 24.7, ['me@23.66 *segue@23.87', 'porque@24.02 todo@24.3 dia@24.52']],
  [24.7, 30, ['tem@24.73 algo@24.86 novo@24.99', 'por@25.2 aqui.@25.28']],
]);

const P = Math.PI, E = (v) => ease(clamp(v)), h = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const CAM = [[0, .42, 1500, 1900], [1.7, .45, 1500, 1850], [2.2, .6, 1500, 1450], [2.85, 1.35, 1500, 1400], [4.3, 1.28, 1560, 1420], [4.85, 1.1, 1650, 1480], [6.0, 1.1, 1650, 1480],
  [6.6, .68, 1500, 1420], [9.6, .7, 1500, 1420], [10.25, .9, 2480, 1850], [12.6, .92, 2480, 1850], [13.25, .95, 520, 2560], [15.4, .97, 540, 2550], [16.2, .34, 1500, 1800], [28, .36, 1500, 1800]];

const DEFS = `${FILTROS}
<pattern id="g_peg" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#131a1f"/><circle cx="35" cy="35" r="8" fill="#05070a"/><path d="M27 31 A9 9 0 0 1 43 31" stroke="#25303a" stroke-width="2" fill="none"/></pattern>
<pattern id="g_corte" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#2c323a"/><rect width="8" height="18" fill="#8f98a4"/></pattern>
<pattern id="g_hach" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="12" height="12" fill="#0f2a1e"/><rect width="6" height="12" fill="#3ddc97"/></pattern>
<pattern id="g_hachc" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="12" height="12" fill="#1a1d22"/><rect width="6" height="12" fill="#6d737c"/></pattern>
<linearGradient id="g_metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3cbd5"/><stop offset=".45" stop-color="#8a939e"/><stop offset="1" stop-color="#525a65"/></linearGradient>
<linearGradient id="g_casco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b4c0"/><stop offset=".5" stop-color="#7c8894"/><stop offset="1" stop-color="#4b545e"/></linearGradient>
<linearGradient id="g_vidro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a35"/><stop offset="1" stop-color="#070b0f"/></linearGradient>
<linearGradient id="g_madeira" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6b43"/><stop offset="1" stop-color="#6a4528"/></linearGradient>
<linearGradient id="g_luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd896" stop-opacity=".24"/><stop offset="1" stop-color="#ffd896" stop-opacity=".03"/></linearGradient>
<linearGradient id="g_ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1730"/><stop offset="1" stop-color="#22386a"/></linearGradient>
<linearGradient id="g_agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3d9" stop-opacity=".45"/><stop offset="1" stop-color="#1d5f86" stop-opacity=".75"/></linearGradient>
<radialGradient id="g_lente" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d8f3ff" stop-opacity=".35"/><stop offset="1" stop-color="#5aa9c9" stop-opacity=".12"/></radialGradient>
<linearGradient id="g_die" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3f4a"/><stop offset="1" stop-color="#101a20"/></linearGradient>
<clipPath id="g_cab"><rect x="780" y="760" width="1440" height="1280" rx="160"/></clipPath>
<clipPath id="g_hl"><rect x="600" y="500" width="900" height="1700"/></clipPath>
<clipPath id="g_hr"><rect x="1500" y="500" width="900" height="1700"/></clipPath>
<clipPath id="g_tambor"><rect x="1800" y="1290" width="280" height="200" rx="14"/></clipPath>
<clipPath id="g_aquario"><circle cx="560" cy="2420" r="186"/></clipPath>`;

const TR = Array.from({ length: 36 }, (_, i) => {
  const x = 830 + h(i) * 1340, y = 810 + h(i + 50) * 1180, a = (h(i + 90) > .5 ? 1 : -1) * (90 + h(i + 9) * 240), b = (h(i + 7) > .5 ? 1 : -1) * (60 + h(i + 3) * 160);
  const d = h(i + 13) > .5 ? `M${x} ${y} h${a} v${b}` : `M${x} ${y} v${b} h${a}`;
  return `<path d="${d}" stroke="#1c2a33" stroke-width="6" fill="none"/><circle cx="${x + a}" cy="${y + b}" r="10" fill="#26404c"/><circle cx="${x}" cy="${y}" r="6" fill="#26404c"/>`;
}).join('');

function engrenagem(cx, cy, r, n, rot, ativo, icone) {
  const ri = r * .84; let d = '';
  for (let i = 0; i < n; i++) {
    const a = rot + i * 2 * P / n, w = P / n;
    [[a - w * .62, ri], [a - w * .36, r], [a + w * .36, r], [a + w * .62, ri]].forEach(([q, rr], k) => { d += `${i + k ? 'L' : 'M'}${(cx + rr * Math.cos(q)).toFixed(1)} ${(cy + rr * Math.sin(q)).toFixed(1)}`; });
  }
  let s = ativo > 0 ? `<circle cx="${cx}" cy="${cy}" r="${r * 1.12}" fill="${COR.verde}" opacity="${.45 * ativo}" filter="url(#kv)"/>` : '';
  s += `<path d="${d}Z" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${ri * .8}" fill="#2a3039" stroke="#0a0c0f" stroke-width="3"/>`;
  for (let i = 0; i < 5; i++) { const a = rot + i * 2 * P / 5; s += `<circle cx="${cx + ri * .58 * Math.cos(a)}" cy="${cy + ri * .58 * Math.sin(a)}" r="${ri * .12}" fill="#0b0e12" stroke="#4d5662" stroke-width="2"/>`; }
  s += `<circle cx="${cx}" cy="${cy}" r="${ri * .44}" fill="${ativo > .3 ? '#123526' : 'url(#g_metal)'}" stroke="${ativo > .3 ? COR.verde : '#0a0c0f'}" stroke-width="4"/>`;
  return s + `<g transform="translate(${cx} ${cy}) scale(${r / 105})">${icone(ativo > .3)}</g>`;
}
const LAMPADA = (on) => `${on ? `<circle cx="0" cy="-8" r="30" fill="#ffe27a" opacity=".5" filter="url(#kv)"/>` : ''}<circle cx="0" cy="-8" r="22" fill="${on ? '#ffe27a' : '#d9dde3'}" stroke="#1a1a1a" stroke-width="3"/><path d="M-8 -4 l4 8 l4 -8 l4 8 l4 -8" stroke="#b06a00" fill="none" stroke-width="2.5"/><rect x="-11" y="13" width="22" height="16" rx="3" fill="#8a919c" stroke="#1a1a1a" stroke-width="2"/><path d="M-11 19 h22 M-11 24 h22" stroke="#1a1a1a" stroke-width="1.5"/>`;
const MARTELO = (on) => `<g transform="rotate(-35)"><rect x="-5" y="-8" width="10" height="44" rx="3" fill="#a0703c" stroke="#1a1a1a" stroke-width="2.5"/><rect x="-24" y="-26" width="48" height="20" rx="4" fill="${on ? '#e9fff4' : '#9aa3ae'}" stroke="#1a1a1a" stroke-width="2.5"/><rect x="18" y="-26" width="8" height="20" fill="#5a626d"/></g>`;
const PRANCHETA = (on) => `<rect x="-20" y="-24" width="40" height="52" rx="5" fill="#c8a46a" stroke="#1a1a1a" stroke-width="2.5"/><rect x="-14" y="-17" width="28" height="38" fill="#f4f1e8"/><path d="M-9 -8 h18 M-9 -2 h12" stroke="#9aa0a8" stroke-width="2"/><rect x="-9" y="-30" width="18" height="10" rx="2" fill="#9aa3ae" stroke="#1a1a1a" stroke-width="2"/><path d="M-8 9 l6 7 l12 -14" stroke="${on ? '#1fa36a' : '#666'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;

function caneca(x, y, s, t) {
  let v = `<g transform="translate(${x} ${y}) scale(${s})">`;
  for (let i = 0; i < 3; i++) { const o = (t * 40 + i * 30) % 90; v += `<path d="M${-30 + i * 30} ${-80 - o * .4} q 14 -20 0 -40 q -14 -20 0 -40" stroke="#e8e2d4" stroke-width="5" fill="none" opacity="${.5 * (1 - o / 90)}"/>`; }
  return v + `<path d="M58 -50 q 46 0 46 40 q 0 40 -46 40" stroke="#0a0c0f" stroke-width="22" fill="none"/><path d="M58 -50 q 46 0 46 40 q 0 40 -46 40" stroke="#c84b3c" stroke-width="12" fill="none"/>
    <rect x="-60" y="-70" width="120" height="140" rx="16" fill="#c84b3c" stroke="#0a0c0f" stroke-width="6"/><ellipse cx="0" cy="-66" rx="56" ry="12" fill="#3b2314"/><rect x="-48" y="-50" width="14" height="100" rx="7" fill="#fff" opacity=".18"/><text x="4" y="22" text-anchor="middle" font-family="IN" font-weight="800" font-size="40" fill="#fff">#1</text></g>`;
}

function dedo(x, y, ang, esc = 1) {
  const seg = (a, b) => `<rect x="${a}" y="-34" width="${b - a}" height="68" rx="30" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="5"/>`;
  const junta = (c) => `<circle cx="${c}" cy="0" r="30" fill="#3a414b" stroke="#0a0c0f" stroke-width="5"/><circle cx="${c}" cy="0" r="10" fill="#8a939e"/><path d="M${c - 7} 0 h14" stroke="#20252b" stroke-width="3"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${esc})"><rect x="250" y="-90" width="460" height="180" rx="40" fill="url(#g_casco)" stroke="#0a0c0f" stroke-width="6"/><circle cx="610" cy="0" r="16" fill="#ffb347"/>${seg(140, 270)}${seg(0, 130)}<rect x="0" y="-34" width="38" height="68" rx="30" fill="#2a2f37"/>${junta(135)}${junta(268)}</g>`;
}

function roboMini(x, y, s, t) {
  const b = (t % 2.6) > 2.45 ? .15 : 1;
  return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="-70" x2="0" y2="-110" stroke="#8a939e" stroke-width="8"/><circle cx="0" cy="-116" r="14" fill="#ff5a4e"/><rect x="-90" y="-72" width="180" height="150" rx="30" fill="url(#g_casco)" stroke="#0a0c0f" stroke-width="5"/><rect x="-70" y="-48" width="140" height="62" rx="22" fill="url(#g_vidro)"/><rect x="-46" y="${-17 - 12 * b}" width="30" height="${24 * b}" rx="8" fill="#7ff3ff"/><rect x="16" y="${-17 - 12 * b}" width="30" height="${24 * b}" rx="8" fill="#7ff3ff"/><path d="M-40 44 h80 M-40 56 h80" stroke="#0a0c0f" stroke-width="6" stroke-linecap="round"/></g>`;
}

function frente(t, abre) {
  const b = (t % 2.6) > 2.45 ? .12 : 1, lx = Math.sin(t * 2.3) * 40;
  let f = `<rect x="780" y="760" width="1440" height="1280" rx="160" fill="url(#g_casco)" stroke="#0a0c0f" stroke-width="8"/><path d="M800 1000 H2200 M800 1820 H2200" stroke="#5d6772" stroke-width="4"/><path d="M1500 770 V1000 M1500 1820 V2030" stroke="#5d6772" stroke-width="4"/>`;
  [[850, 830], [2150, 830], [850, 1970], [2150, 1970], [1100, 900], [1900, 900]].forEach(([x, y]) => { f += `<circle cx="${x}" cy="${y}" r="16" fill="#c3cbd5" stroke="#3a414b" stroke-width="4"/>`; });
  f += `<text x="1500" y="935" text-anchor="middle" font-family="MO" font-size="44" fill="#4a535e">AG-01 · ESTAGIÁRIO</text>`;
  f += `<rect x="930" y="1040" width="1140" height="430" rx="140" fill="url(#g_vidro)" stroke="#0a0c0f" stroke-width="7"/><path d="M1010 1060 L1170 1060 L1060 1450 L900 1450Z" fill="#fff" opacity=".06"/>`;
  [[1290 + lx, 1255], [1710 + lx, 1255]].forEach(([x, y]) => { f += `<rect x="${x - 85}" y="${y - 48 * b}" width="170" height="${96 * b}" rx="34" fill="#7ff3ff" opacity=".45" filter="url(#kv)"/><rect x="${x - 80}" y="${y - 45 * b}" width="160" height="${90 * b}" rx="32" fill="#7ff3ff"/><rect x="${x - 50}" y="${y - 30 * b}" width="40" height="${22 * b}" rx="8" fill="#fff" opacity=".7"/>`; });
  for (let i = 0; i < 5; i++) f += `<rect x="1230" y="${1580 + i * 30}" width="540" height="14" rx="7" fill="#0a0c0f"/>`;
  const pis = Math.floor(t * 3) % 2;
  f += `<circle cx="1000" cy="1650" r="22" fill="${pis ? '#ffb347' : '#5a4320'}"/><circle cx="2000" cy="1650" r="22" fill="${pis ? '#5a4320' : '#ffb347'}"/>`;
  if (abre <= 0) return `<g>${f}</g>`;
  const e = E(abre);
  return `<g opacity="${1 - e}"><g clip-path="url(#g_hl)"><g transform="translate(${-700 * e} 0) rotate(${-8 * e} 780 1400)">${f}</g></g><g clip-path="url(#g_hr)"><g transform="translate(${700 * e} 0) rotate(${8 * e} 2220 1400)">${f}</g></g></g>`;
}

window.seek = (t) => {
  const [z, kx, ky] = chave(CAM, t);
  const dim = 1 - .68 * prog(t, 18.7, .35);
  let s = `<defs>${DEFS}</defs><g opacity="${dim}">`;
  // parede de oficina, janela noturna, relógio, luminária
  s += `<rect x="-800" y="-1500" width="4600" height="4900" fill="url(#g_peg)"/>`;
  for (let x = -600; x < 3600; x += 1200) s += `<path d="M${x} -1500 V3400" stroke="#0a0e12" stroke-width="10"/>`;
  s += `<rect x="-800" y="3400" width="4600" height="2000" fill="#0c0f12"/><path d="M-800 3400 H3800" stroke="#2a3038" stroke-width="16"/>`;
  s += `<rect x="230" y="560" width="420" height="440" fill="url(#g_ceu)" stroke="#20262c" stroke-width="22"/><circle cx="520" cy="690" r="56" fill="#f3ecd0"/><circle cx="546" cy="672" r="50" fill="#13234a"/>`;
  [[300, 640], [380, 720], [600, 860], [330, 900], [470, 600]].forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="${5 + 3 * Math.abs(Math.sin(t * 3 + i))}" fill="#fff" opacity=".8"/>`; });
  s += `<path d="M440 560 V1000 M230 780 H650" stroke="#20262c" stroke-width="14"/>`;
  const mA = t < 2.8 ? t * 600 : 2.8 * 600 + (t - 2.8) * 6, hA = 95 + mA / 12;
  const pt = (a, L) => [2550 + L * Math.sin(a * P / 180), 760 - L * Math.cos(a * P / 180)];
  const [hx, hy] = pt(hA, 80), [mx2, my2] = pt(mA, 120);
  s += `<circle cx="2550" cy="760" r="170" fill="#3a414b" stroke="#0a0c0f" stroke-width="8"/><circle cx="2550" cy="760" r="148" fill="#ece7dc"/>`;
  for (let i = 0; i < 12; i++) { const a = i * 30 * P / 180; s += `<line x1="${2550 + 125 * Math.sin(a)}" y1="${760 - 125 * Math.cos(a)}" x2="${2550 + 140 * Math.sin(a)}" y2="${760 - 140 * Math.cos(a)}" stroke="#222" stroke-width="${i % 3 ? 4 : 9}"/>`; }
  s += `<line x1="2550" y1="760" x2="${hx}" y2="${hy}" stroke="#111" stroke-width="14" stroke-linecap="round"/><line x1="2550" y1="760" x2="${mx2}" y2="${my2}" stroke="#c84b3c" stroke-width="7" stroke-linecap="round"/><circle cx="2550" cy="760" r="12" fill="#111"/>`;
  s += `<text x="2550" y="1010" text-anchor="middle" font-family="MO" font-size="66" fill="#9aa3ae">3h da manhã</text>`;
  s += `<path d="M1500 -1500 V200" stroke="#2a2f36" stroke-width="8"/><polygon points="1400,330 1600,330 2450,2610 550,2610" fill="url(#g_luz)"/><ellipse cx="1500" cy="332" rx="70" ry="20" fill="#ffe9b0" filter="url(#kv)"/><path d="M1380 330 L1440 196 L1560 196 L1620 330Z" fill="#2f5d50" stroke="#0a0c0f" stroke-width="7"/><path d="M1420 300 L1460 210" stroke="#5f9583" stroke-width="6"/>`;
  // ferramentas penduradas no painel
  const oFe = prog(t, 9.9, .3);
  s += `<path d="M2440 1300 v-40 h30 M2440 1730 v-40 h30" stroke="#8a939e" stroke-width="8" fill="none"/>`;
  const aL = t > 11.37 && t < 13.3, aT = t > 11.83 && t < 13.4, aA = t > 12.36 && t < 13.4;
  {
    const ang = aL ? Math.sin((t - 11.37) * 9) * 6 * (1 - prog(t, 11.37, .8)) : 0;
    s += `<g transform="rotate(${ang} 2600 1300)"><line x1="2680" y1="1530" x2="2800" y2="1660" stroke="#0a0c0f" stroke-width="46" stroke-linecap="round"/><line x1="2680" y1="1530" x2="2800" y2="1660" stroke="#7a4a28" stroke-width="32" stroke-linecap="round"/><line x1="2700" y1="1545" x2="2790" y2="1645" stroke="#a36a3e" stroke-width="8" stroke-linecap="round"/>
      ${aL ? `<circle cx="2600" cy="1450" r="140" fill="${COR.verde}" opacity=".35" filter="url(#kv)"/>` : ''}<circle cx="2600" cy="1450" r="110" fill="url(#g_lente)"/><circle cx="2600" cy="1450" r="110" fill="none" stroke="#0a0c0f" stroke-width="34"/><circle cx="2600" cy="1450" r="110" fill="none" stroke="#a9b2bd" stroke-width="22"/><path d="M2535 1395 A80 80 0 0 1 2600 1360" stroke="#fff" stroke-width="9" fill="none" opacity=".7"/>
      ${aL ? `<text x="2600" y="1440" text-anchor="middle" font-family="IN" font-weight="800" font-size="34" fill="#fff">3 achados</text><path d="M2545 1468 h110 M2545 1490 h80" stroke="#cfe" stroke-width="7" opacity=".8"/>` : ''}</g>`;
    const tx = '> python resumo.py', n = clamp(Math.floor((t - 11.9) * 26), 0, tx.length);
    s += `${aT ? `<rect x="2430" y="1750" width="340" height="240" rx="28" fill="${COR.verde}" opacity=".35" filter="url(#kv)"/>` : ''}<rect x="2440" y="1760" width="320" height="225" rx="26" fill="#cfc6b0" stroke="#0a0c0f" stroke-width="6"/><rect x="2465" y="1782" width="270" height="168" rx="18" fill="#06120c" stroke="#7b735f" stroke-width="5"/><circle cx="2730" cy="1968" r="7" fill="${aT ? COR.verde : '#555'}"/><rect x="2570" y="1985" width="60" height="45" fill="#a89f88" stroke="#0a0c0f" stroke-width="5"/><rect x="2510" y="2028" width="180" height="22" rx="8" fill="#cfc6b0" stroke="#0a0c0f" stroke-width="5"/>
      <text x="2480" y="1830" font-family="MO" font-size="22" fill="${COR.verdeLuz}">${t > 11.9 ? tx.slice(0, n) : '_'}${Math.floor(t * 4) % 2 ? '▌' : ''}</text><text x="2480" y="1872" font-family="MO" font-size="22" fill="#d8f5e5" opacity="${prog(t, 12.6, .1)}">✓ 214 e-mails</text><text x="2480" y="1912" font-family="MO" font-size="22" fill="#d8f5e5" opacity="${prog(t, 12.8, .1)}">✓ resumo pronto</text>`;
  }
  const px = lerp(2290, 2440, E(prog(t, 12.0, .36)));
  s += `${aA ? `<rect x="2520" y="2150" width="220" height="200" rx="26" fill="${COR.verde}" opacity=".35" filter="url(#kv)"/>` : ''}<rect x="2530" y="2160" width="200" height="180" rx="24" fill="#e6e8eb" stroke="#0a0c0f" stroke-width="6"/><circle cx="2630" cy="2250" r="66" fill="#c9ced5" stroke="#8a939e" stroke-width="5"/><circle cx="2608" cy="2262" r="10" fill="#222"/><circle cx="2652" cy="2262" r="10" fill="#222"/><circle cx="2630" cy="2222" r="10" fill="#222"/>
    <rect x="${px - 130}" y="2205" width="130" height="90" rx="20" fill="#2a2f37" stroke="#0a0c0f" stroke-width="5"/><path d="M${px} 2240 h40 M${px} 2262 h40" stroke="#c9a24a" stroke-width="10"/>`;
  if (t > 12.36 && t < 12.65) { const k = prog(t, 12.36, .29); for (let i = 0; i < 8; i++) { const a = i * P / 4; s += `<line x1="${2560 + 40 * Math.cos(a) * (1 + k)}" y1="${2250 + 40 * Math.sin(a) * (1 + k)}" x2="${2560 + 90 * Math.cos(a) * (1 + k)}" y2="${2250 + 90 * Math.sin(a) * (1 + k)}" stroke="#ffd34d" stroke-width="7" opacity="${1 - k}"/>`; } }
  [['busca', 1280], ['código', 1735], ['API', 2130]].forEach(([nm, y], i) => { const ac = [aL, aT, aA][i]; s += `<text x="2600" y="${y}" text-anchor="middle" font-family="IN" font-weight="800" font-size="50" fill="${ac ? COR.verdeLuz : '#d8dbe0'}" opacity="${Math.max(.35, oFe)}">${nm}</text>`; });
  [[2470, 1450, 11.37], [2440, 1870, 11.83], [px - 130, 2250, 12.36]].forEach(([x, y, ta], i) => {
    const c = clamp((t - 10.1 - i * .15) / .45), ex = lerp(2262, x, c), ey = lerp(1400, y, c), ac = t > ta && t < 13.4;
    if (c > 0) s += `<path d="M2262 1400 C2340 1400 ${ex - 90} ${ey} ${ex} ${ey}" stroke="#0a0c0f" stroke-width="16" fill="none"/><path d="M2262 1400 C2340 1400 ${ex - 90} ${ey} ${ex} ${ey}" stroke="${ac ? COR.verde : '#59616c'}" stroke-width="8" fill="none"/>`;
  });
  // caneca, caixa de entrada, lixeira
  s += caneca(2330, 2530, 1, t);
  const nEnv = clamp(214 - Math.floor(t * 100), 0, 214);
  s += `<rect x="1880" y="2565" width="260" height="40" rx="6" fill="#3a414b" stroke="#0a0c0f" stroke-width="5"/>`;
  for (let i = 0; i < Math.ceil(nEnv / 36); i++) s += `<rect x="1895" y="${2550 - i * 14}" width="230" height="14" fill="#f2efe6" stroke="#9a9488" stroke-width="2"/>`;
  s += `<text x="2010" y="2440" text-anchor="middle" font-family="MO" font-size="44" fill="#d8dbe0" opacity="${1 - prog(t, 2.6, .3)}">caixa: ${nEnv}</text>`;
  s += `<path d="M2380 3080 L2620 3080 L2590 3400 L2410 3400Z" fill="#1b2026" stroke="#3a414b" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${2400 + i * 40} 3085 L${2418 + i * 32} 3395" stroke="#3a414b" stroke-width="4"/>`;
  [[2440, 3060], [2510, 3045], [2575, 3065]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="34" fill="#efe9dc" stroke="#9a9488" stroke-width="3"/><path d="M${x - 20} ${y - 8} l14 10 l10 -14 l12 12" stroke="#b5ad9c" stroke-width="3" fill="none"/>`; });
  // corpo do robô
  s += `<rect x="1380" y="2030" width="240" height="90" fill="#3a414b" stroke="#0a0c0f" stroke-width="6"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M1380 ${2045 + i * 20} H1620" stroke="#8a939e" stroke-width="6"/>`;
  s += `<path d="M1060 2160 Q1060 2100 1120 2100 L1880 2100 Q1940 2100 1940 2160 L1980 2700 L1020 2700Z" fill="url(#g_casco)" stroke="#0a0c0f" stroke-width="8"/>`;
  s += `<rect x="1300" y="2190" width="400" height="230" rx="30" fill="#1c2127" stroke="#0a0c0f" stroke-width="6"/>`;
  for (let i = 0; i < 3; i++) s += `<circle cx="${1360 + i * 60}" cy="2240" r="16" fill="${Math.floor(t * 4 + i) % 3 ? '#2c4a3b' : COR.verde}"/>`;
  s += `<path d="M1330 2370 ${Array.from({ length: 16 }, (_, i) => `L${1330 + i * 22} ${2370 - 40 * Math.abs(Math.sin(t * 6 + i * .8))}`).join(' ')}" stroke="${COR.verdeLuz}" stroke-width="5" fill="none"/>`;
  s += `<g transform="rotate(${Math.sin(t * 2.2) * 4} 1620 2110)"><path d="M1560 2110 L1760 2300 M1680 2110 L1800 2300" stroke="#3a6bd6" stroke-width="10"/><rect x="1700" y="2290" width="190" height="130" rx="12" fill="#f4f2ec" stroke="#0a0c0f" stroke-width="5"/><rect x="1715" y="2310" width="50" height="60" fill="#9aa3ae"/><text x="1775" y="2330" font-family="MO" font-size="18" fill="#6d6f76">CRACHÁ</text><text x="1775" y="2362" font-family="IN" font-weight="800" font-size="22" fill="#141518">ESTAGIÁRIO</text><text x="1715" y="2402" font-family="MO" font-size="18" fill="#c84b3c">sem salário</text></g>`;
  // mesa, gaveteiro (memória longa), teclado, braços
  s += `<rect x="150" y="2600" width="2700" height="70" fill="url(#g_madeira)" stroke="#0a0c0f" stroke-width="7"/><rect x="150" y="2668" width="2700" height="32" fill="#4a2f1b" stroke="#0a0c0f" stroke-width="6"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${200 + i * 390} 2622 q 120 ${i % 2 ? 10 : -10} 260 0" stroke="#5e3d22" stroke-width="4" fill="none"/>`;
  s += `<rect x="2740" y="2700" width="60" height="700" fill="#4a2f1b" stroke="#0a0c0f" stroke-width="6"/>`;
  const ab = E(prog(t, 13.9, .3)) * (1 - prog(t, 16.0, .4));
  s += `<rect x="170" y="2700" width="450" height="700" fill="#4f5964" stroke="#0a0c0f" stroke-width="7"/>`;
  [['clientes', 2715], ['pedidos', 2940], ['gostos', 3165]].forEach(([nm, y], i) => {
    const o = i === 0 ? ab : 0;
    if (o > 0) for (let k = 0; k < 4; k++) s += `<rect x="${215 + k * 85}" y="${y - 60 * o + k * 6}" width="80" height="60" rx="6" fill="${['#e3c27a', '#d6b36a', '#e9cd8d', '#cfa95c'][k]}" stroke="#7a6230" stroke-width="3"/>`;
    s += `<g transform="translate(395 ${y + 105 + 30 * o}) scale(${1 + .08 * o}) translate(-395 ${-(y + 105)})"><rect x="190" y="${y}" width="410" height="210" rx="10" fill="#7d8894" stroke="#0a0c0f" stroke-width="6"/><rect x="335" y="${y + 135}" width="120" height="28" rx="12" fill="#c3cbd5" stroke="#0a0c0f" stroke-width="5"/><rect x="320" y="${y + 40}" width="150" height="54" fill="#f4f2ec" stroke="#0a0c0f" stroke-width="4"/><text x="395" y="${y + 77}" text-anchor="middle" font-family="MO" font-size="26" fill="#222">${nm}</text></g>`;
  });
  s += `<path d="M1170 2600 L1210 2540 L1790 2540 L1830 2600Z" fill="#1c2127" stroke="#0a0c0f" stroke-width="6"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) s += `<rect x="${1215 + r * 12 + c * 40}" y="${2550 + r * 16}" width="32" height="11" rx="3" fill="#3d454f"/>`;
  const ty = t < 2.6 ? 1 : .2;
  [[1030, 2200, 1360, 2565 + Math.sin(t * 22) * 8 * ty], [1970, 2200, 1640, 2565 + Math.sin(t * 22 + 2) * 8 * ty]].forEach(([sx, sy, mx, my]) => {
    const cx = (sx + mx) / 2 + (sx < 1500 ? -120 : 120), cy = (sy + my) / 2 + 40;
    s += `<path d="M${sx} ${sy} Q${cx} ${cy} ${mx} ${my}" stroke="#0a0c0f" stroke-width="84" fill="none" stroke-linecap="round"/><path d="M${sx} ${sy} Q${cx} ${cy} ${mx} ${my}" stroke="#8d96a2" stroke-width="68" fill="none" stroke-linecap="round"/><circle cx="${sx}" cy="${sy}" r="72" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="6"/><circle cx="${(sx + mx) / 2 + (sx < 1500 ? -70 : 70)}" cy="${(sy + my) / 2 + 30}" r="34" fill="#3a414b" stroke="#0a0c0f" stroke-width="5"/><rect x="${mx - 60}" y="${my - 40}" width="120" height="70" rx="26" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="6"/>`;
  });
  // aquário = memória curta
  {
    const fx = (tt) => 560 + Math.sin(tt * 1.3) * 90, fy = (tt) => 2450 + Math.sin(tt * 2.1) * 22;
    let a = `<rect x="360" y="2290" width="400" height="320" fill="url(#g_agua)"/>`;
    for (let i = 0; i < 26; i++) a += `<circle cx="${390 + h(i) * 340}" cy="${2585 + h(i + 5) * 20}" r="${10 + h(i + 9) * 8}" fill="${['#c9b38a', '#a8946c', '#e0d2b0'][i % 3]}"/>`;
    a += `<path d="M470 2600 q -20 -60 0 -110 q 20 -50 -4 -100" stroke="#3f9e5a" stroke-width="14" fill="none" transform="rotate(${Math.sin(t * 2) * 4} 470 2600)"/>`;
    const x = fx(t), y = fy(t), d = Math.cos(t * 1.3) >= 0 ? 1 : -1;
    a += `<g transform="translate(${x} ${y}) scale(${d} 1)"><path d="M-44 0 L-84 -30 L-80 30Z" fill="#ff7a1a" stroke="#0a0c0f" stroke-width="4"/><ellipse cx="0" cy="0" rx="54" ry="34" fill="#ff8a2a" stroke="#0a0c0f" stroke-width="5"/><path d="M-10 -30 q 10 -24 30 -6" fill="#ff7a1a" stroke="#0a0c0f" stroke-width="4"/><circle cx="24" cy="-8" r="15" fill="#fff" stroke="#0a0c0f" stroke-width="3"/><circle cx="${28 + Math.sin(t * 7) * 3}" cy="-6" r="6" fill="#000"/><path d="M48 10 q 6 4 0 8" stroke="#0a0c0f" stroke-width="3" fill="none"/></g>`;
    ['oi,', 'meu', 'nome', 'é', 'Ana', 'quero', 'um', 'café'].forEach((w, i) => {
      const ts = 13.05 + i * .24, k = (t - ts) / 1.0;
      if (k < 0 || k > 1.15) return;
      const bx = fx(ts) + 50 * (Math.cos(ts * 1.3) >= 0 ? 1 : -1), by = lerp(fy(ts) - 20, 2310, Math.min(k, 1));
      if (k <= 1) a += `<circle cx="${bx}" cy="${by}" r="40" fill="rgba(220,245,255,.15)" stroke="#dff6ff" stroke-width="4"/><text x="${bx}" y="${by + 9}" text-anchor="middle" font-family="IN" font-weight="700" font-size="26" fill="#fff">${w}</text>`;
      else { const q = (k - 1) / .15; for (let j = 0; j < 6; j++) { const g = j * P / 3; a += `<line x1="${bx + 30 * Math.cos(g) * (1 + q)}" y1="${by + 30 * Math.sin(g) * (1 + q)}" x2="${bx + 48 * Math.cos(g) * (1 + q)}" y2="${by + 48 * Math.sin(g) * (1 + q)}" stroke="#dff6ff" stroke-width="4" opacity="${1 - q}"/>`; } }
    });
    s += `<g clip-path="url(#g_aquario)">${a}</g><circle cx="560" cy="2420" r="188" fill="none" stroke="#cfe8f2" stroke-width="9" opacity=".7"/><path d="M430 2300 A170 170 0 0 0 420 2520" stroke="#fff" stroke-width="10" fill="none" opacity=".35"/><ellipse cx="560" cy="2262" rx="106" ry="16" fill="#0e1418" stroke="#cfe8f2" stroke-width="7" opacity=".85"/>`;
    const oMe = prog(t, 13.0, .3) * (1 - prog(t, 16.0, .4));
    if (oMe > 0) s += `<g opacity="${oMe}"><text x="560" y="2100" text-anchor="middle" font-family="IN" font-weight="800" font-size="48" fill="#fff">memória curta</text><text x="560" y="2160" text-anchor="middle" font-family="MO" font-size="34" fill="#9aa3ae">= a conversa</text>
      <text x="560" y="2215" text-anchor="middle" font-family="IN" font-weight="700" font-size="38" fill="#ff9f6b" opacity="${prog(t, 14.0, .15)}">esqueceu o começo 🐟</text>
      <path d="M625 2830 H700" stroke="#d8dbe0" stroke-width="4"/><circle cx="625" cy="2830" r="8" fill="#d8dbe0"/><text x="715" y="2820" font-family="IN" font-weight="800" font-size="46" fill="#fff">memória longa</text><text x="715" y="2870" font-family="MO" font-size="30" fill="#9aa3ae">= arquivo fora da</text><text x="715" y="2908" font-family="MO" font-size="30" fill="#9aa3ae">conversa</text></g>`;
  }
  // cabeça: orelhas, antena, interior em corte
  s += `<rect x="690" y="1290" width="100" height="220" rx="22" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="6"/><rect x="2210" y="1290" width="100" height="220" rx="22" fill="url(#g_metal)" stroke="#0a0c0f" stroke-width="6"/><circle cx="2262" cy="1400" r="22" fill="#141820" stroke="#c3cbd5" stroke-width="5"/>`;
  s += `<line x1="1500" y1="770" x2="1500" y2="610" stroke="#0a0c0f" stroke-width="24"/><line x1="1500" y1="770" x2="1500" y2="610" stroke="#a9b2bd" stroke-width="12"/><circle cx="1500" cy="585" r="36" fill="${Math.floor(t * 2) % 2 ? '#ff5a4e' : '#7a2620'}" stroke="#0a0c0f" stroke-width="6"/>`;
  const abre = prog(t, 2.15, .7);
  if (abre > 0) {
    let i = `<rect x="780" y="760" width="1440" height="1280" fill="#0a0e13"/>${TR}`;
    [[840, 820], [2160, 820], [840, 1980], [2160, 1980]].forEach(([x, y]) => { i += `<circle cx="${x}" cy="${y}" r="20" fill="#3a414b" stroke="#0a0c0f" stroke-width="4"/><path d="M${x - 12} ${y} h24" stroke="#0a0c0f" stroke-width="4"/>`; });
    const oL = prog(t, 6.3, .4);
    const ang = t < 7.2 ? -90 : -90 + (t - 7.38) / .52 * 120;
    const ativo = (k) => {
      if (t > 17.59 && t < 18.8) return 1;
      if (t < 7.2 || t > 9.75) return (k === 1 && t > 9.75 && t < 13.4) ? 1 : 0;
      const ak = ((((ang + 90) % 360) + 360) % 360) / 120, d = Math.abs(ak - k); return clamp(1 - Math.min(d, 3 - d) * 2.2);
    };
    if (oL > 0) {
      i += `<g opacity="${oL}"><circle cx="1500" cy="1400" r="470" fill="none" stroke="#0a0c0f" stroke-width="22"/><circle cx="1500" cy="1400" r="470" fill="none" stroke="#7c8894" stroke-width="12" stroke-dasharray="20 12" stroke-dashoffset="${-t * 160}"/>`;
      [[1500, 930, 1, LAMPADA, 'pensa', 1340, 945, 'end'], [1907, 1635, -1, MARTELO, 'age', 1907, 1830, 'middle'], [1093, 1635, -1, PRANCHETA, 'confere', 1093, 1830, 'middle']].forEach(([x, y, dr, ic, nm, lx, ly, an], k) => {
        const ac = ativo(k); i += engrenagem(x, y, 125, 12, dr * t * 1.4 + k, ac, ic) + `<text x="${lx}" y="${ly}" text-anchor="${an}" font-family="IN" font-weight="800" font-size="46" fill="${ac > .3 ? COR.verdeLuz : '#e6e8eb'}">${nm}</text>`;
      });
      if (t > 7.2 && t < 9.75) { const a = ang * P / 180, dx = 1500 + 470 * Math.cos(a), dy = 1400 + 470 * Math.sin(a); i += `<circle cx="${dx}" cy="${dy}" r="36" fill="${COR.verde}" opacity=".5" filter="url(#kv)"/><circle cx="${dx}" cy="${dy}" r="15" fill="#e9fff4"/>`; }
      const v = clamp(Math.floor((ang + 90) / 360) + 1, 1, 9);
      i += `<text x="850" y="840" font-family="MO" font-size="30" fill="#8d95a0">voltas</text>`;
      ['0', '0', String(v)].forEach((dg, k) => { i += `<rect x="${850 + k * 52}" y="855" width="46" height="62" rx="6" fill="#e9e6dc" stroke="#0a0c0f" stroke-width="4"/><text x="${873 + k * 52}" y="902" text-anchor="middle" font-family="MO" font-weight="700" font-size="42" fill="#111">${dg}</text>`; });
      i += '</g>';
      const oT = prog(t, 8.55, .15) * (1 - prog(t, 10.0, .2));
      if (oT > 0) i += `<g opacity="${oT}"><rect x="1330" y="1720" width="340" height="80" rx="14" fill="#141820" stroke="#4a535e" stroke-width="4"/><text x="1355" y="1773" font-family="MO" font-size="32" fill="#9aa3ae">terminou?</text><circle cx="1595" cy="1761" r="14" fill="#ff5a4e" filter="url(#kv)"/><text x="1615" y="1773" font-family="IN" font-weight="800" font-size="30" fill="#ff6b6b">NÃO</text></g>`;
      const oC = prog(t, 7.95, .2) * (1 - prog(t, 9.6, .2));
      if (oC > 0) {
        const sl = E(prog(t, 7.95, .3)), st = prog(t, 8.6, .12);
        i += `<g opacity="${oC}">${caneca(lerp(2300, 1790, sl), 1170, .8, t)}<rect x="1600" y="985" width="380" height="70" rx="35" fill="#f2f3f5"/><path d="M1760 1053 l20 24 l10 -24" fill="#f2f3f5"/><text x="1790" y="1032" text-anchor="middle" font-family="IN" font-weight="700" font-size="32" fill="#141518">pausa pro café?</text>
        ${st > 0 ? `<g transform="translate(1790 1170) rotate(-14) scale(${lerp(2.4, 1, E(st))})" opacity="${st}"><rect x="-150" y="-46" width="300" height="92" rx="10" fill="#0a0e13" fill-opacity=".6" stroke="#e8433a" stroke-width="10"/><text x="0" y="24" text-anchor="middle" font-family="IT" font-weight="800" font-size="66" fill="#e8433a">NEGADO</text></g>` : ''}</g>`;
      }
    }
    // cérebro: chip do modelo
    const pc = 1 - prog(t, 6.3, .3) * .25;
    i += `<g opacity="${pc}"><rect x="1324" y="1228" width="380" height="380" rx="22" fill="#000" opacity=".5"/>`;
    for (let k = 0; k < 10; k++) { const o = 1340 + k * 33; i += `<rect x="${o}" y="1190" width="16" height="26" fill="#c9a24a"/><rect x="${o}" y="1584" width="16" height="26" fill="#c9a24a"/><rect x="1290" y="${o - 130}" width="26" height="16" fill="#c9a24a"/><rect x="1684" y="${o - 130}" width="26" height="16" fill="#c9a24a"/>`; }
    i += `<rect x="1310" y="1210" width="380" height="380" rx="22" fill="#1b1f26" stroke="#0a0c0f" stroke-width="6"/><rect x="1318" y="1218" width="364" height="30" rx="14" fill="#fff" opacity=".05"/>`;
    for (let k = 0; k < 8; k++) { const o = 1415 + k * 24; i += `<path d="M${o} 1300 Q${o} 1260 ${1345 + k * 40} 1232" stroke="#d9b45a" stroke-width="3" fill="none"/><path d="M${o} 1500 Q${o} 1540 ${1345 + k * 40} 1568" stroke="#d9b45a" stroke-width="3" fill="none"/>`; }
    i += `<rect x="1400" y="1300" width="200" height="200" rx="8" fill="url(#g_die)" stroke="#5a7a86" stroke-width="4"/>`;
    const pensa = (t > 3.1 && t < 6.2) || (t > 7.2 && t < 9.75) || (t > 16.4 && t < 17.6);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const on = pensa && Math.sin(t * 9 + r * 1.3 + c * 2.1) > .2; i += `<rect x="${1408 + c * 47}" y="${1308 + r * 47}" width="38" height="38" rx="4" fill="${on ? COR.verde : '#22343d'}" ${on ? 'filter="url(#kv)"' : ''}/><rect x="${1412 + c * 47}" y="${1312 + r * 47}" width="12" height="6" fill="#fff" opacity=".2"/>`; }
    i += `<text x="1500" y="1240" text-anchor="middle" font-family="MO" font-size="22" fill="#6d7884">MODELO · LLM</text></g>`;
    // próxima palavra: tambor + chances + fita
    const oP = prog(t, 4.2, .2) * (1 - prog(t, 6.15, .2));
    if (oP > 0) {
      i += `<g opacity="${oP}"><path d="M1690 1400 H1790" stroke="#d8dbe0" stroke-width="4" stroke-dasharray="8 6"/><text x="1940" y="1265" text-anchor="middle" font-family="MO" font-size="28" fill="#9aa3ae">próxima palavra?</text><rect x="1790" y="1280" width="300" height="220" rx="18" fill="#e9e6dc" stroke="#0a0c0f" stroke-width="7"/>`;
      const W = ['sofá', 'muro', 'lua', 'telhado', 'bolo', 'sofá', 'muro', 'lua', 'telhado', 'bolo'], o = t < 4.9 ? 0 : 8 * (1 - Math.pow(1 - clamp((t - 4.9) / .8), 3));
      i += `<g clip-path="url(#g_tambor)">${t < 4.9 ? `<text x="1940" y="1420" text-anchor="middle" font-family="IT" font-weight="800" font-size="90" fill="#141518">?</text>` : W.map((w, k) => `<text x="1940" y="${1408 + (k - o) * 72}" text-anchor="middle" font-family="IN" font-weight="800" font-size="50" fill="${k === 8 && o > 7.9 ? '#0f7a4c' : '#141518'}">${w}</text>`).join('')}<rect x="1800" y="1290" width="280" height="40" fill="#000" opacity=".18"/><rect x="1800" y="1450" width="280" height="40" fill="#000" opacity=".18"/></g><path d="M1800 1390 l-26 -14 v28Z" fill="#e8433a"/>`;
      [['telhado', 62, 5.45], ['muro', 21, 5.2], ['sofá', 9, 5.0]].forEach(([w, v, a], k) => {
        if (t < a) return; const p = 1 - Math.pow(1 - clamp((t - a) / .3), 3), y = 1525 + k * 56, nv = Math.round(v * p);
        i += `<text x="1790" y="${y + 30}" font-family="MO" font-size="28" fill="${k ? '#c9ccd2' : '#fff'}">${w}</text><rect x="1925" y="${y + 6}" width="130" height="30" rx="4" fill="#15181d" stroke="#3a414b" stroke-width="2"/><rect x="1925" y="${y + 6}" width="${130 * v / 62 * p}" height="30" rx="4" fill="url(#${k ? 'g_hachc' : 'g_hach'})"/><text x="2068" y="${y + 31}" font-family="IN" font-weight="800" font-size="28" fill="${k ? '#c9ccd2' : COR.verdeLuz}">${nv}%</text>`;
      });
      i += `<path d="M1500 1590 V1700" stroke="#d8dbe0" stroke-width="4" stroke-dasharray="8 6"/><path d="M1180 1705 l14 10 l-14 10 l14 10 l-14 10 l14 10 l-14 10 l14 10 L1845 1785 l-14 -10 l14 -10 l-14 -10 l14 -10 l-14 -10 l14 -10 l-14 -10Z" fill="#ece5d2" stroke="#9a9488" stroke-width="3"/>`;
      let x = 1200;
      [['O', 4.3], ['gato', 4.6], ['subiu', 4.9], ['no', 5.2], ['telhado', 5.69]].forEach(([w, a2], k) => {
        const p = prog(t, a2, .12), wd = w.length * 25 + 24;
        if (p > 0) i += `<text x="${x + wd / 2}" y="1760" text-anchor="middle" font-family="MO" font-weight="700" font-size="${42 * lerp(1.5, 1, p)}" fill="${k === 4 ? '#0f7a4c' : '#2a2620'}" opacity="${p}">${w}</text>`;
        else if (k === 4) i += `<rect x="${x}" y="1725" width="${wd - 10}" height="44" fill="none" stroke="#9a9488" stroke-width="3" stroke-dasharray="8 6"/>`;
        x += wd;
      });
      i += '</g>';
    }
    if (t > 9.8) i += `<path d="M2030 1630 C2120 1600 2150 1420 2220 1400" stroke="${t < 13.4 ? COR.verde : '#59616c'}" stroke-width="7" fill="none" opacity="${prog(t, 9.8, .3)}"/>`;
    s += `<g clip-path="url(#g_cab)">${i}</g><rect x="780" y="760" width="1440" height="1280" rx="160" fill="none" stroke="url(#g_corte)" stroke-width="40" opacity="${E(abre)}"/><rect x="760" y="740" width="1480" height="1320" rx="176" fill="none" stroke="#0a0c0f" stroke-width="6" opacity="${E(abre)}"/>`;
  }
  s += frente(t, abre);
  // ficha voando do arquivo até a cabeça (por cima da cabeça)
  {
    const vf = prog(t, 14.3, 1.1);
    if (vf > 0 && t < 15.8) {
      const e = E(vf), cx = lerp(395, 1500, e), cy = lerp(2650, 1400, e) - Math.sin(e * P) * 500, sc = lerp(1, .6, e);
      s += `<g transform="translate(${cx} ${cy}) rotate(${-12 + 20 * e}) scale(${sc})" opacity="${1 - prog(t, 15.4, .3)}"><path d="M-130 -70 h80 l20 -24 h70 l14 24 h76 v150 h-260Z" fill="#e3c27a" stroke="#7a6230" stroke-width="5"/><text x="-110" y="-10" font-family="IN" font-weight="800" font-size="44" fill="#2a1e08">Ana</text><text x="-110" y="40" font-family="IN" font-weight="600" font-size="28" fill="#4a3612">prefere café ☕</text></g>`;
    }
  }
  // moral: rótulos e moldura do agente
  const oC1 = prog(t, 16.9, .25);
  if (oC1 > 0) s += `<g opacity="${oC1}"><path d="M1900 510 L1560 1290" stroke="#d8dbe0" stroke-width="7"/><circle cx="1560" cy="1290" r="16" fill="${COR.verde}"/><rect x="1560" y="360" width="1000" height="150" rx="75" fill="${COR.verde}"/><text x="2060" y="465" text-anchor="middle" font-family="IN" font-weight="800" font-size="88" fill="#08110c">cérebro = o modelo</text></g>`;
  const oA = prog(t, 17.6, .35);
  if (oA > 0) s += `<g opacity="${oA}"><rect x="80" y="140" width="2860" height="3320" rx="90" fill="none" stroke="${COR.rosa}" stroke-width="16" stroke-dasharray="56 36" stroke-dashoffset="${-t * 80}"/><text x="170" y="320" font-family="IT" font-weight="800" font-size="160" fill="${COR.rosa}">AGENTE</text><text x="175" y="430" font-family="MO" font-size="66" fill="#e6e8eb">= loop + ferramentas + memória</text></g>`;
  s += '</g>';
  $('fundo').innerHTML = `<svg width="1080" height="1920"><rect width="1080" height="1920" fill="#0b0e11"/></svg>`;
  $('cena').innerHTML = `<svg width="1080" height="1920"><g transform="translate(540 1000) scale(${z}) translate(${-kx} ${-ky})">${s}</g></svg>`;

  // interface presa na tela
  let ui = `<svg width="1080" height="1920" style="position:absolute"><defs>${DEFS}</defs>`;
  if (t > 18.75 && t < 21.3) {
    const pw = E(prog(t, 18.8, .3)), sai = 1 - prog(t, 20.95, .3), perto = prog(t, 19.3, .4);
    ui += `<g opacity="${pw * sai}" transform="translate(540 1400) scale(${lerp(.9, 1, pw)}) translate(-540 -1400)"><rect x="90" y="1180" width="900" height="470" rx="22" fill="#f4f5f7" stroke="#0a0c0f" stroke-width="5"/><rect x="90" y="1180" width="900" height="62" rx="22" fill="#1c2026"/><rect x="90" y="1215" width="900" height="27" fill="#1c2026"/>
      <circle cx="128" cy="1211" r="10" fill="#ff5f57"/><circle cx="160" cy="1211" r="10" fill="#febc2e"/><circle cx="192" cy="1211" r="10" fill="#28c840"/><text x="560" y="1222" text-anchor="middle" font-family="IN" font-weight="700" font-size="28" fill="#e6e8eb">Nova mensagem · AG-01</text>
      <text x="125" y="1300" font-family="MO" font-size="28" fill="#555">Para: chefe@empresa.com</text><path d="M120 1322 H960" stroke="#d5d8dd" stroke-width="2"/><text x="125" y="1365" font-family="MO" font-size="28" fill="#555">Assunto: Re: reunião</text><path d="M120 1387 H960" stroke="#d5d8dd" stroke-width="2"/>
      <text x="125" y="1440" font-family="IN" font-weight="600" font-size="34" fill="#111">Chefe, cancelei a reunião de amanhã</text><text x="125" y="1488" font-family="IN" font-weight="600" font-size="34" fill="#111">e aprovei minhas férias. Abs, AG-01 🤖</text>
      ${perto > .5 ? `<rect x="680" y="1545" width="270" height="88" rx="18" fill="#2d7cf6" opacity=".5" filter="url(#kv)"/>` : ''}<rect x="690" y="1555" width="250" height="68" rx="14" fill="#2d7cf6"/><text x="815" y="1600" text-anchor="middle" font-family="IN" font-weight="800" font-size="34" fill="#fff">ENVIAR</text></g>`;
    const ee = E(prog(t, 18.95, .4)), tx = lerp(1250, 842, ee) + (Math.sin(t * 46) * 7 + Math.sin(t * 3.1) * 18) * perto, ty = lerp(2150, 1660, ee) + (Math.cos(t * 39) * 6 + Math.sin(t * 2.7) * 14) * perto;
    ui += `<g opacity="${sai}">${dedo(tx, ty, 38, .9)}`;
    for (let k = 0; k < 2; k++) { const q = (((t - 19.3 + k * .45) % .9) + .9) % .9 / .9; if (t > 19.3) ui += `<path d="M${tx + 120 + k * 50} ${ty - 90 + q * 120} q 14 22 0 30 q -14 -8 0 -30Z" fill="#7fd0ff" opacity="${1 - q}"/>`; }
    ui += `<text x="100" y="1720" font-family="IN" font-weight="700" font-size="36" fill="#ff9f6b" opacity="${prog(t, 19.6, .2)}">dedo tremendo desde as 18h 😰</text></g>`;
  }
  const oCTA = prog(t, 20.95, .35);
  if (oCTA > 0) {
    const ap = t > 23.87, prs = t > 23.8 && t < 24.0 ? .94 : 1;
    ui += `<g opacity="${oCTA}" transform="translate(0 ${(1 - E(oCTA)) * 40})"><rect x="110" y="1060" width="860" height="330" rx="34" fill="#12161b" stroke="#2a3038" stroke-width="3"/>${roboMini(240, 1210, 1, t)}
      <text x="380" y="1170" font-family="IN" font-weight="800" font-size="62" fill="#fff">Well Machado</text><text x="382" y="1222" font-family="MO" font-size="34" fill="#9aa3ae">@well.free</text>
      <g transform="translate(540 1305) scale(${prs})"><rect x="-160" y="-38" width="320" height="76" rx="38" fill="${ap ? COR.verde : '#2c323a'}" stroke="#0a0c0f" stroke-width="3"/><text x="0" y="13" text-anchor="middle" font-family="IN" font-weight="800" font-size="36" fill="${ap ? '#08110c' : '#fff'}">${ap ? 'seguindo ✓' : 'seguir'}</text></g></g>`;
    const ent = E(prog(t, 23.35, .45)), ret = E(prog(t, 24.1, .5)), dx = lerp(lerp(1150, 560, ent), 1150, ret), dy = lerp(lerp(1950, 1330, ent), 1950, ret);
    if (t > 23.3 && t < 24.7) ui += dedo(dx, dy, 40, .8);
    if (ap && t < 24.9) for (let k = 0; k < 9; k++) {
      const q = (t - 23.87) / 1.0, a = -P / 2 + (k - 4) * .32, x = 540 + Math.cos(a) * 520 * q, y = 1305 + Math.sin(a) * 520 * q + 900 * q * q;
      ui += `<g transform="translate(${x} ${y}) rotate(${q * 500 + k * 40})" opacity="${1 - q}"><rect x="-8" y="-16" width="16" height="32" fill="#c3cbd5" stroke="#0a0c0f" stroke-width="3"/><rect x="-14" y="-20" width="28" height="10" rx="3" fill="#8a939e" stroke="#0a0c0f" stroke-width="3"/></g>`;
    }
  }
  ui += '</svg>';
  $('ui').innerHTML = ui;
  $('vin').style.background = VINHETA;
  legenda(t, LEG);
};
