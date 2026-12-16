// FALA 6: a onda murcha e o repetidor devolve a força
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix, lim, H } = K, P = pecas(K), tR = K.t('repetidores'), tF = K.t('força'), x1 = 2.0; luz.iluminar(scene, 'frio', { area: 6, forca: 1.25, sombra: K.qual.sombra });
  const h = (x, z) => -.5 + (K.fbm(x * .4, z * .4, 3, 4) - .5) * .5 + 1.9 * Math.max(0, K.fbm(x * .35 + 7, z * .3, 1, 5) - .42) * lim((-z - 2.2) / 3); scene.add(P.areia({ f: h, w: 40, d: 24, n: 200 }), P.pedras(30, [16, 5, -1.8], h, 8), P.neve({ caixa: [18, 6, 8] }));
  scene.add(mundo.tubo([[-14, -.3, 0], [-7, -.3, .12], [-3, -.2, 0], [x1 - 1.1, 0, 0]], .1, P.preto(), 200, 20), mundo.tubo([[x1 + 1.1, 0, 0], [x1 + 4, -.22, 0], [x1 + 8, -.3, .1], [x1 + 14, -.3, 0]], .1, P.preto(), 200, 20));
  const C = new THREE.Group(), aco = mat.metal(0x9aa4ad, .3), esc = mat.metal(0x5c656e, .42), ad = (g, m, p, r) => C.add(mundo.malha(g, m, p, r)), dt = [0, 0, -Math.PI / 2]; ad(new THREE.CylinderGeometry(.36, .36, 1.25, 56), aco, [0, 0, 0], dt);
  for (const s of [-1, 1]) { ad(new THREE.CylinderGeometry(s > 0 ? .12 : .34, s > 0 ? .34 : .12, .5, 48), esc, [s * .88, 0, 0], dt); for (const k of [.2, .56]) ad(new THREE.TorusGeometry(.365, .03, 12, 56), esc, [s * k, 0, 0], [0, Math.PI / 2, 0]); for (let i = 0; i < 10; i++) ad(new THREE.CylinderGeometry(.022, .022, .03, 10), aco, [s * .62, .37 * Math.cos(i * .628), .37 * Math.sin(i * .628)], [i * .628, 0, 0]); }
  const jan = new THREE.Mesh(new THREE.TorusGeometry(.37, .02, 8, 56), mat.neon(K.T.cor.sinal, 1)); jan.rotation.y = Math.PI / 2; C.add(jan); C.position.set(x1, 0, 0); scene.add(C);
  const br = sinal.brilho(K.T.cor.sinal, 3.4); br.userData.u.uN.value = 0; br.position.set(x1, 0, .2); const lz = luz.luzSinal(K.T.cor.sinal, 0, 7); lz.position.set(x1, .9, .8); scene.add(br, lz);
  const amp = x => x < x1 ? mix(.62, .035, lim((x + 5) / (x1 + 4.2)) ** .8) : .66; let f = 0, cx = 0;
  return {
    poeira: .4,
    estado(t, _, dur) {
      f = t < tR ? mix(-4.2, x1 - .9, ease.entraSaiSuave(prog(t, 0, tR + .1))) : t < tF - .1 ? x1 - .9 + .5 * prog(t, tR, tF - .1 - tR) : mix(x1 - .4, 7, ease.entraSai(prog(t, tF - .1, .9))); cx = mix(-2.6, x1 - .15, ease.entraSai(prog(t, .5, tR + .1))) + .9 * ease.entraSai(prog(t, tF + .05, .9));
      const ac = t > tF - .12 ? .55 + .45 * Math.exp(-(t - tF + .12) / .35) : .06 + .05 * Math.sin(t * 8); br.userData.u.uA.value = ac * .45; lz.intensity = ac * 3.5; jan.material.color.set(K.T.cor.sinal).multiplyScalar(.15 + ac * 1.3);
      cam.aplicar(camera, { alvo: [cx, .22, 0], dist: mix(12.4, 10.6, prog(t, 0, dur)), az: mix(-26, 18, prog(t, 0, dur)), el: 10 });
    },
    hud(g, t) {
      const seg = (a, b) => { const p = []; for (let i = 0; i <= 260; i++) { const x = mix(a, b, i / 260); if (x > f) break; const q = K.tela([x, .95 + amp(x) * Math.sin(x * 8.5 - t * 11), 0]); if (q[0] > -60 && q[0] < 1140) p.push(q); } return p; };
      H.sinal(g, seg(cx - 3, x1 - .42), { lw: 5 }); if (f > x1 + .42) H.sinal(g, seg(x1 + .42, cx + 3), { lw: 5.5 }); H.rotulo(g, 'REPETIDOR', K.tela([x1 + .1, -.3, .2]), 560, 1420, t, tR);
    },
  };
};
