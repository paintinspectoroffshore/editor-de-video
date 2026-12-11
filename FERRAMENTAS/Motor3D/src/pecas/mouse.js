// Mouse gamer (skill objeto-3d-realista · família eletrônico). 1 unidade = 10 cm: 12,5 × 6,8 × 4,2 cm.
// Primária: casca ergonômica (esfera deformada: cintura do polegar, pico atrás, fundo plano).
// Secundária: botões esquerdo/direito separados por fenda, roda de rolagem, botão de DPI, 2 botões laterais,
// grip lateral de borracha, faixa RGB em volta, cabo trançado. Micro: estrias da roda, logo aceso, pés de PTFE,
// sensor, parafusos de baixo, etiqueta PT-BR, LEDs de DPI.
// pose(k): clique (k = afundar botão esquerdo) e a roda gira.
import * as THREE from 'three';
import { MAT } from '../estudio.js';
import { cilindro, pilula, tubo, instancias, caixa, etiqueta, parafuso } from '../detalhe.js';

const C = 0.62, AMARELO = '#f2b51c';
const larg = z => 0.335 - 0.045 * Math.exp(-(((z - 0.02) / 0.2) ** 2)) - 0.03 * Math.max(0, z) / C;   // cintura
const alt = z => Math.max(0.05, 0.4 * (1 - 0.62 * ((z + 0.13) / 0.72) ** 2));                          // pico atrás

function casca() {
  const g = new THREE.SphereGeometry(1, 128, 96), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const sx = p.getX(i), sy = p.getY(i), sz = p.getZ(i), z = sz * C;
    p.setXYZ(i, sx * larg(z), (sy < 0 ? sy * 0.035 : sy * alt(z)) + 0.035, z);
  }
  g.computeVertexNormals(); return g;
}
// recorta da casca os triângulos que passam no teste (pelo centro) e os desloca um pouco pela normal
function recorte(geo, teste, desloca = 0) {
  const n = geo.toNonIndexed(), P = n.attributes.position, N = n.attributes.normal, pos = [], nor = [];
  for (let t = 0; t < P.count; t += 3) {
    const cx = (P.getX(t) + P.getX(t + 1) + P.getX(t + 2)) / 3, cy = (P.getY(t) + P.getY(t + 1) + P.getY(t + 2)) / 3, cz = (P.getZ(t) + P.getZ(t + 1) + P.getZ(t + 2)) / 3;
    if (!teste(cx, cy, cz)) continue;
    for (let k = 0; k < 3; k++) { pos.push(P.getX(t + k) + N.getX(t + k) * desloca, P.getY(t + k) + N.getY(t + k) * desloca, P.getZ(t + k) + N.getZ(t + k) * desloca); nor.push(N.getX(t + k), N.getY(t + k), N.getZ(t + k)); }
  }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); r.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return r;
}
const malha = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m; };
function arcoIris() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 8; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 1024, 0);
  ['#ff2d55', '#ff9f0a', AMARELO, '#30d158', '#0aa5ff', '#5e5ce6', '#bf5af2', '#ff2d55'].forEach((cor, i, a) => gr.addColorStop(i / (a.length - 1), cor));
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 8); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texturaGrip() {   // relevo de losangos para o grip lateral
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#000';
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.save(); g.translate(x * 16 + (y % 2) * 8, y * 16); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 3); return t;
}

export default function criar() {
  const g = new THREE.Group(); g.name = 'mouse';
  const corpo = MAT.plastico('#121214', 0.62), botoes = MAT.pintura('#18181b', { r: 0.38, verniz: 0.45, relevo: 0.12 });
  const borracha = new THREE.MeshPhysicalMaterial({ color: '#0c0c0d', roughness: 0.9, bumpMap: texturaGrip(), bumpScale: 1.2 });
  const preto = MAT.plastico('#050505', 0.9), cinza = MAT.plastico('#2a2a2e', 0.5);
  const geo = casca();

  // casca (corpo) + botões principais (fenda central e corte atrás) + grip lateral
  const naFrente = (x, y, z) => z > 0.02 && y > 0.12;
  g.add(malha(recorte(geo, (x, y, z) => !(naFrente(x, y, z) && Math.abs(x) > 0.012) && !(Math.abs(x) > larg(z) * 0.86 && y > 0.07 && y < 0.24 && z > -0.42 && z < 0.3)), corpo));
  const botaoE = malha(recorte(geo, (x, y, z) => naFrente(x, y, z) && x < -0.012, 0.004), botoes);
  const botaoD = malha(recorte(geo, (x, y, z) => naFrente(x, y, z) && x > 0.012, 0.004), botoes);
  g.add(botaoE, botaoD);
  g.add(malha(recorte(geo, (x, y, z) => Math.abs(x) > larg(z) * 0.86 && y > 0.07 && y < 0.24 && z > -0.42 && z < 0.3, 0.002), borracha));

  // roda de rolagem: cubo + 28 estrias de borracha + anel RGB no fundo do vão
  const zR = 0.2, yR = alt(zR) + 0.035 - 0.025;
  const vao = caixa(0.07, 0.05, 0.2, preto, 0, yR - 0.005, zR, 0.02); g.add(vao);
  const roda = new THREE.Group(); roda.position.set(0, yR + 0.02, zR); g.add(roda);
  roda.add(cilindro(0.055, 0.04, cinza, 0, 0, 0, 'x', 48));
  const estr = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; estr.push({ p: [0, Math.sin(a) * 0.056, Math.cos(a) * 0.056], s: [0.042, 0.006, 0.01], r: [a, 0, 0] }); }
  roda.add(instancias(new THREE.BoxGeometry(1, 1, 1), MAT.borracha('#1d1d20'), estr));
  g.add(cilindro(0.06, 0.006, MAT.emissivo('#0aa5ff', 2.5), 0, yR - 0.01, zR, 'x', 48));
  // botão de DPI atrás da roda + 3 LEDs de nível
  g.add(pilula(0.05, 0.02, 0.07, botoes, 0, alt(0.04) + 0.035 + 0.004, 0.04));
  [0, 1, 2].forEach(i => g.add(pilula(0.012, 0.008, 0.02, MAT.emissivo(i < 2 ? AMARELO : '#333', 2.5), -0.025 + i * 0.025, alt(-0.04) + 0.035 + 0.003, -0.04)));

  // botões laterais (lado esquerdo, para o polegar)
  for (const [z, w] of [[0.1, 0.13], [-0.06, 0.13]]) {
    const b = pilula(0.03, 0.05, w, botoes, -larg(z) - 0.004, 0.26, z); b.rotation.z = -0.25; g.add(b);
  }
  // logo aceso na palma: losango amarelo (marca X-GO, sem marca de terceiros)
  const yl = alt(-0.3) + 0.035;
  const logo = caixa(0.09, 0.006, 0.09, MAT.emissivo(AMARELO, 2.2), 0, yl - 0.006, -0.3, 0.012); logo.rotation.set(-0.35, Math.PI / 4, 0); g.add(logo);

  // faixa RGB em volta (tubo fino aceso com arco-íris)
  const pts = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, z = Math.cos(a) * C * 0.985; pts.push([Math.sin(a) * (larg(z) + 0.003), 0.055, z]); }
  const rgb = tubo(pts, 0.008, new THREE.MeshBasicMaterial({ map: arcoIris(), toneMapped: false }), 200); rgb.castShadow = false; g.add(rgb);

  // embaixo: pés de PTFE, sensor com lente, parafusos, etiqueta
  const ptfe = MAT.plastico('#f1efe9', 0.25);
  g.add(pilula(0.24, 0.008, 0.05, ptfe, 0, 0.004, 0.44), pilula(0.26, 0.008, 0.05, ptfe, 0, 0.004, -0.44));
  for (const s of [-1, 1]) g.add(pilula(0.04, 0.008, 0.2, ptfe, s * 0.2, 0.004, -0.05));
  g.add(cilindro(0.04, 0.004, preto, 0, 0.002, 0.05, 'y', 32), cilindro(0.016, 0.006, MAT.emissivo('#ff2020', 1.5), 0, 0.001, 0.05, 'y', 24));
  for (const [x, z] of [[-0.18, 0.3], [0.18, 0.3], [0, -0.35]]) { const pf = parafuso(0.018, MAT.polido('#8a8c90', 0.3), preto); pf.rotation.x = Math.PI; pf.position.set(x, 0.003, z); g.add(pf); }
  const et = etiqueta(0.26, 0.12, (c, w, h) => { c.fillStyle = '#e9e6df'; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.font = `bold ${h * 0.28}px Inter, Arial`; c.fillText('MOUSE GAMER', w * 0.06, h * 0.38); c.font = `${h * 0.16}px Inter, Arial`; c.fillText('26.000 DPI · 5 V ⎓ 100 mA', w * 0.06, h * 0.64); c.fillText('fabricado no Brasil', w * 0.06, h * 0.85); });
  et.rotation.x = Math.PI / 2; et.position.set(0, 0.0005, -0.2); g.add(et);

  // cabo trançado saindo da frente, com alívio de tensão
  g.add(cilindro(0.028, 0.08, borracha, 0, 0.12, C + 0.02, 'z', 24));
  g.add(tubo([[0, 0.12, C + 0.05], [0, 0.1, C + 0.22], [0.05, 0.03, C + 0.36], [0.16, 0.012, C + 0.48]], 0.018, new THREE.MeshPhysicalMaterial({ color: '#151517', roughness: 0.7, sheen: 1, sheenColor: new THREE.Color('#555'), bumpMap: texturaGrip(), bumpScale: 0.6 }), 160));

  const pose = k => { const a = 0.06 * Math.sin(Math.PI * Math.min(1, k * 2)); botaoE.rotation.x = a * 0.15; botaoE.position.y = -a * 0.05; roda.rotation.x = k * Math.PI * 2; };
  pose(0);
  return { grupo: g, pose, partes: { botaoE, botaoD, roda } };
}
