// Cérebro de vidro: casca translúcida com dobras e uma rede de neurônios por dentro, com pulsos de luz viajando.
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 28, sub: 12, bloom: 1.0, expo: 1.0, vig: 0.38, env: 1.3, contraste: 0.22 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#12304a'], [0.5, '#081523'], [1, '#02060c']], 0.5, 0.5, 0.8);
const k1 = new THREE.DirectionalLight('#bfe3ff', 1.6); k1.position.set(-5, 6, 7); scene.add(k1);
const k2 = new THREE.DirectionalLight('#ff72c4', 1.4); k2.position.set(7, -2, -4); scene.add(k2);
scene.add(new THREE.AmbientLight('#3a5f8a', 0.35));

const cerebro = new THREE.Group(); scene.add(cerebro);
// ---- casca: hemisfério com dobras, espelhado ----
function hemi() {
  let g = new THREE.IcosahedronGeometry(1, 6); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const w1 = Math.sin(9 * x + 3 * Math.sin(6 * y + 3 * z) + 2 * Math.sin(4 * z)), w2 = Math.sin(8 * y + 3 * Math.sin(6 * z + 2 * x)), w3 = Math.sin(10 * z + 3 * Math.sin(5 * x - 4 * y));
    const n = 1 - 2 * Math.abs(w1 * 0.6 + w2 * 0.5 + w3 * 0.5) / 1.6;
    const r = 1 + 0.10 * n;
    x *= r; y *= r; z *= r;
    // achata o lado interno (medial), alarga para trás e para baixo (lobo temporal)
    if (x < 0) x *= 0.12;
    const sx = 0.64, sy = 0.78, sz = 1.05;
    y = y * sy - (z < 0.1 && y < 0 ? 0.0 : 0) ; z = z * sz; x = x * sx;
    y -= 0.12 * Math.max(0, -y) * (1 - Math.abs(z)) ; // barriga do lobo temporal
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}
const gH = hemi();
const vidro = new THREE.MeshPhysicalMaterial({ color: '#9fd8ff', roughness: 0.06, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 2.4, depthWrite: false, side: THREE.FrontSide });
const rimMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uOnda: { value: 0 } },
  vertexShader: 'varying vec3 n; varying vec3 v; varying vec3 vp; void main(){ n = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); v = normalize(-mv.xyz); vp = position; gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform float uT, uOnda; varying vec3 n; varying vec3 v; varying vec3 vp; void main(){ float f = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.4); float w = exp(-pow((length(vp) - uOnda) * 3.0, 2.0)); vec3 c = mix(vec3(0.2,0.65,1.0), vec3(1.0,0.45,0.8), clamp(vp.y * 0.8 + 0.4, 0.0, 1.0)); gl_FragColor = vec4(c * (f * 1.1 + w * 0.5), f * 0.9 + w * 0.2); }' });
const hemis = [-1, 1].map(s => { const g = new THREE.Group(); const m = new THREE.Mesh(gH, vidro); const r = new THREE.Mesh(gH, rimMat); r.scale.setScalar(1.012); g.add(m, r); g.position.x = s * 0.035; if (s < 0) g.scale.x = -1; g.userData.s = s; cerebro.add(g); return g; });
// cerebelo e tronco
const cereb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 32), vidro); cereb.scale.set(1.25, 0.62, 0.85); cereb.position.set(0, -0.6, -0.8); cerebro.add(cereb);
const cerebR = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 32), rimMat); cerebR.scale.set(1.26, 0.63, 0.86); cerebR.position.copy(cereb.position); cerebro.add(cerebR);
const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.6, 24), vidro); tronco.position.set(0, -0.82, -0.35); tronco.rotation.x = -0.5; cerebro.add(tronco);

// ---- neurônios e conexões ----
const rr = sem(23); const nos = [];
const dentro = (x, y, z) => { const s = x < 0 ? -1 : 1; const hx = (Math.abs(x) - 0.33) / 0.27, hy = y / 0.62, hz = z / 0.88; return hx * hx + hy * hy + hz * hz < 1; };
while (nos.length < 190) { const x = (rr() - 0.5) * 1.4, y = (rr() - 0.5) * 1.8, z = (rr() - 0.5) * 2.2; if (dentro(x, y, z)) nos.push(new THREE.Vector3(x, y, z)); }
const noGeo = new THREE.SphereGeometry(1, 12, 10);
const noMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
const noInst = new THREE.InstancedMesh(noGeo, noMat, nos.length); cerebro.add(noInst);
const cor = new THREE.Color(); const dist0 = nos.map(n => n.length());
// arestas: 3 vizinhos mais próximos
const arestas = []; const seen = new Set();
nos.forEach((a, i) => { const viz = nos.map((b, j) => [a.distanceTo(b), j]).filter(([, j]) => j !== i).sort((x, y) => x[0] - y[0]).slice(0, 3); viz.forEach(([d, j]) => { const key = i < j ? i + '-' + j : j + '-' + i; if (!seen.has(key) && d < 0.62) { seen.add(key); arestas.push([i, j]); } }); });
const pos = [], au = [], aph = [], aid = [];
arestas.forEach(([i, j], k) => { pos.push(nos[i].x, nos[i].y, nos[i].z, nos[j].x, nos[j].y, nos[j].z); au.push(0, 1); const ph = rr(); aph.push(ph, ph); aid.push(Math.max(dist0[i], dist0[j]), Math.max(dist0[i], dist0[j])); });
const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('aU', new THREE.Float32BufferAttribute(au, 1)); lg.setAttribute('aPh', new THREE.Float32BufferAttribute(aph, 1)); lg.setAttribute('aD', new THREE.Float32BufferAttribute(aid, 1));
const lm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uGrow: { value: 0 } },
  vertexShader: 'attribute float aU; attribute float aPh; attribute float aD; uniform float uGrow; varying float vU; varying float vPh; varying float vOn; void main(){ vU = aU; vPh = aPh; vOn = smoothstep(aD - 0.0, aD + 0.0, uGrow * 1.6); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform float uT; varying float vU; varying float vPh; varying float vOn; void main(){ float head = fract(uT * 0.45 + vPh * 3.7); float d = abs(vU - head); float p = exp(-d * d * 120.0); vec3 base = vec3(0.15, 0.5, 0.9) * 0.35; vec3 pulso = mix(vec3(0.3,0.9,1.0), vec3(1.0,0.5,0.85), vPh) * 2.6; gl_FragColor = vec4((base + pulso * p) * vOn, (0.5 + p) * vOn); }' });
const linhas = new THREE.LineSegments(lg, lm); cerebro.add(linhas);
const m4 = new THREE.Matrix4(), v3 = new THREE.Vector3(), q = new THREE.Quaternion(); const um = new THREE.Vector3();

const T = { nos: 1.0, ondas: 3.2, contador: 4.5, fim: 7.2 };
E.update = (t) => {
  const p0 = outBack((t - 0.1) / 1.2, 1.2); cerebro.scale.setScalar(Math.max(p0, 0.001) * 2.5);
  cerebro.rotation.set(0.28 + 0.05 * Math.sin(t * 0.6), mix(1.35, 0.35, ss(t, 0, 9)), 0.0);
  rimMat.uniforms.uT.value = t; rimMat.uniforms.uOnda.value = ((t - T.ondas) * 0.9) % 2.4;
  const grow = cl((t - T.nos) / 2.0); lm.uniforms.uGrow.value = grow * 1.4; lm.uniforms.uT.value = t;
  nos.forEach((n, i) => { const on = outBack((t - T.nos - dist0[i] * 0.9) / 0.5, 1.8); const fire = 0.5 + 0.5 * Math.sin(t * (2 + (i % 5) * 0.7) + i); const s = 0.014 * Math.max(on, 0.0001) * (1 + 0.8 * Math.pow(fire, 6)); m4.compose(n, q.identity(), um.setScalar(s)); noInst.setMatrixAt(i, m4); cor.set(i % 3 ? '#5ad7ff' : '#ff7ac8').multiplyScalar(1.0 + 2.2 * Math.pow(fire, 6)); noInst.setColorAt(i, cor); });
  noInst.instanceMatrix.needsUpdate = true; noInst.instanceColor.needsUpdate = true;
  const d = mix(13, 11, ss(t, 0, 7)), az = mix(0.0, 0.0, 1), el = 0.12;
  camera.position.set(mix(-1.6, 0, ss(t, T.fim, 8.4)), 0.4, d); camera.lookAt(mix(-1.6, 0, ss(t, T.fim, 8.4)), 0, 0);
};
for (const k of [0.8, 2, 3.4, 5, 6.6, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, 0.4, 1.1) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.4) / 0.8)) * 26; texto(c, 'BILHÕES DE', 100 * S, (230 + dy) * S, { tam: 82 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'CONEXÕES', 100 * S, (320 + dy) * S, { tam: 82 * S, peso: 900, cor: '#5ad7ff', alfa: a1 }); texto(c, 'um pensamento é uma onda de luz', 102 * S, (372 + dy) * S, { tam: 28 * S, peso: 700, cor: '#9fb8d6', alfa: a1 }); }
  const a2 = ss(t, T.contador, T.contador + 0.6) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a2 > 0.01) { const n = Math.round(86 * outCubic((t - T.contador) / 1.8)); caixa(c, 100 * S, 770 * S, 560 * S, 190 * S, 24 * S, `rgba(8,20,36,${0.75 * a2})`, `rgba(90,215,255,${0.5 * a2})`, 2 * S);
    texto(c, 'NEURÔNIOS NO CÉREBRO HUMANO', 130 * S, 822 * S, { tam: 22 * S, peso: 700, cor: '#5ad7ff', alfa: a2, espaco: 3 * S }); texto(c, n + ' bilhões', 130 * S, 904 * S, { tam: 70 * S, peso: 900, cor: '#fff', alfa: a2 }); texto(c, 'Fonte: Herculano-Houzel, 2009', 130 * S, 940 * S, { tam: 20 * S, peso: 700, cor: '#7f9bb8', alfa: a2 }); }
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 30 * S; texto(c, 'AS IAS SE INSPIRAM NISSO', W / 2, (900 + dy) * S, { tam: 62 * S, peso: 900, cor: '#fff', alfa: a3, alinha: 'center' }); texto(c, 'REDES DE NEURÔNIOS ARTIFICIAIS', W / 2, (972 + dy) * S, { tam: 44 * S, peso: 900, cor: '#ff7ac8', alfa: a3, alinha: 'center' }); c.restore(); }
};
E.pronto();
