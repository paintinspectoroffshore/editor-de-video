// Tipografia física: letras 3D de plástico brilhante caem num estúdio de fundo infinito, quicam e balançam até parar.
// Por último cai "PESO", maior e escuro: o impacto faz as outras letras pularem, sobe poeira e a câmera treme.
// Física analítica (queda + quiques com restituição + balanço amortecido): determinística, sem motor de física.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto } from './lib.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';

const E = await criar({ dur: 9, fps: 24, fov: 32, sub: 10, bloom: 0, expo: 1.0, vig: 0.22, env: 0.8, contraste: 0.16, obturador: 0.6 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
scene.background = new THREE.Color('#f4c9b5');
scene.add(new THREE.HemisphereLight('#fff4ee', '#e3a48c', 0.5));
const key = E.luzChave('#fff6ee', 3.6, new THREE.Vector3(-6, 13, 9), 12, 4096);
const fill = new THREE.DirectionalLight('#ffd9e6', 0.7); fill.position.set(8, 5, 6); scene.add(fill);

// ---------- fundo infinito (piso que curva e vira parede) ----------
const perfil = []; // (z, y) do piso à parede
for (let i = 0; i <= 10; i++) perfil.push([14 - i * 1.6, 0]);
for (let i = 1; i <= 16; i++) { const a = i / 16 * Math.PI / 2; perfil.push([-2 - Math.sin(a) * 5, 5 - Math.cos(a) * 5]); }
for (let i = 1; i <= 6; i++) perfil.push([-7, 5 + i * 4]);
const cicG = new THREE.PlaneGeometry(70, 1, 1, perfil.length - 1); { const p = cicG.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.round((0.5 - p.getY(i)) * (perfil.length - 1)); const [z, y] = perfil[k]; p.setXYZ(i, p.getX(i), y, z); } cicG.computeVertexNormals(); }
const cic = new THREE.Mesh(cicG, new THREE.MeshStandardMaterial({ color: '#f6d2c0', roughness: 0.9, side: THREE.DoubleSide })); cic.receiveShadow = true; scene.add(cic);

// ---------- letras ----------
const fonte = new FontLoader().parse(await (await fetch('./inter900.typeface.json')).json());
const plastico = (cor) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 });
function glifo(ch, tam, mat) {
  const g = new TextGeometry(ch, { font: fonte, size: tam, depth: tam * 0.36, curveSegments: 10, bevelEnabled: true, bevelThickness: tam * 0.04, bevelSize: tam * 0.035, bevelSegments: 4 });
  g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); // base no y = 0, centro em x/z
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return { m, larg: b.max.x - b.min.x };
}
const rr = sem(33);
const PAL = ['#ff6b5e', '#ffc23d', '#2ec4b6', '#9b7bff', '#ff8fb8', '#4f9dff'];
const letras = [];
function palavra(txt, tam, z, xc, t0, passo, h0, mats, extra = {}) {
  const gs = [...txt].map((ch, i) => glifo(ch, tam, mats(i)));
  const gap = tam * 0.1; const total = gs.reduce((s, g) => s + g.larg, 0) + gap * (gs.length - 1);
  let x = xc - total / 2;
  gs.forEach((g, i) => { x += g.larg / 2; const L = { m: g.m, x, z: z + (rr() - 0.5) * 0.3, giro: (rr() - 0.5) * 0.25, t0: t0 + i * passo, h0: h0 + rr() * 2,
    rx: (rr() - 0.5) * 1.1, rz: (rr() - 0.5) * 1.1, ry: (rr() - 0.5) * 1.4, ...extra }; scene.add(g.m); letras.push(L); x += g.larg / 2 + gap; });
}
palavra('PALAVRAS', 1.55, -2.6, 0, 0.0, 0.09, 5.5, (i) => plastico(PAL[i % PAL.length]));
palavra('TÊM', 1.55, 1.4, -3.7, 1.85, 0.1, 8, () => plastico('#2ec4b6'));
palavra('PESO', 2.3, 1.5, 2.3, 3.5, 0.0, 16, () => plastico('#1c2a4a'), { pesado: true });

// ---------- física analítica ----------
const G = 32, REST = 0.32;
function queda(tau, h0) { // altura acima do chão e instante do 1º impacto
  const t1 = Math.sqrt(2 * h0 / G); if (tau < t1) return { y: h0 - 0.5 * G * tau * tau, imp: t1, noAr: true };
  let t = tau - t1, v = G * t1 * REST;
  for (let n = 0; n < 4; n++) { const d = 2 * v / G; if (t < d) return { y: v * t - 0.5 * G * t * t, imp: t1, noAr: false }; t -= d; v *= REST; }
  return { y: 0, imp: t1, noAr: false };
}
const pesado = letras.filter(l => l.pesado); const TP = pesado[0].t0 + Math.sqrt(2 * pesado[0].h0 / G); // instante do impacto do PESO
const pulo = (tau, v0) => { if (tau < 0) return 0; let t = tau, v = v0; for (let n = 0; n < 3; n++) { const d = 2 * v / G; if (t < d) return v * t - 0.5 * G * t * t; t -= d; v *= 0.3; } return 0; };

// poeira: pontos que se espalham do impacto
const NP = 500; const poP = new Float32Array(NP * 3), poV = []; for (let i = 0; i < NP; i++) { const a = rr() * Math.PI * 2, v = 2 + rr() * 6; poV.push([Math.cos(a) * v, 1 + rr() * 3.5, Math.sin(a) * v * 0.6]); }
const poG = new THREE.BufferGeometry(); poG.setAttribute('position', new THREE.BufferAttribute(poP, 3));
const poM = new THREE.PointsMaterial({ color: '#f9e3d6', size: 0.14, transparent: true, opacity: 0, depthWrite: false }); scene.add(new THREE.Points(poG, poM));

E.update = (t) => {
  for (const L of letras) {
    const tau = t - L.t0; const q = queda(Math.max(tau, 0), L.h0);
    let y = tau < 0 ? L.h0 : q.y; const desde = tau - q.imp; // tempo desde o 1º impacto
    let rx, rz, ry;
    if (q.noAr || tau < 0) { const k = cl(tau / q.imp); rx = L.rx * (1 - k * 0.4); rz = L.rz * (1 - k * 0.4); ry = L.ry * (1 - k * 0.3); }
    else { const am = Math.exp(-4.5 * desde) * Math.cos(desde * 13); rx = L.rx * 0.6 * am * 0.5; rz = L.rz * 0.6 * am * 0.5; ry = L.ry * 0.7 * Math.exp(-6 * desde); }
    if (!L.pesado) { const dist = Math.hypot(L.x - 2.3, L.z - 1.5); const d0 = TP + dist * 0.025; const v0 = 5.5 / (1 + dist * 0.18); y += pulo(t - d0, v0);
      const j = t > d0 ? Math.exp(-5 * (t - d0)) * Math.sin((t - d0) * 16) * 0.22 / (1 + dist * 0.2) : 0; rz += j * Math.sign(L.x - 2.3); rx += j * 0.5; }
    L.m.position.set(L.x, Math.max(y, 0), L.z); L.m.rotation.set(rx, L.giro + ry, rz); L.m.visible = tau > -0.3;
    if (L.pesado && !q.noAr && tau > 0) L.m.scale.set(1 + 0.08 * Math.exp(-14 * desde), 1 - 0.12 * Math.exp(-14 * desde), 1 + 0.08 * Math.exp(-14 * desde));
  }
  // poeira
  const tp = t - TP; poM.opacity = tp > 0 ? 0.85 * Math.exp(-1.6 * tp) : 0;
  if (tp > 0) for (let i = 0; i < NP; i++) { const [vx, vy, vz] = poV[i]; const k = 1 - Math.exp(-2.2 * tp); poP[i * 3] = 2.3 + vx * k * 0.6; poP[i * 3 + 1] = Math.max(0.03, vy * k * 0.5 - 0.6 * tp * tp); poP[i * 3 + 2] = 1.5 + vz * k * 0.6; }
  poG.attributes.position.needsUpdate = true;
  // câmera: de cima, desce até a altura das letras; tremor no impacto; gesto final recua e sobe
  const k = inOut(ss(t, 0, 5.2));
  const az = THREE.MathUtils.degToRad(mix(6, -5, k) + 9 * ss(t, 6.4, 9));
  const el = THREE.MathUtils.degToRad(mix(36, 22, k) + 8 * ss(t, 6.6, 9));
  const d = mix(17, 16, k) + 1.5 * ss(t, 6.6, 9);
  const alvo = new THREE.Vector3(0, mix(2.2, 1.3, k), -0.2);
  const tr = tp > 0 ? Math.exp(-7 * tp) * 0.22 : 0;
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el) + Math.sin(t * 90) * tr, alvo.y + d * Math.sin(el) + Math.cos(t * 77) * tr, alvo.z + d * Math.cos(az) * Math.cos(el));
  camera.lookAt(alvo);
};
for (const k of [0.8, 1.6, 2.6, 4.75, 6.0, 8.5]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a3 = ss(t, 6.6, 7.2);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - 6.6) / 0.7)) * 20; texto(c, 'escolha bem as suas.', W / 2, (1000 + dy) * S, { tam: 54 * S, peso: 900, cor: '#1c2a4a', alfa: a3, alinha: 'center' }); }
};
E.pronto();
