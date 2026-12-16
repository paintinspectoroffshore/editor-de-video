// TEMPLATE heroi: objeto real escuro no centro, câmera em órbita curta, rótulos com fio, pulsos opcionais, mira.
// params: { modulo: 'peca.js' (default(K, params) -> { grupo, estado(t), ancoras:{nome:[x,y,z]} }), clima, camera, movimento:[[t0,dur,'preset']],
//           rotulos:[{ s, ancora, x, y, quando, sai, sub, alinha }], mira:{ancora,w,h,quando,sai}, pulsos:{ancora,r1,periodo,quando}, piso:true }
export default async function (K, p) {
  const { THREE, H, scene, camera, cam, luz, mundo, sinal } = K, q = v => typeof v === 'string' ? K.t(v) : v;
  luz.iluminar(scene, p.clima || 'estudio', { sombra: K.qual.sombra, area: p.area || 5 }); const o = await (await import('/projeto/' + p.modulo)).default(K, p); scene.add(o.grupo);
  if (p.piso) scene.add(mundo.piso({ tam: 30, passo: 1 })); const V = new THREE.Vector3();
  const anc = n => { const a = o.ancoras?.[n] ?? n; return a.isObject3D ? a.getWorldPosition(V.clone()) : new THREE.Vector3(...a); };
  let tr = null; if (p.pulsos) { tr = sinal.pulsos({ n: 5, r1: p.pulsos.r1 || 2, periodo: p.pulsos.periodo || K.AN.pulso.periodo }); scene.add(tr); }
  const base = { alvo: [0, 0, 0], dist: 9, az: 0, el: 12, ...(p.camera || {}) };
  return {
    poeira: p.poeira ?? .7,
    estado(t, u, dur) { cam.aplicar(camera, cam.comPreset(K.CAM, base, p.movimento || [[0, dur + .6, 'orbita']], t)); o.estado?.(t, u, dur); if (tr) { tr.position.copy(anc(p.pulsos.ancora)); tr.quaternion.copy(camera.quaternion); const a = q(p.pulsos.quando ?? 0); tr.estado(t - a, t > a ? 1 : 0); } },
    hud(g, t) { for (const r of p.rotulos || []) H.rotulo(g, r.s, K.tela(anc(r.ancora)), r.x, r.y, t, q(r.quando ?? .3), q(r.sai ?? 1e3), r); if (p.mira) { const [x, y] = K.tela(anc(p.mira.ancora)); H.mira(g, x, y, p.mira.w, p.mira.h, t, q(p.mira.quando ?? .3), q(p.mira.sai ?? 1e3)); } o.hud?.(g, t); },
    ponto: () => K.tela(anc(p.mira?.ancora || p.rotulos?.[0]?.ancora || [0, 0, 0])),
  };
}
