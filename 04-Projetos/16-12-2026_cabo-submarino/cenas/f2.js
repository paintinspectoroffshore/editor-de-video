// FALA 2: planeta costurado por cabos
export default async K => {
  const { THREE, scene, camera, cam, sinal, prog, ease, mix, T, H } = K, topo = await K.json('/src/assets/land-110m.json'), tr = topo.transform, G = new THREE.Group(), R = 1.42; scene.add(G);
  // continentes: topojson -> mapa em canvas -> pontos na esfera
  const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([p, q]) => { x += p; y += q; return [x * tr.scale[0] + tr.translate[0], y * tr.scale[1] + tr.translate[1]]; }); });
  const cv = document.createElement('canvas'); cv.width = 1440; cv.height = 720; const g = cv.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff';
  const ob = topo.objects.land || Object.values(topo.objects)[0], ge = (ob.geometries || [ob]).flatMap(o => o.type === 'Polygon' ? [o.arcs] : o.arcs);
  for (const pol of ge) { g.beginPath(); for (const anel of pol) { let i = 0; for (const a of anel) for (const [x, y] of a < 0 ? [...arcs[~a]].reverse() : arcs[a]) g[i++ ? 'lineTo' : 'moveTo']((x + 180) * 4, (90 - y) * 4); g.closePath(); } g.fill('evenodd'); }
  const px = g.getImageData(0, 0, 1440, 720).data, lim = K.lim, terra = (lo, la) => px[(Math.floor(lim((90 - la) * 4, 0, 719)) * 1440 + Math.floor(lim((lo + 180) * 4, 0, 1439))) * 4] > 127;
  const V = (lo, la, r = R) => { const a = la * Math.PI / 180, o = lo * Math.PI / 180; return new THREE.Vector3(r * Math.cos(a) * Math.sin(o), r * Math.sin(a), r * Math.cos(a) * Math.cos(o)); };
  const pt = [], bo = [], N = 42000;
  for (let i = 0; i < N; i++) { const la = Math.asin(1 - 2 * (i + .5) / N) * 57.2958, lo = ((i * 137.50776) % 360) - 180; if (!terra(lo, la) || !terra(lo, la + .7) && !terra(lo, la - .7)) continue; const v = V(lo, la); pt.push(v.x, v.y, v.z); if (!terra(lo - 1.4, la) || !terra(lo + 1.4, la) || !terra(lo, la - 1.4) || !terra(lo, la + 1.4)) bo.push(v.x, v.y, v.z); }
  const nu = sinal.nuvem(new Float32Array(pt), { cor: '#a9b5af', tam: 3.0 }), nb = sinal.nuvem(new Float32Array(bo), { cor: '#e6efe9', tam: 3.2 }); for (const n of [nu, nb]) { n.userData.u.uTremor.value = 0; n.userData.u.uEspalha.value = 1; G.add(n); }
  G.add(new THREE.Mesh(new THREE.SphereGeometry(R * .99, 64, 48), new THREE.MeshBasicMaterial({ color: 0x030507 }))); const bd = new THREE.Mesh(new THREE.SphereGeometry(R * 1.002, 64, 48), K.mat.raiox('#6d7f8e', .4, { pot: 4, fundo: 0 })); bd.material.side = 0; G.add(bd);
  const rotas = [[[-38.5, -3.7], [-25, 12], [-17, 30], [-9.3, 38.6]], [[-74, 40.5], [-50, 44], [-25, 49], [-5.5, 50]], [[-43, -23], [-34, -10], [-40, 6], [-62, 18], [-80, 25.8]], [[-46, -24], [-25, -18], [0, -10], [13, -8.8]], [[-38.5, -3.7], [-28, -1], [-12, 3], [-4, 5.2]], [[-80, 25.8], [-66, 30], [-40, 37], [-9.3, 38.6]], [[-9.3, 38.6], [-18, 26], [-19, 12], [-8, 0], [8, -18], [18, -33.8]], [[18, -33.8], [34, -32], [50, -12], [58, 8], [72.8, 19]], [[-74, 40.5], [-70, 28], [-58, 16], [-50, 6], [-38.5, -3.7]]];
  const F = rotas.map((r, i) => {
    const f = sinal.fio(new THREE.CatmullRomCurve3(r.map(([a, b]) => V(a, b))).getPoints(60).map(v => v.setLength(R * 1.01)), { raio: .0085, base: .85, seg: 90 }); f.userData.u.uLarg.value = .07; f.userData.u.uGanho.value = 2.4; G.add(f);
    const ps = [r[0], r[r.length - 1]].map(([a, b]) => { const p = sinal.brilho(T.cor.sinal, .2); p.position.copy(V(a, b, R * 1.03)); p.material.depthTest = true; G.add(p); return p; }); return { f, ps, i };
  });
  const tP = K.t('passam'), tC = K.t('cabos'), sat = new THREE.Group(), ps = new THREE.Vector3(); sat.add(new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .06), K.mat.metal(0x9aa3ad, .4)), new THREE.Mesh(new THREE.BoxGeometry(.24, .06, .006), K.mat.metal(0x55606c, .4))); scene.add(sat); K.luz.iluminar(scene, 'estudio');
  return {
    poeira: .6,
    estado(t, _, dur) {
      const e = ease.saiForte(prog(t, 0, .9)); G.rotation.set(.16, .66 + mix(-.9, 0, e) + t * .12, 0);
      for (const n of [nu, nb]) { n.userData.u.uT.value = t; n.userData.u.uMonta.value = .25 + .75 * e; }
      F.forEach(({ f, ps, i }) => { const a = .35 + i * .17, u = f.userData.u; u.uAte.value = ease.entraSaiSuave(prog(t, a, .8)); u.uPos.value = t > tP ? (t * .55 + i * .31) % 1 : -1; u.uBase.value = .6 + (t > tC ? .5 * Math.exp(-(t - tC) / .3) : 0); ps[0].userData.u.uA.value = prog(t, a, .1); ps[1].userData.u.uA.value = prog(t, a + .7, .1); });
      const o = t * .35 - .35; ps.set(Math.sin(o) * 1.72, 1.12 + .1 * Math.cos(o), Math.cos(o) * 1.4); sat.position.copy(ps); sat.rotation.set(.3, o + .4, .3);
      const m = ease.entra(prog(t, dur - .5, .6)); cam.aplicar(camera, { alvo: [0, -.06, 0], dist: 11.6 * mix(1.04, .9, prog(t, 0, dur)) * mix(1, .6, m), az: 0, el: 4 });
    },
    hud(g, t) {
      const [v, w] = H.contar(t, .05, 0, 99, 1.0); H.contador(g, v, w, 540, 1420, { tam: 230, un: '%', a: prog(t, 0, .12) }); H.texto(g, 'dos dados entre continentes', 540, 1486, { tam: 36, peso: 600, alinha: 'center', a: prog(t, .5, .2) });
      H.rotulo(g, 'SATÉLITE', K.tela(ps), 760, 560, t, .9, 2.9, { tam: 30, cor: '#9a9a9a' });
    },
    ponto: () => [540, 900],
  };
};
