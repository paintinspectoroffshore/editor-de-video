// Ferramentas comuns aos 3 looks: texto, formas, a Cadeira em peças e as legendas.
import { carregarFontes } from './lib/texto.js';

export async function base(A) {
  const { cue, mix, cl, ss, seg, outBack, outCubic, INI, DUR, TP } = A;
  const FT = '/src/fontes/', IN = '/node_modules/@fontsource/inter/files/inter-latin-';
  await carregarFontes([
    { familia: 'Mono', peso: 500, url: FT + 'jetbrains-mono-latin-500-normal.woff2' }, { familia: 'Mono', peso: 700, url: FT + 'jetbrains-mono-latin-700-normal.woff2' },
    { familia: 'Mao', peso: 400, url: FT + 'kalam-latin-400-normal.woff2' }, { familia: 'Mao', peso: 700, url: FT + 'kalam-latin-700-normal.woff2' },
    { familia: 'Inter', peso: 400, url: IN + '400-normal.woff2' }, { familia: 'Inter', peso: 600, url: IN + '600-normal.woff2' }]);
  const IMG = {}; await Promise.all(['grok', 'dots', 'duet', 'muse', 'hermes', 'openbot'].map(async n => { const im = new Image(); im.src = `/src/img/${n}.png`; await im.decode(); IMG[n] = im; }));
  const PI = Math.PI, O = '#FF6B3D';
  const COR = { O, TXT: '#F3F6FB', T2: '#AEBACB', T3: '#8491A7', S0: '#0D1118', S1: '#131821', S2: '#1A212D', S3: '#242D3C', B: 'rgba(255,255,255,0.10)', B2: 'rgba(255,255,255,0.22)' };

  function T(g, s, x, y, tam, o = {}) {
    g.save(); g.textAlign = o.al || 'center'; g.fillStyle = o.c || COR.TXT; if (o.ls) g.letterSpacing = o.ls + 'px';
    let z = tam; const f = () => { g.font = `${o.p || 600} ${z}px ${o.f || 'Inter'}`; }; f();
    const w = g.measureText(s).width; if (o.max && w > o.max) { z = tam * o.max / w; f(); }
    if (o.a != null) g.globalAlpha *= o.a; g.fillText(s, x, y); g.restore();
  }
  const RR = (g, x, y, w, h, r, fill, st, lw = 1.5) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } };
  const bola = (g, x, y, r, fill, st, lw = 1.5) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } };
  const L = (g, pts, st, lw = 2, o = {}) => { g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (o.fecha) g.closePath(); if (o.fill) { g.fillStyle = o.fill; g.fill(); } g.lineCap = 'round'; g.lineJoin = 'round'; if (o.dash) g.setLineDash(o.dash); if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } g.restore(); };
  const em = (g, x, y, s, r, f) => { if (s < 0.004) return; g.save(); g.translate(x, y); if (r) g.rotate(r); g.scale(s, s); f(); g.restore(); };
  const brilho = (g, x, y, r, rgb, a) => { if (a <= 0) return; const d = g.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 6; i++) { const u = i / 6; d.addColorStop(u, `rgba(${rgb},${a * Math.pow(1 - u, 2.2)})`); } g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
  const grad = (g, x0, y0, x1, y1, ...cs) => { const d = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => d.addColorStop(i / (cs.length - 1), c)); return d; };
  const salto = (t, t0, d = 0.36) => t < t0 ? 0 : outBack(seg(t, t0, d), 1.2);

  // geometria da Cadeira (origem no chão, ~340 de altura)
  const ret = (x0, y0, x1, y1, r = 0) => { if (!r) return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; const p = []; for (const [cx, cy, a] of [[x1 - r, y0 + r, -PI / 2], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, PI / 2], [x0 + r, y0 + r, PI]]) for (let i = 0; i <= 6; i++) p.push([cx + Math.cos(a + i / 6 * PI / 2) * r, cy + Math.sin(a + i / 6 * PI / 2) * r]); return p; };
  const circ = (x, y, r, n = 30) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * PI - PI / 2) * r, y + Math.sin(i / n * 2 * PI - PI / 2) * r]);
  const barra = (x1, y1, x2, y2, w) => { const a = Math.atan2(y2 - y1, x2 - x1) + PI / 2, c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; return [[x1 + c, y1 + s], [x2 + c, y2 + s], [x2 - c, y2 - s], [x1 - c, y1 - s]]; };
  const bez = (a, b, c, d, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]); });
  const CAD = [
    { q: barra(0, -44, -80, -22, 10), m: 'metal' }, { q: barra(0, -44, 80, -22, 10), m: 'metal' }, { q: barra(0, -44, -42, -16, 11), m: 'metal' }, { q: barra(0, -44, 42, -16, 11), m: 'metal' },
    ...[-80, 80, -42, 42].map(x => ({ q: circ(x, -10, 10, 18), m: 'preto' })), { q: ret(-9, -112, 9, -40), m: 'metal' }, { q: ret(-14, -70, 14, -36, 4), m: 'preto' },
    { q: ret(-95, -188, -85, -122), m: 'metal' }, { q: ret(85, -188, 95, -122), m: 'metal' },
    { q: ret(-7, -304, 7, -284), m: 'metal' }, { q: ret(-60, -290, 60, -134, 24), m: 'pano' }, { q: ret(-60, -222, 60, -213), m: 'ac' }, { q: ret(-36, -338, 36, -302, 14), m: 'pano' },
    { q: ret(-108, -200, -70, -186, 7), m: 'preto' }, { q: ret(70, -200, 108, -186, 7), m: 'preto' },
    { q: ret(-76, -146, 76, -110, 17), m: 'pano' }, { q: ret(-70, -122, 70, -117), m: 'ac' },
  ];
  function cadeira(g, x, y, s, o = {}) {
    em(g, x, y, s, o.r || 0, () => {
      const pano = grad(g, 0, -340, 0, -110, '#59667E', '#333D50', '#222A38'), metal = grad(g, -90, 0, 90, 0, '#39445A', '#A9B5C8', '#39445A');
      for (const p of CAD) L(g, p.q, p.m === 'ac' ? null : o.linha || 'rgba(214,226,245,.55)', 1.5 / Math.max(0.6, Math.min(s, 1.6)), { fecha: 1, fill: p.m === 'ac' ? O : p.m === 'pano' ? pano : p.m === 'metal' ? metal : '#151A24' });
    });
  }

  // ---- legendas: pílula (palco) · faixa sem caixa (oficina) · nota de desenho (planta)
  const GR = []; { let g = []; TP.palavras.forEach((w, n) => { g.push(w); const px = TP.palavras[n + 1]; const corte = px && INI.some(a => a > w.start && a <= px.start + 0.06); if (g.length >= 5 || /[.:?!]$/.test(w.word) || (/,$/.test(w.word) && g.length >= 2) || !px || corte) { GR.push(g); g = []; } }); }
  function legenda(g, t, i) {
    const n = GR.findIndex((q, j) => t >= q[0].start - 0.05 && t < (GR[j + 1]?.[0].start ?? DUR) - 0.05); if (n < 0) return;
    const gr = GR[n], s = gr.map(w => w.word).join(' '), a = outCubic(seg(t, gr[0].start - 0.05, 0.16)), planta = i >= 7;
    g.save(); const fam = planta ? 'Mao' : 'Inter', peso = planta ? 700 : 600; let z = planta ? 54 : 48; g.font = `${peso} ${z}px ${fam}`; let lw = g.measureText(s).width; const mx = i < 4 ? 800 : 860; if (lw > mx) { z *= mx / lw; g.font = `${peso} ${z}px ${fam}`; lw = mx; }
    const y = 1540; let x = 540 - lw / 2 + (i < 4 ? 16 : planta ? 34 : 0); g.globalAlpha = 0.25 + 0.75 * a; g.translate(0, (1 - a) * 12);
    if (i < 4) { g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 34; g.shadowOffsetY = 10; RR(g, x - 72, y - 62, lw + 112, 90, 45, 'rgba(22,28,39,.95)'); g.shadowColor = 'transparent'; RR(g, x - 72, y - 62, lw + 112, 90, 45, null, 'rgba(255,255,255,.16)'); brilho(g, x - 36, y - 17, 34, '255,107,61', 0.55); bola(g, x - 36, y - 17, 8 + 1.6 * Math.sin(t * 14), O); }
    else if (!planta) { const f = g.createLinearGradient(0, 1380, 0, 1920); f.addColorStop(0, 'rgba(12,12,13,0)'); f.addColorStop(0.22, 'rgba(12,12,13,.8)'); f.addColorStop(0.5, 'rgba(12,12,13,.86)'); f.addColorStop(1, 'rgba(12,12,13,.9)'); g.save(); g.setTransform(g.canvas.width / 1080, 0, 0, g.canvas.width / 1080, 0, 0); g.globalAlpha = 1; g.fillStyle = f; g.fillRect(0, 1380, 1080, 540); g.restore(); g.shadowColor = 'rgba(0,0,0,.95)'; g.shadowBlur = 20; }
    else { const X = x - 100, w = lw + 128; RR(g, X, y - 68, w, 100, 3, 'rgba(22,48,100,.95)', '#E7F0F9', 2.6); RR(g, X + 6, y - 62, w - 12, 88, 2, null, 'rgba(231,240,249,.5)', 1.2); L(g, [[X + 72, y - 62], [X + 72, y + 26]], 'rgba(231,240,249,.7)', 1.5); T(g, 'NOTA', X + 39, y - 30, 19, { f: 'Mao', p: 400, c: '#CFE0F2' }); T(g, String(n + 1 - GR.findIndex(q => q[0].start >= INI[7] - 0.06)), X + 39, y + 10, 36, { f: 'Mao', p: 700, c: '#E7F0F9' }); }
    g.textAlign = 'left';
    for (const w of gr) { const on = t >= w.start - 0.03, agora = on && t < w.end + 0.06; g.fillStyle = planta ? (on ? '#FFFFFF' : 'rgba(231,240,249,.38)') : agora ? O : on ? COR.TXT : 'rgba(243,246,251,.55)'; g.fillText(w.word, x, y); x += g.measureText(w.word + ' ').width; }
    g.restore();
  }
  // avatar oficial do agente: ícone com canto de app (o do OpenBot é uma esfera; o dos Dots é a arte larga do lançamento)
  function avatar(g, n, x, y, s, o = {}) { const im = IMG[n], esf = n === 'openbot', h = s / 2; g.save(); g.translate(x, y); if (!o.semSombra) { g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = s * 0.16; g.shadowOffsetY = s * 0.07; g.beginPath(); esf ? g.arc(0, 0, h * 0.98, 0, 7) : g.roundRect(-h, -h, s, s, s * 0.235); g.fillStyle = '#10151F'; g.fill(); g.restore(); } g.beginPath(); esf ? g.arc(0, 0, h, 0, 7) : g.roundRect(-h, -h, s, s, s * 0.235); g.save(); g.clip(); if (n === 'dots') g.drawImage(im, 20, im.height - 415, 415 * 1, 415, -h, -h, s, s); else g.drawImage(im, -h, -h, s, s); g.restore(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = Math.max(1, s * 0.008); g.stroke(); g.restore(); }
  return { ...COR, PI, IMG, avatar, T, RR, bola, L, em, brilho, grad, salto, ret, circ, barra, bez, CAD, cadeira, legenda };
}
