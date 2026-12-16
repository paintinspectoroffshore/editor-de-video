// TEMPLATE varredura: um emissor manda pulsos e o mundo invisível aparece em pontos quando a onda encosta.
// params: { objeto: 'obj.js' (projeto; default(K) -> Object3D já posicionado), sala: 'sala.js', pontos, rotulo, rotuloPos:[x,y], alvo:[x,y,z],
//           emissor:[x,y,z], monta: s, camera:{...}, extras: 'extras.js' (default(K, api) -> {estado, hud}) }
export default async function (K, p) {
  const { THREE, T, scene, camera, sinal, mundo, mat, luz, cam, H, E, lim } = K, cor = T.cor.sinal, em = new THREE.Vector3(...(p.emissor || [.95, .62, 1.2]));
  luz.iluminar(scene, 'estudio', { area: 5, forca: p.luz ?? .8, sombra: K.qual.sombra });
  const chao = mundo.piso({ tam: 14, cor: 0x3a3630, passo: .55, rough: .95 }); chao.scale.y = .36; chao.position.set(0, 0, 0); scene.add(chao);
  // emissor: refletor pequeno com disco que acende a cada pulso
  const E0 = new THREE.Group(); E0.position.copy(em); E0.rotation.set(-.35, -.5, 0);
  E0.add(mundo.malha(new THREE.CylinderGeometry(.21, .1, .34, 40, 1, true), mat.metal(0x5d6258, .35, { side: 2 }), [0, 0, -.14], [Math.PI / 2, 0, 0]), mundo.malha(new THREE.TorusGeometry(.21, .025, 12, 48), mat.metal(0x8b8f84, .3), [0, 0, .03]));
  const disco = new THREE.Mesh(new THREE.CircleGeometry(.14, 40), mat.neon('#E9F2D8', 1)); disco.position.z = .035; E0.add(disco); scene.add(E0);
  scene.add(mundo.malha(new THREE.BoxGeometry(.2, em.y * .55, .16), mat.fosco(0x191b1c), [em.x - .05, em.y * .28, em.z - .12]));
  const aura = sinal.brilho(cor, 1.7); aura.position.copy(em).add(new THREE.Vector3(0, .02, .06)); scene.add(aura);
  const trem = sinal.pulsos({ n: 4, periodo: K.AN.pulso.periodo * 1.7, vida: 1.5, r0: .14, r1: 4.2, px: 2.3 }); trem.position.copy(em); trem.rotation.copy(E0.rotation); trem.rotation.x = -.06; scene.add(trem);
  const carrega = async f => (await import('/projeto/' + f)).default(K);
  const nuv = []; // sala (fundo, fraca) e alvo (herói)
  if (p.sala) { const s = await carrega(p.sala); const n = sinal.nuvem(sinal.amostrar(s, p.pontosSala || 9000, { arestasPct: .88 }), { tam: 2.1, cor: T.cor.sinalFrio, quadrado: true }); scene.add(n); nuv.push([n, 'sala']); }
  if (p.objeto) { const o = await carrega(p.objeto); const n = sinal.nuvem(o.isBufferAttribute ? o.array : o instanceof Float32Array ? o : sinal.amostrar(o, p.pontos || 16000, { arestasPct: p.arestas ?? .3 }), { tam: 2.3 }); n.userData.u.uEspalha.value = 1.4; scene.add(n); nuv.push([n, 'alvo']); }
  for (const [n] of nuv) n.userData.u.uOrigem.value.copy(em);
  const ex = p.extras ? await (await import('/projeto/' + p.extras)).default(K, { em, trem }) : null;
  const base = { alvo: [0, 1.55, 0], dist: 12.4, az: 0, el: 5, fov: 32, ...(p.camera || {}) }, t0 = p.monta ?? .3, per = K.AN.pulso.periodo * 1.7;
  return {
    poeira: .8,
    estado(t, _, dur) {
      cam.aplicar(camera, cam.comPreset(K.CAM, base, [[0, dur + .5, 'deriva']], t)); trem.estado(t + .9);
      const f = (t + .9) % per, ac = Math.exp(-f / K.AN.pulso.brilhoEmissor); disco.material.color.set('#E9F2D8').multiplyScalar(.5 + ac * 1.6); aura.userData.u.uA.value = .04 + ac * .7;
      for (const [n, q] of nuv) { const u = n.userData.u; u.uT.value = t; if (q === 'alvo') { u.uFrente.value = t < t0 ? -1 : (t - t0) * 9; u.uMonta.value = lim((t - t0) / K.AN.nuvem.monta); u.uBranco.value = .75 * Math.exp(-f / .16) * (t > t0 ? 1 : 0); } else { u.uFrente.value = 1e3; u.uA.value = .5 + .35 * Math.exp(-f / .25); } }
      ex?.estado?.(t);
    },
    hud(g, t) { if (p.rotulo) H.rotulo(g, p.rotulo, K.tela(p.alvo || [-.3, 2.2, 0]), ...(p.rotuloPos || [162, 655]), t, t0 + .35); ex?.hud?.(g, t); },
    ponto: () => K.tela(em),
  };
}
