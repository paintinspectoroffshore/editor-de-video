// avião caindo: um caça a hélice em chamas mergulha em parafuso numa noite de tempestade, sobre o mar, com a costa
// iluminada ao longe. Porte do atlas 03 (céu, mar, nuvens de bolhas e avião em código), versão dark.
// renderAt(t) recalcula a cena inteira: sem relógio, sem estado acumulado, sorteios com semente.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { cl, mix, ss, baque, mulberry32 } from './lib/tempo.js';
import { criarPipeline } from './lib/pos.js';
import { pecasQueFaltam } from './lib/pecas.js';
import { DS } from './ds.js';

// ---------------------------------------------------------------- 1 · formato e qualidade
const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 30);
const RASCUNHO = qs.get('q') === 'rascunho';
const PI = Math.PI, D2R = PI / 180;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const col = hex => new THREE.Color(hex);

// curva por chaves [[t, v], ...], cúbica monotônica (do atlas 03)
function track(keys) {
  const n = keys.length, xs = keys.map(k => k[0]), ys = keys.map(k => k[1]);
  const d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const tau = 3 / Math.sqrt(s); m[i] = tau * a * d[i]; m[i + 1] = tau * b * d[i]; }
  }
  return t => {
    if (t <= xs[0]) return ys[0];
    if (t >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (t > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], u = (t - xs[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h * m[i + 1];
  };
}
// ruído 1D determinístico (tremulação do fogo)
const tremor = (t, s = 0) => 0.5 + 0.25 * Math.sin(t * 23.1 + s) + 0.15 * Math.sin(t * 41.7 + s * 2.3) + 0.1 * Math.sin(t * 67.3 + s * 4.1);

// ---------------------------------------------------------------- 2 · linha do tempo
const DUR = 5;
const T = { raio1: 0.42, quebra: 2.15, raio2: 3.05, solta: 3.35, nuvem: 4.62 };
const KEYS = [
  { id: '01-raio', t: 0.5, titulo: 'Raio ilumina o mergulho' },
  { id: '02-quebra', t: 2.3, titulo: 'A asa arrebenta' },
  { id: '03-nuvens', t: 4.75, titulo: 'Some nas nuvens' },
];

// ---------------------------------------------------------------- 3 · paleta (dark)
const C = {
  zen: '#020308', high: '#060914', mid: '#100f1c', low: '#3a1410', hor: '#8a2e12', glow: '#ff4a12', anti: '#05070f',
  deep: '#010205', glint: '#ff9a5a', path: '#ff3a0a',
  sh0: '#030306', sh1: '#0a0b11', midC: '#16161e', lit: '#3a2420', hi: '#6a3a28', rim: '#ff6a2a',
  flash: '#b8c8ff', fire: '#ff5a14',
  corpo: '#3a4033', faixa: '#c79a22', barriga: '#4a4c48', escuro: '#15161a', helice: '#1a1a1c',
};

// ---------------------------------------------------------------- 4 · renderer e câmera
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, W / H, 0.5, 60000);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.12;

// ---------------------------------------------------------------- 5 · GLSL comum: ruído e céu de tempestade
const GLSL_NOISE = /* glsl */`
float hash12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float hash13(vec3 p3){ p3=fract(p3*.1031); p3+=dot(p3,p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1.,0.)),u.x), mix(hash12(i+vec2(0.,1.)),hash12(i+vec2(1.,1.)),u.x), u.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }
float vnoise3(vec3 p){ vec3 i=floor(p), f=fract(p); vec3 u=f*f*(3.-2.*f);
  float a=hash13(i), b=hash13(i+vec3(1.,0.,0.)), c=hash13(i+vec3(0.,1.,0.)), d=hash13(i+vec3(1.,1.,0.));
  float e=hash13(i+vec3(0.,0.,1.)), f1=hash13(i+vec3(1.,0.,1.)), g=hash13(i+vec3(0.,1.,1.)), h=hash13(i+vec3(1.,1.,1.));
  return mix(mix(mix(a,b,u.x),mix(c,d,u.x),u.y), mix(mix(e,f1,u.x),mix(g,h,u.x),u.y), u.z); }
`;
const GLSL_SKY = /* glsl */`
uniform vec3 uSun, uFlashDir;
uniform float uFlash, uTime;
uniform vec3 cZen, cHigh, cMid, cLow, cHor, cGlow, cAnti, cFlash;
vec3 skyColor(vec3 d, float storm){
  float el = max(d.y, 0.0);
  float sd = dot(d, uSun);
  float toward = sd*0.5 + 0.5;
  vec3 c = mix(cHor, cLow, smoothstep(0.0, 0.06, el));
  c = mix(c, cMid, smoothstep(0.04, 0.2, el));
  c = mix(c, cHigh, smoothstep(0.18, 0.5, el));
  c = mix(c, cZen, smoothstep(0.45, 1.0, el));
  float anti = 1.0 - toward;
  c = mix(c, cAnti, anti*anti*0.85*(1.0 - smoothstep(0.0, 0.5, el)));
  float s = max(sd, 0.0);
  c += cGlow * (pow(s, 4.0)*0.30*(1.0 - smoothstep(0.0, 0.3, el)) + pow(s, 40.0)*0.45);
  if (storm > 0.0 && d.y > 0.0) {
    // teto de tempestade: massas escuras com o ventre aceso pelo brilho do horizonte
    vec2 q = d.xz / (d.y + 0.05);
    float n = fbm(q*0.55 + vec2(uTime*0.015, 0.0)) + 0.4*fbm(q*1.8 - vec2(0.0, uTime*0.03));
    float cover = smoothstep(0.45, 0.95, n) * smoothstep(0.015, 0.09, d.y) * storm;
    vec3 belly = mix(vec3(0.004, 0.004, 0.007), cLow*0.7, pow(toward, 3.0)*(1.0 - smoothstep(0.03, 0.35, el)));
    c = mix(c, belly, cover*0.92);
  }
  float fd = max(dot(d, uFlashDir), 0.0);
  c += cFlash * uFlash * (0.03 + 0.35*pow(fd, 6.0) + 1.5*pow(fd, 60.0));
  return c;
}
`;
const SUN = V3(-0.45, 0.035, -0.89).normalize();       // brilho de brasa no horizonte, à frente e à esquerda
const FLASH_DIR = V3(0.55, 0.12, -0.83).normalize();  // de onde vem o clarão dos raios
const skyU = {
  uSun: { value: SUN }, uFlashDir: { value: FLASH_DIR }, uFlash: { value: 0 }, uTime: { value: 0 },
  cZen: { value: col(C.zen) }, cHigh: { value: col(C.high) }, cMid: { value: col(C.mid) }, cLow: { value: col(C.low) },
  cHor: { value: col(C.hor) }, cGlow: { value: col(C.glow) }, cAnti: { value: col(C.anti) }, cFlash: { value: col(C.flash) },
};
const camU = { value: V3() };

// céu
const sky = new THREE.Mesh(new THREE.SphereGeometry(45000, 64, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, uniforms: skyU,
  vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: GLSL_NOISE + GLSL_SKY + `varying vec3 vD; void main(){ gl_FragColor = vec4(skyColor(normalize(vD), 1.0), 1.0); }`,
}));
sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

// mar agitado
const sea = new THREE.Mesh(new THREE.PlaneGeometry(90000, 90000).rotateX(-PI / 2), new THREE.ShaderMaterial({
  uniforms: { ...skyU, uCam: camU, cDeep: { value: col(C.deep) }, cGlint: { value: col(C.glint) }, cPath: { value: col(C.path) } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: GLSL_NOISE + GLSL_SKY + /* glsl */`
uniform vec3 uCam, cDeep, cGlint, cPath; varying vec3 vW;
float waveH(vec2 p){
  float h = fbm(p*vec2(0.018, 0.05) + vec2(uTime*0.05, 0.0));
  h += 0.5*vnoise(p*vec2(0.08, 0.22) + vec2(0.0, uTime*0.5));
  h += 0.25*vnoise(p*vec2(0.3, 0.7) - vec2(uTime*0.7, 0.0));
  return h;
}
void main(){
  vec3 toC = uCam - vW; float dist = length(toC); vec3 V = toC/dist;
  float e = max(0.6, dist*0.0025);
  float h0 = waveH(vW.xz), hx = waveH(vW.xz + vec2(e, 0.)), hz = waveH(vW.xz + vec2(0., e));
  float amp = 2.2;
  vec3 N = normalize(vec3(-(hx-h0)/e*amp, 1.0, -(hz-h0)/e*amp));
  N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(1500., 12000., dist)*0.8));
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  float fres = 0.04 + 0.96*pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 c = mix(cDeep, skyColor(R, 0.6), clamp(fres, 0.0, 1.0));
  float sr = max(dot(R, uSun), 0.0);
  c += cPath * pow(sr, 10.0) * 0.18 + cGlint * pow(sr, 200.0) * 0.9;
  // espuma das cristas
  float foam = smoothstep(0.86, 1.0, h0 + 0.25*vnoise(vW.xz*0.6)) * smoothstep(2500., 300., dist);
  c += vec3(0.012, 0.014, 0.018) * foam * (1.0 + uFlash*2.0);
  vec3 hd = normalize(vec3(-V.x, 0.01, -V.z));
  c = mix(c, skyColor(hd, 0.0), smoothstep(2500., 26000., dist));
  gl_FragColor = vec4(c, 1.0);
}`,
}));
sea.frustumCulled = false; scene.add(sea);

// ---------------------------------------------------------------- 6 · voo (trajeto integrado uma vez, lido por interpolação)
const PITCH = track([[-4, -22], [0, -30], [T.quebra, -40], [3.4, -52], [5.6, -66]]);
const SPEED = track([[-4, 68], [0, 76], [T.quebra, 82], [5.6, 100]]);
const ROLL = track([[-4, 0.1], [0, 0.45], [T.quebra, 1.5], [T.quebra + 0.5, 2.7], [5.6, 8.6]]);
const YAW = t => -0.05 * t;
const _e = new THREE.Euler(), _q = new THREE.Quaternion();
function rumo(t, out = new THREE.Quaternion()) { return out.setFromEuler(_e.set(PITCH(t) * D2R, YAW(t), 0, 'YXZ')); }
function atitude(t, out = new THREE.Quaternion()) {
  const sacode = 1.6 * Math.sin(t * 9.3) + 0.8 * Math.sin(t * 17.1) + 2.2 * baque(t, T.quebra, 1, 7, 5);
  return out.setFromEuler(_e.set((PITCH(t) + sacode) * D2R, YAW(t), ROLL(t) + 0.04 * Math.sin(t * 13.7), 'YXZ'));
}
const T0 = -4, DTI = 1 / 240, NI = Math.ceil((DUR + 0.8 - T0) / DTI) + 2;
const TRAJ = new Float32Array(NI * 3);
{
  const p = V3(0, 1080, 0), d = V3();
  for (let i = 0; i < NI; i++) {
    TRAJ.set([p.x, p.y, p.z], i * 3);
    const t = T0 + i * DTI;
    d.set(0, 0, -1).applyQuaternion(rumo(t, _q)).multiplyScalar(SPEED(t) * DTI);
    p.add(d);
  }
}
function posAviao(t, out = V3()) {
  const f = cl((t - T0) / DTI, 0, NI - 1.001), i = Math.floor(f), k = f - i;
  return out.set(mix(TRAJ[i * 3], TRAJ[i * 3 + 3], k), mix(TRAJ[i * 3 + 1], TRAJ[i * 3 + 4], k), mix(TRAJ[i * 3 + 2], TRAJ[i * 3 + 5], k));
}
function velAviao(t, out = V3()) { return out.set(0, 0, -1).applyQuaternion(rumo(t, _q)).multiplyScalar(SPEED(t)); }
const _qa = new THREE.Quaternion();
function pontoDoAviao(t, local, out = V3()) { return out.copy(local).applyQuaternion(atitude(t, _qa)).add(posAviao(t)); }

// ---------------------------------------------------------------- 7 · câmera de perseguição (solta o avião no fim)
const _yaw = new THREE.Quaternion(), _cp = V3(), _ct = V3(), _m = new THREE.Matrix4();
function perseguir(t, out = V3()) {
  _yaw.setFromEuler(_e.set(0, YAW(t), 0));
  const off = V3(mix(-13, -11, ss(t, 0, 3)), mix(8, 6.5, ss(t, 0, 3)), mix(27, 23, ss(t, 0, 3))).applyQuaternion(_yaw);
  return out.copy(posAviao(t)).add(off);
}
const VSOLTA = V3();
{ const a = perseguir(T.solta - 0.01, V3()), b = perseguir(T.solta + 0.01, V3()); VSOLTA.subVectors(b, a).divideScalar(0.02); }
const PSOLTA = perseguir(T.solta, V3());
function cameraEm(t, cam) {
  let pos;
  if (t <= T.solta) pos = perseguir(t, _cp);
  else { const tau = 0.45, s = t - T.solta; pos = _cp.copy(PSOLTA).addScaledVector(VSOLTA, tau * (1 - Math.exp(-s / tau))); }
  const sh = 0.55 * Math.abs(baque(t, T.quebra, 1, 6, 4)) + 0.15 * Math.abs(baque(t, T.raio2, 1, 5, 6));
  pos = V3(pos.x + Math.sin(t * 53) * sh, pos.y + Math.sin(t * 41 + 1) * sh, pos.z + Math.sin(t * 37 + 2) * sh * 0.5);
  // mira: um pouco abaixo e à frente do avião; depois da soltura, a mira vai para o próprio avião, que se afasta
  _yaw.setFromEuler(_e.set(0, YAW(t), 0));
  const frente = posAviao(t, V3()).add(V3(0, -3.5, -8).applyQuaternion(_yaw));
  const mira = frente.lerp(posAviao(t, V3()), ss(t, T.solta, T.solta + 0.9));
  cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(mira);
  cam.rotateZ(-0.11 + 0.035 * Math.sin(t * 1.7) - 0.05 * ss(t, T.solta, DUR));   // holandês leve
  cam.updateMatrixWorld(true);
  return cam;
}

// ---------------------------------------------------------------- 8 · avião (modelo procedural, adaptado do atlas 03)
// eixos locais: nariz para -z, para cima +y, asa direita +x. Envergadura ~11 m.
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function sujeira(g, w, h, seed, amt = 16) {
  const r = mulberry32(seed), img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
}
function fuligem(g, x, y, rx, ry, a = 0.85) {
  const gr = g.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
  gr.addColorStop(0, `rgba(8,7,6,${a})`); gr.addColorStop(0.55, `rgba(15,12,10,${a * 0.5})`); gr.addColorStop(1, 'rgba(15,12,10,0)');
  g.save(); g.translate(x, y); g.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); g.translate(-x, -y);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, Math.max(rx, ry), 0, 2 * PI); g.fill(); g.restore();
}
const WING_B = 5.6, WING_C = 2.3, WING_ZC = -1.35, WING_Y = -0.32, DIHEDRAL = 0.07, CORTE = 3.7;
// asa elíptica entre x0 e x1 (para a ponta direita sair inteira no estouro)
function asa(b, c0, thick, bevel, x0 = -b, x1 = b) {
  const s = new THREE.Shape(), N = 40;
  const le = x => -c0 * 0.42 * Math.sqrt(Math.max(0.0004, 1 - (x / b) ** 2));
  const te = x => c0 * 0.58 * Math.sqrt(Math.max(0.0004, 1 - (x / b) ** 2));
  const X = i => x0 + (x1 - x0) * (0.5 - 0.5 * Math.cos(PI * i / N));
  for (let i = 0; i <= N; i++) i === 0 ? s.moveTo(X(i), le(X(i))) : s.lineTo(X(i), le(X(i)));
  for (let i = N; i >= 0; i--) s.lineTo(X(i), te(X(i)));
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 });
  g.rotateX(PI / 2); g.translate(0, thick / 2, 0);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + b) / (2 * b), 1 - (p.getZ(i) + c0 * 0.42) / c0);
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + Math.abs(p.getX(i)) * DIHEDRAL);
  g.computeVertexNormals();
  return g;
}
const texAsa = canvasTex(2048, 512, (g, w, h) => {
  const X = x => (x + WING_B) / (2 * WING_B) * w, Y = z => (z + WING_C * 0.42) / WING_C * h;
  g.fillStyle = C.corpo; g.fillRect(0, 0, w, h);
  g.fillStyle = C.faixa; g.fillRect(X(-4.9), 0, X(-4.6) - X(-4.9), h); g.fillRect(X(4.6), 0, X(4.9) - X(4.6), h);
  g.strokeStyle = 'rgba(10,10,8,0.35)'; g.lineWidth = 3;
  for (const sx of [-1, 1]) for (const xs of [1.2, 2.3, 3.4, 4.3]) { g.beginPath(); g.moveTo(X(sx * xs), 0); g.lineTo(X(sx * xs), h); g.stroke(); }
  g.beginPath(); g.moveTo(0, Y(0.15)); g.lineTo(w, Y(0.15)); g.stroke();
  // estrela genérica clara (sem insígnia real)
  for (const sx of [-1, 1]) {
    const cx = X(sx * 3.0), cy = Y(0.1), r = 0.034 * w;
    g.fillStyle = '#d8d4c4'; g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * (w / h) * (WING_C / (2 * WING_B))); }
    g.fill();
  }
  // fuligem: raiz da asa direita (onde o fogo pega) e respingos de óleo
  fuligem(g, X(1.4), Y(0.2), 0.3 * w, 0.9 * h, 0.9); fuligem(g, X(-1.0), Y(0.4), 0.12 * w, 0.6 * h, 0.6);
  fuligem(g, X(3.3), Y(0.5), 0.1 * w, 0.7 * h, 0.7);
  sujeira(g, w, h, 11, 22);
});
const texFus = canvasTex(1024, 1024, (g, w, h) => {
  const V = v => (1 - v) * h;
  g.fillStyle = C.corpo; g.fillRect(0, 0, w, h);
  const gb = g.createLinearGradient(0, 0, w, 0);
  gb.addColorStop(0, 'rgba(90,92,88,0.5)'); gb.addColorStop(0.22, 'rgba(0,0,0,0)'); gb.addColorStop(0.78, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(90,92,88,0.5)');
  g.fillStyle = gb; g.fillRect(0, 0, w, h);
  g.fillStyle = C.escuro; g.fillRect(0, V(0.2), w, h - V(0.2));               // capô
  g.fillStyle = C.faixa; g.fillRect(0, V(0.72), w, V(0.68) - V(0.72));         // faixa amarela na cauda
  g.strokeStyle = 'rgba(8,8,6,0.4)'; g.lineWidth = 3;
  for (const v of [0.235, 0.42, 0.62, 0.8]) { g.beginPath(); g.moveTo(0, V(v)); g.lineTo(w, V(v)); g.stroke(); }
  g.fillStyle = '#d8d4c4'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center';
  for (const u of [0.25, 0.75]) { g.save(); g.translate(u * w, V(0.56)); g.rotate(u < 0.5 ? PI / 2 : -PI / 2); g.fillText('07', 0, 40); g.restore(); }
  // fuligem do motor em chamas, escorrendo para trás
  for (const u of [0.18, 0.32, 0.5, 0.68, 0.82]) fuligem(g, u * w, V(0.3), 0.1 * w, 0.22 * h, 0.95);
  fuligem(g, 0.5 * w, V(0.15), 0.6 * w, 0.12 * h, 0.9);
  sujeira(g, w, h, 12, 20);
});
const matMetal = (map, extra = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.62, metalness: 0.35, ...extra });
const raioFus = s => s < 0.045 ? 0.32 + 0.27 * Math.sqrt(s / 0.045) : s < 0.36 ? 0.59 + 0.1 * Math.sin((s - 0.045) / 0.315 * PI / 2) : 0.69 * (1 - Math.pow((s - 0.36) / 0.64, 1.55) * 0.8);
const aviao = new THREE.Group(); scene.add(aviao);
{
  const prof = []; for (let j = 0; j < 48; j++) { const s = j / 47; prof.push(new THREE.Vector2(Math.max(0.001, raioFus(s)), -4.7 + 9.4 * s)); }
  const fg = new THREE.LatheGeometry(prof, 56); fg.rotateX(PI / 2);
  { const p = fg.attributes.position; for (let i = 0; i < p.count; i++) { const s = (p.getZ(i) + 4.7) / 9.4; p.setX(i, p.getX(i) * 0.93); if (s > 0.36) p.setY(i, p.getY(i) + Math.pow((s - 0.36) / 0.64, 2) * 0.32); } fg.computeVertexNormals(); }
  aviao.add(new THREE.Mesh(fg, matMetal(texFus)));
  const mAsa = matMetal(texAsa);
  const wm = new THREE.Mesh(asa(WING_B, WING_C, 0.16, 0.05, -WING_B, CORTE), mAsa); wm.position.set(0, WING_Y, WING_ZC); aviao.add(wm);
  const tm = new THREE.Mesh(asa(1.95, 1.05, 0.1, 0.03), matMetal(null, { color: col(C.corpo) })); tm.position.set(0, 0.36, 4.0); aviao.add(tm);
  const fs = new THREE.Shape();
  fs.moveTo(3.25, 0.25); fs.quadraticCurveTo(3.95, 0.45, 4.2, 1.45); fs.quadraticCurveTo(4.4, 1.85, 4.7, 1.62); fs.quadraticCurveTo(4.92, 1.2, 4.86, 0.2); fs.lineTo(3.25, 0.25);
  const fgeo = new THREE.ExtrudeGeometry(fs, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 16 });
  fgeo.rotateY(-PI / 2); fgeo.translate(0.05, 0.12, 0); fgeo.computeVertexNormals();
  aviao.add(new THREE.Mesh(fgeo, matMetal(null, { color: col(C.corpo) })));
  const sp = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.75, 32).rotateX(-PI / 2), matMetal(null, { color: col(C.faixa), roughness: 0.4 })); sp.position.set(0, 0, -5.02); aviao.add(sp);
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.18, 8), matMetal(null, { color: col('#2a2522') })); e.rotation.z = PI / 2; e.position.set(sx * 0.6, 0.18, -3.75 + i * 0.22); aviao.add(e); }
  const rad = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.9, 6, 12), matMetal(null, { color: col(C.barriga) })); rad.rotation.x = PI / 2; rad.scale.set(1.3, 1, 0.7); rad.position.set(0.95, WING_Y - 0.2, -1.1); aviao.add(rad);
  // cabine fechada de vidro escuro, com o reflexo do fogo
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 16, 0, 2 * PI, 0, PI / 2), new THREE.MeshPhysicalMaterial({ color: col('#0b0e14'), roughness: 0.08, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 }));
  cab.scale.set(0.95, 0.75, 2.1); cab.position.set(0, 0.55, -0.5); aviao.add(cab);
  for (const z of [-1.0, -0.5, 0.0]) { const arco = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 6, 24, PI), matMetal(null, { color: col(C.escuro) })); arco.scale.set(0.95, 0.75, 1); arco.position.set(0, 0.55, z); aviao.add(arco); }
}
// ponta da asa direita: presa ao avião até o estouro, depois vira destroço
const ponta = new THREE.Mesh(asa(WING_B, WING_C, 0.16, 0.05, CORTE, WING_B), matMetal(texAsa)); scene.add(ponta);
// hélice girando devagar (motor morrendo): disco com pás no shader
const helice = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { uAng: { value: 0 }, uC: { value: col(C.helice) }, uTip: { value: col(C.faixa) } },
  vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uAng; uniform vec3 uC, uTip; varying vec2 vP;
    void main(){ float r = length(vP)/1.5; float a = atan(vP.y, vP.x) - uAng;
      float pa = pow(abs(cos(1.5*a)), 60.0);
      float al = (0.05 + pa*0.9) * smoothstep(0.17, 0.22, r) * (1.0 - smoothstep(0.96, 1.0, r));
      gl_FragColor = vec4(mix(uC, uTip, smoothstep(0.86, 0.9, r)) * 0.25, al); }`,
}));
helice.position.set(0, 0, -4.82); aviao.add(helice);

// destroços que saem no estouro da asa
const rngD = mulberry32(41);
const DESTROCOS = Array.from({ length: 14 }, (_, i) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.2 + rngD() * 0.7, 0.03 + rngD() * 0.05, 0.15 + rngD() * 0.5), matMetal(null, { color: col(i % 3 ? C.corpo : C.escuro) }));
  scene.add(m);
  return { m, v: V3(rngD() - 0.5, rngD() * 0.8 - 0.1, rngD() - 0.5).normalize().multiplyScalar(10 + rngD() * 22), eixo: V3(rngD() - 0.5, rngD() - 0.5, rngD() - 0.5).normalize(), giro: 8 + rngD() * 20 };
});
const LOCAL_PONTA = V3(CORTE + 0.2, WING_Y + CORTE * DIHEDRAL, WING_ZC + 0.1);
const LOCAL_MOTOR = V3(0, 0.25, -3.4), LOCAL_ASA = V3(2.2, WING_Y + 0.25, -1.0), LOCAL_RASGO = V3(CORTE, WING_Y + 0.28, -1.2);

// ---------------------------------------------------------------- 9 · luzes
const hemi = new THREE.HemisphereLight(col('#1e2a44'), col('#0a0705'), 0.55); scene.add(hemi);
const chave = new THREE.DirectionalLight(col('#ff7a40'), 0.9); scene.add(chave, chave.target);
const lua = new THREE.DirectionalLight(col('#8ea4d8'), 0.45); scene.add(lua, lua.target);
const clarao = new THREE.DirectionalLight(col(C.flash), 0); scene.add(clarao, clarao.target);
const fogoLuz = new THREE.PointLight(col('#ff6a1c'), 0, 0, 2); scene.add(fogoLuz);
const fogoLuz2 = new THREE.PointLight(col('#ff5a10'), 0, 0, 2); scene.add(fogoLuz2);

// ---------------------------------------------------------------- 10 · nuvens de tempestade (bolhas instanciadas, do atlas 03)
const NUVEM = posAviao(T.nuvem).y + 12;         // topo do tapete de nuvens: o avião fura aqui
const puffs = [];
const amostras = [];
{ const cam = new THREE.PerspectiveCamera(); for (let t = -0.3; t <= DUR + 0.3; t += 0.05) { amostras.push(cameraEm(t, cam).position.clone()); if (t < 4.3) amostras.push(posAviao(t).clone()); } }
const livre = (x, y, z, r, margem) => amostras.every(p => (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 > (r + margem) ** 2);
function nuvem(cx, base, cz, R, Hn, rng, perto, margem = 14) {
  const lista = [], n = Math.round((perto ? 38 : 18) + rng() * (perto ? 22 : 10));
  const topo = base + Hn, centro = [cx, base + Hn * 0.42, cz];
  for (let i = 0; i < n; i++) {
    const h = Math.pow(rng(), 0.85), anel = (1 - h * 0.5) * R, ang = rng() * 2 * PI, rr = Math.sqrt(rng()) * anel * 0.72;
    const pr = (0.26 + rng() * 0.26) * R * (1 - h * 0.4);
    lista.push({ x: cx + Math.cos(ang) * rr, y: base + h * Math.max(0, Hn - pr * 0.7) + pr * 0.35, z: cz + Math.sin(ang) * rr, r: pr });
  }
  for (let i = 0; i < 3; i++) lista.push({ x: cx + (rng() - 0.5) * R * 0.5, y: base + R * 0.3, z: cz + (rng() - 0.5) * R * 0.5, r: R * 0.62 });
  if (margem > 0 && !lista.every(p => livre(p.x, p.y, p.z, p.r * 1.1, margem))) return false;
  const seed = rng() * 100;
  for (const p of lista) puffs.push({ ...p, cx: centro[0], cy: centro[1], cz: centro[2], base, topo, seed, perto });
  return true;
}
{
  const rng = mulberry32(5), fim = posAviao(T.nuvem);
  // tapete logo abaixo da rota final (inclusive bem onde o avião fura)
  nuvem(fim.x, NUVEM - 125, fim.z, 72, 128, rng, true, 0);
  for (let t = 2.6; t < 5.8; t += 0.09) {
    const p = posAviao(t), R = 34 + rng() * 48;
    nuvem(p.x + (rng() - 0.5) * 700, NUVEM - 105 - rng() * 30, p.z - 40 - rng() * 420, R, R * (0.9 + rng() * 0.7), rng, true, 12);
  }
  // torres de tempestade dos dois lados do mergulho
  for (let i = 0; i < 16; i++) {
    const t = rng() * 4.2, p = posAviao(t), lado = rng() < 0.45 ? -1 : 1, R = 60 + rng() * 90;
    nuvem(p.x + lado * (320 + rng() * 700), NUVEM - 120, p.z - 300 - rng() * 1200, R, R * (2.2 + rng() * 2.4), rng, true, 60);
  }
  // campo distante do tapete, com buracos onde o mar aparece
  for (let i = 0; i < 160; i++) {
    const a = -PI / 2 + (rng() - 0.5) * PI * 1.6, d = 700 + rng() * 4200, R = 80 + rng() * 200;
    nuvem(fim.x + Math.cos(a) * d, NUVEM - 150 - rng() * 70, fim.z + Math.sin(a) * d, R, R * (0.5 + rng() * 0.5), rng, false, 0);
  }
  // a parede do horizonte
  for (let i = 0; i < 46; i++) {
    const a = -PI / 2 + (rng() - 0.5) * PI * 1.5, d = 9500 + rng() * 9000, R = 500 + rng() * 900;
    nuvem(Math.cos(a) * d, 150 + rng() * 500, Math.sin(a) * d, R, R * (1.0 + rng() * 1.8), rng, false, 0);
  }
}
const nuvemU = { ...skyU, uCam: camU, uFogo: { value: V3() }, uFogoK: { value: 0 },
  cSh0: { value: col(C.sh0) }, cSh1: { value: col(C.sh1) }, cMidC: { value: col(C.midC) }, cLit: { value: col(C.lit) }, cHi: { value: col(C.hi) }, cRim: { value: col(C.rim) }, cFire: { value: col(C.fire) } };
function malhaNuvem(lista, detalhe) {
  const geo = new THREE.IcosahedronGeometry(1, detalhe), n = lista.length;
  const aC = new Float32Array(n * 3), aI = new Float32Array(n * 4);
  lista.forEach((p, i) => { aC.set([p.cx, p.cy, p.cz], i * 3); aI.set([p.r, p.base, p.seed, p.topo], i * 4); });
  geo.setAttribute('aCenter', new THREE.InstancedBufferAttribute(aC, 3));
  geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(aI, 4));
  const mat = new THREE.ShaderMaterial({
    uniforms: nuvemU,
    vertexShader: GLSL_NOISE + /* glsl */`
      attribute vec3 aCenter; attribute vec4 aInfo;
      varying vec3 vW; varying vec3 vN; varying float vH; varying float vCrease;
      void main(){
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        float sc = length(instanceMatrix[0].xyz); vec3 pn = normalize(position); vec3 p = wp.xyz;
        float n1 = vnoise3(p*(2.4/sc) + aInfo.z), n2 = vnoise3(p*(6.0/sc) + aInfo.z*1.7);
        p += pn*((n1 - 0.5)*0.2 + (n2 - 0.5)*0.07)*sc;
        if (p.y < aInfo.y) p.y = aInfo.y + (p.y - aInfo.y)*0.1;
        vec3 cn = normalize(p - aCenter);
        vN = normalize(mix(pn, cn, 0.5)); vCrease = 1.0 - max(dot(pn, cn), 0.0);
        vW = p; vH = clamp((p.y - aInfo.y)/max(aInfo.w - aInfo.y, 1.0), 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: GLSL_NOISE + GLSL_SKY + /* glsl */`
      uniform vec3 uCam, uFogo, cSh0, cSh1, cMidC, cLit, cHi, cRim, cFire; uniform float uFogoK;
      varying vec3 vW; varying vec3 vN; varying float vH; varying float vCrease;
      void main(){
        vec3 N = normalize(vN), V = normalize(uCam - vW);
        vec3 key = normalize(vec3(uSun.x, 0.35, uSun.z));
        float w = (dot(N, key)*0.5 + 0.5)*0.75 + vH*0.2 - 0.12 - vCrease*0.25;
        vec3 c = mix(cSh0, cSh1, smoothstep(0.05, 0.3, w));
        c = mix(c, cMidC, smoothstep(0.42, 0.52, w));
        c = mix(c, cLit, smoothstep(0.56, 0.66, w));
        c = mix(c, cHi, smoothstep(0.82, 0.95, w));
        c *= 0.85 + 0.3*vnoise3(vW*0.03);
        float rim = pow(1.0 - max(dot(N, V), 0.0), 5.0);
        c += cRim * rim * pow(max(dot(-V, uSun), 0.0), 4.0) * 0.5;
        // clarão do raio: acende o lado virado para ele e um pouco do miolo
        c += cFlash * uFlash * (0.01 + 0.09*max(dot(N, uFlashDir), 0.0) + 0.06*rim);
        // o fogo do avião acende as nuvens por perto (e por dentro, quando ele fura o tapete)
        float df = length(vW - uFogo);
        c += cFire * uFogoK * (2.5*exp(-df/16.0) + 0.15*exp(-df/60.0)) * (0.6 + 0.4*max(dot(N, normalize(uFogo - vW)), 0.0));
        float dist = length(uCam - vW);
        vec3 vd = normalize(vW - uCam); vd.y = max(vd.y*0.4, 0.012); vd = normalize(vd);
        c = mix(c, skyColor(vd, 0.0), (1.0 - exp(-dist/9000.0))*0.9);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, n), m = new THREE.Matrix4();
  lista.forEach((p, i) => { m.makeScale(p.r, p.r, p.r).setPosition(p.x, p.y, p.z); mesh.setMatrixAt(i, m); });
  mesh.frustumCulled = false; return mesh;
}
scene.add(malhaNuvem(puffs.filter(p => p.perto), RASCUNHO ? 2 : 3), malhaNuvem(puffs.filter(p => !p.perto), 1));

// ---------------------------------------------------------------- 11 · costa e cidade acesa ao longe
const costa = x => -6200 + 700 * Math.sin(x / 1500) + 300 * Math.sin(x / 520 + 1.3);
{
  const g = new THREE.PlaneGeometry(40000, 20000, 160, 1).rotateX(-PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) > 0 ? costa(x) : costa(x) - 20000); p.setY(i, 2); }
  const terra = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { ...skyU, uCam: camU },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_NOISE + GLSL_SKY + `uniform vec3 uCam; varying vec3 vW; void main(){
      float dist = length(uCam - vW); vec3 V = normalize(vW - uCam);
      vec3 c = vec3(0.006, 0.006, 0.008) * (0.7 + 0.6*vnoise(vW.xz*0.004)) + cFlash*uFlash*0.02;
      c = mix(c, skyColor(normalize(vec3(V.x, 0.01, V.z)), 0.0), smoothstep(3000., 30000., dist)*0.8);
      gl_FragColor = vec4(c, 1.0); }`,
  }));
  terra.frustumCulled = false; scene.add(terra);
}
function malhaBrilho(max) {
  const g = new THREE.InstancedBufferGeometry(), base = new THREE.PlaneGeometry(2, 2);
  g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
  const P = new Float32Array(max * 3), D = new Float32Array(max * 4), K = new Float32Array(max * 3);
  g.setAttribute('iPos', new THREE.InstancedBufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('iDat', new THREE.InstancedBufferAttribute(D, 4).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('iCor', new THREE.InstancedBufferAttribute(K, 3).setUsage(THREE.DynamicDrawUsage));
  g.instanceCount = 0;
  return { g, P, D, K };
}
const VS_PART = /* glsl */`
  attribute vec3 iPos; attribute vec4 iDat; attribute vec3 iCor;
  varying vec2 vUv; varying vec4 vDat; varying vec3 vCor; varying float vDist;
  void main(){
    vUv = uv; vDat = iDat; vCor = iCor;
    vec4 mv = viewMatrix * vec4(iPos, 1.0);
    float a = iDat.z * 6.2831853; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
    mv.xy += R * position.xy * iDat.x;
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
// luzes da cidade: pontos aditivos que tremem com o ar
const CIDADE = (() => {
  const rng = mulberry32(77), lista = [];
  for (let i = 0; i < 2600; i++) {
    const x = (rng() - 0.5) * 16000, z = costa(x) - Math.pow(rng(), 1.6) * 3500, quente = rng() < 0.75;
    lista.push({ x, z, s: 4 + rng() * 9, c: quente ? [1.0, 0.62 + rng() * 0.2, 0.3] : [0.75, 0.85, 1.0], k: 0.5 + rng() * 1.2, seed: rng() });
  }
  for (let i = 0; i < 7; i++) { const x = (rng() - 0.5) * 9000; lista.push({ x, z: costa(x) - 300 - rng() * 1500, s: 70 + rng() * 80, c: [1.0, 0.35, 0.08], k: 2.5, seed: rng(), fogo: true }); }
  const b = malhaBrilho(lista.length);
  lista.forEach((l, i) => { b.P.set([l.x, 6, l.z], i * 3); b.D.set([l.s, 0, l.seed, l.k], i * 4); b.K.set(l.c, i * 3); });
  b.g.instanceCount = lista.length;
  const mesh = new THREE.Mesh(b.g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: skyU.uTime },
    vertexShader: VS_PART,
    fragmentShader: `uniform float uTime; varying vec2 vUv; varying vec4 vDat; varying vec3 vCor; varying float vDist;
      void main(){ float r = length(vUv*2.0 - 1.0); float a = exp(-r*r*7.0) + 0.25*exp(-r*r*1.6);
        float tw = 0.75 + 0.25*sin(uTime*(3.0 + vDat.z*9.0) + vDat.z*80.0);
        gl_FragColor = vec4(vCor * a * vDat.w * tw * 1.6, 1.0); }`,
  }));
  mesh.frustumCulled = false; scene.add(mesh); return mesh;
})();

// ---------------------------------------------------------------- 12 · fumaça, fogo, brasas e faíscas (partículas puras do tempo)
const MAXF = 1400, MAXG = 900;
const FUMACA = malhaBrilho(MAXF), FOGO = malhaBrilho(MAXG);
const matFumaca = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { uFlash: skyU.uFlash, cFlash: skyU.cFlash },
  vertexShader: VS_PART,
  fragmentShader: GLSL_NOISE + `uniform float uFlash; uniform vec3 cFlash; varying vec2 vUv; varying vec4 vDat; varying vec3 vCor; varying float vDist;
    void main(){ vec2 p = vUv*2.0 - 1.0;
      float n = vnoise(p*2.3 + vDat.z*40.0)*0.6 + vnoise(p*5.1 + vDat.z*13.0)*0.4;
      float r = length(p) + (n - 0.5)*0.6;
      float a = smoothstep(1.0, 0.2, r) * vDat.w * smoothstep(2.5, 9.0, vDist);
      float age = vDat.y;
      vec3 c = vCor * (0.7 + 0.6*n);
      c += vec3(1.0, 0.3, 0.05) * 0.5 * (1.0 - smoothstep(0.0, 0.06, age)) * max(1.0 - r, 0.0);   // miolo aceso pelo fogo
      c += cFlash * uFlash * 0.03;
      gl_FragColor = vec4(c, a); }`,
});
const matFogo = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {},
  vertexShader: VS_PART,
  fragmentShader: GLSL_NOISE + `varying vec2 vUv; varying vec4 vDat; varying vec3 vCor; varying float vDist;
    void main(){ vec2 p = vUv*2.0 - 1.0;
      float n = vnoise(p*3.0 + vDat.z*31.0);
      float r = length(p) + (n - 0.5)*0.5*step(0.5, vCor.x);
      float a = smoothstep(1.0, 0.0, r); a *= a;
      float age = vDat.y;
      vec3 c = mix(vec3(1.0, 0.8, 0.5)*3.2, vec3(1.0, 0.3, 0.04)*1.5, smoothstep(0.0, 0.3, age));
      c = mix(c, vec3(0.5, 0.06, 0.01)*0.6, smoothstep(0.35, 0.95, age));
      gl_FragColor = vec4(c * a * vDat.w * smoothstep(1.0, 4.0, vDist), 1.0); }`,
});
const meshFumaca = new THREE.Mesh(FUMACA.g, matFumaca), meshFogo = new THREE.Mesh(FOGO.g, matFogo);
meshFumaca.frustumCulled = meshFogo.frustumCulled = false; meshFumaca.renderOrder = 2; meshFogo.renderOrder = 3;
scene.add(meshFumaca, meshFogo);

const VENTO = V3(7, 0, 2), _a = V3(), _v = V3(), _pp = V3();
const hashf = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// onde está, no instante t, uma partícula soltada no instante te por um ponto do avião
function particula(te, t, local, tau, sobe, i, s, out) {
  const a = t - te;
  pontoDoAviao(te, local, out);
  velAviao(te, _v);
  out.addScaledVector(_v, tau * (1 - Math.exp(-a / tau)));
  out.addScaledVector(VENTO, a);
  out.y += sobe * a * a * 0.5;
  const tw = a * 1.7;
  out.x += (hashf(i, s) - 0.5) * 3.0 * tw + Math.sin(a * 2.1 + i) * 0.6 * tw;
  out.y += (hashf(i, s + 1) - 0.5) * 2.0 * tw;
  out.z += (hashf(i, s + 2) - 0.5) * 3.0 * tw;
  return out;
}
const fumacaBuf = [];
function atualizarParticulas(t) {
  fumacaBuf.length = 0;
  let nf = 0;
  const fogo = (p, size, age, seed, k, cor = 1) => { if (nf >= MAXG) return; FOGO.P.set([p.x, p.y, p.z], nf * 3); FOGO.D.set([size, age, seed, k], nf * 4); FOGO.K.set([cor, 0, 0], nf * 3); nf++; };
  // emissores contínuos: [local, início, passo, vida da fumaça, tamanho, opacidade, vida do fogo]
  const EMI = [
    { local: LOCAL_MOTOR, ini: -3.6, dt: 1 / 80, vida: 3.2, tam: 1.0, cres: 6.5, op: 0.85, fogoVida: 0.28, fogoTam: 0.9, s: 1, cor: [0.05, 0.048, 0.05] },
    { local: LOCAL_ASA, ini: -1.8, dt: 1 / 70, vida: 2.6, tam: 0.8, cres: 5.0, op: 0.7, fogoVida: 0.18, fogoTam: 0.6, s: 2, cor: [0.07, 0.066, 0.068] },
    { local: LOCAL_RASGO, ini: T.quebra, dt: 1 / 70, vida: 2.2, tam: 1.0, cres: 6.0, op: 0.8, fogoVida: 0.3, fogoTam: 1.1, s: 3, cor: [0.04, 0.038, 0.04] },
  ];
  for (const e of EMI) {
    const k0 = Math.ceil((Math.max(e.ini, t - e.vida)) / e.dt), k1 = Math.floor(t / e.dt);
    for (let k = k0; k <= k1; k++) {
      const te = k * e.dt; if (te < e.ini) continue;
      const a = t - te, u = a / e.vida;
      const p = particula(te, t, e.local, 0.11, 2.2, k, e.s, V3());
      const entra = ss(te, e.ini, e.ini + 0.25);
      const op = e.op * entra * ss(a, 0, 0.06) * (1 - ss(u, 0.5, 1.0));
      fumacaBuf.push({ p, size: e.tam + e.cres * Math.sqrt(a), age: u, seed: hashf(k, e.s + 9), op, cor: e.cor });
      if (a < e.fogoVida) {
        const fu = a / e.fogoVida;
        fogo(p, e.fogoTam * (0.7 + 1.4 * fu) * (0.8 + 0.4 * hashf(k, e.s + 4)), fu, hashf(k, e.s + 5), entra * (0.9 + 0.4 * tremor(te * 3, e.s)));
      }
    }
    // labareda presa ao avião (o miolo que não se solta)
    if (t > e.ini) for (let j = 0; j < 6; j++) {
      const off = V3((hashf(j, e.s) - 0.5) * 0.8, (hashf(j, e.s + 1) - 0.2) * 0.6, j * 0.5);
      fogo(pontoDoAviao(t, _pp.copy(e.local).add(off), V3()), (1.3 - j * 0.12) * e.fogoTam * (0.7 + 0.5 * tremor(t * 2, j + e.s)), 0.08 + j * 0.06, hashf(Math.floor(t * 30), j + e.s), ss(t, e.ini, e.ini + 0.2) * 0.8);
    }
  }
  // brasas: pontinhos que se soltam do motor e da asa e duram mais que o fogo
  for (const [loc, ini, s] of [[LOCAL_MOTOR, -2, 11], [LOCAL_RASGO, T.quebra, 12]]) {
    const dt = 1 / 45, k0 = Math.ceil(Math.max(ini, t - 1.4) / dt), k1 = Math.floor(t / dt);
    for (let k = k0; k <= k1; k++) {
      const te = k * dt, a = t - te;
      const p = particula(te, t, loc, 0.25, -4, k, s, V3());
      p.x += (hashf(k, s + 7) - 0.5) * 6 * a; p.z += (hashf(k, s + 8) - 0.5) * 6 * a;
      fogo(p, 0.12 + 0.12 * hashf(k, s), cl(a / 1.4) * 0.6, hashf(k, s + 3), (1 - a / 1.4) * (0.8 + 1.5 * tremor(a * 4, k)), 0);
    }
  }
  // o estouro da asa: bola de fogo e faíscas
  if (t >= T.quebra) {
    const a = t - T.quebra, centro = pontoDoAviao(T.quebra, LOCAL_RASGO, V3());
    velAviao(T.quebra, _v);
    for (let i = 0; i < 44; i++) {
      const vida = 0.5 + 0.5 * hashf(i, 21); if (a > vida) continue;
      const dir = V3(hashf(i, 22) - 0.5, hashf(i, 23) - 0.5, hashf(i, 24) - 0.5).normalize();
      const p = centro.clone().addScaledVector(_v, 0.12 * (1 - Math.exp(-a / 0.12))).addScaledVector(dir, (4 + 10 * hashf(i, 25)) * (1 - Math.exp(-a / 0.15)));
      p.addScaledVector(VENTO, a);
      fogo(p, (1.2 + 2.6 * hashf(i, 26)) * (0.5 + 1.4 * Math.sqrt(a / vida)), a / vida, hashf(i, 27), 0.5 * (1 - a / vida) + 0.1);
      if (a > 0.1) fumacaBuf.push({ p, size: 2 + 9 * Math.sqrt(a), age: a / 2, seed: hashf(i, 28), op: 0.8 * ss(a, 0.1, 0.25), cor: [0.035, 0.033, 0.035] });
    }
    for (let i = 0; i < 90; i++) {
      const vida = 0.6 + 0.8 * hashf(i, 31); if (a > vida) continue;
      const dir = V3(hashf(i, 32) - 0.5, hashf(i, 33) - 0.3, hashf(i, 34) - 0.5).normalize();
      const p = centro.clone().addScaledVector(_v, 0.3 * (1 - Math.exp(-a / 0.3))).addScaledVector(dir, (20 + 45 * hashf(i, 35)) * 0.35 * (1 - Math.exp(-a / 0.35)));
      p.y -= 4.9 * a * a;
      fogo(p, 0.1 + 0.1 * hashf(i, 36), a / vida * 0.5, hashf(i, 37), 3 * (1 - a / vida), 0);
    }
  }
  FOGO.g.instanceCount = nf;
  FOGO.g.attributes.iPos.needsUpdate = FOGO.g.attributes.iDat.needsUpdate = FOGO.g.attributes.iCor.needsUpdate = true;
  // fumaça desenhada de trás para a frente
  const cp = camera.position;
  fumacaBuf.sort((a, b) => b.p.distanceToSquared(cp) - a.p.distanceToSquared(cp));
  const n = Math.min(fumacaBuf.length, MAXF);
  for (let i = 0; i < n; i++) { const f = fumacaBuf[i]; FUMACA.P.set([f.p.x, f.p.y, f.p.z], i * 3); FUMACA.D.set([f.size, f.age, f.seed, f.op], i * 4); FUMACA.K.set(f.cor, i * 3); }
  FUMACA.g.instanceCount = n;
  FUMACA.g.attributes.iPos.needsUpdate = FUMACA.g.attributes.iDat.needsUpdate = FUMACA.g.attributes.iCor.needsUpdate = true;
}

// ---------------------------------------------------------------- 13 · raios (dois, com ramos) e chuva
function criarRaio(seed, origem, fim) {
  const rng = mulberry32(seed), grupo = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: col('#dfe6ff'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const galho = (a, b, raio, nivel) => {
    const pts = [], N = 22;
    for (let i = 0; i <= N; i++) {
      const k = i / N, p = a.clone().lerp(b, k);
      if (i > 0 && i < N) p.add(V3((rng() - 0.5), (rng() - 0.5) * 0.3, (rng() - 0.5)).multiplyScalar(a.distanceTo(b) * 0.06));
      pts.push(p);
      if (nivel < 2 && i > 3 && i < N - 2 && rng() < 0.18) {
        const fimG = p.clone().add(V3((rng() - 0.5) * 500, -150 - rng() * 350, (rng() - 0.5) * 300).multiplyScalar(1 / (nivel + 1)));
        galho(p, fimG, raio * 0.5, nivel + 1);
      }
    }
    grupo.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), N * 3, raio, 5, false), mat));
  };
  galho(origem, fim, 2.4, 0);
  grupo.userData.mat = mat; grupo.visible = false; scene.add(grupo);
  return grupo;
}
const ini0 = posAviao(0), ini3 = posAviao(T.raio2);
const RAIOS = [
  { t: T.raio1, g: criarRaio(3, V3(ini0.x + 700, ini0.y + 500, ini0.z - 2600), V3(ini0.x + 1100, 0, ini0.z - 3000)) },
  { t: T.raio2, g: criarRaio(9, V3(ini3.x - 600, ini3.y + 400, ini3.z - 1900), V3(ini3.x - 900, 0, ini3.z - 2400)) },
];
const brilhoRaio = (t, t0) => {
  const a = t - t0; if (a < 0) return 0;
  return Math.exp(-a * 7) * (0.55 + 0.45 * Math.cos(a * 70)) + 0.8 * Math.exp(-Math.max(0, a - 0.14) * 10) * (a > 0.14 ? 1 : 0);
};
const NCH = 1100, chuvaPos = new Float32Array(NCH * 6);
const chuva = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(chuvaPos, 3).setUsage(THREE.DynamicDrawUsage)),
  new THREE.LineBasicMaterial({ color: col('#9aa8c4'), transparent: true, opacity: 0.22, depthWrite: false }));
chuva.frustumCulled = false; scene.add(chuva);
const CH = (() => { const r = mulberry32(99); return Array.from({ length: NCH }, () => [r() * 36 - 18, r() * 60 - 30, r() * 50 + 3, r()]); })();
const _vc = V3(), _cam2 = new THREE.PerspectiveCamera();
function atualizarChuva(t) {
  // velocidade da chuva em relação à câmera, no referencial da câmera
  const a = cameraEm(t - 0.02, _cam2).position.clone(), b = cameraEm(t + 0.02, _cam2).position.clone();
  _vc.subVectors(b, a).divideScalar(0.04).negate().add(V3(4, -11, 0));
  const inv = new THREE.Matrix3().setFromMatrix4(camera.matrixWorldInverse);
  const vl = _vc.clone().applyMatrix3(inv);
  for (let i = 0; i < NCH; i++) {
    const [x0, y0, z0, s] = CH[i];
    const L = [36, 60, 50];
    const lp = [x0 + vl.x * t, y0 + vl.y * t, -(z0) + vl.z * t];
    const x = ((lp[0] + 18) % L[0] + L[0]) % L[0] - 18, y = ((lp[1] + 30) % L[1] + L[1]) % L[1] - 30, z = -(((-lp[2] - 3) % L[2] + L[2]) % L[2] + 3);
    const p = V3(x, y, z).applyMatrix4(camera.matrixWorld), q = V3(x - vl.x * 0.012, y - vl.y * 0.012, z - vl.z * 0.012).applyMatrix4(camera.matrixWorld);
    chuvaPos.set([p.x, p.y, p.z, q.x, q.y, q.z], i * 6);
  }
  chuva.geometry.attributes.position.needsUpdate = true;
}

// ---------------------------------------------------------------- 14 · estado(t): a cena inteira em função do tempo
const _pos = V3(), _qt = new THREE.Quaternion();
function estado(t) {
  skyU.uTime.value = t;
  cameraEm(t, camera); camU.value.copy(camera.position);
  // avião
  posAviao(t, _pos); atitude(t, _qt);
  aviao.position.copy(_pos); aviao.quaternion.copy(_qt);
  helice.material.uniforms.uAng.value = t * 11 - 1.4 * ss(t, T.quebra, DUR) * t;
  // ponta da asa: presa até o estouro, depois cai girando
  if (t < T.quebra) { ponta.position.set(0, WING_Y, WING_ZC).applyQuaternion(_qt).add(_pos); ponta.quaternion.copy(_qt); }
  else {
    const a = t - T.quebra, q0 = atitude(T.quebra, new THREE.Quaternion());
    const p0 = V3(0, WING_Y, WING_ZC).applyQuaternion(q0).add(posAviao(T.quebra));
    const v0 = velAviao(T.quebra, V3()).multiplyScalar(0.9).add(V3(8, 6, 0).applyQuaternion(q0));
    ponta.position.copy(p0).addScaledVector(v0, 0.7 * (1 - Math.exp(-a / 0.7))); ponta.position.y -= 4.9 * a * a;
    const pivo = pontoDoAviao(T.quebra, LOCAL_PONTA, V3()).sub(p0);
    ponta.quaternion.copy(q0).premultiply(new THREE.Quaternion().setFromAxisAngle(V3(0.3, 1, 0.5).normalize(), a * 9));
    ponta.position.add(pivo).sub(pivo.clone().applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V3(0.3, 1, 0.5).normalize(), a * 9)));
  }
  for (const d of DESTROCOS) {
    if (t < T.quebra) { d.m.visible = false; continue; }
    const a = t - T.quebra; d.m.visible = true;
    const p0 = pontoDoAviao(T.quebra, LOCAL_RASGO, V3());
    const v0 = velAviao(T.quebra, V3()).multiplyScalar(0.85).add(d.v);
    d.m.position.copy(p0).addScaledVector(v0, 0.5 * (1 - Math.exp(-a / 0.5))); d.m.position.y -= 4.9 * a * a;
    d.m.quaternion.setFromAxisAngle(d.eixo, a * d.giro);
  }
  // luzes
  const raio = RAIOS.reduce((s, r) => s + brilhoRaio(t, r.t), 0);
  skyU.uFlash.value = raio;
  RAIOS.forEach(r => { const k = brilhoRaio(t, r.t); r.g.visible = k > 0.04; r.g.userData.mat.color.setRGB(3.5 * k, 3.8 * k, 5 * k); });
  clarao.intensity = raio * 1.4; clarao.position.copy(_pos).addScaledVector(FLASH_DIR, 100); clarao.target.position.copy(_pos);
  chave.position.copy(_pos).addScaledVector(V3(SUN.x, 0.3, SUN.z).normalize(), 100); chave.target.position.copy(_pos);
  lua.position.copy(_pos).add(V3(30, 100, 40)); lua.target.position.copy(_pos);
  pontoDoAviao(t, LOCAL_MOTOR, fogoLuz.position).add(V3(0, 0.4, 1.5).applyQuaternion(_qt));
  fogoLuz.intensity = 900 * (0.75 + 0.5 * tremor(t * 2.0, 1));
  pontoDoAviao(t, LOCAL_RASGO, fogoLuz2.position);
  fogoLuz2.intensity = (300 * ss(t, -1.8, -1.4) + 1500 * Math.exp(-Math.max(0, t - T.quebra) * 3) * (t >= T.quebra ? 1 : 0) + 500 * ss(t, T.quebra, T.quebra + 0.3)) * (0.7 + 0.6 * tremor(t * 2.3, 2));
  nuvemU.uFogo.value.copy(_pos); nuvemU.uFogoK.value = 0.12 * (0.8 + 0.4 * tremor(t, 3)) + 0.16 * ss(t, T.nuvem - 0.3, T.nuvem + 0.3);
  scene.updateMatrixWorld(true);
  atualizarParticulas(t);
  atualizarChuva(t);
}

// ---------------------------------------------------------------- 15 · render e contrato com o render.mjs
const pipe = criarPipeline(renderer, W, H, {
  fps: FPS, alfa: false,
  sub: RASCUNHO ? 4 : (t => (Math.abs(t - T.quebra - 0.15) < 0.35 || Math.abs(t - T.raio1 - 0.1) < 0.2 || Math.abs(t - T.raio2 - 0.1) < 0.2 ? 24 : 14)),
  obturador: 0.5,
  ...DS.imagem,
});
function renderAt(t) { pipe.render(t, { estado, scene, camera, sobre: null }); return t; }

window.renderAt = renderAt;
window.grab = pipe.grab;
window.DURATION = DUR;
window.FPS = FPS;
window.KEYS = KEYS;
window.SHOTS = [0];
window.FALTAM = pecasQueFaltam();
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';

await renderer.compileAsync(scene, camera).catch(() => {});
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('key')) renderAt(KEYS[Number(qs.get('key'))].t);
else if (qs.has('toca')) { const t0 = performance.now(); (function laco() { renderAt(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(laco); })(); }
else renderAt(0);
window.ready = true;
