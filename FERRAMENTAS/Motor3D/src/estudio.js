// Estúdio do Motor3D: ambiente de softboxes (reflexo real nos materiais), luz de produto, sombra de contato e a
// biblioteca de materiais realistas. Usado pelo vídeo (main.js/luz.js), pelo banco de peças e pelo visualizador HTML,
// então a peça tem a mesma cara nos três. Base: skills threejs-materials, threejs-lighting, threejs-exposure-color-grading.
import * as THREE from 'three';

// ------------------------------------------------------------------ texturas procedurais (canvas, sem arquivo)
const _tex = new Map();
function tela(w, h, desenhar, { srgb = false, rep = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; desenhar(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// microgranulado (pintura, alumínio jateado): quebra o brilho de plástico liso
export function granulado(rep = 6) {
  const k = 'gran' + rep; if (_tex.has(k)) return _tex.get(k);
  const r = rng(7), t = tela(256, 256, (g, w, h) => { const im = g.createImageData(w, h); for (let i = 0; i < im.data.length; i += 4) { const v = 228 + r() * 27; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }, { rep });
  _tex.set(k, t); return t;
}
// escovado: riscos finos numa direção (alumínio escovado, aço)
export function escovado(rep = 2) {
  const k = 'esc' + rep; if (_tex.has(k)) return _tex.get(k);
  const r = rng(3), t = tela(512, 512, (g, w, h) => { g.fillStyle = '#e0e0e0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const y = r() * h, c = 200 + r() * 55; g.strokeStyle = `rgb(${c},${c},${c})`; g.globalAlpha = 0.35; g.beginPath(); g.moveTo(r() * w - 60, y); g.lineTo(r() * w + 60, y); g.stroke(); } }, { rep });
  _tex.set(k, t); return t;
}
// grade de furos (alto-falante, ventilação) como relevo e alfa
export function furos(nx = 40, ny = 12, raio = 0.32) {
  return tela(nx * 16, ny * 16, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000'; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { g.beginPath(); g.arc(x * 16 + 8 + (y % 2) * 4, y * 16 + 8, 16 * raio, 0, 6.283); g.fill(); } });
}

// ------------------------------------------------------------------ materiais realistas
const _mat = new Map();
const cache = (k, f) => (_mat.has(k) ? _mat.get(k) : (_mat.set(k, f()), _mat.get(k)));
export const MAT = {
  // pintura acetinada sobre metal (corpo de notebook branco, eletrodoméstico)
  pintura: (cor = '#f1efe9', o = {}) => cache('pint' + cor + JSON.stringify(o), () => new THREE.MeshPhysicalMaterial({ color: cor, roughness: o.r ?? 0.42, metalness: 0.0, clearcoat: o.verniz ?? 0.35, clearcoatRoughness: 0.32, roughnessMap: granulado(5), bumpMap: granulado(9), bumpScale: o.relevo ?? 0.25, sheen: 0.15, sheenColor: new THREE.Color('#ffffff') })),
  // alumínio anodizado / escovado
  aluminio: (cor = '#c9cbce', o = {}) => cache('alu' + cor + JSON.stringify(o), () => new THREE.MeshPhysicalMaterial({ color: cor, metalness: 0.9, roughness: o.r ?? 0.34, roughnessMap: escovado(3), bumpMap: escovado(3), bumpScale: 0.12, anisotropy: o.anis ?? 0.6, clearcoat: 0.08 })),
  // metal polido (logo espelhado, chanfro diamantado, dobradiça)
  polido: (cor = '#e6e6e8', r = 0.2) => cache('pol' + cor + r, () => new THREE.MeshPhysicalMaterial({ color: cor, metalness: 1, roughness: r, clearcoat: 0.4 })),
  // plástico (teclas, peças técnicas): fosco com leve granulado
  plastico: (cor = '#151515', r = 0.58) => cache('pla' + cor + r, () => new THREE.MeshPhysicalMaterial({ color: cor, roughness: r, roughnessMap: granulado(12), metalness: 0, clearcoat: 0.05 })),
  borracha: (cor = '#0d0d0d') => cache('bor' + cor, () => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.92, metalness: 0 })),
  // vidro de tela / lente: reflexo forte e quase sem cor
  vidro: (opac = 0.16) => cache('vid' + opac, () => new THREE.MeshPhysicalMaterial({ color: '#05060a', roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: opac, depthWrite: false, envMapIntensity: 1.4 })),
  // brilho próprio (tela acesa, LED, luz de fundo do teclado)
  emissivo: (cor, forca = 1.5) => cache('emi' + cor + forca, () => new THREE.MeshStandardMaterial({ color: '#000', emissive: cor, emissiveIntensity: forca, roughness: 0.4 })),
  tela: (tex, forca = 0.95) => new THREE.MeshPhysicalMaterial({ color: '#000', map: null, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: forca, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.03 }),
};

// ------------------------------------------------------------------ ambiente de estúdio: softboxes num quarto escuro
// É o que dá o reflexo longo e limpo de foto de produto (em vez do RoomEnvironment genérico).
export function ambienteEstudio(renderer, { quente = '#fff4e6', frio = '#e8f1ff', fundo = '#35353a' } = {}) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(fundo);
  const caixa = (cor, forca, w, h, pos, alvo = [0, 0, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(forca), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...alvo); s.add(m);
  };
  caixa(quente, 6, 6, 3, [0, 8, 1]);           // teto grande (a luz de cima, macia)
  caixa(quente, 9, 2.4, 5, [-7, 3, 4]);        // chave à esquerda
  caixa(frio, 7, 0.9, 6, [7, 2.5, -3]);        // faixa de recorte à direita (a linha de luz na borda)
  caixa(frio, 3, 5, 1.2, [0, 1.5, -8]);        // faixa baixa atrás
  caixa(quente, 4, 6, 3, [-2, 6, -7]);         // softbox alto atrás (as costas da peça não morrem)
  caixa('#ffffff', 1.2, 20, 3, [0, -2, 8]);     // rebatedor da frente (preenche as sombras de baixo)
  caixa('#f3ecdf', 1.1, 40, 40, [0, -3, 0], [0, 0, 0]); // chão creme que rebate luz (costas da tampa, barriga das peças)
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(s, 0.02).texture; pm.dispose();
  return env;
}

// ------------------------------------------------------------------ sombra de contato: o objeto encosta no chão
export function sombraContato(larg, prof, { forca = 0.55, espalha = 1.5 } = {}) {
  const t = tela(256, 256, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    r.addColorStop(0, `rgba(0,0,0,${forca})`); r.addColorStop(0.45, `rgba(0,0,0,${forca * 0.55})`); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  }, { srgb: true });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(larg * espalha, prof * espalha), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.002; m.renderOrder = -1;
  return m;
}

// ------------------------------------------------------------------ montar o estúdio numa cena
// Luz de produto: chave quente 50° à esquerda com sombra, recorte frio atrás à direita, ambiente de softboxes.
export function montarEstudio(scene, renderer, { alvo = [0, 0.8, 0], meia = 4, ambiente = 0.9, chave = 2.2, sombra = true } = {}) {
  scene.environment = ambienteEstudio(renderer);
  scene.environmentIntensity = ambiente;
  const a = new THREE.Vector3(...alvo);
  const luzChave = new THREE.DirectionalLight('#fff0dc', chave);
  luzChave.position.copy(a).add(new THREE.Vector3(-4.5, 8, 5));
  luzChave.target.position.copy(a);
  if (sombra) {
    luzChave.castShadow = true; luzChave.shadow.mapSize.set(2048, 2048);
    Object.assign(luzChave.shadow.camera, { left: -meia, right: meia, top: meia, bottom: -meia, near: 0.5, far: 30 });
    luzChave.shadow.bias = -0.0002; luzChave.shadow.normalBias = 0.015; luzChave.shadow.radius = 5;
  }
  const recorte = new THREE.DirectionalLight('#dcebff', 1.1); recorte.position.copy(a).add(new THREE.Vector3(5, 3, -6)); recorte.target.position.copy(a);
  scene.add(luzChave, luzChave.target, recorte, recorte.target);
  return { luzChave, recorte };
}
