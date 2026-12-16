import * as THREE from 'three';
// Clima = LOOK de iluminação: principal dura de cima, contraluz fria, quase sem preenchimento. O resto cai para preto.
export const CLIMAS = {
  estudio: { chave: 0xfff1dc, f: 3.0, pos: [-4, 7, 5], contra: 0xb9c2cc, fc: 1.7, amb: 0x15140f, fa: .3 },
  frio: { chave: 0xc2ccd4, f: 1.7, pos: [-3, 8, 3], contra: 0x8496a6, fc: 1.7, amb: 0x0e1317, fa: .6 },
  quente: { chave: 0xffe4c4, f: 2.4, pos: [-5, 6, 4], contra: 0x8a8f96, fc: 1.2, amb: 0x14110d, fa: .5 },
  alerta: { chave: 0xffd2b4, f: 2.0, pos: [4, 6, -1], contra: 0x98a6b4, fc: 2.6, amb: 0x0a0f16, fa: .5 },
};
export function iluminar(cena, nome = 'estudio', { sombra = 2048, area = 6, alvo = [0, 0, 0], forca = 1 } = {}) {
  const c = CLIMAS[nome], A = new THREE.Vector3(...alvo), k = new THREE.DirectionalLight(c.chave, c.f * forca);
  k.position.set(...c.pos).add(A); k.target.position.copy(A); k.castShadow = true; k.shadow.mapSize.set(sombra, sombra); k.shadow.bias = -.0006; k.shadow.normalBias = .02; k.shadow.radius = 5;
  Object.assign(k.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: .1, far: 40 });
  const b = new THREE.DirectionalLight(c.contra, c.fc * forca); b.position.set(-c.pos[0] * 1.2, c.pos[1] * .5, -c.pos[2] * 1.6).add(A); b.target.position.copy(A);
  const h = new THREE.HemisphereLight(c.amb, 0x000000, c.fa * 3 * forca); cena.add(k, k.target, b, b.target, h); return { chave: k, contra: b, hemi: h };
}
// luz verde que sai do próprio sinal e mancha os objetos em volta
export const luzSinal = (cor = '#C9F24D', f = 6, alc = 6) => new THREE.PointLight(cor, f, alc, 1.6);
// Reflexos de estúdio: caixas de luz finas num quarto preto (metal ganha faixas claras, nunca cinza chapado)
export function ambiente(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x020304);
  const faixa = (x, y, z, w, h, i, cor = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  faixa(-6, 5, 3, 1.2, 7, 9, 0xfff0dd); faixa(6, 3, -2, .8, 8, 6, 0xa9c8ee); faixa(0, 8, 0, 6, 1.2, 5); faixa(2, 1, 8, 5, .5, 1.6); faixa(0, -7, 0, 8, 8, .12, 0x5c7088);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .02).texture; p.dispose(); return t;
}
