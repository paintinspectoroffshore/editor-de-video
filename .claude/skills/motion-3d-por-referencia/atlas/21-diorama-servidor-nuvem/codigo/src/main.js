// Diorama: ilha flutuante com três servidores, uma nuvem de esferas e um celular. Pacotes de dados viajam por cabos.
import { criar, THREE, cl, ss, mix, outBack, outElastic, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const E = await criar({ dur: 9, fps: 24, fov: 22, sub: 12, bloom: 0.25, expo: 1.05, vig: 0.14, env: 0.85, contraste: 0.12 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#e9f5ff'], [0.55, '#bcd9fb'], [1, '#86aef0']], 0.5, 0.35, 0.9);
scene.add(new THREE.HemisphereLight('#ffffff', '#9ab4e8', 0.8));
E.luzChave('#fff2e0', 3.0, new THREE.Vector3(-6, 11, 7), 7);
const frio = new THREE.DirectionalLight('#9ec4ff', 1.0); frio.position.set(7, 3, -5); scene.add(frio);

const M = (c, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const malha = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };
const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 4, r);
const ilha = new THREE.Group(); scene.add(ilha);

// ---- terreno ----
const topo = malha(new THREE.CylinderGeometry(4.3, 4.3, 0.5, 8, 1).rotateY(Math.PI / 8), [M('#a9dc8d', 0.9), M('#a9dc8d', 0.9), M('#8bc872', 0.9)]);
const borda = malha(new THREE.CylinderGeometry(4.35, 4.1, 0.6, 8, 1).rotateY(Math.PI / 8), M('#8d6b52', 0.95)); borda.position.y = -0.5;
const rocha = (() => { const g = new THREE.ConeGeometry(4.1, 3.4, 8, 6).rotateY(Math.PI / 8); const p = g.attributes.position, r = sem(7); for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > -1.69) { p.setXYZ(i, p.getX(i) * (1 + (r() - 0.5) * 0.22), y + (r() - 0.5) * 0.28, p.getZ(i) * (1 + (r() - 0.5) * 0.22)); } } g.rotateX(Math.PI); g.computeVertexNormals(); return malha(g, new THREE.MeshStandardMaterial({ color: '#7d6048', roughness: 0.95, flatShading: true })); })();
rocha.position.y = -2.5;
ilha.add(topo, borda, rocha);
for (let i = 0; i < 6; i++) { const l = malha(rbox(0.7, 0.06, 0.55, 0.03), M('#f6ecd9', 0.8)); l.position.set(1.9 + i * 0.08, 0.27, 0.9 - i * 0.62); l.rotation.y = (i % 2 ? 0.12 : -0.1); ilha.add(l); }
[[-3.2, 2.2, 1.0], [3.4, -1.9, 0.85], [-3.5, -1.4, 0.75], [2.8, 3.0, 0.6]].forEach(([x, z, s]) => { const g = new THREE.Group(); const tr = malha(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 8), M('#8b5e3c')); tr.position.y = 0.5; const c1 = malha(new THREE.SphereGeometry(0.55, 16, 12), M('#5fbf7a', 0.85)); c1.position.y = 1.05; const c2 = malha(new THREE.SphereGeometry(0.4, 16, 12), M('#74d08c', 0.85)); c2.position.set(0.18, 1.5, 0.05); g.add(tr, c1, c2); g.position.set(x, 0.25, z); g.scale.setScalar(s); ilha.add(g); });
{ const r = sem(4); for (let i = 0; i < 18; i++) { const f = malha(new THREE.SphereGeometry(0.07, 8, 8), M(['#ff7a59', '#ffd166', '#ffffff'][i % 3], 0.6)); const a = r() * 6.28, d = 1.5 + r() * 2.3; f.position.set(Math.cos(a) * d, 0.3, Math.sin(a) * d); ilha.add(f); } }

// ---- servidores ----
const leds = [];
const servidores = [-1.45, 0, 1.45].map((x, k) => {
  const g = new THREE.Group(); const alt = 2.2 - k * 0.3;
  const corpo = malha(rbox(1.15, alt, 1.2, 0.09), M(['#42557d', '#4b5f8a', '#3a4b70'][k], 0.35, 0.35)); corpo.position.y = alt / 2; g.add(corpo);
  const rs = sem(31 + k);
  for (let i = 0; i < 4 - (k === 2 ? 1 : 0); i++) {
    const painel = malha(rbox(0.98, 0.34, 0.06, 0.03), M('#27355a', 0.4, 0.5)); painel.position.set(0, 0.28 + i * 0.46, 0.6); g.add(painel);
    for (let j = 0; j < 5; j++) { const v = malha(new THREE.BoxGeometry(0.04, 0.16, 0.02), M('#17213c', 0.5)); v.position.set(-0.3 + j * 0.065, 0, 0.04); painel.add(v); }
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7dffb2', emissiveIntensity: 2 })); led.position.set(0.34, 0.06, 0.05); painel.add(led); leds.push({ led, ph: rs() * 6, k: i + k * 3 });
    const led2 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffb347', emissiveIntensity: 2 })); led2.position.set(0.25, 0.06, 0.05); painel.add(led2); leds.push({ led: led2, ph: rs() * 6 + 2, k: i + k * 3 + 1 });
  }
  g.position.set(x, 0.25, -0.5); ilha.add(g); return g;
});

// ---- nuvem ----
const nuvem = new THREE.Group();
const branco = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 });
for (const [x, y, z, r] of [[-1.3, 0, 0, 0.8], [-0.4, 0.45, 0.1, 1.0], [0.7, 0.3, -0.1, 0.95], [1.5, -0.05, 0.05, 0.7], [0.1, -0.1, 0.5, 0.75], [-0.6, -0.1, -0.5, 0.7], [0.8, -0.1, 0.5, 0.65]]) { const s = malha(new THREE.SphereGeometry(r, 32, 24), branco); s.position.set(x, y, z); nuvem.add(s); }
const base = malha(rbox(3.6, 0.5, 1.5, 0.25), branco); base.position.set(0.1, -0.5, 0); nuvem.add(base);
const seta = (() => { const sh = new THREE.Shape(); sh.moveTo(0, 0.45); sh.lineTo(0.42, 0); sh.lineTo(0.16, 0); sh.lineTo(0.16, -0.42); sh.lineTo(-0.16, -0.42); sh.lineTo(-0.16, 0); sh.lineTo(-0.42, 0); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 }); return malha(g, new THREE.MeshStandardMaterial({ color: '#ff7a59', roughness: 0.4, emissive: '#ff5a3a', emissiveIntensity: 0.25 })); })();
seta.position.set(0, 0.15, 1.0); nuvem.add(seta);
nuvem.position.set(0, 4.6, 0); scene.add(nuvem);
const nuvensFundo = [[-9, 3.5, -8, 1.0], [9, 5, -10, 1.2], [-6, 8, -12, 1.4], [8, 0, -9, 0.8]].map(([x, y, z, s]) => { const g = new THREE.Group(); nuvem.children.slice(0, 8).forEach(o => { const c = new THREE.Mesh(o.geometry, o.material); c.position.copy(o.position); g.add(c); }); g.position.set(x, y, z); g.scale.setScalar(s * 1.2); scene.add(g); return g; });

// ---- celular ----
const cel = new THREE.Group();
const telaTex = texCanvas(256, 512, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff7a59'; x.fillRect(0, 0, w, 150); x.fillStyle = '#fff'; x.font = '900 40px Inter'; x.textAlign = 'center'; x.fillText('Meu site', w / 2, 90); x.fillStyle = '#dbe7ff'; for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(24, 180 + i * 80, w - 48, 62, 14); x.fill(); } x.fillStyle = '#42557d'; x.fillRect(24, 440, w - 48, 46); x.fillStyle = '#fff'; x.font = '700 24px Inter'; x.fillText('Comprar', w / 2, 472); });
cel.add(malha(rbox(0.9, 1.75, 0.12, 0.1), M('#1d2742', 0.3, 0.6)));
const telaC = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.6), new THREE.MeshBasicMaterial({ map: telaTex, toneMapped: false })); telaC.position.z = 0.065; cel.add(telaC);
const suporte = malha(rbox(0.5, 0.5, 0.35, 0.08), M('#f6ecd9', 0.7)); suporte.position.set(0, -1.0, -0.1); cel.add(suporte);
cel.position.set(2.8, 1.45, 1.85); cel.rotation.set(-0.12, -0.6, 0); ilha.add(cel);

// ---- cabos e pacotes ----
const pontaServ = servidores.map((g, i) => new THREE.Vector3(g.position.x, 0.25 + (2.2 - i * 0.3) + 0.05, g.position.z));
const cabosSobe = pontaServ.map((p) => new THREE.CatmullRomCurve3([p, p.clone().add(new THREE.Vector3(0, 0.8, 0)), new THREE.Vector3(p.x * 0.4, 3.4, 0.1), new THREE.Vector3(p.x * 0.25, 4.15, 0.1)]));
const caboCel = new THREE.CatmullRomCurve3([new THREE.Vector3(1.4, 4.4, 0.8), new THREE.Vector3(2.8, 4.4, 1.6), new THREE.Vector3(3.4, 3.2, 1.9), new THREE.Vector3(3.0, 2.4, 1.85)]);
const todosCabos = [...cabosSobe, caboCel];
const cabosM = todosCabos.map(c => { const m = malha(new THREE.TubeGeometry(c, 60, 0.035, 8, false), M('#2b3a63', 0.5, 0.2)); m.castShadow = false; scene.add(m); return m; });
const pacotes = []; const cores = ['#ff7a59', '#ffd166', '#5fe0a3', '#7fb4ff'];
todosCabos.forEach((c, ci) => { for (let k = 0; k < 4; k++) { const m = malha(rbox(0.16, 0.16, 0.16, 0.04), new THREE.MeshStandardMaterial({ color: cores[(ci + k) % 4], emissive: cores[(ci + k) % 4], emissiveIntensity: 0.6, roughness: 0.4 })); scene.add(m); pacotes.push({ m, c, off: k / 4 + ci * 0.11, ci }); } });

const T = { ilha: 0.1, serv: 1.2, nuvem: 3.0, cabo: 3.8, cel: 4.6, flui: 5.2, fim: 7.5 };
E.update = (t) => {
  const pi = outBack((t - T.ilha) / 1.0, 1.3); ilha.scale.setScalar(Math.max(pi, 0.001)); ilha.position.y = 0.12 * Math.sin(t * 1.1);
  servidores.forEach((g, i) => { const p = outElastic((t - T.serv - i * 0.35) / 0.9); g.scale.set(1, Math.max(p, 0.001), 1); g.visible = t > T.serv + i * 0.35; });
  const pn = outElastic((t - T.nuvem) / 1.0); nuvem.scale.setScalar(Math.max(pn, 0.001)); nuvem.position.y = 4.6 + 0.12 * Math.sin(t * 1.3 + 1) + ilha.position.y * 0.6;
  seta.position.y = 0.15 + 0.07 * Math.sin(t * 3);
  const pc = outBack((t - T.cel) / 0.8, 1.6); cel.scale.setScalar(Math.max(pc, 0.001));
  cabosM.forEach((m, i) => { m.visible = t > T.cabo + (i === 3 ? 0.9 : i * 0.15); });
  leds.forEach(l => { const on = t > T.serv + 0.9 ? 0.5 + 0.5 * Math.sin(t * (4 + l.k % 3) + l.ph) : 0; l.led.material.emissiveIntensity = 0.2 + 2.6 * Math.max(0, on); });
  pacotes.forEach(p => { const f = ((t - T.flui) * 0.28 + p.off) % 1; const ok = t > T.flui + p.ci * 0.15 && (t < T.fim + 0.8); p.m.visible = ok; if (!ok) return; p.m.position.copy(p.c.getPoint(f)); p.m.position.x += ilha.position.x; p.m.scale.setScalar(Math.sin(f * Math.PI) * 0.9 + 0.2); p.m.rotation.set(t * 3, t * 2, 0); });
  const az = THREE.MathUtils.degToRad(mix(38, 14, ss(t, 0, 9))), el = THREE.MathUtils.degToRad(mix(24, 18, ss(t, 0, 9)));
  const d = mix(35, 38, ss(t, T.fim - 0.2, 9)) - 2.5 * ss(t, 0, 2);
  const alvo = new THREE.Vector3(-1.9, 2.2, 0);
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [1, 2.6, 4.2, 5.6, 6.8, 8.6]) E.KEYS.push({ id: 'k' + k, t: k });

const ROTULOS = [['1', 'SERVIDOR', 'guarda o seu site', () => new THREE.Vector3(-1.4, 2.4, -0.5), T.serv + 1.2, '#ff7a59', -440, 40], ['2', 'NUVEM', 'entrega para todo lugar', () => new THREE.Vector3(1.6, 5.2, 0), T.nuvem + 1.0, '#5b8def', 80, -90], ['3', 'SEU CELULAR', 'recebe em segundos', () => new THREE.Vector3(3.2, 1.2, 1.9), T.cel + 1.0, '#27b37a', 80, 130]];
E.overlay = (c, t) => {
  const a1 = ss(t, 0.3, 1.0) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.8)) * 24; texto(c, 'ONDE MORA', 100 * S, (230 + dy) * S, { tam: 84 * S, peso: 900, cor: '#14305e', alfa: a1 }); texto(c, 'O SEU SITE?', 100 * S, (322 + dy) * S, { tam: 84 * S, peso: 900, cor: '#ff6a45', alfa: a1 }); }
  ROTULOS.forEach(([n, nome, sub, fn, ti, cor, dx, dy]) => {
    const al = ss(t, ti, ti + 0.4) * (1 - ss(t, T.fim, T.fim + 0.5)); if (al < 0.01) return;
    const p = fn(); p.x += ilha.position.x; const [x, y] = E.tela(p); const w = 400 * S, h = 92 * S; const bx = x + dx * S, by = y + dy * S + (1 - outCubic((t - ti) / 0.5)) * 18 * S;
    c.save(); c.globalAlpha = al; c.strokeStyle = '#14305e'; c.lineWidth = 2.5 * S; c.beginPath(); c.moveTo(x, y); c.lineTo(dx < 0 ? bx + w : bx, by + h / 2); c.stroke(); c.fillStyle = '#14305e'; c.beginPath(); c.arc(x, y, 6 * S, 0, 7); c.fill();
    c.shadowColor = 'rgba(20,48,94,0.25)'; c.shadowBlur = 20 * S; c.shadowOffsetY = 6 * S; caixa(c, bx, by, w, h, 22 * S, '#ffffff'); c.restore();
    c.save(); c.globalAlpha = al; caixa(c, bx + 14 * S, by + 18 * S, 56 * S, 56 * S, 28 * S, cor); texto(c, n, bx + 42 * S, by + 56 * S, { tam: 32 * S, peso: 900, cor: '#fff', alinha: 'center' });
    texto(c, nome, bx + 84 * S, by + 44 * S, { tam: 30 * S, peso: 900, cor: '#14305e', espaco: 1 * S }); texto(c, sub, bx + 84 * S, by + 74 * S, { tam: 22 * S, peso: 700, cor: '#5b6b8c' }); c.restore();
  });
  const a3 = ss(t, T.fim + 0.3, T.fim + 0.9);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.3) / 0.7)) * 22; texto(c, 'TODO SITE COMEÇA', 100 * S, (780 + dy) * S, { tam: 62 * S, peso: 900, cor: '#14305e', alfa: a3 }); texto(c, 'NUM COMPUTADOR', 100 * S, (852 + dy) * S, { tam: 62 * S, peso: 900, cor: '#ff6a45', alfa: a3 }); texto(c, 'SEMPRE LIGADO', 100 * S, (924 + dy) * S, { tam: 62 * S, peso: 900, cor: '#ff6a45', alfa: a3 }); }
};
E.pronto();
