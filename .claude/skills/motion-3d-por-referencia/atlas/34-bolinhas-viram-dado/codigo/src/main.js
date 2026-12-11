// Dados em esferas: 96 bolinhas brancas caem num pote de vidro, saltam para uma grade 12 x 8 já coloridas por categoria
// e depois empilham em 4 torres (um gráfico de barras feito de bolinhas). 1 bolinha = 15 min; 96 bolinhas = 24 h.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.2, expo: 0.9, vig: 0.24, env: 0.3, contraste: 0.16, obturador: 0.6 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#f3f6fb'], [0.6, '#d9e1ee'], [1, '#aebbd0']], 0.5, 0.4, 0.85);
scene.add(new THREE.HemisphereLight('#ffffff', '#b8c4d8', 0.35));
const key = E.luzChave('#fffaf2', 1.9, new THREE.Vector3(-6, 14, 8), 10, 4096);
const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: '#d3dbe7', roughness: 0.85 })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; scene.add(chao);
// o chão some no fundo: anel de neblina feito com gradiente no shader do fundo + chão claro

// ---------- dados ----------
const R = 0.28, N = 96;
const CAT = [{ nome: 'DORMINDO', h: '8 h', n: 32, cor: '#5b6cff' }, { nome: 'TRABALHANDO', h: '8 h', n: 32, cor: '#ff6b5e' }, { nome: 'COMER E IR', h: '2 h', n: 8, cor: '#ffc23d' }, { nome: 'LIVRE', h: '6 h', n: 24, cor: '#22c3a6' }];
const catDe = []; CAT.forEach((c, k) => { for (let i = 0; i < c.n; i++) catDe.push(k); });

// ---------- bolinhas (InstancedMesh com cor por instância) ----------
const bolas = new THREE.InstancedMesh(new THREE.SphereGeometry(R, 32, 20), new THREE.MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }), N);
bolas.castShadow = true; bolas.receiveShadow = true; bolas.frustumCulled = false; /* a esfera de limite do InstancedMesh fica presa na 1ª posição: sem isso as bolinhas somem */ scene.add(bolas);
const branco = new THREE.Color('#e9ebf0'), corC = CAT.map(c => new THREE.Color(c.cor));

// pote de vidro (sem transmissão: transparente + borda clara, leve na GTX 750)
const pote = new THREE.Group(); scene.add(pote);
const RP = 1.65, HP = 3.4;
pote.add(new THREE.Mesh(new THREE.CylinderGeometry(RP, RP, HP, 64, 1, true), new THREE.MeshPhysicalMaterial({ color: '#dff3ff', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, side: THREE.DoubleSide, clearcoat: 1, depthWrite: false })));
pote.children[0].position.y = HP / 2;
const aro = new THREE.Mesh(new THREE.TorusGeometry(RP, 0.05, 12, 64), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.1, transparent: true, opacity: 0.7 })); aro.rotation.x = Math.PI / 2; aro.position.y = HP; pote.add(aro);
const fundo = new THREE.Mesh(new THREE.CylinderGeometry(RP, RP, 0.12, 64), new THREE.MeshPhysicalMaterial({ color: '#e9f6ff', transparent: true, opacity: 0.45, roughness: 0.1 })); fundo.position.y = 0.06; pote.add(fundo);

// posições: dentro do pote (camadas hexagonais), na grade 12 x 8, nas 4 torres 2 x 2
const noPote = []; { let L = 0; while (noPote.length < N) { const y = 0.12 + R + L * R * 1.75; const of = (L % 2) * R; for (let i = -3; i <= 3 && noPote.length < N; i++) for (let j = -3; j <= 3 && noPote.length < N; j++) { const x = i * 2 * R * 1.02 + of, z = j * 2 * R * 0.9 + (i % 2) * R; if (Math.hypot(x, z) < RP - R - 0.04) noPote.push(new THREE.Vector3(x, y, z)); } L++; } }
const rr = sem(34); const ordemPote = [...Array(N).keys()]; // cai na ordem de baixo para cima
const naGrade = [...Array(N).keys()].map(i => new THREE.Vector3(((i % 12) - 5.5) * 0.64, R, (Math.floor(i / 12) - 3.5) * 0.64));
const TX = [-3.0, -1.0, 1.0, 3.0]; const contaCat = [0, 0, 0, 0];
const naTorre = catDe.map((k) => { const j = contaCat[k]++; const camada = Math.floor(j / 4), q = j % 4; return new THREE.Vector3(TX[k] + (q % 2 - 0.5) * 2 * R, R + camada * 2 * R * 0.98, (Math.floor(q / 2) - 0.5) * 2 * R); });
const topoTorre = CAT.map((c, k) => new THREE.Vector3(TX[k], R + Math.ceil(c.n / 4) * 2 * R * 0.98 - 0.1, 0));

// ---------- física analítica e tempos ----------
const G = 30;
function queda(tau, h0) { const t1 = Math.sqrt(2 * h0 / G); if (tau < t1) return h0 - 0.5 * G * tau * tau; let t = tau - t1, v = G * t1 * 0.3; for (let n = 0; n < 3; n++) { const d = 2 * v / G; if (t < d) return v * t - 0.5 * G * t * t; t -= d; v *= 0.3; } return 0; }
const T = { chuva: 0.35, passoChuva: 0.013, grade: 2.9, passoGrade: 0.012, voo: 0.75, torre: 5.0, passoTorre: 0.03, fim: 7.0 };
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), cor = new THREE.Color();
const arco = (a, b, k, alt) => p.lerpVectors(a, b, k).setY(mix(a.y, b.y, k) + Math.sin(Math.PI * k) * alt);
E.update = (t) => {
  for (let i = 0; i < N; i++) {
    const k = catDe[i];
    const tc = t - (T.chuva + i * T.passoChuva); const tg = t - (T.grade + i * T.passoGrade);
    const camada = Math.floor((naTorre[i].y - R) / (2 * R * 0.98)); const tt = t - (T.torre + camada * T.passoTorre * 4 + k * 0.08);
    let vis = tc > -0.2;
    if (tg < 0) { const h0 = 9 + (i % 7) * 0.3; const y = tc < 0 ? h0 : queda(tc, h0 - noPote[i].y); p.copy(noPote[i]).setY(noPote[i].y + (tc < 0 ? h0 : y)); }
    else if (tt < 0) { arco(noPote[i], naGrade[i], outCubic(tg / T.voo), 2.6); }
    else arco(naGrade[i], naTorre[i], inOut(tt / 0.7), 1.4 + camada * 0.12);
    const kc = ss(tg, 0.1, T.voo * 0.8); cor.copy(branco).lerp(corC[k], kc);
    if (k === 3) cor.multiplyScalar(1 + 0.35 * ss(t, T.fim, T.fim + 0.4) * (0.6 + 0.4 * Math.sin(t * 6)));
    bolas.setColorAt(i, cor);
    sc.setScalar(vis ? 1 : 0.0001); m4.compose(p, q0, sc); bolas.setMatrixAt(i, m4);
  }
  bolas.instanceMatrix.needsUpdate = true; bolas.instanceColor.needsUpdate = true;
  const kp = ss(t, T.grade + 0.6, T.grade + 1.4); pote.position.y = -HP * 1.1 * inOut(kp); pote.visible = kp < 0.999;
  // câmera: frente (pote) → de cima (grade) → baixa e girando (torres) → recua
  const kg = inOut(ss(t, 2.7, 3.9)), kt = inOut(ss(t, 4.7, 6.0));
  const el = THREE.MathUtils.degToRad(mix(mix(17, 62, kg), 22, kt) + 6 * ss(t, T.fim, 9));
  const az = THREE.MathUtils.degToRad(mix(-6, 4, ss(t, 0, 4.7)) + mix(0, -22, ss(t, 4.7, 9)));
  const d = mix(mix(14, 15.5, kg), 13.8, kt) + 1.5 * ss(t, T.fim, 9);
  const alvo = new THREE.Vector3(0, mix(mix(1.7, 0, kg), 2.1, kt), mix(0, 0.4, kg));
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [0.6, 1.6, 3.4, 4.6, 6.2, 8.5]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.7, 3.1));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.7)) * 22; texto(c, 'SEU DIA EM 96 BOLINHAS', 110 * S, (170 + dy) * S, { tam: 76 * S, peso: 900, cor: '#1d2433', alfa: a1 }); texto(c, 'cada bolinha = 15 minutos · 96 × 15 min = 24 h', 112 * S, (228 + dy) * S, { tam: 32 * S, peso: 700, cor: '#5b6576', alfa: a1 }); }
  const a2 = ss(t, 5.6, 6.1);
  if (a2 > 0.01) CAT.forEach((cat, k) => {
    const [x, y] = E.tela(topoTorre[k]); const aa = a2 * ss(t, 5.6 + k * 0.08, 6.0 + k * 0.08); const dy = (1 - outCubic(aa)) * 14 * S;
    texto(c, cat.h, x, y - 46 * S + dy, { tam: 54 * S, peso: 900, cor: cat.cor, alfa: aa, alinha: 'center' });
    texto(c, cat.nome, x, y - 12 * S + dy, { tam: 22 * S, peso: 900, cor: '#1d2433', alfa: aa, alinha: 'center', espaco: 2 * S });
  });
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 20; texto(c, 'SÓ 24 BOLINHAS SÃO SUAS.', W / 2, (960 + dy) * S, { tam: 62 * S, peso: 900, cor: '#1d2433', alfa: a3, alinha: 'center' }); texto(c, 'gaste bem.', W / 2, (1022 + dy) * S, { tam: 44 * S, peso: 900, cor: '#22c3a6', alfa: a3, alinha: 'center' }); }
};
E.pronto();
