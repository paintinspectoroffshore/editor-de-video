// 3D em ASCII: uma cena three.js comum (foguete na base, contagem, decolagem com fumaça) é desenhada em caracteres.
// O quadro 3D pronto é reduzido para uma grade de 160 x 60 células; o brilho de cada célula escolhe o caractere
// (" .,:;-~=+*xX#%@") e a cor vermelha vira caractere vermelho. Tudo em canvas 2D, depois do pipeline da lib.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 34, sub: 8, bloom: 0, expo: 1.15, vig: 0, env: 0.4, contraste: 0.3, obturador: 0.5 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
scene.background = new THREE.Color('#000000');
scene.add(new THREE.HemisphereLight('#ffffff', '#202020', 0.5));
const key = E.luzChave('#ffffff', 3.2, new THREE.Vector3(-8, 14, 10), 14, 2048);
const rr = sem(35);

// ---------- chão com manchas (vira textura de pontos no ASCII) ----------
const chao = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ roughness: 1, map: (() => {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { const v = 30 + rr() * 70; x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.arc(rr() * 512, rr() * 512, 2 + rr() * 10, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40); t.colorSpace = THREE.SRGBColorSpace; return t; })() }));
chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);
// estrelas (pontos claros que só aparecem quando a câmera olha para cima)
const est = []; for (let i = 0; i < 900; i++) { const a = rr() * Math.PI * 2, e = 0.25 + rr() * 1.2; est.push(Math.cos(a) * Math.cos(e) * 300, 40 + Math.sin(e) * 300, Math.sin(a) * Math.cos(e) * 300); }
const eG = new THREE.BufferGeometry(); eG.setAttribute('position', new THREE.Float32BufferAttribute(est, 3)); scene.add(new THREE.Points(eG, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false })));

// ---------- foguete ----------
const malha = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };
const branco = new THREE.MeshStandardMaterial({ color: '#f2f2f2', roughness: 0.45 });
const vermelho = new THREE.MeshStandardMaterial({ color: '#ff2a1a', roughness: 0.5, emissive: '#ff1a0a', emissiveIntensity: 0.25 });
const cinza = new THREE.MeshStandardMaterial({ color: '#777', roughness: 0.4, metalness: 0.6 });
const foguete = new THREE.Group(); scene.add(foguete);
const corpo = malha(new THREE.CylinderGeometry(0.55, 0.55, 4.2, 32), branco); corpo.position.y = 2.6;
const bico = malha(new THREE.ConeGeometry(0.55, 1.4, 32), vermelho); bico.position.y = 5.4;
const faixa = malha(new THREE.CylinderGeometry(0.56, 0.56, 0.35, 32), vermelho); faixa.position.y = 3.9;
const janela = malha(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 24), new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.2 })); janela.rotation.x = Math.PI / 2; janela.position.set(0, 3.2, 0.54);
const bocal = malha(new THREE.CylinderGeometry(0.32, 0.45, 0.5, 24), cinza); bocal.position.y = 0.3;
foguete.add(corpo, bico, faixa, janela, bocal);
for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; const f = malha(new THREE.BoxGeometry(0.08, 1.2, 0.9), vermelho); f.position.set(Math.cos(a) * 0.75, 1.1, Math.sin(a) * 0.75); f.rotation.y = -a; foguete.add(f); }
const chama = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.4, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.5, 0.2) })); chama.rotation.x = Math.PI; chama.position.y = -1.1; foguete.add(chama);
const luzChama = new THREE.PointLight('#ff5a2a', 0, 30, 1.4); luzChama.position.y = -1; foguete.add(luzChama);
// torre de lançamento (treliça de barras finas)
const torre = new THREE.Group(); scene.add(torre); torre.position.set(-1.9, 0, 0);
for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) { const p = malha(new THREE.BoxGeometry(0.1, 7.5, 0.1), cinza); p.position.set(x, 3.75, z); torre.add(p); }
for (let i = 0; i < 10; i++) { const y = 0.6 + i * 0.72; for (const [w, d, x, z] of [[1, 0.08, 0, -0.45], [1, 0.08, 0, 0.45], [0.08, 1, -0.45, 0], [0.08, 1, 0.45, 0]]) { const b = malha(new THREE.BoxGeometry(w, 0.08, d), cinza); b.position.set(x, y, z); torre.add(b); } }
const braco = malha(new THREE.BoxGeometry(1.4, 0.12, 0.2), cinza); braco.position.set(0.9, 5.2, 0); torre.add(braco);
const base = malha(new THREE.CylinderGeometry(2.6, 3.0, 0.4, 8), cinza); base.position.y = 0.2; scene.add(base);

// ---------- fumaça (InstancedMesh: esferas que nascem no bocal, crescem, espalham e escurecem) ----------
const NF = 220;
const fumaca = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 1 }), NF);
fumaca.frustumCulled = false; scene.add(fumaca); // a esfera de limite fixa cortaria a fumaça
const puff = [...Array(NF)].map((_, i) => ({ t0: 2.15 + i * 0.03, a: rr() * Math.PI * 2, v: 1.5 + rr() * 3.5, s: 0.6 + rr() * 0.9 }));
const LIFT = 2.6, ACEL = 4.2;
const altura = (t) => t < LIFT ? 0 : 0.5 * ACEL * (t - LIFT) ** 2;
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pp = new THREE.Vector3(), cor = new THREE.Color();

E.update = (t) => {
  const y = altura(t); const tremor = ss(t, 1.9, 2.4) * (t < LIFT + 1.5 ? 1 : 0) * 0.04;
  foguete.position.set(Math.sin(t * 70) * tremor, 0.45 + y, Math.cos(t * 53) * tremor);
  const fogo = ss(t, 2.0, 2.4); chama.scale.set(fogo * (1 + 0.15 * Math.sin(t * 40)), fogo * (1 + 0.25 * Math.sin(t * 31)), fogo); chama.visible = fogo > 0.01; luzChama.intensity = 22 * fogo;
  braco.rotation.z = -1.2 * ss(t, 1.4, 2.2); braco.position.x = 0.9 - 0.5 * ss(t, 1.4, 2.2);
  puff.forEach((p, i) => {
    const tau = t - p.t0; if (tau < 0) { m4.makeScale(0, 0, 0); fumaca.setMatrixAt(i, m4); fumaca.setColorAt(i, cor.setRGB(0, 0, 0)); return; }
    const y0 = altura(p.t0) + 0.2; const noChao = y0 < 1.5;
    const k = 1 - Math.exp(-1.6 * tau);
    pp.set(Math.cos(p.a) * p.v * k * (noChao ? 2.2 : 0.5), Math.max(0.6, y0 - (noChao ? 0 : 1.2 * k) + (noChao ? 0.6 * k : 0)), Math.sin(p.a) * p.v * k * (noChao ? 2.2 : 0.5));
    sc.setScalar(p.s * (0.3 + (noChao ? 1.6 : 0.9) * k)); m4.compose(pp, q, sc); fumaca.setMatrixAt(i, m4);
    const brilho = mix(0.62, 0.1, cl(tau / 3.5)); fumaca.setColorAt(i, cor.setRGB(brilho, brilho, brilho));
  });
  fumaca.instanceMatrix.needsUpdate = true; fumaca.instanceColor.needsUpdate = true;
  // câmera: baixa na base → segue o foguete subindo → para e deixa ele sumir no alto
  const ys = Math.min(y, altura(7.0));
  const ang = mix(0.5, 0.15, ss(t, 0, 9));
  camera.position.set(Math.sin(ang) * mix(13, 18, ss(t, 3, 7)), 2.5 + ys * 0.8, Math.cos(ang) * mix(13, 18, ss(t, 3, 7)));
  camera.lookAt(0, 3.2 + ys + mix(0, 5, ss(t, 6.8, 8.5)), 0);
};
for (const k of [0.8, 2.3, 3.4, 5.0, 6.5, 8.5]) E.KEYS.push({ id: 'k' + k, t: k });

// ---------- conversão para ASCII ----------
const COLS = 160, ROWS = 60, CW = W / COLS, CH = H / ROWS;
const RAMPA = ' .,:;-~=+*xX#%@';
const peq = document.createElement('canvas'); peq.width = COLS; peq.height = ROWS; const pc = peq.getContext('2d', { willReadFrequently: true });
function ascii(c) {
  pc.drawImage(c.canvas, 0, 0, COLS, ROWS); const d = pc.getImageData(0, 0, COLS, ROWS).data;
  c.fillStyle = '#050505'; c.fillRect(0, 0, W, H);
  c.font = `700 ${Math.round(CH * 0.92)}px Inter, monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const o = (j * COLS + i) * 4, r = d[o] / 255, g = d[o + 1] / 255, b = d[o + 2] / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b; const idx = Math.min(RAMPA.length - 1, Math.floor(Math.pow(lum, 0.8) * RAMPA.length));
    if (idx === 0) continue;
    const verm = r > 0.3 && r > g * 1.7 && r > b * 1.7;
    c.fillStyle = verm ? '#ff3b2f' : `rgba(242,234,216,${0.35 + 0.65 * lum})`;
    c.fillText(RAMPA[idx], (i + 0.5) * CW, (j + 0.5) * CH);
  }
}
function terminal(c, s, x, y, tam, alfa, cor = '#f2ead8', cursor = false) {
  c.save(); c.globalAlpha = alfa; c.font = `700 ${tam}px Inter, monospace`; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const w = c.measureText(s).width; c.fillStyle = 'rgba(5,5,5,0.85)'; c.fillRect(x - 14 * S, y - tam * 1.05, w + 28 * S + (cursor ? tam * 0.7 : 0), tam * 1.4);
  c.fillStyle = cor; c.fillText(s, x, y); if (cursor) c.fillRect(x + w + 8 * S, y - tam * 0.8, tam * 0.5, tam * 0.95); c.restore();
}
const digita = (s, t, t0, vel = 22) => s.slice(0, Math.max(0, Math.floor((t - t0) * vel)));
E.overlay = (c, t) => {
  ascii(c);
  const pisca = Math.floor(t * 3) % 2 === 0;
  if (t > 0.2 && t < 2.6) { const n = Math.min(3, Math.max(1, 3 - Math.floor((t - 0.6) / 0.6))); terminal(c, digita('> lançamento --contagem', t, 0.2) + (t > 1.3 ? `  ${n}` : ''), 90 * S, 140 * S, 46 * S, 1, '#f2ead8', pisca); }
  if (t > 2.6 && t < 6.8) terminal(c, digita('> decolou.', t, 2.6), 90 * S, 140 * S, 46 * S, 1, '#ff3b2f', pisca);
  if (t > 7.0) { terminal(c, digita('TODO FOGUETE', t, 7.0, 26), 90 * S, 900 * S, 62 * S, 1); terminal(c, digita('COMEÇOU NUMA LINHA DE CÓDIGO', t, 7.5, 34), 90 * S, 990 * S, 62 * S, 1, '#ff3b2f', pisca && t > 8.3); }
};
E.pronto();
