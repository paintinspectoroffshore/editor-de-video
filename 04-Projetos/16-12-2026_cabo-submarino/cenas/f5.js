// FALA 5: dentro da fibra, a frase vira bits
export default async K => {
  const { THREE, scene, camera, mat, sinal, mundo, prog, H, T } = K, R = 1.15, L = 46, tL = K.t('luz'), tP = K.t('piscando'), dobra = z => new THREE.Vector3(.5 * Math.sin(z * .09), .35 * Math.sin(z * .07 + 1), -z);
  const cur = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => dobra(i / 39 * L))); scene.add(new THREE.Mesh(new THREE.TubeGeometry(cur, 260, R, 48), mat.raiox('#4a5a50', .22, { pot: .9, fundo: -.28 })), new THREE.Mesh(new THREE.TubeGeometry(cur, 260, R * 1.22, 48), mat.raiox('#3c4a50', .1, { pot: 1.8, fundo: 0 })));
  const an = []; for (let i = 0; i < 24; i++) { const z = 2 + i * 1.85, a = sinal.anel('#8FB52E', { px: 1, halo: 5 }); a.position.copy(dobra(z)); a.lookAt(dobra(z + .5)); a.userData.u.uR.value = R; scene.add(a); an.push([a, z]); }
  // raio ricocheteando na parede
  const z0 = []; for (let i = 0; i < 34; i++) { const g = i * 3.38 + .9; z0.push(dobra(i * 1.4).add(new THREE.Vector3(R * .97 * Math.cos(g), R * .97 * Math.sin(g), 0))); }
  const cam3 = new THREE.CurvePath(); for (let i = 1; i < z0.length; i++) cam3.add(new THREE.LineCurve3(z0[i - 1], z0[i])); cam3.isCurve = true;
  const raio = sinal.fio(cam3, { raio: .016, base: .32, seg: 900 }), U = raio.userData.u; U.uLarg.value = .16; U.uGanho.value = 3.2; U.uRep.value = 9; U.uPerto.value = 4; scene.add(raio);
  const bat = z0.slice(1, 28).map(p => { const b = sinal.brilho(T.cor.sinal, .8); b.position.copy(p); scene.add(b); return b; });
  const po = mundo.particulas({ n: 500, caixa: [2, 2, 40], cor: 0x9fc25a, tam: 2.4, deriva: [0, 0, 5], a: .5 }); po.position.z = -20; scene.add(po);
  const S = 'Cheguei em casa', r = K.acaso(8), bits = Array.from({ length: 96 }, () => r() > .5 ? 1 : 0);
  return {
    poeira: .3, bloom: 1.15,
    estado(t) {
      const z = t * 2.1 + .4; camera.position.copy(dobra(z)).add(new THREE.Vector3(.12 * Math.sin(t), .12, 0)); camera.up.set(Math.sin(t * .12), Math.cos(t * .12), 0); camera.lookAt(dobra(z + 5)); camera.fov = 58; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
      const on = prog(t, tL - .1, .25); U.uPos.value = (t * 2.2) % 1; U.uA.value = .25 + .75 * on * (t > tP ? .55 + .45 * Math.sign(Math.sin(t * 46)) : 1); bat.forEach((b, i) => { b.userData.u.uA.value = on * Math.max(0, Math.sin(t * 13 - i * 1.3)) ** 4 * .8; });
      po.userData.u.uT.value = t; an.forEach(([a, q]) => { a.userData.u.uA.value = .16 + .5 * Math.exp(-(((q - z - 3 - ((t * 14) % 22)) / 1.4) ** 2)); });
    },
    hud(g, t) {
      const y = 1400, n = S.length, W = 54, x0 = 540 - n * W / 2 + W / 2; g.save(); g.fillStyle = 'rgba(0,0,0,.5)'; g.filter = 'blur(24px)'; g.fillRect(60, 1325, 960, 190); g.restore();
      for (let i = 0; i < n; i++) {
        const e = prog(t, tL - .1 + i * .035, .22), x = x0 + i * W; if (e < 1) H.texto(g, S[i], x, y - e * 30, { tam: 62, peso: 600, alinha: 'center', a: prog(t, .1 + i * .02, .1) * (1 - e) });
        if (e > 0) for (let k = 0; k < 2; k++) { const b = bits[(i * 2 + k + Math.floor(t * 14)) % 96]; H.texto(g, String(b), x, y + k * 56, { tam: 44, peso: 700, alinha: 'center', cor: b ? T.cor.sinal : '#5d6b3a', a: e, sombra: false }); }
      }
    },
  };
};
