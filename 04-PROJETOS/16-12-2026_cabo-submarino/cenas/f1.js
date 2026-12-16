// FALA 1: o satélite desaba, a mensagem mergulha
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix } = K, P = pecas(K), tS = K.t('satélite'), tD = K.t('desce');
  luz.iluminar(scene, 'frio', { area: 5, forca: 1.15, sombra: K.qual.sombra }); const mar = P.mar(26, 18, 110, -2.05); scene.add(mar);
  const cel = P.celular(['Cheguei em casa']); cel.position.set(-.5, -1.05, .6); cel.rotation.set(-.12, .34, .06); cel.scale.setScalar(.92); scene.add(cel);
  // satélite só para virar pontos
  const sat = new THREE.Group(), m = mat.fosco(), M = (g, p, r) => sat.add(mundo.malha(g, m, p, r));
  M(new THREE.BoxGeometry(.5, .62, .5), [0, 0, 0]); for (const s of [-1, 1]) { M(new THREE.BoxGeometry(1.05, .5, .02, 6, 3, 1), [s * .86, 0, 0]); for (let i = 0; i < 6; i++) M(new THREE.BoxGeometry(.012, .5, .03), [s * (.34 + i * .208), 0, 0]); for (const y of [-.12, .12]) M(new THREE.BoxGeometry(1.05, .012, .03), [s * .86, y, 0]); }
  M(new THREE.SphereGeometry(.3, 24, 10, 0, 6.3, 0, 1.1), [0, -.62, .1], [.25, 0, 0]); M(new THREE.CylinderGeometry(.015, .015, .3, 8), [0, -.42, .05]);
  sat.rotation.set(.35, -.45, .3); sat.position.set(.32, .62, -.4); sat.scale.setScalar(.84);
  const nv = sinal.nuvem(sinal.amostrar(sat, 15000, { arestasPct: .62 }), { tam: 2.5 }), U = nv.userData.u; scene.add(nv); U.uEspalha.value = 1.2; U.uQueda.value.set(.15, -3.6, .6);
  const emis = new THREE.Vector3(-.42, .06, .72), trem = sinal.pulsos({ n: 4, periodo: .375, vida: 1.1, r0: .08, r1: 1.9 }); trem.position.copy(emis); trem.rotation.x = -.9; scene.add(trem); U.uOrigem.value.copy(emis);
  const c = mundo.curva([emis.toArray(), [.35, -.1, .9], [.55, -1.1, .9], [.4, -2.1, .7], [.15, -4.2, .5], [0, -6.6, .4], [0, -7.95, .3]]), rastro = sinal.fio(c, { raio: .011, base: .5 }), pt = P.ponto(.8); scene.add(rastro, pt);
  const fundo = P.areia({ altura: .35 }); fundo.position.y = -8.5; const pd = P.pedras(26, [8, 6, -1], (x, z) => fundo.altura(x, z)); pd.position.y = -8.5; const nv2 = P.neve({ n: 700, caixa: [8, 8, 7] }); nv2.position.y = -6.4; scene.add(fundo, pd, nv2, mundo.tubo([[-5, -8.35, -.9], [-2, -8.2, -.1], [0, -8.12, .3], [2.2, -8.2, .1], [5, -8.4, -1.2]], .14, P.preto(), 160, 24)); const ch = sinal.fio([[-5, -8.2, -.85], [-2, -8.05, -.04], [0, -7.97, .36], [2.2, -8.05, .16], [5, -8.25, -1.15]], { raio: .012, base: .7 }); scene.add(ch);
  const facho = new THREE.SpotLight(0x7fb2d6, 130, 14, .34, .9, 1.4); facho.position.set(.6, -1.6, 1); facho.target.position.set(0, -8.6, .2); scene.add(facho, facho.target);
  const ondaI = sinal.pulsos({ n: 3, periodo: .3, vida: .9, r0: .05, r1: 1.7 }); ondaI.rotation.x = -Math.PI / 2; ondaI.position.set(.4, -2.0, .75); scene.add(ondaI);
  const tAgua = tD + .28, pos = emis.clone();
  return {
    poeira: .5,
    estado(t) {
      const d = ease.entraSai(prog(t, tD - .02, 1.15)), q = prog(t, tS + .12, 1.0); mar.estado(t);
      U.uT.value = t; U.uMonta.value = 1 - ease.entra(q); U.uA.value = 1 - prog(t, tS + .75, .4); U.uBranco.value = .9 * Math.exp(-Math.abs(t - tS - .1) / .12); U.uFrente.value = (t + .55) * 5;
      trem.estado(t + .6, 1 - prog(t, tS, .25)); const s = ease.entraSai(prog(t, tD - .25, 1.5)); c.getPointAt(s, pos); pt.position.copy(pos); pt.userData.u.uA.value = .75 + .35 * Math.sin(t * 17) ** 2; rastro.userData.u.uAte.value = s; rastro.userData.u.uDe.value = Math.max(0, s - .38);
      ondaI.estado(t - tAgua, t > tAgua ? 1 - prog(t, tAgua + .5, .4) : 0); const cg = ease.sai(prog(t, tD + 1.12, .5)); ch.userData.u.uA.value = cg > 0 ? 1 : 0; ch.userData.u.uDe.value = .5 - .5 * cg; ch.userData.u.uAte.value = .5 + .5 * cg; facho.intensity = 130 * prog(t, tD, .8);
      cam.aplicar(camera, { alvo: [0, mix(-.28, -7.5, d), 0], dist: mix(12, 9.4, d) * mix(1.06, .95, prog(t, 0, 2.2)), az: mix(-15, 12, prog(t, 0, 3.5)), el: mix(3, 13, d) });
    },
    ponto: () => K.tela(pos), subquadros: t => t > tD && t < tD + 1.1 ? 6 : 1,
  };
};
