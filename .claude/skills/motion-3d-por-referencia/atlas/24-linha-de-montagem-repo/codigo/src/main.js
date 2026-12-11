// Linha de montagem: caixotes de código entram, passam por duas máquinas e saem como instalador pronto.
import { criar, THREE, cl, ss, mix, outBack, outElastic, outCubic, inOut, sem, texto, caixa, texCanvas, roughNoise } from './lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const E = await criar({ dur: 10, fps: 24, fov: 24, sub: 12, bloom: 0.15, expo: 1.05, vig: 0.2, env: 0.8, contraste: 0.14 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#fff3d6'], [0.6, '#f8dba6'], [1, '#e9b97c']], 0.5, 0.4, 0.9);
scene.add(new THREE.HemisphereLight('#fff6e6', '#c79a6a', 0.7));
E.luzChave('#fff0d8', 3.1, new THREE.Vector3(-9, 15, 11), 16, 4096);
const frio = new THREE.DirectionalLight('#bcd7ff', 0.8); frio.position.set(10, 5, -6); scene.add(frio);

const M = (c, r = 0.55, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const malha = (g, m, cast = true) => { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = true; return x; };
const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 4, r);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshStandardMaterial({ color: '#f0cf96', roughness: 0.95 })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);
// ---- esteira ----
const L = 23, V = 3.4;
const esteiraTex = texCanvas(256, 128, (x, w, h) => { x.fillStyle = '#3d4658'; x.fillRect(0, 0, w, h); x.fillStyle = '#4b566c'; for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 4, 0, 52, h); x.fillStyle = '#2b3242'; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); }, true);
esteiraTex.repeat.set(L / 1.5 / 1, 1);
const corpoE = malha(rbox(L, 0.5, 2.4, 0.12), M('#2f3748', 0.5, 0.4)); corpoE.position.set(0, 0.25, 0); scene.add(corpoE);
const topoE = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.3, 2.0), new THREE.MeshStandardMaterial({ map: esteiraTex, roughness: 0.8 })); topoE.rotation.x = -Math.PI / 2; topoE.position.y = 0.512; topoE.receiveShadow = true; scene.add(topoE);
for (const z of [-1.25, 1.25]) { const b = malha(rbox(L, 0.16, 0.14, 0.05), M('#ffc247', 0.4)); b.position.set(0, 0.55, z); scene.add(b); }
for (let i = -4; i <= 4; i++) for (const z of [-0.9, 0.9]) { const p = malha(rbox(0.35, 0.5, 0.35, 0.06), M('#2a3040', 0.6)); p.position.set(i * 2.6, -0.25 + 0.0, z); p.position.y = 0.0 - 0.0; scene.add(p); }

// ---- máquinas ----
const sinais = [];
function maquina(x, cor, corTopo) {
  const g = new THREE.Group(); g.position.x = x;
  for (const z of [-1.45, 1.45]) { const p = malha(rbox(2.8, 2.0, 0.5, 0.1), M(cor, 0.4, 0.15)); p.position.set(0, 1.5, z); g.add(p); }
  const topo = malha(rbox(2.8, 0.7, 3.4, 0.12), M(corTopo, 0.4, 0.15)); topo.position.set(0, 2.75, 0); g.add(topo);
  const luz = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.06), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7dffb2', emissiveIntensity: 1 })); luz.position.set(0, 2.38, 1.72); g.add(luz);
  const luz2 = luz.clone(); luz2.position.z = -1.72; g.add(luz2);
  g.userData.luz = [luz, luz2]; scene.add(g); return g;
}
const m1 = maquina(-3.6, '#2fb5a8', '#25968b'), m2 = maquina(3.2, '#ff8a4c', '#e8723a');
// engrenagens (m1) e rolo de fita (m2)
function engrenagem(r, dentes, esp) { const s = new THREE.Shape(); const n = dentes * 2; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, rr = i % 2 ? r : r * 1.18; const aa = a + (i % 2 ? 0 : 0); const px = Math.cos(aa) * rr, py = Math.sin(aa) * rr; i ? s.lineTo(px, py) : s.moveTo(px, py); } const h = new THREE.Path(); h.absarc(0, 0, r * 0.35, 0, Math.PI * 2, true); s.holes.push(h); const g = new THREE.ExtrudeGeometry(s, { depth: esp, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); g.translate(0, 0, -esp / 2); return g; }
const gA = malha(engrenagem(0.75, 10, 0.3), M('#ffd166', 0.3, 0.5)), gB = malha(engrenagem(0.5, 8, 0.3), M('#ff6b6b', 0.3, 0.5));
gA.position.set(-0.45, 3.65, 1.45); gB.position.set(0.55, 3.75, 1.45); m1.add(gA, gB);
const rolo = malha(new THREE.TorusGeometry(0.55, 0.22, 16, 40), M('#fff', 0.5)); rolo.position.set(0, 3.6, 0); m2.add(rolo);
const fita = malha(rbox(0.3, 0.08, 3.5, 0.03), M('#ffc247', 0.4)); fita.position.set(0, 3.25, 0); m2.add(fita);
const chamine = malha(new THREE.CylinderGeometry(0.28, 0.34, 0.9, 20), M('#25968b', 0.4, 0.3)); chamine.position.set(1.0, 3.5, -0.9); m1.add(chamine);
const vapor = Array.from({ length: 7 }, (_, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.8, depthWrite: false })); scene.add(s); return { s, i }; });

// ---- placas (sinais) ----
function placaTexto(l1, l2, cor, w = 520, h = 190) { return texCanvas(w, h, (x) => { x.clearRect(0, 0, w, h); x.fillStyle = cor; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 34); x.fill(); x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.roundRect(6, 6, w - 12, 60, [34, 34, 0, 0]); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 62px Inter'; x.fillText(l1, w / 2, 100); x.font = '700 34px Inter'; x.fillText(l2, w / 2, 150); }); }
function sinal(x, l1, l2, cor, y = 5.6) { const g = new THREE.Group(); const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.54), new THREE.MeshBasicMaterial({ map: placaTexto(l1, l2, cor), transparent: true, toneMapped: false })); pl.position.y = y; g.add(pl); for (const dx of [-1.6, 1.6]) { const p = malha(new THREE.CylinderGeometry(0.06, 0.06, y - 0.6, 8), M('#444b5e', 0.5, 0.5)); p.position.set(dx, (y - 0.6) / 2 + 0.3, -0.05); g.add(p); } g.position.set(x, 0, -2.5); g.userData.pl = pl; scene.add(g); return g; }
const sinais3 = [sinal(-9.2, 'GITHUB', 'o código do projeto', '#3b4668', 4.0), sinal(-3.6, 'COMPILA', 'vira programa', '#1f9d92', 4.7), sinal(3.2, 'EMPACOTA', 'tudo num arquivo só', '#e8723a', 4.7), sinal(9.2, 'INSTALADOR', 'um clique e pronto', '#17a867', 4.0)];

// ---- caixotes na entrada (pilha) ----
const madeira = M('#d9a066', 0.75);
const pilha = new THREE.Group(); scene.add(pilha);
[[-10.7, 0.5, -0.1], [-10.7, 1.4, -0.1], [-11.6, 0.5, 0.2], [-11.2, 0.5, -1.0]].forEach(([x, y, z], i) => { const c = malha(rbox(0.9, 0.9, 0.9, 0.08), madeira); c.position.set(x, y + 0.0, z); c.rotation.y = i * 0.3; pilha.add(c); });

// ---- itens que percorrem a esteira ----
const etiquetaCodigo = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#d9a066'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a9733c'; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#fff7e6'; x.beginPath(); x.roundRect(40, 60, w - 80, 136, 20); x.fill(); x.fillStyle = '#3b4668'; x.font = '900 84px Inter'; x.textAlign = 'center'; x.fillText('{ }', w / 2, 150); x.font = '700 26px Inter'; x.fillText('código', w / 2, 184); });
const etiquetaPronto = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#f4f7ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#17a867'; x.beginPath(); x.roundRect(36, 128, w - 72, 78, 39); x.fill(); x.fillStyle = '#fff'; x.font = '900 31px Inter'; x.textAlign = 'center'; x.fillText('INSTALAR', w / 2, 177); x.fillStyle = '#3b4668'; x.font = '900 46px Inter'; x.fillText('X-GO', w / 2, 90); });
const matFace = (tex, base) => [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }) : new THREE.MeshStandardMaterial({ color: base, roughness: 0.6 }));
function criaItem() {
  const g = new THREE.Group();
  const caixote = malha(rbox(1.0, 1.0, 1.0, 0.09), matFace(etiquetaCodigo, '#d9a066')); caixote.position.y = 0.5;
  const compil = new THREE.Group(); const cb = malha(rbox(1.0, 0.9, 1.0, 0.12), M('#aeb9d0', 0.3, 0.7)); cb.position.y = 0.45; const eng = malha(engrenagem(0.3, 8, 0.12), M('#ffd166', 0.3, 0.5)); eng.position.set(0, 0.45, 0.55); compil.add(cb, eng); compil.userData.eng = eng;
  const pacote = new THREE.Group(); const pb = malha(rbox(1.1, 0.95, 1.1, 0.1), M('#c98b4b', 0.8)); pb.position.y = 0.475; const fx1 = malha(rbox(0.22, 0.98, 1.14, 0.04), M('#ffc247', 0.4)); fx1.position.y = 0.48; const fx2 = malha(rbox(1.14, 0.98, 0.22, 0.04), M('#ffc247', 0.4)); fx2.position.y = 0.48; pacote.add(pb, fx1, fx2);
  const pronto = malha(rbox(1.15, 0.95, 1.15, 0.12), matFace(etiquetaPronto, '#f4f7ff')); pronto.position.y = 0.475;
  g.add(caixote, compil, pacote, pronto); g.userData = { caixote, compil, pacote, pronto }; scene.add(g); return g;
}
const itens = Array.from({ length: 8 }, (_, i) => ({ g: criaItem(), t0: 0.2 + i * 1.15 }));

// ---- peça final (herói) ----
const heroi = new THREE.Group();
const hb = malha(rbox(2.4, 1.9, 2.4, 0.2), matFace(etiquetaPronto, '#f4f7ff')); hb.position.y = 0.95; heroi.add(hb);
const pedestal = malha(rbox(3.4, 0.4, 3.4, 0.15), M('#3b4668', 0.5, 0.3)); pedestal.position.y = 0.2; heroi.add(pedestal); hb.position.y = 1.4;
const check = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#17a867'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(34, 66); x.lineTo(56, 88); x.lineTo(96, 42); x.stroke(); }), transparent: true, toneMapped: false })); check.position.set(0, 3.2, 0.2); heroi.add(check);
heroi.position.set(10.4, 0.5, 2.0); scene.add(heroi);
const NC = 140, conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.14, 0.03), new THREE.MeshStandardMaterial({ roughness: 0.4 }), NC); scene.add(conf);
const rc = sem(5), cvx = []; const cc = new THREE.Color();
for (let i = 0; i < NC; i++) { const a = rc() * 6.283, v = 2 + rc() * 5; cvx.push({ v: new THREE.Vector3(Math.cos(a) * v * 0.6, 4 + rc() * 4, Math.sin(a) * v * 0.6), r: new THREE.Vector3(rc() * 8, rc() * 8, rc() * 8), s: 0.6 + rc() }); conf.setColorAt(i, cc.set(['#ff7a59', '#ffd166', '#17a867', '#5b8def', '#ffffff'][i % 5])); }
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), eu = new THREE.Euler(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();

const X0 = -10.6, T = { hero: 6.4, clique: 7.7 };
E.update = (t) => {
  esteiraTex.offset.x = -(t * V / 1.5) % 1;
  gA.rotation.z = t * 2.0; gB.rotation.z = -t * 2.0 * 1.5 + 0.3; rolo.rotation.y = t * 3; rolo.rotation.x = Math.PI / 2 + Math.sin(t * 2) * 0.15;
  let perto1 = 0, perto2 = 0;
  itens.forEach(({ g, t0 }) => {
    const x = X0 + (t - t0) * V; g.visible = x > X0 - 0.01 && x < 9.4; if (!g.visible) return;
    const u = g.userData; g.position.set(x, 0.512, 0.0);
    const v = x < -5.1 ? 0 : x < -2.1 ? 1 : x < 1.8 ? 1 : x < 4.7 ? 2 : 3;
    const lado = x < -5.1 ? 0 : x < -2.1 ? 0.5 : x < 1.8 ? 1 : x < 4.7 ? 1.5 : 3;
    u.caixote.visible = x < -3.6; u.compil.visible = x >= -3.6 && x < 3.2; u.pacote.visible = x >= 3.2 && x < 6.3; u.pronto.visible = x >= 6.3;
    u.compil.userData.eng.rotation.z = t * 3;
    g.rotation.y = x > 6.2 ? Math.sin((x - 6.2) * 1.4) * 0.35 : 0;
    const dd = (cx) => Math.max(0, 1 - Math.abs(x - cx) / 2.2); perto1 = Math.max(perto1, dd(-3.6)); perto2 = Math.max(perto2, dd(3.2));
    // cresce ao sair da máquina (pulo)
    const sai = x >= 3.2 ? 0 : 0; const pop = Math.exp(-Math.abs(x - (x < 0 ? -2.1 : 4.7)) * 3);
    g.scale.setScalar(1.4 * (1 + 0.1 * pop));
  });
  m1.userData.luz.forEach(l => l.material.emissiveIntensity = 0.3 + 3 * perto1); m2.userData.luz.forEach(l => l.material.emissiveIntensity = 0.3 + 3 * perto2);
  m1.position.y = 0.025 * Math.sin(t * 30) * perto1; m2.position.y = 0.025 * Math.sin(t * 26) * perto2;
  vapor.forEach(({ s, i }) => { const f = ((t * 0.55 + i / vapor.length) % 1); s.position.set(-3.6 + 1.0 + Math.sin(f * 6 + i) * 0.2, 4.1 + f * 2.4, -0.9); s.scale.setScalar(0.5 + f * 1.2); s.material.opacity = (1 - f) * 0.55 * ss(t, 0.5, 1.2); });
  sinais3.forEach((g, i) => { const p = outBack((t - 0.4 - i * 0.25) / 0.7, 1.6); g.scale.setScalar(Math.max(p, 0.001)); g.position.y = 0; });
  pilha.visible = true;
  const ph = outElastic((t - T.hero) / 1.0); heroi.scale.setScalar(Math.max(ph, 0.001)); heroi.rotation.y = -0.4 + Math.sin(t * 1.2) * 0.08;
  const pres = t > T.clique ? Math.exp(-(t - T.clique) * 8) * Math.sin((t - T.clique) * 30) * 0.05 : 0; hb.scale.set(1 + pres, 1 - pres * 1.5, 1 + pres);
  check.scale.setScalar(Math.max(outBack((t - T.clique - 0.15) / 0.5, 2.0), 0.001)); check.position.y = 3.2 + 0.1 * Math.sin(t * 3);
  const tc = t - T.clique;
  for (let i = 0; i < NC; i++) { const c = cvx[i]; if (tc < 0) { s3.setScalar(0); p3.set(0, 0, 0); } else { p3.set(10.4 + c.v.x * tc * 0.8, 2 + c.v.y * tc - 5 * tc * tc, 2.0 + c.v.z * tc * 0.8); s3.setScalar(tc < 2.2 ? c.s * (1 - ss(tc, 1.6, 2.2)) : 0); if (p3.y < 0.1) p3.y = 0.1; }
    eu.set(c.r.x * tc, c.r.y * tc, c.r.z * tc); qq.setFromEuler(eu); m4.compose(p3, qq, s3); conf.setMatrixAt(i, m4); }
  conf.instanceMatrix.needsUpdate = true;
  // câmera: segue a entrada, abre para tudo, vai ao herói
  const alvoX = mix(mix(-8, -0.5, ss(t, 0.6, 4.0)), 9.0, ss(t, 5.4, 7.0)), d = mix(mix(24, 31, ss(t, 0.6, 4.0)), 21, ss(t, 5.4, 7.0));
  const az = THREE.MathUtils.degToRad(mix(-18, -6, ss(t, 0, 10))), el = THREE.MathUtils.degToRad(mix(21, 24, ss(t, 0, 10)));
  const alvo = new THREE.Vector3(alvoX, mix(1.9, 2.8, ss(t, 5.4, 7.0)), 0);
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [1, 2.6, 4.2, 5.6, 7, 9]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, 0.3, 1.0) * (1 - ss(t, 5.0, 5.6));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.8)) * 24; texto(c, 'DO CÓDIGO', 100 * S, (870 + dy) * S, { tam: 70 * S, peso: 900, cor: '#2b3252', alfa: a1 }); texto(c, 'AO INSTALADOR', 100 * S, (946 + dy) * S, { tam: 70 * S, peso: 900, cor: '#e8723a', alfa: a1 }); }
  const a3 = ss(t, 8.0, 8.7);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - 8.0) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(255,243,214,0.95)'; c.shadowBlur = 26 * S; texto(c, 'PROJETO DO GITHUB', 100 * S, (840 + dy) * S, { tam: 58 * S, peso: 900, cor: '#2b3252', alfa: a3 }); texto(c, 'EM POUCOS CLIQUES', 100 * S, (910 + dy) * S, { tam: 58 * S, peso: 900, cor: '#17a867', alfa: a3 }); c.restore(); }
};
E.pronto();
