// Esqueleto de um motion 3D em three.js. A cena de exemplo (três peças que brotam e um plano fechado) existe só
// para provar que o pipeline roda: troque tudo que está marcado com TROCAR e apague o que não usar.
//
// A regra que sustenta o resto: renderAt(t) recalcula a cena INTEIRA para o instante t. Nada de relógio, nada de
// "+=" entre quadros, nada de sorteio sem semente. Assim qualquer quadro sai sozinho, fora de ordem, sempre igual,
// e dá para refazer um trecho, conferir um card ou comparar com a referência instante a instante.
import * as THREE from 'three';
import { cl, mix, ss, seg, outBack, outCubic, inOut, baque, planoEm } from './lib/tempo.js';
import { criarCamera, aplicarCamera, entreCameras, cameraDeTexto, naTela, enquadrar } from './lib/camera.js';
import { canvasTex } from './lib/formas.js';
import { mulberry32 } from './lib/tempo.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { criarPipeline } from './lib/pos.js';
import { carregarFontes, criarTexto, zonaSegura } from './lib/texto.js';
import { carregarPeca, pecasQueFaltam } from './lib/pecas.js';
import { DS } from './ds.js';
import { montarLuz } from './luz.js';

// ---------------------------------------------------------------- 1 · formato e qualidade (o render.mjs manda pela URL)
const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1920), H = Number(qs.get('h') || 1080), FPS = Number(qs.get('fps') || 30);
const RASCUNHO = qs.get('q') === 'rascunho', ALFA = qs.has('alfa');
const S = Math.min(W / 1920, H / 1080) * (W < H ? 1.6 : 1);   // escala de tudo que é medido em px (texto, traço)

// ---------------------------------------------------------------- 2 · sistema de design: mora em src/ds.js (cores, luz, imagem)
//                                                                  e a luz em src/luz.js; a cena e o banco de peças usam os mesmos

// ---------------------------------------------------------------- 3 · linha do tempo: vem da narração (tempos.py)
const TP = await (await fetch('/src/tempos.json')).json();
const INI = TP.ini, DUR = TP.total, FIM = i => INI[i + 1] ?? DUR;
const limpa = x => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9@]/g, '');
// instante em que a palavra é dita dentro da cena i
const cue = (i, p, n = 0) => { const a = TP.palavras.filter(w => w.start >= INI[i] - 0.05 && w.start < FIM(i) - 0.05 && limpa(w.word).startsWith(limpa(p))); return a[n] ? a[n].start : INI[i] + 0.3; };
const KEYS = INI.map((t, i) => ({ id: 'c' + i, t: (t + FIM(i)) / 2, titulo: 'Cena ' + i }));
const PLANOS = INI.map(t => ({ t0: t }));

// ---------------------------------------------------------------- 4 · cena
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const F = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([{ familia: 'Inter', peso: 500, url: F + '500-normal.woff2' }, { familia: 'Inter', peso: 700, url: F + '700-normal.woff2' }, { familia: 'Inter', peso: 900, url: F + '900-normal.woff2' }]);

const scene = new THREE.Scene();
const LUZ = montarLuz(scene, renderer, { meia: 14 });
scene.background = canvasTex(576, 1024, (g, w, h) => {
  const d = g.createRadialGradient(w / 2, h * 0.55, 0, w / 2, h * 0.55, h * 0.6);
  d.addColorStop(0, DS.fundo[0]); d.addColorStop(1, DS.fundo[1]); g.fillStyle = d; g.fillRect(0, 0, w, h);
}, { repetir: false });
const PLACA = await carregarPeca('placa', [15, 2, 7]);
const COOLER = await carregarPeca('cooler', [15, 2, 6.4]);
const mesa = new THREE.Group(); mesa.add(PLACA.grupo, COOLER.grupo); scene.add(mesa);

// poeira de luz no ar (profundidade)
const rr = mulberry32(5);
const poeira = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#57d8ff').multiplyScalar(1.8) }), 220);
const PO = Array.from({ length: 220 }, () => [(rr() - 0.5) * 34, rr() * 16, (rr() - 0.5) * 30, rr() * 6.28, 0.4 + rr()]);
scene.add(poeira); const aux = new THREE.Object3D();

// ---- palco do caminho dos dados: o mesmo objeto em 4 estados (pontos, triângulos, pontos da tela, cor e luz)
const obra = new THREE.Group(); obra.position.set(0.6, 5.6, 0); scene.add(obra);
const geoBase = new THREE.TorusKnotGeometry(1.7, 0.55, 90, 12);
const nuvem = new THREE.Points(geoBase, new THREE.PointsMaterial({ color: new THREE.Color('#7ff3ff').multiplyScalar(2), size: 0.11 }));
const arame = new THREE.Mesh(geoBase, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc23d').multiplyScalar(1.5), wireframe: true }));
const pix = [];
{ const geo = new THREE.TorusKnotGeometry(1.7, 0.55, 260, 36), pos = geo.attributes.position, visto = new Set(), P = 0.17;
  for (let i = 0; i < pos.count; i++) { const k = [pos.getX(i), pos.getY(i), pos.getZ(i)].map(v => Math.round(v / P)); const id = k.join(); if (!visto.has(id)) { visto.add(id); pix.push(k.map(v => v * P)); } } }
const cubos = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 0.15, 0.15), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.2 }), pix.length);
const c3 = new THREE.Color();
pix.forEach(([x, y, z], i) => { aux.position.set(x, y, z); aux.rotation.set(0, 0, 0); aux.scale.setScalar(1); aux.updateMatrix(); cubos.setMatrixAt(i, aux.matrix); cubos.setColorAt(i, c3.setHSL(0.52 + 0.4 * ((x + 2.3) / 4.6), 0.9, 0.55)); });
const geoCor = new THREE.TorusKnotGeometry(1.7, 0.55, 300, 48);
{ const pos = geoCor.attributes.position, cores = new Float32Array(pos.count * 3); for (let i = 0; i < pos.count; i++) { c3.setHSL(0.52 + 0.4 * ((pos.getX(i) + 2.3) / 4.6), 0.95, 0.5); cores.set([c3.r, c3.g, c3.b], i * 3); } geoCor.setAttribute('color', new THREE.BufferAttribute(cores, 3)); }
const liso = new THREE.Mesh(geoCor, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.55, clearcoat: 1, iridescence: 0.6 }));
liso.castShadow = true; obra.add(nuvem, arame, cubos, liso);

// ---- usos: quatro objetos (jogo, vídeo, 3D, IA)
const usos = new THREE.Group(); scene.add(usos);
const std = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, metalness: 0.35, clearcoat: 1, ...o });
const luzM = (c, k = 2.2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
const mm = (geo, mat, x, y, z, pai) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; pai.add(m); return m; };
const controle = new THREE.Group();
mm(new RoundedBoxGeometry(2.7, 1.3, 0.55, 5, 0.27), std('#7a3cff'), 0, 0, 0, controle);
for (const s of [-1, 1]) { const g = mm(new THREE.CapsuleGeometry(0.42, 0.8, 8, 20), std('#7a3cff'), s * 1.05, -0.55, 0, controle); g.rotation.z = -s * 0.5; }
mm(new THREE.BoxGeometry(0.62, 0.2, 0.2), std('#10141a'), -0.75, 0.12, 0.3, controle); mm(new THREE.BoxGeometry(0.2, 0.62, 0.2), std('#10141a'), -0.75, 0.12, 0.3, controle);
[[0.75, 0.42, '#35e0ff'], [1.05, 0.12, '#ff4fd0'], [0.75, -0.18, '#7dff6a'], [0.45, 0.12, '#ffc23d']].forEach(([x, y, c]) => mm(new THREE.SphereGeometry(0.15, 20, 14), luzM(c, 1.6), x, y, 0.3, controle));
const claquete = new THREE.Group();
mm(new RoundedBoxGeometry(2.4, 1.6, 0.3, 3, 0.08), std('#1b2230'), 0, -0.25, 0, claquete);
const haste = new THREE.Group(); haste.position.set(-1.2, 0.68, 0); claquete.add(haste);
mm(new RoundedBoxGeometry(2.4, 0.38, 0.34, 2, 0.06), std('#f2f5f8'), 1.2, 0, 0, haste);
for (let i = 0; i < 4; i++) { mm(new THREE.BoxGeometry(0.28, 0.37, 0.36), std('#ff4fd0'), 0.35 + i * 0.56, 0, 0, haste).rotation.z = -0.5; }
const tri = new THREE.Shape(); tri.moveTo(-0.3, -0.38); tri.lineTo(0.42, 0); tri.lineTo(-0.3, 0.38); tri.closePath();
mm(new THREE.ExtrudeGeometry(tri, { depth: 0.12, bevelEnabled: false }), luzM('#ffc23d', 1.8), 0, -0.25, 0.16, claquete);
const cubo3d = new THREE.Group();
mm(new THREE.BoxGeometry(1.5, 1.5, 1.5), std('#0fb7a8', { transparent: true, opacity: 0.55 }), 0, 0, 0, cubo3d);
cubo3d.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.52, 1.52, 1.52)), new THREE.LineBasicMaterial({ color: new THREE.Color('#7ff3ff').multiplyScalar(3) })));
mm(new THREE.IcosahedronGeometry(0.55, 0), std('#ffc23d', { flatShading: true }), 0, 0, 0, cubo3d);
const rede = new THREE.Group(); const nos = [];
[[-1.1, 3], [0, 4], [1.1, 2]].forEach(([x, n], j) => { for (let i = 0; i < n; i++) nos.push([x, (i - (n - 1) / 2) * 0.62, j]); });
nos.forEach(a => nos.forEach(b => { if (b[2] === a[2] + 1) rede.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a[0], a[1], 0), new THREE.Vector3(b[0], b[1], 0)]), new THREE.LineBasicMaterial({ color: '#3f86b8' }))); }));
const bolas = nos.map(([x, y, j]) => mm(new THREE.SphereGeometry(0.19, 20, 14), luzM(['#35e0ff', '#8a6bff', '#ff4fd0'][j], 2), x, y, 0, rede));
const ICONES = [[controle, -2.1, 7.7, 'JOGO'], [claquete, 2.1, 7.7, 'VÍDEO'], [cubo3d, -2.1, 3.6, '3D'], [rede, 2.1, 3.6, 'IA']];
ICONES.forEach(([g, x, y]) => { g.position.set(x, y, 0); usos.add(g); });

// ---- as melhores: três placas montadas, de frente (ventoinhas para a câmera)
const podio = new THREE.Group(); scene.add(podio);
const montada = () => { const g = new THREE.Group(); const c = COOLER.grupo.clone(true); c.position.set(0, 0.35, 0); g.add(PLACA.grupo.clone(true), c); g.rotation.x = Math.PI / 2; const fora = new THREE.Group(); fora.add(g); fora.userData = { rot: c.children.filter(o => o.isGroup) }; return fora; };
const CARTAS = [0, 1, 2].map(i => { const g = montada(); g.scale.setScalar(0.36); podio.add(g); return g; });
const YS = [10.6, 7.1, 3.55];

const camera = criarCamera(W, H);
const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;

// ---------------------------------------------------------------- 5 · estado(t)
const C = (az, el, dist, x, y, z, fov = 30) => ({ az, el, dist, alvo: [x, y, z], fov });
// [cena, câmera inicial, câmera final]
const CAMS = [
  [C(62, 36, 36, 0.4, 2.3, 0), C(52, 33, 30, 0.4, 2.1, 0)],
  [C(28, 30, 36, 0, 1.6, 0), C(8, 58, 24, 0.6, 0.8, 0)],
  [C(-14, 14, 30, 0.6, 3.9, 0), C(12, 16, 27, 0.6, 3.9, 0)],
  [C(-30, 46, 21, 0.6, 0, 0), C(-52, 40, 17, 0.6, 0, 0.3)],
  [C(-6, 6, 29, 0, 5.2, 0), C(6, 6, 27, 0, 5.2, 0)],
  [C(0, 0, 33, 0, 5.6, 0), C(0, 0, 31.5, 0, 5.6, 0)],
  [C(40, 34, 33, -0.3, 1.0, 0), C(62, 30, 28, -0.3, 1.0, 0)],
  [C(130, 26, 40, -0.3, 2.6, 0), C(105, 24, 36, -0.3, 2.6, 0)],
];
const cenaEm = t => { let i = 0; while (i < INI.length - 1 && t >= INI[i + 1]) i++; return i; };
const gira = (g, t, v = 9) => g.userData.rot?.forEach((r, i) => { r.rotation.y = t * v + i; });
function estado(t) {
  const i = cenaEm(t), lt = t - INI[i], d = FIM(i) - INI[i];
  PLACA.pose(t); COOLER.pose(t);
  // placa e cooler
  mesa.visible = i !== 5 && i !== 4;
  let cy = 4.3 + 0.12 * Math.sin(t * 1.2), cx = -1.0, cz = -2.6;
  if (i === 1) { const fecha = ss(t, INI[1], INI[1] + 0.6) * (1 - ss(t, cue(1, 'processador') - 0.4, cue(1, 'processador') + 0.5)); cy = mix(cy, 0.4, fecha); cx = mix(cx, 0, fecha); cz = mix(cz, 0, fecha); const some = ss(t, cue(1, 'processador') - 0.2, cue(1, 'processador') + 0.9); cy += 9 * some; cz -= 6 * some; }
  if (i === 2 || i === 3) { cy = 16; cz = -12; }
  if (i === 6) { const fecha = ss(t, INI[6], INI[6] + 0.9); cy = mix(8, 0.4, fecha); cx = 0; cz = 0; }
  if (i === 7) { cy = 0.4; cx = 0; cz = 0; }
  COOLER.grupo.position.set(cx, cy, cz); COOLER.grupo.visible = i !== 2 && i !== 3;
  mesa.position.y = i === 7 ? 1.6 : 0;
  // caminho dos dados
  obra.visible = i === 2;
  if (i === 2) {
    const a = cue(2, 'triangulos'), b = cue(2, 'pontos'), c = cue(2, 'cor');
    const est = t < a - 0.15 ? 0 : t < b - 0.2 ? 1 : t < c - 0.2 ? 2 : 3;
    nuvem.visible = est <= 1; arame.visible = est === 1; cubos.visible = est === 2; liso.visible = est === 3;
    const vira = [INI[2], a - 0.15, b - 0.2, c - 0.2][est];
    obra.scale.setScalar(1 + 0.12 * baque(t, vira, 1, 3, 7));
    obra.scale.multiplyScalar(outBack(seg(t, INI[2], 0.5), 1.3) || 0.001);
    obra.rotation.set(0.35, t * 0.7, 0.1);
  }
  // usos
  usos.visible = i === 4;
  if (i === 4) {
    const q = [cue(4, 'jogo'), cue(4, 'edicao'), cue(4, 'desenho'), cue(4, 'inteligencia')];
    ICONES.forEach(([g], k) => { const e = outBack(seg(t, Math.max(INI[4] + 0.05, q[k] - 0.2), 0.45), 1.8); g.scale.setScalar(Math.max(e, 0.001)); g.visible = e > 0; g.rotation.y = Math.sin(t * 1.4 + k) * 0.45; g.rotation.x = k === 2 ? 0.4 : 0.05; if (k === 2) g.rotation.y = t * 0.8; });
    haste.rotation.z = 0.45 * (1 - ss(t, q[1], q[1] + 0.18));
    bolas.forEach((m, k) => m.scale.setScalar(1 + 0.3 * Math.max(0, Math.sin(t * 7 - k))));
  }
  // melhores
  podio.visible = i === 5;
  if (i === 5) {
    const q = [cue(5, 'topo'), cue(5, 'melhor', 1), cue(5, 'comecar')];
    CARTAS.forEach((g, k) => { const e = outCubic(seg(t, q[k] - 0.35, 0.6)); g.visible = e > 0; g.position.set(mix(k % 2 ? 16 : -16, 0, e), YS[k] - 0.55, 0); g.rotation.y = 0.16 * Math.sin(t * 0.9 + k * 2); gira(g, t); });
  }
  // poeira
  PO.forEach(([x, y, z, f, v], k) => { aux.position.set(x + Math.sin(t * 0.3 * v + f), (y + t * 0.25 * v) % 16, z); aux.rotation.set(0, 0, 0); aux.scale.setScalar(0.5 + 0.5 * Math.sin(t * 2 * v + f)); aux.updateMatrix(); poeira.setMatrixAt(k, aux.matrix); });
  poeira.instanceMatrix.needsUpdate = true; poeira.visible = i !== 5;
  // câmera: aproxima devagar na cena e chega nela em 0,5 s vinda da anterior
  const cam = k => entreCameras(CAMS[k][0], CAMS[k][1], inOut(seg(t, INI[k], FIM(k) - INI[k])));
  let c = cam(i);
  if (i > 0 && lt < 0.5) c = entreCameras(CAMS[i - 1][1], c, inOut(lt / 0.5));
  aplicarCamera(camera, W, H, camInspecao || c);
  scene.updateMatrixWorld(true);
}

// ---------------------------------------------------------------- 6 · texto
const k = W / 1080;
function escreve(ctx, s, x, y, tam, cor = '#fff', peso = 900, max = 1000) {
  ctx.textAlign = 'center'; let t = tam; ctx.font = `${peso} ${t * k}px Inter`;
  const w = ctx.measureText(s).width; if (w > max * k) { t = tam * max * k / w; ctx.font = `${peso} ${t * k}px Inter`; }
  ctx.fillStyle = cor; ctx.fillText(s, x * k, y * k);
}
function entra(ctx, t, t0, f, sai = 1e9) {
  const a = ss(t, t0 - 0.1, t0 + 0.25) * (1 - ss(t, sai - 0.2, sai)); if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - outCubic(seg(t, t0 - 0.1, 0.45))) * 34 * k);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 22 * k; f(); ctx.restore();
}
function cartao(ctx, x, y, w, h, cor) { ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(4,18,28,0.86)'; ctx.strokeStyle = cor; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.roundRect(x * k, y * k, w * k, h * k, 20 * k); ctx.fill(); ctx.stroke(); ctx.restore(); }
function rotulo(ctx, p3, cx, cy, titulo, sub, cor) {
  const p = naTela(camera, W, H, p3); ctx.strokeStyle = cor; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(cx * k, cy * k); ctx.stroke();
  ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(p.x, p.y, 10 * k, 0, 7); ctx.fill();
  cartao(ctx, cx - 240, cy, 480, 112, cor); escreve(ctx, titulo, cx, cy + 52, 44, '#fff', 900, 440); escreve(ctx, sub, cx, cy + 92, 27, cor, 700, 440);
}
// legenda: grupos de até 4 palavras, a palavra dita acende
const GRUPOS = []; { let g = []; TP.palavras.forEach((w, n) => { g.push(w); const prox = TP.palavras[n + 1]; if (g.length >= 4 || /[.,:?!]$/.test(w.word) || !prox || prox.start - w.end > 0.35) { GRUPOS.push(g); g = []; } }); }
function legenda(ctx, t) {
  const n = GRUPOS.findIndex((g, j) => t >= g[0].start - 0.05 && t < (GRUPOS[j + 1]?.[0].start ?? DUR) - 0.05); if (n < 0) return;
  const g = GRUPOS[n]; ctx.save(); let tam = 54; ctx.font = `900 ${tam * k}px Inter`;
  let larg = ctx.measureText(g.map(w => w.word).join(' ')).width; if (larg > 940 * k) { tam *= 940 * k / larg; ctx.font = `900 ${tam * k}px Inter`; larg = 940 * k; }
  let x = W / 2 - larg / 2; const y = (cenaEm(t) === 5 ? 1650 : 1500) * k;
  cartao(ctx, (x / k) - 26, y / k - 62, larg / k + 52, 90, 'rgba(255,255,255,0.14)'); ctx.textAlign = 'left';
  for (const w of g) { ctx.fillStyle = t >= w.start - 0.03 && t < w.end + 0.08 ? '#ffe14a' : '#fff'; ctx.fillText(w.word, x, y); x += ctx.measureText(w.word + ' ').width; }
  ctx.restore();
}
function veu(ctx, alt = 640) { const v = ctx.createLinearGradient(0, 0, 0, alt * k); v.addColorStop(0, 'rgba(2,7,12,0.95)'); v.addColorStop(0.65, 'rgba(2,7,12,0.78)'); v.addColorStop(1, 'rgba(2,7,12,0)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, alt * k); }
const milhar = n => Math.round(n).toLocaleString('pt-BR');
function sobre(ctx, t) {
  const i = cenaEm(t), M = 540;
  veu(ctx, i === 5 ? 420 : 600);
  if (i === 0) {
    entra(ctx, t, 0.1, () => { escreve(ctx, milhar(497664000 * outCubic(seg(t, 0.2, cue(0, 'segundo') - 0.2))), M, 270, 128, '#ffe14a'); escreve(ctx, 'PONTOS POR SEGUNDO', M, 362, 72, '#fff'); escreve(ctx, 'tela 4K a 60 quadros: 3840 × 2160 × 60', M, 430, 32, '#a9c8d8', 700); });
    entra(ctx, t, cue(0, 'peca'), () => rotulo(ctx, [0.6, 0.35, 0], M, 1270, 'ESTA PEÇA', 'desenha tudo o que você vê', '#35e0ff'));
  }
  if (i === 1) {
    const p = cue(1, 'processador'), r = cue(1, 'rtx');
    entra(ctx, t, INI[1] + 0.1, () => escreve(ctx, 'PLACA DE VÍDEO', M, 260, 100, '#35e0ff'), p);
    entra(ctx, t, p, () => {
      escreve(ctx, 'POUCOS FORTES × MILHARES JUNTOS', M, 200, 50);
      cartao(ctx, 70, 250, 450, 360, '#ffc23d'); escreve(ctx, 'CPU · processador', 295, 305, 34, '#ffc23d');
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { ctx.fillStyle = (a + b + Math.floor(t * 5)) % 5 ? '#c98f1f' : '#ffe08a'; ctx.fillRect((135 + a * 82) * k, (340 + b * 60) * k, 70 * k, 48 * k); }
      cartao(ctx, 560, 250, 450, 360, '#35e0ff'); escreve(ctx, 'GPU · placa de vídeo', 785, 305, 34, '#35e0ff');
      const liga = seg(t, cue(1, 'milhares') - 0.3, 1.4);
      for (let a = 0; a < 40; a++) for (let b = 0; b < 24; b++) { if ((a * 37 + b * 91) % 100 > liga * 100) continue; ctx.fillStyle = (a * 7 + b * 3 + Math.floor(t * 14)) % 11 ? '#1f9fc9' : '#c9f6ff'; ctx.fillRect((585 + a * 10) * k, (335 + b * 10.4) * k, 7 * k, 7 * k); }
    });
    entra(ctx, t, r, () => { cartao(ctx, 190, 1200, 700, 190, '#7dff6a'); escreve(ctx, milhar(21760 * outCubic(seg(t, r, 1.3))), M, 1302, 100, '#7dff6a'); escreve(ctx, 'núcleos CUDA na RTX 5090 · fonte: NVIDIA', M, 1360, 30, '#d8ffd2', 700, 660); });
  }
  if (i === 2) {
    const q = [INI[2], cue(2, 'triangulos') - 0.15, cue(2, 'pontos') - 0.2, cue(2, 'cor') - 0.2];
    const n = q.filter(x => t >= x).length - 1;
    const NOMES = [['1 · DADOS', 'o jogo manda a posição de cada ponto', '#35e0ff'], ['2 · TRIÂNGULOS', 'os pontos se ligam e formam a figura', '#ffc23d'], ['3 · PONTOS NA TELA', 'os triângulos viram pixels', '#ff4fd0'], ['4 · COR, TEXTURA E LUZ', 'cada pixel é pintado, um a um', '#7dff6a']];
    entra(ctx, t, q[n], () => { escreve(ctx, NOMES[n][0], M, 270, 80, NOMES[n][2]); escreve(ctx, NOMES[n][1], M, 340, 36, '#fff', 700); });
    for (let j = 0; j < 4; j++) { cartao(ctx, 130 + j * 210, 1290, 190, 70, j <= n ? NOMES[j][2] : '#31505f'); escreve(ctx, ['DADOS', 'FORMA', 'PIXELS', 'COR'][j], 225 + j * 210, 1337, 32, j <= n ? NOMES[j][2] : '#6d8b99'); }
  }
  if (i === 3) {
    entra(ctx, t, cue(3, 'memoria'), () => { escreve(ctx, 'V-RAM', M, 280, 150, '#ff4fd0'); escreve(ctx, 'a memória só da placa de vídeo', M, 360, 40, '#fff', 700); });
    entra(ctx, t, cue(3, 'guarda'), () => rotulo(ctx, [-0.65, 0.22, 2.3], 330, 1150, 'TEXTURAS', 'imagens que cobrem os objetos', '#ff4fd0'));
    entra(ctx, t, cue(3, 'pertinho'), () => rotulo(ctx, [0.6, 0.35, 0], 750, 1290, 'GPU', 'busca tudo ali do lado', '#35e0ff'));
  }
  if (i === 4) {
    entra(ctx, t, INI[4] + 0.1, () => escreve(ctx, 'SERVE PARA', M, 270, 96));
    const q = [cue(4, 'jogo'), cue(4, 'edicao'), cue(4, 'desenho'), cue(4, 'inteligencia')], nomes = ['JOGO', 'EDIÇÃO DE VÍDEO', 'DESENHO 3D', 'IA'], cores = ['#8a6bff', '#ff4fd0', '#35e0ff', '#7dff6a'];
    ICONES.forEach(([g], j) => entra(ctx, t, q[j], () => { const p = naTela(camera, W, H, [g.position.x, g.position.y - 1.6, 0]); cartao(ctx, p.x / k - 185, p.y / k - 10, 370, 76, cores[j]); escreve(ctx, nomes[j], p.x / k, p.y / k + 43, 38, '#fff', 900, 340); }));
  }
  if (i === 5) {
    entra(ctx, t, INI[5] + 0.1, () => { escreve(ctx, 'AS MELHORES HOJE', M, 215, 84); escreve(ctx, 'dezembro de 2026', M, 272, 34, '#a9c8d8', 700); });
    const q = [cue(5, 'topo'), cue(5, 'melhor', 1), cue(5, 'comecar')];
    [['TOPO', 'RTX 5090', '32 GB', '#35e0ff'], ['CUSTO-BENEFÍCIO', 'RX 9070 XT', '16 GB', '#ff4fd0'], ['PRA COMEÇAR', 'RTX 5060', '8 GB', '#7dff6a']].forEach((c, j) => entra(ctx, t, q[j], () => {
      const p = naTela(camera, W, H, [0, YS[j] - 0.55, 0]), y = p.y / k + 140; cartao(ctx, 120, y, 840, 112, c[3]);
      ctx.textAlign = 'left'; ctx.fillStyle = c[3]; ctx.font = `900 ${30 * k}px Inter`; ctx.fillText(c[0], 150 * k, (y + 42) * k); ctx.fillStyle = '#fff'; ctx.font = `900 ${50 * k}px Inter`; ctx.fillText(c[1], 150 * k, (y + 94) * k);
      ctx.textAlign = 'right'; ctx.fillStyle = c[3]; ctx.font = `900 ${50 * k}px Inter`; ctx.fillText(c[2], 930 * k, (y + 76) * k);
    }));
  }
  if (i === 6) {
    entra(ctx, t, INI[6] + 0.1, () => { escreve(ctx, 'OLHE O QUE', M, 250, 96); escreve(ctx, 'VOCÊ FAZ', M, 355, 110, '#ffe14a'); });
    entra(ctx, t, cue(6, 'nao'), () => escreve(ctx, 'não o nome na caixa', M, 440, 52, '#ff8ad9', 700));
  }
  if (i === 7) {
    entra(ctx, t, INI[7] + 0.1, () => { escreve(ctx, 'Well Machado', M, 270, 110); escreve(ctx, '@well.free', M, 360, 60, '#35e0ff', 700); });
    entra(ctx, t, cue(7, 'segue'), () => { const s = 1 + 0.04 * Math.sin(t * 7); ctx.save(); ctx.translate(M * k, 1250 * k); ctx.scale(s, s); ctx.fillStyle = '#19b85a'; ctx.beginPath(); ctx.roundRect(-270 * k, -70 * k, 540 * k, 140 * k, 70 * k); ctx.fill(); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = `900 ${66 * k}px Inter`; ctx.fillText('+ SEGUIR', 0, 24 * k); ctx.restore(); });
  }
  legenda(ctx, t);
  // passagem de cena: faixa de luz varrendo a tela
  for (let j = 1; j < INI.length; j++) { const d = t - INI[j]; if (Math.abs(d) < 0.22) { const y = (d + 0.22) / 0.44 * (H * 1.6) - H * 0.3, g = ctx.createLinearGradient(0, y - 220 * k, 0, y + 220 * k); g.addColorStop(0, 'rgba(53,224,255,0)'); g.addColorStop(0.5, `rgba(190,245,255,${0.75 * (1 - Math.abs(d) / 0.22)})`); g.addColorStop(1, 'rgba(255,79,208,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, y - 220 * k, W, 440 * k); ctx.restore(); } }
}

// ---------------------------------------------------------------- 7 · render e contrato com o render.mjs
const pipe = criarPipeline(renderer, W, H, {
  fps: FPS, alfa: ALFA,
  sub: RASCUNHO ? 2 : 7,
  obturador: 0.5,
  // foco: { alvo: [0.2, 0.9, 0.2], abertura: 0.12 },   // profundidade de campo: ligue se a referência tiver (e suba sub para 32+)
  ...DS.imagem,
});
function renderAt(t) { pipe.render(t, { estado, scene, camera, porSubquadro: LUZ.porSubquadro, sobre }); return t; }

window.renderAt = renderAt;
window.grab = pipe.grab;
window.DURATION = DUR;
window.FPS = FPS;
window.KEYS = KEYS;
window.SHOTS = PLANOS.map(p => p.t0);
window.FALTAM = pecasQueFaltam();          // peças ainda em substituto: o render final recusa sair com alguma faltando
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';

await renderer.compileAsync(scene, camera).catch(() => {});
// no navegador: ?t=2.5 mostra um instante · ?key=1 mostra um card · sem nada, toca em laço para olhar o movimento
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('key')) renderAt(KEYS[Number(qs.get('key'))].t);
else if (qs.has('toca')) { const t0 = performance.now(); (function laco() { renderAt(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(laco); })(); }
else renderAt(0);
window.ready = true;
