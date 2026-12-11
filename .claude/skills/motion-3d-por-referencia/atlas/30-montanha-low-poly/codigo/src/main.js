// Montanha low-poly facetada: a ilha sobe do mar ao entardecer, árvores brotam e uma luz sobe a trilha em espiral,
// acendendo 4 bandeiras (etapas) até a bandeira X-GO no topo. Câmera orbita e sobe.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.55, expo: 1.0, vig: 0.3, env: 0.35, contraste: 0.2 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#ffc98f'], [0.35, '#f49a8c'], [0.7, '#6d6fb3'], [1, '#2b3270']], 0.5, 0.72, 0.95);
scene.fog = new THREE.Fog('#c98fa0', 30, 70);
scene.add(new THREE.HemisphereLight('#ffd7b0', '#3b3f7a', 0.9));
const sol = E.luzChave('#ffb067', 3.2, new THREE.Vector3(-14, 9, 6), 14, 4096);
const contra = new THREE.DirectionalLight('#8aa0ff', 0.8); contra.position.set(10, 6, -12); scene.add(contra);

const rr = sem(30);
// ruído barato e determinístico (somas de senos) — o "facetado" vem do flatShading, não do ruído
const ru = (x, y, z) => Math.sin(x * 1.7 + z * 2.3) * 0.5 + Math.sin(z * 3.1 - y * 1.3 + x * 0.7) * 0.3 + Math.sin(x * 4.3 + y * 2.9 - z * 1.1) * 0.2;
function lowpoly(geo, desloca, cor) {
  geo = geo.toNonIndexed(); const p = geo.attributes.position; const v = new THREE.Vector3();
  const mapa = new Map(); // mesmo vértice => mesmo deslocamento (sem rachar)
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = v.x.toFixed(3) + ',' + v.y.toFixed(3) + ',' + v.z.toFixed(3); if (!mapa.has(k)) mapa.set(k, desloca(v.clone())); const n = mapa.get(k); p.setXYZ(i, n.x, n.y, n.z); }
  const cols = []; const c = new THREE.Color(); const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); d.fromBufferAttribute(p, i + 2); const cy = (a.y + b.y + d.y) / 3; cor(cy, c, (a.x + b.x + d.x) / 3, (a.z + b.z + d.z) / 3); for (let k = 0; k < 3; k++) cols.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals(); return geo;
}
const matLP = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85 });
const malha = (g, m = matLP) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };

// ---------- ilha: base de grama + praia, montanha em cone facetado ----------
const ilha = new THREE.Group(); scene.add(ilha);
const HM = 7.6, RM = 5.2;
const base = malha(lowpoly(new THREE.CylinderGeometry(8.2, 7.2, 1.2, 14, 2), (v) => { if (v.y > 0.5) v.y += 0.15 * ru(v.x, 0, v.z); v.x *= 1 + 0.05 * ru(v.z, 1, v.x); v.z *= 1 + 0.05 * ru(v.x, 2, v.z); return v; },
  (y, c, x, z) => c.set(y > 0.55 ? (Math.hypot(x, z) > 7.2 ? '#f0d49a' : (rr() > 0.5 ? '#7fbf5a' : '#6fb14e')) : '#b98a5e')));
base.position.y = -0.6; ilha.add(base);
const montanha = malha(lowpoly(new THREE.ConeGeometry(RM, HM, 11, 6), (v) => { const h = (v.y + HM / 2) / HM; if (h < 0.98) { const k = 0.55 * Math.sin(h * Math.PI) + 0.1; v.x += ru(v.x, v.y, v.z) * k; v.z += ru(v.z, v.x, v.y) * k; v.y += ru(v.y, v.z, v.x) * 0.25 * (h > 0.02 ? 1 : 0); } return v; },
  (y, c) => { const h = (y + HM / 2) / HM; c.set(h > 0.78 ? '#f6f4f2' : h > 0.5 ? (rr() > 0.5 ? '#9a8f99' : '#857b88') : (rr() > 0.5 ? '#5f9e4b' : '#4f8c41')); }));
montanha.position.y = HM / 2 - 0.02; ilha.add(montanha);
// árvores (2 cones + tronco), anel em volta do pé da montanha
const troncoM = new THREE.MeshStandardMaterial({ color: '#7a4f33', flatShading: true, roughness: 0.9 });
const copaM = ['#3f8a45', '#4f9b4a', '#2f7a43'].map(c => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.85 }));
const arvores = [];
for (let i = 0; i < 46; i++) {
  const a = rr() * Math.PI * 2, r = 5.4 + rr() * 1.7; const g = new THREE.Group();
  const tr = malha(new THREE.CylinderGeometry(0.07, 0.1, 0.4, 5), troncoM); tr.position.y = 0.2;
  const cm = copaM[i % 3]; const c1 = malha(new THREE.ConeGeometry(0.42, 0.8, 6), cm); c1.position.y = 0.7; const c2 = malha(new THREE.ConeGeometry(0.3, 0.6, 6), cm); c2.position.y = 1.05;
  g.add(tr, c1, c2); g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.rotation.y = rr() * 6; const s = 0.7 + rr() * 0.6; ilha.add(g); arvores.push({ g, s, t0: 0.9 + rr() * 0.9 });
}
// casinhas de luz quente na praia
const casaM = new THREE.MeshStandardMaterial({ color: '#f3e4d0', flatShading: true }); const telhaM = new THREE.MeshStandardMaterial({ color: '#c8553d', flatShading: true });
const janelaM = new THREE.MeshStandardMaterial({ color: '#ffcf7a', emissive: '#ffb347', emissiveIntensity: 2.5 });
const casas = [];
[[2.3, 0.6], [3.2, 0.8], [4.1, 0.55]].forEach(([a, s]) => { const g = new THREE.Group(); const b = malha(new THREE.BoxGeometry(0.8, 0.6, 0.7), casaM); b.position.y = 0.3; const t = malha(new THREE.ConeGeometry(0.66, 0.5, 4), telhaM); t.position.y = 0.85; t.rotation.y = Math.PI / 4; const j = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), janelaM); j.position.set(0, 0.32, 0.351); g.add(b, t, j); g.position.set(Math.cos(a) * 6.6, 0, Math.sin(a) * 6.6); g.lookAt(0, 0, 0); g.rotateY(Math.PI); g.scale.setScalar(s * 1.4); ilha.add(g); casas.push(g); });

// ---------- mar low-poly (ondas mexem os vértices; flatShading dá as facetas) ----------
const marG = new THREE.PlaneGeometry(90, 90, 46, 46).toNonIndexed(); marG.rotateX(-Math.PI / 2);
const mar0 = marG.attributes.position.array.slice();
const mar = new THREE.Mesh(marG, new THREE.MeshStandardMaterial({ color: '#4d6fb8', flatShading: true, roughness: 0.35, metalness: 0.1 })); mar.receiveShadow = true; mar.position.y = -0.55; scene.add(mar);
function ondas(t) { const p = marG.attributes.position; for (let i = 0; i < p.count; i++) { const x = mar0[i * 3], z = mar0[i * 3 + 2]; p.array[i * 3 + 1] = Math.sin(x * 0.35 + t * 1.3) * 0.18 + Math.sin(z * 0.42 - t * 1.1 + x * 0.1) * 0.16; } p.needsUpdate = true; marG.computeVertexNormals(); }
// nuvens de icosaedros
const nuvemM = new THREE.MeshStandardMaterial({ color: '#fff1ea', flatShading: true, roughness: 1 });
const nuvens = [[-9, 17, -6], [8, 18.5, -8], [10, 16.5, 3], [-11, 17, 4]].map(([x, y, z], i) => { const g = new THREE.Group(); for (let k = 0; k < 4; k++) { const m = malha(new THREE.IcosahedronGeometry(0.9 + rr() * 0.7, 0), nuvemM); m.position.set((k - 1.5) * 1.0, rr() * 0.4, rr() * 0.6); g.add(m); } g.position.set(x, y, z); scene.add(g); return g; });

// ---------- trilha em espiral colada na encosta (raio lançado de fora para o eixo) ----------
ilha.updateMatrixWorld(true);
const ray = new THREE.Raycaster(); const pts = [];
for (let i = 0; i <= 160; i++) {
  const s = i / 160; const y = 0.15 + s * (HM - 0.55); const a = -0.4 + s * Math.PI * 2 * 2.1;
  const dirV = new THREE.Vector3(-Math.cos(a), 0, -Math.sin(a)); const o = new THREE.Vector3(Math.cos(a) * 12, y, Math.sin(a) * 12);
  ray.set(o, dirV); const hit = ray.intersectObject(montanha)[0];
  const p = hit ? hit.point.clone().add(hit.face.normal.clone().transformDirection(montanha.matrixWorld).multiplyScalar(0.1)) : new THREE.Vector3(Math.cos(a) * RM * (1 - y / HM), y, Math.sin(a) * RM * (1 - y / HM));
  pts.push(p);
}
pts.push(new THREE.Vector3(0, HM + 0.02, 0));
const curva = new THREE.CatmullRomCurve3(pts);
const trilhaMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { prog: { value: 0 } },
  vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform float prog; varying float u; void main(){ float traco = step(0.45, fract(u * 90.0)); float aceso = step(u, prog); vec3 c = mix(vec3(1.0,0.97,0.9), vec3(4.0,2.6,1.1), aceso); gl_FragColor = vec4(c, traco * mix(0.55, 1.0, aceso)); }' });
const trilha = new THREE.Mesh(new THREE.TubeGeometry(curva, 600, 0.045, 5, false), trilhaMat); ilha.add(trilha);
// a luz que sobe
const viajante = new THREE.Group(); const orbe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 3.6, 1.4) }));
const luzV = new THREE.PointLight('#ffb35a', 6, 4, 1.6); viajante.add(orbe, luzV); ilha.add(viajante);
// bandeiras das etapas
const ETAPAS = [{ s: 0.24, nome: 'IDEIA' }, { s: 0.5, nome: 'CÓDIGO' }, { s: 0.74, nome: 'TESTE' }, { s: 1.0, nome: 'NO AR', topo: true }];
const mastroM = new THREE.MeshStandardMaterial({ color: '#e9e3da', metalness: 0.3, roughness: 0.4 });
ETAPAS.forEach((e, i) => {
  const g = new THREE.Group(); const alt = e.topo ? 1.5 : 0.8; const mastro = malha(new THREE.CylinderGeometry(0.025, 0.025, alt, 6), mastroM); mastro.position.y = alt / 2;
  const bandTex = e.topo ? texCanvas(256, 160, (x, w, h) => { x.fillStyle = '#ff5a5f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 70px Inter'; x.textAlign = 'center'; x.fillText('X-GO', w / 2, 105); }) : null;
  const band = new THREE.Mesh(new THREE.PlaneGeometry(e.topo ? 0.9 : 0.42, e.topo ? 0.56 : 0.28), new THREE.MeshStandardMaterial({ color: e.topo ? '#ffffff' : '#ffcc4d', map: bandTex, side: THREE.DoubleSide, emissive: '#ff9b2f', emissiveIntensity: 0 }));
  band.geometry.translate((e.topo ? 0.45 : 0.21), 0, 0); band.position.y = alt - (e.topo ? 0.3 : 0.15); band.castShadow = true;
  g.add(mastro, band);
  if (e.topo) { const t2 = bandTex.clone(); t2.needsUpdate = true; t2.wrapS = THREE.RepeatWrapping; t2.repeat.x = -1; const verso = new THREE.Mesh(band.geometry, band.material.clone()); verso.material.map = t2; verso.material.side = THREE.BackSide; band.material.side = THREE.FrontSide; band.add(verso); } const p = curva.getPointAt(Math.min(e.s, 0.999)); g.position.copy(e.topo ? new THREE.Vector3(0, HM - 0.05, 0) : p); ilha.add(g); e.g = g; e.band = band; e.alt = alt;
});

// ---------- linha do tempo ----------
const T = { sobe: [0, 1.3], titulo: 1.4, anda: [2.1, 7.0], fim: 7.2 };
const prog = (t) => inOut(cl((t - T.anda[0]) / (T.anda[1] - T.anda[0])));
E.update = (t) => {
  const ks = outBack((t - T.sobe[0]) / (T.sobe[1] - T.sobe[0]), 1.1);
  ilha.position.y = mix(-7.5, 0, ks); ilha.rotation.y = mix(-0.6, 0, outCubic(t / 2));
  arvores.forEach(a => a.g.scale.setScalar(Math.max(a.s * outBack((t - a.t0) / 0.45, 2), 0.001)));
  ondas(t);
  nuvens.forEach((n, i) => { n.position.x += 0; n.position.y = [17, 18.5, 16.5, 17][i] + Math.sin(t * 0.8 + i) * 0.2; n.rotation.y = t * 0.05 * (i % 2 ? 1 : -1); });
  const p = prog(t); trilhaMat.uniforms.prog.value = p;
  viajante.position.copy(curva.getPointAt(Math.min(p, 1))); viajante.position.y += 0.12 + Math.sin(t * 8) * 0.03; viajante.visible = t > T.anda[0] - 0.2;
  orbe.scale.setScalar(ss(t, T.anda[0] - 0.2, T.anda[0] + 0.2) * (1 + 0.15 * Math.sin(t * 9)));
  ETAPAS.forEach(e => { const k = outBack((p - e.s + 0.02) / 0.06, 2.2); e.g.scale.set(1, Math.max(cl(k + (p >= e.s - 0.02 ? 0 : 0)), 0.001) * 1, 1); e.g.visible = p > e.s - 0.02; e.band.rotation.y = Math.sin(t * 4 + e.s * 9) * 0.25; e.band.material.emissiveIntensity = (e.topo ? 0.0 : 1.2) * ss(p, e.s, e.s + 0.03); });
  // câmera orbita (20° → 130°) e sobe no fim
  const az = THREE.MathUtils.degToRad(mix(15, 128, inOut(t / 9)));
  const el = THREE.MathUtils.degToRad(mix(14, 24, ss(t, 0, 3)) + 12 * ss(t, T.fim, 9));
  const d = mix(30, 25, ss(t, 0, 4)) + 7 * ss(t, T.fim, 9);
  const alvo = new THREE.Vector3(0, mix(1.0, mix(2.6, 3.6, ss(t, 3, 7)), ss(t, 0, 2)), 0);
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [0.8, 2.0, 3.6, 5.0, 6.6, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

const tmp = new THREE.Vector3();
E.overlay = (c, t) => {
  const a1 = ss(t, T.titulo, T.titulo + 0.6) * (1 - ss(t, T.fim - 0.4, T.fim));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - T.titulo) / 0.7)) * 24; c.save(); c.shadowColor = 'rgba(40,20,60,0.6)'; c.shadowBlur = 26 * S; texto(c, 'TODO TOPO', 110 * S, (210 + dy) * S, { tam: 92 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'TEM UMA TRILHA', 110 * S, (300 + dy) * S, { tam: 64 * S, peso: 900, cor: '#ffd27a', alfa: a1 }); c.restore(); }
  const p = prog(t);
  ETAPAS.forEach((e, i) => {
    if (e.topo) return;
    const a = ss(p, e.s, e.s + 0.04) * (1 - ss(t, T.fim - 0.4, T.fim)); if (a < 0.01) return;
    e.g.localToWorld(tmp.set(0, e.alt + 0.25, 0)); const [x, y] = E.tela(tmp);
    const txt = `${i + 1} · ${e.nome}`; c.save(); c.font = `900 ${30 * S}px Inter`; const tw = c.measureText(txt).width; c.restore();
    const bx = x + 26 * S, by = y - 62 * S - (1 - outCubic(a)) * 14 * S;
    c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2 * S; c.beginPath(); c.moveTo(x, y); c.lineTo(bx, by + 24 * S); c.stroke(); c.restore();
    caixa(c, bx, by, tw + 36 * S, 50 * S, 25 * S, `rgba(43,35,82,${0.82 * a})`, `rgba(255,210,122,${0.9 * a})`, 2 * S);
    texto(c, txt, bx + 18 * S, by + 36 * S, { tam: 30 * S, peso: 900, cor: '#fff', alfa: a });
  });
  const a3 = ss(t, T.fim + 0.1, T.fim + 0.7);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.1) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(40,20,60,0.7)'; c.shadowBlur = 30 * S; texto(c, 'UM PASSO DE CADA VEZ', W / 2, (950 + dy) * S, { tam: 62 * S, peso: 900, cor: '#fff', alfa: a3, alinha: 'center' }); texto(c, 'e o topo chega', W / 2, (1008 + dy) * S, { tam: 38 * S, peso: 700, cor: '#ffd27a', alfa: a3, alinha: 'center' }); c.restore(); }
};
E.pronto();
