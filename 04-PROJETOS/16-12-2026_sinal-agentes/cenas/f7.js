// FALA 7 · de 2026 (três agentes isolados, uma tarefa cada) a 2027 (equipe ligada por um orquestrador)
import { modulo, aco, bloco, placaMae } from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mundo, sinal, E, H, mix, prog, T } = K, P2 = Math.PI * 2; luz.iluminar(scene, 'estudio', { area: 4, forca: 1.9, sombra: K.qual.sombra });
  const pm = placaMae(K, 1500, 1500, 77); pm.wrapS = pm.wrapT = THREE.MirroredRepeatWrapping; pm.repeat.set(3, 3); pm.offset.set(-1, -1);
  scene.add(mundo.malha(new THREE.PlaneGeometry(33, 33), new THREE.MeshStandardMaterial({ map: pm, color: 0x565656, roughness: .65, metalness: .2, envMapIntensity: .12 }), [0, 0, 0], [-P2 / 4, 0, 0]));
  const V = (x, z) => new THREE.Vector3(x, 0, z), nomes = ['ATENDE', 'VENDE', 'COBRA', 'ESTOQUE', 'ENTREGA'], de = [V(-1.22, .15), V(0, .15), V(1.22, .15)], ate = [V(-1.18, -1.02), V(1.18, -1.02), V(1.28, .72), V(0, 1.42), V(-1.28, .72)];
  const aneis = (n, px, halo) => Array.from({ length: n }, () => { const r = sinal.anel(T.cor.sinal, { px, halo }); r.rotation.x = -P2 / 4; scene.add(r); return r; });
  const mods = nomes.map((n, i) => { const o = modulo(K, { nome: n, simples: true }); o.add(bloco(K, 1.14, .06, .9, .028, aco(K, 0x23272c, .5), [0, -.07, 0])); o.scale.setScalar(.78); scene.add(o); return { o, a: aneis(2, 1.6, 5), de: de[i] || ate[i].clone().multiplyScalar(1.8), ate: ate[i], novo: i > 2 }; });
  const cen = modulo(K, { nome: 'ORQUESTRA' }); cen.scale.setScalar(1.12); cen.add(bloco(K, 1.2, .1, .94, .04, aco(K, 0x8d949e, .3), [0, -.09, 0])); scene.add(cen); const ac = aneis(3, 2, 7);
  // trilhos do centro a cada módulo: calha de aço + fio de sinal
  const lig = ate.map((p, i) => { const m = [p.z * .1, p.z * .1, p.z * .2 + .1, p.z * .5 + .1, p.z * .2 + .1][i], P = [[0, .05, .1], [p.x * .45, .05, m], [p.x * .72, .05, p.z * .62], [p.x * .92, .05, p.z * .86]], c = mundo.tubo(P, .032, aco(K, 0x3d434a, .4), 80, 8), f = sinal.fio(P.map(([x, y, z]) => [x, y + .035, z]), { raio: .012, base: .55 }); f.userData.u.uRep.value = 2; f.userData.u.uLarg.value = .07; scene.add(c, f); return { c, f }; });
  const t7 = K.t('2027') - .12, tU = K.t('terço') - .12, tQ = K.t('equipe') - .15;
  return {
    poeira: .5, bloom: .35,
    estado(t, p) {
      const s = E(t, t7, .85, 'entraSai'), pu = Math.exp(-((t * 2.667) % 1) * 3);
      mods.forEach((m, i) => { const k = m.novo ? E(t, t7 + .35 + (i - 3) * .12, .6) : s; m.o.position.lerpVectors(m.de, m.ate, k); m.o.position.y = .09 + Math.sin(k * Math.PI) * .12; m.o.visible = !m.novo || k > .01; m.o.rotation.y = mix(0, [.3, -.3, -.22, 0, .22][i], k); m.o.userData.sinal((.35 + .9 * pu) * (m.novo ? k : 1));
        m.a.forEach((r, j) => { const f = (t * .9 + j * .5 + i * .31) % 1; r.position.set(m.o.position.x, .02, m.o.position.z); r.userData.u.uR.value = .42 + f * .22; r.userData.u.uA.value = (1 - f) * .7 * (1 - s) * (m.novo ? 0 : 1); }); });
      const c = E(t, t7 + .5, .6); cen.position.set(0, mix(-.75, .14, c), .05); cen.visible = c > 0; cen.userData.sinal(.5 + 1.1 * pu); ac.forEach((r, j) => { const f = (t * .8 + j / 3) % 1; r.position.set(0, .025, .05); r.userData.u.uR.value = .6 + f * 1.5; r.userData.u.uA.value = (1 - f) * .75 * prog(t, t7 + 1, .3); });
      lig.forEach(({ c, f }, i) => { const k = E(t, t7 + .95 + i * .08, .4), u = f.userData.u; c.visible = k > 0; u.uAte.value = k; u.uPos.value = (t * 1.3 + i * .2) % 1; u.uA.value = .8 + .6 * prog(t, tQ, .2); });
      cam.aplicar(camera, { alvo: [0, mix(.55, .74, s), mix(.1, .05, s)], dist: mix(12.4, 13.5, s) * mix(1.02, .98, p), az: mix(-7, 7, p), el: mix(30, 46, s) });
    },
    hud(g, t) {
      const s = E(t, t7, .45, 'entraSai'), tam = 190, y = 706; g.save(); g.globalAlpha *= prog(t, .05, .12); g.font = `700 ${tam}px Inter`; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 18; const D = g.measureText('0').width, W2 = g.measureText('202').width, x = 540 - (W2 + D) / 2; g.fillText('202', x, y); g.beginPath(); g.rect(x + W2 - 4, y - tam * .86, D + 12, tam * 1.04); g.clip(); if (s > .02 && s < .98) g.filter = 'blur(5px)'; g.fillText('6', x + W2, y - s * tam * 1.05); g.fillText('7', x + W2, y - s * tam * 1.05 + tam * 1.05); g.restore();
      H.rotulo(g, '1 AGENTE, 1 TAREFA', K.tela(mods[1].o.position.clone().add(new THREE.Vector3(0, 0, .4))), 540, 1270, t, K.t('agente') - .1, t7 - .15, { alinha: 'center' });
      const u = prog(t, tU, .12); if (u > 0) { H.texto(g, '1 em cada 3', 66, 1496, { tam: 84, a: u }); H.texto(g, 'projetos com agentes em equipe', 70, 1538, { tam: 29, peso: 400, cor: '#cfcfcf', a: u }); }
    },
    ponto: () => K.tela([0, .4, 0]),
  };
};
