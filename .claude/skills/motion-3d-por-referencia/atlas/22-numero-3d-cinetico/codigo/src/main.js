// Tipografia 3D cinética: um número cromado que conta, estoura com confete e reflete no chão. Texto extrudado de verdade.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto } from './lib.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 12, bloom: 0.38, expo: 1.0, vig: 0.3, env: 1.0, contraste: 0.25, aberracao: 0.0016 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#3a1670'], [0.5, '#170a38'], [1, '#05020e']], 0.5, 0.55, 0.8);
const fonte = new FontLoader().parse(await (await fetch('./inter900.typeface.json')).json());

const cromo = new THREE.MeshPhysicalMaterial({ color: '#e6ecff', metalness: 1, roughness: 0.13, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.5 });
const coral = new THREE.MeshPhysicalMaterial({ color: '#ff5d8f', metalness: 0.2, roughness: 0.25, clearcoat: 1, emissive: '#ff2a6d', emissiveIntensity: 0.5 });
const mkGlifo = (ch, mat) => { const g = new TextGeometry(ch, { font: fonte, size: 2.4, depth: 0.7, curveSegments: 14, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 5 }); g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.min.x + bb.max.x) / 2, 0, -0.35); const m = new THREE.Mesh(g, mat); m.castShadow = true; return m; };
const palco = new THREE.Group(); scene.add(palco);
const CEL = 1.75;
const digitos = [0, 1, 2].map(() => Array.from({ length: 10 }, (_, d) => { const m = mkGlifo(String(d), cromo); m.visible = false; palco.add(m); return m; }));
const mais = mkGlifo('+', coral), pct = mkGlifo('%', coral); palco.add(mais, pct);
const FLOOR = -0.05;
const chao = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.4, color: '#000' })); chao.rotation.x = -Math.PI / 2; chao.position.y = FLOOR; chao.receiveShadow = true; scene.add(chao);
const brilhoChao = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,80,160,0.5)'); g.addColorStop(0.5, 'rgba(110,60,255,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() }));
brilhoChao.rotation.x = -Math.PI / 2; brilhoChao.position.y = FLOOR + 0.01; scene.add(brilhoChao);
// reflexo falso: clones espelhados sob o chão (o véu escuro do overlay apaga com a distância)
const refl = new THREE.Group(); refl.scale.y = -1; refl.position.y = FLOOR * 2; scene.add(refl);
const reflMats = { cromo: cromo.clone(), coral: coral.clone() }; reflMats.cromo.color.multiplyScalar(0.5); reflMats.coral.emissiveIntensity = 0.3;
const refMeshes = new Map();
const addRefl = (m) => { const r = new THREE.Mesh(m.geometry, m.material === coral ? reflMats.coral : reflMats.cromo); refMeshes.set(m, r); refl.add(r); };
digitos.flat().forEach(addRefl); addRefl(mais); addRefl(pct);

scene.add(new THREE.AmbientLight('#8060ff', 0.3));
E.luzChave('#ffffff', 2.2, new THREE.Vector3(-4, 9, 7), 9);
const lA = new THREE.PointLight('#ff3d8b', 120, 30, 2); scene.add(lA);
const lB = new THREE.PointLight('#35d6ff', 120, 30, 2); scene.add(lB);

const aneis = [0, 1, 2].map(i => { const a = new THREE.Mesh(new THREE.TorusGeometry(5.2 + i * 0.9, 0.025, 8, 160), new THREE.MeshBasicMaterial({ color: ['#ff4d94', '#8b6bff', '#35d6ff'][i], transparent: true, opacity: 0 })); a.rotation.x = Math.PI / 2; a.position.y = 1.2; scene.add(a); return a; });
const NC = 260, conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.16, 0.04), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 }), NC); scene.add(conf);
const rc = sem(9), cv = []; const cc = new THREE.Color();
for (let i = 0; i < NC; i++) { const a = rc() * 6.283, e = 0.2 + rc() * 0.9, v = 3 + rc() * 8; cv.push({ v: new THREE.Vector3(Math.cos(a) * Math.cos(e) * v, Math.sin(e) * v * 0.9 + 2, Math.sin(a) * Math.cos(e) * v * 0.5), r: new THREE.Vector3(rc() * 8, rc() * 8, rc() * 8), s: 0.6 + rc() }); conf.setColorAt(i, cc.set(['#ff4d94', '#ffd166', '#35d6ff', '#a78bfa', '#ffffff'][i % 5])); }
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), eu = new THREE.Euler(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();

const T = { entra: 0.3, conta: 1.5, fimC: 5.2, estoura: 5.2 };
const ALVO = 247;
const valor = (t) => Math.round(ALVO * inOut(cl((t - T.conta) / (T.fimC - T.conta))));
E.update = (t) => {
  const v = valor(t);
  const ds = [Math.floor(v / 100) % 10, Math.floor(v / 10) % 10, v % 10];
  const vis = [v >= 100, v >= 10, true];
  const cel = [{ m: mais, w: 1.5 }];
  digitos.forEach((arr, i) => { arr.forEach((m, d) => { m.visible = vis[i] && d === ds[i]; }); if (vis[i]) cel.push({ m: arr[ds[i]], w: CEL, i }); });
  cel.push({ m: pct, w: 2.4 });
  const total = cel.reduce((s, c) => s + c.w, 0); let x = -total / 2;
  const grupo = [...digitos.flat(), mais, pct];
  grupo.forEach(m => m.scale.setScalar(0.0001));
  cel.forEach((c, k) => {
    const cx = x + c.w / 2; x += c.w;
    const ti = T.entra + k * 0.12; const p = outBack((t - ti) / 0.9, 1.3);
    const pulso = t > T.estoura ? 1 + Math.exp(-(t - T.estoura) * 6) * Math.sin((t - T.estoura) * 26) * 0.07 : 1;
    c.m.position.set(cx, 0.11 * Math.sin(t * 1.3 + k * 0.7), (1 - cl(p)) * -9);
    c.m.scale.setScalar(Math.max(p, 0.0001) * pulso);
    c.m.rotation.set(0, (1 - cl(p)) * 2.4 + Math.sin(t * 0.8 + k) * 0.12, 0);
  });
  grupo.forEach(m => { const r = refMeshes.get(m); r.position.copy(m.position); r.rotation.copy(m.rotation); r.scale.copy(m.scale); r.visible = m.visible && m.scale.x > 0.001; });
  lA.position.set(Math.cos(t * 0.9) * 8, 4, Math.sin(t * 0.9) * 5 + 2); lB.position.set(Math.cos(t * 0.9 + 3.1) * 8, 4, Math.sin(t * 0.9 + 3.1) * 5 + 2);
  aneis.forEach((a, i) => { const p = cl((t - T.estoura - i * 0.12) / 1.3); a.scale.setScalar(0.5 + outCubic(p) * 2.2); a.material.opacity = p > 0 && p < 1 ? (1 - p) * 0.9 : 0; a.visible = a.material.opacity > 0; });
  const tc = t - T.estoura;
  for (let i = 0; i < NC; i++) { const c = cv[i]; if (tc < 0) { s3.setScalar(0); p3.set(0, 0, 0); } else { p3.set(c.v.x * tc * 0.7, 0.5 + c.v.y * tc - 3.5 * tc * tc, c.v.z * tc * 0.7 + 1); s3.setScalar(tc < 2.6 ? c.s * (1 - ss(tc, 1.9, 2.6)) : 0); if (p3.y < FLOOR) p3.y = FLOOR + 0.02; }
    eu.set(c.r.x * tc, c.r.y * tc, c.r.z * tc); qq.setFromEuler(eu); m4.compose(p3, qq, s3); conf.setMatrixAt(i, m4); }
  conf.instanceMatrix.needsUpdate = true;
  const az = Math.sin(t * 0.35) * 0.28 + mix(-0.25, 0.1, ss(t, 0, 9)), el = 0.19 + 0.07 * Math.sin(t * 0.5);
  const d = mix(15, 12.6, ss(t, 0, 5)) + 1.2 * ss(t, T.estoura, T.estoura + 0.4) - 1.0 * ss(t, T.estoura + 0.4, 9);
  const alvo = new THREE.Vector3(0, 1.15, 0);
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [0.9, 2.5, 4.4, 5.5, 6.4, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const [, yh] = E.tela(new THREE.Vector3(0, FLOOR, 0));
  const g = c.createLinearGradient(0, yh, 0, yh + 420 * S); g.addColorStop(0, 'rgba(14,6,32,0.35)'); g.addColorStop(1, 'rgba(8,3,18,0.93)'); c.fillStyle = g; c.fillRect(0, yh, W, H - yh);
  const a1 = ss(t, 0.4, 1.1);
  texto(c, 'SEU NEGÓCIO EM 12 MESES', W / 2, (150 + (1 - outCubic((t - 0.4) / 0.9)) * 20) * S, { tam: 38 * S, peso: 900, cor: '#ffffff', alfa: a1 * 0.9, alinha: 'center', espaco: 10 * S });
  const a2 = ss(t, 5.7, 6.4);
  if (a2 > 0.01) { const dy = (1 - outCubic((t - 5.7) / 0.7)) * 24; texto(c, 'DE CRESCIMENTO NAS VENDAS', W / 2, (900 + dy) * S, { tam: 54 * S, peso: 900, cor: '#fff', alfa: a2, alinha: 'center', sombra: '#ff2a6d' }); texto(c, 'exemplo ilustrativo', W / 2, (950 + dy) * S, { tam: 24 * S, peso: 700, cor: '#a89bd6', alfa: a2 * 0.8, alinha: 'center', espaco: 3 * S }); }
};
E.pronto();
