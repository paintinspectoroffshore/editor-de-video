// Biblioteca de detalhes do Motor3D: as ferramentas que dão "cara de real" a QUALQUER objeto.
// Regra da skill objeto-3d-realista: forma primária → secundária → terciária (micro), cada uma com material MAT.
// Todas as funções devolvem Mesh/Group já com sombra; unidades em metros da cena (1 = 1 unidade three).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const sh = m => { m.castShadow = m.receiveShadow = true; return m; };
const em = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); return sh(m); };

// ------------------------------------------------------------------ formas primárias
// caixa com canto arredondado (nada no mundo real tem aresta viva: raio mínimo 0,003)
export function caixa(w, h, d, mat, x = 0, y = 0, z = 0, r = 0.03, seg = 4) {
  const rr = Math.max(0.003, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
  return em(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, rr), mat), x, y, z);
}
export function cilindro(r, h, mat, x = 0, y = 0, z = 0, eixo = 'y', seg = 32, r2 = r) {
  const m = em(new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, seg), mat), x, y, z);
  if (eixo === 'x') m.rotation.z = Math.PI / 2; if (eixo === 'z') m.rotation.x = Math.PI / 2; return m;
}
export const pilula = (w, h, d, mat, x, y, z) => caixa(w, h, d, mat, x, y, z, Math.min(w, h, d) / 2 - 0.0005, 3);
export const esfera = (r, mat, x = 0, y = 0, z = 0, seg = 32) => em(new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg / 2), mat), x, y, z);

// torno: perfil [[raio, altura], ...] girado em volta de y (garrafa, caneca, lâmpada, vaso, pneu, botão)
// o perfil deve ter espessura (subir por fora e voltar por dentro) para a peça não ficar "de papel".
export function torno(perfil, mat, seg = 64) {
  const g = new THREE.LatheGeometry(perfil.map(([r, y]) => new THREE.Vector2(r, y)), seg); g.computeVertexNormals();
  return sh(new THREE.Mesh(g, mat));
}
// extrusão de um contorno 2D com chanfro (logo, placa, chave, peça recortada, letreiro)
export function extrudar(pontos, prof, mat, { chanfro = 0.01, seg = 3 } = {}) {
  const s = new THREE.Shape(pontos.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: chanfro > 0, bevelThickness: chanfro, bevelSize: chanfro, bevelSegments: seg, curveSegments: 24 });
  g.translate(0, 0, -prof / 2); return sh(new THREE.Mesh(g, mat));
}
// tubo por pontos (cabo, alça, mangueira, cano, fio) — curva suave, nunca reta quebrada
export function tubo(pontos, raio, mat, seg = 64) {
  const c = new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p)));
  return sh(new THREE.Mesh(new THREE.TubeGeometry(c, seg, raio, 16, false), mat));
}

// ------------------------------------------------------------------ formas secundárias (o que separa "bloco" de "produto")
// filete/chanfro de borda: lâmina 0,005 maior que a face e 0,003 abaixo dela — só a BORDA aparece e pega a luz
export function filete(w, d, yTopo, mat, x = 0, z = 0, r = 0.05) {
  const m = caixa(w + 0.005, 0.005, d + 0.005, mat, x, yTopo - 0.0055, z, r + 0.002, 6); m.castShadow = false; return m;
}
// linha de painel (fenda entre duas partes: porta de carro, tampa de pilha, emenda de plástico)
export function linhaPainel(comp, mat, x, y, z, { eixo = 'x', larg = 0.006, prof = 0.004 } = {}) {
  const [w, d] = eixo === 'x' ? [comp, larg] : [larg, comp];
  return caixa(w, prof, d, mat, x, y, z, larg / 2);
}
// parafuso: cabeça abaulada + fenda (Phillips com cruz=true)
export function parafuso(r, mat, matFenda, { cruz = true } = {}) {
  const g = new THREE.Group();
  const cab = cilindro(r, r * 0.5, mat, 0, r * 0.25, 0, 'y', 24, r * 0.85); g.add(cab);
  g.add(caixa(r * 1.4, r * 0.2, r * 0.25, matFenda, 0, r * 0.5, 0, r * 0.05));
  if (cruz) g.add(caixa(r * 0.25, r * 0.2, r * 1.4, matFenda, 0, r * 0.5, 0, r * 0.05));
  return g;
}
// várias cópias numa malha só (teclas, rebites, botões, janelas, folhas): 1 draw call
export function instancias(geo, mat, lista /* [{p:[x,y,z], s:[sx,sy,sz], r:[rx,ry,rz], cor}] */) {
  const im = new THREE.InstancedMesh(geo, mat, lista.length), o = new THREE.Object3D(), c = new THREE.Color();
  lista.forEach((it, i) => {
    o.position.set(...it.p); o.scale.set(...(it.s || [1, 1, 1])); o.rotation.set(...(it.r || [0, 0, 0])); o.updateMatrix();
    im.setMatrixAt(i, o.matrix); if (it.cor) im.setColorAt(i, c.set(it.cor));
  });
  return sh(im);
}
// fileira de fendas (ventilação, grelha, dissipador)
export function fendas(n, passo, w, h, d, mat, x0, y, z, eixo = 'x') {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) g.add(pilula(w, h, d, mat, eixo === 'x' ? x0 + i * passo : x0, y, eixo === 'x' ? z : z + i * passo));
  return g;
}

// ------------------------------------------------------------------ detalhes terciários (micro: o que o olho sente sem ver)
// etiqueta/rótulo/tela/placa: canvas → textura sRGB. desenhar(ctx, w, h). Texto SEMPRE em PT-BR.
export function etiqueta(w, h, desenhar, { px = 1024, brilho = 0, mat = null } = {}) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); desenhar(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = mat || new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.45, clearcoat: 0.2, emissiveMap: brilho ? t : null, emissive: brilho ? '#fff' : '#000', emissiveIntensity: brilho });
  return sh(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m));
}
// rótulo que abraça um cilindro (lata, garrafa, pote): faixa de cilindro aberto com a textura
export function rotuloCilindro(r, h, desenhar, { arco = Math.PI * 2, px = 2048 } = {}) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / (r * arco)); desenhar(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const g = new THREE.CylinderGeometry(r, r, h, 96, 1, true, -arco / 2, arco);
  return sh(new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.2 })));
}
// desgaste/sujeira leve num canvas de cor (borda mais clara, manchas): usar com moderação em objeto "usado"
export function desgaste(cor = '#808080', { px = 512, manchas = 60, semente = 1 } = {}) {
  let s = semente; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
  g.fillStyle = cor; g.fillRect(0, 0, px, px);
  for (let i = 0; i < manchas; i++) { const x = r() * px, y = r() * px, rr = 4 + r() * 30; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(0,0,0,${0.04 + r() * 0.06})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ------------------------------------------------------------------ utilidades
// junta malhas do MESMO material numa só (menos draw calls) — use no fim da construção de partes estáticas
export function fundir(meshes, mat) {
  const gs = meshes.map(m => { m.updateMatrix(); const g = m.geometry.clone(); g.applyMatrix4(m.matrix); return g; });
  return sh(new THREE.Mesh(mergeGeometries(gs, false), mat));
}
// pousa o grupo no chão (y = 0) e centraliza em x/z — contrato das peças
export function pousar(grupo) {
  const b = new THREE.Box3().setFromObject(grupo), c = b.getCenter(new THREE.Vector3());
  grupo.position.x -= c.x; grupo.position.z -= c.z; grupo.position.y -= b.min.y; return grupo;
}
