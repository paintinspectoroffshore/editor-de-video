// Gráfico de barras 3D crescendo (vertical 9:16): seis meses, linha de tendência com seta e valores que contam.
import { criar, THREE, cl, ss, mix, outBack, outElastic, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const E = await criar({ W: 1080, H: 1920, dur: 9, fps: 24, fov: 30, sub: 12, bloom: 0.2, expo: 1.04, vig: 0.12, env: 1.0, contraste: 0.1 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1080;
E.fundoGradiente([[0, '#ffffff'], [0.5, '#e9eefb'], [1, '#c5d0ec']], 0.5, 0.42, 0.85);
scene.add(new THREE.HemisphereLight('#ffffff', '#b8c4e6', 0.7));
E.luzChave('#fff6ea', 3.0, new THREE.Vector3(-6, 14, 9), 9, 4096);
const recorte = new THREE.DirectionalLight('#a9c4ff', 1.0); recorte.position.set(8, 4, -5); scene.add(recorte);

const malha = (g, m, c = true) => { const x = new THREE.Mesh(g, m); x.castShadow = c; x.receiveShadow = true; return x; };
// chão: sombra + grade
const grade = texCanvas(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(80,110,190,0.35)'; x.lineWidth = 3; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 16); x.lineTo(w, i * h / 16); x.stroke(); } const g = x.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.5); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, w, h); });
const pisoGrade = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: grade, transparent: true, depthWrite: false })); pisoGrade.rotation.x = -Math.PI / 2; pisoGrade.position.y = 0.002; scene.add(pisoGrade);
const sombraPiso = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: '#2a3a78', opacity: 0.28 })); sombraPiso.rotation.x = -Math.PI / 2; sombraPiso.receiveShadow = true; scene.add(sombraPiso);
const plataforma = malha(new RoundedBoxGeometry(9.6, 0.3, 3.2, 4, 0.12), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35, metalness: 0.05 })); plataforma.position.y = -0.15; scene.add(plataforma);

const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN'], VAL = [8, 12, 19, 31, 52, 86];
const CORES = ['#6ea8ff', '#6fd0ff', '#5fe0c0', '#ffd166', '#ff9f5a', '#ff5d8f'];
const BW = 1.1, PASSO = 1.5, X0 = -PASSO * 2.5, HMAX = 9.0;
const alturas = VAL.map(v => 1.0 + (v / 86) * (HMAX - 1.0));
const barras = VAL.map((v, i) => {
  const g = new THREE.Group(); g.position.set(X0 + i * PASSO, 0, 0);
  const mat = new THREE.MeshPhysicalMaterial({ color: CORES[i], roughness: 0.28, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.1 });
  const corpo = malha(new RoundedBoxGeometry(BW, 1, BW, 5, 0.14), mat); corpo.geometry.translate(0, 0.5, 0); g.add(corpo);
  const tampa = malha(new RoundedBoxGeometry(BW * 0.94, 0.12, BW * 0.94, 3, 0.05), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.15, clearcoat: 1 })); g.add(tampa);
  const brilho = new THREE.PointLight(CORES[i], 0, 5, 2); g.add(brilho);
  scene.add(g); return { g, corpo, tampa, brilho };
});
// linha de tendência
const pontosLinha = barras.map((b, i) => new THREE.Vector3(X0 + i * PASSO, alturas[i] + 0.9, 0.9));
const curva = new THREE.CatmullRomCurve3([new THREE.Vector3(X0 - 1.3, 0.4, 0.9), ...pontosLinha, new THREE.Vector3(X0 + 5 * PASSO + 1.1, alturas[5] + 1.9, 0.9)], false, 'catmullrom', 0.5);
const NSEG = 220, tubo = new THREE.TubeGeometry(curva, NSEG, 0.09, 10, false);
const linha = malha(tubo, new THREE.MeshStandardMaterial({ color: '#2a54ff', emissive: '#1a3cff', emissiveIntensity: 0.6, roughness: 0.3 }), false); scene.add(linha);
const ponta = malha(new THREE.ConeGeometry(0.34, 0.8, 24), new THREE.MeshStandardMaterial({ color: '#2a54ff', emissive: '#1a3cff', emissiveIntensity: 0.7, roughness: 0.3 }), false); scene.add(ponta);
const idxPorSeg = tubo.index.count / NSEG;
// moedas girando ao fundo
const moedas = Array.from({ length: 9 }, (_, i) => { const m = malha(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 40).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#ffc83d', roughness: 0.25, metalness: 1 }), false); scene.add(m); return { m, i }; });

const T = { entra: 0.8, passo: 0.55, linha: 3.0, fim: 7.0 };
const valorBarra = (i, t) => outBack((t - T.entra - i * T.passo) / 1.1, 1.0);
E.update = (t) => {
  barras.forEach((b, i) => { const p = Math.max(valorBarra(i, t), 0.0001); const h = alturas[i] * p; b.corpo.scale.y = h; b.tampa.position.y = h + 0.0; b.brilho.position.y = h + 0.8; b.brilho.intensity = 5 * ss(t, T.entra + i * T.passo + 0.4, T.entra + i * T.passo + 1.0); b.g.visible = t > T.entra + i * T.passo - 0.05; });
  const f = cl((t - T.linha) / 3.2); const fe = inOut(f);
  tubo.setDrawRange(0, Math.floor(fe * NSEG) * idxPorSeg); linha.visible = f > 0.001;
  const pt = curva.getPoint(Math.min(fe, 0.999)), tg = curva.getTangent(Math.min(fe, 0.999));
  ponta.position.copy(pt); ponta.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg.normalize()); ponta.visible = f > 0.01; ponta.scale.setScalar(outBack((t - T.linha - 0.1) / 0.4, 1.4));
  moedas.forEach(({ m, i }) => { const a = t * 0.6 + i * 0.7; m.position.set(Math.sin(a * 0.7 + i) * 5.5, 2 + (i * 1.3 + t * 0.5) % 10, -3 - (i % 3)); m.rotation.y = t * 2 + i; m.visible = t > 2.0; m.scale.setScalar(ss(t, 2.0 + i * 0.1, 2.6 + i * 0.1) * 0.9); });
  // câmera: plano baixo que sobe acompanhando a seta
  const az = THREE.MathUtils.degToRad(mix(-26, 10, ss(t, 0, 9))), el = THREE.MathUtils.degToRad(mix(13, 21, ss(t, 0, 9)));
  const d = mix(36, 42, ss(t, 2.5, 6.5));
  const alvo = new THREE.Vector3(0, mix(2.6, 4.4, ss(t, 2.0, 6.0)), 0);
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [0.6, 1.8, 3.2, 4.6, 6.0, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, 0.2, 0.9) * (1 - ss(t, T.fim - 0.3, T.fim + 0.2));
  const dy = (1 - outCubic((t - 0.2) / 0.8)) * 26;
  texto(c, 'VENDAS', 70 * S, (220 + dy) * S, { tam: 110 * S, peso: 900, cor: '#16224a', alfa: a1 }); texto(c, 'MÊS A MÊS', 70 * S, (330 + dy) * S, { tam: 110 * S, peso: 900, cor: '#2a54ff', alfa: a1 });
  texto(c, 'exemplo ilustrativo · valores em R$ mil', 74 * S, (386 + dy) * S, { tam: 30 * S, peso: 700, cor: '#6d7aa6', alfa: a1 });
  barras.forEach((b, i) => {
    const ti = T.entra + i * T.passo + 0.5; const al = ss(t, ti, ti + 0.4);
    const topo = new THREE.Vector3(b.g.position.x, alturas[i] * Math.max(valorBarra(i, t), 0) + 0.7, 0); const [x, y] = E.tela(topo);
    if (al > 0.01) { const v = Math.round(VAL[i] * outCubic((t - ti + 0.3) / 1.0)); caixa(c, x - 70 * S, y - 60 * S, 140 * S, 62 * S, 18 * S, `rgba(255,255,255,${0.95 * al})`, `rgba(42,84,255,${0.4 * al})`, 2 * S); texto(c, String(v), x, y - 14 * S, { tam: 42 * S, peso: 900, cor: '#16224a', alfa: al, alinha: 'center' }); }
    const [mx, my] = E.tela(new THREE.Vector3(b.g.position.x, 0, 1.0)); texto(c, MESES[i], mx, my + 50 * S, { tam: 30 * S, peso: 900, cor: '#16224a', alfa: ss(t, T.entra + i * T.passo, T.entra + i * T.passo + 0.4) * 0.85, alinha: 'center', espaco: 3 * S });
  });
  const a3 = ss(t, T.fim, T.fim + 0.7);
  if (a3 > 0.01) { const d2 = (1 - outCubic((t - T.fim) / 0.7)) * 24; c.save(); c.shadowColor = 'rgba(255,255,255,0.95)'; c.shadowBlur = 30 * S; texto(c, 'UM MÊS DE CADA VEZ', 70 * S, (220 + d2) * S, { tam: 76 * S, peso: 900, cor: '#16224a', alfa: a3 }); texto(c, 'ATÉ DOBRAR O JOGO', 70 * S, (330 + d2) * S, { tam: 76 * S, peso: 900, cor: '#ff3d7a', alfa: a3 }); c.restore(); }
};
E.pronto();
