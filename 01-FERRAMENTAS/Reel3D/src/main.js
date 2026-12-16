// Motor de Reel 3D (atlas 28): a parte que todo vídeo repete. Cada vídeo só escreve src/cena.js.
import { fundirFixos } from './lib/fundir.js';
import { criarCodificador } from './lib/saida.js';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cl, mix, ss, seg, outBack, outCubic, inOut, baque, mulberry32 } from './lib/tempo.js';
import { criarCamera, aplicarCamera, entreCameras, cameraDeTexto, naTela } from './lib/camera.js';
import { canvasTex } from './lib/formas.js';
import { criarPipeline } from './lib/pos.js';
import { carregarFontes } from './lib/texto.js';
import { DS } from './ds.js';
import { montarLuz } from './luz.js';

const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 24);
const RASCUNHO = qs.get('q') === 'rascunho', k = W / 1080;

// linha do tempo: vem da narração
const TP = await (await fetch('/src/tempos.json')).json();
const INI = TP.ini, DUR = TP.total, FIM = i => INI[i + 1] ?? DUR, ULT = INI.length - 1;
const limpa = x => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9@]/g, '');
const cue = (i, p, n = 0) => { const a = TP.palavras.filter(w => w.start >= INI[i] - 0.05 && w.start < FIM(i) - 0.05 && limpa(w.word).startsWith(limpa(p))); return a[n] ? a[n].start : INI[i] + 0.3; };
const cenaEm = t => { let i = 0; while (i < ULT && t >= INI[i + 1]) i++; return i; };

const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const F = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([...[500, 700, 900].map(p => ({ familia: 'Inter', peso: p, url: F + p + '-normal.woff2' })), { familia: 'InterItalic', peso: 800, url: F + '800-italic.woff2' }]);

const scene = new THREE.Scene();
const LUZ = montarLuz(scene, renderer, { meia: 14 });
scene.background = canvasTex(576, 1024, (g, w, h) => {
  const d = g.createRadialGradient(w / 2, h * 0.55, 0, w / 2, h * 0.55, h * 0.6);
  d.addColorStop(0, DS.fundo[0]); d.addColorStop(1, DS.fundo[1]); g.fillStyle = d; g.fillRect(0, 0, w, h);
}, { repetir: false });
const camera = criarCamera(W, H);

// poeira de luz no ar
const rr = mulberry32(5), aux = new THREE.Object3D();
const poeira = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#57d8ff').multiplyScalar(1.8) }), 200);
const PO = Array.from({ length: 200 }, () => [(rr() - 0.5) * 34, rr() * 16, (rr() - 0.5) * 30, rr() * 6.28, 0.4 + rr()]);
scene.add(poeira);

// ---- texto 2D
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
const GRUPOS = []; { let g = []; TP.palavras.forEach((w, n) => { g.push(w); const prox = TP.palavras[n + 1]; if (g.length >= 4 || /[.,:?!]$/.test(w.word) || !prox || prox.start - w.end > 0.35) { GRUPOS.push(g); g = []; } }); }
function legenda(ctx, t, yb) {
  const n = GRUPOS.findIndex((g, j) => t >= g[0].start - 0.05 && t < (GRUPOS[j + 1]?.[0].start ?? DUR) - 0.05); if (n < 0) return;
  const g = GRUPOS[n]; ctx.save(); let tam = 54; ctx.font = `900 ${tam * k}px Inter`;
  let larg = ctx.measureText(g.map(w => w.word).join(' ')).width; if (larg > 940 * k) { tam *= 940 * k / larg; ctx.font = `900 ${tam * k}px Inter`; larg = 940 * k; }
  let x = W / 2 - larg / 2; const y = yb * k;
  cartao(ctx, x / k - 26, yb - 62, larg / k + 52, 90, 'rgba(255,255,255,0.14)'); ctx.textAlign = 'left';
  for (const w of g) { ctx.fillStyle = t >= w.start - 0.03 && t < w.end + 0.08 ? '#ffe14a' : '#fff'; ctx.fillText(w.word, x, y); x += ctx.measureText(w.word + ' ').width; }
  ctx.restore();
}

const C = (az, el, dist, x, y, z, fov = 30) => ({ az, el, dist, alvo: [x, y, z], fov });
const API = { THREE, RoundedBoxGeometry, mergeGeometries, scene, camera, W, H, k, INI, DUR, FIM, ULT, TP, cue, C, cl, mix, ss, seg, outBack, outCubic, inOut, baque, mulberry32, canvasTex, naTela, escreve, entra, cartao, rotulo };
const CENA = await (await import('./cena.js')).default(API);
poeira.visible = CENA.poeira !== false;

const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;
function estado(t) {
  const i = cenaEm(t), lt = t - INI[i];
  CENA.estado(t, i);
  PO.forEach(([x, y, z, f, v], n) => { aux.position.set(x + Math.sin(t * 0.3 * v + f), (y + t * 0.25 * v) % 16, z); aux.scale.setScalar(0.5 + 0.5 * Math.sin(t * 2 * v + f)); aux.updateMatrix(); poeira.setMatrixAt(n, aux.matrix); });
  poeira.instanceMatrix.needsUpdate = true;
  // câmera: aproxima devagar na cena e chega nela em 0,5 s vinda da anterior
  const cam = j => entreCameras(CENA.cams[j][0], CENA.cams[j][1], inOut(seg(t, INI[j], FIM(j) - INI[j])));
  let c = cam(i);
  if (CENA.cam) c = CENA.cam(t, i);   // câmera livre por tempo (opcional)
  else if (i > 0 && lt < 0.5) c = entreCameras(CENA.cams[i - 1][1], c, inOut(lt / 0.5));
  aplicarCamera(camera, W, H, camInspecao || c);
  scene.updateMatrixWorld(true);
}
function sobre(ctx, t) {
  const i = cenaEm(t), alt = CENA.veu?.(i) ?? 600;
  const v = ctx.createLinearGradient(0, 0, 0, alt * k); v.addColorStop(0, 'rgba(2,7,12,0.95)'); v.addColorStop(0.65, 'rgba(2,7,12,0.78)'); v.addColorStop(1, 'rgba(2,7,12,0)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, alt * k);
  CENA.sobre(ctx, t, i);
  if (i === ULT && CENA.ctaFinal !== false) {   // chamada final, igual em todo vídeo (a cena pode desligar e desenhar a sua)
    entra(ctx, t, INI[i] + 0.1, () => { escreve(ctx, 'Well Machado', 540, 270, 110); escreve(ctx, '@well.free', 540, 360, 60, '#35e0ff', 700); });
    entra(ctx, t, cue(i, 'segue'), () => { const s = 1 + 0.04 * Math.sin(t * 7); ctx.save(); ctx.translate(540 * k, 1250 * k); ctx.scale(s, s); ctx.fillStyle = '#19b85a'; ctx.beginPath(); ctx.roundRect(-270 * k, -70 * k, 540 * k, 140 * k, 70 * k); ctx.fill(); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = `900 ${66 * k}px Inter`; ctx.fillText('+ SEGUIR', 0, 24 * k); ctx.restore(); });
  }
  if (CENA.semPadrao) return;   // a cena desenha a própria legenda e as próprias transições
  legenda(ctx, t, CENA.legendaY?.(i) ?? 1500);
  for (let j = 1; j < INI.length; j++) { const d = t - INI[j]; if (Math.abs(d) < 0.22) { const y = (d + 0.22) / 0.44 * (H * 1.6) - H * 0.3, g = ctx.createLinearGradient(0, y - 220 * k, 0, y + 220 * k); g.addColorStop(0, 'rgba(53,224,255,0)'); g.addColorStop(0.5, `rgba(190,245,255,${0.75 * (1 - Math.abs(d) / 0.22)})`); g.addColorStop(1, 'rgba(255,79,208,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, y - 220 * k, W, 440 * k); ctx.restore(); } }
}

// 4 subquadros bastam (movimento lento); as trocas de cena são em 2D
const pipe = criarPipeline(renderer, W, H, { fps: FPS, sub: CENA.sub?.(RASCUNHO) ?? (RASCUNHO ? 2 : 4), obturador: 0.5, ...DS.imagem, ...(CENA.imagem || {}) });
function renderAt(t) { pipe.render(t, { estado, scene, camera, porSubquadro: LUZ.porSubquadro, sobre, so2D: !!CENA.so2D?.(t, cenaEm(t)) }); return t; }   // CENA.so2D(t, i): true quando o 2D da cena cobre a tela toda
window.renderAt = renderAt; window.grab = pipe.grab; window.codificar = criarCodificador(W, H, renderAt, pipe.nv12); window.DURATION = DUR; window.FPS = FPS;
window.KEYS = INI.map((t, i) => ({ id: 'c' + i, t: (t + FIM(i)) / 2, titulo: 'Cena ' + i })); window.SHOTS = INI; window.FALTAM = [];
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';
// funde as peças fixas antes do render final (no rascunho de poucos quadros não compensa; a cena desliga com fundir: false)
if (!RASCUNHO && CENA.fundir !== false && qs.get('fundir') !== '0') {
  const ti = performance.now(), ts = []; for (let i = 0; i < DUR * FPS; i++) if (!CENA.so2D?.(i / FPS, cenaEm(i / FPS))) ts.push(i / FPS);
  if (ts.length) { const r = fundirFixos(scene, ts, estado); console.log(`[cena] peças fixas fundidas: ${r.eram} viraram ${r.viraram} (${r.moveis} de ${r.total} objetos se mexem) em ${((performance.now() - ti) / 1000).toFixed(1)}s`); }
}
await renderer.compileAsync(scene, camera).catch(() => {});
if (qs.has('t')) renderAt(Number(qs.get('t'))); else renderAt(0);
window.ready = true;
