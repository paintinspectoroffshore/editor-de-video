// silhueta simples só para calibrar densidade, cor e brilho da nuvem (não usar em vídeo)
export default K => { const { THREE } = K, g = new THREE.Group(), C = p => new THREE.CatmullRomCurve3(p.map(a => new THREE.Vector3(...a)));
  const corpo = new THREE.LatheGeometry([[0, -1.75], [.32, -1.2], [.55, -.5], [.6, .1], [.48, .75], [.3, 1.2], [.02, 1.6]].map(a => new THREE.Vector2(...a)), 40); const m = new THREE.Mesh(corpo); m.rotation.z = -.95; m.scale.set(1, 1, .7); m.position.set(.15, 2.0, 0); g.add(m);
  const bar = (p, r) => { const t = new THREE.Mesh(new THREE.TubeGeometry(C(p), 60, r, 5)); g.add(t); }; bar([[-.9, 1.5, 0], [-1.45, 2.05, 0], [-1.55, 1.85, 0], [-1.5, 1.1, 0], [-.9, .95, 0]], .012); bar([[.2, 1.2, 0], [.55, .5, 0], [.65, .85, 0], [.8, 1.5, 0]], .012); return g; };
