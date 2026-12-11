// Curva do esquecimento em 3D (Reel 9:16, 31,3 s, voz do vídeo 155).
// Estilo do atlas 01 "Rotina na casa": maquete de papel creme, peças macias de contorno limpo, sol quente de lado.
// Mudança pedida pelo dono: transições 3D (a câmera viaja entre as estações, sem corte seco) e tudo animado.
// Regra: renderAt(t) recalcula a cena inteira para o instante t (determinístico).
import * as THREE from 'three';
import { cl, mix, ss, seg, outBack, outCubic, inOut, baque, mulberry32 } from './lib/tempo.js';
import { criarCamera, aplicarCamera, cameraPorChaves, cameraDeTexto, naTela } from './lib/camera.js';
import { rb, cyl, sph, M, canvasTex, tubo, granulado } from './lib/formas.js';
import { criarPipeline } from './lib/pos.js';
import { carregarFontes, criarTexto, zonaSegura, quebrar } from './lib/texto.js';
import { DS } from './ds.js';
import { montarLuz } from './luz.js';

const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 30);
const RASCUNHO = qs.get('q') === 'rascunho';
const S = W / 1080;

// ---------------------------------------------------------------- tempos (vêm da fala: narracao.tempos.json)
const DUR = 31.27;
const F = { s1: 0, s2: 3.2, s3: 8.63, s3b: 11.43, s3c: 12.67, s4: 14.07, s5: 17.8, s6: 20.9, salva: 23.86, cta: 25.4 };
// estações ao longo da mesa de papel
const X = { mesa: 0, lab: 9, graf: 18, truque: 27, cal: 36, fim: 45 };
const cam = (x, o = {}) => ({ az: o.az ?? 24, el: o.el ?? 22, dist: o.dist ?? 10.5, alvo: [x + (o.dx ?? 0), o.y ?? 1.25, o.dz ?? 0], fov: o.fov ?? 34 });
const CHAVES = [
  { t: 0, cam: cam(X.mesa, { dist: 21, el: 30, az: 34, y: 1.3 }) },
  { t: 2.9, cam: cam(X.mesa, { dist: 18, el: 22, az: 20, y: 1.4 }) },
  { t: 3.85, cam: cam(X.lab, { az: -22, dist: 15.5, y: 1.6 }) },              // viagem 1
  { t: 8.35, cam: cam(X.lab, { az: -12, dist: 13.5, el: 30, y: 1.6 }) },
  { t: 9.2, cam: cam(X.graf, { az: 52, dist: 19, el: 16, y: 2.2 }) },         // viagem 2
  { t: 13.85, cam: cam(X.graf, { az: 42, dist: 18.5, el: 18, y: 2.2 }) },
  { t: 14.75, cam: cam(X.truque, { az: -24, dist: 17, y: 1.9 }) },            // viagem 3
  { t: 17.55, cam: cam(X.truque, { az: -14, dist: 15.5, el: 20, y: 1.9 }) },
  { t: 18.45, cam: cam(X.cal, { az: 48, dist: 18.5, el: 18, y: 2.0 }) },        // viagem 4
  { t: 20.65, cam: cam(X.cal, { az: 38, dist: 18, el: 20, y: 2.0 }) },
  { t: 21.55, cam: cam(X.fim, { az: -20, dist: 16.5, y: 1.6 }) },             // viagem 5
  { t: 25.15, cam: cam(X.fim, { az: -8, dist: 15, el: 24, y: 1.6 }) },
  { t: 27.4, cam: { az: 0, el: 82, dist: 84, alvo: [22.5, 0, 1], fov: 34, rolo: 90 } }, // revela: a mesa inteira
  { t: DUR, cam: { az: 0, el: 84, dist: 80, alvo: [22.5, 0, 1], fov: 34, rolo: 92 } },
];
const KEYS = [
  { id: '01-mesa', t: 1.9, titulo: 'Pote enchendo' }, { id: '02-perdeu', t: 3.0, titulo: 'Perdeu quase tudo' },
  { id: '03-viagem', t: 3.5, titulo: 'Viagem' }, { id: '04-1885', t: 6.5, titulo: '1885' },
  { id: '05-grafico', t: 13.4, titulo: 'Curva' }, { id: '06-truque', t: 16.6, titulo: 'Truque' },
  { id: '07-calendario', t: 20.4, titulo: 'Revisões' }, { id: '08-cheio', t: 24.4, titulo: 'Salva' }, { id: '09-cta', t: 29.5, titulo: 'CTA' }, { id: '10-revela', t: 26.6, titulo: 'Revela' },
];

// ---------------------------------------------------------------- cena e materiais
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const LUZ = montarLuz(scene, renderer, { alvo: [22.5, 0.8, 0], meia: 32 });
scene.background = canvasTex(512, 910, (g, w, h) => {
  const d = g.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, h * 0.75);
  d.addColorStop(0, DS.fundo[0]); d.addColorStop(1, DS.fundo[1]); g.fillStyle = d; g.fillRect(0, 0, w, h);
}, { repetir: false });
scene.fog = new THREE.Fog(DS.fundo[1], 70, 140);

const papel = granulado(7, 1400);
const C = { creme: '#f3e7d8', areia: '#e8d5bf', tinta: DS.tinta, coral: DS.acento, petroleo: DS.pecas[0], pessego: DS.pecas[1], ouro: '#e9b949', azul: '#6c8ebf', madeira: '#b07a4f', madeiraEsc: '#7a4e2f' };
const mP = (cor, o = {}) => M(cor, { r: 0.82, bump: papel, rep: 2, bs: 0.35, ...o });
// chão: papel infinito que recebe sombra
const chao = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mP('#efe2d2', { rep: 60 }));
chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);

// texto pintado em peça (cartas, blocos)
const fonteCanvas = (p, px) => `${p} ${px}px "Segoe UI", Arial, sans-serif`;
function etiqueta(txt, { w = 512, h = 320, fundo = C.creme, cor = C.tinta, tam = 150, sub = '', subCor = C.coral, borda = null } = {}) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = fundo; g.fillRect(0, 0, w, h);
    if (borda) { g.strokeStyle = borda; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); }
    g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = fonteCanvas(800, tam);
    g.fillText(txt, w / 2, sub ? h * 0.42 : h / 2);
    if (sub) { g.fillStyle = subCor; g.font = fonteCanvas(700, tam * 0.42); g.fillText(sub, w / 2, h * 0.8); }
  }, { repetir: false });
}
const matTex = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
// caixa com uma face pintada (+z)
function bloco(w, h, d, cor, tex, x = 0, y = 0, z = 0) {
  const g = new THREE.Group(); const b = rb(w, h, d, mP(cor), 0, 0, 0, Math.min(0.06, h * 0.2)); g.add(b);
  if (tex) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.86), matTex(tex)); f.position.z = d / 2 + 0.004; g.add(f); }
  g.position.set(x, y, z); return g;
}
const palco = (x, w = 7.4, d = 5.4) => { const p = rb(w, 0.34, d, mP(C.areia), x, 0.17, 0, 0.12); scene.add(p); return p; };

// ---------------------------------------------------------------- pote de memória (vidro + bolinhas coloridas)
const CORES_BOLA = [C.coral, C.petroleo, C.ouro, C.azul, C.pessego, '#9b6bd1'];
function pote(x, z, n, semente) {
  const g = new THREE.Group(); g.position.set(x, 0.34, z); scene.add(g);
  const vidro = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.0, 2.6, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transmission: 0, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide }));
  vidro.position.y = 1.3; g.add(vidro);
  const fundo = cyl(1.0, 1.0, 0.08, M('#ffffff', { r: 0.1, transp: 0.35 }), 0, 0.04, 0); g.add(fundo);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.06, 12, 48), M(C.tinta, { r: 0.5 })); aro.rotation.x = Math.PI / 2; aro.position.y = 2.6; g.add(aro);
  const tampa = cyl(1.12, 1.12, 0.22, mP(C.coral), 0, 2.85, 0); g.add(tampa);
  const r = mulberry32(semente), geo = new THREE.SphereGeometry(0.26, 24, 16), bolas = [];
  for (let i = 0; i < n; i++) {
    const cam = Math.floor(i / 7), k = i % 7, ang = k / 7 * Math.PI * 2 + cam * 0.45, rr = k === 6 ? 0 : 0.62;
    const p = new THREE.Vector3(Math.cos(ang) * rr + (r() - 0.5) * 0.08, 0.3 + cam * 0.42, Math.sin(ang) * rr + (r() - 0.5) * 0.08);
    const m = new THREE.Mesh(geo, M(CORES_BOLA[i % CORES_BOLA.length], { r: 0.45, verniz: 0.6 }));
    m.castShadow = true; m.position.copy(p); g.add(m); bolas.push({ m, p, fuga: new THREE.Vector3((r() - 0.5) * 6, 3 + r() * 3, (r() - 0.2) * 5), giro: r() * 6 });
  }
  return { g, bolas, tampa };
}

// ---------------------------------------------------------------- estação 1: a mesa de estudo
palco(X.mesa);
const pote1 = pote(X.mesa + 1.6, -0.6, 35, 3);
const livro1 = new THREE.Group(); livro1.position.set(X.mesa - 1.7, 0.34, 0.6); scene.add(livro1);
[[C.petroleo, 0], [C.coral, 0.22], [C.ouro, 0.44]].forEach(([c, y], i) => { const l = rb(2.1, 0.2, 1.5, mP(c), 0, 0.1 + y, 0, 0.05); l.rotation.y = (i - 1) * 0.12; livro1.add(l); });
const relogio = new THREE.Group(); relogio.position.set(X.mesa - 1.4, 0.34, -1.4); scene.add(relogio);
relogio.add(cyl(0.75, 0.75, 0.26, mP(C.creme), 0, 0.95, 0)); relogio.children[0].rotation.x = Math.PI / 2;
relogio.add(cyl(0.12, 0.2, 0.8, mP(C.tinta), 0, 0.4, -0.05));
const ponteiro = rb(0.06, 0.55, 0.04, M(C.coral), 0, 0.27, 0, 0.02); const pivoP = new THREE.Group(); pivoP.position.set(0, 0.95, 0.15); pivoP.add(ponteiro); relogio.add(pivoP);
const ponteiro2 = rb(0.07, 0.38, 0.04, M(C.tinta), 0, 0.19, 0, 0.02); const pivoP2 = new THREE.Group(); pivoP2.position.set(0, 0.95, 0.15); pivoP2.add(ponteiro2); relogio.add(pivoP2);

// ---------------------------------------------------------------- estação 2: o laboratório de 1885
palco(X.lab);
const mesaLab = new THREE.Group(); mesaLab.position.set(X.lab, 0.34, 0); scene.add(mesaLab);
mesaLab.add(rb(4.6, 0.18, 2.2, mP(C.madeira), 0, 1.3, -0.4, 0.05));
[[-2.1, -1.35], [2.1, -1.35], [-2.1, 0.55], [2.1, 0.55]].forEach(([x, z]) => mesaLab.add(rb(0.16, 1.3, 0.16, mP(C.madeiraEsc), x, 0.65, z, 0.04)));
const cartola = new THREE.Group(); cartola.add(cyl(0.62, 0.62, 0.06, mP(C.tinta), 0, 0, 0), cyl(0.38, 0.4, 0.75, mP(C.tinta), 0, 0.4, 0), cyl(0.41, 0.41, 0.1, mP(C.coral), 0, 0.12, 0));
cartola.position.set(X.lab - 1.6, 1.82, -0.9); scene.add(cartola);
const vela = new THREE.Group(); vela.add(cyl(0.16, 0.16, 0.7, mP(C.creme), 0, 0.35, 0), sph(0.09, M('#ffb347', { e: '#ff9a2e', ei: 2.2 }), 0, 0.8, 0)); vela.position.set(X.lab + 1.8, 1.82, -1.0); scene.add(vela);
const SILABAS = ['BAZ', 'KOF', 'LUM', 'DAX', 'WEP', 'ZIR'];
const cartas = SILABAS.map((s, i) => {
  const c = bloco(1.35, 0.9, 0.06, C.creme, etiqueta(s, { tam: 150, borda: C.coral }));
  c.userData.alvo = new THREE.Vector3(X.lab - 1.5 + (i % 3) * 1.5, 1.95 + (1 - Math.floor(i / 3)) * 1.0, -0.6 + Math.floor(i / 3) * 0.7);
  scene.add(c); return c;
});

// ---------------------------------------------------------------- estação 3: o gráfico que vira curva
palco(X.graf, 9.2, 5.4);
const DADOS = [{ v: 1.0, rot: 'agora', t: F.s3 - 0.1 }, { v: 0.58, rot: '20 min', t: F.s3 + 0.9 }, { v: 0.34, rot: '1 dia', t: F.s3b + 0.1 }, { v: 0.25, rot: '6 dias', t: F.s3c + 0.1 }];
const ALT = 4.2, colX = i => X.graf - 3.3 + i * 2.2;
const colunas = DADOS.map((d, i) => {
  const c = rb(1.3, 1, 1.3, mP(i === 0 ? C.petroleo : C.coral), 0, 0, 0, 0.1); c.position.set(colX(i), 0.34, 0); scene.add(c);
  const base = bloco(1.5, 0.5, 0.06, C.creme, etiqueta(d.rot, { tam: 120, w: 512, h: 170 }), colX(i), 0.62, 0.92); base.rotation.x = -0.35; scene.add(base);
  return c;
});
// fita da curva por cima das colunas
const pontosCurva = DADOS.map((d, i) => new THREE.Vector3(colX(i), 0.34 + ALT * d.v + 0.22, 0));
const curvaSpline = new THREE.CatmullRomCurve3(pontosCurva, false, 'centripetal');
const fitaCurva = new THREE.Mesh(new THREE.TubeGeometry(curvaSpline, 160, 0.09, 14, false), M(C.tinta, { r: 0.4 }));
fitaCurva.castShadow = true; scene.add(fitaCurva);
const fitaIdx = fitaCurva.geometry.index.count;

// ---------------------------------------------------------------- estação 4: o truque (reabastecer antes de esvaziar)
palco(X.truque);
const pote2 = pote(X.truque + 0.6, -0.3, 35, 9);
const jarra = new THREE.Group(); scene.add(jarra);
jarra.add(cyl(0.7, 0.85, 1.7, mP(C.azul), 0, 0, 0), cyl(0.72, 0.72, 0.12, mP(C.tinta), 0, 0.85, 0));
const bico = cyl(0.12, 0.3, 0.6, mP(C.azul), 0, 0.85, 0.7); bico.rotation.x = Math.PI / 2.6; jarra.add(bico);
const ampulheta = new THREE.Group(); ampulheta.position.set(X.truque - 1.7, 0.34, 1.6); scene.add(ampulheta);
ampulheta.add(cyl(0.55, 0.55, 0.12, mP(C.madeira), 0, 0.06, 0), cyl(0.55, 0.55, 0.12, mP(C.madeira), 0, 1.5, 0),
  cyl(0.06, 0.45, 0.7, M('#ffffff', { r: 0.1, transp: 0.4 }), 0, 1.1, 0), cyl(0.45, 0.06, 0.7, M('#ffffff', { r: 0.1, transp: 0.4 }), 0, 0.47, 0));
const areia = cyl(0.01, 0.36, 0.3, mP(C.ouro), 0, 0.3, 0); ampulheta.add(areia);

// ---------------------------------------------------------------- estação 5: as revisões em degraus
palco(X.cal, 9.2, 5.4);
const REV = [{ txt: '1 DIA', t: F.s5 + 0.45 }, { txt: '1 SEMANA', t: F.s5 + 1.25 }, { txt: '1 MÊS', t: F.s5 + 2.25 }];
const degraus = REV.map((r, i) => {
  const h = 0.9 + i * 0.75, b = bloco(2.3, h, 1.9, [C.petroleo, C.coral, C.ouro][i], etiqueta(r.txt, { tam: 120, w: 640, h: 300, fundo: C.creme }), X.cal - 2.5 + i * 2.5, 0.34 + h / 2, 0.1);
  const f = b.children[1]; f.scale.y = 0.8 / (h * 0.86); f.position.y = h / 2 - 0.55; b.position.y = 0.34; b.children[0].position.y = h / 2; f.position.y += h / 2;
  scene.add(b); return b;
});
// curva serrilhada: cai e sobe a cada revisão (cada queda é mais suave)
const serra = [];
for (let i = 0; i <= 60; i++) {
  const u = i / 60, xx = X.cal - 3.9 + u * 7.8, fase = u * 3.2, k = Math.floor(fase), f = fase - k;
  const cai = [0.55, 0.3, 0.14, 0.08][Math.min(k, 3)];
  serra.push(new THREE.Vector3(xx, 3.9 - cai * Math.sqrt(f) * 2.0 + k * 0.05, -2.1));
}
const fitaSerra = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(serra), 220, 0.08, 12, false), M(C.coral, { r: 0.4 }));
fitaSerra.castShadow = true; scene.add(fitaSerra); const serraIdx = fitaSerra.geometry.index.count;

// ---------------------------------------------------------------- estação 6: pote cheio + marcador "salva"
palco(X.fim);
const pote3 = pote(X.fim + 0.3, -0.4, 35, 21);
const livro3 = new THREE.Group(); livro3.position.set(X.fim - 2.0, 0.34, 0.9); scene.add(livro3);
livro3.add(rb(2.2, 0.32, 1.6, mP(C.petroleo), 0, 0.16, 0, 0.06), rb(2.05, 0.26, 1.48, mP(C.creme), 0.04, 0.17, 0, 0.03));
const marcador = new THREE.Group(); marcador.add(rb(0.34, 1.1, 0.03, M(C.coral, { r: 0.6 }), 0, -0.55, 0, 0.01)); scene.add(marcador);
const brilho = new THREE.PointLight('#ffd9a0', 0, 7, 1.6); brilho.position.set(X.fim + 0.3, 2.2, 0.8); scene.add(brilho);

// ---------------------------------------------------------------- caminho pontilhado entre as estações (a "trilha" da revela)
const pontos = [];
for (let x = X.mesa + 3.7; x < X.fim - 3.6; x += 0.55) {
  if ([X.lab, X.graf, X.truque, X.cal].some(s => Math.abs(x - s) < (s === X.graf || s === X.cal ? 4.75 : 3.85))) continue;
  pontos.push(cyl(0.11, 0.11, 0.02, M(C.coral), x, 0.012, 1.9));
}
pontos.forEach(p => scene.add(p));

const camera = criarCamera(W, H);
const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;

// ---------------------------------------------------------------- estado(t)
function encherPote(P, t, t0, passo, ate = P.bolas.length) {
  P.bolas.forEach((b, i) => {
    const e = i < ate ? outCubic(seg(t, t0 + i * passo, 0.42)) : 0;
    b.m.visible = e > 0.001;
    b.m.position.set(b.p.x, b.p.y + (1 - e) * 4.2 + baque(t, t0 + i * passo + 0.42, 0.06, 6, 10), b.p.z);
    b.m.scale.setScalar(Math.max(0.001, Math.min(1, e * 1.6)));
  });
}
function estado(t) {
  // 1 · mesa: o pote enche em 3 horas (relógio gira) e, no "um dia", esvazia quase todo
  const giro = outCubic(seg(t, 0.1, 1.9));
  pivoP.rotation.z = -giro * Math.PI * 6; pivoP2.rotation.z = -giro * Math.PI * 0.5;
  livro1.rotation.y = 0.05 * Math.sin(t * 1.2);
  encherPote(pote1, t, 0.05, 0.04);
  pote1.bolas.forEach((b, i) => {
    if (i < 5) return;
    const k = outCubic(seg(t, 2.05 + (i % 9) * 0.04, 0.8));
    if (k > 0) { b.m.position.addScaledVector(b.fuga, k); b.m.rotation.set(k * b.giro, k * b.giro, 0); b.m.scale.setScalar(Math.max(0.001, 1 - k)); b.m.visible = k < 0.99; }
  });
  pote1.tampa.position.y = 2.85 + outBack(seg(t, 1.95, 0.35)) * 0.9 - outCubic(seg(t, 2.9, 0.3)) * 0.9;
  pote1.tampa.rotation.z = outBack(seg(t, 1.95, 0.35)) * 0.5 - outCubic(seg(t, 2.9, 0.3)) * 0.5;

  // 2 · 1885: as cartas de sílabas caem girando na mesa, uma a uma; a vela tremula
  cartas.forEach((c, i) => {
    const e = outBack(seg(t, F.s2 + 2.75 + i * 0.32, 0.55), 1.2), a = c.userData.alvo;
    c.visible = e > 0.001;
    c.position.set(a.x, a.y + (1 - e) * 3.5, a.z);
    c.rotation.set(-0.45 + (1 - e) * 2.2, (1 - e) * 1.4, 0);
  });
  cartola.rotation.y = 0.3 * Math.sin(t * 0.8); cartola.position.y = 1.82 + baque(t, F.s2 + 1.7, 0.18, 3, 5);
  vela.children[1].scale.setScalar(1 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5.3));

  // 3 · gráfico: cada coluna sobe até o 100% e encolhe até o valor do dia; a fita da curva se desenha junto
  colunas.forEach((c, i) => {
    const d = DADOS[i], sobe = outBack(seg(t, F.s3 - 0.4 + i * 0.12, 0.6), 1.1), cai = i === 0 ? 0 : outCubic(seg(t, d.t, 0.7));
    const v = Math.max(0.02, sobe * mix(1, d.v, cai));
    c.scale.y = ALT * v; c.position.y = 0.34 + ALT * v / 2;
  });
  const desenho = outCubic(seg(t, F.s3 + 0.5, F.s3c + 0.9 - F.s3 - 0.5));
  fitaCurva.geometry.setDrawRange(0, Math.floor(fitaIdx * desenho / 3) * 3);
  fitaCurva.visible = desenho > 0.01;

  // 4 · truque: o pote está pela metade; a jarra vira e devolve as bolinhas antes de esvaziar; a ampulheta é pequena
  const meio = 14;
  encherPote(pote2, t, F.s4 - 1.6, 0.0, meio);
  pote2.bolas.forEach((b, i) => {
    if (i < meio) return;
    const e = outCubic(seg(t, F.s4 + 1.0 + (i - meio) * 0.07, 0.38));
    b.m.visible = e > 0.001; b.m.scale.setScalar(Math.max(0.001, Math.min(1, e * 1.5)));
    b.m.position.set(mix(1.1, b.p.x, e), b.p.y + (1 - e) * 2.4, mix(0.4, b.p.z, e));
  });
  const vira = inOut(seg(t, F.s4 + 0.4, 0.6)) * (1 - inOut(seg(t, F.s4 + 2.9, 0.5)));
  jarra.position.set(X.truque + 2.4 - vira * 0.5, 3.6 + vira * 0.4, -0.3);
  jarra.rotation.set(0, 0, vira * 1.9);
  ampulheta.rotation.z = Math.PI * outBack(seg(t, F.s4 + 0.6, 0.6), 1.3);
  areia.scale.set(1, Math.max(0.05, 1 - seg(t, F.s4 + 1.2, 2.3)), 1);

  // 5 · revisões: três blocos sobem em degrau; a fita serrilhada (queda cada vez menor) se desenha
  degraus.forEach((b, i) => {
    const e = outBack(seg(t, REV[i].t - 0.35, 0.5), 1.5);
    b.scale.set(1, Math.max(0.001, e), 1); b.visible = e > 0.001;
  });
  const ds = cl((t - (F.s5 + 0.3)) / 2.6);
  fitaSerra.geometry.setDrawRange(0, Math.floor(serraIdx * outCubic(ds) / 3) * 3); fitaSerra.visible = ds > 0.01;

  // 6 · pote cheio que brilha; o marcador cai no livro no "salva"
  encherPote(pote3, t, F.s6 - 0.5, 0.025);
  brilho.intensity = 8 * ss(t, F.s6 + 0.6, F.s6 + 1.4) * (0.85 + 0.15 * Math.sin(t * 4));
  pote3.g.rotation.y = 0.15 * Math.sin(t * 0.9);
  const mk = outBack(seg(t, F.salva + 0.1, 0.55), 1.6);
  marcador.position.set(X.fim - 1.4, 0.34 + 0.34 + (1 - mk) * 3.5, 0.9); marcador.rotation.set(0, 0, (1 - mk) * 1.2);
  marcador.visible = mk > 0.001;

  // trilha pontilhada aparece na revela
  pontos.forEach((p, i) => { const e = outBack(seg(t, F.cta + 0.6 + i * 0.012, 0.3), 2); p.scale.setScalar(Math.max(0.001, e)); p.visible = e > 0.001; });

  aplicarCamera(camera, W, H, camInspecao || cameraPorChaves(CHAVES, t));
  scene.updateMatrixWorld(true);
}

// ---------------------------------------------------------------- 2D por cima: títulos das estações, rótulos e legenda falada
const texto = criarTexto(DS.fonte, S, DS.tinta), Z = zonaSegura(W, H);
const PALAVRAS = await fetch('./palavras.json').then(r => r.json()).catch(() => []);
function cartao(ctx, x, y, w, h, cor, alfa = 1, raio = 26) {
  ctx.globalAlpha = alfa; ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(x, y, w, h, raio * S); ctx.fill(); ctx.globalAlpha = 1;
}
function titulo(ctx, t, ini, fim, linha1, linha2, cor2 = DS.acento) {
  const a = ss(t, ini, ini + 0.35) * (1 - ss(t, fim - 0.3, fim));
  if (a <= 0) return;
  const sobe = (1 - outCubic(seg(t, ini, 0.5))) * 30 * S, y = Z.y0 + 40 * S + sobe;
  texto(ctx, linha1, W / 2, y, { tam: 66, alfa: a, alinha: 'center', max: Z.largura });
  if (linha2) texto(ctx, linha2, W / 2, y + 78 * S, { tam: 50, peso: 800, cor: cor2, alfa: a, alinha: 'center', max: Z.largura });
}
function pilula(ctx, t, ini, fim, txt, ponto, cor = DS.tinta, tam = 34) {
  const a = ss(t, ini, ini + 0.25) * (1 - ss(t, fim - 0.25, fim));
  if (a <= 0) return;
  const p = naTela(camera, W, H, ponto); if (p.atras) return;
  ctx.font = `800 ${tam * S}px ${DS.fonte}`; const lw = ctx.measureText(txt).width + 36 * S, lh = tam * S * 1.6, k = outBack(seg(t, ini, 0.35), 1.8);
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k);
  cartao(ctx, -lw / 2, -lh / 2, lw, lh, cor, a, lh / 2);
  texto(ctx, txt, 0, 2 * S, { tam, cor: '#fff', alfa: a, alinha: 'center' }); ctx.restore();
}
function fonte(ctx, t, ini, fim, txt) {
  const a = ss(t, ini, ini + 0.3) * (1 - ss(t, fim - 0.3, fim)); if (a <= 0) return;
  texto(ctx, txt, W / 2, Z.y1 - 205 * S, { tam: 24, peso: 500, cor: '#6b5a4a', alfa: a, alinha: 'center', max: Z.largura });
}
// legenda: blocos de até 4 palavras (quebra na pontuação), a palavra falada em coral
const BLOCOS = (() => {
  const out = []; let cur = [];
  PALAVRAS.forEach((p, i) => { cur.push(p); if (cur.length >= 4 || /[.,:!?]$/.test(p.word) || i === PALAVRAS.length - 1) { out.push(cur); cur = []; } });
  return out;
})();
function legenda(ctx, t) {
  const b = BLOCOS.find((bl, i) => t >= bl[0].start - 0.05 && t < (BLOCOS[i + 1] ? BLOCOS[i + 1][0].start - 0.05 : bl[bl.length - 1].end + 0.6));
  if (!b) return;
  const tam = 46 * S; ctx.font = `800 ${tam}px ${DS.fonte}`;
  const esp = ctx.measureText(' ').width, larg = b.reduce((s, p) => s + ctx.measureText(p.word).width, 0) + esp * (b.length - 1);
  const pad = 30 * S, w = Math.min(Z.largura, larg + pad * 2), h = tam * 1.75, x0 = W / 2 - w / 2, y0 = Z.y1 - 120 * S;
  cartao(ctx, x0, y0, w, h, '#fffaf2', 0.96, 20);
  ctx.fillStyle = DS.acento; ctx.fillRect(x0 + 14 * S, y0 + h * 0.22, 6 * S, h * 0.56);
  let x = W / 2 - larg / 2;
  b.forEach(p => {
    const falada = t >= p.start - 0.03, ww = ctx.measureText(p.word).width;
    texto(ctx, p.word, x, y0 + h / 2 + 2 * S, { tam: 46, cor: falada ? (t < p.end + 0.12 ? DS.acento : DS.tinta) : '#a89888' });
    x += ww + esp;
  });
}
function sobre(ctx, t) {
  titulo(ctx, t, 0.15, 3.05, 'estudou 3 horas?', 'um dia depois: quase nada');
  titulo(ctx, t, 3.9, 8.45, '1885', 'Hermann Ebbinghaus', DS.pecas[0]);
  pilula(ctx, t, 6.3, 8.45, 'sílabas sem sentido', [X.lab, 2.3, 0.9], DS.acento, 32);
  titulo(ctx, t, 9.0, 13.95, 'quanto sobra na memória');
  [['58%', 1, F.s3 + 1.3], ['1/3', 2, F.s3b + 0.4], ['1/4', 3, F.s3c + 0.4]].forEach(([s, i, ini]) =>
    pilula(ctx, t, ini, 13.95, s, [colX(i), 0.34 + ALT * DADOS[i].v + 0.75, 0], DS.acento, 44));
  pilula(ctx, t, F.s3, 13.95, '100%', [colX(0), 0.34 + ALT + 0.75, 0], DS.pecas[0], 44);
  fonte(ctx, t, 9.2, 13.95, 'Fonte: Ebbinghaus (1885) · Murre & Dros, PLOS ONE (2015)');
  titulo(ctx, t, 14.6, 17.65, 'o truque:', 'reestudar antes de esquecer');
  pilula(ctx, t, 15.6, 17.65, 'custa bem menos tempo', [X.truque - 1.7, 2.4, 1.6], DS.pecas[0], 30);
  titulo(ctx, t, 18.3, 20.8, 'revise em', '1 dia · 1 semana · 1 mês');
  fonte(ctx, t, 18.3, 20.8, 'regra prática de revisão espaçada');
  titulo(ctx, t, 21.3, 23.8, 'esquecer é normal', 'o erro é estudar uma vez só');
  titulo(ctx, t, 23.9, 25.35, 'salva e', 'revisa amanhã');
  // CTA
  const a = ss(t, F.cta + 0.4, F.cta + 0.9);
  if (a > 0) {
    const k = outBack(seg(t, F.cta + 0.4, 0.6), 1.4), w = 760 * S, h = 210 * S, x0 = W / 2 - w / 2, y0 = H * 0.36 - (1 - k) * 60 * S;
    ctx.save(); ctx.shadowColor = 'rgba(80,50,30,.25)'; ctx.shadowBlur = 40 * S; cartao(ctx, x0, y0, w, h, '#fffaf2', a, 34); ctx.restore();
    ctx.globalAlpha = a; ctx.fillStyle = DS.pecas[0]; ctx.beginPath(); ctx.arc(x0 + 105 * S, y0 + h / 2, 62 * S, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
    texto(ctx, 'W', x0 + 105 * S, y0 + h / 2 + 3 * S, { tam: 62, cor: '#fff', alfa: a, alinha: 'center' });
    texto(ctx, 'Well Machado', x0 + 196 * S, y0 + 78 * S, { tam: 50, alfa: a });
    texto(ctx, '@well.free', x0 + 196 * S, y0 + 138 * S, { tam: 32, peso: 500, cor: '#6b5a4a', alfa: a });
    const seguindo = t > F.cta + 2.6, bw = 190 * S, bx = x0 + w - bw - 32 * S, by = y0 + h / 2 - 34 * S, bk = 1 + baque(t, F.cta + 2.6, 0.12, 4, 7);
    ctx.save(); ctx.translate(bx + bw / 2, by + 34 * S); ctx.scale(bk, bk);
    cartao(ctx, -bw / 2, -34 * S, bw, 68 * S, seguindo ? '#2f9e5b' : DS.acento, a, 34);
    texto(ctx, seguindo ? 'seguindo ✓' : 'seguir', 0, 2 * S, { tam: 30, cor: '#fff', alfa: a, alinha: 'center' }); ctx.restore();
  }
  legenda(ctx, t);
}

// ---------------------------------------------------------------- render
const pipe = criarPipeline(renderer, W, H, { fps: FPS, sub: RASCUNHO ? 3 : 8, obturador: 0.5, ...DS.imagem });
function renderAt(t) { pipe.render(t, { estado, scene, camera, porSubquadro: LUZ.porSubquadro, sobre }); return t; }
window.renderAt = renderAt; window.grab = pipe.grab; window.DURATION = DUR; window.FPS = FPS; window.KEYS = KEYS;
window.SHOTS = CHAVES.map(c => c.t); window.FALTAM = [];
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';
const FT = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([{ familia: 'Inter', peso: 500, url: FT + '500-normal.woff2' }, { familia: 'Inter', peso: 800, url: FT + '800-normal.woff2' }]);
await renderer.compileAsync(scene, camera).catch(() => {});
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('key')) renderAt(KEYS[Number(qs.get('key'))].t);
else renderAt(0);
window.ready = true;
