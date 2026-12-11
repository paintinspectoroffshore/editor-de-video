// Placa-mãe e chip: trilhas de cobre com pulsos de luz saindo do processador, câmera baixa deslizando sobre a placa.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const E = await criar({ dur: 9, fps: 24, fov: 32, sub: 12, bloom: 0.9, expo: 1.0, vig: 0.4, env: 0.5, contraste: 0.25 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#0b2230'], [0.5, '#050f18'], [1, '#02060a']], 0.5, 0.5, 0.8);
scene.add(new THREE.AmbientLight('#3b6a8a', 0.5));
const key = new THREE.SpotLight('#cfeaff', 700, 60, 0.7, 0.7, 1.5); key.position.set(-5, 14, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; scene.add(key, key.target);
const rim = new THREE.DirectionalLight('#ff6ec7', 0.35); rim.position.set(9, 3, -6); scene.add(rim);

const malha = (g, m, c = true) => { const x = new THREE.Mesh(g, m); x.castShadow = c; x.receiveShadow = true; return x; };
const BW = 19, BH = 11.5;
// ---- placa ----
const placaTex = texCanvas(2048, 1240, (x, w, h) => {
  x.fillStyle = '#0a2a35'; x.fillRect(0, 0, w, h); const r = sem(41);
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(20,90,110,${0.05 + r() * 0.07})`; x.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 4); }
  x.strokeStyle = 'rgba(210,230,240,0.55)'; x.lineWidth = 3; x.strokeRect(36, 36, w - 72, h - 72);
  x.fillStyle = 'rgba(210,230,240,0.7)'; x.font = '700 30px Inter'; const labs = ['U1', 'U2', 'U3', 'C12', 'C14', 'R7', 'R9', 'J1', 'Q4', 'L2']; for (let i = 0; i < 46; i++) x.fillText(labs[i % labs.length] + (i % 9), 100 + r() * (w - 300), 100 + r() * (h - 200));
  x.fillStyle = '#d9b45a'; for (let i = 0; i < 380; i++) { x.beginPath(); x.arc(80 + r() * (w - 160), 80 + r() * (h - 160), 4 + r() * 4, 0, 7); x.fill(); x.fillStyle = '#071a22'; x.beginPath(); x.arc(x._lx || 0, 0, 0, 0, 0); x.fillStyle = '#d9b45a'; }
  x.fillStyle = 'rgba(210,230,240,0.85)'; x.font = '900 54px Inter'; x.fillText('X-GO · REV 2.1', 120, h - 90);
});
const placa = malha(new RoundedBoxGeometry(BW, 0.4, BH, 4, 0.12), [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new THREE.MeshStandardMaterial({ map: placaTex, roughness: 0.55, metalness: 0.15 }) : new THREE.MeshStandardMaterial({ color: '#0a2a35', roughness: 0.6 })), false); placa.position.y = -0.2; placa.receiveShadow = true; scene.add(placa);

// ---- chip central ----
const chip = new THREE.Group(); scene.add(chip);
const chipTopo = texCanvas(512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#c9d2dc'); g.addColorStop(0.5, '#8d98a6'); g.addColorStop(1, '#b3bcc7'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.08})`; x.fillRect(Math.random() * w, Math.random() * h, 40 + Math.random() * 60, 1); } x.fillStyle = '#2a3340'; x.font = '900 120px Inter'; x.textAlign = 'center'; x.fillText('X-GO', w / 2, 250); x.font = '700 40px Inter'; x.fillText('PROCESSADOR · 8 NÚCLEOS', w / 2, 320); x.fillText('3,8 GHz', w / 2, 372); x.strokeStyle = '#2a3340'; x.lineWidth = 6; x.strokeRect(24, 24, w - 48, h - 48); });
const chipSub = malha(new RoundedBoxGeometry(3.6, 0.16, 3.6, 3, 0.04), new THREE.MeshStandardMaterial({ color: '#12353d', roughness: 0.5, metalness: 0.3 })); chipSub.position.y = 0.08; chip.add(chipSub);
const chipCorpo = malha(new RoundedBoxGeometry(2.9, 0.3, 2.9, 4, 0.06), [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new THREE.MeshStandardMaterial({ map: chipTopo, roughness: 0.28, metalness: 1 }) : new THREE.MeshStandardMaterial({ color: '#9aa4b0', roughness: 0.3, metalness: 1 }))); chipCorpo.position.y = 0.33; chip.add(chipCorpo);
const brilhoChip = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 6.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: texCanvas(256, 256, (x, w, h) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(60,220,255,0.65)'); g.addColorStop(0.5, 'rgba(40,120,255,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }) })); brilhoChip.rotation.x = -Math.PI / 2; brilhoChip.position.y = 0.02; scene.add(brilhoChip);
// pinos
const dourado = new THREE.MeshStandardMaterial({ color: '#d9b45a', roughness: 0.3, metalness: 1 });
const pinos = []; const NP = 14;
for (let lado = 0; lado < 4; lado++) for (let i = 0; i < NP; i++) { const f = (i + 0.5) / NP * 3.3 - 1.65; const p = malha(new THREE.BoxGeometry(0.1, 0.05, 0.26), dourado, false); const o = 1.88; const pos = lado === 0 ? [f, 0.18, -o] : lado === 1 ? [o, 0.18, f] : lado === 2 ? [f, 0.18, o] : [-o, 0.18, f]; p.position.set(...pos); if (lado % 2) p.rotation.y = Math.PI / 2; chip.add(p); pinos.push({ lado, i, pos }); }

// ---- trilhas com pulsos ----
const rr = sem(77);
const matTrilha = (cor, ph) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { cor: { value: new THREE.Color(cor) }, t: { value: 0 }, ph: { value: ph }, on: { value: 0 } },
  vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 cor; uniform float t, ph, on; varying float u; void main(){ float head = fract(t * 0.38 + ph); float d = u - head; d = d < 0.0 ? d + 1.0 : d; float pulso = pow(d, 26.0); float base = 0.16 * on; vec3 c = cor * (base + pulso * 2.4 * on) + vec3(1.0) * pulso * 0.9 * on; gl_FragColor = vec4(c, (base + pulso) * on); }' });
const trilhas = [];
const alvos = [];
pinos.forEach((pn, k) => {
  const [px, , pz] = pn.pos; const dir = pn.lado === 0 ? [0, -1] : pn.lado === 1 ? [1, 0] : pn.lado === 2 ? [0, 1] : [-1, 0];
  const pts = [new THREE.Vector3(px, 0.1, pz)]; let [cx, cz] = [px, pz];
  const seg = 0.5 + rr() * 1.2; cx += dir[0] * seg; cz += dir[1] * seg; pts.push(new THREE.Vector3(cx, 0.03, cz));
  const lado = rr() > 0.5 ? 1 : -1; const diag = 0.8 + rr() * 1.4;
  const perp = [-dir[1] * lado, dir[0] * lado]; cx += dir[0] * diag + perp[0] * diag; cz += dir[1] * diag + perp[1] * diag; pts.push(new THREE.Vector3(cx, 0.03, cz));
  const fim = 1.5 + rr() * 3.5; cx += dir[0] * fim; cz += dir[1] * fim; cx = THREE.MathUtils.clamp(cx, -BW / 2 + 1.0 + rr() * 0.9, BW / 2 - 1.0 - rr() * 0.9); cz = THREE.MathUtils.clamp(cz, -BH / 2 + 1.0 + rr() * 0.9, BH / 2 - 1.0 - rr() * 0.9); pts.push(new THREE.Vector3(cx, 0.03, cz));
  const cp = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) cp.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  const cor = ['#35e0ff', '#7a8cff', '#ff6ec7', '#ffcb5a'][k % 4];
  const mat = matTrilha(cor, rr()); const m = new THREE.Mesh(new THREE.TubeGeometry(cp, 90, 0.028, 4, false), mat); scene.add(m);
  const base = new THREE.Mesh(new THREE.TubeGeometry(cp, 90, 0.022, 4, false), new THREE.MeshBasicMaterial({ color: '#9a5f2b' }));  scene.add(base);
  trilhas.push({ mat, base, ord: k, ponta: pts[pts.length - 1] });
  alvos.push(pts[pts.length - 1]);
});
// componentes nas pontas
const smdMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.4, metalness: 0.4 }); const smdEnd = new THREE.MeshStandardMaterial({ color: '#d0d6de', roughness: 0.25, metalness: 1 });
const comps = alvos.map((p, i) => { const g = new THREE.Group(); const b = malha(new THREE.BoxGeometry(0.34, 0.12, 0.2), smdMat, false); const e1 = malha(new THREE.BoxGeometry(0.06, 0.13, 0.21), smdEnd, false); e1.position.x = -0.15; const e2 = e1.clone(); e2.position.x = 0.15; g.add(b, e1, e2); g.position.set(p.x, 0.06, p.z); g.rotation.y = rr() * 3; scene.add(g); return g; });
// capacitores e chips extras
const capMat = new THREE.MeshStandardMaterial({ color: '#dde3ea', roughness: 0.25, metalness: 1 });
for (let i = 0; i < 16; i++) { const g = new THREE.Group(); const c = malha(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 24), capMat); c.position.y = 0.25; const topo = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), new THREE.MeshStandardMaterial({ color: '#2a3340', metalness: 1, roughness: 0.4 })); topo.rotation.x = -Math.PI / 2; topo.position.y = 0.505; g.add(c, topo); const a = i / 16 * 6.28; g.position.set(Math.cos(a) * 6.2 + (rr() - 0.5), 0, Math.sin(a) * 3.6 + (rr() - 0.5)); scene.add(g); }
[[-6.6, 3.4, 1.8, 1.2], [6.6, -3.5, 1.8, 1.4], [-6.8, -3.5, 1.4, 1.0], [6.9, 3.3, 1.5, 1.1]].forEach(([x, z, w, d]) => { const m = malha(new RoundedBoxGeometry(w, 0.28, d, 3, 0.04), new THREE.MeshStandardMaterial({ color: '#15191f', roughness: 0.35, metalness: 0.6 })); m.position.set(x, 0.14, z); scene.add(m); const lt = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, d * 0.2), new THREE.MeshBasicMaterial({ color: '#4a5666' })); lt.rotation.x = -Math.PI / 2; lt.position.set(x, 0.285, z); scene.add(lt); });
// dedos dourados no conector
for (let i = 0; i < 40; i++) { const d = malha(new THREE.BoxGeometry(0.16, 0.03, 0.5), dourado, false); d.position.set(-6.4 + i * 0.33, 0.015, BH / 2 - 0.55); scene.add(d); }

const T = { trilhas: 1.4, passo: 0.035, titulo: 0.4, fim: 7.0 };
E.update = (t) => {
  chip.position.y = 0; const batida = 0.5 + 0.5 * Math.sin(t * 6);
  brilhoChip.material.opacity = 0.55 + 0.35 * batida * ss(t, 1.0, 2.0); brilhoChip.scale.setScalar(0.9 + 0.12 * batida);
  chipCorpo.material[2].emissive = new THREE.Color('#1fc8ff'); chipCorpo.material[2].emissiveIntensity = 0.05 + 0.2 * batida * ss(t, 1.0, 2.0);
  trilhas.forEach((tr) => { const on = ss(t, T.trilhas + tr.ord * T.passo, T.trilhas + tr.ord * T.passo + 0.5); tr.mat.uniforms.t.value = t; tr.mat.uniforms.on.value = on; });
  comps.forEach((g, i) => { g.scale.setScalar(Math.max(outBack((t - T.trilhas - 0.6 - i * T.passo) / 0.5, 1.6), 0.001)); });
  const f = ss(t, 0, 9);
  const az = THREE.MathUtils.degToRad(mix(-38, 16, f)), el = THREE.MathUtils.degToRad(mix(17, 40, ss(t, 0, 7)));
  const d = mix(15, 21, ss(t, 0, 4)) - 3 * ss(t, T.fim, 9);
  const alvo = new THREE.Vector3(mix(-3.0, 0, ss(t, 0.6, 3.5)), 0, mix(1, 0, ss(t, 0, 4)));
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
  key.position.set(-5 + Math.sin(t * 0.4) * 2, 14, 8); key.target.position.set(0, 0, 0);
};
for (const k of [0.8, 2, 3.4, 5, 6.6, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, T.titulo, T.titulo + 0.7) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - T.titulo) / 0.8)) * 26; texto(c, 'BILHÕES DE', 100 * S, (230 + dy) * S, { tam: 82 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'INTERRUPTORES', 100 * S, (320 + dy) * S, { tam: 82 * S, peso: 900, cor: '#35e0ff', alfa: a1 }); texto(c, 'cada trilha leva um sinal; cada pulso é um bit', 102 * S, (372 + dy) * S, { tam: 28 * S, peso: 700, cor: '#8fb4c6', alfa: a1 }); }
  const a2 = ss(t, 3.6, 4.2) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a2 > 0.01) { caixa(c, 100 * S, 790 * S, 600 * S, 160 * S, 24 * S, `rgba(6,22,32,${0.78 * a2})`, `rgba(53,224,255,${0.5 * a2})`, 2 * S); texto(c, 'TRANSISTORES EM UM CHIP ATUAL', 130 * S, 842 * S, { tam: 22 * S, peso: 700, cor: '#35e0ff', alfa: a2, espaco: 3 * S }); const n = Math.round(mix(0, 50, outCubic((t - 3.6) / 2.5))); texto(c, 'dezenas de bilhões', 130 * S, 912 * S, { tam: 54 * S, peso: 900, cor: '#fff', alfa: a2 * (n > 0 ? 1 : 0) }); }
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = 30 * S; texto(c, 'TUDO QUE VOCÊ FAZ NA TELA', W / 2, (900 + dy) * S, { tam: 56 * S, peso: 900, cor: '#fff', alfa: a3, alinha: 'center' }); texto(c, 'PASSA POR AQUI', W / 2, (970 + dy) * S, { tam: 56 * S, peso: 900, cor: '#ff6ec7', alfa: a3, alinha: 'center' }); c.restore(); }
};
E.pronto();
