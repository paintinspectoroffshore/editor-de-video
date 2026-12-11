// Cofre: roda gira, travas recuam, a porta abre e revela um escudo holográfico cercado de cartões de dados.
import { criar, THREE, cl, ss, mix, outBack, outElastic, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 12, bloom: 0.22, expo: 0.95, vig: 0.4, env: 0.35, contraste: 0.28 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#1c2433'], [0.5, '#0d121c'], [1, '#04060a']], 0.5, 0.5, 0.8);
scene.add(new THREE.AmbientLight('#4f5f80', 0.3));
const spot = new THREE.SpotLight('#fff2e0', 420, 40, 0.5, 0.6, 1.6); spot.position.set(-6, 8, 12); spot.target.position.set(0, 0, 0); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0004; scene.add(spot, spot.target);
const azulL = new THREE.DirectionalLight('#6aa8ff', 1.3); azulL.position.set(8, 2, 3); scene.add(azulL);
const dourada = new THREE.PointLight('#ffb84a', 0, 30, 2); dourada.position.set(0, 0.2, -2.2); scene.add(dourada);

const aco = (cor, r = 0.32, m = 1) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m });
const malha = (g, m, c = true) => { const x = new THREE.Mesh(g, m); x.castShadow = c; x.receiveShadow = true; return x; };
const noiseTex = (() => { const t = texCanvas(512, 512, (x, w, h) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); const r = sem(3); for (let i = 0; i < 90000; i++) { const v = 100 + r() * 60; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(r() * w, r() * h, 2, 1); } }, true); t.colorSpace = THREE.NoColorSpace; return t; })();
const escovado = new THREE.MeshStandardMaterial({ color: '#5d6677', roughness: 0.42, metalness: 0.95, roughnessMap: noiseTex, bumpMap: noiseTex, bumpScale: 0.25 });
const escuro = new THREE.MeshStandardMaterial({ color: '#2a3140', roughness: 0.42, metalness: 1, roughnessMap: noiseTex });

const raiz = new THREE.Group(); scene.add(raiz);
// ---- moldura (corpo) com furo circular ----
function quadradoComFuro(w, r, furo, prof) { const s = new THREE.Shape(); const h = w / 2; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.absarc(h - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(h, h - r); s.absarc(h - r, h - r, r, 0, Math.PI / 2); s.lineTo(-h + r, h); s.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-h, -h + r); s.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5); const o = new THREE.Path(); o.absarc(0, 0, furo, 0, Math.PI * 2, true); s.holes.push(o); const g = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4, curveSegments: 64 }); g.translate(0, 0, -prof / 2); return g; }
const moldura = malha(quadradoComFuro(5.6, 0.5, 1.92, 1.1), escovado); raiz.add(moldura);
const bisel = malha(new THREE.TorusGeometry(1.95, 0.1, 16, 96), aco('#8d95a4', 0.3)); bisel.position.z = 0.56; raiz.add(bisel);
// rebites
for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const lado = i, f = (j + 0.5) / 8 * 4.6 - 2.3; const r = malha(new THREE.SphereGeometry(0.075, 12, 10), aco('#b9c0cc', 0.25)); const q = 2.55; r.position.set(i === 0 ? f : i === 1 ? q : i === 2 ? -f : -q, i === 0 ? -q : i === 1 ? f : i === 2 ? q : -f, 0.6); r.scale.z = 0.6; raiz.add(r); }
// dobradiças
for (const y of [-1.2, 1.2]) { const d = malha(new THREE.CylinderGeometry(0.18, 0.18, 0.9, 20), aco('#444c5c', 0.3)); d.position.set(-2.05, y, 0.62); raiz.add(d); }

// ---- câmara interna ----
const cam = new THREE.Group(); raiz.add(cam);
const parede = (w, h, p, x, y, z, rx, ry) => { const m = malha(new THREE.BoxGeometry(w, h, p), escuro); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); m.castShadow = false; cam.add(m); return m; };
parede(4.6, 4.6, 0.15, 0, 0, -4.2); parede(0.15, 4.6, 4.2, -2.25, 0, -2.1); parede(0.15, 4.6, 4.2, 2.25, 0, -2.1); parede(4.6, 0.15, 4.2, 0, 2.25, -2.1); const piso = parede(4.6, 0.15, 4.2, 0, -2.25, -2.1);
// luzes da câmara: faixas emissivas
const faixas = [-1, 1].map(x => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.6, 0.06), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffcc66', emissiveIntensity: 0 })); f.position.set(x * 2.12, 0, -1.0); cam.add(f); return f; });
// escudo holográfico
const escudoForma = (() => { const s = new THREE.Shape(); s.moveTo(0, 1.1); s.bezierCurveTo(0.35, 0.95, 0.75, 0.85, 0.95, 0.8); s.bezierCurveTo(0.95, 0.1, 0.8, -0.6, 0, -1.2); s.bezierCurveTo(-0.8, -0.6, -0.95, 0.1, -0.95, 0.8); s.bezierCurveTo(-0.75, 0.85, -0.35, 0.95, 0, 1.1); return s; })();
const escudo = new THREE.Group();
const eCorpo = malha(new THREE.ExtrudeGeometry(escudoForma, { depth: 0.25, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }), new THREE.MeshPhysicalMaterial({ color: '#2ee59d', emissive: '#12b97a', emissiveIntensity: 0.9, metalness: 0.2, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.88 }), false); eCorpo.position.z = -0.125;
const ck = (() => { const s = new THREE.Shape(); s.moveTo(-0.5, 0.0); s.lineTo(-0.3, -0.2); s.lineTo(-0.1, 0.0 - 0.0); s.lineTo(0.4, 0.5); s.lineTo(0.55, 0.35); s.lineTo(-0.1, -0.45); s.lineTo(-0.3, -0.45); s.lineTo(-0.65, -0.1); s.closePath(); return s; })();
const eCheck = malha(new THREE.ExtrudeGeometry(ck, { depth: 0.1, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffffff' }), false); eCheck.position.set(0, 0.05, 0.2); eCheck.scale.setScalar(0.95);
escudo.add(eCorpo, eCheck); escudo.position.set(0, 0, -2.6); cam.add(escudo);
// cartões de dados em órbita
function cartao(l1, cor) { const t = texCanvas(256, 160, (x, w, h) => { x.fillStyle = '#0d1a2a'; x.beginPath(); x.roundRect(0, 0, w, h, 22); x.fill(); x.strokeStyle = cor; x.lineWidth = 6; x.beginPath(); x.roundRect(5, 5, w - 10, h - 10, 18); x.stroke(); x.fillStyle = cor; x.font = '900 44px Inter'; x.textAlign = 'center'; x.fillText(l1, w / 2, 78); x.fillStyle = '#9fb3d9'; for (let i = 0; i < 3; i++) x.fillRect(48, 100 + i * 14, 160 - i * 40, 6); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.625), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, toneMapped: false })); return m; }
const cartoes = [['SENHAS', '#7fd9ff'], ['FOTOS', '#ff7ac2'], ['PIX', '#ffd166'], ['ARQUIVOS', '#a78bfa']].map(([n, c], i) => { const m = cartao(n, c); cam.add(m); return { m, i }; });
// poeira na luz
const poeiraG = new THREE.BufferGeometry(); { const r = sem(8), a = []; for (let i = 0; i < 260; i++) a.push((r() - 0.5) * 4, (r() - 0.5) * 4, -r() * 4); poeiraG.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); }
const poeira = new THREE.Points(poeiraG, new THREE.PointsMaterial({ color: '#ffd9a0', size: 0.045, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); cam.add(poeira);
// feixe de luz saindo
const feixe = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.6, 7, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#ffc870', transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
feixe.visible = false;

// ---- porta ----
const pivo = new THREE.Group(); pivo.position.set(-2.05, 0, 0.35); raiz.add(pivo);
const porta = new THREE.Group(); porta.position.x = 2.05; pivo.add(porta);
const corpoP = malha(new THREE.CylinderGeometry(1.9, 1.9, 0.6, 96).rotateX(Math.PI / 2), escovado); porta.add(corpoP);
const aneis = [1.55, 1.15].map((r, i) => { const a = malha(new THREE.TorusGeometry(r, 0.06, 12, 96), aco('#aeb6c4', 0.25)); a.position.z = 0.31; porta.add(a); return a; });
const discoCentro = malha(new THREE.CylinderGeometry(0.62, 0.7, 0.2, 64).rotateX(Math.PI / 2), aco('#d7dbe3', 0.2)); discoCentro.position.z = 0.4; porta.add(discoCentro);
const mostradorTex = texCanvas(512, 512, (x, w, h) => { x.fillStyle = '#10151f'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill(); x.strokeStyle = '#d7dbe3'; x.lineWidth = 6; x.beginPath(); x.arc(256, 256, 230, 0, 7); x.stroke(); for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, l = i % 5 ? 14 : 32; x.lineWidth = i % 5 ? 3 : 6; x.beginPath(); x.moveTo(256 + Math.cos(a) * 226, 256 + Math.sin(a) * 226); x.lineTo(256 + Math.cos(a) * (226 - l), 256 + Math.sin(a) * (226 - l)); x.stroke(); } x.fillStyle = '#d7dbe3'; x.font = '900 52px Inter'; x.textAlign = 'center'; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2; x.fillText(String(i * 10), 256 + Math.cos(a) * 160, 256 + Math.sin(a) * 160 + 18); } });
const mostrador = new THREE.Mesh(new THREE.CircleGeometry(0.58, 64), new THREE.MeshStandardMaterial({ map: mostradorTex, metalness: 0.5, roughness: 0.4 })); mostrador.position.z = 0.505; porta.add(mostrador);
const roda = new THREE.Group(); roda.position.z = 0.55; porta.add(roda);
roda.add(malha(new THREE.TorusGeometry(0.98, 0.08, 16, 80), aco('#e3e6ec', 0.18)));
for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const raio = malha(new THREE.CylinderGeometry(0.06, 0.06, 1.9, 14), aco('#e3e6ec', 0.18)); raio.rotation.z = a; roda.add(raio); const bo = malha(new THREE.SphereGeometry(0.15, 20, 16), aco('#e8a838', 0.25)); bo.position.set(Math.cos(a + Math.PI / 2) * 0.98, Math.sin(a + Math.PI / 2) * 0.98, 0); roda.add(bo); }
roda.add(malha(new THREE.SphereGeometry(0.2, 24, 18), aco('#e8a838', 0.2)));
const travas = [];
for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const g = new THREE.Group(); g.rotation.z = a; const b = malha(new THREE.CylinderGeometry(0.17, 0.17, 0.55, 20).rotateZ(Math.PI / 2), aco('#c9ced8', 0.22)); b.position.x = 2.1; g.add(b); porta.add(g); travas.push(b); }
// luz verde/vermelha de estado
const ledE = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 16), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ff3b3b', emissiveIntensity: 2 })); ledE.position.set(0.0, 1.55, 0.45); porta.add(ledE);

const T = { entra: 0.2, gira: 1.2, solta: 2.3, abre: 3.0, dentro: 4.6, fim: 7.2 };
E.update = (t) => {
  const girando = inOut(cl((t - T.gira) / 1.3));
  roda.rotation.z = -girando * Math.PI * 3.4 + Math.sin(t * 0.8) * 0.01; mostrador.rotation.z = girando * Math.PI * 5;
  const solta = outBack((t - T.solta) / 0.5, 1.0); travas.forEach((b, i) => { b.position.x = 2.1 - 0.6 * cl(solta) + (i % 2 ? 0 : 0); });
  ledE.material.emissive.set(t > T.solta ? '#35e08a' : '#ff3b3b'); ledE.material.emissiveIntensity = t > T.solta ? 2.4 : 1.2 + 1.2 * (Math.sin(t * 8) > 0 ? 1 : 0);
  const abre = inOut(cl((t - T.abre) / 1.7)); pivo.rotation.y = -abre * 1.75; pivo.position.z = 0.35;
  const luz = ss(t, T.abre + 0.2, T.abre + 1.6);
  dourada.intensity = 160 * luz; faixas.forEach(f => f.material.emissiveIntensity = 3.5 * luz); feixe.material.opacity = 0.1 * luz * (1 - ss(t, T.dentro, T.dentro + 1.2)); poeira.material.opacity = 0.9 * luz;
  poeira.position.y = Math.sin(t * 0.5) * 0.05;
  const ep = outElastic((t - T.abre - 0.8) / 1.0); escudo.scale.setScalar(Math.max(ep, 0.001)); escudo.rotation.y = Math.sin(t * 1.1) * 0.55; escudo.position.y = Math.sin(t * 1.6) * 0.08;
  cartoes.forEach(({ m, i }) => { const a = t * 0.9 + i * Math.PI / 2; const p = outBack((t - T.abre - 1.4 - i * 0.18) / 0.6, 1.4); m.scale.setScalar(Math.max(p, 0.001)); m.position.set(Math.cos(a) * 1.55, Math.sin(a * 1.3) * 0.5 + 0.1, -2.6 + Math.sin(a) * 1.0); m.rotation.y = -a * 0.0 + Math.cos(a) * 0.4; m.visible = p > 0.01; });
  raiz.rotation.y = mix(0.38, 0.0, ss(t, 0, 2.5)) + 0.04 * Math.sin(t * 0.6) * (1 - ss(t, T.dentro, 6)); raiz.scale.setScalar(Math.max(outBack((t - T.entra) / 1.0, 1.0), 0.001));
  const d = mix(mix(17, 14, ss(t, 0, 3)), 11.2, ss(t, T.dentro, T.fim)); const alvoX = mix(0, 0.0, 1);
  camera.position.set(mix(-2.9, 0.0, ss(t, 2.5, 4.6)) + 0.0, mix(0.6, 0.2, ss(t, 0, 3)), d);
  camera.lookAt(-2.3 * (1 - ss(t, 2.5, 4.6)), 0, mix(0, -2.2, ss(t, T.dentro, T.fim)));
  spot.position.set(-6 + Math.sin(t * 0.4) * 1.2, 8, 12);
};
for (const k of [0.9, 2, 3.4, 4.2, 5.5, 8.2]) E.KEYS.push({ id: 'k' + k, t: k });

const PASSOS = [['1', 'SENHA CERTA', T.gira + 0.3], ['2', 'TRAVAS SE SOLTAM', T.solta - 0.2], ['3', 'COFRE ABRE', T.abre + 0.3]];
E.overlay = (c, t) => {
  const a1 = ss(t, 0.5, 1.2) * (1 - ss(t, T.dentro, T.dentro + 0.6));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.5) / 0.8)) * 24; texto(c, 'SEUS DADOS', 100 * S, (230 + dy) * S, { tam: 80 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'TRANCADOS', 100 * S, (318 + dy) * S, { tam: 80 * S, peso: 900, cor: '#ffc870', alfa: a1 }); }
  PASSOS.forEach(([n, nome, ti], i) => { const al = ss(t, ti, ti + 0.4) * (1 - ss(t, T.dentro, T.dentro + 0.6)); if (al < 0.01) return; const y = (700 + i * 82) * S, x = 100 * S, p = outCubic((t - ti) / 0.5);
    c.save(); c.globalAlpha = al; c.translate((1 - p) * -30 * S, 0); caixa(c, x, y, 480 * S, 64 * S, 32 * S, 'rgba(20,28,44,0.85)', 'rgba(255,200,112,0.5)', 2 * S); c.fillStyle = '#ffc870'; c.beginPath(); c.arc(x + 32 * S, y + 32 * S, 22 * S, 0, 7); c.fill(); texto(c, n, x + 32 * S, y + 42 * S, { tam: 28 * S, peso: 900, cor: '#10151f', alinha: 'center' }); texto(c, nome, x + 72 * S, y + 43 * S, { tam: 28 * S, peso: 900, cor: '#fff', espaco: 2 * S }); c.restore(); });
  const a3 = ss(t, T.fim - 0.2, T.fim + 0.5);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim + 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 30 * S; texto(c, 'SEGURANÇA DE VERDADE', 100 * S, (230 + dy) * S, { tam: 62 * S, peso: 900, cor: '#fff', alfa: a3 }); texto(c, 'COMEÇA NA SENHA', 100 * S, (306 + dy) * S, { tam: 62 * S, peso: 900, cor: '#35e08a', alfa: a3 }); c.restore(); }
};
E.pronto();
