// FALA 4: o cabo abre como luneta
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix, H } = K, G = new THREE.Group(); scene.add(G); luz.iluminar(scene, 'estudio', { area: 4, forca: 1.45, sombra: K.qual.sombra });
  const tA = K.t('aço'), tC = K.t('cobre'), tF = K.t('fibras'), tH = K.t('cabelo');
  const anelT = (R, r, L, m) => { const s = new THREE.Shape(); s.absarc(0, 0, R, 0, Math.PI * 2, false); const f = new THREE.Path(); f.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(f); const g = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 72 }); g.rotateY(Math.PI / 2); g.translate(-L, 0, 0); return mundo.malha(g, m); };
  const helice = (R, r, n, L, voltas, m) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const p = []; for (let k = 0; k <= 40; k++) { const u = k / 40, a = i / n * 6.2832 + u * voltas * 6.2832; p.push(new THREE.Vector3(-L * (1 - u), R * Math.cos(a), R * Math.sin(a))); } g.add(mundo.tubo(new THREE.CatmullRomCurve3(p), r, m, 90, 12)); const t = mundo.malha(new THREE.SphereGeometry(r * .98, 14, 10), m, p[40].toArray()); t.scale.x = .35; g.add(t); } return g; };
  const capa = anelT(.98, .83, 5, mat.borracha(0x2e3237, { roughness: .4 })), aco = new THREE.Group(); aco.add(helice(.735, .088, 24, 5, .75, mat.metal(0xaab2bb, .3)), helice(.565, .078, 20, 5, -.7, mat.metal(0x8f98a3, .34)));
  const cob = anelT(.47, .39, 5, mat.metal(0xc8713a, .26, { rep: [3, 1] })), gel = anelT(.385, .27, 5, mat.fosco(0xd8dde0, .35, { relevo: .2 })), fib = new THREE.Group(), pts = [];
  for (let i = 0; i < 12; i++) { // fibras que abrem em buquê
    const a = i * 2.4, r = .055 * Math.sqrt(i + .4), y = r * Math.cos(a), z = r * Math.sin(a), pf = [[-5, y, z], [0, y, z], [.5, y * 1.6, z * 1.6], [1.05, y * 4, z * 4], [1.45 + .1 * Math.sin(i * 3), y * 6.1 + .06 * Math.sin(i), z * 6.1]], f = sinal.fio(pf, { raio: .0125, base: .55, seg: 140 });
    f.userData.u.uRep.value = 2; f.userData.u.uLarg.value = .06; const b = sinal.brilho(K.T.cor.sinal, .34); b.position.set(...pf[4]); fib.add(f, b); pts.push([f, b, i]);
  }
  const hair = mundo.tubo([[1.85, -1.1, .9], [1.95, -.6, .75], [2.15, -.1, .62], [2.2, .4, .6], [2.0, .85, .5], [2.15, 1.3, .4]], .0125, mat.fosco(0x8a5a34, .4, { envMapIntensity: 2, emissive: 0x4a2d18, transparent: true }), 100, 8);
  G.add(capa, aco, cob, gel, fib, hair); const anc = (o, x, y, z) => K.tela(o.localToWorld(new THREE.Vector3(x, y, z)));
  return {
    poeira: .5,
    estado(t, _, dur) {
      const e = a => ease.saiForte(prog(t, a - .12, .55)), abre = ease.saiForte(prog(t, 0, .5)), A = e(tA), C = e(tC), F = e(tF);
      capa.position.x = mix(1.1, -1.0, A); aco.position.x = mix(1.08, -.15, C); cob.position.x = mix(1.05, .62, F); gel.position.x = mix(1.03, .9, F); fib.position.x = mix(-.6, .95, F); fib.visible = t > tF - .1; fib.scale.set(1, mix(.25, 1, F), mix(.25, 1, F));
      pts.forEach(([f, b, i]) => { f.userData.u.uPos.value = (t * 1.5 + i * .17) % 1; b.userData.u.uA.value = prog(t, tF, .2) * (.6 + .4 * Math.sin(t * 22 + i * 2) ** 2); }); hair.material.opacity = prog(t, tH - .25, .2); hair.visible = t > tH - .25;
      G.rotation.set(.12 + t * .05, -.62, .42); G.updateMatrixWorld(true);
      const s = prog(t, 0, dur), m = ease.entra(prog(t, dur - .4, .55)); cam.aplicar(camera, { alvo: [mix(.45, 1.2, m), mix(.2, .75, m), m * 1.1], dist: mix(13.4, 11.2, s) * mix(1, .3, m) * mix(1.3, 1, abre), az: mix(-18, 15, s), el: 9 });
    },
    hud(g, t) { H.rotulo(g, 'AÇO', anc(aco, -.35, .8, .2), 150, 720, t, tA); H.rotulo(g, 'COBRE', anc(cob, -.12, .47, .1), 380, 610, t, tC); H.rotulo(g, 'FIBRA DE VIDRO', anc(fib, .9, -.3, .2), 480, 1390, t, tF + .1); H.rotulo(g, 'FIO DE CABELO', anc(hair, 2.05, 1.0, .47), 590, 590, t, tH - .1, 1e3, { tam: 29 }); },
    ponto: () => anc(fib, 1.4, .2, 0),
  };
};
