// Reconstrução da referência: shopping com escada rolante. Medidas e câmeras calculadas a partir dos quadros (fit.py).
import { THREE, V, mix, cor, malha, mesmo, caixa, macia, cil, viga, capsula, faixa, perfil, muitos, pintada, acaso } from 'cartum/motor.js';
export const Y0 = .97, Y1 = 5, R = .46;
const WX = 8, BZ = 10.5, YT = 9.42, LJ = .72, PI = Math.PI, v2 = p => new THREE.Vector2(...p);
export const C = { aco: '#bcc4cf', trilho: '#5f9ed2', lar: '#e0813f', verde: '#c5ee35', parede: '#e7e0d1', laje: '#d3ccbd', cinza: '#6b6e77', ouro: '#f3bb23', vidro: '#7f9fb0', viga: '#4a4f5a' };

// ---------- laço da corrente em (z, y): sobe pela frente, volta por baixo. r = distância do eixo
const eixo = (() => {
  const A = [[8.8, .3], [5.47, .3], [-1.82, 4.46], [-4.5, 4.46]], o = [A[0]], lado = (p, q) => { const n = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * .75 / n, p[1] + (q[1] - p[1]) * .75 / n]; };
  for (const i of [1, 2]) { const a = lado(A[i], A[i - 1]), b = lado(A[i], A[i + 1]); for (let k = 0; k <= 14; k++) { const u = k / 14, v = 1 - u; o.push([0, 1].map(j => v * v * a[j] + 2 * u * v * A[i][j] + u * u * b[j])); } }
  o.push(A[3]); return o;
})();
const nor = eixo.map((p, i) => { const a = eixo[Math.max(0, i - 1)], b = eixo[Math.min(eixo.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }); // para fora (cima)
// trecho paralelo ao eixo, u de 0 (embaixo) a 1 (em cima)
export function linha(r, x, a = 0, b = 1, n = 70) { const P = eixo.map((p, i) => [p[0] + nor[i][0] * r, p[1] + nor[i][1] * r]), S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return Array.from({ length: n + 1 }, (_, k) => { const s = mix(a, b, k / n) * S.at(-1); let i = 1; while (S[i] < s - 1e-6 && i < S.length - 1) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1]); return [x, mix(P[i - 1][1], P[i][1], u), mix(P[i - 1][0], P[i][0], u)]; }); }
export const LC = (() => {
  const P = eixo.map((p, i) => [p[0] + nor[i][0] * R, p[1] + nor[i][1] * R]), arco = (c, a0) => { for (let i = 1; i < 16; i++) { const a = a0 + i / 16 * PI; P.push([c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R]); } }, nS = P.length;
  arco(eixo.at(-1), PI / 2); for (let i = eixo.length - 1; i >= 0; i--) P.push([eixo[i][0] - nor[i][0] * R, eixo[i][1] - nor[i][1] * R]); arco(eixo[0], -PI / 2); P.push(P[0]);
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = S.at(-1);
  return { T, sobe: S[nS - 1], em(s) { s = ((s % T) + T) % T; let i = 1; while (S[i] < s) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1] || 1), a = P[i - 1], b = P[i]; return { z: mix(a[0], b[0], u), y: mix(a[1], b[1], u), a: Math.atan2(b[1] - a[1], a[0] - b[0]), cima: s < S[nS - 1] }; } };
})();

// ---------- shopping
export function piso(w, d, x, z, y, furo, { los = 1, esc = 1, tons = [['#ece4d0', '#e9e0ca', '#eee7d6'], ['#e0d2b2', '#e3d6b8', '#ddcead']] } = {}) {
  const t = pintada(1024, 1024, (g, W) => {
    const q = W / 4, r = acaso(5); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = tons[(i + j) % 2 ? 0 : 1][Math.floor(r() * 3)]; g.fillRect(i * q, j * q, q, q); }
    for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * W, s = 20 + r() * 90, a = g.createRadialGradient(x, y, 0, x, y, s); a.addColorStop(0, r() < .5 ? 'rgba(255,250,236,.16)' : 'rgba(160,130,80,.07)'); a.addColorStop(1, 'rgba(200,180,140,0)'); g.fillStyle = a; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
    g.strokeStyle = 'rgba(146,124,88,.8)'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, W); g.moveTo(0, i * q); g.lineTo(W, i * q); g.stroke(); }
    if (!los) return; g.fillStyle = '#cfa470'; g.strokeStyle = '#a98655'; const c = 2 * q, e = q * .36; g.beginPath(); g.moveTo(c - e, c); g.lineTo(c, c - e); g.lineTo(c + e, c); g.lineTo(c, c + e); g.closePath(); g.fill(); g.stroke();
  }, { repete: true });
  const s = new THREE.Shape([[x, z], [x + w, z], [x + w, z + d], [x, z + d]].map(v2)); if (furo) s.holes.push(new THREE.Path([[furo[0], furo[2]], [furo[0], furo[3]], [furo[1], furo[3]], [furo[1], furo[2]]].map(v2)));
  const g = new THREE.ShapeGeometry(s), p = g.attributes.position, u = g.attributes.uv, N = g.attributes.normal; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getY(i); u.setXY(i, (X - 1.2) / (4 * LJ * esc) + .5, (Z - 2.4) / (4 * LJ * esc) + .5); p.setXYZ(i, X, y, Z); N.setXYZ(i, 0, 1, 0); }
  g.setIndex(Array.from(g.index.array).reverse()); const o = malha(g, cor('#ffffff', { tex: t, mancha: .5 })); o.castShadow = false; return o;
}
function loja(nome, fundo, letra, z1, z2, y, cima) {
  const G = new THREE.Group(), w = z1 - z2, cz = (z1 + z2) / 2, H = .53, x = -WX, esc = cor('#23262e'), hp = cima - H - .1 - y;
  const t = pintada(1024, Math.round(1024 * H / w), (g, W, h) => { g.fillStyle = fundo; g.fillRect(0, 0, W, h); g.fillStyle = letra; g.font = `900 ${h * .56}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, h * .54); g.scale(1.12, 1); g.fillText(nome, 0, 0); });
  const vid = pintada(512, 512, (g, W) => { g.fillStyle = '#3c4857'; g.fillRect(0, 0, W, W); g.fillStyle = '#435163'; for (const [a, b] of [[60, 46], [130, 18], [330, 60]]) { g.beginPath(); g.moveTo(a + 180, 0); g.lineTo(a + 180 + b, 0); g.lineTo(a + b - 60, W); g.lineTo(a - 60, W); g.fill(); } });
  G.add(caixa(.16, H + .12, w + .12, esc, [x + .08, cima - H / 2, cz]), malha(new THREE.PlaneGeometry(w, H), cor('#ffffff', { tex: t, liso: true }), [x + .18, cima - H / 2, cz], [0, PI / 2, 0]), caixa(.1, hp + .06, w + .1, esc, [x + .06, y + hp / 2, cz]));
  for (let i = 0; i < 3; i++) G.add(caixa(.04, hp - .16, w / 3 - .07, cor('#ffffff', { tex: vid }), [x + .12, y + hp / 2, cz - w / 3 + i * w / 3])); return G;
}
function guarda(a, b, n, h = 1.06) {
  const G = new THREE.Group(), m = cor('#8b929c'), A = V(...a), B = V(...b); G.add(viga([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], .07, m, .05)); for (let i = 0; i <= n; i++) { const p = A.clone().lerp(B, i / n); G.add(viga([p.x, p.y, p.z], [p.x, p.y + h, p.z], .05, m)); }
  const v = malha(new THREE.PlaneGeometry(A.distanceTo(B), h - .12), cor(C.vidro, { op: .42, dois: true, mancha: 0 })); v.position.copy(A).lerp(B, .5); v.position.y += h / 2; v.rotation.y = -Math.atan2(b[2] - a[2], b[0] - a[0]); G.add(v); return G;
}
export function shopping(furo = 3.4, { caixaTopo = true, dzLoja = 0, baixo = false, laje: temLaje = true } = {}) {
  const G = new THREE.Group(), par = cor(C.parede), laje = cor(C.laje), preto = cor('#2b2f38'), nx = 1.02, nz = 5.14, e = .46, d = BZ - .05, yl = Y1 - e;
  if (baixo) { const ra = new THREE.Group(); const rp = piso(10, 30, 0, -9, 0); { const N = rp.geometry.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, -Math.sin(.5), Math.cos(.5), 0); } ra.add(rp); G.userData.baixo = 1; ra.position.set(-2.6, Y0, 0); ra.rotation.z = -.5; G.add(ra); } G.add(piso(30, 34, -WX, -BZ, Y0, baixo ? [-2.6, 9, -8, 20] : [-1.02, 1, furo, 12]), caixa(.3, YT - Y0 + 4, 30, par, [-WX - .15, (YT + Y0) / 2 - 2, -BZ + 15]), caixa(.06, .16, 22, par, [-WX + .03, Y1 - .04, 11.05]), caixa(.06, .12, 22, par, [-WX + .03, Y0 + .06, .5]));
  const ceu = pintada(2048, 570, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#74bcee'); q.addColorStop(.75, '#9ad1f4'); q.addColorStop(1, '#b4def6'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = '#f5f9fd'; for (const [x, y, s] of [[300, 190, .95], [960, 130, 1], [1500, 260, 1.1]]) for (const [a, b, c] of [[0, 0, 78], [-72, 34, 56], [74, 30, 60], [0, 44, 66]]) { g.beginPath(); g.arc(x + a * s, y + b * s, c * s, 0, 7); g.fill(); } });
  const cid = pintada(1024, 256, (g, W, H) => { g.fillStyle = '#55748d'; g.fillRect(0, 0, W, H); const r = acaso(8); g.fillStyle = '#7fc0e6'; for (let i = 0; i < 12; i++) g.fillRect(r() * W, 0, 8, H); g.fillStyle = '#e9dd92'; for (let i = 0; i < 60; i++) g.fillRect(r() * W, r() * H, 13, 17); });
  G.add(malha(new THREE.PlaneGeometry(18, YT - Y1 + .6), cor('#ffffff', { tex: ceu, liso: true }), [1, (YT + Y1) / 2 - .3, -BZ - .1]), malha(new THREE.PlaneGeometry(18, Y1 - Y0), cor('#ffffff', { tex: cid, liso: true }), [1, (Y0 + Y1) / 2, -BZ - .1]));
  for (let i = 0; i < 7; i++) G.add(caixa(.14, YT - Y0 + .1, .14, preto, [-6.86 + i * 2.75, (YT + Y0) / 2, -BZ + .05])); for (const y of [YT, Y1 + .12, Y0 + .08]) G.add(caixa(18, .16, .16, preto, [1, y, -BZ + .05]));
  if (temLaje) G.add(piso(WX - nx, d, -WX, -d, Y1 + .004), piso(12 - nx, d, nx, -d, Y1 + .004), piso(2 * nx, d - nz, -nx, -d, Y1 + .004), ...mesmo(caixa(WX - nx, e, d, laje, [-(WX + nx) / 2, Y1 - e / 2, -d / 2]), caixa(12 - nx, e, d, laje, [(12 + nx) / 2, Y1 - e / 2, -d / 2]), caixa(2 * nx, e, d - nz, laje, [0, Y1 - e / 2, -(d + nz) / 2])));
  const poco = cor(C.cinza, { dois: true }); if (caixaTopo) for (const x of [-1.02, 1.02]) G.add(caixa(.05, 1.12, nz, poco, [x, yl - .56, -nz / 2])); if (caixaTopo) G.add(caixa(2.04, .05, nz, poco, [0, yl - 1.12, -nz / 2]), caixa(2.04, 1.12, .05, poco, [0, yl - .56, -nz]));
  if (!baixo) G.add(caixa(.04, 3, 12 - furo, poco, [1.02, Y0 - 1.52, (12 + furo) / 2]), caixa(.04, 3, 12 - furo, poco, [-1.04, Y0 - 1.52, (12 + furo) / 2]), caixa(2.1, 3, .04, poco, [0, Y0 - 1.52, furo - .02]), caixa(2.1, .04, 12 - furo, poco, [0, Y0 - 2.4, (12 + furo) / 2])); G.add(cil(.3, yl - Y0, cor('#ddd5c8'), [-5.4, (yl + Y0) / 2, -1.4], null, 40));
  if (temLaje) G.add(guarda([-WX + .2, Y1, -.06], [-1.1, Y1, -.06], 6), guarda([1.12, Y1, -.06], [8, Y1, -.06], 5), guarda([1.12, Y1, -.06], [1.12, Y1, -3.4], 2));
  const X = -4.02, Z = -7.75, fo = cor('#4aa854'); G.add(caixa(.86, .62, .86, cor('#bb693d'), [X, Y1 + .31, Z]), cil(.07, .6, cor('#6d4527'), [X, Y1 + .9, Z]));
  for (const [x, y, z, r, s] of [[0, 2.35, 0, .42, 3], [-.26, 1.72, .22, .5, 5], [.3, 1.68, .02, .55, 9], [0, 1.95, -.2, .5, 2]]) { const g = new THREE.IcosahedronGeometry(r, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = V().fromBufferAttribute(p, i), k = 1 + .06 * Math.sin(q.x * 9 + s) * Math.cos(q.y * 8 + s); p.setXYZ(i, q.x * k, q.y * k * .95, q.z * k); } g.computeVertexNormals(); G.add(malha(g, fo, [X + x, Y1 + y, Z + z])); }
  G.add(loja('GAMES', '#2cb39a', '#fbeec4', -1.15, -5.12, Y1, 8.32), loja('MUSIC', '#f0b13a', '#33240f', -5.63, -10.2, Y1, 8.32), loja('PRETZELS', '#ee8436', '#fbeec4', 2.82 + dzLoja, -.68 + dzLoja, Y0, 4.26), loja('BOOKS', '#2c4f7c', '#fbeec4', -1.23 + dzLoja, -4.4 + dzLoja, Y0, 4.26), loja('PIZZA', '#e04438', '#fbeec4', -4.95, -10.2, Y0, 4.26), loja('BRUH', '#15171c', '#f3bb23', 6.9 + dzLoja, 3.39 + dzLoja, Y0, 4.26)); return G;
}

// ---------- escada rolante por partes (o = o que já foi inventado até aquele instante do vídeo)
const cilX = (r, l, n = 26) => new THREE.CylinderGeometry(r, r, l, n).rotateZ(PI / 2);
export const ANDA = { s: 0 }; // metros já andados (animação)
export function escada(o, fase = 0) {
  fase += ANDA.s;
  const G = new THREE.Group(), aco = cor(C.aco), N = Math.round(LC.T / .42), ps = LC.T / N, lista = Array.from({ length: N }, (_, i) => i * ps), b3 = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const poe = (geo, m, xs, f) => G.add(muitos(geo, m, xs.flatMap(x => lista.map(s => [x, s])), (q, [x, s]) => { const p = LC.em(s + fase); q.position.set(x, p.y, p.z); q.rotation.x = p.a; f && f(q, p, x); }));
  const nE = Math.round(LC.T / .14), es = Array.from({ length: nE * 2 }, (_, i) => [i % 2 ? .9 : -.9, Math.floor(i / 2) * LC.T / nE]), no = d => (q, [x, s]) => { const p = LC.em(s + d); q.position.set(x, p.y, p.z); q.rotation.x = p.a; };
  G.add(muitos(new THREE.BoxGeometry(.04, .07, .128), cor('#353942'), es, no(0)), muitos(new THREE.BoxGeometry(.07, .05, .04), cor('#434853'), es, no(.07)), muitos(cilX(.013, .1, 10), cor('#747a86'), es, no(.07)));
  if (o.degrau === 'placa') { poe(b3(1.72, .05, .375, 0, .05, 0), aco, [0]); poe(b3(1.72, .03, .05, 0, .045, .21), cor('#1b1d23'), [0]); }
  if (o.degrau === 'bloco') { poe(b3(1.66, .13, .4, 0, .1, 0), aco, [0]); const g = new THREE.ExtrudeGeometry(new THREE.Shape([[-.19, .04], [.02, .04], [.17, -.16], [.12, -.21], [.04, -.2]].map(v2)), { depth: 1.5, bevelEnabled: false }); poe(g.translate(0, 0, -.75).rotateY(-PI / 2), cor('#a0a7b3'), [0]); }
  if (o.degrau === 'caixa') {
    const s = new THREE.Shape(); s.moveTo(-.21, .2); s.lineTo(.21, .2); s.quadraticCurveTo(.2, .03, .1, -.06); s.lineTo(-.11, -.06); s.quadraticCurveTo(-.2, .04, -.21, .2);
    const aco = cor(o.preto ? '#24272e' : C.aco), tampo = cor(o.preto ? '#d5dde6' : C.aco); const giro = (q, p) => { q.rotation.x = p.cima ? 0 : p.a; }; poe(new THREE.ExtrudeGeometry(s, { depth: 1.66, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -.83).rotateY(-PI / 2), aco, [0], giro); poe(b3(1.7, .03, .425, 0, .205, 0), tampo, [0], giro);
    if (o.ranhura) {
      const riscos = (f, r, n, l) => pintada(1024, 256, (g, W, H) => { g.fillStyle = f; g.fillRect(0, 0, W, H); g.fillStyle = r; for (let i = 0; i < n; i++) g.fillRect(i * W / n, 0, W / n * l, H); });
      poe(new THREE.PlaneGeometry(1.62, .4).rotateX(-PI / 2).translate(0, .223, 0), cor('#ffffff', { tex: riscos(o.preto ? '#d9e1ea' : '#bcc6d2', o.preto ? '#b4bdc9' : '#6b7380', 42, .38) }), [0], giro); poe(new THREE.PlaneGeometry(1.64, .235).rotateX(.12).translate(0, .085, .216), cor('#ffffff', { tex: o.preto ? riscos('#1d1f25', '#30333b', 48, .5) : riscos('#7b828e', '#2e323a', 48, .5) }), [0], giro);
    }
    if (o.borda && !o.preto) { const a = cor(C.ouro); poe(b3(1.7, .022, .04, 0, .23, .19), a, [0], giro); poe(b3(.05, .022, .42, 0, .23, 0), a, [-.825, .825], giro); }
  }
  if (o.roda) {
    const pn = cor('#2b2e35'), cb = cor('#dfe3e9', { brilho: .5 }); poe(cilX(.078, .055), pn, [-.97, .97]); poe(cilX(.046, .064), cb, [-.97, .97]); poe(cilX(.014, .075, 8), cor('#4a4f5a'), [-.97, .97]); for (const a of [.4, 2.5, 4.6]) poe(new THREE.BoxGeometry(.078, .007, .03).translate(0, 0, .028).rotateX(a), cor('#4a4f5a'), [-.97, .97]);
    const atras = (q, p) => { const a = o.degrau === 'caixa' && p.cima ? 0 : p.a, dz = o.degrau === 'caixa' ? -.17 : .14, dy = o.degrau === 'caixa' ? .05 : -.18; q.position.y += dy * Math.cos(a) - dz * Math.sin(a); q.position.z += dz * Math.cos(a) + dy * Math.sin(a); };
    poe(cilX(.07, .055), o.roda === 'verde' ? cor(C.verde) : pn, [-.8, .8], atras); poe(cilX(.045, .064), cb, [-.8, .8], atras);
  }
  const F = (r, x, w, h, m, a = 0, b = 1) => { const q = faixa(linha(r, x, a, b), w, h, m); G.add(q); return q; };
  if (o.trilho) { const t = cor(C.trilho, { dois: true }); for (const x of [-.97, .97]) { F(R - .145, x, .12, .11, t); F(-R - .145, x, .12, .11, t); } }
  if (o.trilho2) { const t = cor(C.lar, { dois: true }); for (const x of [-.78, .78]) F(R - .19, x, .07, .05, t, .1, .95); }
  if (o.alta) { // treliça da 1ª montagem: triângulos com picos soltos acima dos degraus
    const m = cor(C.viga, { dois: true }), n = 9, B = linha(R - .1, 0, .16, .93, 2 * n), A = linha(R + 1.05, 0, .16, .93, 2 * n), P = (L, i, x) => [x, L[i][1], L[i][2]];
    for (const x of [-1.2, 1.2]) { F(R - .1, x, .1, .13, m, .02, .95); F(-R - .3, x, .08, .08, m, .02, .95); for (let i = 0; i < n; i++) { const p = P(A, 2 * i + 1, x); G.add(viga(P(B, 2 * i, x), p, .06, m), viga(P(B, 2 * i + 2, x), p, .06, m), viga([x, p[1] + .12, p[2]], P(B, 2 * i + 1, x), .05, m)); if (i < n - 1) G.add(viga(p, P(B, 2 * i + 3, x), .045, m)); } }
    G.add(viga([1.2, Y0, 2.35], [1.2, 3.45, -.1], .12, cor('#5a5f6a')));
  }
  if (o.trelica) {
    const m = cor(C.viga, { dois: true }), n = 10, A = linha(o.grade ? -.25 : R + .62, 0, .2, .93, 2 * n), B = linha(o.grade ? -R - .75 : -R - .32, 0, .2, .93, 2 * n), P = (L, i, x) => [x, L[i][1], L[i][2]];
    for (const x of o.trelica === 'fundo' ? [-1.12] : [-1.12, 1.12]) { F(o.grade ? -.25 : R + .62, x, .09, .08, m, .02, .95); F(o.grade ? -R - .75 : -R - .32, x, .09, .08, m, .02, .95); for (let i = 0; i < n; i++) { G.add(viga(P(A, 2 * i, x), P(B, 2 * i + 1, x), .05, m), viga(P(B, 2 * i + 1, x), P(A, 2 * i + 2, x), .05, m)); } }
    for (let i = 1; i < n; i += 2) G.add(viga(P(B, 2 * i + 1, -1.12), P(B, 2 * i + 1, 1.12), .05, m)); if (o.trelica === 'fundo') F(-R + .16, 1.2, .1, .2, m, .02, .95); if (!o.grade) G.add(viga([1.1, Y0, 2.35], [1.1, 3.45, -.1], .12, cor('#5a5f6a')));
  }
  if (o.cavalete) { const m = cor('#3f444e'), y = z => 3.42 - z * .57; for (const z of [-1.1, 1.9, 4.6]) G.add(viga([-.75, Math.min(4.4, y(z)), z], [-.75, Y0, z], .11, m), viga([-.75, y(z) - 1.1, z], [-.75, y(z) + .3, z - 1.5], .07, m), viga([-.75, y(z) - 1.1, z], [-.75, y(z) - .9, z + 1.5], .07, m)); }
  if (o.grade) { const m = cor('#b9c0cb', { dois: true }); for (const x of [-1.12, 1.12]) { F(R + .1, x, .2, .44, m); F(R + .345, x, .26, .03, cor('#d3d9e2', { dois: true })); F(R + .7, x, .02, .7, cor('#a9c6cf', { op: .045, dois: true, mancha: 0 })); F(R + 1.08, x, .075, .055, cor(o.grade === 'verde' ? C.verde : '#23262d', { dois: true, brilho: .6 })); } if (o.grade === 'verde') for (const x of [-1.12, 1.12]) { const L = linha(R + 1.08, x, 0, 1, 70); for (let i = 3; i < 66; i += 6) G.add(viga(L[i], L[i + 1].map((v, k) => mix(L[i][k], v, .45)), .082, cor('#1d2026'), .06)); } }
  G.scale.x = .65; G.position.set(-.2, 0, o.dz || 0); return G;
}

// travessas de trás desenhadas pelos pontos do quadro de 540x960 (câmera de perfil olhando para -x)
export function traves(cam, fov, x, L) { const G = new THREE.Group(), k = 480 / (Math.tan(fov * PI / 360) * (cam[0] - x)), p = (a, b) => [x, cam[1] - (b - 480) / k, cam[2] - (a - 270) / k], m = cor('#3f444e'); for (const [a, b, c, d, e = 17] of L) G.add(viga(p(a, b), p(c, d), e / k, m)); return G; }
// ---------- gente: corpo simples de 1,9 m, de costas para +z. perna/braço = [giro da raiz, dobra, abertura]
export function pessoa({ pele = '#8a5436', camisa = '#ea672e', calca = '#2f5597', cabelo = '#2a1c18', sapato = '#f2efe9', coque = false, rabo = false, longa = false, pernaE = [0, 0], pernaD = [0, 0], bracoE = [.08, 0, .1], bracoD = [.08, 0, .1] } = {}) {
  const G = new THREE.Group(), p = cor(pele), c = cor(camisa), j = cor(calca), h = cor(cabelo), s = cor(sapato), add = (...o) => { G.add(...o); return o; };
  const perna = (x, [a, b]) => { const q = [x, .95, 0], k = [x, .95 - Math.cos(a) * .44, -Math.sin(a) * .44], t = [x, k[1] - Math.cos(b) * .42, k[2] + Math.sin(b) * .42]; mesmo(...add(capsula(q, k, .092, j, .076), capsula(k, t, .076, j, .062))); add(macia(.1, .085, .27, .04, s, [x, t[1] - .045, t[2] - .055])); }; perna(-.1, pernaE); perna(.1, pernaD);
  const to = malha(new THREE.LatheGeometry([[0, .88], [.15, .88], [.17, .94], [.155, 1.12], [.185, 1.36], [.17, 1.47], [.09, 1.535], [.055, 1.55], [0, 1.55]].map(v2), 32), c); to.scale.z = .68; add(to);
  const braco = (l, [a, f, ab]) => {
    const o = [l * .185, 1.42, 0], k = [l * (.2 + Math.sin(ab) * .3), 1.42 - Math.cos(a) * .3 * Math.cos(ab), -Math.sin(a) * .3], m = [k[0] - l * .02, k[1] - Math.cos(a + f) * .27, k[2] - Math.sin(a + f) * .27], e = u => o.map((v, i) => mix(v, k[i], u));
    if (longa) mesmo(...add(capsula(o, k, .06, c, .05), capsula(k, m, .05, c, .04))); else { add(capsula(o, e(.62), .066, c, .062)); mesmo(...add(capsula(e(.5), k, .045, p, .042), capsula(k, m, .042, p, .032))); }
    const d = V(...m).sub(V(...k)).normalize(); add(capsula(m, [m[0] + d.x * .1, m[1] + d.y * .1, m[2] + d.z * .1], .036, p, .026));
  }; braco(-1, bracoE); braco(1, bracoD);
  const bola = (r, m, pos, e, rot) => { const b = malha(new THREE.SphereGeometry(r, 32, 22), m, pos, rot); if (e) b.scale.set(...e); add(b); return b; };
  add(cil(.05, .16, p, [0, 1.58, .005])); bola(.118, p, [0, 1.74, 0], [.88, 1.12, 1]); const ca = malha(new THREE.SphereGeometry(.128, 32, 20, 0, 2 * PI, 0, 1.75), h, [0, 1.765, .018], [.42, 0, 0]); ca.scale.set(.92, 1.06, 1.02); add(ca);
  for (const l of [-1, 1]) bola(.026, p, [l * .106, 1.725, .01], [.5, 1.2, .8]); if (coque) bola(.055, h, [0, 1.9, .05]); if (rabo) bola(.06, h, [0, 1.7, .16], [.8, 1.6, .8]); G.scale.setScalar(1.02); return G;
}
// pente amarelo + chapa antiderrapante do começo da escada
export function pente(s) { const G = new THREE.Group(), p = LC.em(s), am = cor('#f9c122'), ch = cor('#ffffff', { tex: pintada(512, 512, (g, W) => { g.fillStyle = '#8b94a1'; g.fillRect(0, 0, W, W); g.strokeStyle = '#6f7885'; g.lineWidth = 9; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const x = (i + .5) * W / 12, y = (j + .5) * W / 12, k = (i + j) % 2 ? 1 : -1; g.beginPath(); g.moveTo(x - 13, y - 13 * k); g.lineTo(x + 13, y + 13 * k); g.stroke(); } }) });
  G.add(caixa(1.2, .05, .17, am, [0, .0, 0]), caixa(1.2, .05, 1.6, ch, [0, -.005, .88]), muitos(new THREE.ConeGeometry(.013, .16, 5).rotateX(-PI / 2), cor('#23262d'), Array.from({ length: 36 }, (_, i) => i), (q, i) => q.position.set(-.57 + i * .0325, .0, -.15))); G.position.set(-.2, p.y + .23, p.z); return G; }
export const noDegrau = (g, s, x = 0, dy = .08) => { const p = LC.em(s + ANDA.s); g.position.set(x - .2, p.y + dy, p.z); return g; };

// ---------- engrenagem com dentes e furos (eixo em x)
export function engren(r, n, dente, larg, m, nf, rf, df) { const P = []; for (let i = 0; i < n; i++) for (const [a, q] of [[0, r - dente], [.28, r], [.55, r], [.8, r - dente]]) { const t = (i + a) / n * PI * 2; P.push([Math.cos(t) * q, Math.sin(t) * q]); } const o = perfil(P, larg, m, Array.from({ length: nf }, (_, i) => [Math.cos(i / nf * PI * 2 + .3) * df, Math.sin(i / nf * PI * 2 + .3) * df, rf])); o.rotation.y = PI / 2; return o; }
export function rodasDoAlto() { const G = new THREE.Group(); for (const x of [-.62, .62]) { const r = engren(R + .03, 22, .055, .05, cor('#777d89'), 6, .06, .22); r.position.set(x, 4.46, -4.5); G.add(r); } G.add(cil(.045, 2, cor(C.viga), [.2, 4.46, -4.5], [0, 0, PI / 2])); return G; }
