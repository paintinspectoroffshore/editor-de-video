// =====================================================================
//  CENAS — agentes em 2027 (DESIGN.md manda). LOOK do AN-07 (traço fino, faces brancas, 1 acento);
//  MUNDO próprio: a Torre 2027, um andar por fala, de elevador; o CTA é a torre à noite.
//  Protagonista: AG, agente-cápsula com visor e crachá (não é o cubo-robô do kit).
// =====================================================================
const aos = (i, p, n = 0) => VW(i, p, n);
const cai = (t0, h = 220, k = 160, damp = 0.6) => (1 - spring(TT, t0, { k, damp })) * h;
const ent = (t0, d = 0.45) => EZ.o2(clamp((TT - t0) / d));          // 0→1 suave
const sobe = (t0) => 860 * Math.pow(1 - clamp((TT - t0) / 0.42), 3);  // o andar chega de baixo (elevador)

// ---- luz: paletas do próprio kit (dia/noite) + duas intermediárias do mesmo traço
const PALS = {
  dia: { paper: '#ffffff', face: '#ffffff', edge: '#a4a4ac', inner: '#e0e0e4', accent: '#232327', text: '#5c5c64', textD: '#9a9aa2' },
  lembranca: { paper: '#ececee', face: '#f5f5f6', edge: '#9a9aa2', inner: '#d4d4d9', accent: '#232327', text: '#54545c', textD: '#8a8a92' },
  penumbra: { paper: '#2a2a30', face: '#2a2a30', edge: '#a6a6b2', inner: '#46464f', accent: '#f4f4f6', text: '#cacad2', textD: '#8a8a94' },
  noite: { paper: '#101014', face: '#101014', edge: '#8e8e9a', inner: '#34343c', accent: '#f4f4f6', text: '#b4b4be', textD: '#6a6a74' },
};
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixH = (a, b, u) => '#' + hx(a).map((v, i) => Math.round(lerp(v, hx(b)[i], clamp(u))).toString(16).padStart(2, '0')).join('');
function luz(a, b = a, u = 0) {
  for (const k in PALS[a]) PAL[k] = mixH(PALS[a][k], PALS[b][k], u);
  STYLE.paper = PAL.paper;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H); ctx.restore();
}
const LUZ_CLARA = '#f4f4f6';

// ---- faces
const frente = (x, y, z) => faceOf([x, y, z], [1, 0, 0], [0, 0, -1]);   // face para +y (baixo-esquerda)
const ladoL = (x, y, z) => faceOf([x, y, z], [0, -1, 0], [0, 0, -1]);   // face para +x, lida da frente para o fundo
const topo = (x, y, z) => faceOf([x, y, z], [1, 0, 0], [0, 1, 0]);
function circ(p, r, o = {}) { ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); if (o.fill !== false) { ctx.fillStyle = o.fill ?? PAL.face; ctx.fill(); } if (o.stroke !== false) { hair(o.stroke ?? PAL.edge); ctx.stroke(); } }
function poli(P, o = {}) { polyPath(P, o.closed !== false); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } if (o.stroke !== false) { hair(o.stroke ?? PAL.edge); ctx.stroke(); } }

// ---- AG, o agente: cápsula + cabeça com visor + antena + crachá
function ag(x, y, z, s = 1, o = {}) {
  let lift = (Math.sin(TT * 4.2 + (o.fase ?? 0)) * 0.5 + 0.5) * 2 * s;
  for (const hp of [].concat(o.hop ?? [])) { const u = (TT - hp) / 0.42; if (u > 0 && u < 1) lift += 4 * u * (1 - u) * 36 * s; }
  const zb = z + lift;
  ctx.save(); ctx.globalAlpha *= o.al ?? 1;
  if (lift > 8 * s) faceEll(topo(x, y, z), 0, 0, 14 * s, 14 * s, { stroke: PAL.inner });
  isoCyl(x, y, zb, 15 * s, 26 * s);
  const cb = isoP([x + 10.6 * s, y + 10.6 * s, zb + 17 * s]), U = ISO.u * s;
  ctx.beginPath(); ctx.rect(cb[0] - 6 * U, cb[1] - 4.5 * U, 12 * U, 9 * U); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();   // crachá
  polyPath([[cb[0] - 3.5 * U, cb[1] - 0.5 * U], [cb[0] + 3.5 * U, cb[1] - 0.5 * U]], false); hair(PAL.inner); ctx.stroke();
  const c = isoP([x, y, zb + 26 * s + 14 * s]), R = 15 * U;
  const top = isoP([x, y, zb + 26 * s + 29 * s]), sway = Math.sin(TT * 3 + (o.fase ?? 0)) * 2 * U;
  polyPath([top, [top[0] + sway, top[1] - 11 * U]], false); hair(PAL.edge); ctx.stroke(); circ([top[0] + sway, top[1] - 12 * U], 2.6 * U);
  circ(c, R);
  if (o.fone) { ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.16, Math.PI * 1.08, Math.PI * 1.92); hair(PAL.edge); ctx.stroke(); circ([c[0] - R * 1.08, c[1] + 2 * U], 3.4 * U); polyPath([[c[0] - R * 1.08, c[1] + 4 * U], [c[0] - R * 0.5, c[1] + R * 0.95]], false); hair(PAL.edge); ctx.stroke(); }
  const vx = c[0] - 2.5 * U, vy = c[1] + 1.5 * U;
  poli(rrectPts(vx - 10.5 * U, vy - 5 * U, 21 * U, 10 * U, 4.5 * U, 4), { fill: PAL.face });
  const pis = mod(TT + (o.fase ?? 0) * 0.37, 3.3) < 0.1, ec = o.heroi ? PAL.accent : PAL.edge;
  for (const ex of [-4.5, 4.5]) { if (pis) { polyPath([[vx + ex * U - 2 * U, vy], [vx + ex * U + 2 * U, vy]], false); hair(ec); ctx.stroke(); } else circ([vx + ex * U, vy], 2.1 * U, { fill: ec, stroke: false }); }
  if (o.braco) {   // 'oi' (acena) ou 'cont' (continência)
    const sh = isoP([x + 11 * s, y - 6 * s, zb + 22 * s]);
    const a = o.braco === 'oi' ? -1.2 + Math.sin(TT * 10) * 0.45 : -2.2;
    const hand = [sh[0] + Math.cos(a) * 22 * U, sh[1] + Math.sin(a) * 22 * U];
    polyPath([sh, hand], false); hair(PAL.edge); ctx.stroke(); circ(hand, 3 * U);
  }
  ctx.restore();
  return { cabeca: c, R, zTop: zb + 55 * s };
}
// pessoa: pino com cabeça (sem visor, sem antena)
function pessoa(x, y, z, s = 1, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.al ?? 1;
  isoCyl(x, y, z, 12 * s, 30 * s);
  const p = isoP([x, y, z + 30 * s + 13 * s]); circ(p, 12 * s * ISO.u);
  if (o.fone) { ctx.beginPath(); ctx.arc(p[0], p[1], 14 * s * ISO.u, Math.PI * 1.1, Math.PI * 1.9); hair(PAL.edge); ctx.stroke(); }
  ctx.restore();
}
function cadeira(x, y, z, o = {}) { isoBox(x, y, z, 34, 34, 18, { r: 6 }); isoPanelY(x, y - 4, z + 18, 34, o.alto ?? 30, 4, { r: 4 }); }

// ---- sala em corte (casa de bonecas) + elevador na parede da esquerda
function sala(o) {
  const { w, d, h } = o;
  setIso({ ox: CX + (o.dx ?? 0), oy: o.oy + sobe(o.t0), u: o.u });
  isoBox(-w / 2 - 12, -d / 2 - 12, -14, w + 12, d + 12, 14, { r: 4 });
  if (o.esq !== false) isoPanelX(-w / 2 - 12, -d / 2 - 12, 0, d + 12, h, 12);
  if (o.fundo !== false) isoPanelY(-w / 2, -d / 2 - 12, 0, w, h, 12);
}
// porta de elevador: centro y=yc na parede x=-w/2; abre em ta, fecha até tf. Mostrador com o andar.
function elevador(w, yc, n, ta, tf, o = {}) {
  const f = ladoL(-w / 2, yc + 45, 140);
  const a = clamp(ent(ta, 0.35) - ent(tf - 0.45, 0.35));
  faceRR(f, -6, -6, 102, 146, 4, { fill: PAL.face, stroke: PAL.edge });
  faceRR(f, 0, 0, 90, 140, 2, { fill: o.luz ? LUZ_CLARA : PAL.inner, stroke: PAL.edge });
  const lw = 45 * (1 - a);
  if (lw > 0.5) { faceRR(f, 0, 0, lw, 140, 0, { fill: PAL.face, stroke: PAL.edge }); faceRR(f, 90 - lw, 0, lw, 140, 0, { fill: PAL.face, stroke: PAL.edge }); }
  faceRR(f, 25, -36, 40, 22, 4, { fill: PAL.face, stroke: PAL.edge });
  const nn = TT > tf - 0.3 && o.prox ? n + 1 : n;
  isoText(f, '▲' + nn, 45, -19, 15, { align: 'center', font: SANS, weight: 600, color: PAL.text });
  return [-w / 2 + 40, yc];
}
// AG sai do elevador (pula até o alvo)
function chegada(de, para, t0, d = 0.6) { const u = ent(t0, d); return [lerp(de[0], para[0], u), lerp(de[1], para[1], u)]; }

// ---- textos de tela (depois da câmera, tamanho de tela)
function texto(str, y, tam, at, o = {}) {
  DEFER.push(() => {
    if (TT < at) return; const a = clamp(spring(TT, at, { k: 120, damp: 0.8 })); if (a <= 0.001) return;
    ctx.save(); ctx.globalAlpha = a; let t = tam; ctx.font = `${o.peso ?? 400} ${t}px ${SANS}`;
    const w = ctx.measureText(str).width, max = o.max ?? 860; if (w > max) { t = tam * max / w; ctx.font = `${o.peso ?? 400} ${t}px ${SANS}`; }
    ctx.fillStyle = o.cor ?? PAL.text; ctx.textAlign = o.al ?? 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(str, o.x ?? CX, y + (1 - a) * 18); ctx.restore();
  });
}
const numero = (fmt, alvo, y, tam, at, o = {}) => texto(fmt(alvo * (1 - Math.pow(1 - clamp((TT - at) / 0.9), 3))), y, tam, at, { peso: 700, cor: PAL.accent, ...o });
const fonte = (str, y, at) => texto('Fonte: ' + str, y, 26, at, { cor: PAL.textD });
function andar(n) { DEFER.push(() => { ctx.save(); ctx.font = `600 24px ${SANS}`; ctx.fillStyle = PAL.textD; ctx.textAlign = 'left'; ctx.fillText(`TORRE 2027 · ${n}º ANDAR`, 70, 282); ctx.restore(); }); }
// legenda da voz: grupos de até 4 palavras, a palavra falada no acento
const GRUPOS = []; VOICE.lines.forEach((l) => { let g = []; l.words.forEach((w, n) => { g.push(w); if (g.length >= 4 || /[.,:?!]$/.test(w.w) || n === l.words.length - 1) { GRUPOS.push(g); g = []; } }); });
function legenda() {
  DEFER.push(() => {
    const n = GRUPOS.findIndex((g, j) => TT >= g[0].t0 - 0.05 && TT < (GRUPOS[j + 1]?.[0].t0 ?? DURATION) - 0.05); if (n < 0) return;
    const g = GRUPOS[n]; ctx.save(); let tam = 48; ctx.font = `500 ${tam}px ${SANS}`;
    const sep = ctx.measureText(' ').width; let larg = g.reduce((a, w) => a + ctx.measureText(w.w).width, 0) + sep * (g.length - 1);
    if (larg > 860) { tam *= 860 / larg; ctx.font = `500 ${tam}px ${SANS}`; larg = 860; }
    let x = CX - larg / 2; const y = 1500; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    for (const w of g) { const on = TT >= w.t0 - 0.03 && TT < w.t1 + 0.08; ctx.fillStyle = on ? PAL.accent : PAL.textD; ctx.fillText(w.w, x, y); x += ctx.measureText(w.w).width + sep; }
    ctx.restore();
  });
}

// =====================================================================
// 1 · TÉRREO, RH: a fila de contratação é de caixas com agentes; as férias vão para o lixo
// =====================================================================
function cena0() {
  const i = 0, t0 = T0[i], tG = aos(i, 'gente'), tV = aos(i, 'vai', 1), tA = aos(i, 'agentes'), tE = aos(i, 'eles'), tF = aos(i, 'ferias'), fim = TF(i);
  luz('dia');
  const w = 520, d = 400, h = 230;
  sala({ w, d, h, u: 0.92, oy: 1100, t0 });
  const fb = (x) => frente(x, -d / 2, 210);
  for (const x of [-230, -160, 180]) { faceRR(fb(x), 0, 0, 48, 74, 4, { fill: PAL.face, stroke: PAL.edge }); faceLine(fb(x), [[24, 0], [24, 74]]); faceLine(fb(x), [[0, 37], [48, 37]]); }
  const tSu = aos(i, 'sua'), tNa = aos(i, 'nao'), tCt = aos(i, 'contratar');
  if (TT > tSu) { const z = 110 + cai(tSu, 160, 170, 0.5); isoPanelY(-60, -d / 2, z, 180, 86, 8, { r: 8 }); isoText(frente(-60, -d / 2 + 8, z + 86), '2027', 90, 68, 60, { align: 'center', font: SANS, weight: 300, color: PAL.text }); }
  const elv = elevador(w, 40, 1, fim - 1.0, fim, { prox: true });
  // balcão do RH + placa CONTRATA-SE (balança em "gente")
  if (TT > tNa) { const zb = cai(tNa, 180, 170, 0.55); isoBox(-40, -120, zb, 230, 56, 66, { r: 6 }); isoText(frente(-40, -64, zb + 66), 'RH', 115, 44, 30, { align: 'center', font: SANS, weight: 600, color: PAL.text }); }
  const bal = kick(TT, tG, { k: 120, damp: 0.25 }) * 14;
  if (TT > tNa + 0.3) line3([[70, -92, 66], [70 + bal, -92, 130]]);
  if (TT > tNa + 0.3) isoPanelY(10 + bal, -94, 130, 150, 40, 6, { r: 6 }); if (TT > tNa + 0.3) isoText(frente(10 + bal, -88, 170), 'CONTRATA-SE', 75, 27, 19, { align: 'center', font: SANS, weight: 600, color: PAL.text });
  // a fila: 3 pessoas que saem em "Vai", 3 caixas AGENTE que caem em "agentes"
  const Q = [[60, -10], [60, 70], [60, 150]];
  Q.forEach(([x, y], j) => {
    if (TT > tCt + j * 0.12 && TT < tV + 1.2) { const sai = ent(tV + j * 0.1, 0.8); pessoa(x + sai * 260, y, cai(tCt + j * 0.12, 200), 1, { al: 1 - clamp((sai - 0.6) / 0.4) }); }
    const tc = tA + 0.1 + j * 0.15, to = tA + 0.75 + j * 0.12;
    if (TT > tc) {
      const z = cai(tc, 300, 170, 0.55), hb = lerp(50, 7, ent(to, 0.22));
      isoBox(x - 28, y - 28, z, 56, 56, hb, { r: 3 });
      if (hb > 30) { isoText(frente(x - 28, y + 28, z + hb), 'AGENTE', 28, 30, 12, { align: 'center', font: SANS, weight: 700, color: PAL.text }); faceLine(topo(x - 28, y - 28, z + hb), [[28, 0], [28, 56]], PAL.edge); }
      if (TT > to && j > 0) ag(x, y, z + hb, 0.9, { hop: to, fase: j });
    }
  });
  // o AG da 1ª caixa é o protagonista: vai até o elevador no fim
  const to0 = tA + 0.75;
  if (TT > to0) {
    const u = ent(fim - 1.0, 0.55), x = lerp(Q[0][0], elv[0], u), y = lerp(Q[0][1], elv[1], u), al = 1 - ent(fim - 0.4, 0.25);
    ag(x, y, lerp(7, 0, u), 0.9, { hop: [to0, fim - 1.0], heroi: true, al });
  }
  // lixeira + cadeira de praia com guarda-sol (as férias) caindo dentro
  const lx = 200, ly = 150;
  isoCyl(lx, ly, 0, 32, 64); faceEll(topo(lx, ly, 64), 0, 0, 26, 26, { stroke: PAL.inner });
  if (TT > tE) {
    const z = 64 + (TT < tF - 0.1 ? 260 + Math.sin(TT * 3) * 6 : cai(tF - 0.1, 260, 140, 0.5)), inc = TT > tF ? 0.35 : 0;
    const pc = (dx, dy, dz) => [lx + dx + dz * inc, ly + dy, z + dz];
    line3([pc(-24, -8, 0), pc(4, -8, 34), pc(22, -8, 10)]); line3([pc(-24, 10, 0), pc(4, 10, 34), pc(22, 10, 10)]);
    poli([pc(-24, -8, 2), pc(4, -8, 34), pc(4, 10, 34), pc(-24, 10, 2)].map(isoP), { fill: PAL.face });
    line3([pc(10, 0, 0), pc(10, 0, 92)]);
    const cone = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * TAU; cone.push(pc(10 + Math.cos(a) * 42, Math.sin(a) * 42, 76)); }
    const ap = pc(10, 0, 98), P = cone.map(isoP);
    poli(hull2(P.concat([isoP(ap)])), { fill: PAL.face }); for (let k = 0; k < 12; k += 2) line3([ap, cone[k]], PAL.edge);
  }
  texto('em 2027, sua concorrência vai contratar', 370, 40, t0 + 0.3);
  texto('AGENTES', 478, 108, tA, { peso: 700, cor: PAL.accent });
  texto('e eles não tiram férias', 548, 42, tE);
  andar(1); legenda();
}

// =====================================================================
// 2 · 2º ANDAR, LEMBRANÇA DE 2026: maquete do Brasil, 14 de 25 sedes ganham antena (56%)
// =====================================================================
const BR = [[-0.95, -0.35], [-0.75, -0.55], [-0.45, -0.6], [-0.2, -0.78], [0.05, -0.85], [0.25, -0.7], [0.45, -0.55], [0.75, -0.45], [0.97, -0.28], [0.9, -0.05], [0.7, 0.2], [0.55, 0.45], [0.35, 0.6], [0.2, 0.78], [0.05, 0.97], [-0.12, 0.85], [-0.06, 0.65], [-0.25, 0.45], [-0.42, 0.3], [-0.58, 0.1], [-0.8, 0.02], [-1, -0.15]].map(([a, b]) => [a * 250, b * 240]);
const dentro = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const SEDES = (() => { const r = RNG(77).f, C = []; for (let x = -220; x <= 220; x += 58) for (let y = -200; y <= 220; y += 58) { const jx = x + (r() - 0.5) * 18, jy = y + (r() - 0.5) * 18; if (dentro(BR, jx, jy) && dentro(BR, jx + 14, jy + 14) && dentro(BR, jx - 14, jy - 14)) C.push([jx, jy, 26 + r() * 54]); } C.sort((a, b) => r() - 0.5); const S = C.slice(0, 25); const ant = S.map((_, k) => k).sort(() => r() - 0.5).slice(0, 14); S.forEach((s, k) => { s[3] = ant.indexOf(k); }); return S.sort((a, b) => a[0] + a[1] - b[0] - b[1]); })();
function cena1() {
  const i = 1, t0 = T0[i], tV = aos(i, 'volta'), tI = aos(i, 'idc'), tC = aos(i, 'cinquenta'), tCe = aos(i, 'cento'), fim = TF(i);
  luz('lembranca');
  setIso({ ox: CX + 10, oy: 1060 + sobe(t0), u: 0.84 });
  isoBox(-300, -280, -40, 590, 560, 40, { r: 22 });
  // calendário de mesa (no canto do fundo): 2027 desfolha para 2026
  const cx = 150, cy = -250;
  isoPanelY(cx, cy, 0, 110, 86, 10, { r: 6 });
  const fc = frente(cx, cy + 10, 86); faceLine(fc, [[14, 8], [96, 8]], PAL.edge);
  isoText(fc, TT < tV + 0.15 ? '2027' : '2026', 55, 62, 40, { align: 'center', font: SANS, weight: 600, color: PAL.text });
  // maquete do Brasil
  const zM = 14 * ent(tI - 0.3, 0.4);
  if (TT > tI - 0.3) {
    poli(BR.map(([x, y]) => iso(x, y, 0)), { fill: PAL.face, stroke: PAL.inner });
    poli(BR.map(([x, y]) => iso(x, y, zM)), { fill: PAL.face, stroke: PAL.edge });
    isoText(topo(-250, -240, zM), 'BRASIL', 60, 330, 30, { font: SANS, weight: 600, color: PAL.textD });
    SEDES.forEach(([x, y, h, ka], k) => {
      const tk = tI + 0.05 + k * 0.025; if (TT < tk) return;
      const z = zM + cai(tk, 120, 200, 0.6);
      isoBox(x - 12, y - 12, z, 24, 24, h, { r: 2 });
      if (ka >= 0) {
        const ta = tC + ka * ((aos(i, 'agentes') + 0.2 - tC) / 13);
        if (TT > ta) { const g = ent(ta, 0.2); line3([[x, y, z + h], [x, y, z + h + 24 * g]]); const p = isoP([x, y, z + h + 26 * g]); circ(p, 3.2, { fill: ka === 13 || (TT < ta + 0.4) ? PAL.accent : PAL.edge, stroke: PAL.edge }); }
      }
    });
  }
  // AG na beira da mesa; a folha de 2027 voa do calendário e cai na cabeça dele
  const a = ag(-215, 215, 0, 1.45, { heroi: true, hop: t0 + 0.2 });
  if (TT > tV + 0.15) {
    const p0 = isoP([cx + 55, cy + 10, 60]), p1 = [a.cabeca[0], a.cabeca[1] - a.R * 0.9], u = ent(tV + 0.15, 1.1);
    const px = lerp(p0[0], p1[0], u), py = lerp(p0[1], p1[1], u) - Math.sin(u * Math.PI) * 220, rot = (1 - u) * 5 + u * 0.3;
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot); poli(rrectPts(-34, -24, 68, 48, 3, 2), { fill: PAL.face });
    ctx.font = `600 22px ${SANS}`; ctx.fillStyle = PAL.text; ctx.textAlign = 'center'; ctx.fillText('2027', 0, 9); ctx.restore();
  }
  texto('◀◀ 2026', 370, 46, tV, { peso: 600 });
  numero((v) => Math.round(v) + '%', 56, 480, 112, tC);
  texto('das grandes empresas no Brasil', 548, 36, aos(i, 'grandes'));
  texto('já usavam agentes de IA', 590, 36, aos(i, 'usavam'));
  fonte('IDC para Microsoft · jun/2026', 636, tI);
  andar(2); legenda();
}

// =====================================================================
// 3 · 3º ANDAR, MEDVI: cofrinho → torre de moedas que racha a viga; cadeiras vazias com teia
// =====================================================================
function cena2() {
  const i = 2, t0 = T0[i], tM = aos(i, 'medvi'), tV = aos(i, 'vinte'), tQ = aos(i, 'quatrocentos'), tS = aos(i, 'sem'), fim = TF(i);
  luz('dia');
  const w = 420, d = 340, h = 230;
  sala({ w, d, h, u: 0.95, oy: 1110, t0 });
  // janela com sol: raios finos no chão
  const fj = frente(40, -d / 2, 200); faceRR(fj, 0, 0, 110, 90, 4, { fill: PAL.face, stroke: PAL.edge }); faceLine(fj, [[55, 0], [55, 90]]);
  for (const k of [0, 1, 2]) { const x0 = 44 + k * 36; poli([iso(x0, -d / 2, 0), iso(x0 + 24, -d / 2, 0), iso(x0 + 84, 60, 0), iso(x0 + 60, 60, 0)], { stroke: PAL.inner }); }
  const elv = elevador(w, 60, 3, t0 + 0.15, fim + 9);
  // cabideiro de crachás sem dono
  line3([[160, -120, 0], [160, -120, 150]]); for (const s of [-1, 1]) line3([[160, -120, 140], [160 + s * 20, -120, 150]]);
  [[-14, 0], [0, 1], [14, 2]].forEach(([dx, k]) => { const sw = Math.sin(TT * 2 + k) * 3, p = isoP([160 + dx, -120, 128]); polyPath([p, [p[0] + sw, p[1] + 22]], false); hair(PAL.inner); ctx.stroke(); poli(rrectPts(p[0] + sw - 8, p[1] + 22, 16, 12, 2, 2), { fill: PAL.face }); });
  // torre de moedas + viga do teto
  const tx = -40, ty = -80, nC = Math.round(lerp(2, 32, ent(tQ + 0.25, 1.3))), zTop = nC * 8.2;
  const desenhaTorre = (z0, z1) => { for (let k = 0; k < nC; k++) { const z = k * 8.2; if (z >= z0 && z < z1) isoCyl(tx, ty, z, 26, 7); } };
  if (TT > t0 + 0.4) desenhaTorre(0, h);
  const racha = zTop > h - 10, ab = racha ? ent(tQ + 1.05, 0.3) : 0;
  isoBox(-w / 2, ty - 12, h, (w / 2 + tx - 30) + 0, 24, 16, { r: 2 });
  isoBox(tx + 30 + 0, ty - 12, h + ab * 10, w / 2 - tx - 30, 24, 16, { r: 2 });
  if (racha) { const p = isoP([tx, ty, h + 16]); for (const a of [-2.4, -1.9, -1.2, -0.7]) { polyPath([p, [p[0] + Math.cos(a) * 40 * ab, p[1] + Math.sin(a) * 26 * ab]], false); hair(PAL.edge); ctx.stroke(); } }
  if (TT > t0 + 0.4) desenhaTorre(h, 1e9);
  // mesa com o cofrinho
  isoBox(-170, 0, 0, 130, 70, 46, { r: 6 });
  if (TT > tV - 0.1) {
    const z = 46 + cai(tV - 0.1, 220, 170, 0.5), p = isoP([-105, 35, z + 24]);
    circ([p[0] + 6, p[1] + 2], 0); poli(ellipsePts(p[0], p[1], 34, 24, 0, 28), { fill: PAL.face });
    poli(ellipsePts(p[0] - 33, p[1] + 2, 7, 9, 0, 16), { fill: PAL.face }); circ([p[0] - 35, p[1]], 1.4, { fill: PAL.edge, stroke: false }); circ([p[0] - 31, p[1] + 4], 1.4, { fill: PAL.edge, stroke: false });
    poli([[p[0] - 18, p[1] - 19], [p[0] - 10, p[1] - 32], [p[0] - 5, p[1] - 21]], { fill: PAL.face });
    for (const lx of [-18, -6, 10, 22]) { polyPath([[p[0] + lx, p[1] + 20], [p[0] + lx, p[1] + 30]], false); hair(PAL.edge); ctx.stroke(); }
    polyPath([[p[0] - 6, p[1] - 23], [p[0] + 10, p[1] - 23]], false); hair(PAL.accent, 3); ctx.stroke();
    ctx.beginPath(); ctx.arc(p[0] + 38, p[1] - 4, 5, 0, Math.PI * 1.5); hair(PAL.edge); ctx.stroke();
    // moedas voando do cofrinho para a torre
    for (let k = 0; k < 6; k++) { const tk = tQ + k * 0.14, u = clamp((TT - tk) / 0.5); if (u <= 0 || u >= 1) continue; const q = isoP([tx, ty, 10]); poli(ellipsePts(lerp(p[0], q[0], u), lerp(p[1] - 22, q[1], u) - Math.sin(u * Math.PI) * 90, 9, 5, 0, 14), { fill: PAL.face }); }
  }
  // 4 cadeiras vazias em volta da mesa redonda (teia em "sem")
  const mx = 110, my = 80;
  const CAD = [[mx - 17, my - 92], [mx - 92, my - 17], [mx + 58, my - 17], [mx - 17, my + 58]];
  CAD.slice(0, 2).forEach(([x, y]) => cadeira(x, y, 0));
  isoCyl(mx, my, 0, 10, 44); isoCyl(mx, my, 44, 44, 6);
  CAD.slice(2).forEach(([x, y]) => cadeira(x, y, 0));
  if (TT > tS) CAD.forEach(([x, y], k) => { const g = ent(tS + k * 0.1, 0.35), p = isoP([x, y - 4, 48]); for (const a of [0.2, 0.7, 1.2]) { polyPath([p, [p[0] + Math.cos(a) * 22 * g, p[1] + Math.sin(a) * 22 * g]], false); hair(PAL.inner); ctx.stroke(); } for (const r of [9, 16]) { ctx.beginPath(); ctx.arc(p[0], p[1], r * g, 0.2, 1.2); hair(PAL.inner); ctx.stroke(); } });
  const pos = chegada(elv, [-40, 110], t0 + 0.5);
  ag(pos[0], pos[1], 0, 1, { heroi: true, hop: [t0 + 0.5, tS + 0.1] });
  texto('MEDVI', 360, 64, tM, { peso: 700 });
  texto('abriu com US$ 20 mil', 418, 40, tV);
  numero((v) => 'US$ ' + Math.round(v) + ' mi', 401, 522, 100, tQ);
  texto('em vendas, quase sem funcionários', 578, 34, aos(i, 'quase'));
  fonte('The New York Times · abr/2026', 618, tQ + 0.6);
  andar(3); legenda();
}

// =====================================================================
// 4 · 4º ANDAR, CENTRAL DE ATENDIMENTO: 4 de 9 pessoas viram agentes; o custo desce o escorregador
// =====================================================================
function cena3() {
  const i = 3, t0 = T0[i], tN = aos(i, 'nove'), tC = aos(i, 'cinco'), tCu = aos(i, 'custo'), tD = aos(i, 'despencou'), fim = TF(i);
  luz('dia');
  const w = 560, d = 380, h = 230;
  sala({ w, d, h, u: 0.84, oy: 1080, t0 });
  const elv = elevador(w, 80, 4, t0 + 0.15, fim + 9);
  // lâmpadas penduradas acesas (luz fria)
  for (const x of [-150, 0, 150]) { line3([[x, -20, h + 50], [x, -20, h - 30]]); isoCyl(x, -20, h - 44, 20, 14); const p = isoP([x, -20, h - 46]); for (const s of [-1, 1]) { polyPath([[p[0] + s * 12, p[1] + 4], [p[0] + s * 46, p[1] + 90]], false); hair(PAL.inner); ctx.stroke(); } }
  // 9 baias; troca 4 pessoas (0,4,5,8) por AGs em "cinco"
  const XS = [-170, -50, 70], YS = [-120, -10, 100], TROCA = [0, 4, 5, 8];
  let k = 0;
  for (const y of YS) for (const x of XS) {
    const j = k++, tb = t0 + 0.3 + j * 0.04;
    isoPanelX(x + 34, y - 26, 0, 52, 60, 4, { r: 2 });
    isoBox(x - 30, y - 26, 0, 64, 44, 34, { r: 4 });
    isoBox(x + 10, y - 20, 34, 16, 12, 6, { r: 2 });   // telefone
    if (TT > tN - 0.6 && TT < tC + 0.2) { const p = isoP([x + 18, y - 14, 46]); if (blinkOn(TT, 0.25, j * 0.07)) for (const r of [8, 13]) { ctx.beginPath(); ctx.arc(p[0], p[1], r, -2.3, -0.8); hair(PAL.edge); ctx.stroke(); } }
    const tr = TROCA.indexOf(j);
    if (tr < 0) { if (TT > tb) pessoa(x - 6, y + 34, cai(tb, 160), 1, { fone: true }); continue; }
    const ts = tC + tr * 0.12, sai = ent(ts, 0.45);
    if (TT < ts + 0.45 && TT > tb) pessoa(x - 6, y + 34 + sai * 150, cai(tb, 160), 1, { fone: true, al: 1 - sai });
    if (TT > ts + 0.3) {
      const a = ag(x - 6, y + 34, cai(ts + 0.3, 200, 170, 0.55), 0.95, { fone: true, fase: j });
      if (j === 4 && TT > ts + 0.7) for (const [dx, dy] of [[-30, -18], [26, -26]]) { const p = [a.cabeca[0] + dx, a.cabeca[1] + dy + Math.sin(TT * 8 + dx) * 2]; poli(rrectPts(p[0] - 9, p[1] - 4, 18, 8, 3, 2), { fill: PAL.face }); for (const r of [11, 16]) { ctx.beginPath(); ctx.arc(p[0], p[1], r, -2.4, -0.8); hair(PAL.inner); ctx.stroke(); } }
    }
  }
  // escorregador do custo
  isoBox(190, -150, 0, 56, 50, 130, { r: 3 });
  const R0 = [196, -100, 130], R1 = [226, 160, 0];
  poli([iso(R0[0], R0[1], R0[2]), iso(R0[0] + 44, R0[1], R0[2]), iso(R1[0] + 44 - 30, R1[1], 0), iso(R1[0] - 30, R1[1], 0)], { fill: PAL.face });
  line3([[R0[0], R0[1], R0[2] + 10], [R1[0] - 30, R1[1], 10]]); line3([[R0[0] + 44, R0[1], R0[2] + 10], [R1[0] + 14, R1[1], 10]]);
  const u = ent(tD - 0.1, 0.55), bq = Math.abs(kick(TT, tD + 0.45, { k: 260, damp: 0.3 })) * 30;
  const bp = isoP([lerp(R0[0] + 22, R1[0] - 8, u), lerp(R0[1] + 12, R1[1] + 20, u), lerp(R0[2] + 18, 18, u) + bq]);
  poli(ellipsePts(bp[0], bp[1], 20, 18, 0, 20), { fill: PAL.face }); poli([[bp[0] - 6, bp[1] - 17], [bp[0] + 6, bp[1] - 17], [bp[0], bp[1] - 26]], { fill: PAL.face });
  ctx.font = `700 20px ${SANS}`; ctx.fillStyle = TT > tD ? PAL.accent : PAL.text; ctx.textAlign = 'center'; ctx.fillText('$', bp[0], bp[1] + 7);
  const pos = chegada(elv, [-250 + 40, 150], t0 + 0.5);
  ag(pos[0], pos[1], 0, 0.95, { heroi: true, hop: t0 + 0.5 });
  texto('SALESFORCE · suporte', 368, 42, t0 + 0.2, { peso: 600 });
  texto('9 mil →', 478, 86, tN, { peso: 700, x: 360, cor: PAL.text });
  texto('5 mil', 478, 86, tC, { peso: 700, x: 650, cor: PAL.accent });
  texto('pessoas · custo do suporte −17%', 545, 36, tCu);
  fonte('Fortune · 2025', 590, tCu);
  andar(4); legenda();
}

// =====================================================================
// 5 · 5º ANDAR, BANCO DE DADOS: DELETE gigante, cilindros somem em 9 s, a luz apaga; o dado
// =====================================================================
function cena4() {
  const i = 4, t0 = T0[i], tP = aos(i, 'perfeito'), tAp = aos(i, 'apagou'), tB = aos(i, 'banco'), tSg = aos(i, 'segundos'), tCf = aos(i, 'confessou'), fim = TF(i);
  const tv = [0, 1, 2, 3].map((k) => lerp(tB, tSg, k / 3));
  if (TT < tv[0]) luz('dia');
  else if (TT < tv[0] + 0.32) luz(mod(TT - tv[0], 0.16) < 0.08 ? 'penumbra' : 'dia');
  else if (TT < tSg) luz('penumbra');
  else luz('penumbra', 'noite', ent(tSg, 0.3));
  const w = 480, d = 360, h = 230;
  sala({ w, d, h, u: 0.92, oy: 1110, t0, esq: false });
  // placa NÃO MEXA (balança em "perfeito") e cronômetro de parede
  const sh = kick(TT, tP, { k: 140, damp: 0.25 }) * 10;
  isoPanelY(-210 + sh, -d / 2, 150, 170, 56, 6, { r: 6 }); isoText(frente(-210 + sh, -d / 2 + 6, 206), 'NÃO MEXA', 85, 37, 26, { align: 'center', font: SANS, weight: 700, color: PAL.text });
  isoPanelY(50, -d / 2, 160, 150, 56, 8, { r: 8 });
  const seg = Math.min(9, Math.floor(9 * clamp((TT - tAp - 0.3) / (tSg + 0.25 - tAp - 0.3))));
  isoText(frente(50, -d / 2 + 8, 216), '00:0' + seg, 75, 40, 32, { align: 'center', weight: 600, color: TT > tAp ? PAL.accent : PAL.text });
  // porta de luz do elevador no fim (a ponte)
  if (TT > fim - 0.55) { const g = ent(fim - 0.55, 0.3); faceRR(frente(-20 - 30 * g, -d / 2, 140), 0, 0, 60 * g + 1, 140, 2, { fill: LUZ_CLARA, stroke: PAL.edge }); }
  // 4 cilindros do banco de dados
  [-60, 30, 120, 200].forEach((x, k) => {
    const g = 1 - ent(tv[k], 0.28); if (g <= 0.02) { if (TT < tv[k] + 0.5) { const p = isoP([x, -90, 40]); for (let r = 0; r < 6; r++) { const a = r / 6 * TAU, e = ent(tv[k], 0.5); polyPath([[p[0] + Math.cos(a) * 20 * e, p[1] + Math.sin(a) * 14 * e], [p[0] + Math.cos(a) * 34 * e, p[1] + Math.sin(a) * 24 * e]], false); hair(PAL.edge); ctx.stroke(); } } return; }
    for (let s = 0; s < 3; s++) isoCyl(x, -90, s * 27 * g, 32 * g, 22 * g);
  });
  // teclado gigante com DELETE
  const kx = -230, ky = 40;
  isoBox(kx, ky, 0, 310, 120, 16, { r: 10 });
  const ft = topo(kx, ky, 16);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) faceSlab(ft, 14 + c * 31, 14 + r * 32, 24, 24, 4, { edge: PAL.edge, creaseC: PAL.inner });
  const press = TT > tAp + 0.4 ? 3 : 0;
  faceSlab(topo(kx, ky, 16 - press), 236, 14, 60, 88, 8, { edge: PAL.edge, creaseC: PAL.inner });
  isoText(topo(kx, ky, 24 - press), 'DELETE', 266, 90, 14, { align: 'center', font: SANS, weight: 700, color: TT > tAp + 0.4 ? PAL.accent : PAL.text });
  const u = ent(tAp, 0.45);
  ag(lerp(-120, kx + 266, u), lerp(200, ky + 34, u), lerp(0, 24 - press, u), 1, { heroi: true, hop: [tAp], fase: 2 });
  // o dado em "confessou"
  if (TT > tCf) { const z = cai(tCf, 140, 180, 0.45), dx = 110, dy = 170; isoBox(dx - 13, dy - 13, z, 26, 26, 26, { r: 4 }); faceEll(topo(dx - 13, dy - 13, z + 26), 13, 13, 3, 3, { fill: PAL.accent }); const fd = frente(dx - 13, dy + 13, z + 26); faceEll(fd, 7, 7, 2.4, 2.4, { fill: PAL.edge }); faceEll(fd, 19, 19, 2.4, 2.4, { fill: PAL.edge }); }
  texto('nem tudo foi perfeito…', 366, 38, t0 + 0.1);
  texto('APAGOU O BANCO DE DADOS', 446, 60, tAp, { peso: 700, cor: PAL.accent });
  texto('em 9 segundos', 506, 40, aos(i, 'nove'));
  texto('“eu chutei em vez de verificar”', 566, 36, tCf);
  fonte('Euronews · abr/2026', 610, tCf + 0.2);
  andar(5); legenda();
}

// =====================================================================
// 6 · 6º ANDAR, SALA DE PROJETOS: sirene, 4 de 10 cartões para a fragmentadora (cospe confete)
// =====================================================================
function cena5() {
  const i = 5, t0 = T0[i], tG = aos(i, 'gartner'), tQ = aos(i, 'quarenta'), tCa = aos(i, 'cancelados'), tAt = aos(i, 'ate'), fim = TF(i);
  luz('noite', 'penumbra', ent(t0, 0.4));
  const w = 480, d = 340, h = 240;
  sala({ w, d, h, u: 0.92, oy: 1165, t0 });
  const elv = elevador(w, 60, 6, t0 + 0.15, fim + 9);
  // sirene no alto da parede do fundo, com fachos girando
  const sx = 200, sy = -d / 2 + 14, sz = h + 4;
  isoBox(sx - 16, sy - 16, sz, 32, 32, 8, { r: 4 }); isoCyl(sx, sy, sz + 8, 12, 16, { fill: TT > tG && blinkOn(TT, 0.5) ? PAL.accent : PAL.face });
  if (TT > tG) { const p = isoP([sx, sy, sz + 16]), a = TT * 5.5; for (const k of [0, Math.PI]) { const b = a + k; poli([p, [p[0] + Math.cos(b - 0.12) * 420, p[1] + Math.sin(b - 0.12) * 260], [p[0] + Math.cos(b + 0.12) * 420, p[1] + Math.sin(b + 0.12) * 260]], { stroke: PAL.inner }); } }
  // quadro kanban com 10 cartões
  const kx = -200;
  isoPanelY(kx, -d / 2, 60, 310, 150, 8, { r: 6 });
  const fk = frente(kx, -d / 2 + 8, 210);
  isoText(fk, 'PROJETOS DE AGENTES', 155, 22, 15, { align: 'center', font: SANS, weight: 600, color: PAL.text });
  faceLine(fk, [[12, 32], [298, 32]]);
  const CANC = [1, 4, 6, 8], frag = [150, 30];
  const pk = (k) => [22 + (k % 5) * 56, 42 + Math.floor(k / 5) * 54];
  for (let k = 0; k < 10; k++) {
    const c = CANC.indexOf(k), [u, v] = pk(k), tx = c >= 0 ? tQ + c * 0.5 : 1e9;
    if (TT > tx + 0.3) { faceRR(fk, u, v, 44, 42, 3, { stroke: PAL.inner }); continue; }
    faceRR(fk, u, v, 44, 42, 3, { fill: PAL.face, stroke: PAL.edge }); faceLine(fk, [[u + 7, v + 12], [u + 34, v + 12]]); faceLine(fk, [[u + 7, v + 21], [u + 26, v + 21]]);
    if (TT > tx) { faceLine(fk, [[u + 6, v + 6], [u + 38, v + 36]], PAL.accent, 3); faceLine(fk, [[u + 38, v + 6], [u + 6, v + 36]], PAL.accent, 3); }
  }
  // fragmentadora
  const [fx, fy] = frag;
  isoBox(fx - 60, fy - 40, 0, 120, 80, 70, { r: 4 });
  isoBox(fx - 64, fy - 44, 70, 128, 88, 26, { r: 6 });
  faceLine(topo(fx - 64, fy - 44, 96), [[24, 44], [104, 44]], PAL.accent, 3);
  const fb = frente(fx - 60, fy + 40, 70);
  if (TT > tQ + 0.7) { const n = Math.min(14, Math.floor((TT - tQ - 0.7) * 7)); for (let s = 0; s < n; s++) faceLine(fb, [[10 + s * 7.5, 6], [10 + s * 7.5, 6 + 20 + ((s * 7) % 13)]], PAL.edge); }
  // cartões voando até a fragmentadora
  CANC.forEach((k, c) => {
    const tx = tQ + c * 0.5 + 0.3, u = clamp((TT - tx) / 0.5); if (u <= 0 || u >= 1) return;
    const [cu, cv] = pk(k), a = isoP(fk(cu + 22, cv + 21)), b = isoP([fx, fy, 100]), s = 1 - u * 0.6;
    ctx.save(); ctx.translate(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 120); ctx.rotate(u * 4); poli(rrectPts(-20 * s, -18 * s, 40 * s, 36 * s, 3, 2), { fill: PAL.face }); polyPath([[-14 * s, -12 * s], [14 * s, 12 * s]], false); hair(PAL.accent, 3); ctx.stroke(); ctx.restore();
  });
  // confete em "cancelados"
  if (TT > tCa) { const p = isoP([fx, fy, 100]), r = RNG(5).f; for (let k = 0; k < 18; k++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.2, v = 160 + r() * 200, s = TT - tCa - (k % 6) * 0.05; if (s < 0 || s > 1.3) continue; const x = p[0] + Math.cos(a) * v * s, y = p[1] + Math.sin(a) * v * s + 380 * s * s; ctx.save(); ctx.translate(x, y); ctx.rotate(s * 9 + k); poli([[-5, -3], [5, -3], [5, 3], [-5, 3]], { fill: k % 3 ? PAL.face : PAL.edge }); ctx.restore(); } }
  const pos = chegada(elv, [40, 110], t0 + 0.5);
  ag(pos[0], pos[1], 0, 1, { heroi: true, hop: [t0 + 0.5, ...CANC.map((_, c) => tQ + c * 0.5 + 0.8)] });
  texto('GARTNER AVISA', 362, 42, tG, { peso: 600 });
  numero((v) => '+' + Math.round(v) + '%', 40, 470, 112, tQ);
  texto('dos projetos de agentes', 534, 36, aos(i, 'projetos'));
  texto('serão cancelados até 2027', 576, 36, aos(i, 'serao'));
  texto('e só ~130 fornecedores têm agentes de verdade', 614, 28, tAt, { cor: PAL.textD });
  fonte('Gartner · jun/2025', 648, tAt + 0.2);
  andar(6); legenda();
}

// =====================================================================
// 7 · 7º ANDAR, ARMAZÉM DE COMPRAS: a doca abre e a luz entra; 3 de 4 carrinhos empurrados por agentes
// =====================================================================
function cena6() {
  const i = 6, t0 = T0[i], tDm = aos(i, 'dominar'), tFo = aos(i, 'forrester'), tS = aos(i, 'setenta'), tCo = aos(i, 'compras'), fim = TF(i);
  luz('penumbra', 'dia', ent(tDm, 0.35));
  const w = 560, d = 380, h = 240;
  sala({ w, d, h, u: 0.84, oy: 1080, t0 });
  const elv = elevador(w, -60, 7, t0 + 0.15, fim - 0.1, { prox: true });
  // prateleiras de caixas B2B
  for (const x of [-250, -70]) isoPanelX(x, -d / 2, 0, 50, 200, 8);
  for (const z of [0, 66, 132]) { isoBox(-250, -d / 2, z + 54, 188, 50, 8); for (let b = 0; b < 4; b++) { const bx = -240 + b * 44; isoBox(bx, -d / 2 + 10, z + 62, 34, 32, 28, { r: 2 }); if ((b + z) % 3 === 0) isoText(frente(bx, -d / 2 + 42, z + 90), 'B2B', 17, 18, 11, { align: 'center', font: SANS, weight: 700, color: PAL.text }); } }
  // porta da doca: sobe em "dominar" e a luz entra
  const ab = ent(tDm, 0.6), fd = frente(60, -d / 2, 180);
  faceRR(fd, 0, 0, 190, 180, 2, { fill: ab > 0 ? LUZ_CLARA : PAL.inner, stroke: PAL.edge });
  const hd = 180 * (1 - ab); faceRR(fd, 0, 0, 190, hd + 0.5, 2, { fill: PAL.face, stroke: PAL.edge }); for (let s = 14; s < hd; s += 16) faceLine(fd, [[4, s], [186, s]]);
  if (ab > 0) for (const k of [0, 1, 2]) poli([iso(70 + k * 60, -d / 2, 0), iso(110 + k * 60, -d / 2, 0), iso(150 + k * 60, 40 + 100 * ab, 0), iso(110 + k * 60, 40 + 100 * ab, 0)], { stroke: PAL.inner });
  // prancheta do pedido (checks em "compras")
  isoPanelY(-250, 140, 20, 70, 92, 4, { r: 4 }); line3([[-240, 146, 0], [-240, 146, 20]]); line3([[-190, 146, 0], [-190, 146, 20]]);
  const fp = frente(-250, 144, 112); for (let r = 0; r < 3; r++) { faceLine(fp, [[26, 22 + r * 22], [60, 22 + r * 22]]); faceRR(fp, 8, 14 + r * 22, 12, 12, 2, { stroke: PAL.edge }); if (TT > tCo + r * 0.2) faceLine(fp, [[9, 20 + r * 22], [13, 25 + r * 22], [21, 12 + r * 22]], PAL.accent, 3); }
  // 4 carrinhos de compra
  const XS = [-150, -40, 70, 180], Y = 90;
  XS.forEach((x0, j) => {
    const tc = tFo + j * 0.22; if (TT < tc) return;
    const anda = Math.max(0, TT - tS - 1.1) * (j === 3 ? 10 : 26), trava = j === 3 && TT > tS + 1.1 ? Math.sin(TT * 16) * 5 : 0;
    const x = x0 + anda, y = Y + trava, z = cai(tc, 240, 170, 0.55);
    if (TT > tS + j * 0.22 && j < 3) ag(x - 62, y, cai(tS + j * 0.22, 200, 170, 0.55), 0.9, { fase: j, hop: tS + j * 0.22 + 0.4 });
    if (j === 3 && TT > tS + 0.75) pessoa(x - 60, y, cai(tS + 0.75, 200), 1);
    line3([[x - 30, y - 20, z + 60], [x - 50, y - 20, z + 80]]); line3([[x - 30, y + 20, z + 60], [x - 50, y + 20, z + 80]]); line3([[x - 50, y - 20, z + 80], [x - 50, y + 20, z + 80]]);
    for (const [wx, wy] of [[-24, -16], [24, -16], [-24, 16], [24, 16]]) { line3([[x + wx, y + wy, z + 26], [x + wx, y + wy, z + 6]]); const p = isoP([x + wx, y + wy, z + 6]); circ(p, 5); }
    isoBox(x - 16, y - 12, z + 44, 32, 24, 22, { r: 2 });
    isoBox(x - 30, y - 20, z + 26, 60, 40, 34, { r: 2, fill: PAL.face });
    const fc = frente(x - 30, y + 20, z + 60); for (let s = 10; s < 60; s += 10) faceLine(fc, [[s, 0], [s, 34]]); faceLine(fc, [[0, 17], [60, 17]]);
  });
  const pos = chegada(elv, [-200, 50], t0 + 0.5);
  ag(pos[0], pos[1], 0, 1, { heroi: true, hop: t0 + 0.5 });
  texto('e quem usa direito vai dominar', 366, 40, t0 + 0.1);
  numero((v) => Math.round(v) + '%', 75, 478, 112, tS);
  texto('das compras entre empresas', 546, 36, tCo);
  texto('influenciadas por agentes', 588, 36, tCo + 0.2);
  fonte('Forrester · Previsões 2027', 632, tCo + 0.3);
  andar(7); legenda();
}

// =====================================================================
// 8 · COBERTURA, A ESCOLHA: holofote em "comandar" (você + 3 agentes) e em "competir" (pista × gigante)
// =====================================================================
function cena7() {
  const i = 7, t0 = T0[i], tCm = aos(i, 'comandar'), tCp = aos(i, 'competir'), fim = TF(i);
  luz('noite');
  const rec = 1 - 0.22 * ent(fim - 0.55, 0.5);
  setIso({ ox: CX + 10, oy: 1050 + sobe(t0), u: 0.86 * rec });
  isoBox(-320, -240, -16, 640, 480, 16, { r: 24 });
  const esq = TT > tCm && TT < tCp, dir = TT >= tCp;
  const spot = (x, y, on) => { faceEll(topo(x, y, 0), 0, 0, 150, 150, { fill: on ? '#24242b' : PAL.face, stroke: on ? PAL.edge : PAL.inner }); if (on) { const p = isoP([x, y, 400]); for (const s of [-1, 1]) { const q = isoP([x + s * 106, y - s * 106, 0]); polyPath([p, q], false); hair(PAL.inner); ctx.stroke(); } circ(p, 9, { fill: PAL.accent }); } };
  spot(150, -80, dir); spot(-160, 70, esq);
  // palco da esquerda: cadeira de diretor, você com o controle, 3 agentes em continência
  isoBox(-200, 20, 0, 50, 50, 26, { r: 6 }); isoPanelY(-200, 16, 26, 50, 90, 6, { r: 8 });
  pessoa(-175, 46, 26, 1);
  isoBox(-190, 82, 44, 40, 22, 10, { r: 4 }); line3([[-170, 92, 54], [-170, 92, 72]]); circ(isoP([-170, 92, 74]), 4, { fill: esq ? PAL.accent : PAL.face });
  [[-110, 150], [-60, 110], [-20, 170]].forEach(([x, y], j) => ag(x, y, 0, 0.85, { fase: j, hop: esq ? tCm + 0.1 + j * 0.12 : [], braco: esq ? 'cont' : null }));
  // divisória
  isoPanelX(-8, -230, 0, 460, 64, 10, { r: 4 });
  // palco da direita: pista com largada e bandeira, você contra o agente gigante (aquecendo)
  isoBox(30, -220, 0, 260, 150, 6, { r: 4 });
  const fp = topo(30, -220, 6); faceLine(fp, [[0, 75], [260, 75]]);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) if ((r + c) % 2 === 0) faceRR(fp, 30 + c * 12, r * 25, 12, 25, 0, { fill: PAL.edge, stroke: false });
  line3([[270, -220, 6], [270, -220, 150]]); const pf = frente(270, -220, 150); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) faceRR(pf, c * 12, r * 12, 12, 12, 0, { fill: (r + c) % 2 ? PAL.face : PAL.edge, stroke: PAL.edge });
  const tg = [0, 0.6, 1.2, 1.8, 2.4].map((k) => tCp + 0.1 + k);
  ag(80, -112, 6, 2.0, { fase: 4, hop: dir ? tg : [] });
  pessoa(80, -180, 6, 1);
  texto('você vai', 366, 42, aos(i, 'voce'));
  texto('COMANDAR', 470, 104, tCm, { peso: 700, cor: PAL.accent });
  texto('ou competir com eles?', 548, 54, tCp, { peso: 600 });
  andar(8); legenda();
}

// =====================================================================
// 9 · CTA À NOITE: a sua torre; o guindaste desce o último andar, as janelas acendem com agentes
// =====================================================================
function cena8() {
  const i = 8, t0 = T0[i], tCr = aos(i, 'criar'), tGe = aos(i, 'gerenciada'), tCf = aos(i, 'confere'), fim = TF(i);
  luz('noite');
  setIso({ ox: CX - 10, oy: 1290, u: 0.86 });
  const r = RNG(9).f; for (let k = 0; k < 14; k++) { const x = 90 + r() * 820, y = 700 + r() * 260; circ([x, y], 1.6 + r() * 1.2, { fill: blinkOn(TT, 1, k * 0.13) ? PAL.edge : PAL.inner, stroke: false }); }
  isoBox(-330, -260, -20, 660, 520, 20, { r: 20 });
  for (let s = -200; s <= 200; s += 80) line3([[s, 170, 0], [s + 40, 170, 0]], PAL.inner);
  // guindaste (atrás da torre)
  const mx = 190, my = -190;
  for (let z = 0; z < 510; z += 51) { line3([[mx - 8, my, z], [mx + 8, my, z + 50]], PAL.inner); }
  line3([[mx - 8, my, 0], [mx - 8, my, 520]]); line3([[mx + 8, my, 0], [mx + 8, my, 520]]);
  line3([[mx + 60, my - 60, 520], [-40, -10, 520]]); isoBox(mx + 40, my - 70, 506, 30, 30, 22, { r: 3 });
  // torre: 4 andares + o 5º (SUA EMPRESA) descido pelo guindaste
  const TX = -95, TY = -100, TW = 190, TD = 150, FH = 64;
  const janela = (k, f, n) => { const tl = tGe - 0.6 + k * 0.07; const on = TT > tl; for (let j = 0; j < n.length; j++) { const [fp, u] = n[j]; faceRR(fp, u, 16, 34, 30, 3, { fill: on ? PAL.text : PAL.face, stroke: PAL.edge }); if (on) faceEll(fp, u + 17, 36, 6, 6, { fill: PAL.paper }); } };
  let k = 0;
  const andarT = (z, f) => {
    isoBox(TX, TY, z, TW, TD, FH, { r: 3 });
    const ff = frente(TX, TY + TD, z + FH), fl = ladoL(TX + TW, TY + TD, z + FH);
    janela(k++, f, [[ff, 18], [ff, 78], [ff, 138]]); janela(k++, f, [[fl, 20], [fl, 90]]);
  };
  for (let f = 0; f < 4; f++) if (TT > t0 + 0.08 * f) andarT(cai(t0 + 0.08 * f, 200, 170, 0.6) + f * FH, f);
  const zf = 4 * FH + (TT < tCr ? 100 : cai(tCr, 100, 120, 0.7));
  line3([[0, -25, 520], [0, -25, zf + FH + 44]]);
  andarT(zf, 4);
  isoPanelY(TX + 25, TY + TD - 6, zf + FH, 140, 40, 6, { r: 6 }); isoText(frente(TX + 25, TY + TD, zf + FH + 40), 'SUA EMPRESA', 70, 27, 18, { align: 'center', font: SANS, weight: 700, color: PAL.text });
  ag(TX + 40, TY + 40, zf + FH, 0.8, { heroi: true, braco: 'oi', fase: 3 });
  // poste de rua
  line3([[-250, 150, 0], [-250, 150, 170]]); line3([[-250, 150, 170], [-215, 150, 180]]); isoBox(-225, 142, 168, 26, 16, 10, { r: 3 });
  { const p = isoP([-212, 150, 166]); for (const s of [-1, 1]) { polyPath([p, isoP([-212 + s * 60, 150 + s * 20, 0])], false); hair(PAL.inner); ctx.stroke(); } }
  texto('LINK NA BIO', 382, 96, t0 + 0.1, { peso: 700, cor: PAL.accent });
  texto('aprenda a criar sua própria empresa', 450, 38, tCr);
  texto('gerenciada por agentes', 494, 38, tGe);
  texto('@well.free', 544, 32, tGe + 0.3, { cor: PAL.textD });
  DEFER.push(() => { if (TT < tCf) return; const a = clamp(spring(TT, tCf, { k: 160, damp: 0.6 })), y = 620; ctx.save(); ctx.translate(CX, y); ctx.scale(a, a); poli(rrectPts(-150, -38, 300, 76, 38, 6), { fill: PAL.accent, stroke: false }); ctx.font = `600 36px ${SANS}`; ctx.fillStyle = PAL.paper; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('confere lá ↗', 0, 2); ctx.restore(); });
  legenda();
}

const CENAS = [cena0, cena1, cena2, cena3, cena4, cena5, cena6, cena7, cena8];
