// O boneco de anatomia (Estagiário 07) e os órgãos: máquina de escrever, aquário, braços de ferramenta, roda de hamster
import { THREE, V, lim, mix, suave, acaso, cor, malha, mesmo, caixa, macia, cil, viga, capsula, tubo, muitos, pintada } from 'cartum/motor.js';
import { engren } from 'cartum/pecas.js';
export const PI = Math.PI, T = PI * 2;
export const grupo = (...o) => { const g = new THREE.Group(); if (o.length) g.add(...o); return g; };
export const em = (g, x, y, z) => { g.position.set(x, y, z); return g; };
export const bola = (r, m, p, e) => { const b = malha(new THREE.SphereGeometry(r, 36, 26), m, p); if (e) b.scale.set(...e); return b; };
export const torno = (P, m, p) => malha(new THREE.LatheGeometry(P.map(v => new THREE.Vector2(...v)), 44), m, p);
export const anel = (r, e, m, p, rot, arco = T) => malha(new THREE.TorusGeometry(r, e, 12, 56, arco), m, p, rot);
export const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const volta = (k, n = 1.70158) => { k = lim(k) - 1; return k * k * ((n + 1) * k + n) + 1; };
export const aco = () => cor('#bcc5ce', { brilho: .8 }), ferro = () => cor('#3b4350', { brilho: .3 }), ouro = () => cor('#e3ab34', { brilho: 1 });
export const papel = (w, h, f, o = {}) => malha(new THREE.PlaneGeometry(w, h), cor('#ffffff', { tex: pintada(o.px || 512, Math.round((o.px || 512) * h / w), f), dois: true, mancha: .4 }));
const VERDE = '#3fa58a', VERDE2 = '#2c7d69', CORTE = '#f08a7a', DENTRO = '#f7d9c4';

const ret = (w, h, r, C = THREE.Shape) => { const s = new C(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, 1.5 * PI); return s; };
const extr = (s, d, m, z) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 14 }); g.translate(0, 0, z); return malha(g, m); };
// caixa do corpo aberta na frente: casca, borda cortada (rosa de modelo anatômico) e fundo com fiação fina desenhada
function oco(w, h, d, r, semente) {
  const e = .13, a = ret(w, h, r), b = ret(w, h, r); a.holes.push(ret(w - 2 * e, h - 2 * e, r - e * .6, THREE.Path)); b.holes.push(ret(w - 2 * e, h - 2 * e, r - e * .6, THREE.Path));
  const fio = pintada(1024, Math.round(1024 * h / w), (g, W, H) => { g.fillStyle = DENTRO; g.fillRect(0, 0, W, H); const q = acaso(semente); g.lineCap = 'round';
    for (let i = 0; i < 26; i++) { let x = q() * W, y = q() * H; g.strokeStyle = ['#c9705f', '#5a86a8', '#b98a3c', '#7a5a6a'][i % 4]; g.globalAlpha = .55; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { if (k % 2) x += (q() - .5) * W * .5; else y += (q() - .5) * H * .5; g.lineTo(x, y); } g.stroke(); g.globalAlpha = .8; g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); }
    g.globalAlpha = .35; g.strokeStyle = '#a0604f'; g.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = q() * W, y = q() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14, y - 14); g.stroke(); } });
  const t = new THREE.Mesh(), G = grupo(extr(a, d, cor(VERDE, { brilho: .4 }), -d / 2), extr(b, .05, cor(CORTE), d / 2), malha(new THREE.PlaneGeometry(w - .2, h - .2), cor('#ffffff', { tex: fio }), [0, 0, -d / 2 + .06]));
  G.children[2].receiveShadow = false; for (const s of [-1, 1]) for (const k of [-1, 1]) G.add(cil(.045, .05, ouro(), [s * (w / 2 - .065), k * (h / 2 - r * .5), d / 2 + .05], [PI / 2, 0, 0], 16)); G.add(extr((() => { const c = ret(w - .1, h - .1, r); return c; })(), .05, cor(VERDE2), -d / 2 - .05)); return G;
}
function porta(w, h, r, lado = -1) { const G = grupo(), p = grupo(extr(ret(w, h, r), .13, cor(VERDE, { brilho: .6 }), 0), extr(ret(w - .16, h - .16, r * .85), .02, cor(CORTE), -.02)); p.position.x = -lado * w / 2; G.add(p); for (const s of [-1, 1]) G.add(cil(.05, .26, aco(), [0, s * h * .28, .02])); G.userData.p = p; return G; }

export function estagiario() {
  const G = grupo(), v = cor(VERDE, { brilho: .6 }), v2 = cor(VERDE2), a = aco(), f = ferro(), o = ouro();
  const barriga = em(oco(2.7, 2.2, 1.3, .42, 3), 0, 3.05, 0), peito = em(oco(3.1, 2.25, 1.4, .48, 8), 0, 5.35, 0), cab = em(grupo(oco(2.7, 2.1, 1.4, .55, 21)), 0, 7.95, 0); G.add(barriga, peito, cab);
  for (let i = 0; i < 4; i++) G.add(cil(.34 - i % 2 * .05, .11, i % 2 ? f : a, [0, 6.52 + i * .11, 0])); G.add(cil(1.0, .12, f, [0, 4.19, 0]));
  cab.add(cil(.02, .5, a, [0, 1.3, 0]), bola(.1, cor('#e0472f', { brilho: 1 }), [0, 1.6, 0])); for (const s of [-1, 1]) cab.add(cil(.28, .16, o, [s * 1.42, 0, 0], [0, 0, PI / 2]), cil(.13, .12, f, [s * 1.55, 0, 0], [0, 0, PI / 2]));
  for (const s of [-1, 1]) G.add(capsula([s * .62, 1.95, 0], [s * .66, .55, 0], .2, a, .17), cil(.27, .14, v, [s * .63, 1.5, 0]), bola(.25, o, [s * .64, 1.05, .03]), macia(.78, .5, 1.25, .22, v, [s * .7, .3, .2]), macia(.82, .14, 1.3, .06, f, [s * .7, .08, .2]), ...serie(3, i => viga([s * .7 - .16, .52 - i * .07, .42 + i * .13], [s * .7 + .16, .52 - i * .07, .42 + i * .13], .028, cor('#f3ead6'))));
  // portas com dobradiça à esquerda de quem olha
  const pc = em(porta(2.66, 2.06, .55), -1.33, 0, .78), pp = em(porta(3.06, 2.2, .48), -1.53, 5.35, .78), pb = em(porta(2.66, 2.15, .42), -1.33, 3.05, .73); cab.add(pc); G.add(pp, pb);
  const r = pc.userData.p; r.add(macia(2.1, 1.25, .08, .04, cor('#1f2732', { brilho: .6 }), [0, .05, .15])); const claro = cor('#ffeeb5', { liso: true });
  const olhos = [-.5, .5].map(x => { const q = em(grupo(cil(.27, .05, claro, [0, 0, 0], [PI / 2, 0, 0], 32)), x, .16, .21), pu = grupo(cil(.12, .05, cor('#2a1d12'), [0, 0, .02], [PI / 2, 0, 0], 24), bola(.04, cor('#ffffff', { liso: true, quina: 0 }), [.05, .06, .06])); q.add(pu); q.userData.pu = pu; r.add(q); return q; });
  const ri = anel(.2, .03, claro, [0, -.24, .2], [0, 0, PI], PI), reta = capsula([-.16, -.3, .2], [.16, -.3, .2], .03, claro); r.add(ri, reta);
  // crachá e gravata na porta do peito
  const cr = em(papel(.95, 1.2, (g, W, H) => { g.fillStyle = '#f7f1e2'; g.fillRect(0, 0, W, H); g.fillStyle = '#d9502f'; g.fillRect(0, 0, W, H * .2); g.fillStyle = '#26303a'; g.textAlign = 'center'; g.font = '700 76px Poppins'; g.fillText('ESTAGIÁRIO', W / 2, H * .86, W * .9); g.strokeStyle = '#26303a'; g.lineWidth = 7; g.strokeRect(W * .3, H * .3, W * .4, H * .36); g.beginPath(); g.arc(W * .42, H * .45, 16, 0, 7); g.arc(W * .58, H * .45, 16, 0, 7); g.stroke(); }), .75, -.15, .17); pp.userData.p.add(cr, caixa(.12, .1, .06, a, [.75, .48, .18]), viga([.75, .5, .16], [.6, 1.08, .14], .03, cor('#d9502f')));
  pb.userData.p.add(cil(.2, .06, o, [0, .1, .15], [PI / 2, 0, 0]), ...serie(4, i => caixa(1.2, .05, .03, v2, [0, -.35 - i * .14, .14])));
  // braços principais (ombro, cotovelo, ponta)
  const br = s => { const A = em(grupo(), s * 1.72, 5.95, 0), B = em(grupo(), 0, -1.15, 0), C = em(grupo(), 0, -1.05, 0); A.add(bola(.3, o, [0, 0, 0]), capsula([0, -.15, 0], [0, -1.05, 0], .17, a), ...serie(3, i => cil(.2, .06, f, [0, -.4 - i * .2, 0])), B); B.add(bola(.22, v, [0, 0, 0]), capsula([0, -.1, 0], [0, -.95, 0], .145, a), cil(.23, .2, v, [0, -.92, 0]), C); G.add(A); return { A, B, C }; };
  const E = br(-1), D = br(1);
  const garra = () => { const g = grupo(); for (const q of [-.6, .6, 0]) g.add(tubo([[q * .25, 0, q ? 0 : .1], [q * .55, -.22, q ? 0 : .22], [q * .45, -.45, q ? 0 : .2], [q * .12, -.58, q ? 0 : .06]], .065, v, 20, 8)); return g; }; const gE = garra(), gD = garra(); E.C.add(gE); D.C.add(gD);
  const R = { G, barriga, peito, cab, pc, pp, pb, olhos, E, D, gE, gD };
  R.abre = k => { pc.rotation.y = -k * 2.0; pp.rotation.y = -k * 2.15; pb.rotation.y = -k * 2.1; };
  R.cara = (feliz, dx = 0, dy = 0, pisca = 1) => { ri.visible = feliz; reta.visible = !feliz; olhos.forEach(q => { q.userData.pu.position.set(dx * .11, dy * .11, 0); q.scale.y = Math.max(.07, pisca); }); };
  R.cara(true); return R;
}

// ---------- cabeça: máquina de escrever
export function maquina() {
  const G = grupo(), m = cor('#c9503c', { brilho: .7 }), m2 = cor('#9c3628'), f = ferro(), a = aco(), cr = cor('#f6ecd3');
  G.add(macia(1.9, .22, 1.0, .08, m2, [0, .11, .05]), macia(1.8, .34, .55, .1, m, [0, .38, -.2]), malha(new THREE.CylinderGeometry(.5, .66, .22, 40, 1, false, -PI / 2, PI), m, [0, .36, .04]));
  for (let l = 0; l < 4; l++) for (let i = 0; i < 9 - (l === 3 ? 3 : 0); i++) { const x = (i - (l === 3 ? 2.5 : 4)) * .185 + (l % 2) * .05, y = .42 - l * .065, z = .16 + l * .125; G.add(cil(.012, .14, f, [x, y - .07, z], null, 8), cil(.066, .035, cr, [x, y, z], null, 18), anel(.066, .009, f, [x, y + .015, z], [PI / 2, 0, 0])); } // teclas redondas com aro
  G.add(macia(.9, .04, .09, .02, cr, [0, .2, .62])); for (let i = 0; i < 21; i++) { const q = (i - 10) / 10 * 1.05; G.add(viga([Math.sin(q) * .16, .5, .06], [Math.sin(q) * .46, .52 + Math.cos(q) * .16, -.12], .011, a)); } // leque de hastes
  const carro = grupo(cil(.13, 1.95, f, [0, .72, -.3], [0, 0, PI / 2], 30), cil(.17, .1, a, [1.05, .72, -.3], [0, 0, PI / 2]), cil(.17, .1, a, [-1.05, .72, -.3], [0, 0, PI / 2]), viga([-1.0, .74, -.25], [-1.22, .98, -.1], .035, a), caixa(1.95, .03, .03, a, [0, .86, -.17])); for (let i = 0; i < 24; i++) carro.add(caixa(.008, i % 4 ? .03 : .05, .01, f, [-.86 + i * .075, .84, -.15])); G.add(carro);
  const tela = document.createElement('canvas'); tela.width = 700; tela.height = 560; const tx = new THREE.CanvasTexture(tela); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16; const folha = malha(new THREE.PlaneGeometry(1.42, 1.136), cor('#ffffff', { tex: tx, dois: true, mancha: .3 }), [0, 1.3, -.34], [-.1, 0, 0]); carro.add(folha); let ant = '';
  G.userData.escreve = (txt, ult, certo) => { const k = txt + ult + certo; if (k === ant) return; ant = k; const g = tela.getContext('2d'); g.fillStyle = '#fdf8ea'; g.fillRect(0, 0, 700, 560); g.strokeStyle = 'rgba(80,110,140,.28)'; g.lineWidth = 2; for (let y = 90; y < 560; y += 78) { g.beginPath(); g.moveTo(30, y); g.lineTo(670, y); g.stroke(); } g.fillStyle = '#23262e'; g.textAlign = 'center'; g.font = '700 84px Poppins'; g.fillText('O gato subiu', 350, 156, 640); g.fillText(txt, 350, 262, 640); if (ult) { g.fillStyle = certo ? '#d9402c' : '#8a8f98'; g.font = '700 116px Poppins'; g.fillText(ult, 350, 420, 640); if (certo) { g.strokeStyle = '#d9402c'; g.lineWidth = 7; g.beginPath(); g.moveTo(90, 452); g.quadraticCurveTo(350, 476, 610, 446); g.stroke(); } } tx.needsUpdate = true; };
  G.userData.carro = carro; G.userData.escreve('no', '', false); return G;
}

// ---------- peito: aquário, peixe e bilhetes
export function aquario() {
  const G = grupo(), vid = cor('#dff3f6', { op: .07, brilho: 1 }), agua = cor('#2b86b5', { op: .16 }), a = aco(), ob = grupo();
  const vaso = torno([[.36, 0], [.62, .1], [.8, .36], [.83, .62], [.74, .92], [.56, 1.1], [.6, 1.16]], vid), ag = torno([[0, .02], [.58, .1], [.76, .36], [.79, .62], [.75, .82], [0, .82]], agua); vaso.castShadow = ag.castShadow = false;
  ob.add(anel(.585, .022, a, [0, 1.14, 0], [PI / 2, 0, 0]), torno([[0, 0], [.5, 0], [.5, .05], [0, .06]], ferro(), [0, -.05, 0]));
  const q = acaso(5); for (let i = 0; i < 26; i++) { const t = q() * T, r = Math.sqrt(q()) * .5; ob.add(bola(.05 + q() * .035, cor(['#e0a24a', '#c96f5a', '#f0dfb8', '#8fb0a0'][i % 4]), [Math.cos(t) * r, .1 + (1 - r) * .04, Math.sin(t) * r], [1, .7, 1])); }
  const folhas = serie(4, i => { const g = em(grupo(), -.42 + i * .07, .12, -.15 + (i % 2) * .1), P = []; for (let k = 0; k < 6; k++) P.push([Math.sin(k * 1.3 + i) * .045, k * .09 + .01, 0]); g.add(tubo(P, .02, cor('#4d9a4a'), 20, 6)); for (let k = 1; k < 6; k++) g.add(bola(.05, cor('#63b257'), [P[k][0] + (k % 2 ? .05 : -.05), P[k][1], 0], [1, .45, .4])); ob.add(g); return g; });
  const px = grupo(), la = cor('#ff6a12', { brilho: .6 }), br = cor('#fff1dc'), nad = cor('#f7a14d'); px.add(bola(.2, la, [0, 0, 0], [1.25, .92, .62]), bola(.1, br, [.02, -.08, .02], [1.5, .6, 1.0])); const rabo = em(grupo(), -.22, 0, 0), fm = (p, m) => { const s = new THREE.Shape(p.map(u => new THREE.Vector2(...u))); return malha(new THREE.ExtrudeGeometry(s, { depth: .018, bevelEnabled: false }), m); }; rabo.add(fm([[0, .02], [-.2, .17], [-.15, 0], [-.2, -.17], [0, -.02]], nad)); px.add(rabo, em(fm([[-.12, 0], [-.05, .15], [.1, .09], [.12, 0]], nad), 0, .15, -.01));
  for (const s of [-1, 1]) px.add(em(grupo(bola(.075, br, [0, 0, 0]), bola(.038, cor('#1a1a20'), [.02, 0, s * .05])), .14, .05, s * .09)); for (let i = 0; i < 3; i++) px.add(anel(.11, .006, cor('#c9571a'), [-.1 + i * .05, 0, 0], [0, PI / 2, 0])); const boca = anel(.026, .011, cor('#7a2f14'), [.255, -.03, 0], [0, PI / 2, 0]); px.add(boca); ob.add(px);
  const bolhas = serie(5, i => { const b = bola(.026 + i % 3 * .01, cor('#ffffff', { op: .7, liso: true })); ob.add(b); return b; }); G.add(ob, ag, vaso);
  const nota = (txt, c, x, y, z, ry, rz, s = 1) => { const g = grupo(papel(.56, .56, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(0, 0, W, 60); g.fillStyle = '#2b2a30'; g.textAlign = 'center'; g.font = '700 104px Poppins'; txt.split('|').forEach((l, i, L) => g.fillText(l, W / 2, H * .6 + (i - (L.length - 1) / 2) * 112, W * .9)); })); em(g, x, y, z); g.rotation.set(0, ry, rz); g.scale.setScalar(s); g.userData.s = s; return g; };
  const notas = [nota('quem|sou eu?', '#ffe15a', -.98, 1.36, -.2, .12, .1, 1.05), nota('não|esquecer', '#ff9bb0', .98, 1.3, -.2, -.12, -.08, 1.05), nota('esquecer|o quê?', '#a6e08c', .52, .52, .74, .5, -.1, .9), nota('boleto!', '#8fd0f2', -.56, .4, .74, -.45, .09, .86)]; G.add(...notas);
  G.userData.upd = (t, susto) => { const w = t * 1.5; if (susto < .5) { em(px, Math.cos(w) * .36, .46 + Math.sin(t * 2.1) * .06, Math.sin(w) * .26); px.rotation.y = -w - PI / 2; } else { em(px, 0, .5 + Math.sin(t * 5) * .012, .3); px.rotation.y = -PI / 2 + .55; } boca.scale.setScalar(susto > .5 ? 1.9 : 1); rabo.rotation.y = Math.sin(t * 11) * .5; folhas.forEach((f, i) => { f.rotation.z = Math.sin(t * 1.6 + i) * .1; }); bolhas.forEach((b, i) => { const k = (t * .45 + i * .23) % 1; em(b, .25 + Math.sin(t * 4 + i) * .04, .2 + k * .58, .1 + i * .02); }); };
  return { G, ob, notas, vaso, ag };
}

// ---------- barriga: roda de hamster com correia
export function roda() {
  const G = grupo(), a = aco(), f = ferro(), o = ouro(), gira = em(grupo(), 0, .98, 0), n = 26; for (const z of [-.22, .22]) gira.add(anel(.74, .028, a, [0, 0, z])); for (let i = 0; i < n; i++) { const q = i / n * T; gira.add(viga([Math.cos(q) * .74, Math.sin(q) * .74, -.22], [Math.cos(q) * .74, Math.sin(q) * .74, .22], .026, a)); } for (let i = 0; i < 6; i++) { const q = i / 6 * T; gira.add(viga([0, 0, -.23], [Math.cos(q) * .73, Math.sin(q) * .73, -.23], .03, a)); } gira.add(cil(.09, .14, o, [0, 0, -.26], [PI / 2, 0, 0]));
  G.add(gira, viga([0, .98, -.34], [-.5, .06, -.34], .06, f), viga([0, .98, -.34], [.5, .06, -.34], .06, f), macia(1.3, .09, .85, .04, cor('#9a6238'), [0, .04, -.02]));
  const p1 = engren(.24, 16, .045, .07, o, 4, .04, .12), p2 = engren(.17, 12, .04, .07, cor('#c46a4a'), 3, .03, .09); p1.rotation.y = p2.rotation.y = 0; em(p1, .92, 1.62, -.4); em(p2, .92, 1.21, -.4); G.add(p1, p2, anel(.09, .012, f, [0, .98, -.4]), viga([0, 1.07, -.42], [.9, 1.8, -.42], .016, f), viga([.02, .89, -.42], [.98, 1.42, -.42], .016, f));
  // hamster atleta
  const h = em(grupo(), 0, .5, 0), pl = cor('#d99a56'), br = cor('#fbeed8'), ro = cor('#ee9a94'), cp = grupo(); cp.add(bola(.25, pl, [0, 0, 0], [1.2, .92, .88]), bola(.17, br, [.03, -.09, .06], [1.3, .7, .9])); const cb = em(grupo(bola(.2, pl, [0, 0, 0], [1, .95, .95]), bola(.1, br, [.11, -.07, .05], [1, .8, 1]), bola(.025, ro, [.205, -.02, .02]), bola(.032, cor('#1a1a20', { brilho: 1 }), [.13, .06, .145]), bola(.032, cor('#1a1a20', { brilho: 1 }), [.13, .06, -.145]), anel(.19, .03, cor('#e0472f'), [-.01, .08, 0], [PI / 2, .25, 0])), .28, .13, 0); for (const s of [-1, 1]) cb.add(bola(.07, pl, [-.06, .19, s * .11], [.7, 1, .6]), bola(.045, ro, [-.04, .19, s * .115], [.6, 1, .6])); cp.add(cb, bola(.045, br, [-.31, .04, 0])); h.add(cp);
  const pa = serie(4, i => { const g = em(grupo(capsula([0, 0, 0], [.02, -.14, 0], .038, pl, .03), bola(.042, ro, [.05, -.15, 0], [1.4, .6, .9])), i < 2 ? .15 : -.16, -.12, i % 2 ? .12 : -.12); h.add(g); return g; });
  const gotas = serie(3, i => { const b = bola(.022, cor('#8fd3f0', { liso: true })); h.add(b); return b; });
  const placa = (txt, c, x, y, rz) => { const g = grupo(macia(.82, .3, .06, .05, cor(c)), em(papel(.78, .26, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 122px Poppins'; g.fillText(txt, W / 2, H * .74, W * .92); }), 0, 0, .035)); em(g, x, y, .52); g.rotation.z = rz; return g; };
  const placas = [placa('pensa', '#3d7fc4', -.74, 1.72, .1), placa('faz', '#d9502f', .74, 1.72, -.1), placa('confere', '#3c9a55', .76, .26, .08), placa('repete', '#8a55b5', -.76, .26, -.08)]; G.add(...placas, h);
  G.userData.upd = (t, v) => { const w = t * 5 * v; gira.rotation.z = w; p1.rotation.z = -w * 1.4; p2.rotation.z = w * 1.9; cp.position.y = Math.abs(Math.sin(t * 13)) * .035; cp.rotation.z = Math.sin(t * 13) * .05; pa.forEach((p, i) => { p.rotation.z = Math.sin(t * 13 + [0, PI, PI * .8, PI * 1.8][i]) * .9; }); gotas.forEach((b, i) => { const k = (t * 1.6 + i / 3) % 1; em(b, .2 - k * .45, .38 + Math.sin(k * PI) * .14 - k * .1, .12 - i * .06); b.visible = v > 0; }); };
  return { G, placas, h };
}

// ---------- ferramentas na ponta dos braços
export const lupa = () => { const G = grupo(anel(.52, .075, ouro(), [0, -.95, 0]), capsula([0, -.02, 0], [0, -.45, 0], .085, cor('#8a4f2c')), cil(.1, .1, ouro(), [0, -.46, 0])), v = cil(.5, .03, cor('#cfeaf2', { op: .35, brilho: 1 }), [0, -.95, 0], [PI / 2, 0, 0], 44); v.castShadow = false; G.add(v, ...serie(3, i => viga([-.25 + i * .13, -1.12 + i * .08, .03], [-.05 + i * .13, -.84 + i * .08, .03], .016, cor('#ffffff', { liso: true })))); return G; };
export const seta = () => { const s = new THREE.Shape([[0, 0], [0, -1.15], [.27, -.9], [.45, -1.3], [.64, -1.21], [.46, -.82], [.82, -.8]].map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }); const m = malha(g, cor('#ffffff', { brilho: .3 })); m.rotation.z = PI + .42; m.position.set(.7, -1.42, 0); m.scale.setScalar(1.15); return grupo(m, capsula([0, 0, 0], [0, -.4, 0], .07, ferro())); };
export function envelope() { const G = grupo(macia(1.0, .66, .07, .03, cor('#fff6e0'), [0, 0, 0])), l = cor('#26303a'); G.add(viga([-.48, .3, .045], [0, -.06, .045], .02, l), viga([.48, .3, .045], [0, -.06, .045], .02, l), viga([-.48, -.3, .045], [-.12, .02, .045], .014, l), viga([.48, -.3, .045], [.12, .02, .045], .014, l), cil(.09, .04, cor('#d9402c', { brilho: .6 }), [0, -.06, .06], [PI / 2, 0, 0])); const asas = [-1, 1].map(s => { const w = em(grupo(), s * .5, .12, -.02); for (let i = 0; i < 3; i++) w.add(capsula([0, -i * .1, 0], [s * (.5 - i * .1), .2 - i * .12, 0], .055, cor('#ffffff'), .035)); G.add(w); return w; }); G.userData.asas = asas; return G; }

// ---------- lápis que desenha
export function lapis() { const G = grupo(), am = cor('#f2b632', { brilho: .3 }), n = 6; G.add(malha(new THREE.ConeGeometry(.05, .13, 12), cor('#23262e'), [0, .065, 0], [PI, 0, 0]), malha(new THREE.CylinderGeometry(.14, .05, .26, 12), cor('#eac79a'), [0, .26, 0]), malha(new THREE.CylinderGeometry(.14, .14, 1.9, n), am, [0, 1.34, 0]), cil(.148, .16, aco(), [0, 2.36, 0]), cil(.14, .2, cor('#ee8f95'), [0, 2.54, 0])); return G; }
