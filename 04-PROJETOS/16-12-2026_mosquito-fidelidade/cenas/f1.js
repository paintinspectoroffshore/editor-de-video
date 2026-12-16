// REF 0,9 s e 3,4 s · sonar + drone no quarto de pontos; no "animal mais mortal" os ecos viram um tubarão.
// params.fim: mesma cena no desfecho, com a mariposa no lugar do tubarão
import { placa3d, emissor, droneArame, quarto } from './pecas.js';
export default async (K, { fim = false } = {}) => {
  const { THREE, T, scene, camera, sinal, mundo, mat, luz, cam, H, E, mix, lim, prog, acaso } = K, Y = -.42, V = (x, y, z) => new THREE.Vector3(x, y, z);
  luz.iluminar(scene, 'estudio', { area: 4, forca: 1.15, sombra: K.qual.sombra });
  // bancada escura com quadriculado e quina iluminada
  const mesa = mundo.piso({ tam: 12, cor: 0x0a0a09, passo: .42, rough: .9 }); mesa.scale.y = .27; mesa.position.set(0, Y, .48); mesa.traverse(o => { if (o.isMesh) { o.receiveShadow = true; o.material.envMapIntensity = .12; o.material.color?.multiplyScalar(.45); } }); scene.add(mesa);
  scene.add(mundo.malha(new THREE.BoxGeometry(12, .012, .012), new THREE.MeshBasicMaterial({ color: 0x5d5c55 }), [0, Y, 2.1]));
  scene.add(mundo.malha(new THREE.BoxGeometry(12, .014, .01), new THREE.MeshBasicMaterial({ color: 0x2a2a27 }), [0, Y, -1.1]));
  { const p = []; for (let i = 0; i <= 10; i++) { const z = -1.1 + 3.2 * i / 10; p.push(new THREE.Vector3(-5, Y + .004, z), new THREE.Vector3(5, Y + .004, z)); } for (let i = -11; i <= 11; i++) p.push(new THREE.Vector3(i * .42, Y + .004, -1.1), new THREE.Vector3(i * .42, Y + .004, 2.1)); scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p), new THREE.LineBasicMaterial({ color: 0x262622 }))); }
  const pl = placa3d(K, 1.44); pl.position.set(-.95, Y + .45, .62); pl.rotation.set(-.04, .56, .05); scene.add(pl);
  for (const q of [-.42, .46]) scene.add(mundo.malha(new THREE.BoxGeometry(.16, .16, .26), mat.fosco(0x0a0c0e), [-1.04 + q * .85, Y + .08, .40 - q * .53], [0, .56, 0]));
  const em = V(.33, Y + .40, 1.15), E0 = emissor(K, .172); E0.position.copy(em); E0.rotation.set(-.46, .74, 0); scene.add(E0);
  scene.add(mundo.malha(new THREE.CylinderGeometry(.075, .13, .3, 4, 1, false, Math.PI / 4), mat.metal(0x2a2f33, .5), [em.x - .1, Y + .15, em.z - .12]), mundo.malha(new THREE.BoxGeometry(.3, .03, .22), mat.fosco(0x14171a), [em.x - .08, Y + .015, em.z - .12]));
  scene.add(mundo.tubo([[-.6, Y + .12, .8], [-.4, Y + .02, 1.2], [-.1, Y + .015, 1.3], [.12, Y + .05, 1.1], [.16, Y + .34, .9]], .0055, mat.fosco(0x6d7276, .5)));
  const aura = sinal.brilho(T.cor.sinal, 1.9); aura.position.copy(em).add(V(.05, .03, .1)); scene.add(aura); const lz = luz.luzSinal(T.cor.sinal, 0, 4); lz.position.copy(em).add(V(.15, .1, .4)); scene.add(lz);
  // quarto, rodeado por anéis largos (2 traços fortes + ecos finos)
  const sala = sinal.nuvem(quarto(acaso(3)), { tam: 6.6, cor: T.cor.sinalFrio || '#8FB52E' }); sala.userData.u.uTremor.value = .004; scene.add(sala);
  const aneis = Array.from({ length: 4 }, () => [[1, 2.2, .62], [.972, 1.5, .42], [.94, .7, .2], [1.025, .7, .16]].map(([k, px, a]) => { const o = sinal.anel(T.cor.sinal, { px, halo: 5 }); o.userData.k = k; o.userData.a = a; scene.add(o); return o; }));
  const chao = Array.from({ length: 2 }, () => { const o = sinal.anel(T.cor.sinal, { px: .9, halo: 3 }); o.rotation.x = -Math.PI / 2; o.position.set(em.x, Y + .01, em.z); scene.add(o); return o; });
  const dr = droneArame(K, '#D3EE7C'); scene.add(dr);
  // alvo em pontos
  let pts; if (!fim) pts = new Float32Array(await K.json('/projeto/assets/tubarao.json')); else { const r = acaso(9), o = []; // mariposa: 2 pares de asas com faixas e olhos, corpo peludo, antenas
    const asa = (s, a, L, W0, n, dy) => { for (let i = 0; i < n; i++) { const u = r() ** .6, w = Math.sin(u * 2.75 + .2) * W0, b = r() < .34, q = b ? (r() < .5 ? -1 : 1) : r() * 2 - 1, faixa = Math.abs((u * 4.2) % 1 - .5) < .16; if (!b && !faixa && r() < .55) continue; const x = u * L, y = q * w * .5, c = Math.cos(a), k = Math.sin(a); o.push(s * (x * c - y * k + .03), x * k + y * c + dy, (r() - .5) * .04 + u * .1); } };
    for (const s of [-1, 1]) { asa(s, .16, .74, .30, 6200, .07); asa(s, -.72, .44, .34, 4200, -.02); } for (let i = 0; i < 3800; i++) { const u = r(), a = r() * 6.28, R = .055 * Math.sin(u * 2.7 + .35) * (1 + r() * .25); o.push(Math.cos(a) * R, .17 - u * .46, Math.sin(a) * R); } for (const s of [-1, 1]) for (let i = 0; i < 500; i++) { const u = r(); o.push(s * (.02 + u * .16 + (r() - .5) * .03), .17 + u * .13, 0); } pts = new Float32Array(o); }
  const alvo = sinal.nuvem(pts, { tam: fim ? 2.4 : 1.95, cor: '#BDEB3E' }), ua = alvo.userData.u; ua.uTremor.value = fim ? .0016 : .0009; ua.uEspalha.value = .25; ua.uCauda.value = .12; scene.add(alvo);
  // barbatana e cauda: contorno denso + miolo ralo, atrás da placa
  const bar = fim ? null : (() => { const r = acaso(17), o = [], L = [[-.48, 1.42], [-.8, 1.45], [-1.1, 1.53], [-1.46, 1.55], [-1.33, 1.38], [-1.26, 1.18], [-1.28, .96], [-1.36, .8], [-1.6, .6], [-1.95, .42]], D = [[-.48, 1.42], [-1.46, 1.55], [-1.26, 1.18], [-1.36, .8], [-.95, .62]]; for (let i = 0; i < L.length - 1; i++) { const [a, b] = [L[i], L[i + 1]], n = Math.hypot(b[0] - a[0], b[1] - a[1]) * 520; for (let k = 0; k < n; k++) { const u = r(); o.push(a[0] + (b[0] - a[0]) * u + (r() - .5) * .012, a[1] + (b[1] - a[1]) * u + (r() - .5) * .012, -.25); } } for (let i = 0; i < 520; i++) { const j = 1 + Math.floor(r() * 3), u = Math.sqrt(r()), v = r(), A = D[0], B = D[j], C = D[j + 1]; o.push(A[0] + ((B[0] - A[0]) * (1 - v) + (C[0] - A[0]) * v) * u, A[1] + ((B[1] - A[1]) * (1 - v) + (C[1] - A[1]) * v) * u, -.25); } const n = sinal.nuvem(new Float32Array(o), { tam: 2, cor: '#BDEB3E' }); n.userData.u.uTremor.value = .003; n.userData.u.uEspalha.value = 1.4; scene.add(n); return n.userData.u; })();
  const esc = fim ? 1.7 : 6.1, rz = fim ? -.16 : .17, nariz = V(1.12, 2.36, -.1); alvo.scale.setScalar(esc); alvo.rotation.z = rz;
  if (fim) alvo.position.set(-.5, 1.72, 0); else { const n = V(.066, .078, .03).multiplyScalar(esc).applyAxisAngle(V(0, 0, 1), rz); alvo.position.copy(nariz).sub(n); }
  const tA = fim ? K.t('mariposa') - .55 : K.t('animal') - .1, tS = fim ? K.t('soltaria') : 1e3, per = 1.1, r = acaso(5);
  const varas = Array.from({ length: 70 }, () => ({ a: [mix(-1.35, .5, r()), mix(.75, 1.75, r()), .2], b: [mix(-1.5, -.45, r()), mix(Y + .2, Y + 1.1, r()), .7], f: r(), v: .7 + r() * .6, L: .12 + r() * .2 }));
  return {
    poeira: 1, bloom: .3,
    estado(t, p, dur) {
      const s = E(t, tA - .25, .7, 'entraSai'), u = Math.max(0, t - tS); cam.aplicar(camera, { alvo: [0, 1.28, 0], dist: mix(12.6, 12.1, p), az: mix(-2.2, 2.2, p), el: 7, fov: 32 });
      for (const [i, gr] of aneis.entries()) { const k = Math.floor((t + 1.15) / per) - i, f = ((t + 1.15) - k * per) / 2.6; for (const o of gr) { o.visible = f >= 0 && f < 1; if (!o.visible) continue; const R = (.16 + f * 3.5) * o.userData.k; o.position.set(em.x + .05 + f * .42, em.y + .05 + f * 3.8 * (1 + (o.userData.k - 1) * 1.5), em.z - f * .9); o.rotation.set(0, -.14, 0); o.userData.u.uR.value = R; o.userData.u.uA.value = o.userData.a * (1 - f) ** .85 * lim(f * 12) * mix(1, .6, s * lim(f * 3)); } }
      const f = (t + 1.15) % per, ac = Math.exp(-f / .16); E0.userData.disco.material.color.set('#F2FADF').multiplyScalar(.42 + ac * 1.9); aura.userData.u.uA.value = .04 + ac * .5; lz.intensity = .06 + ac * .7;
      chao.forEach((o, i) => { const q = (f / per + i * .5) % 1; o.userData.u.uR.value = .2 + q * 1.1; o.userData.u.uA.value = (1 - q) * .13; });
      const un = sala.userData.u; un.uT.value = t; un.uFrente.value = 1e3; un.uA.value = (fim ? 1.1 : mix(1.9, .5, s)) * (.8 + .35 * Math.exp(-f / .3));
      if (bar) { bar.uT.value = t; bar.uMonta.value = lim((t - tA) / .85); bar.uA.value = t < tA ? 0 : .62; } ua.uT.value = t; ua.uMonta.value = lim((t - tA) / .85) * (u > 0 ? 1 - E(u, 0, .4) : 1); ua.uFrente.value = t < tA ? -1 : 1e3; ua.uBranco.value = .7 * Math.exp(-Math.max(0, t - tA - .3) / .22) * (t > tA ? 1 : 0); ua.uA.value = fim ? 1 - E(u, .1, .35) : 1;
      const A = fim ? [1.32, 1.2, .3, .7] : [.78, 1.62, .2, 1.1], B = fim ? [-.1 + Math.sin(u * 1.7) * .75, 2.0 + Math.sin(u * 3.1) * .18, .5, 1.25] : [1.38, 1.12, .5, .72], m = fim ? E(u, 0, .7, 'entraSai') : s, q = A.map((v, i) => mix(v, B[i], m));
      dr.position.set(q[0], q[1] + Math.sin(t * 2.6) * .025, q[2]); dr.scale.setScalar(q[3]); dr.rotation.set(.13, (fim ? .12 : mix(-.14, .12, m)) + Math.sin(t * 1.1) * .06, Math.sin(t * 1.9) * .03 - (fim ? Math.cos(u * 1.7) * .16 * m : 0)); dr.userData.gira(t);
    },
    palco(g, t) { // ecos voltando para a placa: varetas com cabeça branca
      const a = fim ? 0 : E(t, tA + .35, .3) * .95; if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (const v of varas) { const q = ((t - tA) * v.v + v.f) % 1, P = u => K.tela([mix(v.a[0], v.b[0], u), mix(v.a[1], v.b[1], u), mix(v.a[2], v.b[2], u)]), A = P(Math.max(0, q - v.L)), B = P(q), o = a * Math.sin(q * Math.PI) ** .6; g.globalAlpha = o * .85; g.strokeStyle = '#D6F58A'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); g.globalAlpha = o; g.fillStyle = '#fff'; g.beginPath(); g.arc(B[0], B[1], 3.6, 0, 7); g.fill(); } g.restore();
    },
    hud(g, t) {
      if (!fim) { const q = 1 - prog(t, tA - .3, .15), tn = K.t('quarenta') - .1; if (q > 0 && t > tn) { const [v, vel] = H.contar(t, tn, 0, 40, .45), a = q * prog(t, tn, .1), d = K.tela(dr.position.clone().add(V(-.15, -.02, .3))); g.save(); g.globalAlpha *= a; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(425, 762); g.lineTo(...d); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(d[0], d[1], 7, 0, 7); g.fill(); g.restore(); H.contador(g, v, vel, 285, 728, { tam: 137, un: 'g', alinha: 'left', a }); }
        H.rotulo(g, 'SONAR', K.tela([-.98, Y + 1.0, .6]), 135, 1078, t, .1, tA - .2, { tam: 35 }); H.rotulo(g, 'ECOS', K.tela([-.29, 1.63, .1]), 170, 650, t, tA + .55, 1e3, { tam: 35 }); }
      else H.rotulo(g, 'MARIPOSA', K.tela([-1.05, 1.98, 0]), 90, 640, t, tA + .5, tS, { tam: 35 });
    },
    ponto: () => K.tela(em),
  };
};
