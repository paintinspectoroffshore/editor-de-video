export default K => { const { THREE, mundo, mat } = K, g = new THREE.Group(), m = mat.fosco(), b = (w, h, d, x, y, z) => g.add(mundo.malha(new THREE.BoxGeometry(w, h, d), m, [x, y, z]));
  for (let i = 0; i < 12; i++) b(.02, .02, 5, -3.3 + i * .6, .95, -2.2); b(7, .02, .02, 0, 1.55, -4.6); b(1.3, 1.6, .02, 1.1, 2.6, -2); b(.02, 1.6, .02, 1.1, 2.6, -2); b(1.3, .02, .02, 1.1, 2.6, -2);
  for (const x of [-1.45, -1.0]) b(.04, 1.4, .04, x, 1.6, -1); for (const y of [1.45, 1.85, 2.2]) b(.45, .05, .04, -1.22, y, -1); b(.04, 1.5, .04, 1.95, 1.9, -1); g.add(mundo.malha(new THREE.CylinderGeometry(.14, .3, .34, 24, 1, true), m, [1.95, 2.8, -1]));
  for (let i = 0; i < 6; i++) b(.02, 2.4, .02, -2.35 + i * .22, 2.4, -2); return g; };
