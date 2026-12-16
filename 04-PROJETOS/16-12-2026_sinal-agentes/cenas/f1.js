// FALAS 1 e 2 · loja fechada: a mensagem chega, o anel revela a loja e monta o atendente. params.fim: fala 10, a loja trabalhando
import { bancada, celular, modulo, loja, atendente } from './pecas.js';
export default async (K, { fim = false } = {}) => {
  const { THREE, T, scene, camera, sinal, mundo, mat, luz, cam, H, E, mix, lim, prog, acaso } = K, Y = -.42, V = (x, y, z) => new THREE.Vector3(x, y, z), P2 = Math.PI * 2;
  luz.iluminar(scene, 'estudio', { area: 4, forca: 1.25, sombra: K.qual.sombra }); bancada(K, Y);
  const cel = celular(K, { fim }); cel.scale.setScalar(.86); cel.position.set(-.98, Y + .64, .72); cel.rotation.set(-.1, .5, 0); scene.add(cel);
  const md = modulo(K, { nome: 'AGENTE' }); md.scale.setScalar(.74); md.position.set(.52, Y + .03, .95); md.rotation.y = -.42; scene.add(md); md.updateMatrixWorld(true);
  const em = md.localToWorld(md.userData.olho.clone()), cabo = [[-.8, Y + .03, .62], [-.5, Y + .02, 1.05], [-.2, Y + .02, 1.25], [.05, Y + .02, .95], [.2, Y + .1, .8]]; scene.add(mundo.tubo(cabo, .017, mat.borracha(0x2a2d31), 90, 10)); const cs = sinal.fio(cabo.map(([a, b, c]) => [a, b + .02, c]), { raio: .006, base: .12 }); scene.add(cs);
  const tl = new THREE.PointLight(0xdfe8f2, .9, 2.6, 1.6); tl.position.set(-.62, Y + .7, 1.35); scene.add(tl); const aura = sinal.brilho(T.cor.sinal, 1.5); aura.position.copy(em); scene.add(aura); const lz = sinal.brilho && luz.luzSinal(T.cor.sinal, .5, 3); lz.position.copy(em).add(V(-.1, .1, .4)); scene.add(lz);
  // anéis: feixe de 4 traços por pulso, nascem no visor e abrem para dentro da loja
  const aneis = Array.from({ length: 4 }, () => [[1, 2.2, .62], [.972, 1.5, .42], [.94, .7, .2], [1.025, .7, .16]].map(([k, px, a]) => { const o = sinal.anel(T.cor.sinal, { px, halo: 5 }); o.userData.k = k; o.userData.a = a; scene.add(o); return o; }));
  const chao = Array.from({ length: 2 }, () => { const o = sinal.anel(T.cor.sinal, { px: .9, halo: 3 }); o.rotation.x = -P2 / 4; o.position.set(em.x, Y + .01, em.z); scene.add(o); return o; });
  const L = loja(K, Y), sala = sinal.nuvem(L.pts, { tam: 1.9, cor: '#9CC836' }), placa = sinal.nuvem(L.placa, { tam: 1.7, cor: '#CFF06A' }); sala.userData.u.uTremor.value = placa.userData.u.uTremor.value = .001; placa.position.set(1.28, 2.18, -1.4); placa.rotation.z = -.06; scene.add(sala, placa);
  // atendentes
  const gente = (fim ? [[.02, 1.13, -1.5, 1.22, .0, 8], [-1.28, 1.2, -2.1, .98, -.5, 21], [1.3, 1.16, -2.1, .98, .55, 33]] : [[.12, 1.22, -.9, 1.62, -.22, 8]]).map(([x, y, z, s, v, sem]) => { const o = sinal.nuvem(atendente(K, fim ? 9000 : 26000, { vira: v, sem }), { tam: fim ? 1.75 : 1.85, cor: '#BDEB3E' }), u = o.userData.u; o.position.set(x, y, z); o.scale.setScalar(s); u.uTremor.value = .0012; u.uEspalha.value = .9; u.uCauda.value = .12; scene.add(o); return o; });
  const tA = fim ? .12 : K.t('agente') - .12, per = 1.1, r = acaso(5), tW = fim ? -1 : K.t('chama') - .05;
  const varas = Array.from({ length: 60 }, () => { const g = fim ? gente[Math.floor(r() * 3)].position : gente[0].position; return { a: [g.x + (r() - .5) * .8, g.y + (r() - .4) * .8, g.z + .3], b: [em.x + (r() - .5) * .3, em.y + (r() - .5) * .16, em.z], f: r(), v: .6 + r() * .5, L: .1 + r() * .16 }; });
  return {
    poeira: 1, bloom: .3,
    estado(t, p) {
      const s = fim ? E(t, K.t('só') - .25, .9, 'entraSai') : E(t, tA - .3, .8, 'entraSai');
      fim ? cam.aplicar(camera, { alvo: [mix(0, -.12, s), mix(1.28, .98, s), mix(0, .3, s)], dist: mix(12.5, 9.6, s) * mix(1, .985, p), az: mix(-2, 10, s) + t * .6, el: mix(7, 4, s) }) : cam.aplicar(camera, { alvo: [mix(0, .05, s), mix(1.28, 1.24, s), 0], dist: mix(12.6, 11.9, s) * mix(1, .985, p), az: mix(-2.6, 2.6, p), el: 7 });
      for (const [i, gr] of aneis.entries()) { const k = Math.floor((t + 1.0) / per) - i, f = ((t + 1.0) - k * per) / 2.6; for (const o of gr) { o.visible = f >= 0 && f < 1; if (!o.visible) continue; const R = (.12 + f * 3.5) * o.userData.k; o.position.set(em.x - f * .55, em.y + f * 3.1 * (1 + (o.userData.k - 1) * 1.5), em.z - f * .9); o.rotation.set(0, -.1, 0); o.userData.u.uR.value = R; o.userData.u.uA.value = o.userData.a * (1 - f) ** .85 * lim(f * 12) * mix(1, .55, s); } }
      const f = (t + 1.0) % per, ac = Math.exp(-f / .16); md.userData.sinal(.55 + ac * 1.2); aura.userData.u.uA.value = .05 + ac * .55; lz.intensity = .08 + ac * .6; cs.userData.u.uPos.value = (t * 1.1) % 1; cs.userData.u.uA.value = t > tW ? 1 : .15;
      chao.forEach((o, i) => { const q = (f / per + i * .5) % 1; o.userData.u.uR.value = .42 + q * 1.1; o.userData.u.uA.value = (1 - q) * .15; });
      const un = sala.userData.u, up = placa.userData.u; un.uT.value = up.uT.value = t; un.uA.value = (fim ? 1.75 : mix(1.9, 1.0, s)) * (.8 + .35 * Math.exp(-f / .3)); up.uA.value = fim ? 1.3 : mix(1.6, .12, s);
      gente.forEach((o, i) => { const u = o.userData.u, q = t - tA - i * .14; u.uT.value = t; u.uMonta.value = lim(q / .8); u.uFrente.value = q < 0 ? -1 : 1e3; u.uBranco.value = q > 0 ? .7 * Math.exp(-Math.max(0, q - .3) / .22) : 0; o.rotation.y = Math.sin(t * .9 + i * 2) * .05; if (fim) o.position.y += 0; });
      tl.intensity = .5 + (fim ? .5 : .9 * prog(t, tW, .15));
    },
    palco(g, t) { // a tarefa volta do atendente para o módulo: varetas com cabeça branca
      const a = E(t, tA + .45, .3) * (fim ? .8 : .95); if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (const v of varas) { const q = ((t - tA) * v.v + v.f) % 1, P = u => K.tela([mix(v.a[0], v.b[0], u), mix(v.a[1], v.b[1], u), mix(v.a[2], v.b[2], u)]), A = P(Math.max(0, q - v.L)), B = P(q), o = a * Math.sin(q * Math.PI) ** .6; g.globalAlpha = o * .8; g.strokeStyle = '#D6F58A'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); g.globalAlpha = o; g.fillStyle = '#fff'; g.beginPath(); g.arc(B[0], B[1], 3.3, 0, 7); g.fill(); } g.restore();
    },
    hud(g, t) {
      if (fim) return; const q = 1 - prog(t, tA - .35, .2); if (q > 0) H.texto(g, '03:00', 78, 742, { tam: 150, a: q * prog(t, -.1, .12), sombra: true });
      H.rotulo(g, 'CLIENTE', K.tela(cel.localToWorld(V(0, .62, .04))), 92, 985, t, K.t('cliente') - .1, 1e3, { tam: 35 }); H.rotulo(g, 'AGENTE DE IA', K.tela([.36, 2.36, -.85]), 655, 655, t, tA + .1, 1e3, { tam: 35 });
    },
    ponto: () => K.tela(em),
  };
};
