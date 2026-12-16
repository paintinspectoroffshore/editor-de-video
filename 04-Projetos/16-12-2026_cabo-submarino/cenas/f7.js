// FALA 7: o vilão de capuz leva uma âncora na cabeça
import pecas from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, prog, ease, mix, H } = K, P = pecas(K), tH = K.t('hacker'), tA = K.t('âncora'), tR = K.t('rede'), imp = tA + .12; luz.iluminar(scene, 'alerta', { area: 5, forca: 1.7, sombra: K.qual.sombra });
  const h = (x, z) => -1.25 + (K.fbm(x * .5 + 1, z * .5, 6, 4) - .5) * .5; scene.add(P.areia({ f: h }), P.pedras(40, [10, 6, -2.5], h, 5), P.neve());
  // hacker: capuz aberto na frente, ombros, notebook -> nuvem de pontos
  const m = mat.fosco(), Q = new THREE.Group(), v2 = a => a.map(p => new THREE.Vector2(...p)), q = (g, p, r) => Q.add(mundo.malha(g, m, p, r));
  const el = (g, p, r, e) => { const o = mundo.malha(g, m, p, r); o.scale.set(...e); Q.add(o); };
  el(new THREE.SphereGeometry(.56, 48, 36, 2.35, 4.73), [0, 1.02, 0], [-.08, 0, 0], [.96, 1.14, 1]); el(new THREE.TorusGeometry(.36, .055, 10, 48), [0, .98, .44], [-.08, 0, 0], [.9, 1.25, 1]); // capuz com a boca escura
  el(new THREE.SphereGeometry(.8, 48, 30), [0, -.12, -.05], [0, 0, 0], [1.22, .82, .72]); for (const s of [-1, 1]) { q(new THREE.CapsuleGeometry(.2, .62, 8, 20), [s * .86, -.42, .2], [-.5, 0, s * .12]); q(new THREE.CapsuleGeometry(.14, .42, 8, 18), [s * .68, -.72, .62], [-1.45, 0, -s * .5]); }
  const nb = new THREE.Group(), tampa = mundo.malha(new THREE.BoxGeometry(1.36, .86, .03, 8, 5, 1), m, [0, .42, .42], [.2, 0, 0]); nb.add(mundo.malha(new THREE.BoxGeometry(1.36, .04, .7), m), tampa); nb.position.set(0, -.86, .72); Q.add(nb);
  Q.position.set(-.15, -.35, .1); Q.scale.setScalar(.88); const oco = Q.clone(); oco.traverse(o => { if (o.isMesh && !o.material.uniforms) { o.castShadow = false; o.material = new THREE.MeshBasicMaterial({ color: 0x030403, side: 2, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 }); } }); scene.add(oco); const lg = new THREE.Mesh(new THREE.PlaneGeometry(.62, .42), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, map: mat.desenhada(256, 172, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.fillStyle = K.T.cor.sinal; c.font = '700 130px Inter'; c.textAlign = 'center'; c.fillText('>_', w / 2, 130); }) })); lg.position.set(0, .42, .445); lg.rotation.x = .2; const nb2 = nb.clone(); nb2.clear(); nb2.add(lg); oco.add(nb2); for (const s of [-1, 1]) { const o = sinal.brilho(K.T.cor.sinal, .34); o.position.set(s * .15, 1.05, .5); oco.add(o); }
  const N = sinal.nuvem(sinal.amostrar(Q, 26000, { arestasPct: .3 }), { tam: 2.3 }), U = N.userData.u; U.uEspalha.value = 5; U.uQueda.value.set(0, -1.1, .8); scene.add(N);
  // âncora enferrujada com corrente
  const A = new THREE.Group(), fe = mat.metal(0x7a4a32, .62, { metalness: .75 }), ad = (g, p, r) => A.add(mundo.malha(g, fe, p, r)); ad(new THREE.CylinderGeometry(.085, .12, 2.1, 24), [0, 1.15, 0]); ad(new THREE.CylinderGeometry(.055, .055, 1.15, 18), [0, 1.95, 0], [Math.PI / 2, 0, 0]); ad(new THREE.TorusGeometry(.17, .045, 12, 32), [0, 2.36, 0]);
  A.add(mundo.tubo([[-.95, .62, 0], [-.72, .2, 0], [0, -.02, 0], [.72, .2, 0], [.95, .62, 0]], .1, fe, 80, 18)); for (const s of [-1, 1]) { ad(new THREE.SphereGeometry(.09, 16, 12), [0, 1.95, s * .58]); const u = new THREE.Shape(); u.moveTo(0, .34); u.lineTo(.2, -.12); u.lineTo(-.2, -.12); u.closePath(); ad(new THREE.ExtrudeGeometry(u, { depth: .06, bevelSize: .02, bevelThickness: .02 }), [s * .97, .68, -.03], [0, 0, -s * .5]); }
  for (let i = 0; i < 16; i++) { const e = mundo.malha(new THREE.TorusGeometry(.11, .032, 10, 24), fe, [0, 2.58 + i * .18, 0], [0, i % 2 * Math.PI / 2, 0]); e.scale.y = 1.35; A.add(e); } scene.add(A);
  // cabo em duas metades
  const cabo = s => { const g = new THREE.Group(), c = [[s * 7, -1.15, .2], [s * 3, -1.08, .5], [s * 1.3, -1.02, .62], [-s * .02, -1.0, .66]], f = sinal.fio(c.map(([x, y, z]) => [x, y + .11, z + .05]), { raio: .014, base: .8 }); g.add(mundo.tubo(c, .105, P.preto(), 140, 18), f); g.userData.f = f.userData.u; scene.add(g); return g; }, E1 = cabo(-1), D1 = cabo(1), pf = sinal.brilho(K.T.cor.sinal, 2.6); pf.position.set(0, -.85, .8); scene.add(pf);
  const po = mundo.particulas({ n: 900, caixa: [3.4, 1.5, 2.4], cor: 0x9a8f80, tam: 7, deriva: [.1, .12, 0], a: 0 }); po.position.set(0, -.75, .5); scene.add(po);
  // rede: malha em losango que desce ondulando
  const W = 26, J = 18, F = (u, v, n) => [(u - .5) * 5.2, mix(4.2, 1.5, n) - v * 2.4 * mix(.5, 1, n) + .18 * Math.cos((u - .5) * 6) + .06 * Math.sin(u * 17 + v * 5), 1.25 - .5 * v + .25 * Math.sin(u * 9 + v * 3)], rg = new THREE.BufferGeometry(), ix = [];
  for (let j = 0; j < J; j++) for (let i = 0; i < W; i++) { const a = j * (W + 1) + i; (i + j) % 2 ? ix.push(a, a + W + 2) : ix.push(a + 1, a + W + 1); } rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((W + 1) * (J + 1) * 3), 3)); rg.setIndex(ix);
  const rede = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb9b3a4, transparent: true })); rede.frustumCulled = false; scene.add(rede); const boia = Array.from({ length: 7 }, () => { const b = mundo.malha(new THREE.SphereGeometry(.1, 18, 14), mat.fosco(0xa9542a, .5)); scene.add(b); return b; });
  return {
    poeira: .6,
    estado(t, _, dur) {
      const c = prog(t, imp - .3, .3), b = t - imp, k = b > 0 ? ease.saiForte(prog(b, 0, .6)) : 0; A.visible = c > 0; oco.visible = b < 0 && t > .3; A.position.set(0, c < 1 ? mix(6.5, -1.05, c * c) : -1.05 + .1 * Math.exp(-b / .1) * Math.abs(Math.sin(b * 20)), .45); A.rotation.set(.06, .45, .12 + .1 * k);
      U.uT.value = t; U.uMonta.value = b < 0 ? ease.sai(prog(t, -.1, .5)) : 1 - ease.saiForte(prog(b, 0, .8)); U.uA.value = b < 0 ? 1 : 1 - prog(b, .15, .6); U.uBranco.value = b < 0 ? .8 * Math.exp(-Math.abs(t - tH) / .1) : .9 * Math.exp(-b / .15);
      E1.position.x = -.5 * k; D1.position.set(.55 * k, .05 * k, 0); E1.rotation.z = -.03 * k; D1.rotation.z = .03 * k; const lv = b < 0 ? 1 : Math.max(0, Math.sin(b * 38)) * (1 - prog(b, .15, .5)); for (const g of [E1, D1]) { g.userData.f.uBase.value = .8 * lv; g.userData.f.uPos.value = b < 0 ? (t * 1.2) % 1 : -1; }
      pf.userData.u.uA.value = b > 0 ? Math.exp(-b / .16) * 1.3 : 0; po.userData.u.uT.value = t; po.userData.u.uA.value = b > 0 ? .5 * prog(b, 0, .12) * Math.exp(-b / 1.6) : 0;
      const n = ease.saiForte(prog(t, tR - .25, .75)), a = rg.attributes.position; for (let j = 0; j <= J; j++) for (let i = 0; i <= W; i++) a.setXYZ(j * (W + 1) + i, ...F(i / W, j / J, n)); a.needsUpdate = true; rede.material.opacity = n * .75; rede.visible = n > 0; boia.forEach((o, i) => { o.visible = n > 0; o.position.set(...F(i / 6, 0, n)); });
      const tr = b > 0 ? .09 * Math.exp(-b / .14) : 0; cam.aplicar(camera, { alvo: [tr * Math.sin(t * 90), .12 + tr * Math.cos(t * 70), 0], dist: mix(12.4, 10.5, prog(t, 0, dur)) * mix(1, 1.07, k), az: mix(-20, 14, prog(t, 0, dur)), el: 6 });
    },
    hud(g, t) { H.rotulo(g, 'HACKER', K.tela([-.55, .75, .1]), 120, 640, t, .2, imp - .05); if (t > imp) H.rotulo(g, 'ÂNCORA', K.tela(A.localToWorld(new THREE.Vector3(-.7, .3, 0))), 110, 1010, t, imp + .1); H.rotulo(g, 'REDE DE PESCA', K.tela(F(.72, .5, 1)), 600, 1440, t, tR + .15); },
    subquadros: t => Math.abs(t - imp) < .2 ? 6 : 1,
  };
};
