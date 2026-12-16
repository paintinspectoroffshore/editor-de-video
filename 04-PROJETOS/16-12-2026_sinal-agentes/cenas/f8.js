// FALA 8 · máquina de metal: a engrenagem do centro (orquestrador) move as outras (agentes)
import { aco } from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, E, H, mix, prog, acaso, T } = K, P2 = Math.PI * 2, r = acaso(9); luz.iluminar(scene, 'estudio', { area: 4, forca: 1.9, sombra: K.qual.sombra });
  const M = .08, Zs = 16, Zp = 12, Zr = 40, G = new THREE.Group(); scene.add(G);
  // perfil do dente: 7 pontos por passo (solar 16, planetas 12, coroa 40: engrenam de verdade)
  const perfil = (Z, dentro = false) => { const R = M * Z / 2, ra = R + M * (dentro ? 1.12 : .95), rd = R - M * (dentro ? .95 : 1.12), P = []; for (let i = 0; i < Z; i++) { const a = i / Z * P2, p = P2 / Z; for (const [f, q] of dentro ? [[-.5, ra], [-.33, ra], [-.25, R], [-.13, rd], [.13, rd], [.25, R], [.33, ra]] : [[-.5, rd], [-.34, rd], [-.25, R], [-.12, ra], [.12, ra], [.25, R], [.34, rd]]) P.push(new THREE.Vector2(Math.cos(a + f * p) * q, Math.sin(a + f * p) * q)); } return P; };
  const faixa = (c1, c2, rep = 1) => mat.desenhada(1024, 1024, (g, w) => { const C = g.createConicGradient(.4, w / 2, w / 2), n = 16 * rep; for (let i = 0; i <= n; i++) C.addColorStop(i / n, i % 8 === 0 || i === n ? c1 : [c1, c2, c1, '#c9d2df', c1, c2, c2, c1][i % 8]); g.fillStyle = C; g.fillRect(0, 0, w, w); for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${r() * .07})`; g.lineWidth = 1 + r() * 2; const a = r() * P2; g.beginPath(); g.arc(w / 2, w / 2, r() * w * .5, a, a + r() * 2.4); g.stroke(); } });
  const uvs = (g, d) => { const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / d + .5, p.getY(i) / d + .5); g.rotateX(-P2 / 4); return g; };
  const roda = (Z, h, cor, mp) => mundo.malha(uvs(new THREE.ExtrudeGeometry(new THREE.Shape(perfil(Z)), { depth: h, bevelEnabled: true, bevelSize: .012, bevelThickness: .016, bevelSegments: 3 }), M * Z * 1.15), aco(K, cor, .33, { map: mp, emissive: 0xffffff, emissiveMap: mp, emissiveIntensity: .62 }));
  const anelM = (R, e, y, c, q = .25) => mundo.malha(new THREE.TorusGeometry(R, e, 10, 96), aco(K, c, q), [0, y, 0], [P2 / 4, 0, 0]), disco = (R, h, y, m, seg = 64) => mundo.malha(new THREE.CylinderGeometry(R, R, h, seg), m, [0, y, 0]);
  const f1 = faixa('#4a515c', '#7f8998'), f2 = faixa('#3a4049', '#6d7683', 2), par = (g, R, y, n) => { for (let i = 0; i < n; i++) { const a = i / n * P2 + .3; g.add(mundo.malha(new THREE.CylinderGeometry(.034, .034, .05, 6), aco(K, 0xc2c9d3, .25), [Math.cos(a) * R, y, Math.sin(a) * R])); } };
  const sol = new THREE.Group(); sol.add(roda(Zs, .42, 0xaeb7c4, f1), disco(.42, .05, .455, aco(K, 0x5c646f, .35, { emissive: 0x2c323b })), anelM(.42, .016, .48, 0xe2e7ee), disco(.2, .12, .52, aco(K, 0xbfc6d0, .25, { emissive: 0x454c57 })), anelM(.2, .014, .58, 0xf0f3f7)); par(sol, .31, .49, 6); G.add(sol);
  const led = sinal.anel(T.cor.sinal, { px: 2.6, halo: 9 }); led.rotation.x = -P2 / 4; led.position.y = .6; led.userData.u.uR.value = .13; sol.add(led);
  const pla = [0, 1, 2, 3].map(i => { const g = new THREE.Group(), a = i * P2 / 4 + .36; g.position.set(Math.cos(a) * 1.12, .03, -Math.sin(a) * 1.12); g.add(roda(Zp, .34, 0x8d96a4, f2), disco(.29, .04, .37, aco(K, 0x4b525c, .42, { emissive: 0x1a1e24 })), anelM(.29, .012, .39, 0xcfd5de)); for (let k = 0; k < 9; k++) { const q = k / 9 * P2; g.add(mundo.malha(new THREE.SphereGeometry(.037, 16, 12), aco(K, 0xe4e8ee, .12), [Math.cos(q) * .215, .4, Math.sin(q) * .215])); } g.add(disco(.155, .1, .4, aco(K, 0xa7aebb, .28, { emissive: 0x3c434e })), disco(.06, .12, .42, mat.metal(0xc98543, .3, { emissive: 0x2a1204 }))); G.add(g); return { g, a }; });
  // coroa dentada externa com parafusos, quinas brilhantes e pés
  const sh = new THREE.Shape(); sh.absarc(0, 0, 1.93, 0, P2, false); sh.holes.push(new THREE.Path(perfil(Zr, true).reverse())); const cor = new THREE.Group(); cor.add(mundo.malha(uvs(new THREE.ExtrudeGeometry(sh, { depth: .5, bevelEnabled: true, bevelSize: .012, bevelThickness: .02, bevelSegments: 3, curveSegments: 120 }), 4), aco(K, 0x7c8593, .36, { map: f2, emissive: 0xffffff, emissiveMap: f2, emissiveIntensity: .5 }), [0, -.06, 0])); par(cor, 1.83, .47, 20); G.add(cor);
  G.add(anelM(1.945, .016, .43, 0xe4e9f1), anelM(1.95, .01, .15, 0x9aa6bd), disco(1.95, .05, -.1, aco(K, 0x14171b, .5), 96));
  for (const [R, a, L] of [[1.94, 2.0, .55], [1.94, -.9, .5], [1.66, .6, .4], [1.66, 3.6, .5]]) { const o = new THREE.Mesh(new THREE.TorusGeometry(R, .009, 6, 60, L), new THREE.MeshBasicMaterial({ color: 0xeef4ff })), h = new THREE.Group(); o.rotation.x = P2 / 4; h.add(o); h.rotation.y = a; h.position.y = .452; G.add(h); }
  for (const a of [.75, -.75, 2.4]) { const x = Math.sin(a) * 1.8, z = Math.cos(a) * 1.8; G.add(mundo.tubo([[x - .2, -.02, z], [x - .22, -.4, z], [x - .1, -.58, z], [x + .1, -.58, z], [x + .22, -.4, z], [x + .2, -.02, z]], .024, aco(K, 0x9aa6bd, .3), 60, 10)); }
  // o sinal: anéis do centro para fora e uma volta em cada planeta
  const an = (pai, y, px, halo) => { const o = sinal.anel(T.cor.sinal, { px, halo }); o.rotation.x = -P2 / 4; o.position.y = y; pai.add(o); return o; }, on = [0, 1, 2].map(() => an(G, .62, 2.2, 8)), vp = pla.map(({ g }) => an(g, .46, 2, 7));
  const tO = K.t('orquestra') - .1, tX = K.t('outros') - .1, gira = t => -(.25 * t + .9 * Math.max(0, t - tO) + 1.3 * Math.max(0, t - tX) ** 2);
  return {
    poeira: .5, bloom: .4, subquadros: t => t > tX ? 4 : 2,
    estado(t, p) {
      const th = gira(t); sol.rotation.y = th; pla.forEach(({ g, a }, i) => { g.rotation.y = a + Math.PI - Math.PI / Zp - (th - a) * Zs / Zp; const k = (t * 1.4 + i * .25) % 1; vp[i].userData.u.uR.value = .3 + k * .16; vp[i].userData.u.uA.value = (1 - k) * prog(t, tX + i * .06, .1); });
      const c = Math.PI - Math.PI / Zp - (th - pla[0].a) * Zs / Zp; cor.rotation.y = pla[0].a + c * Zp / Zr - Math.PI / Zr;
      on.forEach((o, i) => { const k = (t * 1.5 + i / 3) % 1; o.userData.u.uR.value = .2 + k * 1.45; o.userData.u.uA.value = (1 - k) ** 1.3 * prog(t, tO, .12); }); led.userData.u.uA.value = .6 + .6 * Math.sin(t * 16) ** 2;
      cam.aplicar(camera, { alvo: [0, .36, .05], dist: mix(13.2, 12.2, E(t, 0, .9)), az: mix(-16, 4, p), el: mix(44, 38, p) });
    },
    palco(g) { g.save(); g.filter = 'blur(16px)'; g.strokeStyle = 'rgba(96,112,138,.30)'; g.lineWidth = 34; for (const [x, y, a, b] of [[120, 640, 190, 92], [1040, 700, 150, 76]]) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.stroke(); } g.restore(); },
    hud(g, t) { H.rotulo(g, 'ORQUESTRADOR', K.tela([0, .62, 0]), 540, 606, t, tO, 1e3, { alinha: 'center' }); H.rotulo(g, 'AGENTES', K.tela(pla[3].g.position.clone().add(new THREE.Vector3(.1, .4, .1))), 1030, 1462, t, tX, 1e3, { alinha: 'right' }); },
    ponto: () => K.tela([0, .6, 0]),
  };
};
