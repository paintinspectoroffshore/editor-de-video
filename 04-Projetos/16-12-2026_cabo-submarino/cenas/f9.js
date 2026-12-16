// FALA 9: a nuvem está na coleira. O cabo puxa, ela afunda, a mensagem chega
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix, T } = K, P = pecas(K), tN = K.t('nunca'), tM = K.t('manda'), fy = -7.4; luz.iluminar(scene, 'frio', { area: 6, forca: 1.6, sombra: K.qual.sombra }); const mar = P.mar(26, 12, 100, -.9); scene.add(mar);
  // nuvem: casca da união de bolhas
  const bl = [[0, 0, 0, .72], [-.72, -.12, .05, .5], [.74, -.1, 0, .52], [-.32, .42, -.05, .5], [.36, .4, .05, .46], [-1.12, -.26, 0, .3], [1.14, -.24, 0, .3]], r = K.acaso(12), p = [];
  while (p.length < 45000) { const b = bl[Math.floor(r() * 7)], a = r() * 6.283, u = r() * 2 - 1, s = Math.sqrt(1 - u * u), v = [b[0] + b[3] * s * Math.cos(a), b[1] + b[3] * u, b[2] + b[3] * s * Math.sin(a)]; if (v[1] < -.46) v[1] = -.46 + (v[1] + .46) * .08; if (bl.some(c => c !== b && (v[0] - c[0]) ** 2 + (v[1] - c[1]) ** 2 + (v[2] - c[2]) ** 2 < (c[3] * .97) ** 2)) continue; p.push(...v); }
  const G = new THREE.Group(), nu = sinal.nuvem(new Float32Array(p), { tam: 2.4 }), U = nu.userData.u, pl = new THREE.Group(), ad = (g, m, q) => pl.add(mundo.malha(g, m, q)); U.uEspalha.value = 1.6;
  ad(new THREE.CylinderGeometry(.16, .12, .3, 28), mat.metal(0x9aa4ad, .32), [0, -.72, 0]); ad(new THREE.CylinderGeometry(.18, .18, .07, 28), mat.metal(0x5c656e, .4), [0, -.56, 0]); for (const s of [-1, 1]) ad(new THREE.BoxGeometry(.05, .16, .02), mat.metal(0xc9cfd6, .25), [s * .07, -.47, 0]); G.add(nu, pl); scene.add(G);
  // fundo com servidores
  const fundo = P.areia({ altura: .3 }); fundo.position.y = fy; const nv = P.neve({ n: 700, caixa: [8, 8, 7] }); nv.position.y = -5; scene.add(fundo, nv); const rk = new THREE.Group(), leds = [], cx = mat.metal(0x2c3239, .5), gv = mat.metal(0x4b545e, .4);
  for (let i = 0; i < 5; i++) { const x = (i - 2) * .62; rk.add(mundo.malha(new THREE.BoxGeometry(.54, 1.5, .6), cx, [x, .75, 0])); for (let k = 0; k < 9; k++) { rk.add(mundo.malha(new THREE.BoxGeometry(.46, .11, .02), gv, [x, .18 + k * .15, .31])); const l = new THREE.Mesh(new THREE.BoxGeometry(.05, .025, .01), mat.neon(T.cor.sinal, 1.2)); l.position.set(x + .15, .18 + k * .15, .325); rk.add(l); leds.push([l, i * 3.1 + k * 1.7]); } } rk.position.set(0, fy + .05, -1.3); scene.add(rk);
  const fc = new THREE.SpotLight(0x8fb8d8, 120, 14, .4, .9, 1.4); fc.position.set(.5, -1.1, 2); fc.target.position.set(0, fy, -.6); scene.add(fc, fc.target);
  const cel = P.celular(['Cheguei em casa'], { recebido: true }), trem = sinal.pulsos({ n: 4, periodo: .375, vida: 1.0, r0: .1, r1: 1.9 }), cabo = new THREE.Group(), mt = P.preto(), pt = P.ponto(.8); scene.add(cel, trem, cabo, pt);
  return {
    poeira: .5,
    estado(t, _, dur) {
      mar.estado(t + 9); const pu = ease.entra(prog(t, tN + .05, .85)), tr = t < tN ? 0 : .07 * Math.sin(t * 40) * Math.exp(-(t - tN) / .25), cd = ease.entraSai(prog(t, tN + .25, 1.1)), yN = mix(.36 + .05 * Math.sin(t * 2), -5.9, pu), ds = prog(t, tM - .45, .5);
      G.position.set(tr, yN, 0); G.scale.setScalar(mix(1, .92, pu)); G.rotation.y = .12 * Math.sin(t); U.uT.value = t; U.uMonta.value = ease.sai(prog(t, -.1, .55)) * (1 - ease.entra(ds)); U.uQueda.value.set(0, -.6, -1.2 * ds); U.uA.value = 1 - prog(ds, .5, .5); U.uBranco.value = .8 * Math.exp(-Math.abs(t - tN) / .1); pl.visible = ds < .6;
      P.esvazia(cabo, mt); if (ds < .6) { const c = [[tr, yN - .85, 0], [.12 * (1 - pu), mix(yN, fy, .45), 0], [.25 * (1 - pu), fy + .5, -.2], [0, fy + .12, -.9]], f = sinal.fio(c.map(([x, y, z]) => [x + .02, y, z + .055]), { raio: .012, base: .6 }); f.userData.u.uPos.value = (t * 1.6) % 1; f.userData.u.uLarg.value = .04; cabo.add(mundo.tubo(c, .05, mt, 80, 12), f); }
      for (const [l, s] of leds) l.material.color.set(T.cor.sinal).multiplyScalar(Math.sin(t * 9 + s) > -.2 ? 1.3 : .15); fc.intensity = 120 * prog(t, tN + .3, .6);
      const e = ease.sai(prog(t, tM - .15, .85)), yc = fy + 1.75, tc = t - tM - .45, ch = prog(t, tM + .45, .1); cel.visible = t > tM - .12; cel.position.set(0, mix(yc - 3.4, yc, e), 1.5); cel.rotation.set(-.05, mix(.9, -.2, e) + .12 * Math.sin((t - tM) * 1.1), .03); trem.position.set(0, yc + .3, 1.32); trem.estado(tc, ch); cel.userData.tela.material.color.setScalar(.85 + .5 * Math.exp(-Math.max(0, tc) / .2) * ch);
      const q = ease.entraSai(prog(t, tM, .5)); pt.position.set(0, mix(fy + .6, yc + .3, q), mix(-.6, 1.65, q)); pt.userData.u.uA.value = prog(t, tM - .1, .1) * (1 - prog(t, tM + .48, .15));
      cam.aplicar(camera, { alvo: [0, mix(.1, fy + 1.55, cd), 0], dist: mix(12.8, 10.3, prog(t, 0, dur)), az: mix(15, -11, prog(t, 0, dur)), el: mix(1, 7, cd) });
    },
    ponto: () => [540, 800], subquadros: t => t > tN + .2 && t < tN + 1.3 ? 6 : 1,
  };
};
