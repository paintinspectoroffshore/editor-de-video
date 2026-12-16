// Peças compartilhadas: placa do sonar, emissor, drone em arame, quarto em contas de luz
export const PW = 1760, PH = 1180, PX = 360; // PX: largura extra da área de componentes, à esquerda
export function placaArte(K, W = PW, H = PH, { escura = 0 } = {}) {
  return K.mat.desenhada(W, H, g => {
    const r = K.acaso(12), ret = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, txt = (s, x, y, t = 13, c = 'rgba(205,212,214,.62)') => { g.fillStyle = c; g.font = `600 ${t}px Inter`; g.fillText(s, x, y); };
    const G = g.createLinearGradient(0, 0, W, H); G.addColorStop(0, '#2d3031'); G.addColorStop(.45, '#191b1b'); G.addColorStop(1, '#0b0c0c'); g.fillStyle = G; g.fillRect(0, 0, W, H);
    // trilhas em 45 graus e furos metalizados
    for (let i = 0; i < 150; i++) { let x = 30 + r() * 690, y = r() * H, d = Math.floor(r() * 4) * Math.PI / 2; g.strokeStyle = `rgba(128,150,160,${.07 + r() * .1})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { const L = 20 + r() * 80; x = Math.min(760, x + Math.cos(d) * L); y += Math.sin(d) * L; g.lineTo(x, y); d += (r() < .5 ? 1 : -1) * Math.PI / 4; } g.stroke(); g.fillStyle = 'rgba(190,170,110,.4)'; g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill(); g.fillStyle = '#050607'; g.beginPath(); g.arc(x, y, 1.4, 0, 7); g.fill(); }
    // 380 microfones: 20 x 19, cada um com topo claro, lado escuro e furo
    for (let j = 0; j < 19; j++) for (let i = 0; i < 20; i++) { const x = PX + 425 + i * 46.5, y = 44 + j * 52; ret(x - 3, y - 2, 37, 41, '#020303'); const q = g.createLinearGradient(x, y, x + 30, y + 34); q.addColorStop(0, '#f2efde'); q.addColorStop(.5, '#cfccba'); q.addColorStop(1, '#908e7e'); g.fillStyle = q; g.fillRect(x, y, 31, 34); ret(x, y + 29, 31, 5, '#6b6857'); ret(x + 9, y + 11, 13, 9, 'rgba(60,58,46,.45)'); ret(x + 2, y + 41, 5, 3, 'rgba(230,230,220,.5)'); }
    const chip = (x, y, w, h, s, t = 17) => { ret(x - 8, y - 8, w + 16, h + 16, '#040506'); for (let k = 2; k < w - 3; k += 9) { ret(x + k, y - 7, 4, 6, '#a4abb0'); ret(x + k, y + h + 1, 4, 6, '#a4abb0'); } for (let k = 2; k < h - 3; k += 9) { ret(x - 7, y + k, 6, 4, '#a4abb0'); ret(x + w + 1, y + k, 6, 4, '#a4abb0'); } const q = g.createLinearGradient(x, y, x + w, y + h); q.addColorStop(0, '#5a5a57'); q.addColorStop(.5, '#383836'); q.addColorStop(1, '#232322'); g.fillStyle = q; g.beginPath(); g.roundRect(x, y, w, h, 7); g.fill(); g.strokeStyle = 'rgba(190,205,212,.5)'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.arc(x + 14, y + 14, 5, 0, 7); g.fill(); if (s) txt(s, x + 16, y + h / 2 + 5, t, 'rgba(196,206,210,.5)'); };
    const pino = (x, y, n, m) => { ret(x - 5, y - 5, n * 24 + 8, m * 24 + 8, '#060708'); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { ret(x + i * 24, y + j * 24, 18, 18, '#191d20'); ret(x + i * 24 + 5, y + j * 24 + 5, 8, 8, '#cbb469'); } };
    // peças grandes: conector de força, USB, processador, memórias, barras de pinos, cristal, indutores
    ret(96, 60, 150, 178, '#050607'); const K1 = g.createLinearGradient(96, 60, 246, 238); K1.addColorStop(0, '#2d3337'); K1.addColorStop(1, '#0b0d0f'); g.fillStyle = K1; g.fillRect(104, 68, 134, 150); ret(128, 96, 84, 96, '#07080a'); ret(150, 200, 54, 16, '#c88f3c');
    ret(352, 34, 160, 76, '#f0f1ec'); ret(362, 44, 140, 50, '#b9bcbc'); ret(380, 56, 104, 24, '#6f7476'); ret(352, 98, 160, 12, '#8d9090'); txt('USB-C', 530, 80, 15);
    chip(352, 214, 110, 110, 'PHY'); chip(300, 494, 278, 290, 'FPGA', 26); g.strokeStyle = 'rgba(200,212,218,.16)'; g.lineWidth = 2; g.strokeRect(328, 522, 222, 234); chip(382, 878, 88, 96, 'U4'); chip(596, 930, 74, 64, ''); chip(190, 408, 60, 44, ''); chip(204, 860, 72, 52, '');
    pino(70, 310, 3, 4); pino(84, 872, 3, 8); pino(232, 946, 3, 3); ret(624, 556, 62, 62, '#d8c79a'); ret(634, 566, 42, 42, '#b7a373'); ret(496, 160, 34, 46, '#e4e4da'); ret(500, 168, 26, 30, '#bdbdb0'); for (const [x, y] of [[600, 250], [86, 650], [160, 780]]) { ret(x, y, 56, 56, '#0a0b0c'); g.fillStyle = '#353b3f'; g.beginPath(); g.arc(x + 28, y + 28, 22, 0, 7); g.fill(); g.fillStyle = '#14181a'; g.beginPath(); g.arc(x + 28, y + 28, 11, 0, 7); g.fill(); }
    // resistores e capacitores: alinhados em fileiras, com terminal prateado
    const cmp = (x, y, w, v, c) => { const h = w * .55, [a, b] = v ? [h, w] : [w, h]; ret(x - 1, y - 1, a + 2, b + 2, '#020303'); ret(x, y, a, b, c); v ? (ret(x, y, a, b * .24, '#d4d8d6'), ret(x, y + b * .76, a, b * .24, '#d4d8d6')) : (ret(x, y, a * .24, b, '#d4d8d6'), ret(x + a * .76, y, a * .24, b, '#d4d8d6')); }, oc = [[80, 30, 270, 250], [330, 10, 540, 350], [270, 464, 610, 816], [55, 290, 155, 420], [64, 850, 320, 1080], [360, 850, 490, 990], [580, 530, 700, 640], [580, 910, 690, 1010], [180, 390, 270, 470], [590, 240, 670, 320], [76, 640, 226, 850]];
    for (let i = 0; i < 64; i++) { const x = 44 + Math.floor(r() * 33) * 20, y = 40 + Math.floor(r() * 54) * 20, v = r() < .5, n = 2 + Math.floor(r() * 4), w = 13 + r() * 8, c = ['#8f938f', '#7a6248', '#343b3f', '#c2bda8'][i % 4]; for (let k = 0; k < n; k++) { const X = x + (v ? k * 17 : 0), Z = y + (v ? 0 : k * 17); if (X > 690 || Z > 1110 || oc.some(o => X > o[0] - 14 && X < o[2] && Z > o[1] - 14 && Z < o[3])) continue; cmp(X, Z, w, v, c); } if (r() < .5 && x < 640 && !oc.some(o => x > o[0] - 50 && x < o[2] && y > o[1] - 20 && y < o[3] + 20)) txt('RCU'[i % 3] + (10 + i), x, y - 5, 11); }
    for (let j = 0; j < 19; j++) { for (let k = 0; k < 2; k++) for (let q = 0; q < 3; q++) ret(PX + 362 + k * 18, 52 + j * 52 + q * 9, 9, 5, 'rgba(222,226,220,.75)'); if (j % 3) txt('U' + (5 + j), PX + 328, 68 + j * 52, 13); }
    for (const [x, y] of [[40, 40], [W - 34, 30], [40, H - 40], [W - 34, H - 40], [PX + 330, 34], [PX + 130, H - 44]]) { g.strokeStyle = '#d0aa46'; g.lineWidth = 9; g.beginPath(); g.arc(x, y, 15, 0, 7); g.stroke(); g.fillStyle = '#000'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }
    g.fillStyle = '#dfe3e4'; g.font = '700 62px Inter'; g.letterSpacing = '4px'; g.fillText('TORNYOL', PX + 545, 1112); g.letterSpacing = '0px'; g.font = '600 27px Inter'; g.fillText('LeSonar 2', PX + 552, 1150);
    g.strokeStyle = '#dfe3e4'; g.lineWidth = 4; for (const k of [1, .68, .36]) { g.beginPath(); g.ellipse(PX + 484, 1098, 44 * k, 24 * k, 0, 0, 7); g.stroke(); }
    g.strokeStyle = 'rgba(220,226,228,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(PX + 250, 1130); g.lineTo(PX + 250, 1070); g.moveTo(PX + 250, 1130); g.lineTo(PX + 190, 1130); g.stroke(); txt('X', PX + 244, 1060, 20); txt('Z', PX + 264, 1138, 20);
    if (escura) ret(0, 0, W, H, `rgba(0,0,0,${escura})`);
  });
}
export function placa3d(K, larg = 1.7) {
  const { THREE, mat, mundo } = K, t = placaArte(K), alt = larg * PH / PW, lado = () => mat.fosco(0x1b2226, .6), o = new THREE.Group(), cx = x => (x / PW - .5) * larg, cy = y => (.5 - y / PH) * alt, e = larg / PW;
  const f = new THREE.MeshStandardMaterial({ map: t, roughness: .42, metalness: .1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .75, envMapIntensity: .2 });
  o.add(mundo.malha(new THREE.BoxGeometry(larg, alt, .035), [lado(), lado(), lado(), lado(), f, lado()]));
  // relevo de verdade nos microfones e nas peças grandes: pega a luz de cima
  const n = 380, im = new THREE.InstancedMesh(new THREE.BoxGeometry(31 * e, 33 * e, .016), new THREE.MeshStandardMaterial({ color: 0xe6e6df, roughness: .36, metalness: .35, envMapIntensity: .8 }), n), M = new THREE.Matrix4();
  for (let i = 0; i < n; i++) M.setPosition(cx(PX + 425 + (i % 20) * 46.5 + 15.5), cy(44 + Math.floor(i / 20) * 52 + 17), .026), im.setMatrixAt(i, M); o.add(im);
  for (const [x, y, w, h, z, c, q] of [[104, 68, 134, 150, .075, 0x14181a, .5], [352, 34, 160, 76, .045, 0xd9dbd8, .3], [300, 494, 278, 290, .022, 0x4c4a46, .6], [352, 214, 110, 110, .018, 0x44423f, .6], [382, 878, 88, 96, .018, 0x44423f, .6], [67, 307, 72, 98, .05, 0x101315, .6], [81, 869, 72, 196, .05, 0x101315, .6], [229, 943, 72, 74, .05, 0x101315, .6], [624, 556, 62, 62, .03, 0xcdbb8c, .4]]) o.add(mundo.malha(new THREE.BoxGeometry(w * e, h * e, z), new THREE.MeshStandardMaterial({ color: c, roughness: q, metalness: .25, envMapIntensity: .9 }), [cx(x + w / 2), cy(y + h / 2), .0175 + z / 2]));
  return o;
}
// emissor (tweeter): corpo em degraus facetado, capa com ranhuras, chanfro, aro e face. Aponta para +z.
// aneis: face escura com dois anéis de sinal (close da referência); sem isso, face clara que acende
export function emissor(K, r = .22, { aneis = false } = {}) {
  const { THREE, mat, mundo } = K, g = new THREE.Group(), metal = (c, q, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: q, metalness: .62, envMapIntensity: 1.1, side: 2, ...o });
  const L = (pts, m, seg = 96) => { const o = mundo.malha(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0] * r, p[1] * r)), seg), m); o.rotation.x = Math.PI / 2; g.add(o); return o; };
  L([[0, -2.9], [.46, -2.9], [.5, -2.82], [.5, -2.35], [.44, -2.3], [.44, -2.2], [.6, -2.16], [.62, -2.1], [.62, -1.5], [.56, -1.46], [.56, -1.38], [.74, -1.32]], metal(0x7d838c, .36, { flatShading: true }), 30);
  L([[.74, -1.32], [.8, -1.26], [.98, -1.2], [1.0, -1.14], [1.0, -.2]], metal(0x8f959e, .34, { flatShading: true }), 34);
  L([[1.0, -.2], [1.02, -.17], [1.02, -.05], [.9, .1], [.86, .1], [.84, .04]], metal(0x2b2f34, .42)); L([[.84, .04], [.8, -.02], [0, -.02]], metal(0x121416, .6, { metalness: .2 }));
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832 + .2, o = mundo.malha(new THREE.CapsuleGeometry(r * .052, r * .52, 4, 10), new THREE.MeshStandardMaterial({ color: 0x050607, roughness: .9 }), [Math.cos(a) * r * .985, Math.sin(a) * r * .985, -r * .56], [Math.PI / 2, 0, 0]); g.add(o); }
  const anel = (R, e, z, m) => { const o = new THREE.Mesh(new THREE.TorusGeometry(r * R, r * e, 10, 90), m); o.position.z = r * z; g.add(o); return o; }, aro = anel(.9, .022, .105, metal(0xaab0b8, .25)); anel(1.02, .014, -.05, metal(0x8b9199, .3)); anel(.76, .012, -.012, metal(0x4b5056, .4));
  const disco = new THREE.Mesh(new THREE.CircleGeometry(r * (aneis ? .7 : .5), 64), mat.neon('#E9F2D8', 1)); disco.position.z = -r * .012; g.add(disco); const sinais = aneis ? [[.56, .03], [.24, .035]].map(([R, e]) => anel(R, e, 0, new THREE.MeshBasicMaterial({ color: 0x7c9440 }))) : []; if (!aneis) { anel(.62, .02, -.01, metal(0x2a2e32, .4)); anel(.53, .014, -.006, metal(0x9aa0a6, .3)); }
  g.userData = { disco, aro, sinais }; return g;
}
// drone de 4 dutos em arame luminoso
export function droneArame(K, cor = '#C9F24D') {
  const { THREE, sinal, mat } = K, g = new THREE.Group(), L = [], helices = [], R = .27, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const circ = (cx, cz, y, r) => Array.from({ length: 41 }, (_, i) => V(cx + Math.cos(i / 40 * 6.2832) * r, y, cz + Math.sin(i / 40 * 6.2832) * r));
  for (const [x, z] of [[-.43, .12], [.47, .04], [.04, .40], [.02, -.30]]) {
    for (const [y, r, raio, b] of [[.085, R, .0075, 1], [-.085, R, .0075, .9], [0, R, .003, .5], [.085, R * .9, .003, .5]]) g.add(sinal.fio(circ(x, z, y, r), { raio, seg: 60, base: b, lados: 5, cor }));
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, b = a + .39, p = (q, y) => V(x + Math.cos(q) * R, y, z + Math.sin(q) * R); L.push(p(a, -.085), p(a, .085)); if (i % 2) L.push(p(a, -.085), p(b, .085)); }
    for (const s of [0, 2.1, 4.2]) { const a = V(x + Math.cos(s) * R, -.085, z + Math.sin(s) * R); g.add(sinal.fio([a, V(a.x, -.19, a.z), V(x + Math.cos(s + .35) * R, -.085, z + Math.sin(s + .35) * R)], { raio: .005, seg: 16, base: .7, lados: 4, cor })); }
    const h = new THREE.Group(); h.position.set(x, .02, z); for (let k = 0; k < 3; k++) { const s = new THREE.Shape(); s.moveTo(.02, 0); s.quadraticCurveTo(.12, .07, .24, .03); s.quadraticCurveTo(.2, -.03, .02, -.015); const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 8), new THREE.MeshBasicMaterial({ color: 0xdfe8d8, transparent: true, opacity: .26, side: 2, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, k * 2.094); h.add(m); }
    h.add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .09, 14), new THREE.MeshBasicMaterial({ color: 0x9aa58a, transparent: true, opacity: .6 }))); g.add(h); helices.push(h);
    L.push(V(x, 0, z), V(x * .25, .05, z * .25));
  }
  // cabine: nariz redondo à esquerda, caixa alta e reta atrás
  const cap = new THREE.SphereGeometry(.24, 18, 11); { const p = cap.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = Math.max(0, Math.min(1, (x + .06) / .2)); y = y * (.5 + .22 * k) + k * .035; if (x > .1) { const e = Math.hypot(y, z) || 1, m = (.15 + .04 * k) / Math.max(Math.abs(y), Math.abs(z), .001), q = Math.min(1.5, m); y = y * (1 + (q - 1) * k * .75); z = z * (1 + (q - 1) * k * .6); x = .1 + (x - .1) * .75; } p.setXYZ(i, x * 1.2, y, z * .82); } } cap.translate(.04, .15, .04); const linha = (geo, op) => g.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })));
  g.add(new THREE.Mesh(cap, new THREE.MeshBasicMaterial({ color: 0x0b0f04, transparent: true, opacity: .75 }))); linha(new THREE.WireframeGeometry(cap), .42); linha(new THREE.BufferGeometry().setFromPoints(L), .8);
  g.userData.gira = t => helices.forEach((h, i) => { h.rotation.y = t * (i % 2 ? 31 : -31); }); return g;
}
// contas de luz ao longo de linhas (quarto visto pelo sonar)
export function contas(linhas, passo = .05, r, tremor = .006) { const o = []; for (const P of linhas) for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / passo)); for (let k = 0; k < n; k++) for (let m = 0; m < 3; m++) o.push(a[m] + (b[m] - a[m]) * k / n + (r() - .5) * tremor); } return new Float32Array(o); }
export function quarto(r) {
  const L = [], y0 = .33, zf = -3.4, l = (...p) => L.push(p), arco = (cx, cy, cz, rx, rz, n = 26) => L.push(Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(i / n * 6.2832) * rx, cy + Math.sin(i / n * 6.2832) * rz * .3, cz + Math.sin(i / n * 6.2832) * rz]));
  for (let i = -9; i <= 9; i++) l([i * .42, y0, zf], [i * .9, y0, 1.4]); for (const z of [zf, -2.5, -1.7, -.9, -.2]) l([-4, y0, z], [4, y0, z]);
  l([-4, y0 + .02, zf], [4, y0 + .02, zf]); // janela
  l([.75, 1.75, zf], [.75, 3.35, zf], [2.0, 3.35, zf], [2.0, 1.75, zf], [.75, 1.75, zf]); l([1.375, 1.75, zf], [1.375, 3.35, zf]); l([.75, 2.6, zf], [2.0, 2.6, zf]);
  for (let i = 0; i < 9; i++) { const x = -2.75 + i * .2; l([x, 3.6, zf], [x + .03, 2.4, zf], [x - .02, 1.3, zf], [x + .02, .6, zf]); } l([-2.9, 3.6, zf], [-.95, 3.6, zf]);
  for (const x of [-1.62, -1.05]) l([x, y0, -1.9], [x, 1.75, -1.9]); for (const y of [.95, 1.2, 1.45, 1.72]) l([-1.62, y, -1.9], [-1.05, y, -1.9]); for (const x of [-1.75, -1.0]) l([x, y0, -1.2], [x, .95, -1.2]); l([-1.62, .95, -1.9], [-1.75, .95, -1.2], [-1.0, .95, -1.2], [-1.05, .95, -1.9]); // cadeira
  l([1.95, y0, -1.2], [1.95, 2.12, -1.2]); arco(1.95, y0 + .02, -1.2, .3, .3); arco(1.95, 2.12, -1.2, .4, .3); arco(1.95, 2.5, -1.2, .2, .16, 18); for (const a of [-1, -.4, .4, 1]) l([1.95 + a * .4, 2.12, -1.2], [1.95 + a * .2, 2.5, -1.2]); // abajur
  for (let k = 0; k < 13; k++) { const a = -2.9 + k * .235, n = []; for (let i = 0; i <= 7; i++) { const u = i / 7; n.push([-2.3 + Math.cos(a) * u * .62, 1.0 + Math.sin(-a) * u * 1.0 - u * u * .25, -.9 + Math.sin(k * 2) * .2]); } L.push(n); for (let i = 2; i < 7; i++) l(n[i], [n[i][0] + .1, n[i][1] + .1, n[i][2]]); } arco(-2.3, .95, -.9, .24, .2); arco(-2.3, .6, -.9, .18, .15); l([-2.54, .95, -.9], [-2.48, .6, -.9]); l([-2.06, .95, -.9], [-2.12, .6, -.9]);
  return contas(L, .052, r);
}
