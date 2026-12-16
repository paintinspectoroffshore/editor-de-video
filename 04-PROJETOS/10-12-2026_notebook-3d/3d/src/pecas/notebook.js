// Notebook no estilo da ref. 103 (editorial isométrico): corpo branco fosco, teclado e moldura pretos, acento amarelo.
// Base em y = 0, frente para +z. pose(k): k = abertura da tampa (0 fechada · 1 aberta a 112°).
import * as THREE from 'three';
import { rb, cyl, M, canvasTex } from '../lib/formas.js';

const L = 3.2, P = 2.2, E = 0.11;            // largura, profundidade, espessura da base
const AMARELO = '#f2b51c', PRETO = '#141414', BRANCO = '#f4f2ec';

export default function criar() {
  const g = new THREE.Group();
  const branco = M(BRANCO, { r: 0.42, m: 0.05 }), preto = M(PRETO, { r: 0.55 }), amarelo = M(AMARELO, { r: 0.35 });
  // base
  g.add(rb(L, E, P, branco, 0, E / 2, 0, 0.045));
  // pés de borracha
  for (const x of [-1.35, 1.35]) for (const z of [-0.85, 0.85]) g.add(cyl(0.07, 0.07, 0.02, preto, x, 0.0, z, 20));
  // vão do teclado e teclas (instanciadas)
  g.add(rb(2.86, 0.012, 1.02, preto, 0, E + 0.002, -0.36, 0.02));
  const teclas = [];
  const linhas = [14, 14, 13, 12, 12];
  linhas.forEach((n, j) => {
    const w = 2.74 / 14, z = -0.8 + j * 0.2;
    for (let i = 0; i < n; i++) {
      let largura = w * 0.84, x = -1.37 + w * (i + 0.5) + (14 - n) * w / 2;
      teclas.push({ p: [x, E + 0.022, z], s: [largura, 0.03, 0.16], cor: (j === 2 && i === n - 1) ? AMARELO : PRETO });
    }
  });
  teclas.push({ p: [0, E + 0.022, 0.2], s: [1.2, 0.03, 0.16], cor: PRETO });                 // espaço
  for (const x of [-1.1, -0.8, 0.8, 1.1]) teclas.push({ p: [x, E + 0.022, 0.2], s: [0.17, 0.03, 0.16], cor: PRETO });
  { // teclas instanciadas com escala própria (largura × altura × profundidade)
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M('#ffffff', { r: 0.6 }), teclas.length), o = new THREE.Object3D(), c = new THREE.Color();
    teclas.forEach((t, i) => { o.position.set(...t.p); o.scale.set(...t.s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(t.cor)); });
    g.add(im);
  }
  // touchpad e filete amarelo na frente
  g.add(rb(1.1, 0.008, 0.62, M('#e6e3dc', { r: 0.3 }), 0, E + 0.001, 0.66, 0.03));
  g.add(rb(0.5, 0.012, 0.03, amarelo, 0, E * 0.55, P / 2 + 0.002, 0.006));
  // portas na lateral esquerda e LED amarelo
  for (const [z, w] of [[-0.6, 0.12], [-0.4, 0.12], [-0.15, 0.22]]) g.add(rb(0.02, 0.04, w, preto, -L / 2 - 0.004, E / 2, z, 0.008));
  g.add(rb(0.02, 0.02, 0.05, M(AMARELO, { e: AMARELO }), -L / 2 - 0.004, E / 2, 0.25, 0.006));
  // dobradiça
  g.add(rb(2.0, 0.07, 0.08, preto, 0, E + 0.02, -P / 2 + 0.03, 0.03));

  // tampa: pivô na dobradiça
  const tampa = new THREE.Group(); tampa.position.set(0, E + 0.02, -P / 2 + 0.04); g.add(tampa);
  const Tl = L, Tp = 2.1, Te = 0.07;
  const casca = rb(Tl, Te, Tp, branco, 0, Te / 2, Tp / 2, 0.04); tampa.add(casca);
  // logo genérico (losango amarelo) nas costas da tampa
  const logo = rb(0.26, 0.01, 0.26, amarelo, 0, Te + 0.002, Tp / 2, 0.02); logo.rotation.y = Math.PI / 4; tampa.add(logo);
  // moldura e tela
  tampa.add(rb(Tl - 0.06, 0.006, Tp - 0.06, preto, 0, -0.002, Tp / 2, 0.03));
  const tex = canvasTex(1024, 640, (c, w, h) => {
    c.fillStyle = '#0d0d0f'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1b1b20'; c.fillRect(0, 0, w, 52);
    for (const [x, cor] of [[28, '#ff5f57'], [58, AMARELO], [88, '#3a3a40']]) { c.fillStyle = cor; c.beginPath(); c.arc(x, 26, 9, 0, 6.283); c.fill(); }
    c.fillStyle = '#f4f2ec'; c.font = 'bold 44px Inter, sans-serif'; c.fillText('Painel', 48, 120);
    c.fillStyle = '#8a8a90'; c.font = '26px Inter, sans-serif'; c.fillText('vendas por mês', 48, 160);
    const alt = [120, 180, 150, 240, 210, 300, 280, 360];
    alt.forEach((a, i) => { c.fillStyle = i === alt.length - 1 ? AMARELO : '#f4f2ec'; c.fillRect(60 + i * 72, 560 - a, 44, a); });
    c.strokeStyle = '#3a3a40'; c.lineWidth = 2; c.beginPath(); c.moveTo(48, 562); c.lineTo(640, 562); c.stroke();
    c.fillStyle = '#1b1b20'; c.fillRect(690, 90, 290, 220); c.fillRect(690, 340, 290, 220);
    c.fillStyle = AMARELO; c.font = 'bold 72px Inter, sans-serif'; c.fillText('+38%', 716, 230);
    c.fillStyle = '#8a8a90'; c.font = '24px Inter, sans-serif'; c.fillText('crescimento', 716, 270);
    c.strokeStyle = AMARELO; c.lineWidth = 6; c.beginPath();
    [[710, 520], [760, 490], [810, 500], [860, 440], [910, 450], [960, 380]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  }, { repetir: false });
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(Tl - 0.22, Tp - 0.32), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.55, roughness: 0.25 }));
  tela.rotation.x = Math.PI / 2; tela.position.set(0, -0.007, Tp / 2 - 0.06); tampa.add(tela);
  // câmera na moldura
  tampa.add(cyl(0.018, 0.018, 0.004, M('#2a2a30', { r: 0.1 }), 0, -0.008, Tp - 0.06, 16));

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return {
    grupo: g,
    // k: 0 = tampa fechada sobre a base (tela para baixo) · 1 = aberta a 112°
    pose(k) { const a = Math.min(Math.max(+k || 0, 0), 1); tampa.rotation.x = -a * 112 * Math.PI / 180; },
  };
}
