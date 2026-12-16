// FALA 8: o navio pesca o cabo partido e religa a luz
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix, H } = K, P = pecas(K), tC = K.t('consertam'), ym = .42, X = -1.22; luz.iluminar(scene, 'quente', { area: 6, forca: 1.45, sombra: K.qual.sombra });
  const mar = P.mar(24, 7, 90, ym); mar.position.z = -2.2; scene.add(mar);
  // navio de reparo
  const N = new THREE.Group(), cs = new THREE.Shape(); cs.moveTo(-1.45, .42); cs.lineTo(-1.3, -.3); cs.lineTo(1.1, -.3); cs.quadraticCurveTo(1.45, .05, 1.65, .55); cs.lineTo(.8, .5); cs.lineTo(.75, .42); cs.closePath();
  N.add(mundo.malha(new THREE.ExtrudeGeometry(cs, { depth: .62, bevelEnabled: true, bevelSize: .03, bevelThickness: .05, bevelSegments: 3 }), mat.metal(0x7d2f22, .55, { metalness: .4 }), [0, 0, -.31]));
  const bra = mat.fosco(0xc9cdd0, .5), esc = mat.metal(0x596069, .45), jan = mat.neon('#ffd590', 1.5), am = mat.metal(0xb58a2c, .4), bx = (w, h, d, x, y, z, m, r) => N.add(mundo.malha(new THREE.BoxGeometry(w, h, d), m, [x, y, z], r)), cy = (r, h, x, y, m, n = 36) => N.add(mundo.malha(new THREE.CylinderGeometry(r, r, h, n), m, [x, y, 0], [Math.PI / 2, 0, 0]));
  bx(.75, .42, .6, .72, .74, 0, bra); bx(.6, .3, .54, .74, 1.08, 0, bra); bx(.5, .06, .6, .74, 1.26, 0, esc); for (let i = 0; i < 5; i++) { bx(.08, .09, .02, .48 + i * .13, 1.1, .28, jan); bx(.07, .07, .02, .45 + i * .135, .76, .31, jan); }
  bx(.03, .6, .03, .72, 1.55, 0, esc); bx(.3, .02, .02, .72, 1.72, 0, esc); N.add(mundo.malha(new THREE.CylinderGeometry(.11, .13, .35, 24), mat.fosco(0xa9542a, .5), [.3, 1.1, 0])); for (const x of [-.15, -.6]) { cy(.24, .42, x, .64, esc); cy(.19, .46, x, .64, P.preto()); }
  bx(1.0, .07, .07, -1.3, 1.0, 0, am, [0, 0, -.62]); cy(.13, .09, -1.7, 1.28, esc, 28); bx(.08, .75, .08, -1.0, .7, 0, esc); const holo = new THREE.PointLight(0xffc070, 5, 4); holo.position.set(.6, 1.3, 1.2); N.add(holo); N.position.set(.22, ym + .22, -.2); N.scale.setScalar(.78); scene.add(N);
  const nv = P.neve({ caixa: [8, 2.6, 5] }); nv.position.y = -1.2; scene.add(P.areia({ f: (x, z) => -2.35 + (K.fbm(x * .5, z * .5, 2, 4) - .5) * .35 }), P.pedras(26, [8, 4, -1], () => -2.35, 4), nv);
  // gancho de quatro garras + cabo de aço
  const gar = new THREE.Group(); for (let i = 0; i < 4; i++) { const c = Math.cos(i * 1.5708), s = Math.sin(i * 1.5708); gar.add(mundo.tubo([[0, .25, 0], [.03 * c, -.08, .03 * s], [.14 * c, -.2, .14 * s], [.25 * c, -.1, .25 * s]], .026, am, 30, 10)); } gar.add(mundo.malha(new THREE.CylinderGeometry(.06, .05, .3, 16), am, [0, .2, 0])); const aco = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, 1, 8), mat.metal(0xc7ccd2, .3)); scene.add(gar, aco);
  const mt = P.preto(), gE = new THREE.Group(), gD = new THREE.Group(), fa = sinal.brilho(K.T.cor.sinal, 1.6), no = new THREE.Vector3(); scene.add(gE, gD, fa);
  const ponta = (s, sob, jun) => [[s * 6 + X, -2.2, .2], [s * 2.4 + X, -2.18, .25], [s * 1.0 + X, mix(-2.16, -1.95, sob), .25], [X + s * mix(.42, .01, jun), mix(-2.1, -1.15, sob), .2]];
  return {
    poeira: .5,
    estado(t, _, dur) {
      mar.estado(t + 4); N.position.y = ym + .2 + mar.altura(0, 2, t + 4) * .5; N.rotation.z = .025 * Math.sin(t * 1.5); N.updateMatrixWorld(true);
      const d = ease.entraSai(prog(t, .4, 1.3)), sob = ease.entraSaiSuave(prog(t, 1.75, tC - 1.65)), jun = ease.saiForte(prog(t, tC - .15, .35)), lg = t - tC - .1, yg = mix(mix(.4, -1.95, d), -1.0, sob); gar.position.set(X, yg, .2); gar.rotation.y = t * .6 * (1 - d);
      const tp = N.localToWorld(new THREE.Vector3(-1.82, 1.28, 0)), yb = yg + .3; aco.position.set((tp.x + X) / 2, (tp.y + yb) / 2, .05); aco.scale.y = Math.hypot(tp.x - X, tp.y - yb); aco.rotation.z = Math.atan2(X - tp.x, tp.y - yb);
      for (const [g, s] of [[gE, -1], [gD, 1]]) { P.esvazia(g, mt); const c = ponta(s, sob, jun), f = sinal.fio(c.map(([x, y, z]) => [x, y + .08, z + .03]), { raio: .012, base: .5, seg: 90 }), u = f.userData.u; if (s < 0) u.uPos.value = (t * 1.1) % 1; else { u.uA.value = lg > 0 ? 1 : 0; u.uDe.value = 1 - ease.saiForte(prog(lg, 0, .5)); u.uPos.value = 1 - (t * 1.1) % 1; } g.add(mundo.tubo(c, .075, mt, 70, 14), f); }
      no.set(X, mix(-2.1, -1.15, sob), .35); fa.position.copy(no); fa.userData.u.uA.value = lg > 0 ? .45 + 1.1 * Math.exp(-lg / .2) : .25 * Math.max(0, Math.sin(t * 30)) ** 6;
      cam.aplicar(camera, { alvo: [0, mix(.3, .12, prog(t, 0, dur)), 0], dist: mix(14, 12.1, prog(t, 0, dur)) * mix(1.2, 1, ease.saiForte(prog(t, 0, .6))), az: mix(18, -10, prog(t, 0, dur)), el: 4 });
    },
    hud(g, t) { const a = .45, [v, w] = H.contar(t, a, 0, 200, 1.0); H.contador(g, v, w, 700, 1200, { tam: 200, a: prog(t, a, .1) }); H.texto(g, 'falhas por ano', 700, 1264, { tam: 38, peso: 600, alinha: 'center', a: prog(t, a + .4, .2) }); },
    ponto: () => K.tela(no),
  };
};
