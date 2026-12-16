// Personagens e objetos da oficina: robô Corda, chave, relógio, gato, relojoeiro, mesas e janelas
import { THREE, V, lim, acaso, cor, malha, mesmo, caixa, macia, cil, viga, capsula, tubo, pintada } from 'cartum/motor.js';
import { mao } from 'cartum/pecas.js';
export const PI = Math.PI, T = PI * 2, v2 = p => new THREE.Vector2(...p);
export const grupo = (...o) => { const g = new THREE.Group(); if (o.length) g.add(...o); return g; };
export const em = (g, x, y, z) => { g.position.set(x, y, z); return g; };
export const bola = (r, m, p, e) => { const b = malha(new THREE.SphereGeometry(r, 36, 26), m, p); if (e) b.scale.set(...e); return b; };
export const torno = (P, m, p) => malha(new THREE.LatheGeometry(P.map(v2), 44), m, p);
export const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const ouro = () => cor('#e5a92c', { brilho: 1 }), latao = () => cor('#c98f35', { brilho: .8 }), aco = () => cor('#b9c2cc', { brilho: .7 }), ferro = () => cor('#3c424d', { brilho: .3 });
export const volta = (k, n = 1.70158) => { k = lim(k) - 1; return k * k * ((n + 1) * k + n) + 1; }; // chega com mola

// chave de corda: haste + laço duplo, eixo em z, sai para -z
export function chave(m = ouro()) {
  const G = grupo(cil(.07, .5, m, [0, 0, -.25], [PI / 2, 0, 0]), cil(.12, .07, m, [0, 0, -.12], [PI / 2, 0, 0]), cil(.11, .1, m, [0, 0, -.5], [PI / 2, 0, 0]));
  for (const s of [-1, 1]) { const t = malha(new THREE.TorusGeometry(.27, .085, 14, 40), m, [s * .33, 0, -.62]); t.scale.set(1, 1.12, .8); G.add(t); }
  mesmo(...G.children); return G;
}

// robô de lata, 1,75 m, olhando para +z
export function robo({ lata = '#2f9fa6', peito = '#f1e3c4', velho = false } = {}) {
  const G = grupo(), l = cor(lata, { brilho: velho ? 0 : .8 }), l2 = cor(new THREE.Color(lata).multiplyScalar(.62)), cr = cor(peito, { brilho: .3 }), fe = ferro(), ou = velho ? cor('#9a6a3c') : ouro(), ac = velho ? cor('#938d85') : aco();
  const corpo = em(grupo(), 0, .95, 0); G.add(corpo);
  corpo.add(macia(.86, .78, .58, .13, l, [0, 0, 0]), macia(.9, .09, .62, .03, l2, [0, -.3, 0]), macia(.9, .06, .62, .025, l2, [0, .3, 0]), cil(.23, .04, ou, [0, .02, .29], [PI / 2, 0, 0], 44), cil(.195, .05, cr, [0, .02, .295], [PI / 2, 0, 0], 44));
  for (let i = 0; i < 12; i++) corpo.add(caixa(.012, i % 3 ? .03 : .055, .01, fe, [Math.sin(i / 12 * T) * .16, .02 + Math.cos(i / 12 * T) * .16, .323], [0, 0, -i / 12 * T]));
  const pont = em(grupo(caixa(.022, .16, .012, cor('#d9442f'), [0, .07, 0]), cil(.025, .02, fe, [0, 0, 0], [PI / 2, 0, 0])), 0, .02, .332); corpo.add(pont);
  for (const x of [-.36, .36]) for (const y of [-.2, .2]) corpo.add(bola(.028, ou, [x, y, .285], [1, 1, .5]));
  corpo.add(cil(.15, .05, ou, [0, .04, -.3], [PI / 2, 0, 0])); const ch = em(grupo(chave(ou)), 0, .04, -.3); corpo.add(ch);
  const cab = em(grupo(), 0, .46, 0); corpo.add(cab); for (let i = 0; i < 3; i++) cab.add(cil(.12 - i * .006, .03, i % 2 ? fe : ac, [0, -.04 + i * .035, 0]));
  cab.add(macia(.74, .5, .56, .16, l, [0, .33, 0]), macia(.56, .3, .06, .03, cor('#20262f', { brilho: .6 }), [0, .33, .27]), torno([[0, -.02], [.17, -.02], [.16, .02], [.1, .06], [0, .07]], l2, [0, .59, 0]));
  const olhos = [-.14, .14].map(x => { const o = em(grupo(cil(.088, .03, cor(velho ? '#c9b98c' : '#ffe9a8', { liso: !velho }), [0, 0, 0], [PI / 2, 0, 0], 32), cil(.042, .035, cor('#2a1d12'), [0, 0, .004], [PI / 2, 0, 0], 24), bola(.015, cor('#ffffff', { liso: true, quina: 0 }), [.02, .025, .025])), x, .35, .305); cab.add(o); return o; });
  cab.add(malha(new THREE.TorusGeometry(.07, .012, 8, 24, PI), cor('#ffe9a8', { liso: true }), [0, .27, .305], [0, 0, velho ? 0 : PI]));
  for (const s of [-1, 1]) cab.add(cil(.085, .07, ou, [s * .39, .33, 0], [0, 0, PI / 2]), cil(.04, .05, fe, [s * .44, .33, 0], [0, 0, PI / 2])); cab.add(cil(.012, .22, ac, [0, .72, 0]), bola(.045, cor('#e0472f', { brilho: 1 }), [0, .85, 0]));
  const perna = s => { const q = em(grupo(), s * .22, -.4, 0), j = em(grupo(), 0, -.22, 0); q.add(capsula([0, .02, 0], [0, -.2, 0], .075, ac), bola(.085, ou, [0, -.22, 0]), j); j.add(capsula([0, 0, 0], [0, -.17, 0], .068, ac), macia(.24, .14, .4, .06, l, [0, -.25, .06]), macia(.25, .05, .41, .02, fe, [0, -.31, .06])); corpo.add(q); return { q, j }; };
  const br = s => { const o = em(grupo(), s * .47, .2, 0), c = em(grupo(), 0, -.3, 0); o.add(bola(.11, ou, [0, 0, 0]), capsula([0, -.04, 0], [0, -.28, 0], .06, ac), c, bola(.075, l2, [0, -.3, 0])); c.add(capsula([0, -.03, 0], [0, -.24, 0], .055, ac), cil(.085, .07, l, [0, -.27, 0])); for (const a of [-.5, .5]) c.add(tubo([[a * .1, -.3, 0], [a * .28, -.38, 0], [a * .22, -.48, 0], [a * .06, -.52, 0]], .026, l, 20, 8)); corpo.add(o); return { o, c }; };
  const pE = perna(-1), pD = perna(1), bE = br(-1), bD = br(1);
  if (velho) for (const [x, y, r] of [[.3, .17, .07], [-.3, -.12, .09], [.24, -.2, .05]]) corpo.add(bola(r, cor('#7a4324', { quina: 0 }), [x, y, .285], [1, .8, .12]));
  const R = { G, corpo, ch, cab, olhos, pE, pD, bE, bD, pont };
  R.anda = (f, amp) => { const s = Math.sin(f), c = Math.cos(f); pE.q.rotation.x = -s * .75 * amp; pD.q.rotation.x = s * .75 * amp; pE.j.rotation.x = lim(c) * .9 * amp; pD.j.rotation.x = lim(-c) * .9 * amp; bE.o.rotation.x = s * .9 * amp; bD.o.rotation.x = -s * .9 * amp; bE.c.rotation.x = bD.c.rotation.x = -.9 * amp; corpo.position.y = .95 + Math.abs(c) * .07 * amp; corpo.rotation.z = s * .05 * amp; corpo.rotation.y = s * .1 * amp; };
  R.pisca = k => olhos.forEach(o => { o.scale.y = Math.max(.08, k); }); return R;
}

export function relogio(r, { aro = '#8c4f2b', fundo = '#f6edd6', num = true } = {}) { // de frente para +z
  const t = pintada(512, 512, (g, W) => { g.fillStyle = fundo; g.fillRect(0, 0, W, W); g.translate(W / 2, W / 2); g.fillStyle = '#2b2620'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 62px Poppins'; for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * T); g.fillRect(i % 5 ? -1.5 : -5, -238, i % 5 ? 3 : 10, i % 5 ? 12 : 26); g.restore(); } if (num) for (let i = 1; i < 13; i++) g.fillText(i, Math.sin(i / 12 * T) * 178, -Math.cos(i / 12 * T) * 178 + 4); });
  const m = cor(aro, { brilho: .6 }), fe = cor('#25211d'), G = grupo(cil(r * 1.02, .16, m, [0, 0, -.06], [PI / 2, 0, 0], 52), malha(new THREE.TorusGeometry(r, r * .085, 14, 60), m, [0, 0, .03]), malha(new THREE.CircleGeometry(r * .96, 52), cor('#ffffff', { tex: t, mancha: .4 }), [0, 0, .03]));
  const h = grupo(caixa(r * .07, r * .5, .02, fe, [0, r * .21, 0])), mi = grupo(caixa(r * .045, r * .76, .02, fe, [0, r * .32, 0])), s = grupo(caixa(r * .018, r * .86, .012, cor('#d9442f'), [0, r * .3, 0])); h.position.z = .05; mi.position.z = .07; s.position.z = .09; G.add(h, mi, s, cil(r * .06, .04, ouro(), [0, 0, .1], [PI / 2, 0, 0]));
  G.userData.hora = H => { h.rotation.z = -H / 12 * T; mi.rotation.z = -(H % 1) * T; s.rotation.z = -(H * 60 % 1) * T; }; G.userData.hora(10.15); return G;
}

export function gato({ pelo = '#4a4650', peito = '#efe7dc', dorme = false } = {}) {
  const G = grupo(), p = cor(pelo), b = cor(peito), ro = cor('#e79a92');
  if (dorme) { const c = bola(.42, p, [0, .25, 0], [1.25, .62, .9]); G.add(c, bola(.2, p, [.42, .22, .16], [1.05, .85, .95]), tubo([[-.45, .16, .1], [-.4, .1, .42], [0, .08, .5], [.3, .08, .46]], .065, p, 40, 10), bola(.028, ro, [.5, .2, .345])); for (const s of [-1, 1]) G.add(malha(new THREE.ConeGeometry(.075, .15, 4), p, [.42 + s * .11, .41, .14], [0, .78, -s * .2]), tubo([[.42 + s * .1 - .04, .25, .33], [.42 + s * .1, .232, .345], [.42 + s * .1 + .04, .25, .33]], .008, cor('#15161c'), 10, 5)); G.userData.corpo = c; return G; }
  const c = torno([[0, 0], [.3, .02], [.36, .16], [.31, .42], [.2, .66], [.15, .78], [0, .8]], p); c.scale.z = .9; G.add(c, bola(.2, b, [0, .4, .17], [.85, 1.35, .62])); for (const s of [-1, 1]) G.add(capsula([s * .12, .42, .2], [s * .11, .06, .3], .075, p, .065), bola(.085, b, [s * .11, .055, .35], [1, .65, 1.25]), bola(.17, p, [s * .25, .16, .1], [.8, 1, 1.3]));
  const cab = em(grupo(), 0, .92, .06); cab.add(bola(.27, p, [0, 0, 0], [1.1, .95, .92]), bola(.1, b, [-.06, -.1, .2], [1, .75, .7]), bola(.1, b, [.06, -.1, .2], [1, .75, .7]), bola(.026, ro, [0, -.045, .272], [1.2, .8, .8])); const ol = [];
  for (const s of [-1, 1]) { const o = em(grupo(bola(.07, cor('#e9d34a', { liso: true }), [0, 0, 0], [1, 1, .4]), bola(.04, cor('#14141a'), [0, 0, .022], [.5, 1.2, .5])), s * .115, .045, .23); ol.push(o); cab.add(o, malha(new THREE.ConeGeometry(.1, .2, 4), p, [s * .17, .25, 0], [0, .78, -s * .25]), malha(new THREE.ConeGeometry(.06, .13, 4), ro, [s * .165, .235, .035], [0, .78, -s * .25])); for (const k of [-1, 0, 1]) cab.add(viga([s * .1, -.07, .25], [s * .42, -.06 + k * .05, .22], .008, cor('#e8e2d8'))); }
  const rabo = em(grupo(tubo([[0, .06, 0], [-.25, .05, -.1], [-.46, .16, 0], [-.5, .38, .08], [-.42, .52, .1]], .055, p, 40, 10)), -.12, 0, -.2); G.add(cab, rabo); Object.assign(G.userData, { cab, ol, rabo }); return G;
}

// relojoeiro de avental, de costas para a câmera (olha para -z)
export function relojoeiro({ pele = '#c98e68', camisa = '#8fa8c0', avental = '#6b4a33', cabelo = '#4a3325', careca = false, altura = 1 } = {}) {
  const G = grupo(), p = cor(pele), c = cor(camisa), a = cor(avental), j = cor('#3a4152'), h = cor(cabelo); for (const s of [-1, 1]) G.add(...mesmo(capsula([s * .11, .95, 0], [s * .12, .5, -.02], .1, j, .085), capsula([s * .12, .5, -.02], [s * .12, .12, 0], .085, j, .075)), macia(.13, .11, .3, .05, cor('#2a211b'), [s * .12, .06, -.05]));
  const t = torno([[0, .86], [.2, .86], [.215, .95], [.2, 1.12], [.215, 1.34], [.2, 1.46], [.1, 1.54], [0, 1.55]], c); t.scale.z = .72; const av = torno([[.21, .62], [.235, .62], [.232, .98], [.215, 1.12], [.205, 1.12]], a); av.scale.z = .78; G.add(t, av, viga([-.14, 1.1, .168], [.12, 1.47, .145], .04, a, .02), viga([.14, 1.1, .168], [-.12, 1.47, .145], .04, a, .02), bola(.04, a, [0, 1.06, .17], [1.8, .8, .5]));
  const cab = em(grupo(), 0, 1.6, 0); cab.add(cil(.055, .16, p, [0, 0, 0]), bola(.125, p, [0, .16, 0], [.92, 1.1, 1]), bola(.028, p, [-.118, .15, .01], [.5, 1.2, .8]), bola(.028, p, [.118, .15, .01], [.5, 1.2, .8])); const k = malha(new THREE.SphereGeometry(.135, 32, 20, 0, T, 0, careca ? 1.1 : 1.7), h, [0, careca ? .12 : .18, .02], [careca ? 1.35 : .42, 0, 0]); k.scale.set(.96, 1.02, 1); cab.add(k); G.add(cab);
  const b = [-1, 1].map(s => { const o = em(grupo(), s * .22, 1.42, 0), q = em(grupo(), 0, -.29, 0); o.add(...mesmo(capsula([0, 0, 0], [0, -.29, 0], .068, c, .058)), q); const m = mao(p, .95, [.35, .4, .45, .5], .06, .5); m.position.set(0, -.27, 0); q.add(capsula([0, 0, 0], [0, -.16, 0], .058, c, .052), capsula([0, -.14, 0], [0, -.27, 0], .04, p, .035), m); G.add(o); return { o, q }; }); G.scale.setScalar(altura); Object.assign(G.userData, { cab, b }); return G;
}

// ---------- superfícies e cenário
const madeira = (c1, c2, n = 5) => pintada(1024, 1024, (g, W) => {
  const r = acaso(n * 7 + 3); for (let i = 0; i < n; i++) { const y = i * W / n, h = W / n; g.globalAlpha = 1; g.fillStyle = r() < .5 ? c1 : new THREE.Color(c1).lerp(new THREE.Color(c2), .25).getStyle(); g.fillRect(0, y, W, h); g.strokeStyle = c2;
    for (let k = 0; k < 9; k++) { const q = y + r() * h, a = 3 + r() * 10, f = r() * 7; g.globalAlpha = .18 + r() * .3; g.lineWidth = 1.5 + r() * 3; g.beginPath(); for (let x = 0; x <= W; x += 32) g.lineTo(x, Math.min(y + h - 4, Math.max(y + 4, q + Math.sin(x / W * T + f) * a))); g.stroke(); }
    if (r() < .7) { const x = 100 + r() * (W - 200), q = y + h * .5; g.globalAlpha = .35; for (const s of [26, 16, 7]) { g.beginPath(); g.ellipse(x, q, s * 1.7, s, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1; g.fillStyle = 'rgba(40,22,10,.55)'; g.fillRect(0, y, W, 4); }
}, { repete: true });
export const tx = (t, x, y) => { const q = t.clone(); q.userData = { ...t.userData }; q.repeat.set(x, y); q.needsUpdate = true; return q; };
export const MAD = madeira('#c98e55', '#8a5528'), MADE = madeira('#8d5c38', '#5a351d', 4);
export const mesa = (w, d, x = 0, z = 0, t = MAD) => grupo(caixa(w, .24, d, cor('#ffffff', { tex: tx(t, w / 4, d / 4) }), [x, -.12, z]), caixa(w, .5, .1, cor('#7a4a28'), [x, -.46, z + d / 2 - .12]));
export const parede = (c, w = 18, h = 12, z = -4, x = 0) => caixa(w, h, .2, cor(c, { mancha: 1.4 }), [x, h / 2 - 1.5, z]);
export function janela(w, h, ceu) { const m = cor('#6d4326'), G = grupo(malha(new THREE.PlaneGeometry(w, h), cor('#ffffff', { tex: ceu, liso: true }), [0, 0, -.1])); for (const s of [-1, 1]) G.add(caixa(.16, h + .3, .26, m, [s * w / 2, 0, 0]), caixa(w + .3, .16, .26, m, [0, s * h / 2, 0])); G.add(caixa(.09, h, .12, m, [0, 0, 0]), caixa(w, .09, .12, m, [0, h * .1, 0]), caixa(w + .6, .12, .6, m, [0, -h / 2 - .06, .16])); return G; }
export const ceuDe = (a, b, c, nuv = '#ffffff', seed = 4) => pintada(512, 512, (g, W) => { const q = g.createLinearGradient(0, 0, 0, W); q.addColorStop(0, a); q.addColorStop(.6, b); q.addColorStop(1, c); g.fillStyle = q; g.fillRect(0, 0, W, W); const r = acaso(seed); g.fillStyle = nuv; for (let i = 0; i < 3; i++) { const x = 60 + r() * 380, y = 70 + r() * 220, s = 18 + r() * 16; for (const [u, v, k] of [[0, 0, 1.4], [-1.5, .5, 1], [1.5, .5, 1.1], [0, .7, 1.3]]) { g.beginPath(); g.arc(x + u * s, y + v * s, k * s, 0, 7); g.fill(); } } });
export function telhados(G, z, seed, cs, y0, w = 16) { const r = acaso(seed); for (let i = 0; i < 13; i++) { const x = (i - 6) * w / 13, e = w / 16, h = (.8 + r() * 1.5) * e, L = w / 13 * 1.05; G.add(caixa(L, h, .6 * e, cor(cs[i % cs.length]), [x, y0 + h / 2, z]), malha(new THREE.CylinderGeometry(.001, L * .72, .5 * e, 4), cor(cs[(i + 1) % cs.length]), [x, y0 + h + .25 * e, z], [0, PI / 4, 0])); if (r() < .75) G.add(caixa(.13 * e, .18 * e, .03, cor('#ffdf86', { liso: true }), [x + (r() - .5) * .4 * e, y0 + h * .6, z + .32 * e])); } }
export const porcas = n => serie(n, i => { const s = new THREE.Shape(); for (let k = 0; k < 6; k++) s[k ? 'lineTo' : 'moveTo'](Math.cos(k / 6 * T) * .13, Math.sin(k / 6 * T) * .13); const h = new THREE.Path(); h.absarc(0, 0, .06, 0, T, true); s.holes.push(h); return malha(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), i % 2 ? latao() : aco()); });
