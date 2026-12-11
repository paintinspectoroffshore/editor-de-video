// Recriação em three.js dos 3 quadros-chave da referência (DgSLa9rh9Y3), sem avatar, para comparar lado a lado.
//   ?ref=A  fábrica aérea ao entardecer (ref 22,5 s)
//   ?ref=B  camadas explodidas sobre a fábrica (ref 1,5 s)
//   ?ref=C  gráfico torre de tijolos contra o céu (ref 36,5 s)
// Truques: céu pintado em canvas como fundo de tela (2,5D, horizonte onde quisermos), chão curvado para baixo longe
// do centro (o horizonte desce sem achatar a vista aérea), texturas pintadas à mão em canvas (campos, mata, telhado,
// terra), árvores instanciadas, luzes com halo e texto 2D nítido por cima. renderAt(t) é determinístico.
import * as THREE from 'three';
import { cl, ss, mix, outCubic, seg, mulberry32 } from './lib/tempo.js';
import { criarCamera, aplicarCamera, naTela } from './lib/camera.js';
import { canvasTex } from './lib/formas.js';
import { criarPipeline, sol, luzDeArea } from './lib/pos.js';
import { carregarFontes, criarTexto } from './lib/texto.js';

const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 30);
const CENA = qs.get('ref') || 'A', RASCUNHO = qs.get('q') === 'rascunho';
const S = W / 1080;
const FT = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([500, 600, 700, 800].map(p => ({ familia: 'Inter', peso: p, url: FT + p + '-normal.woff2' })));
const texto = criarTexto('Inter', S, '#ffffff');

const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = criarCamera(W, H, { longe: 4000, perto: 1 });

// ---------------------------------------------------------------- céu pintado (fundo de tela)
const HZ = { A: 0.5, B: 0.115, C: 0.6 }[CENA];          // altura do horizonte na tela (fração)
function pintarCeu(g, w, h) {
  const r = mulberry32(7), hz = h * HZ;
  const gr = g.createLinearGradient(0, 0, 0, hz);
  if (CENA === 'C') { gr.addColorStop(0, '#0b0d1e'); gr.addColorStop(0.6, '#14163a'); gr.addColorStop(0.92, '#2a2350'); gr.addColorStop(1, '#5a3550'); }
  else { gr.addColorStop(0, '#1c2150'); gr.addColorStop(0.45, '#262a62'); gr.addColorStop(0.75, '#3a3274'); gr.addColorStop(0.9, '#6a4386'); gr.addColorStop(0.97, '#c0607a'); gr.addColorStop(1, '#f39060'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, hz + 4);
  // estrelas
  for (let i = 0; i < 160; i++) { const y = r() * hz * 0.7; g.globalAlpha = 0.25 + r() * 0.6; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(r() * w, y, r() < 0.06 ? 2.2 * S : 0.9 * S, 0, 6.3); g.fill(); }
  g.globalAlpha = 1;
  if (CENA === 'C') return;
  // nuvens: pinceladas longas em diagonal, barriga rosa perto do horizonte
  const pincel = (x, y, comp, esp, ang, cor, a) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = a; g.fillStyle = cor;
    g.beginPath(); g.ellipse(0, 0, comp, esp, 0, 0, 6.3); g.fill(); g.restore();
  };
  const faixa = hz * (CENA === 'B' ? 1 : 0.55);
  for (let i = 0; i < 420; i++) {
    const k = Math.pow(r(), 0.55), y = hz - k * faixa, x = r() * w * 1.4 - w * 0.2;
    const perto = 1 - k;                                         // 1 = no horizonte
    const cor = perto > 0.82 ? (r() < 0.5 ? '#f0907a' : '#d86a86') : perto > 0.55 ? (r() < 0.5 ? '#8a4f9a' : '#b2608f') : (r() < 0.5 ? '#3d3a82' : '#55488f');
    pincel(x, y, (50 + r() * 180) * S, (5 + r() * 16) * S * (0.6 + perto), -0.22 - r() * 0.3, cor, 0.06 + r() * 0.14);
  }
  // massa escura de nuvem com borda clara (como a ref.)
  for (let i = 0; i < 260; i++) { const x = r() * w, y = hz - faixa * (0.15 + r() * 0.55); pincel(x, y, (80 + r() * 160) * S, (14 + r() * 30) * S, -0.3 - r() * 0.2, '#262258', 0.1 + r() * 0.12); }
  // brilho do horizonte e serra distante
  const gh = g.createLinearGradient(0, hz - 60 * S, 0, hz + 2);
  gh.addColorStop(0, 'rgba(255,140,90,0)'); gh.addColorStop(1, 'rgba(255,150,90,0.85)'); g.fillStyle = gh; g.fillRect(0, hz - 60 * S, w, 62 * S);
  g.fillStyle = '#3a2a3e'; g.beginPath(); g.moveTo(0, hz + 2);
  for (let x = 0; x <= w; x += 8) g.lineTo(x, hz - (2 + 5 * Math.sin(x * 0.006) + 3 * Math.sin(x * 0.021 + 1)) * S);
  g.lineTo(w, hz + 2); g.fill();
}
// o céu entra DEPOIS do tom, por cima do chão, cortado no horizonte (montagem 2,5D da ref.): cor pintada exata
const ceuCv = document.createElement('canvas'); ceuCv.width = W; ceuCv.height = H; pintarCeu(ceuCv.getContext('2d'), W, H);
{ const g = ceuCv.getContext('2d'), hz = H * HZ; g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(0, hz + 2 * S, W, H); g.globalCompositeOperation = 'source-over'; }
scene.background = new THREE.Color(CENA === 'C' ? '#1a1830' : '#3a2a40');
const HORIZ = new THREE.Color(CENA === 'C' ? '#2a2342' : '#4a3150');
scene.fog = CENA === 'B' ? new THREE.Fog('#6e4a48', 110, 470) : new THREE.Fog(HORIZ, 420, 1150);
scene.add(camera);
if (CENA === 'C') {   // céu como quadro na tela, atrás do gráfico e na frente do chão (2,5D dentro do 3D)
  const tx = new THREE.CanvasTexture(ceuCv); tx.colorSpace = THREE.SRGBColorSpace;
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { tx: { value: tx } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D tx; varying vec2 vUv; void main(){ vec4 c = texture2D(tx, vUv); if (c.a < 0.5) discard; gl_FragColor = vec4(c.rgb * 1.7, 1.0); }' }));
  q.frustumCulled = false; q.renderOrder = 1; scene.add(q);
}

// ---------------------------------------------------------------- luz
scene.add(new THREE.HemisphereLight('#8a90e0', '#5a3a20', 1.7));
const SOLP = [-260, 120, -220];
const luzSol = sol('#ffc08a', 2.6, SOLP, { meia: 120, mapa: 4096, longe: 700, raio: 3 });
scene.add(luzSol, luzSol.target);
const porSubquadro = luzDeArea(luzSol, SOLP, 6, [0, 0, 0]);
const pre = new THREE.DirectionalLight('#8090ff', 0.35); pre.position.set(150, 120, 200); scene.add(pre);

// ---------------------------------------------------------------- chão curvo pintado
const TER = 1600, R0 = 400, K = 0;
const altura = (x, z) => { const d = Math.max(0, Math.hypot(x, z) - R0); return -K * d * d; };
const rT = mulberry32(11);
const MATAS = Array.from({ length: 520 }, () => { const a = rT() * 6.283, d = 60 + Math.pow(rT(), 0.9) * 640; return { x: Math.cos(a) * d, z: Math.sin(a) * d, rx: 8 + rT() * 26, rz: 5 + rT() * 14, ang: -0.33 + (rT() - 0.5) * 0.6 }; })
  .filter(m => Math.abs(m.x) > 70 || Math.abs(m.z) > 40);
const naMata = (x, z) => MATAS.some(m => { const c = Math.cos(m.ang), s = Math.sin(m.ang), u = ((x - m.x) * c + (z - m.z) * s) / m.rx, v = (-(x - m.x) * s + (z - m.z) * c) / m.rz; return u * u + v * v < 1; });
const texChao = canvasTex(4096, 4096, (g, w, h) => {
  const r = mulberry32(3), px = w / TER, X = x => (x + TER / 2) * px, Z = z => (z + TER / 2) * px;
  g.fillStyle = '#3a4418'; g.fillRect(0, 0, w, h);
  // colcha de campos (retângulos girados ~-20°)
  g.save(); g.translate(w / 2, h / 2); g.rotate(-0.33);
  const CORES = ['#4a5622', '#5e6430', '#3c4a1c', '#6e6834', '#52602a', '#36441a', '#66663a', '#7a6c3e'];
  for (let y = -h; y < h; y += 22 + r() * 40) {
    let x = -w; const alt = 22 + r() * 40;
    while (x < w) { const cw = 40 + r() * 140; g.fillStyle = CORES[(r() * CORES.length) | 0]; g.fillRect(x, y, cw - 2, alt - 2);
      for (let k = 0; k < 6; k++) { g.globalAlpha = 0.07; g.fillStyle = r() < 0.5 ? '#2c3010' : '#9a8a50'; g.fillRect(x, y + r() * alt, cw, 1 + r() * 3); } g.globalAlpha = 1; x += cw; }
  }
  g.globalAlpha = 0.55; g.strokeStyle = '#2a2a14'; g.lineWidth = 2;
  for (let i = 0; i < 40; i++) { g.beginPath(); const y = -h + r() * 2 * h; g.moveTo(-w, y); g.lineTo(w, y + (r() - 0.5) * 200); g.stroke(); }
  g.restore(); g.globalAlpha = 1;
  // mata pintada: copas em pontinhos escuros com luz de cima
  for (const m of MATAS) {
    const n = (m.rx * m.rz * 2.2) | 0;
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()), u = Math.cos(a) * d * m.rx, v = Math.sin(a) * d * m.rz, c = Math.cos(m.ang), s = Math.sin(m.ang);
      const x = X(m.x + u * c - v * s), y = Z(m.z + u * s + v * c), rr = (1.1 + r() * 1.1) * px;
      g.fillStyle = '#16200e'; g.beginPath(); g.arc(x + rr * 0.4, y + rr * 0.4, rr, 0, 6.3); g.fill();
      g.fillStyle = r() < 0.5 ? '#26361a' : '#2e4020'; g.beginPath(); g.arc(x, y, rr * 0.85, 0, 6.3); g.fill();
    }
  }
  // árvores soltas
  for (let i = 0; i < 9000; i++) { const x = r() * w, y = r() * h; g.fillStyle = '#1f2c12'; g.beginPath(); g.arc(x, y, 1.4 + r() * 1.6, 0, 6.3); g.fill(); }
});
const geoChao = new THREE.PlaneGeometry(TER, TER, 220, 220); geoChao.rotateX(-Math.PI / 2);
{ const p = geoChao.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, altura(p.getX(i), p.getZ(i))); geoChao.computeVertexNormals(); }
const chao = new THREE.Mesh(geoChao, new THREE.MeshStandardMaterial({ map: texChao, roughness: 0.95, color: '#ffffff' }));
chao.receiveShadow = true; chao.renderOrder = -1; scene.add(chao);

// árvores 3D nas matas perto do centro
{
  const geo = new THREE.IcosahedronGeometry(1, 1); const mat = new THREE.MeshStandardMaterial({ color: '#2b3d1a', roughness: 0.9, flatShading: true });
  const pts = []; const r = mulberry32(21);
  for (const m of MATAS) { if (Math.hypot(m.x, m.z) > 420) continue; const n = (m.rx * m.rz * 0.7) | 0;
    for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()), u = Math.cos(a) * d * m.rx, v = Math.sin(a) * d * m.rz, c = Math.cos(m.ang), s = Math.sin(m.ang); pts.push([m.x + u * c - v * s, m.z + u * s + v * c, 1.1 + r() * 0.9]); } }
  const im = new THREE.InstancedMesh(geo, mat, pts.length); const o = new THREE.Object3D(); const cor = new THREE.Color();
  pts.forEach(([x, z, e], i) => { o.position.set(x, altura(x, z) + e * 0.9, z); o.scale.set(e, e * 0.85, e); o.rotation.y = i; o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, cor.set(['#2b3d1a', '#33461f', '#25351a', '#3a4a22'][i % 4])); });
  im.castShadow = true; im.receiveShadow = true; scene.add(im);
}

// ---------------------------------------------------------------- fábrica (herói)
const L = 64, P = 20, A = 3.2;
const fab = new THREE.Group(); scene.add(fab); fab.renderOrder = 2; fab.rotation.y = 0;
const M = (cor, r = 0.8, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m, ...o });
const caixa = (w, h, d, mat, x, y, z, pai = fab) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; pai.add(b); return b; };
// pátio de terra vermelha com crateras e borda de concreto
const PL = 96, PP = 44;
const texPatio = canvasTex(2048, 1024, (g, w, h) => {
  const r = mulberry32(5); g.fillStyle = '#8a5236'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { g.globalAlpha = 0.08 + r() * 0.15; g.fillStyle = r() < 0.5 ? '#a8683e' : '#6a3a22'; g.beginPath(); g.ellipse(r() * w, r() * h, 8 + r() * 40, 4 + r() * 16, r() * 3, 0, 6.3); g.fill(); }
  for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rr = 4 + r() * 10; g.globalAlpha = 0.5; g.fillStyle = '#4a1e0e'; g.beginPath(); g.arc(x, y, rr, 0, 6.3); g.fill(); g.fillStyle = '#b06a40'; g.beginPath(); g.arc(x - 1.5, y - 1.5, rr * 0.6, 0, 6.3); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = '#c9b8a0'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  g.strokeStyle = 'rgba(40,20,10,0.6)'; g.lineWidth = 3; g.strokeRect(40, 40, w - 80, h - 80);
}, { repetir: false });
const patio = new THREE.Mesh(new THREE.PlaneGeometry(PL, PP), M('#ffffff', 0.95, 0, { map: texPatio })); patio.rotation.x = -Math.PI / 2; patio.position.y = 0.06; patio.receiveShadow = true; fab.add(patio);
// corpo e fachada iluminada
const texFach = canvasTex(1024, 64, (g, w, h) => { const r = mulberry32(9); g.fillStyle = '#3a3e4a'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { g.fillStyle = r() < 0.55 ? '#ffd79a' : '#5a5e6c'; g.fillRect(x, 22, 4, 10); } g.fillStyle = '#9aa0ae'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 8, w, 8); }, { repetir: false });
const mFach = M('#ffffff', 0.7, 0.1, { map: texFach, emissive: '#ffffff', emissiveMap: texFach, emissiveIntensity: 0.25 });
const corpo = new THREE.Mesh(new THREE.BoxGeometry(L, A, P), [mFach, mFach, M('#9a9ca4', 0.7), M('#222', 1), mFach, mFach]);
corpo.position.y = A / 2; corpo.castShadow = corpo.receiveShadow = true; fab.add(corpo);
// telhado: 12×4 módulos claros com miolo escuro e linhas finas (telhado dente de serra)
const texTelha = canvasTex(2048, 640, (g, w, h) => {
  const r = mulberry32(13), nx = 12, nz = 4, mw = w / nx, mh = h / nz;
  g.fillStyle = '#c3c6cf'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
    const x = i * mw + 8, y = k * mh + 8, cw = mw - 16, ch = mh - 16;
    g.fillStyle = '#7a7e8a'; g.fillRect(x, y, cw, ch);
    for (let l = 0; l < cw; l += 7) { g.fillStyle = l % 14 ? '#a2a6b0' : '#4a4e5a'; g.fillRect(x + l, y, 3, ch); }
    for (let j = 0; j < 10; j++) { g.fillStyle = r() < 0.5 ? '#d9dbe2' : '#8a8f9c'; g.fillRect(x + r() * cw, y + r() * ch, 6 + r() * 12, 5 + r() * 8); }
    if (r() < 0.18) { g.fillStyle = 'rgba(255,190,110,0.55)'; g.fillRect(x + r() * cw * 0.6, y + r() * ch * 0.6, cw * 0.3, ch * 0.3); }
  }
  g.fillStyle = '#5d7a2e'; g.fillRect(w * 0.83, h * 0.52, w * 0.15, h * 0.42);   // trecho verde
  for (let j = 0; j < 220; j++) { g.fillStyle = r() < 0.5 ? '#3a5420' : '#7a9a3a'; g.beginPath(); g.arc(w * 0.83 + r() * w * 0.15, h * 0.52 + r() * h * 0.42, 3 + r() * 4, 0, 6.3); g.fill(); }
}, { repetir: false });
const teto = new THREE.Mesh(new THREE.PlaneGeometry(L, P), M('#ffffff', 0.55, 0.35, { map: texTelha, emissive: '#ffffff', emissiveMap: texTelha, emissiveIntensity: 0.06 }));
teto.rotation.x = -Math.PI / 2; teto.position.y = A + 0.02; teto.receiveShadow = true; fab.add(teto);
{ const r = mulberry32(17), mE = M('#d0d2d8', 0.5, 0.4); for (let i = 0; i < 26; i++) caixa(0.5 + r() * 0.9, 0.3 + r() * 0.4, 0.5 + r() * 0.8, mE, -L / 2 + 2 + r() * (L - 4), A + 0.3, -P / 2 + 2 + r() * (P - 4)); }
// painéis solares azuis na ponta e mastros coloridos
{ const mS = M('#1a2a6a', 0.3, 0.5, { emissive: '#14205a', emissiveIntensity: 0.3 });
  for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) { const p = caixa(3.2, 0.15, 1.6, mS, L / 2 - 14 + i * 3.6, 0.5, P / 2 + 2.6 + k * 2.1); p.rotation.x = -0.35; }
  [['#e8b81a', 14], ['#d8321e', 19], ['#e8b81a', 24], ['#2aa0d8', 28]].forEach(([c, x]) => { caixa(0.25, 5, 0.25, M(c, 0.5), x, 2.5, P / 2 + 1.2); caixa(2, 0.2, 0.2, M(c, 0.5), x + 1, 5, P / 2 + 1.2); });
  const mT = M('#8a8c94', 0.6, 0.5); for (let i = 0; i < 4; i++) caixa(4, 1.4, 1.6, mT, -L / 2 - 3, 0.7, -6 + i * 3.6);
  caixa(1.2, 6, 1.2, mT, -L / 2 + 3, A + 3, -P / 2 + 3); }
// letreiro em pé na borda comprida
const texLet = canvasTex(1024, 160, (g, w, h) => { g.fillStyle = '#ffffff'; g.font = '800 128px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '18px'; g.fillText('MEMÓRIA', w / 2, h / 2 + 6); }, { repetir: false });
const letreiro = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.75), new THREE.MeshBasicMaterial({ map: texLet, transparent: true, color: new THREE.Color(1.6, 1.6, 1.7), side: THREE.DoubleSide, fog: false }));
letreiro.position.set(-10, A + 1.9, P / 2 - 0.4); fab.add(letreiro);
// lâmpadas do perímetro (halo aditivo)
const halo = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,210,1)'); gr.addColorStop(0.18, 'rgba(255,210,150,0.75)'); gr.addColorStop(0.5, 'rgba(255,170,90,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); }, { repetir: false });
const lampadas = [];
for (let i = 0; i <= 28; i++) { const x = -PL / 2 + 2 + i * (PL - 4) / 28; lampadas.push([x, 1.2, -PP / 2 + 2], [x, 1.2, PP / 2 - 2]); }
for (let i = 1; i < 12; i++) { const z = -PP / 2 + 2 + i * (PP - 4) / 12; lampadas.push([-PL / 2 + 2, 1.2, z], [PL / 2 - 2, 1.2, z]); }
{ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lampadas.flat(), 3));
  fab.add(new THREE.Points(g, new THREE.PointsMaterial({ map: halo, size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(2.2, 1.8, 1.3), fog: false }))); }

// ---------------------------------------------------------------- B: camadas explodidas
const camadas = new THREE.Group();
if (CENA === 'B') {
  scene.add(camadas);
  const CORES = [['#1c1e2a', '#5a5e70', 0], ['#3e66d8', '#c8dcff', 1], ['#1aa6a0', '#bff8ee', 1], ['#d8a414', '#fff0b0', 1], ['#c8358f', '#ffc4ea', 1], ['#24b052', '#c8ffd4', 1]];
  CORES.forEach(([c1, c2, brilha], i) => {
    const tex = canvasTex(512, 384, (g, w, h) => {
      const r = mulberry32(40 + i); g.fillStyle = c1; g.fillRect(0, 0, w, h);
      if (brilha) { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.5); gr.addColorStop(0, c2); gr.addColorStop(0.35, c1); gr.addColorStop(1, '#0d0f1c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
      for (let a = 0; a < 14; a++) for (let b = 0; b < 8; b++) { g.globalAlpha = brilha ? 0.35 : 0.9; g.fillStyle = brilha ? '#0a0c18' : (r() < 0.5 ? '#9aa0b0' : '#2c3040'); g.fillRect(24 + a * 33, 30 + b * 42, brilha ? 10 : 26, brilha ? 10 : 30); }
      g.globalAlpha = 1; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    }, { repetir: false });
    const mT = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: brilha ? 1.5 : 0.15, roughness: 0.5 });
    const mL = M(c1, 0.6, 0.2, { emissive: c1, emissiveIntensity: brilha ? 0.5 : 0 });
    const placa = new THREE.Mesh(new THREE.BoxGeometry(22, 0.9, 16.5), [mL, mL, mT, mL, mL, mL]);
    placa.userData.i = i; placa.castShadow = true; camadas.add(placa);
    const mObj = M('#20232e', 0.4, 0.6), mOuro = M('#d8b04a', 0.3, 0.9), mTela = M('#0a1030', 0.3, 0, { emissive: '#4a8aff', emissiveIntensity: 1.2 });
    const o = new THREE.Group(); placa.add(o); o.position.y = 0.45;
    if (i === 0) { for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { const c = new THREE.Mesh(new THREE.BoxGeometry(3, 0.6, 3.4), a % 2 ? mObj : M('#8a8e9a', 0.5, 0.5)); c.position.set(-8 + a * 4, 0.3, -4.5 + b * 4.5); o.add(c); } }
    else if (i === 1) { const d = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.3, 48), M('#30343e', 0.3, 0.8)); d.position.y = 0.2; o.add(d); const t = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4, 0.3), mTela); t.position.set(0, 2.6, -1); o.add(t); }
    else if (i === 2) { const d = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.35, 48), mOuro); d.position.y = 0.2; o.add(d); const e = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.5, 16), mObj); e.position.y = 1.4; o.add(e); }
    else if (i === 3) { const c = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 5), mObj); c.position.y = 0.4; o.add(c); const n = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 3.2), mOuro); n.position.y = 0.95; o.add(n); }
    else if (i === 4) { const d = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.3, 48), M('#1a1c24', 0.3, 0.7)); d.position.y = 0.2; o.add(d); const c = new THREE.Mesh(new THREE.BoxGeometry(5, 1.2, 4.2), mObj); c.position.y = 0.9; o.add(c); const tl = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 2.6), mTela); tl.position.y = 1.6; o.add(tl); }
    else { const c = new THREE.Mesh(new THREE.BoxGeometry(6, 0.6, 6), mObj); c.position.y = 0.3; o.add(c); const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 3, 12), mOuro); p2.position.y = 2; o.add(p2); }
  });
  const caixaLinhas = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(22.6, 1, 17)), new THREE.LineBasicMaterial({ color: '#e8ecff', transparent: true, opacity: 0.7, fog: false }));
  camadas.add(caixaLinhas); camadas.userData.moldura = caixaLinhas;
}
const ALT_B = 15;   // distância entre placas

// ---------------------------------------------------------------- C: torre de tijolos
const grafico = new THREE.Group();
if (CENA === 'C') {
  const tij = canvasTex(256, 512, (g, w, h) => {
    const r = mulberry32(77); g.fillStyle = '#5a2008'; g.fillRect(0, 0, w, h);
    for (let y = 0, row = 0; y < h; y += 16, row++) for (let x = (row % 2) * -16; x < w; x += 32) {
      const c = ['#c8703a', '#b8602e', '#d88446', '#a85428', '#e09452'][(r() * 5) | 0]; g.fillStyle = c; g.fillRect(x + 1.5, y + 1.5, 29, 13);
      g.fillStyle = 'rgba(255,220,160,0.25)'; g.fillRect(x + 1.5, y + 1.5, 29, 3); if (r() < 0.15) { g.fillStyle = 'rgba(60,20,5,0.5)'; g.fillRect(x + 4, y + 4, 10, 6); }
    }
  });
  const ALT = 72;
  tij.repeat.set(1, ALT / 12);
  const mTij = new THREE.MeshStandardMaterial({ map: tij, roughness: 0.85, emissive: '#ff9a50', emissiveMap: tij, emissiveIntensity: 0.12 });
  const topoT = canvasTex(128, 128, (g, w) => { g.fillStyle = '#e88a3a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? '#f4a050' : '#c86a24'; g.fillRect((i * 37) % w, (i * 53) % w, 14, 10); } });
  const torre = new THREE.Mesh(new THREE.BoxGeometry(10, ALT, 10), [mTij, mTij, M('#ffffff', 0.8, 0, { map: topoT, emissive: '#ffa050', emissiveIntensity: 0.5 }), mTij, mTij, mTij]);
  torre.castShadow = true; torre.userData.alt = ALT; grafico.add(torre); grafico.userData.torre = torre;
  const mBr = M('#eef2ff', 0.4, 0, { emissive: '#dfe6ff', emissiveIntensity: 0.6 });
  const peq = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(12, 0.5, 12), mBr); b.position.y = 0.25 + i * 0.55; peq.add(b); }
  peq.position.set(-26, 0, 0); grafico.add(peq);
  const base = new THREE.Mesh(new THREE.PlaneGeometry(70, 0.25), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.5, 1.8), fog: false })); base.position.set(-8, 0, 7); grafico.add(base);
}

// ---------------------------------------------------------------- câmera e estado
const CAMS = {
  A: t => ({ az: -30 + t * 1.2, el: 25, dist: 235 - t * 4, alvo: [4, 24, -2], fov: 40 }),
  B: t => ({ az: -18 + t * 1.5, el: 36, dist: 215 - t * 4, alvo: [0, 40, 2], fov: 40 }),
  C: t => ({ az: -24 + t * 0.8, el: 27, dist: 330 - t * 4, alvo: [0, 62, 0], fov: 36 }),
};
const POS = { A: { fab: [0, 0, 0] }, B: { fab: [0, 0, 0] }, C: { fab: [0, 0, 0] } };
fab.position.set(...POS[CENA].fab);
if (CENA === 'C') { camera.add(grafico); grafico.position.set(-2, -7, -120); grafico.scale.setScalar(0.4); grafico.rotation.set(0.14, -0.35, 0); grafico.traverse(o => { o.renderOrder = 2; }); }
fab.traverse(o => { o.renderOrder = 2; }); camadas.traverse(o => { o.renderOrder = 2; });
const DUR = 4;
function estado(t) {
  aplicarCamera(camera, W, H, CAMS[CENA](t));
  if (CENA === 'B') {
    const ab = outCubic(seg(t, 0, 2.2)) * 0.25 + 0.75;
    camadas.children.forEach(p => { if (p.userData.i === undefined) return; p.position.y = A + 2.4 + (5 - p.userData.i) * ALT_B * ab; });
    const mol = camadas.userData.moldura, topo = A + 2.4 + 5 * ALT_B * ab; mol.scale.set(1, topo - A, 1); mol.position.y = A + (topo - A) / 2;
  }
  if (CENA === 'C') { const tr = grafico.userData.torre, k = 0.625 * (0.9 + 0.1 * outCubic(seg(t, 0, 1.5))); tr.scale.y = k; tr.position.set(18, tr.userData.alt * k / 2, 0); }
}

// ---------------------------------------------------------------- 2D por cima: legenda e rótulos
function legenda(ctx, palavras, ativa, y = 0.178 * H) {
  const tam = 46 * S; ctx.font = `700 ${tam}px Inter`;
  const esp = ctx.measureText(' ').width, larg = palavras.reduce((s, p) => s + ctx.measureText(p).width, 0) + esp * (palavras.length - 1);
  let x = W / 2 - larg / 2;
  palavras.forEach((p, i) => {
    const w = ctx.measureText(p).width, at = i === ativa;
    texto(ctx, p, x, y, { tam: 46, peso: at ? 700 : 500, cor: at ? '#ffffff' : 'rgba(225,228,245,0.55)' });
    if (at) { ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.2 * S; ctx.strokeRect(x - 6 * S, y - tam * 0.62, w + 12 * S, tam * 1.18);
      [[x - 6 * S, y - tam * 0.62], [x + w + 6 * S, y + tam * 0.56]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 5 * S, 0, 6.3); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.2 * S; ctx.stroke(); }); }
    x += w + esp;
  });
}
function etiqueta(ctx, txt, ponto, dx = 0, sobe = 70, tam = 26) {
  const p = naTela(camera, W, H, ponto); const x2 = p.x + dx * S, y2 = p.y - sobe * S;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.4 * S; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, y2 + 14 * S); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x, p.y, 2.6 * S, 0, 6.3); ctx.fill();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8 * S; texto(ctx, txt, x2, y2, { tam, peso: 700, alinha: 'center' }); ctx.restore();
}
function rotuloLado(ctx, txt, ponto, lado) {
  const p = naTela(camera, W, H, ponto), x2 = p.x + lado * 90 * S;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.2 * S; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(x2, p.y); ctx.stroke();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8 * S; texto(ctx, txt, x2 + lado * 8 * S, p.y, { tam: 34, peso: 700, alinha: lado < 0 ? 'right' : 'left' }); ctx.restore();
}
function sobre(ctx, t) {
  // faixa de névoa logo abaixo do horizonte + céu por cima
  const hz = H * HZ, nv = ctx.createLinearGradient(0, hz, 0, hz + H * 0.09);
  nv.addColorStop(0, CENA === 'C' ? 'rgba(50,40,70,0.95)' : 'rgba(110,70,90,0.9)'); nv.addColorStop(0.35, CENA === 'C' ? 'rgba(40,34,60,0.5)' : 'rgba(80,60,70,0.45)'); nv.addColorStop(1, 'rgba(60,50,60,0)');
  ctx.fillStyle = nv; ctx.fillRect(0, hz, W, H * 0.09); if (CENA !== 'C') ctx.drawImage(ceuCv, 0, 0);
  if (CENA === 'A') { legenda(ctx, ['sua', 'memória.'], 1); etiqueta(ctx, 'Fase 1', [12, A + 1, -4], 0, 60); }
  if (CENA === 'B') {
    legenda(ctx, ['dentro', 'da', 'sua', 'cabeça.'], 3);
    const nomes = [['percepção', -1], ['atenção', 1], ['memória curta', -1], ['codificação', 1], ['revisão', -1], ['memória longa', -1]];
    camadas.children.forEach(p => { if (p.userData.i === undefined) return; const [n, lado] = nomes[p.userData.i]; rotuloLado(ctx, n, [lado * 11.5, p.position.y, 0], lado); });
  }
  if (CENA === 'C') {
    legenda(ctx, ['esquece', 'quase', 'tudo.'], 2, 0.16 * H);
    const x0 = 0.12 * W, yb = 0.59 * H, yt = 0.3 * H;
    texto(ctx, '% esquecido em 1 mês', x0 - 20 * S, yt - 30 * S, { tam: 24, peso: 700 });
    for (let k = 1; k <= 10; k++) { const y = mix(yb, yt, k / 10); texto(ctx, String(k * 10), x0 + 10 * S, y, { tam: 22, peso: 600, alinha: 'right', cor: '#d8dcf0' });
      ctx.strokeStyle = 'rgba(200,210,255,0.13)'; ctx.lineWidth = 1 * S; ctx.beginPath(); ctx.moveTo(x0 + 22 * S, y); ctx.lineTo(W * 0.95, y); ctx.stroke();
      ctx.fillStyle = 'rgba(220,225,255,0.6)'; ctx.beginPath(); ctx.arc(x0 + 22 * S, y, 2 * S, 0, 6.3); ctx.fill(); }
    const tr = grafico.userData.torre, topo = grafico.localToWorld(new THREE.Vector3(18, tr.userData.alt * tr.scale.y, 0));
    const pt = naTela(camera, W, H, [topo.x, topo.y, topo.z]); texto(ctx, '80%', pt.x - 230 * S, pt.y + 30 * S, { tam: 58, peso: 800 });
    const pq = naTela(camera, W, H, grafico.localToWorld(new THREE.Vector3(-26, 2, 0)).toArray()); texto(ctx, '20%', pq.x, pq.y - 50 * S, { tam: 46, peso: 800, alinha: 'center' });
    const pb = naTela(camera, W, H, grafico.localToWorld(new THREE.Vector3(-26, -3, 6)).toArray()); texto(ctx, 'quem revisa', pb.x, pb.y, { tam: 26, peso: 700, alinha: 'center' });
    const pb2 = naTela(camera, W, H, grafico.localToWorld(new THREE.Vector3(18, -3, 6)).toArray()); texto(ctx, 'quem não revisa', pb2.x, pb2.y, { tam: 26, peso: 700, alinha: 'center', cor: '#ff9a4a' });
  }
}

const pipe = criarPipeline(renderer, W, H, { fps: FPS, sub: RASCUNHO ? 2 : 8, obturador: 0.5, tom: 'aces', exposicao: 1.45, contraste: 1.05, saturacao: 1.1, vinheta: 0.18, grao: 0.012 });
function renderAt(t) { pipe.render(t, { estado, scene, camera, porSubquadro, sobre }); return t; }
window.renderAt = renderAt; window.grab = pipe.grab; window.DURATION = DUR; window.FPS = FPS; window.KEYS = [{ t: 1 }];
renderAt(Number(qs.get('t') || 1));
window.ready = true;
