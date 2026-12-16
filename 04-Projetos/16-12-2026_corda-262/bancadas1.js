// Bancadas 1 a 4. Cada uma: { G, cam(t, dur), upd(t, dur) }; t = segundos desde o começo da fala; W(palavra) = quando ela é dita
import { THREE, mix, lim, suave, acaso, cor, malha, caixa, macia, cil, capsula, tubo, pintada } from 'cartum/motor.js';
import { engren } from 'cartum/pecas.js';
import { PI, T, v2, grupo, em, bola, torno, serie, ouro, latao, aco, ferro, volta, robo, relogio, gato, tx, MADE, mesa, parede, janela, ceuDe, telhados, porcas } from './pecas.js';

// 1 · o robô dispara e a chave cresce
export function b1(W) {
  const G = grupo(mesa(40, 5, 6, 0), parede('#dfc9a2', 44, 12, -4, 6), caixa(44, .22, .12, cor('#8a5a36'), [6, 1.1, -3.85])), R = robo(); G.add(R.G); R.G.rotation.y = PI / 2;
  const rel = [], r = acaso(12); for (let i = 0; i < 15; i++) { const q = .42 + r() * .42, c = relogio(q, { aro: ['#8c4f2b', '#2f6f7a', '#b4452f', '#c98f35', '#4b5a3a'][i % 5], num: q > .55 }); em(c, -6.4 + i * 1.75, 3.0 + (i % 2 ? 1.75 : 0) + r() * .4, -3.75); const pe = em(grupo(caixa(.04, .75, .02, latao(), [0, -.4, 0]), cil(.13, .05, ouro(), [0, -.82, 0], [PI / 2, 0, 0])), 0, -q, -.02); c.add(pe); rel.push({ c, pe, f: r() * 6 }); G.add(c); }
  for (const x of [-2.2, 9]) G.add(em(janela(3.2, 3.6, ceuDe('#69b4ea', '#a9d9f5', '#f9ecc9')), x, 7.4, -3.7));
  const P = porcas(16); P.forEach((o, i) => { o.userData.p = [-4 + i * 1.05, (i % 3 - 1) * .5 + (i % 2 ? 1.5 : -1.3)]; G.add(o); });
  for (let i = 0; i < 4; i++) G.add(em(grupo(cil(.22, .5, cor(['#c0492f', '#3d7f86', '#d9a03a', '#5d7448'][i]), [0, .25, 0]), ...serie(4, k => cil(.025, .9, cor(['#e2b23c', '#8d5c38', '#39414d', '#c0492f'][k]), [(k - 1.5) * .08, .75, 0], [0, 0, (k - 1.5) * -.12]))), -5 + i * 4.4, 0, -1.9));
  const cresce = W('sessenta'), X = (t, d) => mix(-4.2, 1.6, t / d) + suave((t - cresce) / .9) * 1.6;
  return { G, cam(t, d) { const x = X(t, d), k = suave(t / d), c = suave((t - cresce) / .7); return { de: [x + mix(2.6, 1.9, k), mix(1.15, 1.6, k), mix(4.6, 7.4, c)], para: [x - .1 - c * .9, mix(1.15, 1.75, c), 0], fov: 42 }; },
    upd(t, d) {
      const x = X(t, d), c = t - cresce, v = 1 + 1.1 * suave(c / .5); em(R.G, x, 0, 0); R.anda(t * 11, 1); const k = c > 0 ? mix(.75, 3.2, volta(c / .5)) : .75; R.ch.scale.set(k, k, mix(.8, 1.7, lim(c / .4))); R.ch.rotation.z = -t * 7 - Math.max(0, c) * 4; R.corpo.rotation.x = .12 + .12 * lim(c / .4); R.cab.rotation.y = -.35 + .2 * Math.sin(t * 3);
      rel.forEach(({ c: q, pe, f }) => { pe.rotation.z = Math.sin(t * 4.2 + f) * .3; q.userData.hora(8.2 + f + t * .25 * v); });
      P.forEach((o, i) => { const [a, b] = o.userData.p, e = Math.abs(a - x), h = Math.max(0, Math.sin(t * 11 + i)) * .32 * Math.max(0, 1 - e / 2.2); em(o, a, .02 + h, b); o.rotation.set(-PI / 2 + h * 2, h, i); });
    } };
}

// 2 · o robô antigo trava antes da torrada
export function b2(W) {
  const az = pintada(1024, 1024, (g, S) => { const r = acaso(3), q = S / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = ['#a9cfc6', '#b5d8cf', '#9fc6bd'][Math.floor(r() * 3)]; g.fillRect(i * q, j * q, q, q); if ((i * 3 + j * 5) % 11 === 0) { g.fillStyle = '#e8b66a'; g.beginPath(); g.arc((i + .5) * q, (j + .5) * q, q * .26, 0, 7); g.fill(); } } g.strokeStyle = '#eef4ee'; g.lineWidth = 7; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, S); g.moveTo(0, i * q); g.lineTo(S, i * q); g.stroke(); } }, { repete: true });
  const G = grupo(mesa(18, 5), caixa(18, 12, .2, cor('#ffffff', { tex: tx(az, 4, 2.7) }), [0, 4.5, -3])), R = robo({ lata: '#a86b45', peito: '#d8c8a4', velho: true }); R.G.scale.setScalar(.82); G.add(R.G);
  const cr = cor('#c9d1d8', { brilho: 1 }), TO = em(grupo(macia(1.7, 1.15, 1.05, .28, cr, [0, .68, 0]), macia(1.76, .16, 1.1, .05, ferro(), [0, .1, 0]), caixa(1.2, .03, .2, cor('#1c1e24'), [0, 1.26, -.2]), caixa(1.2, .03, .2, cor('#1c1e24'), [0, 1.26, .2]), cil(.1, .06, cor('#d9442f', { brilho: 1 }), [.5, .45, .54], [PI / 2, 0, 0])), 1.55, 0, -.75), al = caixa(.2, .1, .16, ferro(), [-.95, 1, 0]); TO.add(al);
  const pao = z => { const s = new THREE.Shape(); s.moveTo(-.42, -.4); s.lineTo(.42, -.4); s.lineTo(.42, .2); s.bezierCurveTo(.62, .42, .4, .55, .2, .5); s.lineTo(-.2, .5); s.bezierCurveTo(-.4, .55, -.62, .42, -.42, .2); const mk = (d, m, e) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 12 }); g.translate(0, 0, -d / 2); const o = malha(g, m); o.scale.set(e, e, 1); return o; }; return em(grupo(mk(.13, cor('#a8642f'), 1), mk(.15, cor('#eec27d'), .86)), 0, 0, z); }, A = pao(-.2), B = pao(.2); TO.add(A, B); G.add(TO);
  const tm = em(grupo(), -1.75, 1.05, -1.6), ti = relogio(.85, { aro: '#d9442f', fundo: '#fbf4e2' }); ti.add(malha(new THREE.CircleGeometry(.6, 40, PI / 2 - T * 4 / 12, T * 4 / 12), cor('#f0b429', { op: .55 }), [0, 0, .045])); ti.position.y = .05; tm.add(ti, cil(.07, .25, ferro(), [0, 1.05, 0]), ...[-1, 1].map(s => cil(.07, .3, ferro(), [s * .5, -.92, 0], [0, 0, s * .3]))); G.add(tm);
  const asa = malha(new THREE.TorusGeometry(.17, .045, 10, 26, PI), cor('#e9e2d2'), [.35, .32, 0], [0, 0, -PI / 2]); G.add(em(grupo(torno([[0, 0], [.3, 0], [.34, .06], [.36, .62], [.33, .62], [.31, .1], [0, .1]], cor('#e9e2d2', { brilho: .5, dois: true })), cil(.32, .02, cor('#5a3420'), [0, .52, 0]), asa), 2.9, 0, .7), em(grupo(torno([[0, 0], [.5, .02], [.72, .09], [.7, .12], [.48, .06], [0, .05]], cor('#f2ead9', { brilho: .4, dois: true }))), 1.7, 0, 1.2));
  for (let i = 0; i < 7; i++) G.add(bola(.035 + (i % 3) * .015, cor('#c98a45'), [.9 + i * .16, .05, .9 + Math.sin(i * 2) * .3])); G.add(caixa(8, .12, .7, cor('#ffffff', { tex: tx(MADE, 2, .3) }), [0, 4.1, -2.6])); for (let i = 0; i < 6; i++) G.add(em(grupo(cil(.26, .6, cor(['#d9a03a', '#b4452f', '#4d7c82', '#e6dcc6', '#7b8c52', '#c98f35'][i]), [0, .3, 0]), cil(.2, .1, ferro(), [0, .65, 0])), -2.6 + i * 1.05, 4.16, -2.55));
  const para = W('quatro') - .15, salta = W('minutos') + .05;
  return { G, cam: (t, d) => ({ de: [mix(-1.3, .5, suave(t / d)), mix(1.5, 1.95, t / d), mix(5.8, 7.6, t / d)], para: [mix(-.5, .2, suave(t / d)), 1.35, -.3], fov: 42 }),
    upd(t) {
      const q = 4 * lim((t - .5) / (para - .5)), x = mix(-2.2, -.2, q / 4), viva = 1 - suave((t - para) / .35), m = suave((t - para - .1) / .5), bal = t > para ? Math.exp(-(t - para) * 3) * Math.sin((t - para) * 16) * .12 : 0;
      em(R.G, x, 0, .75); R.G.rotation.y = .85; R.anda(q * PI, viva); R.ch.rotation.z = -q * PI * .9; R.ch.scale.setScalar(.6); R.cab.rotation.x = m * .55 + bal; R.corpo.rotation.x = m * .22; R.bE.o.rotation.x = mix(R.bE.o.rotation.x, -.2, m); R.bD.o.rotation.x = mix(R.bD.o.rotation.x, -.2, m); R.pisca(1 - m * .86);
      const s = t - salta, y = (s, v, g) => s < 0 ? .62 : s < v / g / 2 ? .62 + v * s - g * s * s : Math.max(1.5, .62 + v * s - g * s * s); A.position.y = y(s, 6.2, 8.6); B.position.y = y(s - .05, 5.4, 8); A.rotation.z = s > 0 ? Math.sin(s * 8) * .18 * Math.exp(-s * 2) : 0; al.position.y = s < 0 ? .55 : 1; ti.userData.hora(12 + lim((t - .4) / (salta - .4)) * 4); tm.rotation.z = s > 0 ? Math.sin(s * 60) * .05 * Math.exp(-s * 3) : 0;
    } };
}

// 3 · dentro do peito: mola, engrenagens, 17 marcas e o sol na escotilha
export function b3(W) {
  const G = grupo(), de = cor('#8a5f30', { brilho: .2 }), es = cor('#5b3d1c'), ch = cor('#a87638', { brilho: .4 }), fr = new THREE.Shape([[-5, -5], [5, -5], [5, 9], [-5, 9]].map(v2)), h = new THREE.Path(); h.absarc(.9, 3.75, 1.02, 0, T, true); fr.holes.push(h);
  G.add(malha(new THREE.ExtrudeGeometry(fr, { depth: .25, bevelEnabled: false, curveSegments: 40 }), ch, [0, 0, -2.2]), caixa(10, .3, 6, de, [0, -2.4, 0]), caixa(.3, 14, 6, de, [-3.1, 2, 0]), caixa(.3, 14, 6, de, [3.1, 2, 0]));
  for (let x = -2.6; x < 3; x += .65) for (const y of [-1.9, 5.4]) G.add(bola(.07, ouro(), [x, y, -1.9], [1, 1, .5])); for (const y of [.35, 2.45]) G.add(caixa(6, .16, .12, es, [0, y, -1.88]));
  const ceu = malha(new THREE.PlaneGeometry(5, 5), cor('#7cc4ef', { liso: true, quina: 0 }), [.9, 3.75, -4]), sol = cil(.3, .02, cor('#ffd75e', { liso: true }), [0, 0, -3.7], [PI / 2, 0, 0], 40), lua = cil(.24, .02, cor('#f3efe0', { liso: true }), [0, 0, -3.7], [PI / 2, 0, 0], 40), ci = grupo(); telhados(ci, -3.4, 5, ['#4c5a78', '#5e6c8a', '#3f4c68'], 2.55, 5); ci.traverse(o => { o.castShadow = false; }); ci.position.x = .9; G.add(ceu, sol, lua, ci, malha(new THREE.TorusGeometry(1.08, .13, 14, 60), ouro(), [.9, 3.75, -1.85]), ...serie(10, i => bola(.05, ferro(), [.9 + Math.cos(i / 10 * T) * 1.09, 3.75 + Math.sin(i / 10 * T) * 1.09, -1.71])));
  const E = [[-1.75, 2.75, .95, 26, '#d9a03a', 1], [-.62, 1.78, .52, 14, '#b9c2cc', -26 / 14], [-2.2, 1.12, .7, 20, '#b97a3a', -1.3], [1.95, 1.65, .8, 22, '#d9a03a', 1.1], [2.45, 2.85, .48, 14, '#b9c2cc', -1.9]].map(([x, y, r, n, c, v]) => { const g = engren(r, n, r * .13, .2, cor(c, { brilho: .7 }), 5, r * .17, r * .52), q = em(grupo(g), x, y, -1.45); g.rotation.y = 0; G.add(q, cil(r * .16, .55, ferro(), [x, y, -1.4], [PI / 2, 0, 0]), cil(r * .07, .6, cor('#d9442f', { brilho: 1 }), [x, y, -1.4], [PI / 2, 0, 0])); return { q, v }; });
  const M = em(grupo(), 0, -.15, 0), fita = cor('#a9c3d6', { brilho: .9, dois: true }); let mola = null; G.add(M); M.add(cil(1.75, .16, cor('#b8823a', { brilho: .4 }), [0, 0, -.62], [PI / 2, 0, 0], 70), malha(new THREE.TorusGeometry(1.72, .09, 12, 80), ouro(), [0, 0, -.4]), cil(.17, .9, aco(), [0, 0, -.25], [PI / 2, 0, 0]));
  const marcas = serie(17, i => { const a = PI * 1.25 - i / 16 * PI * 1.5, o = em(grupo(macia(.13, .34, .12, .05, cor('#4a3116'), [0, 0, 0])), Math.cos(a) * 2.12, -.15 + Math.sin(a) * 2.12, -.35), l = macia(.14, .35, .14, .05, cor('#ffd04a', { liso: true }), [0, 0, 0]); o.rotation.z = a - PI / 2; o.add(l); G.add(o); return l; });
  const ini = W('Mythos'), fim = W('horas') + .1, noite = new THREE.Color();
  return { G, escuro: 1, cam: (t, d) => ({ de: [mix(.5, -.25, suave(t / d)), mix(1.6, 1.9, suave(t / d)), mix(5.2, 8.4, suave(t / d))], para: [0, mix(1.2, 2.0, suave(t / d)), -1], fov: 46 }),
    upd(t) {
      const k = suave((t - ini) / (fim - ini)), s = suave((t - .3) / (fim - .3)); E.forEach(e => { e.q.rotation.z = (t * 1.1 + k * 5) * e.v; }); if (mola) { M.remove(mola); mola.geometry.dispose(); }
      const pos = [], ix = [], n = 260, vo = mix(9, 4.6, k); for (let i = 0; i <= n; i++) { const u = i / n, a = u * vo * T - t * 2.2, q = mix(.18, 1.6, Math.pow(u, mix(1.9, .95, k))), f = .022 / q; for (const [m, z] of [[1 - f, -.5], [1 + f, -.5], [1 + f, -.12], [1 - f, -.12]]) pos.push(Math.cos(a) * q * m, Math.sin(a) * q * m, z); if (i) for (let j = 0; j < 4; j++) { const c = (i - 1) * 4, d = (j + 1) % 4; ix.push(c + j, c + 4 + j, c + d, c + d, c + 4 + j, c + 4 + d); } }
      let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g = g.toNonIndexed(); g.computeVertexNormals(); mola = malha(g, fita); mola.userData.id = 9999; M.add(mola);
      marcas.forEach((l, i) => { l.visible = k * 17 > i + .3; }); const a = PI * (1.02 - s), b = PI * (1.75 - s); em(sol, .9 + Math.cos(a) * .85, 3.35 + Math.sin(a) * .95, -3.7); em(lua, 1.2 + Math.cos(b) * .7, 3.4 + Math.sin(b) * .8, -3.7);
      noite.set('#f5c98a').lerp(new THREE.Color('#79c3f0'), suave(s * 4)).lerp(new THREE.Color('#ef8c4e'), suave((s - .6) * 5)).lerp(new THREE.Color('#1f2b52'), suave((s - .82) * 7)); ceu.material.color.copy(noite);
    } };
}

// 4 · a mesma tarefa: um acerta, o outro põe os ponteiros no gato
export function b4(W) {
  const pf = pintada(1024, 1024, (g, S) => { g.fillStyle = '#7fa08c'; g.fillRect(0, 0, S, S); g.fillStyle = '#4e6a5a'; for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) { g.beginPath(); g.arc((i + .5) * S / 24, (j + .5) * S / 24, 6, 0, 7); g.fill(); } }, { repete: true }), G = grupo(mesa(18, 5, 0, 0, MADE), caixa(18, 12, .2, cor('#ffffff', { tex: tx(pf, 3, 2) }), [0, 4.5, -2.4]));
  const A = robo(), B = robo({ lata: '#d06a3f' }); for (const [R, x] of [[A, -1.2], [B, 1.2]]) { R.G.scale.setScalar(1.05); em(R.G, x, 0, -.75); R.ch.scale.setScalar(.7); G.add(R.G); } A.G.rotation.y = .12; B.G.rotation.y = -.12;
  const re = em(relogio(.5, { aro: '#2f6f7a' }), -1.15, .66, .55), ga = em(gato({ pelo: '#8a8f9c' }), 1.2, 0, .55); ga.rotation.y = -.1; G.add(re, caixa(.7, .18, .4, cor('#7a4a28'), [-1.15, .09, .5]), ga);
  const po = em(grupo(caixa(.035, .22, .02, cor('#25211d'), [0, .09, 0])), 0, -.04, .3), pm = em(grupo(caixa(.026, .33, .02, cor('#25211d'), [0, .14, 0])), 0, -.04, .32); ga.userData.cab.add(po, pm, cil(.03, .04, ouro(), [0, -.04, .33], [PI / 2, 0, 0]));
  const lamp = (x, c) => { const L = em(grupo(cil(.16, .16, ferro(), [0, 0, 0]), cil(.03, .6, ferro(), [0, .35, 0])), x, 3.35, -2), bu = e => [[0, -.06 - e], [.1, -.06 - e], [.2 + e, .02], [.22 + e, .16], [.13 + e, .3], [0, .34]], ap = torno(bu(0), cor('#55605a', { brilho: 1 }), [0, -.38, 0]), ac = torno(bu(.01), cor(c, { liso: true }), [0, -.38, 0]); L.add(ap, ac); G.add(L); return ac; }, v = lamp(-1.2, '#7df05a'), r = lamp(1.2, '#ff5a44');
  G.add(tubo([[-7, 4.4, -2.2], [-3, 4.0, -2.2], [-1.2, 3.95, -2], [0, 3.75, -2.1], [1.2, 3.95, -2], [4, 4.1, -2.2], [9, 4.7, -2.2]], .035, cor('#25282f'), 120, 8));
  [[-2.6, 2.5], [-2.3, 2.3], [-.25, 2.75], [.1, 2.6], [2.3, 2.6], [2.65, 2.4], [-3.0, 2.2], [3.0, 2.6]].forEach(([x, y], i) => { const g = grupo(cil(.07, .5, cor(['#d9442f', '#e2a832', '#3d7f86'][i % 3]), [0, 0, 0]), cil(.028, .6, aco(), [0, -.5, 0])); if (i % 2) g.add(caixa(.3, .13, .1, aco(), [0, -.78, 0])); G.add(em(g, x, y, -2.2)); });
  for (let i = 0; i < 5; i++) { const e = engren(.16 + i % 2 * .08, 12, .04, .05, i % 2 ? latao() : aco(), 0, 0, 0), q = grupo(e); e.rotation.set(0, 0, 0); q.rotation.x = -PI / 2; G.add(em(q, -.35 + i * .3, .03, 1.5 + (i % 2) * .25)); }
  const ok = W('acerta') + .1, er = W('metade') + .15;
  return { G, luzes: t => [[-1.2, 3.0, -1.9, '125,240,90', t > ok ? 1 : 0], [1.2, 3.0, -1.9, '255,90,68', t > er ? 1 : 0]], cam: (t, d) => { const k = suave((t - 1.2) / (d - 1.6)); return { de: [mix(-1.0, .5, k), 2.0, mix(6.6, 8.2, k)], para: [mix(-.55, .1, k), 1.75, 0], fov: 42 }; },
    upd(t) {
      const tr = (R, f) => { R.bE.o.rotation.set(-1.05 + Math.sin(t * 9 + f) * .12, 0, .28); R.bD.o.rotation.set(-1.05 + Math.cos(t * 9 + f) * .12, 0, -.28); R.bE.c.rotation.x = R.bD.c.rotation.x = -.35; R.cab.rotation.set(.24, 0, 0); R.ch.rotation.z = -t * 4 - f; R.corpo.position.y = .95; }; tr(A, 0); tr(B, 2); v.visible = t > ok; r.visible = t > er;
      if (t > ok) { const a = lim((t - ok) / .25); A.cab.rotation.x = .24 - .34 * a; A.corpo.position.y = .95 + Math.abs(Math.sin((t - ok) * 9)) * .1 * Math.exp(-(t - ok) * 1.5); } if (t > er) { B.cab.rotation.x = .1; B.cab.rotation.z = Math.sin((t - er) * 3) * .2; }
      re.userData.hora(t > ok ? 12 + (t - ok) * .16 : 9.4 + Math.sin(t * 5) * .2); const g = Math.max(0, t - er); po.rotation.z = -(t * 1.4 + g * 5); pm.rotation.z = -(t * 3 + g * 13); const o = ga.userData; o.cab.rotation.z = .08 * Math.sin(t * 2); o.rabo.rotation.y = .4 * Math.sin(t * 5); o.ol.forEach(q => q.scale.set(1, (t > er ? .42 : 1) * ((t * .7 % 1) > .94 ? .1 : 1), 1));
    } };
}
