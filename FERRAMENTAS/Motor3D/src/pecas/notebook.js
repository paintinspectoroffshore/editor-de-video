// Notebook realista do Motor3D (paleta da ref. 103: corpo branco, teclado preto, acento amarelo).
// Base em y = 0, frente para +z. pose(k): k = abertura da tampa (0 fechada · 1 aberta a 112°).
// Detalhes: chanfro polido na borda, teclas arredondadas com legenda e côncavas, grades de alto-falante furadas,
// saídas de ar atrás, portas USB-C/HDMI/fone, dobradiça cilíndrica, pés de borracha em faixa, tela com vidro e
// reflexo, câmera com lente e LED, logo espelhado, LED de carga e brilho leve sob as teclas.
// Só depende de three e de ../estudio.js: o vídeo (render.mjs) e a página HTML usam este mesmo arquivo.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MAT, furos } from '../estudio.js';

export const CORES = { amarelo: '#f2b51c', preto: '#141414', branco: '#f1efe9', cinza: '#2a2a2d' };
const L = 3.2, P = 2.2, E = 0.11;              // largura, profundidade, espessura da base
const Tl = 3.2, Tp = 2.12, Te = 0.065;         // tampa

function caixa(w, h, d, mat, x = 0, y = 0, z = 0, r = 0.03, seg = 4) {
  const rr = Math.max(0.003, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, rr), mat); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; return m;
}
function cilindro(r, h, mat, x, y, z, eixo = 'y', seg = 24) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.position.set(x, y, z);
  if (eixo === 'x') m.rotation.z = Math.PI / 2; if (eixo === 'z') m.rotation.x = Math.PI / 2;
  m.castShadow = m.receiveShadow = true; return m;
}
// pílula (porta USB-C, LED, saída de ar): caixa com raio cheio
const pilula = (w, h, d, mat, x, y, z) => caixa(w, h, d, mat, x, y, z, Math.min(w, h, d) / 2 - 0.0005, 3);

// ------------------------------------------------------------------ tela (painel de vendas desenhado em canvas)
function texturaTela() {
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1000; const g = c.getContext('2d'), w = 1600, h = 1000;
  const fundo = g.createLinearGradient(0, 0, 0, h); fundo.addColorStop(0, '#121216'); fundo.addColorStop(1, '#0a0a0c'); g.fillStyle = fundo; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1c1c22'; g.fillRect(0, 0, w, 70);
  [['#ff5f57', 40], [CORES.amarelo, 76], ['#3a3a42', 112]].forEach(([cor, x]) => { g.fillStyle = cor; g.beginPath(); g.arc(x, 35, 12, 0, 6.283); g.fill(); });
  g.fillStyle = '#2a2a32'; g.beginPath(); g.roundRect(560, 18, 480, 34, 17); g.fill();
  g.fillStyle = '#8a8a94'; g.font = '22px Inter, Arial, sans-serif'; g.fillText('painel.xgoos.com.br', 700, 43);
  // barra lateral
  g.fillStyle = '#16161b'; g.fillRect(0, 70, 220, h - 70);
  ['Início', 'Vendas', 'Clientes', 'Produtos', 'Ajustes'].forEach((t, i) => { if (i === 1) { g.fillStyle = '#25252d'; g.fillRect(16, 110 + i * 64, 188, 48); g.fillStyle = CORES.amarelo; g.fillRect(16, 110 + i * 64, 5, 48); } g.fillStyle = i === 1 ? '#f4f2ec' : '#7d7d88'; g.font = '26px Inter, Arial, sans-serif'; g.fillText(t, 44, 143 + i * 64); });
  g.fillStyle = '#f4f2ec'; g.font = 'bold 56px Inter, Arial, sans-serif'; g.fillText('Painel', 270, 160);
  g.fillStyle = '#8a8a94'; g.font = '28px Inter, Arial, sans-serif'; g.fillText('vendas por mês', 270, 204);
  // grade e barras
  g.strokeStyle = '#24242b'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(270, 420 + i * 100); g.lineTo(1010, 420 + i * 100); g.stroke(); }
  const alt = [150, 230, 190, 300, 260, 370, 350, 450];
  alt.forEach((a, i) => { const x = 290 + i * 90; const gr = g.createLinearGradient(0, 820 - a, 0, 820); const top = i === alt.length - 1 ? CORES.amarelo : '#e9e6de'; gr.addColorStop(0, top); gr.addColorStop(1, i === alt.length - 1 ? '#b98400' : '#8f8c86'); g.fillStyle = gr; g.beginPath(); g.roundRect(x, 820 - a, 56, a, [8, 8, 0, 0]); g.fill(); g.fillStyle = '#6d6d78'; g.font = '20px Inter, Arial, sans-serif'; g.fillText(['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago'][i], x + 8, 860); });
  // cartões
  const cartao = (x, y, cw, ch) => { g.fillStyle = '#1a1a20'; g.beginPath(); g.roundRect(x, y, cw, ch, 18); g.fill(); g.strokeStyle = '#2a2a33'; g.stroke(); };
  cartao(1060, 110, 500, 300); g.fillStyle = CORES.amarelo; g.font = 'bold 120px Inter, Arial, sans-serif'; g.fillText('+38%', 1100, 290); g.fillStyle = '#8a8a94'; g.font = '30px Inter, Arial, sans-serif'; g.fillText('crescimento no mês', 1100, 350);
  cartao(1060, 440, 500, 420); g.strokeStyle = CORES.amarelo; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath();
  [[1100, 790], [1170, 740], [1240, 760], [1310, 660], [1380, 680], [1450, 560], [1520, 520]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  const area = g.createLinearGradient(0, 520, 0, 840); area.addColorStop(0, 'rgba(242,181,28,.35)'); area.addColorStop(1, 'rgba(242,181,28,0)'); g.lineTo(1520, 840); g.lineTo(1100, 840); g.fillStyle = area; g.fill();
  g.fillStyle = '#f4f2ec'; g.font = 'bold 34px Inter, Arial, sans-serif'; g.fillText('Pedidos', 1100, 500);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}

// legendas das teclas (atlas em canvas: 1 linha de letras por fileira)
function texturaTeclas(fileiras) {
  const cw = 64, c = document.createElement('canvas'); c.width = cw * 16; c.height = cw * fileiras.length; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fileiras.forEach((ls, j) => ls.forEach((l, i) => { g.font = `${l.length > 1 ? 15 : 26}px Inter, Arial, sans-serif`; g.fillText(l, i * cw + cw / 2, j * cw + cw / 2); }));
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return { t, cw: 1 / 16, ch: 1 / fileiras.length };
}

export default function criar({ legendas = true } = {}) {
  const g = new THREE.Group(); g.name = 'notebook';
  const corpo = MAT.pintura(CORES.branco), chanfro = MAT.polido('#f4f2ee', 0.3), preto = MAT.plastico(CORES.preto, 0.5);
  const fosco = MAT.plastico('#0b0b0c', 0.8), amarelo = MAT.pintura(CORES.amarelo, { r: 0.3, verniz: 0.6, relevo: 0.1 });
  const borracha = MAT.borracha();

  // ---- base: corpo + filete polido no topo (o chanfro diamantado que pega a luz)
  g.add(caixa(L, E, P, corpo, 0, E / 2, 0, 0.05, 6));
  const filete = caixa(L + 0.005, 0.005, P + 0.005, chanfro, 0, E - 0.0055, 0, 0.052, 6); filete.castShadow = false; g.add(filete);
  // pés: duas faixas de borracha
  for (const z of [-0.78, 0.82]) g.add(pilula(2.7, 0.018, 0.09, borracha, 0, 0.006, z));

  // ---- teclado: vão rebaixado + teclas arredondadas côncavas, com legendas
  g.add(caixa(2.9, 0.01, 1.08, fosco, 0, E + 0.0015, -0.35, 0.03));
  const fileiras = [
    ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '⏻'],
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '⌫'],
    ['⇥', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
    ['⇪', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ç', '↵'],
    ['⇧', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', ';', '⇧'],
    ['fn', 'ctrl', 'alt', 'cmd', ' ', 'cmd', 'alt', '◀', '▼', '▶'],
  ];
  const larg = 2.76, u = larg / 14.2, folga = 0.022;
  const larguras = [
    Array(14).fill(1.0143),
    [...Array(12).fill(1), 2.2],
    [1.6, ...Array(12).fill(1)],
    [1.9, ...Array(10).fill(1), 2.3],
    [2.4, ...Array(10).fill(1), 1.8],
    [1, 1, 1.2, 1.3, 5.3, 1.3, 1.2, 1, 1, 1],
  ];
  const teclas = [];
  larguras.forEach((ws, j) => {
    const total = ws.reduce((a, b) => a + b, 0) * u; let x = -total / 2;
    const prof = j === 0 ? u * 0.62 : u * 0.92, z = -0.84 + (j === 0 ? 0 : 0.13 + (j - 1) * u * 1.02);
    ws.forEach((w, i) => { const lw = w * u - folga; teclas.push({ x: x + w * u / 2, z, w: lw, d: prof - folga, j, i, l: fileiras[j][i] }); x += w * u; });
  });
  const atlas = legendas ? texturaTeclas(fileiras) : null;
  const geoTecla = new RoundedBoxGeometry(1, 1, 1, 3, 0.14);
  const matTecla = MAT.plastico('#1a1a1c', 0.46).clone();
  if (atlas) {
    // legenda: brilho leve (luz de fundo) só no topo da tecla, lido do atlas pela posição da instância
    matTecla.onBeforeCompile = sh => {
      sh.uniforms.atlas = { value: atlas.t };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 celula; varying vec4 vCel; varying vec3 vPosL;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCel = celula; vPosL = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D atlas; varying vec4 vCel; varying vec3 vPosL;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (vPosL.y > 0.45 && vCel.w > 0.5) {
            vec2 q = vec2(vPosL.x * vCel.z + 0.5, 0.5 - vPosL.z * 1.1);
            float dentro = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
            float a = dentro * texture2D(atlas, vCel.xy + q * vec2(${atlas.cw.toFixed(5)}, ${atlas.ch.toFixed(5)})).r;
            totalEmissiveRadiance += vec3(0.95, 0.93, 0.88) * a * 0.45;
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.85), a * 0.6);
          }`);
    };
  }
  const im = new THREE.InstancedMesh(geoTecla, matTecla, teclas.length); im.castShadow = true; im.receiveShadow = true;
  const cel = new Float32Array(teclas.length * 4), o = new THREE.Object3D(), cor = new THREE.Color();
  teclas.forEach((k, n) => {
    o.position.set(k.x, E + 0.016, k.z); o.scale.set(k.w, 0.026, k.d); o.updateMatrix(); im.setMatrixAt(n, o.matrix);
    const destaque = k.l === '↵';
    im.setColorAt(n, cor.set(destaque ? CORES.amarelo : '#1a1a1c'));
    // célula do atlas (x0, y0), largura da tecla em "u" (para não esticar a letra) e se tem legenda
    cel.set([k.i / 16, 1 - (k.j + 1) / fileiras.length, k.w / (u * 0.95), destaque || k.l === ' ' ? 0 : 1], n * 4);
  });
  geoTecla.setAttribute('celula', new THREE.InstancedBufferAttribute(cel, 4));
  g.add(im);

  // ---- touchpad de vidro fosco com borda polida
  g.add(caixa(1.24, 0.004, 0.7, MAT.polido('#dcdad4', 0.2), 0, E + 0.0005, 0.62, 0.035));
  g.add(caixa(1.2, 0.006, 0.66, MAT.pintura('#e9e6df', { r: 0.28, verniz: 0.8, relevo: 0.05 }), 0, E + 0.001, 0.62, 0.03));

  // ---- grades dos alto-falantes nas laterais do teclado (furos de verdade, via alphaMap)
  const grade = furos(8, 42, 0.3); grade.wrapS = grade.wrapT = THREE.ClampToEdgeWrapping;
  for (const s of [-1, 1]) {
    g.add(caixa(0.12, 0.004, 1.0, fosco, s * 1.52, E + 0.0005, -0.35, 0.02));
    const tampaGrade = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 1.0), new THREE.MeshPhysicalMaterial({ color: CORES.branco, roughness: 0.4, alphaMap: grade, alphaTest: 0.5, clearcoat: 0.3 }));
    tampaGrade.rotation.x = -Math.PI / 2; tampaGrade.position.set(s * 1.52, E + 0.0035, -0.35); g.add(tampaGrade);
  }
  // LED de carga (amarelo aceso) e botão de energia com anel
  g.add(pilula(0.06, 0.012, 0.012, MAT.emissivo(CORES.amarelo, 3), 1.25, E * 0.55, P / 2 + 0.001));
  // faixa amarela de assinatura na frente
  g.add(caixa(0.5, 0.012, 0.02, amarelo, 0, E * 0.5, P / 2 + 0.0015, 0.005));

  // ---- portas: esquerda USB-C ×2 + HDMI · direita USB-A + fone
  const portaPreta = MAT.plastico('#050505', 0.9);
  const lado = (s, z, w, h = 0.032, tipo = 'pil') => {
    const x = s * (L / 2 + 0.0005);
    const m = tipo === 'pil' ? pilula(0.012, h, w, portaPreta, x, E / 2, z) : caixa(0.012, h, w, portaPreta, x, E / 2, z, 0.006);
    g.add(m);
    if (tipo !== 'pil') g.add(caixa(0.013, h * 0.35, w * 0.7, MAT.polido('#bfc2c6', 0.3), x, E / 2 + h * 0.12, z, 0.003)); // língua metálica
  };
  lado(-1, -0.62, 0.1); lado(-1, -0.46, 0.1); lado(-1, -0.22, 0.17, 0.045, 'caixa');
  lado(1, -0.55, 0.15, 0.045, 'caixa'); g.add(cilindro(0.018, 0.012, portaPreta, L / 2 + 0.0005, E / 2, -0.25, 'x', 20));
  // saídas de ar atrás (fendas)
  for (let i = 0; i < 18; i++) g.add(pilula(0.08, 0.012, 0.014, portaPreta, -0.72 + i * 0.085, 0.03, -P / 2 - 0.0005));

  // ---- dobradiça cilíndrica polida
  g.add(cilindro(0.045, 2.3, MAT.pintura('#dedbd3', { r: 0.3, verniz: 0.5 }), 0, E + 0.03, -P / 2 + 0.035, 'x', 32));
  for (const s of [-1, 1]) g.add(cilindro(0.047, 0.02, chanfro, s * 1.15, E + 0.03, -P / 2 + 0.035, 'x', 32));

  // ---- tampa (pivô na dobradiça)
  const tampa = new THREE.Group(); tampa.name = 'tampa'; tampa.position.set(0, E + 0.03, -P / 2 + 0.035); g.add(tampa);
  const casca = new THREE.Group(); casca.position.y = -0.01; tampa.add(casca);
  casca.add(caixa(Tl, Te, Tp, corpo, 0, Te / 2, Tp / 2, 0.05, 6));
  const fileteT = caixa(Tl + 0.005, 0.005, Tp + 0.005, chanfro, 0, Te - 0.0055, Tp / 2, 0.052, 6); fileteT.castShadow = false; casca.add(fileteT);
  // logo: losango amarelo com anel polido
  const anel = caixa(0.36, 0.004, 0.36, chanfro, 0, Te + 0.001, Tp / 2, 0.035); anel.rotation.y = Math.PI / 4; casca.add(anel);
  const logo = caixa(0.3, 0.006, 0.3, amarelo, 0, Te + 0.002, Tp / 2, 0.03); logo.rotation.y = Math.PI / 4; casca.add(logo);
  // moldura preta (bezel) por dentro
  casca.add(caixa(Tl - 0.05, 0.006, Tp - 0.05, MAT.plastico('#08080a', 0.3), 0, -0.002, Tp / 2, 0.045));
  // painel aceso + vidro por cima (o reflexo do estúdio corre no vidro)
  const tex = texturaTela();
  const painel = new THREE.Mesh(new THREE.PlaneGeometry(Tl - 0.2, Tp - 0.3), MAT.tela(tex, 1.0));
  painel.rotation.x = Math.PI / 2; painel.position.set(0, -0.0055, Tp / 2 - 0.04); casca.add(painel);
  const vidro = new THREE.Mesh(new THREE.PlaneGeometry(Tl - 0.06, Tp - 0.06), MAT.vidro(0.12));
  vidro.rotation.x = Math.PI / 2; vidro.position.set(0, -0.0062, Tp / 2); casca.add(vidro);
  // câmera: anel, lente e LED
  casca.add(cilindro(0.028, 0.004, MAT.plastico('#1c1c20', 0.2), 0, -0.0062, Tp - 0.08, 'y', 32));
  casca.add(cilindro(0.014, 0.005, MAT.polido('#0d1b2e', 0.05), 0, -0.0068, Tp - 0.08, 'y', 32));
  casca.add(cilindro(0.005, 0.005, MAT.emissivo('#4cff7a', 2), 0.06, -0.0066, Tp - 0.08, 'y', 12));
  // borrachinha da moldura (encosta no teclado quando fecha)
  casca.add(pilula(Tl - 0.4, 0.006, 0.02, borracha, 0, -0.006, Tp - 0.025));

  // brilho do teclado na tampa: a luz da tela que rebate no corpo (só quando aberta)
  const rebate = new THREE.PointLight('#cfd8ff', 0, 2.2, 2); rebate.position.set(0, 0.6, -0.2); g.add(rebate);

  const pose = k => {
    tampa.rotation.x = -THREE.MathUtils.degToRad(112) * k;
    rebate.intensity = 0.12 * THREE.MathUtils.smoothstep(k, 0.3, 0.9);
  };
  pose(0);
  return { grupo: g, pose, partes: { tampa, painel, teclas: im, rebate } };
}
