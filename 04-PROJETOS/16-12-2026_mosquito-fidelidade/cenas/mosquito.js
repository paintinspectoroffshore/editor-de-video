// Mosquito Anopheles ilustrado fio a fio (canvas). Quadro próprio 1500 x 1000; devolve camadas prontas: {longe, corpo, perto, w, h}
// opc: { sangue: 0..1 (barriga cheia), voo: true (pernas soltas, asas abertas para cima), esc }
export function mosquito({ acaso, mix, lim }, { sangue = 0, voo = false, esc = 1.4 } = {}) {
  const W = 1500, H = 1000, r = acaso(41);
  const nova = () => { const c = document.createElement('canvas'); c.width = W * esc; c.height = H * esc; const g = c.getContext('2d'); g.scale(esc, esc); g.lineCap = g.lineJoin = 'round'; return [c, g]; };
  const cam = (g, P, fecha) => { // curva suave pelos pontos
    g.beginPath(); const n = P.length, q = i => fecha ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; g.moveTo(...P[0]);
    for (let i = 0; i < (fecha ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } };
  const pelo = (g, x, y, an, L, cor, lw = 1.3, curva = .25) => { g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(an) * L * .5, y + Math.sin(an) * L * .5, x + Math.cos(an + curva) * L, y + Math.sin(an + curva) * L); g.stroke(); };

  // ---------- perna: segmentos com anéis claros, espinhos e brilho
  function perna(g, J, w0 = 9, w1 = 4.5, claro = 1) {
    const S = []; for (let i = 0; i < J.length - 1; i++) { const [a, b] = [J[i], J[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d < L; d += 3) S.push([mix(a[0], b[0], d / L), mix(a[1], b[1], d / L) + Math.sin(d / L * Math.PI) * (i % 2 ? -4 : 5), Math.atan2(b[1] - a[1], b[0] - a[0])]); }
    const N = S.length, lg = i => mix(w0, w1, i / N);
    for (const [cor, k, dx, dy] of [['#17100b', 1.35, 0, 0], ['#4a3a2c', 1, 0, 0], ['#8b745a', .34, -1.2, -1.4]]) for (let i = 1; i < N; i++) { g.strokeStyle = cor; g.lineWidth = lg(i) * k; g.beginPath(); g.moveTo(S[i - 1][0] + dx, S[i - 1][1] + dy); g.lineTo(S[i][0] + dx, S[i][1] + dy); g.stroke(); }
    for (let i = 4; i < N - 3;) { const n = 2 + Math.floor(r() * 5); g.strokeStyle = `rgba(${236 * claro},${224 * claro},${192 * claro},.95)`; g.lineWidth = lg(i) * (1.0 + r() * .25); g.lineCap = 'butt'; g.beginPath(); g.moveTo(S[i][0], S[i][1]); for (let k = 1; k <= n && i + k < N; k++) g.lineTo(S[i + k][0], S[i + k][1]); g.stroke(); g.lineCap = 'round'; i += n + 5 + Math.floor(r() * 13); }
    for (let i = 3; i < N; i += 5) for (const s of [-1, 1]) if (r() < .7) pelo(g, S[i][0], S[i][1], S[i][2] + s * (.7 + r() * .4), 8 + r() * 8, `rgba(${190 * claro},${168 * claro},${135 * claro},.75)`, 1.1);
    for (const p of J.slice(1, -1)) { const G = g.createRadialGradient(p[0] - 2, p[1] - 3, 0, p[0], p[1], w0 * .85); G.addColorStop(0, '#7d6750'); G.addColorStop(1, '#1d140e'); g.fillStyle = G; g.beginPath(); g.arc(p[0], p[1], w0 * .8, 0, 7); g.fill(); }
    const f = S[N - 1]; pelo(g, f[0], f[1], f[2] + .5, 13, '#b7a283', 2); pelo(g, f[0], f[1], f[2] - .4, 11, '#b7a283', 2);
  }

  // ---------- asa: membrana translúcida, nervuras, manchas na borda, franja
  function asa(g, ax, ay, an, L, La, op = 1) {
    g.save(); g.translate(ax, ay); g.rotate(an); g.globalAlpha = op;
    const P = [[0, 0], [L * .18, -La * .42], [L * .5, -La * .62], [L * .82, -La * .56], [L * .97, -La * .28], [L, La * .02], [L * .9, La * .33], [L * .62, La * .5], [L * .3, La * .4], [L * .08, La * .14]];
    cam(g, P, true); const G = g.createLinearGradient(0, -La * .6, L * .9, La * .5); G.addColorStop(0, 'rgba(150,132,118,.42)'); G.addColorStop(.35, 'rgba(116,106,104,.42)'); G.addColorStop(.6, 'rgba(104,98,116,.44)'); G.addColorStop(.8, 'rgba(132,112,126,.42)'); G.addColorStop(1, 'rgba(120,120,120,.34)'); g.fillStyle = G; g.fill();
    g.save(); cam(g, P, true); g.clip();
    for (let i = 0; i < 16; i++) { const x = r() * L, y = (r() - .5) * La, R = 40 + r() * 90, q = g.createRadialGradient(x, y, 0, x, y, R), c = [[132, 116, 160], [180, 130, 135], [120, 135, 150], [180, 165, 125]][i % 4]; q.addColorStop(0, `rgba(${c},.17)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    for (let i = 0; i < 9; i++) { const v = i / 8, N = []; for (let k = 0; k <= 12; k++) { const u = k / 12; N.push([mix(L * .04, L * (1 - Math.abs(v - .45) * .14), u), mix(0, mix(-La * .5, La * .44, v), Math.sin(u * 1.62) ** .8) + Math.sin(u * 9 + i) * 1.6]); }
      g.strokeStyle = 'rgba(44,32,26,.85)'; g.lineWidth = 2.3; cam(g, N); g.stroke(); g.strokeStyle = 'rgba(222,200,176,.22)'; g.lineWidth = 1; g.translate(0, -2); g.stroke(); g.translate(0, 2);
      for (const [a, b] of N.slice(2)) for (let q = 0; q < 5; q++) pelo(g, a + r() * 26 - 13, b + r() * 4 - 2, .3 + r() * .5, 8 + r() * 7, 'rgba(42,30,24,.5)', 1.3); }
    for (const x of [.24, .36, .5, .58, .7, .8]) { g.strokeStyle = 'rgba(34,24,18,.45)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L * x, -La * .3 + r() * 20); g.lineTo(L * (x + .02), -La * .04 + r() * 26); g.stroke(); }
    for (let i = 0; i < 420; i++) { const u = .1 + r() * .86, y = -La * (.62 * Math.sin(Math.min(1, u * 1.25) * Math.PI * .5) - (u > .85 ? (u - .85) * 1.9 : 0)) + 3 + r() * r() * 15, esc = Math.sin(u * 27) > -.15; g.fillStyle = esc ? `rgba(26,18,13,${.6 + r() * .4})` : `rgba(226,205,150,${.55 + r() * .4})`; g.save(); g.translate(u * L, y); g.rotate(.1 + r() * .3); g.fillRect(0, 0, 7 + r() * 9, 2.6 + r() * 2); g.restore(); }
    const b = g.createLinearGradient(L * .2, -La * .5, L * .6, La * .2); b.addColorStop(0, 'rgba(255,255,255,0)'); b.addColorStop(.5, 'rgba(255,246,236,.20)'); b.addColorStop(.62, 'rgba(255,255,255,0)'); g.fillStyle = b; g.fillRect(0, -La, L, 2 * La);
    g.restore(); cam(g, P, true); g.strokeStyle = 'rgba(226,214,200,.75)'; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < 190; i++) { const u = i / 190, a = mix(.12, 1, u), y = a < .62 ? La * mix(.2, .5, Math.sin((a - .12) / .5 * Math.PI / 2)) : La * .5 * Math.cos((a - .62) / .38 * Math.PI / 2) ** .62; pelo(g, a * L, y, 1.25 - u * .6 + r() * .2, 15 + r() * 7, 'rgba(188,172,158,.5)', 1.1, .1); }
    g.restore();
  }

  const [cL, gL] = nova(), [cC, gC] = nova(), [cP, gP] = nova();
  // ---------- longe: pernas e asa de trás, fora de foco
  const pL = voo ? [[[430, 470], [330, 560], [300, 700], [350, 800]], [[700, 500], [760, 620], [840, 700], [830, 830]], [[740, 470], [900, 560], [1010, 690], [1120, 720]]]
    : [[[470, 450], [355, 345], [275, 560], [215, 770], [120, 880]], [[690, 470], [722, 195], [830, 500], [895, 730], [1015, 850]], [[740, 470], [840, 360], [1015, 92], [1240, 130], [1460, 298]]];
  for (const J of pL) perna(gL, J, 8, 4, .62);
  asa(gL, 655, 330, voo ? -1.25 : -.36, voo ? 560 : 690, 112, .62);

  // ---------- abdômen: 7 anéis com volume, luz de cima e barriga escura
  const g = gC, cheio = sangue, eixo = u => [mix(715, 1400, u), mix(452, voo ? 560 : 296, u) + Math.sin(u * Math.PI) * mix(8, 30, cheio) - Math.sin(u * 6) * 3], lar = u => mix(54, 20, u ** 1.5) * (1 + cheio * .85 * Math.sin(Math.min(1, u * 1.1) * Math.PI)) * (1 + .035 * Math.cos(u * 14 * Math.PI));
  const topo = [], base = [], nor = u => { const a = eixo(u), b = eixo(u + .01), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; };
  for (let i = 0; i <= 60; i++) { const u = i / 60, [x, y] = eixo(u), [nx, ny] = nor(u), w = lar(u); topo.push([x + nx * w, y + ny * w]); base.unshift([x - nx * w, y - ny * w]); }
  const ponta = [eixo(1)[0] + 46, eixo(1)[1] - (voo ? -3 : 4)]; const ab = () => { g.beginPath(); topo.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.quadraticCurveTo(...ponta, ...base[0]); base.forEach(p => g.lineTo(...p)); g.closePath(); };
  g.save(); ab(); g.clip();
  for (let i = 0; i < 400; i++) { const u = i / 400, [x, y] = eixo(u), [nx, ny] = nor(u), w = lar(u) + 2, G = g.createLinearGradient(x + nx * w, y + ny * w, x - nx * w, y - ny * w), s = (u * 7) % 1, an = Math.exp(-((((s + .5) % 1 - .5) / .12) ** 2)), vm = cheio * lim(Math.sin(u * 3.1) * 1.6);
    const c = (a, b) => a.map((v, k) => Math.round(mix(mix(v, [58, 36, 26][k], an * .62), b[k], vm * (1 - an * .35)))).join(','); G.addColorStop(0, `rgb(${c([150, 128, 102], [150, 52, 34])})`); G.addColorStop(.2, `rgb(${c([186, 163, 132], [236, 96, 62])})`); G.addColorStop(.5, `rgb(${c([128, 104, 80], [190, 34, 24])})`); G.addColorStop(.8, `rgb(${c([72, 46, 32], [112, 12, 10])})`); G.addColorStop(1, `rgb(${c([38, 20, 14], [50, 4, 6])})`);
    g.strokeStyle = G; g.lineWidth = 4; g.beginPath(); g.moveTo(x + nx * w, y + ny * w); g.lineTo(x - nx * w, y - ny * w); g.stroke(); }
  for (let k = 1; k < 7; k++) { const u = k / 7, [x, y] = eixo(u), [nx, ny] = nor(u), w = lar(u); for (const [d, cor, lw] of [[0, 'rgba(34,18,12,.75)', 4], [7, 'rgba(236,212,178,.5)', 3]]) { g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); g.moveTo(x + nx * w + d, y + ny * w); g.quadraticCurveTo(x + d + 12, y, x - nx * w + d, y - ny * w); g.stroke(); } }
  for (let i = 0; i < 520; i++) { const u = r(), [x, y] = eixo(u), [nx, ny] = nor(u), w = lar(u) * (r() * 1.9 - .95); pelo(g, x + nx * w, y + ny * w, -.2 + r() * .4, 8 + r() * 9, r() < .6 ? 'rgba(238,220,190,.42)' : 'rgba(30,18,12,.45)', 1.2); }
  if (cheio) { g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 6; k++) { const [x, y] = eixo((k + .5) / 7), w = lar((k + .5) / 7), G = g.createRadialGradient(x, y - w * .5, 0, x, y - w * .5, 34); G.addColorStop(0, `rgba(255,170,140,${.5 * cheio})`); G.addColorStop(1, 'rgba(255,120,90,0)'); g.fillStyle = G; g.fillRect(x - 40, y - w * .5 - 40, 80, 80); } }
  g.restore();
  for (let i = 0; i < 190; i++) { const u = r() ** .8, [x, y] = eixo(u), [nx, ny] = nor(u), s = r() < .5 ? 1 : -1, w = lar(u) * s; pelo(g, x + nx * w, y + ny * w, Math.atan2(ny * s, nx * s) + (s > 0 ? .8 : -.8), 15 + r() * 16, `rgba(214,194,162,${.4 + r() * .4})`, 1.2, s * .2); }

  // ---------- tórax corcunda
  const T = [[440, 500], [455, 420], [520, 345], [610, 308], [690, 322], [728, 392], [732, 470], [706, 560], [640, 622], [560, 620], [490, 580]], tor = () => cam(g, T, true);
  g.save(); tor(); g.clip(); let G = g.createRadialGradient(560, 385, 10, 600, 480, 250); G.addColorStop(0, '#d0b894'); G.addColorStop(.28, '#a89170'); G.addColorStop(.6, '#77624a'); G.addColorStop(.86, '#3c2c20'); G.addColorStop(1, '#1b120d'); g.fillStyle = G; g.fillRect(400, 280, 360, 370);
  for (let i = 0; i < 260; i++) { const x = 430 + r() * 310, y = 300 + r() * 330, R = 8 + r() * 26, q = g.createRadialGradient(x, y, 0, x, y, R), e = r() < .5; q.addColorStop(0, e ? 'rgba(40,26,16,.16)' : 'rgba(232,206,166,.13)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  for (const [P, w] of [[[[470, 520], [520, 430], [600, 350], [690, 318]], 12], [[[525, 560], [580, 470], [650, 395], [735, 345]], 15], [[[455, 470], [500, 395], [560, 335]], 8]]) { g.strokeStyle = 'rgba(52,34,22,.6)'; g.lineWidth = w; g.filter = 'blur(2px)'; cam(g, P); g.stroke(); g.filter = 'none'; }
  for (const [x, y, a, b] of [[668, 530, 36, 22], [606, 566, 24, 15]]) { const q = g.createRadialGradient(x - 8, y - 9, 2, x, y, a); q.addColorStop(0, '#a08a6a'); q.addColorStop(.7, '#5a4633'); q.addColorStop(1, '#20150f'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, a, b, -.4, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,12,8,.6)'; g.lineWidth = 2; g.stroke(); }
  for (let i = 0; i < 1500; i++) { const x = 435 + r() * 300, y = 305 + r() * 320, l = lim(1.15 - Math.hypot(x - 560, y - 390) / 230), an = Math.atan2(y - 700, x - 380) + 1.7 + r() * .5; pelo(g, x, y, an, 9 + r() * 12, r() < .72 ? `rgba(246,228,194,${.16 + l * .5})` : 'rgba(34,22,14,.45)', 1.25); }
  G = g.createLinearGradient(440, 330, 520, 420); G.addColorStop(0, 'rgba(255,240,214,.35)'); G.addColorStop(1, 'rgba(255,240,214,0)'); g.fillStyle = G; g.fillRect(400, 280, 360, 370); g.restore();
  for (let i = 0; i < 240; i++) { const k = r() * T.length, a = T[Math.floor(k)], b = T[(Math.floor(k) + 1) % T.length], f = k % 1, x = mix(a[0], b[0], f), y = mix(a[1], b[1], f), an = Math.atan2(y - 470, x - 595); if (y > 560) continue; pelo(g, x + (595 - x) * .03, y + (470 - y) * .03, an + .5 + r() * .3, 16 + r() * 20, `rgba(224,206,174,${.35 + r() * .5})`, 1.3, .3); }
  g.strokeStyle = '#c8b183'; g.lineWidth = 5; g.beginPath(); g.moveTo(700, 415); g.lineTo(756, 398); g.stroke(); g.fillStyle = '#e3cf9d'; g.beginPath(); g.ellipse(768, 396, 14, 9, -.1, 0, 7); g.fill();

  // ---------- cabeça, olho facetado, antenas, palpos e probóscide
  G = g.createRadialGradient(462, 595, 6, 475, 620, 66); G.addColorStop(0, '#8d7558'); G.addColorStop(1, '#1e140e'); g.fillStyle = G; g.beginPath(); g.ellipse(474, 618, 54, 50, -.6, 0, 7); g.fill();
  for (let i = 0; i < 130; i++) { const a = -2.6 + r() * 1.9; pelo(g, 474 + Math.cos(a) * 40, 612 + Math.sin(a) * 38, a + .2, 20 + r() * 24, `rgba(226,206,172,${.4 + r() * .4})`, 1.5); }
  const antena = (P, a) => { g.globalAlpha = a; g.strokeStyle = '#3a2c1f'; g.lineWidth = 5; cam(g, P); g.stroke(); for (let i = 0; i < 13; i++) { const u = i / 12, x = mix(P[0][0], P[2][0], u), y = mix(P[0][1], P[2][1], u) + Math.sin(u * 3.1) * 8; g.strokeStyle = '#e8dcc0'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9, y - 5); g.stroke(); for (const s of [-1, 1]) pelo(g, x, y, 3.6 + s * .75, 17 + r() * 10, 'rgba(222,208,178,.8)', 1.3); } g.globalAlpha = 1; };
  antena([[425, 612], [320, 585], [215, 528]], .45); antena([[412, 634], [290, 605], [172, 540]], 1);
  const tromba = (a, b, w, al) => { g.globalAlpha = al; for (const [c, k] of [['#150e0a', 1.3], ['#4b3a2a', 1], ['#927a5c', .3]]) { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2 - 8, (a[1] + b[1]) / 2 - 12, ...b); g.stroke(); } for (let i = 0; i < 60; i++) { const u = r(), x = mix(a[0], b[0], u), y = mix(a[1], b[1], u) - Math.sin(u * 3.1) * 6; pelo(g, x, y, 2.5 + (r() < .5 ? 1 : -1) * .6, 10 + r() * 8, 'rgba(206,188,156,.6)', 1.2); } for (const u of [.64, .82, .97]) { g.strokeStyle = '#f2ead4'; g.lineWidth = w * .95; g.beginPath(); g.moveTo(mix(a[0], b[0], u - .035), mix(a[1], b[1], u - .035) - 4 * (1 - u)); g.lineTo(mix(a[0], b[0], u + .03), mix(a[1], b[1], u + .03) - 3 * (1 - u)); g.stroke(); } g.globalAlpha = 1; };
  tromba([440, 668], [135, 900], 11, .5); tromba([422, 648], [100, 878], 13, 1);
  if (!voo) { g.strokeStyle = '#2a1d14'; g.lineWidth = 10; g.beginPath(); g.moveTo(440, 690); g.lineTo(345, 886); g.stroke(); g.setLineDash([9, 12]); g.strokeStyle = '#d8c69c'; g.lineWidth = 5; g.stroke(); g.setLineDash([]); }
  g.save(); g.beginPath(); g.ellipse(456, 642, 45, 42, .3, 0, 7); g.clip(); G = g.createRadialGradient(440, 622, 4, 458, 646, 52); G.addColorStop(0, '#a5cc3c'); G.addColorStop(.45, '#567f16'); G.addColorStop(1, '#0f1a04'); g.fillStyle = G; g.fillRect(400, 590, 120, 110);
  for (let j = 0; j < 22; j++) for (let i = 0; i < 24; i++) { const x = 408 + i * 4.6 + (j % 2) * 2.3, y = 598 + j * 4.1, d = Math.hypot(x - 442, y - 626); g.fillStyle = `rgba(214,246,110,${lim(.55 - d / 95)})`; g.beginPath(); g.arc(x - .5, y - .6, 1.25, 0, 7); g.fill(); g.strokeStyle = 'rgba(8,16,2,.55)'; g.lineWidth = .9; g.beginPath(); g.arc(x, y, 2.3, 0, 7); g.stroke(); } g.restore();
  g.fillStyle = 'rgba(255,255,240,.95)'; g.beginPath(); g.ellipse(434, 636, 6, 9, .2, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,220,110,.5)'; g.lineWidth = 2; g.beginPath(); g.ellipse(456, 642, 45, 42, .3, 2.6, 4.6); g.stroke();

  // ---------- perto: asa e pernas da frente
  asa(gP, 650, 345, voo ? -1.02 : -.262, voo ? 600 : 690, 122, .95);
  const pP = voo ? [[[590, 615], [450, 700], [410, 830], [470, 930]], [[680, 585], [720, 740], [830, 800], [800, 940]], [[740, 530], [900, 640], [1060, 760], [1200, 770]]]
    : [[[592, 618], [348, 470], [258, 828], [120, 930]], [[682, 588], [826, 316], [766, 784], [880, 862]], [[738, 534], [880, 440], [1122, 233], [1134, 684], [1340, 900]]];
  for (const J of pP) perna(gP, J, 10.5, 5, 1);
  for (const [x, y] of [[592, 616], [682, 586], [740, 532]]) { G = gP.createRadialGradient(x - 4, y - 5, 1, x, y, 19); G.addColorStop(0, '#a8916e'); G.addColorStop(.5, '#65523c'); G.addColorStop(1, '#1f150e'); gP.fillStyle = G; gP.beginPath(); gP.ellipse(x, y, 13, 9, -.5, 0, 7); gP.fill(); }
  const tudo = nova()[0], gt = tudo.getContext('2d'); gt.setTransform(1, 0, 0, 1, 0, 0); gt.filter = `blur(${2.6 * esc}px)`; gt.globalAlpha = .85; gt.drawImage(cL, 0, 0); gt.filter = 'none'; gt.globalAlpha = 1; gt.drawImage(cC, 0, 0); gt.drawImage(cP, 0, 0);
  return { tudo, longe: cL, corpo: cC, perto: cP, w: W, h: H };
}
// desenha com largura w, centrado em (x, y), girado e/ou espelhado
export const por = (g, m, x, y, w, { rot = 0, esp = false, a = 1, blur = 0, luz = 1 } = {}) => { g.save(); g.globalAlpha *= a; if (blur || luz !== 1) g.filter = `${blur ? `blur(${blur}px) ` : ''}brightness(${luz})`; g.translate(x, y); g.rotate(rot); if (esp) g.scale(-1, 1); g.drawImage(m.tudo, -w / 2, -w / 3, w, w / 1.5); g.restore(); };
