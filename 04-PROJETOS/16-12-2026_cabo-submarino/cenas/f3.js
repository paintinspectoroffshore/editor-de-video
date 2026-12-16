// FALA 3: cabo e mangueira, mesma grossura
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, prog, ease, mix, H, sinal } = K, P = pecas(K), tM = K.t('mangueira'), r = .2;
  luz.iluminar(scene, 'frio', { area: 5, forca: 1.6, sombra: K.qual.sombra });
  const h = (x, z) => (K.fbm(x * .5 + 3, z * .5, 0, 4) - .5) * .5 + .03 * Math.sin(x * 9 + z * 5 + 3 * K.fbm(x, z)) - .05; scene.add(P.areia({ f: h }), P.pedras(34, [9, 7, -3], h));
  const cp = [[-4.5, .12, -1.6], [-2, .16, -.5], [-.3, .22, .15], [1.6, .2, -.35], [4.5, .1, -1.9]]; scene.add(mundo.tubo(cp, r, P.preto(), 200, 28));
  const ln = sinal.fio(cp.map(([x, y, z]) => [x, y + r, z]), { raio: .006, base: .25 }); ln.userData.u.uGanho.value = 4; scene.add(ln);
  // mangueira com friso e esguicho de latão
  const M = new THREE.Group(), mp = [[-3.6, .1, .7], [-1.7, .2, .62], [-.3, .22, .72], [.75, .24, .78]]; M.add(mundo.tubo(mp, r, mat.fosco(0xd9641a, .45, { relevo: .3, envMapIntensity: 1 }), 160, 28));
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 1.2; M.add(mundo.tubo(mp.map(([x, y, z]) => [x, y + .015 + r * Math.sin(a), z + r * Math.cos(a)]), .012, mat.fosco(0xf0c08a, .5), 120, 6)); }
  const bi = new THREE.Group(), lat = mat.metal(0xb08a4a, .3); bi.add(mundo.malha(new THREE.CylinderGeometry(.25, .25, .22, 32), lat, [0, .1, 0]), mundo.malha(new THREE.CylinderGeometry(.16, .22, .3, 32), lat, [0, .34, 0]), mundo.malha(new THREE.CylinderGeometry(.2, .13, .2, 32, 1, true), mat.metal(0xb08a4a, .3, { side: 2 }), [0, .56, 0]));
  for (let i = 0; i < 12; i++) bi.add(mundo.malha(new THREE.BoxGeometry(.03, .2, .03), lat, [.25 * Math.cos(i * .5236), .1, .25 * Math.sin(i * .5236)])); bi.position.set(.75, .24, .78); bi.rotation.set(.06, 0, -1.55); M.add(bi); scene.add(M);
  // anão de jardim mergulhador
  const A = new THREE.Group(), ver = mat.fosco(0x9c2a20, .5), pele = mat.fosco(0xc99577, .6), br = mat.fosco(0xd8d6cf, .9, { relevo: 2 }), az = mat.fosco(0x2f4258, .6), pr = mat.borracha(0x111315), add = (g, m, p, r, s) => { const o = mundo.malha(g, m, p, r); if (s) o.scale.set(...s); A.add(o); };
  add(new THREE.CapsuleGeometry(.3, .26, 8, 24), az, [0, .42, 0]); add(new THREE.SphereGeometry(.25, 32, 24), pele, [0, .95, 0]); add(new THREE.ConeGeometry(.27, .72, 32), ver, [0, 1.42, -.03], [-.1, 0, .08]); add(new THREE.SphereGeometry(.27, 32, 24), br, [0, .76, .09], [0, 0, 0], [1, 1.1, .8]); add(new THREE.SphereGeometry(.07, 16, 12), pele, [0, .94, .26]);
  add(new THREE.TorusGeometry(.135, .035, 12, 32), pr, [0, 1.05, .2], [0, 0, 0], [1.35, .8, 1]); add(new THREE.CircleGeometry(.135, 32), mat.vidro(0xbfe0ee, .45), [0, 1.05, .225], [0, 0, 0], [1.35, .8, 1]); for (const s of [-1, 1]) add(new THREE.SphereGeometry(.026, 12, 10), pr, [s * .08, 1.05, .235]);
  A.add(mundo.tubo([[.16, .84, .24], [.32, .9, .16], [.34, 1.25, .05], [.33, 1.6, .03]], .035, mat.borracha(0xd9641a), 40, 10));
  for (const s of [-1, 1]) { add(new THREE.CapsuleGeometry(.085, .28, 6, 14), az, [s * .33, .5, .1], [-.5, 0, s * .4]); add(new THREE.SphereGeometry(.085, 16, 12), pele, [s * .38, .36, .24]); add(new THREE.SphereGeometry(.13, 20, 14), pr, [s * .15, .08, .14], [0, 0, 0], [1, .7, 1.6]); }
  A.position.set(.85, h(.85, -1.15) + .1, -1.15); A.scale.setScalar(1.12); A.rotation.y = -.3; scene.add(A);
  const bol = mundo.particulas({ n: 26, caixa: [.25, 1.6, .25], cor: 0xd5e8f2, tam: 9, deriva: [0, .9, 0], a: .6 }); bol.position.set(1.22, 2.75, -1.1); scene.add(P.neve(), bol);
  return {
    poeira: .5,
    estado(t, _, dur) {
      const e = prog(t, tM - .28, .3); M.position.y = e < 1 ? mix(3.2, 0, e * e) : .12 * Math.exp(-(t - tM) / .12) * Math.abs(Math.sin((t - tM) * 16)); M.visible = e > 0; ln.userData.u.uPos.value = (t * .6) % 1; bol.userData.u.uT.value = t; A.rotation.z = .05 * Math.sin(t * 2.4);
      const s = prog(t, 0, dur), m = ease.entra(prog(t, dur - .35, .5)); cam.aplicar(camera, { alvo: [.05, mix(.5, .3, m), 0], dist: mix(14.2, 11.9, s) * mix(1, .4, m) * mix(1.25, 1, ease.saiForte(prog(t, 0, .6))), az: mix(-30, -4, s), el: mix(17, 14, s) });
    },
    hud(g, t) {
      H.rotulo(g, 'CABO', K.tela([-1.45, .38, -.25]), 120, 880, t, .25); H.rotulo(g, 'MANGUEIRA', K.tela([-.9, .2, .86]), 150, 1440, t, tM + .1);
      if (t > tM + .28) { H.cota(g, K.tela([.3, .41, .02]), K.tela([.3, .03, .22]), t, tM + .3, 9, ''); H.cota(g, K.tela([.3, .44, .72]), K.tela([.3, .04, .9]), t, tM + .42, 9, ''); }
    },
  };
};
