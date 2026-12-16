// Esqueleto de um motion 3D em three.js. A cena de exemplo (três peças que brotam e um plano fechado) existe só
// para provar que o pipeline roda: troque tudo que está marcado com TROCAR e apague o que não usar.
//
// A regra que sustenta o resto: renderAt(t) recalcula a cena INTEIRA para o instante t. Nada de relógio, nada de
// "+=" entre quadros, nada de sorteio sem semente. Assim qualquer quadro sai sozinho, fora de ordem, sempre igual,
// e dá para refazer um trecho, conferir um card ou comparar com a referência instante a instante.
import * as THREE from 'three';
import { cl, mix, ss, seg, outBack, outCubic, inOut, baque, planoEm } from './lib/tempo.js';
import { criarCamera, aplicarCamera, entreCameras, cameraDeTexto, naTela, enquadrar } from './lib/camera.js';
import { rb, cyl, sph, M, granulado, canvasTex } from './lib/formas.js';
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

// ---------------------------------------------------------------- 3 · linha do tempo: tampa abre, giro de 360°, sobe para a vista de cima
const DUR = 6;
const T = { abre: 0.2, abreDur: 1.1, giro: 0.6, giroDur: 4.6 };
const PLANOS = [{ t0: 0, cam: { az: 35, el: 24, dist: 15.5, alvo: [0, 0.9, 0.2], fov: 30 } }];
const KEYS = [
  { id: '01-fechado', t: 0.1, titulo: 'Fechado' },
  { id: '02-frente', t: 1.6, titulo: 'Aberto' },
  { id: '03-costas', t: 3.4, titulo: 'Costas' },
  { id: '04-cima', t: 5.6, titulo: 'De cima' },
];

// ---------------------------------------------------------------- 4 · cena
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const LUZ = montarLuz(scene, renderer);
// fundo creme quadriculado da ref. 103 (papel de planta)
scene.background = canvasTex(1080, 1920, (g, w, h) => {
  g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,110,90,0.10)'; g.lineWidth = 1;
  for (let x = 0; x <= w; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(120,110,90,0.22)'; g.lineWidth = 2; g.strokeRect(28, 28, w - 56, h - 56);
  for (const [x, y] of [[28, 28], [w - 28, 28], [28, h - 28], [w - 28, h - 28]]) { g.beginPath(); g.arc(x, y, 8, 0, 6.283); g.stroke(); }
}, { repetir: false });
const chao = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ color: DS.sombra.cor, opacidade: DS.sombra.opacidade }));
chao.material.opacity = DS.sombra.opacidade;
chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);
const NB = await carregarPeca('notebook', [3.2, 2.1, 3.0]);
NB.grupo.position.set(0, 0, 0.5); scene.add(NB.grupo);
const camera = criarCamera(W, H);
const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;

// ---------------------------------------------------------------- 5 · estado(t)
let AZ = 35, EL = 24;
function estado(t) {
  NB.pose(inOut(seg(t, T.abre, T.abreDur)));
  NB.grupo.position.y = 0.04 * Math.sin(t * 1.4);                  // respira
  const k = inOut(seg(t, T.giro, T.giroDur));
  const c = { ...PLANOS[0].cam, az: 35 + 360 * k, el: mix(24, 62, ss(t, 4.6, 5.6)), dist: mix(15.5, 19.5, ss(t, 4.6, 5.6)) };
  AZ = c.az; EL = c.el;
  aplicarCamera(camera, W, H, camInspecao || c);
  scene.updateMatrixWorld(true);
}

// ---------------------------------------------------------------- 6 · texto: rótulo da vista, estilo editorial
const texto = criarTexto(DS.fonte, S, DS.tinta), ZONA = zonaSegura(W, H);
const vista = (t, az, el) => t < 0.9 ? 'fechado' : el > 45 ? 'de cima' : (az = ((az % 360) + 360) % 360, az < 70 || az >= 320 ? 'três quartos' : az < 130 ? 'lateral' : az < 230 ? 'costas' : 'outra lateral');
function sobre(ctx, t) {
  const v = [0, vista(t, AZ, EL)], a = 1;
  texto(ctx, 'notebook', W / 2, ZONA.y0 + 150 * S, { tam: 30, peso: 500, cor: '#8a8478', alinha: 'center' });
  texto(ctx, v[1], W / 2, ZONA.y0 + 210 * S, { tam: 54, cor: '#141414', alinha: 'center', alfa: a, max: ZONA.largura });
}

// ---------------------------------------------------------------- 7 · render e contrato com o render.mjs
const pipe = criarPipeline(renderer, W, H, {
  fps: FPS, alfa: ALFA,
  sub: RASCUNHO ? 4 : 12,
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

// fontes antes do primeiro quadro: sem isso o primeiro card sai com a fonte reserva
const F = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([{ familia: 'Inter', peso: 500, url: F + '500-normal.woff2' }, { familia: 'Inter', peso: 800, url: F + '800-normal.woff2' }]);
await renderer.compileAsync(scene, camera).catch(() => {});
// no navegador: ?t=2.5 mostra um instante · ?key=1 mostra um card · sem nada, toca em laço para olhar o movimento
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('key')) renderAt(KEYS[Number(qs.get('key'))].t);
else if (qs.has('toca')) { const t0 = performance.now(); (function laco() { renderAt(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(laco); })(); }
else renderAt(0);
window.ready = true;
