// Curva do esquecimento v2 — DNA da referência (perícia em ../pericia): maquete aérea ao entardecer, céu índigo→laranja,
// colcha de campos e mata, prédio herói cheio de luzes, infográficos 3D flutuando com etiqueta de linha fina,
// apresentador cartoon embaixo e legenda palavra a palavra com caixa de seleção azul. Cenários próprios, nada copiado.
// renderAt(t) é determinístico.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { cl, mix, ss, seg, outBack, outCubic, inOut, baque, mulberry32 } from './lib/tempo.js';
import { criarCamera, aplicarCamera, cameraPorChaves, cameraDeTexto, naTela } from './lib/camera.js';
import { canvasTex } from './lib/formas.js';
import { criarPipeline, sol, luzDeArea } from './lib/pos.js';
import { carregarFontes, criarTexto } from './lib/texto.js';

const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 30);
const RASCUNHO = qs.get('q') === 'rascunho';
const S = W / 1080;
const FT = '/node_modules/@fontsource/inter/files/inter-latin-';
await carregarFontes([{ familia: 'Inter', peso: 500, url: FT + '500-normal.woff2' }, { familia: 'Inter', peso: 600, url: FT + '600-normal.woff2' }, { familia: 'Inter', peso: 700, url: FT + '700-normal.woff2' }, { familia: 'Inter', peso: 800, url: FT + '800-normal.woff2' }, { familia: 'Inter', peso: 900, url: FT + '900-normal.woff2' }]);
const DUR = 31.27;
const F = { s2: 3.2, s3: 8.63, s3b: 11.43, s3c: 12.67, s4: 14.07, s5: 17.8, s6: 20.9, salva: 23.86, cta: 25.4 };

// ---------------------------------------------------------------- lugares da maquete
const P = { campus: [0, 0, 0], velha: [-95, 0, -40], torres: [38, 0, -34] };
const cam = (alvo, az, el, dist, fov = 30) => ({ az, el, dist, alvo, fov });
const CHAVES = [
  { t: 0, cam: cam([0, 14, 0], -32, 13, 210, 40) },
  { t: 1.6, cam: cam([0, 16, 0], -26, 11, 170, 40) },
  { t: 3.0, cam: cam([0, 16, 0], -23, 11, 162, 40) },
  { t: 4.3, cam: cam([-95, 15, -40], 20, 12, 150, 40) },     // voa para a cidade velha
  { t: 8.4, cam: cam([-95, 15, -40], 12, 11, 140, 40) },
  { t: 9.6, cam: cam([-2, 13, 6], -4, 5, 120, 36) },          // o gráfico contra o céu
  { t: 13.9, cam: cam([-2, 13, 6], 3, 5, 116, 36) },
  { t: 15.0, cam: cam([28, 7, 18], 4, 12, 100, 40) },       // a trena
  { t: 17.6, cam: cam([28, 7, 18], 8, 11, 96, 40) },
  { t: 18.7, cam: cam([38, 22, -34], 20, 8, 170, 40) },       // as três torres e os feixes
  { t: 20.7, cam: cam([38, 24, -34], 14, 8, 165, 40) },
  { t: 21.9, cam: cam([0, 14, 0], -30, 12, 175, 40) },        // o campus acende
  { t: 25.2, cam: cam([0, 15, 2], -18, 11, 155, 40) },
  { t: 27.6, cam: cam([0, 10, -6], -6, 14, 260, 40) },        // a maquete inteira
  { t: DUR, cam: cam([0, 10, -6], 2, 14, 250, 40) },
];
const KEYS = [
  { id: '01-campus', t: 1.2 }, { id: '02-camadas', t: 2.4 }, { id: '03-perdeu', t: 3.05 }, { id: '04-berlim', t: 6.6 },
  { id: '05-grafico', t: 10.6 }, { id: '06-grafico-fim', t: 13.6 }, { id: '07-trena', t: 16.4 }, { id: '08-feixes', t: 20.3 },
  { id: '09-acende', t: 22.6 }, { id: '10-salva', t: 24.6 }, { id: '11-cta', t: 29.0 },
];

// ---------------------------------------------------------------- renderer, céu, névoa
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.22;
const HORIZ = new THREE.Color('#1f1d36');
scene.fog = new THREE.FogExp2(HORIZ, 0.0026);

const nuvens = canvasTex(2048, 512, (g, w, h) => {
  const r = mulberry32(5); g.clearRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const x = r() * w, y = h * (0.35 + r() * 0.5), rx = 40 + r() * 160, ry = 6 + r() * 16;
    const gr = g.createRadialGradient(x, y, 0, x, y, rx); const a = 0.05 + r() * 0.12;
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.beginPath(); g.arc(x, y, rx, 0, 6.3); g.fill(); g.restore();
  }
}, { repetir: true, srgb: false });
const ceu = new THREE.Mesh(new THREE.SphereGeometry(900, 64, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { nuv: { value: nuvens } },
  vertexShader: 'varying vec3 vP; varying vec2 vU; void main(){ vP = normalize(position); vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D nuv; varying vec3 vP; varying vec2 vU;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int k = 0; k < 6; k++) { s += a * vn(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }
    void main(){
      float y = vP.y;
      vec3 topo = vec3(0.012,0.016,0.06), meio = vec3(0.05,0.055,0.17), roxo = vec3(0.30,0.17,0.32), lar = vec3(0.85,0.40,0.20), chao = vec3(0.10,0.08,0.15);
      vec3 c = mix(lar, roxo, smoothstep(0.0, 0.035, y));
      c = mix(c, meio, smoothstep(0.03, 0.11, y));
      c = mix(c, topo, smoothstep(0.11, 0.42, y));
      c = mix(chao, c, smoothstep(-0.02, 0.003, y));
      float sol = pow(max(dot(normalize(vec3(-0.75, 0.02, -0.66)), vP), 0.0), 14.0);
      c += vec3(1.0,0.5,0.25) * sol * 0.35 * smoothstep(-0.02, 0.05, y);
      // nuvens: fbm em projeção plana do céu (camada a altura fixa), barriga laranja e topo roxo
      vec2 q = vP.xz / max(y + 0.06, 0.02) * 0.9;
      float n = smoothstep(0.52, 0.78, fbm(q * 0.55 + vec2(3.1, 7.4)));
      float faixa = smoothstep(0.012, 0.05, y) * (1.0 - smoothstep(0.22, 0.4, y));
      vec3 cn = mix(vec3(0.75,0.38,0.30), vec3(0.20,0.15,0.32), smoothstep(0.03, 0.18, y));
      c = mix(c, cn, n * 0.75 * faixa);
      vec2 qe = floor(vec2(atan(vP.z, vP.x) * 420.0, y * 420.0));
      float e = step(0.9978, h(qe)) * smoothstep(0.08, 0.35, y) * (1.0 - n * faixa);
      c += e * (0.45 + 0.55 * h(qe + 3.1));
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`,
}));
scene.add(ceu);

// ---------------------------------------------------------------- luz do entardecer
const hemi = new THREE.HemisphereLight('#4f5cb0', '#1a120c', 0.42); scene.add(hemi);
const SOLP = [-120, 46, -95];
const luzSol = sol('#ff9a5c', 1.05, SOLP, { meia: 70, mapa: 4096, longe: 400 });
scene.add(luzSol, luzSol.target);
const LUZ = { porSubquadro: luzDeArea(luzSol, SOLP, 4, [0, 0, 0]) };
const preenche = new THREE.DirectionalLight('#7f95ff', 0.28); preenche.position.set(80, 60, 90); scene.add(preenche);

// ---------------------------------------------------------------- materiais
const mats = new Map();
const MS = (cor, r = 0.8, m = 0, o = {}) => {
  const k = cor + r + m + JSON.stringify(o); if (mats.has(k)) return mats.get(k);
  const x = new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m, ...o }); mats.set(k, x); return x;
};
const EM = (cor, f = 2) => MS('#000000', 0.6, 0, { emissive: new THREE.Color(cor), emissiveIntensity: f });
const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };
const geoRB = new Map();
const rbGeo = (w, h, d, r = 0.06) => { const k = [w, h, d, r].join(); if (!geoRB.has(k)) geoRB.set(k, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2))); return geoRB.get(k); };
function caixa(w, h, d, mat, x, y, z, r = 0.06, pai = scene) { const m = sh(new THREE.Mesh(rbGeo(w, h, d, r), mat)); m.position.set(x, y, z); pai.add(m); return m; }
const tubo = (a, b, raio, mat, pai = scene) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), l = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio, l, 8), mat); m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()); pai.add(m); return m;
};

// brilho aditivo (substitui o bloom: luz acesa ganha halo)
const halo = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { repetir: false });
function luzes(pontos, cor, tam, pai = scene) {
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pontos.flat(), 3));
  const m = new THREE.Points(geo, new THREE.PointsMaterial({ map: halo, color: cor, size: tam, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false }));
  pai.add(m); return m;
}

// ---------------------------------------------------------------- terreno: colcha de campos + mata
const rnd = mulberry32(42);
const MATAS = [];
for (let i = 0; i < 70; i++) {
  const x = (rnd() - 0.5) * 700, z = (rnd() - 0.5) * 700 - 80;
  if (Math.hypot(x, z) < 42 || Math.hypot(x - P.velha[0], z - P.velha[2]) < 30 || Math.hypot(x - P.torres[0], z - P.torres[2]) < 24) continue;
  MATAS.push({ x, z, r: 8 + rnd() * 26, rr: rnd() * 6 });
}
const TER = 800;
const texTerra = canvasTex(4096, 4096, (g, w, h) => {
  const r = mulberry32(9), u = w / TER, X = x => (x + TER / 2) * u, Z = z => (z + TER / 2) * u;
  g.fillStyle = '#4a4527'; g.fillRect(0, 0, w, h);
  const cores = ['#5d5a2e', '#6b5b36', '#4a5228', '#7a6542', '#55602f', '#6e6a3a', '#5a4630', '#646d38'];
  for (let i = 0; i < 1400; i++) {
    const x = r() * w, y = r() * h, a = 30 + r() * 120, b = 30 + r() * 120;
    g.save(); g.translate(x, y); g.rotate((r() - 0.5) * 0.25); g.fillStyle = cores[(r() * cores.length) | 0]; g.fillRect(-a / 2, -b / 2, a, b);
    g.strokeStyle = 'rgba(30,25,12,0.35)'; g.lineWidth = 1.5; g.strokeRect(-a / 2, -b / 2, a, b);
    if (r() < 0.5) { g.strokeStyle = 'rgba(255,240,200,0.05)'; for (let k = -a / 2; k < a / 2; k += 4) { g.beginPath(); g.moveTo(k, -b / 2); g.lineTo(k, b / 2); g.stroke(); } }
    g.restore();
  }
  // estradas de terra
  g.strokeStyle = '#8a6e4c'; g.lineWidth = 5;
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(r() * w, 0); g.bezierCurveTo(r() * w, h * 0.3, r() * w, h * 0.7, r() * w, h); g.stroke(); }
  // manchas de mata
  MATAS.forEach(m => { const gr = g.createRadialGradient(X(m.x), Z(m.z), 0, X(m.x), Z(m.z), m.r * u * 1.15); gr.addColorStop(0, '#1d2814'); gr.addColorStop(0.8, '#233019'); gr.addColorStop(1, 'rgba(35,48,25,0)'); g.fillStyle = gr; g.beginPath(); g.arc(X(m.x), Z(m.z), m.r * u * 1.15, 0, 6.3); g.fill(); });
  // terraplenagem do campus, da cidade velha e das torres
  const pad = (x, z, a, b, c) => { g.fillStyle = c; g.fillRect(X(x - a / 2), Z(z - b / 2), a * u, b * u); };
  pad(0, 0, 70, 52, '#6b4a34'); pad(P.velha[0], P.velha[2], 48, 40, '#5a4a3c'); pad(P.torres[0], P.torres[2], 40, 30, '#6b4a34');
  pad(30, 18, 40, 22, '#55682f');
}, { repetir: false });
texTerra.anisotropy = 8;
const chao = new THREE.Mesh(new THREE.PlaneGeometry(TER, TER), new THREE.MeshStandardMaterial({ map: texTerra, color: '#9a9488', roughness: 0.95 }));
chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);
// árvores (instanciadas): copa de duas esferas achatadas + tronco
{
  const itens = [];
  MATAS.forEach(m => { const n = Math.floor(m.r * m.r * 0.9); for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * m.r; itens.push([m.x + Math.cos(a) * d, m.z + Math.sin(a) * d, 0.7 + rnd() * 0.8]); } });
  // fileiras de árvores em volta dos lugares
  for (let i = 0; i < 160; i++) { const a = i / 160 * 6.283; itens.push([Math.cos(a) * 38 + (rnd() - 0.5) * 3, Math.sin(a) * 29 + (rnd() - 0.5) * 3, 0.6 + rnd() * 0.35]); }
  const geoC = new THREE.IcosahedronGeometry(1, 1), geoT = new THREE.CylinderGeometry(0.12, 0.16, 1, 6);
  const copas = new THREE.InstancedMesh(geoC, MS('#ffffff', 0.9), itens.length), troncos = new THREE.InstancedMesh(geoT, MS('#3b2a1c', 0.9), itens.length);
  const o = new THREE.Object3D(), c = new THREE.Color(), verdes = ['#2c4a22', '#36552a', '#243d1d', '#3e5e2c', '#2f4f30'];
  itens.forEach(([x, z, s], i) => {
    o.position.set(x, 0.75 * s, z); o.scale.set(0.5 * s, 0.6 * s, 0.5 * s); o.rotation.set(0, rnd() * 6, 0); o.updateMatrix(); copas.setMatrixAt(i, o.matrix); copas.setColorAt(i, c.set(verdes[i % 5]));
    o.position.set(x, 0.22 * s, z); o.scale.set(0.45 * s, 0.45 * s, 0.45 * s); o.updateMatrix(); troncos.setMatrixAt(i, o.matrix);
  });
  copas.castShadow = copas.receiveShadow = true; troncos.castShadow = true; scene.add(copas, troncos);
}

// ---------------------------------------------------------------- texturas de fachada
function janelas(cols, rows, { base = '#c9c2b4', acesas = 0.6, semente = 1, faixa = '#8f8678' } = {}) {
  const tex = canvasTex(cols * 32, rows * 40, (g, w, h) => {
    const r = mulberry32(semente); g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) { g.fillStyle = faixa; g.fillRect(0, y * 40 + 34, w, 6); for (let x = 0; x < cols; x++) { g.fillStyle = '#2a2b33'; g.fillRect(x * 32 + 5, y * 40 + 8, 22, 24); } }
  }, { repetir: false });
  const emi = canvasTex(cols * 32, rows * 40, (g, w, h) => {
    const r = mulberry32(semente); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (r() < acesas) { g.fillStyle = r() < 0.75 ? '#ffc979' : '#d6e6ff'; g.fillRect(x * 32 + 6, y * 40 + 9, 20, 22); }
  }, { repetir: false });
  return new THREE.MeshStandardMaterial({ map: tex, emissiveMap: emi, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 2.6, roughness: 0.7 });
}
const tijolo = canvasTex(256, 256, (g, w, h) => {
  const r = mulberry32(3); g.fillStyle = '#6e3a2a'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 9; x++) { const v = 0.8 + r() * 0.35; g.fillStyle = `rgb(${150 * v | 0},${78 * v | 0},${56 * v | 0})`; g.fillRect(x * 32 + (y % 2) * 16 + 1, y * 16 + 1, 30, 14); }
});

// ---------------------------------------------------------------- campus (prédio herói)
const campus = new THREE.Group(); scene.add(campus);
caixa(72, 0.4, 54, MS('#5b4636', 0.95), 0, 0.2, 0, 0.2, campus);                // terraplenagem
caixa(52, 0.3, 30, MS('#3e3d42', 0.85), 0, 0.5, 2, 0.1, campus);                // pátio de asfalto
// corpo principal
const PW = 40, PD = 15, PH = 5.2;
const fachada = janelas(46, 4, { semente: 7, acesas: 0.55 });
const lateral = janelas(17, 4, { semente: 8, acesas: 0.5 });
const mPar = MS('#cfc8ba', 0.75);
{
  const g = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, PD), [lateral, lateral, mPar, mPar, fachada, fachada]);
  g.position.set(0, 0.65 + PH / 2, -1); sh(g); campus.add(g);
  caixa(PW + 0.5, 0.45, PD + 0.5, MS('#e8e2d6', 0.6), 0, 0.65 + PH + 0.2, -1, 0.05, campus);     // platibanda
  // telhado com claraboias (painéis de vidro com moldura)
  for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) {
    caixa(3.9, 0.3, 5.6, MS('#5c6f86', 0.18, 0.4), -15.75 + i * 4.5, 6.15, -4.4 + k * 6.6, 0.05, campus);
    caixa(4.1, 0.12, 0.18, MS('#d9d4c9', 0.5), -15.75 + i * 4.5, 6.34, -4.4 + k * 6.6 + 2.8, 0.03, campus);
  }
  // equipamentos de telhado
  for (let i = 0; i < 6; i++) { caixa(1.3, 0.8, 1.0, MS('#9da3a8', 0.4, 0.6), -16 + i * 6.5, 6.5, -8.0, 0.08, campus); const v = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 24), MS('#3b3f44', 0.4, 0.5)); v.position.set(-16 + i * 6.5, 6.95, -8.0); campus.add(v); }
  // marquise de entrada e pilares
  caixa(12, 0.35, 3.2, MS('#ede7da', 0.5), 0, 3.9, 8.1, 0.06, campus);
  for (let i = 0; i < 4; i++) caixa(0.32, 3.4, 0.32, MS('#d8d1c4', 0.6), -5 + i * 3.33, 2.2, 9.4, 0.04, campus);
  // asa lateral mais baixa
  const asa = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 12), [janelas(12, 2, { semente: 11 }), janelas(12, 2, { semente: 12 }), mPar, mPar, janelas(12, 2, { semente: 13 }), janelas(12, 2, { semente: 14 })]);
  asa.position.set(-24, 0.65 + 1.6, 4); sh(asa); campus.add(asa); caixa(10.4, 0.3, 12.4, MS('#e8e2d6', 0.6), -24, 4.05, 4, 0.05, campus);
  const asa2 = asa.clone(); asa2.position.x = 24; campus.add(asa2); caixa(10.4, 0.3, 12.4, MS('#e8e2d6', 0.6), 24, 4.05, 4, 0.05, campus);
}
// letreiro pintado no telhado (como o nome no telhado da referência)
{
  const t = canvasTex(1024, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#f4efe4'; g.font = '900 130px "Inter", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MEMÓRIA', w / 2, h / 2 + 6); }, { repetir: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 4.06), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, emissive: new THREE.Color('#fff3dc'), emissiveMap: t, emissiveIntensity: 0.25 }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 6.36, 5.35); campus.add(m);
}
// estacionamento: vagas + carros
{
  const vagas = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#3e3d42'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9e4d4'; g.lineWidth = 3; for (let x = 0; x <= w; x += 21) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 50); g.moveTo(x, h); g.lineTo(x, h - 50); g.stroke(); } }, { repetir: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(48, 9), new THREE.MeshStandardMaterial({ map: vagas, roughness: 0.9 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.66, 13.4); m.receiveShadow = true; campus.add(m);
  const r = mulberry32(77), cores = ['#c8ccd2', '#2b2f36', '#8a1f22', '#e9e9ea', '#3c5a7a', '#6c6f73'];
  const geo = rbGeo(0.85, 0.55, 1.7, 0.18), carros = new THREE.InstancedMesh(geo, MS('#ffffff', 0.3, 0.5), 120), o = new THREE.Object3D(), c = new THREE.Color();
  let n = 0;
  for (let i = 0; i < 46; i++) for (let k = 0; k < 2; k++) if (r() < 0.7) { o.position.set(-23.6 + i * 1.03, 0.95, 10.6 + k * 5.6); o.rotation.y = (r() - 0.5) * 0.06; o.updateMatrix(); carros.setMatrixAt(n, o.matrix); carros.setColorAt(n, c.set(cores[(r() * 6) | 0])); n++; }
  carros.count = n; carros.castShadow = true; campus.add(carros);
}
// postes e luzes do perímetro (o colar de luzes da referência)
const pontosPerim = [];
for (let i = 0; i <= 40; i++) { const u = i / 40; pontosPerim.push([-35 + u * 70, 0.9, -26.5], [-35 + u * 70, 0.9, 26.5]); }
for (let i = 1; i < 30; i++) { const u = i / 30; pontosPerim.push([-35, 0.9, -26.5 + u * 53], [35, 0.9, -26.5 + u * 53]); }
luzes(pontosPerim, '#ffd59a', 1.5, campus);
{
  const postes = []; for (let i = 0; i < 12; i++) postes.push([-24 + i * 4.4, 0, 18.6]);
  postes.forEach(([x, y, z]) => { tubo([x, 0.6, z], [x, 4, z], 0.07, MS('#2f3236', 0.5, 0.6), campus); caixa(0.7, 0.12, 0.3, MS('#2f3236', 0.5, 0.6), x, 4, z, 0.04, campus); });
  luzes(postes.map(([x, , z]) => [x, 3.9, z]), '#ffe2b0', 3.2, campus);
  const cones = postes.map(([x, , z]) => { const s = new THREE.SpotLight('#ffcf8a', 22, 9, 0.8, 0.6, 1.6); s.position.set(x, 3.9, z); s.target.position.set(x, 0, z); campus.add(s, s.target); return s; });
}
// janelas que acendem por inteiro no fim (o campus "cheio de memória")
const brilhoCampus = luzes(Array.from({ length: 140 }, (_, i) => { const r = mulberry32(300 + i); return [-20 + r() * 40, 1.4 + r() * 4, 6.6]; }), '#ffcf86', 2.6, campus);

// ---------------------------------------------------------------- cidade velha (Berlim, 1885)
const velha = new THREE.Group(); velha.position.set(...P.velha); scene.add(velha);
caixa(50, 0.4, 42, MS('#4d4238', 0.95), 0, 0.2, 0, 0.2, velha);
{
  const pedra = canvasTex(256, 256, (g, w, h) => { const r = mulberry32(4); g.fillStyle = '#5e5a55'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = 0.75 + r() * 0.4; g.fillStyle = `rgb(${120 * v | 0},${114 * v | 0},${106 * v | 0})`; g.fillRect(x * 16 + 1 + (y % 2) * 8, y * 16 + 1, 14, 14); } });
  pedra.repeat.set(8, 6);
  const praca = new THREE.Mesh(new THREE.PlaneGeometry(22, 16), new THREE.MeshStandardMaterial({ map: pedra, roughness: 0.9 })); praca.rotation.x = -Math.PI / 2; praca.position.set(0, 0.42, 4); praca.receiveShadow = true; velha.add(praca);
  const r = mulberry32(19), telhados = ['#3b3d47', '#4a3a36', '#2f3340'];
  const casa = (x, z, w, d, h, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0.4, z); g.rotation.y = ry; velha.add(g);
    const t = tijolo.clone(); t.repeat.set(w / 3, h / 3); t.needsUpdate = true;
    const jan = janelas(Math.max(2, Math.round(w * 1.2)), Math.max(2, Math.round(h / 1.6)), { base: '#9a5a42', faixa: '#7a4636', semente: (r() * 999) | 0, acesas: 0.45 });
    const corpo = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), mPar, mPar, jan, jan]);
    corpo.position.y = h / 2; sh(corpo); g.add(corpo);
    const tel = new THREE.Mesh(new THREE.CylinderGeometry(0.01, d * 0.72, w + 0.4, 4, 1), MS(telhados[(r() * 3) | 0], 0.7));
    tel.rotation.z = Math.PI / 2; tel.rotation.x = Math.PI / 4; tel.scale.set(1, 1, 0.55); tel.position.y = h + d * 0.2; sh(tel); g.add(tel);
    caixa(0.5, 1.2, 0.5, MS('#6e3a2a', 0.9), w * 0.3, h + 0.9, 0, 0.04, g);
  };
  [[-14, -10, 9, 6, 7], [-3, -12, 10, 6, 8.5], [9, -10, 9, 6, 7.2], [17, -2, 6, 9, 6.5], [-17, 3, 6, 9, 7.6], [-12, 15, 8, 5, 6], [12, 15, 9, 5, 6.4], [0, 16, 6, 5, 5.8]].forEach(([x, z, w, d, h]) => casa(x, z, w, d, h, 0));
  // torre do relógio
  const torre = new THREE.Group(); torre.position.set(4, 0.4, 2); velha.add(torre);
  const tt = tijolo.clone(); tt.repeat.set(1.2, 5); tt.needsUpdate = true;
  const corpoT = new THREE.Mesh(new THREE.BoxGeometry(3, 14, 3), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.9 })); corpoT.position.y = 7; sh(corpoT); torre.add(corpoT);
  const pon = sh(new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.5, 4), MS('#2c4a48', 0.5, 0.4))); pon.position.y = 16.2; pon.rotation.y = Math.PI / 4; torre.add(pon);
  const mostrador = new THREE.Mesh(new THREE.CircleGeometry(1, 40), MS('#f4ead2', 0.5, 0, { emissive: new THREE.Color('#ffe6b0'), emissiveIntensity: 0.9 })); mostrador.position.set(0, 11.6, 1.52); torre.add(mostrador);
  const ponteiroA = caixa(0.1, 0.8, 0.05, MS('#1b1b1b', 0.5), 0, 11.95, 1.56, 0.02, torre); ponteiroA.name = 'ponteiroA';
  // lampiões a gás
  const lamp = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; lamp.push([Math.cos(a) * 9, 0, 4 + Math.sin(a) * 6.5]); }
  lamp.forEach(([x, , z]) => tubo([x, 0.4, z], [x, 2.8, z], 0.06, MS('#1f2124', 0.4, 0.7), velha));
  luzes(lamp.map(([x, , z]) => [x, 2.9, z]), '#ffbb66', 2.8, velha);
}

// ---------------------------------------------------------------- torres das revisões
const torres = new THREE.Group(); torres.position.set(...P.torres); scene.add(torres);
caixa(40, 0.4, 30, MS('#5b4636', 0.95), 0, 0.2, 0, 0.2, torres);
const TOR = [[-12, 2, 7], [0, -3, 11], [12, 2, 15]].map(([x, z, h], i) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(5.5, h, 5.5), [janelas(7, Math.round(h / 1.3), { semente: 40 + i }), janelas(7, Math.round(h / 1.3), { semente: 50 + i }), MS('#d9d2c4', 0.7), mPar, janelas(7, Math.round(h / 1.3), { semente: 60 + i }), janelas(7, Math.round(h / 1.3), { semente: 70 + i })]);
  m.position.set(x, 0.4 + h / 2, z); sh(m); torres.add(m);
  caixa(5.9, 0.4, 5.9, MS('#ece6da', 0.6), x, 0.4 + h + 0.2, z, 0.05, torres);
  const ant = tubo([x, h + 0.6, z], [x, h + 2.4, z], 0.06, MS('#c9ced4', 0.3, 0.8), torres);
  return { x, z, h };
});
// feixes de luz (cilindro aditivo que some para cima)
const matFeixe = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  uniforms: { forca: { value: 1 }, cor: { value: new THREE.Color('#8fc4ff') } },
  vertexShader: 'varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform float forca; uniform vec3 cor; varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){ float bord = pow(abs(dot(vN, vV)), 2.0); float a = bord * (1.0 - vU.y) * forca; gl_FragColor = vec4(cor * a * 1.6 + vec3(a*0.5), a); }',
});
const feixes = TOR.map(t => {
  const g = new THREE.Group(); g.position.set(t.x, 0.4 + t.h + 0.4, t.z); torres.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.5, 120, 32, 1, true), matFeixe.clone()); m.position.y = 60; m.geometry.translate(0, 0, 0); g.add(m);
  const nucleo = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 120, 16, 1, true), matFeixe.clone()); nucleo.position.y = 60; nucleo.material.uniforms.cor.value.set('#ffffff'); g.add(nucleo);
  const base = luzes([[0, 0.2, 0]], '#bfe0ff', 14, g);
  return { g, m, nucleo, base };
});

// ---------------------------------------------------------------- infográfico 1: três camadas de estudo explodidas sobre o campus
const camadas = new THREE.Group(); camadas.position.set(0, 9, 0); scene.add(camadas);
function painelGlow(cor1, cor2, texto, sub) {
  return canvasTex(512, 320, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6); gr.addColorStop(0, cor1); gr.addColorStop(1, cor2); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; for (let x = 24; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 24; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = '#ffffff'; g.font = '900 96px "Inter", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(texto, w / 2, h / 2 - (sub ? 18 : 0));
    if (sub) { g.font = '700 38px "Inter", Arial'; g.fillText(sub, w / 2, h / 2 + 62); }
  }, { repetir: false });
}
const CAM = [['#8fe8ff', '#1b6f8f', '1ª HORA'], ['#ffe58a', '#a87412', '2ª HORA'], ['#ff9ad9', '#8c1d6c', '3ª HORA']].map(([a, b, txt], i) => {
  const tex = painelGlow(a, b, txt);
  const g = new THREE.Group(); camadas.add(g);
  const placa = sh(new THREE.Mesh(rbGeo(14, 0.5, 8.75, 0.12), [MS('#20242c', 0.4, 0.6)]));
  g.add(placa);
  const topo = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 8.3), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1.25, roughness: 0.3 }));
  topo.rotation.x = -Math.PI / 2; topo.position.y = 0.26; g.add(topo);
  const brilho = luzes([[0, 0.6, 0]], a, 26, g);
  return { g, topo, brilho, base: i };
});
const molduraCam = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(14.4, 10, 9.1)), new THREE.LineBasicMaterial({ color: '#dfe6ff', transparent: true, opacity: 0.45, fog: false }));
camadas.add(molduraCam);

// ---------------------------------------------------------------- infográfico 2: sílabas sem sentido em placas brilhantes sobre Berlim
const SIL = ['BAZ', 'KOF', 'LUM', 'DAX', 'WEP'];
const silabas = new THREE.Group(); silabas.position.set(P.velha[0], 15, P.velha[2] + 2); scene.add(silabas);
const PLAC = SIL.map((s, i) => {
  const cores = [['#9ad8ff', '#245c8a'], ['#b9ffcf', '#1c7a4a'], ['#ffd7a0', '#a3581c'], ['#e0b8ff', '#5d2c8f'], ['#ffb0b0', '#8f2c2c']][i];
  const tex = painelGlow(cores[0], cores[1], s);
  const g = new THREE.Group(); silabas.add(g);
  g.add(sh(new THREE.Mesh(rbGeo(5.4, 3.4, 0.35, 0.1), MS('#1d2128', 0.4, 0.6))));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 3.15), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1.2 })); f.position.z = 0.18; g.add(f);
  g.add(luzes([[0, 0, 0.6]], cores[0], 12));
  return g;
});

// ---------------------------------------------------------------- infográfico 3: torres de tijolo (o gráfico da curva)
const graf = new THREE.Group(); graf.position.set(-2, 2.5, 6); scene.add(graf);
const DADOS = [{ v: 100, rot: 'agora', t: F.s3 }, { v: 58, rot: '20 min', t: F.s3 + 1.0 }, { v: 33, rot: '1 dia', t: F.s3b + 0.1 }, { v: 25, rot: '6 dias', t: F.s3c + 0.1 }];
const ALT = 18, BX = i => -10.5 + i * 7;
const tijG = rbGeo(0.86, 0.44, 0.86, 0.06);
const BARRAS = DADOS.map((d, i) => {
  const porCam = 16, cams = 40, im = new THREE.InstancedMesh(tijG, MS('#ffffff', 0.75), porCam * cams), o = new THREE.Object3D(), c = new THREE.Color(), r = mulberry32(90 + i);
  let n = 0;
  for (let y = 0; y < cams; y++) for (let k = 0; k < porCam; k++) {
    const lado = Math.floor(k / 4), p = k % 4, s = 0.9, off = -1.35 + p * s;
    const [x, z] = [[off, -1.8], [1.8, off], [-off, 1.8], [-1.8, -off]][lado];
    o.position.set(x, y * 0.45 + 0.22, z); o.rotation.set(0, lado % 2 ? Math.PI / 2 : 0, 0); o.updateMatrix(); im.setMatrixAt(n, o.matrix);
    const v = 0.75 + r() * 0.4; im.setColorAt(n, c.setRGB((i === 0 ? 0.25 : 0.86) * v, (i === 0 ? 0.55 : 0.42) * v, (i === 0 ? 0.62 : 0.2) * v)); n++;
  }
  im.castShadow = im.receiveShadow = true; const g = new THREE.Group(); g.position.x = BX(i); g.add(im); graf.add(g);
  const tampa = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.3, 3.4), MS('#000', 0.5, 0, { emissive: new THREE.Color(i === 0 ? '#7fe8ff' : '#ffb35a'), emissiveIntensity: 1.6 })); g.add(tampa);
  const miolo = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1, 3.3), MS('#000', 0.5, 0, { emissive: new THREE.Color(i === 0 ? '#1d6f80' : '#ff8a2a'), emissiveIntensity: 0.9 })); g.add(miolo);
  const brilho = luzes([[0, 0, 0]], i === 0 ? '#9ff0ff' : '#ffc07a', 9, g);
  return { g, im, tampa, miolo, brilho, porCam, cams };
});
// eixo com linhas de grade (plano voltado para a câmera do trecho)
const eixo = new THREE.Group(); graf.add(eixo);
{
  const mL = new THREE.LineBasicMaterial({ color: '#cfd6ff', transparent: true, opacity: 0.35, fog: false });
  const pts = []; for (let k = 0; k <= 10; k++) { const y = k / 10 * ALT; pts.push(-15, y, -2.4, 13, y, -2.4); }
  const ln = new THREE.LineSegments(new THREE.BufferGeometry(), mL); ln.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); eixo.add(ln);
  const base = new THREE.Mesh(new THREE.BoxGeometry(30, 0.12, 6), MS('#e9edf7', 0.4, 0, { emissive: new THREE.Color('#9fb0ff'), emissiveIntensity: 0.25 })); base.position.set(-1, -0.06, 0); eixo.add(base);
}

// ---------------------------------------------------------------- objeto 4: a trena (estudo da 1ª vez × revisão)
const trena = new THREE.Group(); trena.position.set(22, 4.5, 18); scene.add(trena);
{
  const corpo = new THREE.Group(); trena.add(corpo);
  const caixaT = sh(new THREE.Mesh(rbGeo(4.4, 4.4, 2.2, 0.7), MS('#f2c21b', 0.35, 0, {}))); corpo.add(caixaT);
  const lat = sh(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.12, 48), MS('#2b2b2e', 0.5, 0.2))); lat.rotation.x = Math.PI / 2; lat.position.z = 1.12; corpo.add(lat);
  const anel = sh(new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 12, 48), MS('#c9ccd1', 0.25, 0.9))); anel.position.z = 1.16; corpo.add(anel);
  const parafuso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 24), MS('#d8dbe0', 0.2, 0.9)); parafuso.rotation.x = Math.PI / 2; parafuso.position.z = 1.2; corpo.add(parafuso);
  const trava = caixa(0.6, 1.0, 0.4, MS('#1d1d1f', 0.5), 1.2, 2.0, 0.4, 0.12, corpo);
  const garra = caixa(0.3, 0.9, 0.5, MS('#c9ccd1', 0.25, 0.9), 2.35, -1.6, 0, 0.05, corpo);
  corpo.position.x = -1.5;
}
const texFita = canvasTex(4096, 96, (g, w, h) => {
  g.fillStyle = '#f7d01e'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1b1b'; g.font = '700 30px "Inter", Arial'; g.textAlign = 'center';
  for (let i = 0; i <= 64; i++) { const x = i * 64; g.fillRect(x, 0, 3, i % 5 === 0 ? 46 : 26); if (i % 5 === 0) { g.fillStyle = i % 10 === 0 ? '#c8202a' : '#1b1b1b'; g.fillText(String(i), x + 18, 80); g.fillStyle = '#1b1b1b'; } }
}, { repetir: false });
const fitaGeo = new THREE.PlaneGeometry(1, 1.2); fitaGeo.translate(0.5, 0, 0);
const fita = new THREE.Mesh(fitaGeo, new THREE.MeshStandardMaterial({ map: texFita, roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide }));
fita.position.set(0.85, -1.6, 0.05); fita.rotation.x = -0.35; fita.castShadow = true; trena.add(fita);

// ---------------------------------------------------------------- objeto 6: marcador "salvar" flutuando
const salvar = new THREE.Group(); salvar.position.set(0, 14, 4); scene.add(salvar);
{
  const sp = new THREE.Shape(); sp.moveTo(-1.6, 2.4); sp.lineTo(1.6, 2.4); sp.lineTo(1.6, -2.4); sp.lineTo(0, -1.1); sp.lineTo(-1.6, -2.4); sp.closePath();
  const geo = new THREE.ExtrudeGeometry(sp, { depth: 0.55, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.16, bevelSegments: 5, curveSegments: 8 }); geo.center();
  const m = sh(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#ff3d55', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }))); salvar.add(m);
  salvar.add(luzes([[0, 0, 0]], '#ff7a8c', 22));
}

// ---------------------------------------------------------------- apresentador (cartoon 3D do Well, preso à câmera)
const camera = criarCamera(W, H, { longe: 2000 }); scene.add(camera);
const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;
const apres = new THREE.Group(); camera.add(apres);
const luzA = new THREE.DirectionalLight('#fff2e2', 2.3); luzA.position.set(-2, 3, 4); luzA.target = apres; camera.add(luzA);
const luzA2 = new THREE.DirectionalLight('#9db7ff', 1.1); luzA2.position.set(3, 1, -1); luzA2.target = apres; camera.add(luzA2);
const pele = new THREE.MeshPhysicalMaterial({ color: '#f0b893', roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color('#ffccb0') });
const cabelo = MS('#2a1c14', 0.6), camisa = MS('#17181c', 0.85), barba = MS('#2e2018', 0.95);
const lente = new THREE.MeshPhysicalMaterial({ color: '#0b0d12', roughness: 0.05, metalness: 0.3, clearcoat: 1, envMapIntensity: 2 });
const A = {};
{
  const tronco = new THREE.Mesh(new THREE.CapsuleGeometry(1.05, 1.0, 8, 24), camisa); tronco.scale.set(1.15, 1, 0.62); tronco.position.y = -1.25; apres.add(tronco);
  const golaM = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 10, 24), camisa); golaM.rotation.x = Math.PI / 2; golaM.position.y = -0.1; apres.add(golaM);
  // estampa discreta na camisa (faixa)
  const pescoco = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.5, 20), pele); pescoco.position.y = 0.05; apres.add(pescoco);
  const cab = new THREE.Group(); cab.position.y = 0.95; apres.add(cab); A.cab = cab;
  const rosto = new THREE.Mesh(new THREE.SphereGeometry(0.78, 48, 32), pele); rosto.scale.set(0.9, 1.08, 0.92); cab.add(rosto);
  const queixo = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), barba); queixo.scale.set(1.25, 0.9, 1.0); queixo.position.set(0, -0.48, 0.2); cab.add(queixo);
  const bigode = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.38, 6, 12), barba); bigode.rotation.z = Math.PI / 2; bigode.position.set(0, -0.24, 0.72); cab.add(bigode);
  [-1, 1].forEach(s => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), pele); o.scale.set(0.6, 1, 0.8); o.position.set(s * 0.72, 0, 0); cab.add(o); });
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), pele); nariz.scale.set(0.9, 1.1, 1.1); nariz.position.set(0, -0.06, 0.8); cab.add(nariz);
  const boca = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 12), MS('#5a1f1f', 0.6)); boca.scale.set(1.5, 0.35, 0.5); boca.position.set(0, -0.4, 0.72); cab.add(boca); A.boca = boca;
  // topete
  const cabeloG = new THREE.Group(); cab.add(cabeloG);
  const calota = new THREE.Mesh(new THREE.SphereGeometry(0.8, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), cabelo); calota.scale.set(0.95, 0.75, 0.98); calota.position.set(0, 0.22, -0.04); cabeloG.add(calota);
  for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.55, 6, 12), cabelo); t.position.set(-0.45 + i * 0.15, 0.82 - Math.abs(i - 3) * 0.04, 0.18 - Math.abs(i - 3) * 0.04); t.rotation.set(-0.9, 0, (i - 3) * 0.12); cabeloG.add(t); }
  [-1, 1].forEach(s => { const lat = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), cabelo); lat.scale.set(0.5, 1, 1); lat.position.set(s * 0.68, 0.3, -0.05); cabeloG.add(lat); });
  // óculos escuros
  const ocu = new THREE.Group(); ocu.position.set(0, 0.12, 0.62); cab.add(ocu);
  [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 16), lente); l.scale.set(1.1, 0.72, 0.35); l.position.set(s * 0.29, 0, 0.08); ocu.add(l); const brilhoL = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.05), MS('#ffffff', 0.2, 0, { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1.2, transparent: true, opacity: 0.6 })); brilhoL.position.set(s * 0.29 - 0.08, 0.08, 0.19); brilhoL.rotation.z = 0.4; ocu.add(brilhoL); });
  const ponte = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.05), lente); ponte.position.set(0, 0.06, 0.12); ocu.add(ponte);
  [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.6), lente); h.position.set(s * 0.6, 0.04, -0.25); ocu.add(h); });
  // braços: ombro → cotovelo → mão
  const braco = s => {
    const ombro = new THREE.Group(); ombro.position.set(s * 1.12, -0.5, 0); apres.add(ombro);
    const manga = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.45, 8, 16), camisa); manga.position.y = -0.4; ombro.add(manga);
    const sup = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.55, 8, 16), pele); sup.position.y = -0.55; ombro.add(sup);
    const cot = new THREE.Group(); cot.position.y = -1.0; ombro.add(cot);
    const ant = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.7, 8, 16), pele); ant.position.y = -0.48; cot.add(ant);
    const mao = new THREE.Group(); mao.position.y = -1.0; cot.add(mao);
    const palma = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), pele); palma.scale.set(1, 1.1, 0.55); mao.add(palma);
    const dedo = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.32, 6, 10), pele); dedo.position.set(s * -0.08, -0.36, 0.02); mao.add(dedo);
    const dedao = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 6, 10), pele); dedao.position.set(s * -0.24, -0.05, 0.1); dedao.rotation.z = s * 0.8; mao.add(dedao);
    return { ombro, cot, mao, dedo, dedao };
  };
  A.e = braco(-1); A.d = braco(1);
}
// poses: [ombro.z, ombro.x, cotovelo.z, cotovelo.x] por braço (radianos) — e = esquerda da tela, d = direita
const POSE = {
  neutro: { e: [-0.12, 0, 0, -0.3], d: [0.12, 0, 0, -0.3] },
  aponta: { e: [-0.12, 0, 0, -0.3], d: [2.3, 0.2, 0.6, 0] },          // aponta para cima
  ombros: { e: [-0.9, 0.3, -1.6, 0], d: [0.9, 0.3, 1.6, 0] },         // palmas abertas
  cabeca: { e: [-2.6, -0.2, -2.2, 0], d: [2.6, -0.2, 2.2, 0] },       // mãos na cabeça
  doisDedos: { e: [-2.2, 0.2, -0.5, 0], d: [2.2, 0.2, 0.5, 0] },      // os dois apontam para cima
  explica: { e: [-0.4, 0.5, -1.3, 0], d: [0.2, 0, 0, -0.2] },
  joinha: { e: [-0.12, 0, 0, -0.3], d: [1.2, 0.6, 1.6, 0] },
};
const TPOSE = [[0, 'neutro'], [0.3, 'aponta'], [2.3, 'cabeca'], [3.6, 'explica'], [6.0, 'aponta'], [8.8, 'doisDedos'], [12.2, 'ombros'],
  [14.2, 'aponta'], [17.0, 'explica'], [18.0, 'doisDedos'], [21.0, 'ombros'], [23.9, 'aponta'], [25.6, 'neutro'], [27.6, 'joinha']];
function aplicaPose(t) {
  let i = 0; while (i + 1 < TPOSE.length && t >= TPOSE[i + 1][0]) i++;
  const de = POSE[TPOSE[Math.max(0, i - 1)][1]], para = POSE[TPOSE[i][1]], k = outBack(seg(t, TPOSE[i][0], 0.38), 1.1);
  ['e', 'd'].forEach(l => {
    const a = de[l], b = para[l], v = a.map((x, j) => mix(x, b[j], i === 0 ? 1 : k)), osc = Math.sin(t * 2.4 + (l === 'e' ? 0 : 1.7)) * 0.04;
    A[l].ombro.rotation.set(v[1], 0, v[0] + osc); A[l].cot.rotation.set(v[3], 0, v[2]);
    const joinha = TPOSE[i][1] === 'joinha' && l === 'd'; A[l].dedao.rotation.z = joinha ? Math.PI : (l === 'e' ? -0.8 : 0.8); A[l].dedao.position.y = joinha ? 0.25 : -0.05;
  });
  A.cab.rotation.set(0.05 * Math.sin(t * 1.7), 0.12 * Math.sin(t * 0.9), 0.04 * Math.sin(t * 1.3));
}
const PAL = await fetch('./palavras.json').then(r => r.json()).catch(() => []);
const falando = t => PAL.some(p => t >= p.start && t <= p.end);

// ---------------------------------------------------------------- estado(t)
function estado(t) {
  // apresentador: sempre no terço de baixo; aparece subindo no começo
  const fov = 30, d = 14, hh = Math.tan(fov * Math.PI / 360) * d;
  const entra = outBack(seg(t, 0.0, 0.5), 1.2);
  apres.position.set(0.15, -hh + 1.05 - (1 - entra) * 2, -d); apres.scale.setScalar(0.5);
  apres.visible = false;
  A.boca.scale.y = falando(t) ? 0.25 + 0.35 * Math.abs(Math.sin(t * 23)) : 0.15;

  // 1 · camadas: sobem em leque, depois perdem a cor e caem (perdeu quase tudo)
  const abre = outBack(seg(t, 0.4, 0.9), 1.2), perde = outCubic(seg(t, 2.2, 0.8));
  CAM.forEach((c, i) => {
    const y = mix(0, i * 3.1, abre);
    c.g.position.set(0, y - (i > 0 ? perde * (i * 3.1 + 2) : 0), 0);
    c.g.rotation.z = i > 0 ? perde * (i === 1 ? 0.35 : -0.5) : 0;
    c.g.visible = t < 4.6; c.g.scale.setScalar(Math.max(0.001, outBack(seg(t, 0.25 + i * 0.12, 0.5), 1.5)));
    c.topo.material.emissiveIntensity = 1.25 * (i > 0 ? 1 - perde * 0.92 : 1);
    c.brilho.material.opacity = i > 0 ? 1 - perde : 1;
  });
  molduraCam.scale.set(1, Math.max(0.01, abre * 0.95), 1); molduraCam.position.y = abre * 3.4; molduraCam.material.opacity = 0.45 * (1 - perde);
  camadas.visible = t < 4.6;

  // 2 · sílabas: placas surgem girando sobre a praça, em leque
  PLAC.forEach((g, i) => {
    const e = outBack(seg(t, F.s2 + 2.6 + i * 0.22, 0.55), 1.3), a = (i - 2) * 0.42;
    g.position.set(Math.sin(a) * 9, Math.cos(a) * 2 - 1 + (1 - e) * 6, -Math.cos(a) * 2);
    g.rotation.set(0, -a * 0.8 + (1 - e) * 3, 0); g.scale.setScalar(Math.max(0.001, e)); g.visible = e > 0.001 && t < 10;
  });
  silabas.position.y = 15 + 0.4 * Math.sin(t * 1.4);

  // 3 · torres de tijolo: sobem até 100, depois cada uma desce até o valor medido
  graf.visible = t > F.s3 - 1 && t < 15;
  BARRAS.forEach((b, i) => {
    const dd = DADOS[i], sobe = outCubic(seg(t, F.s3 - 0.6 + i * 0.1, 0.9)), cai = i === 0 ? 0 : outCubic(seg(t, dd.t, 0.8));
    const v = Math.max(0.03, sobe * mix(100, dd.v, cai) / 100), h = ALT * v, cams = Math.max(1, Math.floor(h / 0.45));
    b.im.count = cams * b.porCam; b.tampa.position.y = cams * 0.45 + 0.1; b.miolo.scale.y = cams * 0.45; b.miolo.position.y = cams * 0.45 / 2;
    b.brilho.position.y = cams * 0.45 + 0.4; b.brilho.material.opacity = 0.6 + 0.4 * Math.sin(t * 6 + i);
    b.g.position.y = baque(t, dd.t + 0.8, 0.25, 4, 6);
  });
  eixo.scale.set(outCubic(seg(t, F.s3 - 0.8, 0.8)), 1, 1);

  // 4 · trena: a fita sai longa (1ª vez = 60 min) e recolhe (revisão = 10 min)
  const sai = outCubic(seg(t, F.s4 - 0.2, 1.0)), volta = inOut(seg(t, F.s4 + 2.0, 0.9));
  const L = 0.2 + 26 * sai - 22 * volta;
  fita.scale.set(L, 1, 1); texFita.repeat.set(L / 26, 1); texFita.offset.x = 0;
  trena.visible = t > F.s4 - 1.5 && t < F.s5 + 1.2;
  trena.rotation.set(0.05 * Math.sin(t), -0.25 + 0.05 * Math.sin(t * 0.7), 0); trena.position.y = 4.5 + 0.3 * Math.sin(t * 1.3);

  // 5 · feixes: um por revisão
  [F.s5 + 0.45, F.s5 + 1.3, F.s5 + 2.3].forEach((t0, i) => {
    const f = feixes[i], e = outCubic(seg(t, t0, 0.35)), pisca = 1 + baque(t, t0, 0.8, 5, 5);
    f.g.visible = e > 0.001; f.g.scale.set(e * pisca, e, e * pisca);
    f.m.material.uniforms.forca.value = 0.85 * e; f.nucleo.material.uniforms.forca.value = 1.1 * e;
  });

  // 6 · campus acende por inteiro + marcador "salvar"
  brilhoCampus.material.opacity = ss(t, F.s6 + 0.4, F.s6 + 1.6);
  fachada.emissiveIntensity = 2.6 + 1.6 * ss(t, F.s6 + 0.4, F.s6 + 1.6);
  const sv = outBack(seg(t, F.salva, 0.6), 1.6);
  salvar.visible = sv > 0.001 && t < F.cta + 1.6; salvar.scale.setScalar(Math.max(0.001, sv * (1 - outCubic(seg(t, F.cta + 0.9, 0.6)))));
  salvar.rotation.y = (1 - sv) * 4 + 0.3 * Math.sin(t * 1.5); salvar.position.y = 14 + 0.4 * Math.sin(t * 2);

  aplicarCamera(camera, W, H, camInspecao || cameraPorChaves(CHAVES, t));
  scene.updateMatrixWorld(true);
}

// ---------------------------------------------------------------- 2D: legenda com caixa de seleção azul, etiquetas de linha fina, CTA
const texto = criarTexto('Inter', S, '#ffffff');
const GRUPOS = (() => { const out = []; let cur = []; PAL.forEach((p, i) => { cur.push(p); if (cur.length >= 4 || /[.,:!?]$/.test(p.word) || i === PAL.length - 1) { out.push(cur); cur = []; } }); return out; })();
function legenda(ctx, t) {
  const gi = GRUPOS.findIndex((g, i) => t >= g[0].start - 0.05 && t < (GRUPOS[i + 1] ? GRUPOS[i + 1][0].start - 0.05 : g[g.length - 1].end + 0.5));
  if (gi < 0) return; const g = GRUPOS[gi];
  const tam = 60 * S, y = 0.165 * H; ctx.font = `700 ${tam}px Inter`;
  const esp = ctx.measureText(' ').width, larg = g.reduce((s, p) => s + ctx.measureText(p.word).width, 0) + esp * (g.length - 1);
  // quebra em 2 linhas se passar de 86% da largura
  const linhas = larg > W * 0.86 ? [g.slice(0, Math.ceil(g.length / 2)), g.slice(Math.ceil(g.length / 2))] : [g];
  linhas.forEach((ln, li) => {
    const lw = ln.reduce((s, p) => s + ctx.measureText(p.word).width, 0) + esp * (ln.length - 1); let x = W / 2 - lw / 2; const yy = y + li * tam * 1.2;
    ln.forEach(p => {
      const w = ctx.measureText(p.word).width, atual = t >= p.start - 0.04 && t < p.end + 0.08, dita = t >= p.start - 0.04;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 14 * S;
      texto(ctx, p.word, x, yy, { tam: 60, peso: atual ? 700 : 400, cor: atual ? '#ffffff' : (dita ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.32)'), alfa: 1 }); ctx.restore();
      if (atual) {
        ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3 * S; ctx.strokeRect(x - 8 * S, yy - tam * 0.62, w + 16 * S, tam * 1.2);
        ctx.fillStyle = '#ffffff'; [[x - 8 * S, yy - tam * 0.62], [x + w + 8 * S, yy + tam * 0.58]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 7 * S, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3 * S; ctx.stroke(); });
      }
      x += w + esp;
    });
  });
}
// etiqueta: texto branco + linha fina descendo até um ponto do mundo
function etiqueta(ctx, t, ini, fim, txt, ponto, sobe = 110, tam = 34) {
  const a = ss(t, ini, ini + 0.3) * (1 - ss(t, fim - 0.3, fim)); if (a <= 0) return;
  const p = naTela(camera, W, H, ponto); if (p.atras) return;
  const k = outCubic(seg(t, ini, 0.4)), yT = p.y - sobe * S * k;
  ctx.globalAlpha = a; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * S;
  ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, yT + tam * 0.6 * S); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x, p.y, 5 * S, 0, 6.3); ctx.fill();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10 * S; texto(ctx, txt, p.x, yT, { tam, peso: 700, alinha: 'center', alfa: a }); ctx.restore();
  ctx.globalAlpha = 1;
}
function rotuloGrande(ctx, t, ini, fim, txt, ponto, cor = '#ffffff', tam = 64) {
  const a = ss(t, ini, ini + 0.25) * (1 - ss(t, fim - 0.25, fim)); if (a <= 0) return;
  const p = naTela(camera, W, H, ponto); if (p.atras) return;
  const k = outBack(seg(t, ini, 0.4), 1.8);
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 16 * S;
  texto(ctx, txt, 0, 0, { tam, peso: 800, cor, alinha: 'center', alfa: a }); ctx.restore();
}
const _bl = document.createElement('canvas'); _bl.width = W / 2; _bl.height = H / 2; const _bx = _bl.getContext('2d');
function bloom(ctx) {
  _bx.filter = 'brightness(0.42) contrast(7) saturate(1.4)'; _bx.clearRect(0, 0, _bl.width, _bl.height); _bx.drawImage(ctx.canvas, 0, 0, _bl.width, _bl.height); _bx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.filter = `blur(${6 * S}px)`; ctx.globalAlpha = 0.55; ctx.drawImage(_bl, 0, 0, W, H);
  ctx.filter = `blur(${26 * S}px)`; ctx.globalAlpha = 0.6; ctx.drawImage(_bl, 0, 0, W, H);
  ctx.restore(); ctx.filter = 'none';
}
function sobre(ctx, t) {
  bloom(ctx);
  etiqueta(ctx, t, 0.5, 3.1, 'biblioteca do campus', [0, 6.4, 5], 150);
  etiqueta(ctx, t, 3.9, 8.6, 'Berlim, 1885', [P.velha[0] + 4, 17, P.velha[2] + 2], 120);
  etiqueta(ctx, t, 5.2, 8.6, 'Hermann Ebbinghaus', [P.velha[0] - 3, 7.5, P.velha[2] - 12], 90, 30);
  // gráfico
  const yG = 2.5, gx = -2;
  const ga = ss(t, F.s3 - 0.4, F.s3) * (1 - ss(t, 13.8, 14.1));
  if (ga > 0) {
    const p0 = naTela(camera, W, H, [gx - 15, yG + ALT + 5.2, 6]);
    ctx.save(); ctx.globalAlpha = ga; texto(ctx, '% que sobra na memória', p0.x, p0.y, { tam: 30, peso: 700, alfa: ga }); ctx.restore();
    for (let k = 0; k <= 10; k += 2) { const p = naTela(camera, W, H, [gx - 15.6, yG + k / 10 * ALT, 3.6]); texto(ctx, String(k * 10), p.x, p.y, { tam: 24, peso: 500, alinha: 'right', cor: '#d9ddff', alfa: ga }); }
    DADOS.forEach((d, i) => {
      const p = naTela(camera, W, H, [gx + BX(i), yG - 1.2, 8.4]); texto(ctx, d.rot, p.x, p.y, { tam: 30, peso: 700, alinha: 'center', alfa: ga });
      const cai = i === 0 ? 0 : outCubic(seg(t, d.t, 0.8)), sobe = outCubic(seg(t, F.s3 - 0.5 + i * 0.1, 0.9)), v = Math.round(sobe * mix(100, d.v, cai));
      const hv = ALT * Math.max(0.03, sobe * mix(100, d.v, cai) / 100);
      rotuloGrande(ctx, t, F.s3 - 0.3 + i * 0.1, 14.0, `${i === 2 && cai > 0.95 ? '1/3' : i === 3 && cai > 0.95 ? '1/4' : v + '%'}`, [gx + BX(i), yG + hv + 2.2, 6], i === 0 ? '#9ff0ff' : '#ffc27a', 56);
    });
    const pf = naTela(camera, W, H, [gx, yG - 3.4, 8]); texto(ctx, 'Fonte: Ebbinghaus (1885) · Murre & Dros, PLOS ONE (2015)', pf.x, pf.y, { tam: 22, peso: 500, alinha: 'center', cor: '#e5e2f5', alfa: ga });
  }
  // trena
  const sai = outCubic(seg(t, F.s4 - 0.2, 1.0)), volta = inOut(seg(t, F.s4 + 2.0, 0.9));
  if (t > F.s4 && t < F.s5 + 0.6) {
    const ponta = trena.localToWorld(new THREE.Vector3(0.85 + 0.2 + 26 * sai - 22 * volta, -1.6, 0));
    etiqueta(ctx, t, F.s4 + 0.5, F.s4 + 2.05, '1ª vez: 60 min', [ponta.x, ponta.y, ponta.z], 100);
    etiqueta(ctx, t, F.s4 + 2.9, F.s5 + 0.5, 'revisão: 10 min', [ponta.x, ponta.y, ponta.z], 100);
  }
  // feixes
  ['1 dia', '1 semana', '1 mês'].forEach((s, i) => { const T = TOR[i]; rotuloGrande(ctx, t, [F.s5 + 0.45, F.s5 + 1.3, F.s5 + 2.3][i], 21.0, s, [P.torres[0] + T.x, T.h + 6, P.torres[2] + T.z], '#cfe6ff', 46); });
  etiqueta(ctx, t, F.s6 + 0.6, F.salva, 'memória acesa', [0, 6.4, 5], 140);
  rotuloGrande(ctx, t, F.salva + 0.2, F.cta + 1.2, 'salva e revisa amanhã', [0, 10.2, 4], '#ffffff', 40);
  // CTA
  const a = ss(t, F.cta + 0.6, F.cta + 1.1);
  if (a > 0) {
    const k = outBack(seg(t, F.cta + 0.6, 0.6), 1.4), w = 740 * S, h = 190 * S, x0 = W / 2 - w / 2, y0 = H * 0.3 - (1 - k) * 50 * S;
    ctx.save(); ctx.globalAlpha = a * 0.92; ctx.fillStyle = 'rgba(16,18,40,0.82)'; ctx.strokeStyle = 'rgba(160,180,255,0.5)'; ctx.lineWidth = 2 * S; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 30 * S); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.globalAlpha = a; ctx.fillStyle = '#3b82f6'; ctx.beginPath(); ctx.arc(x0 + 100 * S, y0 + h / 2, 58 * S, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1;
    texto(ctx, 'W', x0 + 100 * S, y0 + h / 2 + 3 * S, { tam: 58, peso: 800, alinha: 'center', alfa: a });
    texto(ctx, 'Well Machado', x0 + 186 * S, y0 + 72 * S, { tam: 46, peso: 800, alfa: a });
    texto(ctx, '@well.free', x0 + 186 * S, y0 + 128 * S, { tam: 34, peso: 600, cor: '#c9d4ff', alfa: a });
    const seg2 = t > F.cta + 2.6, bw = 180 * S, bx = x0 + w - bw - 28 * S, bk = 1 + baque(t, F.cta + 2.6, 0.12, 4, 7);
    ctx.save(); ctx.translate(bx + bw / 2, y0 + h / 2); ctx.scale(bk, bk); ctx.globalAlpha = a; ctx.fillStyle = seg2 ? '#22a35a' : '#3b82f6'; ctx.beginPath(); ctx.roundRect(-bw / 2, -32 * S, bw, 64 * S, 32 * S); ctx.fill(); ctx.restore();
    texto(ctx, seg2 ? 'seguindo ✓' : 'seguir', bx + bw / 2, y0 + h / 2 + 2 * S, { tam: 30, peso: 800, alinha: 'center', alfa: a });
  }
  legenda(ctx, t);
}

// ---------------------------------------------------------------- render
const pipe = criarPipeline(renderer, W, H, { fps: FPS, sub: RASCUNHO ? 2 : 6, obturador: 0.5, tom: 'aces', exposicao: 1.0, contraste: 1.1, saturacao: 1.04, vinheta: 0.26, grao: 0.01 });
function renderAt(t) { pipe.render(t, { estado, scene, camera, porSubquadro: LUZ.porSubquadro, sobre }); return t; }
window.renderAt = renderAt; window.grab = pipe.grab; window.DURATION = DUR; window.FPS = FPS; window.KEYS = KEYS;
window.SHOTS = CHAVES.map(c => c.t); window.FALTAM = [];
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';
await renderer.compileAsync(scene, camera).catch(() => {});
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('key')) renderAt(KEYS[Number(qs.get('key'))].t);
else renderAt(0);
window.ready = true;
