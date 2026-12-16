// ESTILO 02 · CORTE DE ENGENHARIA: materiais, peças técnicas, desenho 2D da prancha e o laço do filme.
// O projeto só escreve maquinas.js (peças do tema) e quadros.js (lista de cenas). Skill: corte-engenharia.
import { THREE, cor, caixa, cil, malha, muitos, perfil, pintada, acaso, mix, lim, suave, desenha, tecnico } from './motor.js';
export * from './motor.js';
tecnico();
export const PI = Math.PI, serie = (n, f) => Array.from({ length: n }, (_, i) => f(i)), em = (o, x, y, z) => { o.position.set(x, y, z); return o; };
export const grupo = (...L) => { const g = new THREE.Group(); L = L.flat(9); if (L.length) g.add(...L); return g; };
export const solta = k => 1 - Math.pow(1 - lim(k), 3); // chega freando: peça que encaixa, barra que cresce
const m_ = (h, b = 0, o = {}) => cor(h, { brilho: b, mancha: .35, ...o });

// ---------- 1. MATERIAIS (cor chapada + brilho de metal; corte = vermelho-óxido, sempre) ----------
export const T = { aco: m_('#cfd5da', .8), acoE: m_('#98a2ab', .7), graf: m_('#4b545d', .4), preto: m_('#2b3138', .3), cobre: m_('#d0834a', .9), latao: m_('#d3ab52', .9), ouro: m_('#e0bb5e', .9), pcb: m_('#2f7560', .2), pcbE: m_('#245548', .2), fria: m_('#3f93c9', .5), quente: m_('#d8502d', .5), corte: m_('#cf5f3f', 0, { dois: true }), conc: m_('#dedacf'), concE: m_('#bfbbb0'), amar: m_('#e3b23a', .3), branco: m_('#f4f2ec', .3), si: m_('#6f7fa8', 1), verde: m_('#5fa878', .3), vidro: cor('#9fd0e6', { op: .22, brilho: 1 }), madeira: m_('#b98a5c'), luz: m_('#63d6a0', 1) };

// ---------- 2. PEÇAS ----------
const B = new THREE.BoxGeometry(1, 1, 1), CY = new THREE.CylinderGeometry(1, 1, 1, 18);
// centenas de miudezas numa chamada só: blocos [x,y,z,larg,alt,prof] · pinos [x,y,z,raio,compr]
export const blocos = (m, L) => muitos(B, m, L, (q, x) => { q.position.set(x[0], x[1], x[2]); q.scale.set(x[3], x[4], x[5]); });
export const pinos = (m, L, eixo = 'y') => muitos(CY, m, L, (q, x) => { q.position.set(x[0], x[1], x[2]); q.scale.set(x[3], x[4], x[3]); if (eixo === 'z') q.rotation.x = PI / 2; if (eixo === 'x') q.rotation.z = PI / 2; });
// engrenagem no eixo z: r = raio primitivo, n = dentes, w = largura. Par que engrena: mesmo 2r/n, distância entre eixos = r1 + r2, giro2 = -giro1 * n1 / n2
export function dente(r, n, w, m, furos = 5) {
  const md = 2 * r / n, p = []; for (let i = 0; i < n; i++) for (const [a, q] of [[0, -1.15], [.14, -1.1], [.27, .25], [.36, .95], [.54, .95], [.63, .25], [.76, -1.1]]) { const b = (i + a) / n * 2 * PI, R = r + q * md; p.push([R * Math.cos(b), R * Math.sin(b)]); }
  const H = [[0, 0, r * .16]]; for (let i = 0; i < furos; i++) { const b = i / furos * 2 * PI; H.push([r * .52 * Math.cos(b), r * .52 * Math.sin(b), r * .17]); }
  const c = cil(r * .26, w * 1.5, T.acoE), e = cil(r * .13, w * 2.4, T.aco); c.rotation.x = e.rotation.x = PI / 2; return grupo(perfil(p, w, m, H), c, e);
}
// corpo de revolução aberto para a câmera: pts = perfil FECHADO da parede [raio, y]; as duas faces do corte saem em vermelho
export function casca(pts, m, a0 = 1.15, len = 4.1, seg = 48) {
  const v = [...pts, pts[0]].map(p => new THREE.Vector2(...p)), G = grupo(malha(new THREE.LatheGeometry(v, seg, a0, len), m));
  for (const a of [a0, a0 + len]) { const f = malha(new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p)))), T.corte); f.rotation.y = a - PI / 2; G.add(f); } return G;
}
// caixa de parede grossa sem a frente, com a borda do corte em vermelho
export function cofre(w, h, d, e, m) {
  const c = T.corte, k = .012; return grupo(caixa(w, h, e, m, [0, h / 2, -d / 2 + e / 2]), caixa(e, h, d, m, [-w / 2 + e / 2, h / 2, 0]), caixa(e, h, d, m, [w / 2 - e / 2, h / 2, 0]), caixa(w, e, d, m, [0, e / 2, 0]), caixa(w, e, d, m, [0, h - e / 2, 0]),
    caixa(e, h, k, c, [-w / 2 + e / 2, h / 2, d / 2 + k / 2]), caixa(e, h, k, c, [w / 2 - e / 2, h / 2, d / 2 + k / 2]), caixa(w, e, k, c, [0, e / 2, d / 2 + k / 2]), caixa(w, e, k, c, [0, h - e / 2, d / 2 + k / 2]));
}
// texto ou desenho 2D colado numa peça: f(contexto, largura, altura)
export function placa(w, h, f, px = 256) { return malha(new THREE.PlaneGeometry(w, h), cor('#ffffff', { tex: pintada(Math.round(w * px), Math.round(h * px), f), mancha: .2, quina: 0 })); }
// componentes espalhados numa placa eletrônica: w x d, altura y, n peças, semente s, livre = [[x,z,w,d]] onde não pode cair nada
export function miudos(w, d, y, n, s, livre = []) {
  const r = acaso(s), C = [], K = [], O = [], Q = []; for (let i = 0; i < n; i++) { const x = (r() - .5) * w, z = (r() - .5) * d; if (livre.some(([a, b, c, e]) => Math.abs(x - a) < c / 2 + .03 && Math.abs(z - b) < e / 2 + .03)) continue; const q = r(); if (q < .5) C.push([x, y + .012, z, .03 + r() * .03, .025, .02 + r() * .02]); else if (q < .72) K.push([x, y + .02, z, .07 + r() * .07, .04, .06 + r() * .06]); else if (q < .88) Q.push([x, y + .04, z, .025 + r() * .015, .08]); else O.push([x, y + .012, z, .05, .025, .012]); }
  return [[T.branco, C], [T.preto, K], [T.ouro, O]].filter(q => q[1].length).map(q => blocos(...q)).concat(Q.length ? pinos(T.aco, Q) : []);
}
export function ventoinha(r, m = T.graf, n = 7) { const G = grupo(); for (let i = 0; i < n; i++) { const p = caixa(r * .78, .012, r * .34, m, [r * .5, 0, 0]); p.rotation.x = .5; const g = grupo(p); g.rotation.y = i / n * 2 * PI; G.add(g); } G.add(cil(r * .2, .07, T.acoE)); return G; }
export const anel = (r, e, m) => { const o = malha(new THREE.TorusGeometry(r, e, 8, 40), m); o.rotation.x = PI / 2; return o; };
// bobina de fio: tubo em hélice no eixo y
export function bobina(r, h, voltas, fio, m) { const P = serie(voltas * 14 + 1, i => { const a = i / 14 * 2 * PI; return new THREE.Vector3(r * Math.cos(a), i / (voltas * 14) * h, r * Math.sin(a)); }); return malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), voltas * 14, fio, 7), m); }

// ---------- 3. CLIMAS: [fundo, traço, tom da luz, textos claros?, cor de destaque] ----------
const VER = '#c8401f';
export const CLIMA = { papel: ['#ece9df', '#15181c', '#ffffff', 0, VER], frio: ['#dfe6ea', '#14191f', '#f4faff', 0, VER], grafite: ['#262b31', '#0d0f12', '#e8ecf5', 1, '#ffb14a'], brasa: ['#4a1c12', '#0d0f12', '#ffd9c4', 1, '#ff8a4a'], planta: ['#123a5c', '#e6f1f8', '#dcecf8', 1, '#ffd15c'], quente: ['#f0e3cb', '#1b1714', '#fff6e6', 0, VER], tarde: ['#e8c79a', '#1d1512', '#ffe2bd', 0, VER], noite: ['#1b2740', '#0b0e16', '#8d9ccb', 1, '#ffb14a'] };
const CC = Object.fromEntries(Object.entries(CLIMA).map(([k, c]) => [k, c.slice(0, 3).map(h => new THREE.Color(h))]));

// ---------- 4. FILME: cenas = [{nome, clima, vira: {clima, t}, sol: [x,y,z], peca: {G}, desenho: [[grupo, atraso]], cam(k, x), anda(x, k), textos(d, x)}] ----------
export const pol = (r, az, el, a) => [[a[0] + r * Math.sin(az) * Math.cos(el), a[1] + r * Math.sin(el), a[2] + r * Math.cos(az) * Math.cos(el)], a]; // câmera: distância, giro, altura, alvo
export async function tempos() {
  const F = await (await fetch('/projeto/filme.json')).json(), n_ = s => s.toLowerCase().replace(/[^a-zà-ú0-9-]/g, '');
  const W = (i, w, n = 0) => { const p = F.palavras.filter(q => q.start >= F.cenas[i].ini - .05 && q.start < F.cenas[i].fim && n_(q.word) === n_(w))[n]; if (!p) throw Error(`palavra não achada na fala ${i + 1}: ${w}`); return p.start; };
  return { F, W };
}
export function filme(M, F, CN, { area = 9, fov = 30 } = {}) {
  const C = F.cenas, P = F.palavras, S = new THREE.Scene(), sol = M.luz(S, { area, tam: 4096, sombra: .58 }); M.cam.far = 120; if (CN.length !== C.length) throw Error(`${CN.length} cenas para ${C.length} falas`);
  const UN = [...new Set(CN.map(c => c.peca))]; UN.forEach(o => S.add(o.G)); const visto = new Set(), ds = [];
  CN.forEach((c, i) => { if (visto.has(c.peca)) return; visto.add(c.peca); for (const [g, a = -.1] of c.desenho || [[c.peca.G]]) ds.push(desenha(g, C[i].ini + a, .85, .6)); });
  const leg = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[i + 1], j = b && (a.word + b.word).length < 12 && b.start - a.end < .12 && !/[.,:?!]$/.test(a.word); leg.push({ t: j ? a.word + ' ' + b.word : a.word, a: a.start, b: j ? b.end : a.end }); if (j) i++; } leg.forEach((l, i) => { const n = leg[i + 1]; if (n && n.a - l.b < .4) l.b = n.a; l.t = l.t.replace(/[.,:]$/, ''); });
  const v = new THREE.Vector3(), proj = p => { v.set(...p).project(M.cam); return [(v.x * .5 + .5) * 1080, (.5 - v.y * .5) * 1920]; };
  S.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); M.olha([0, 6, 30], [0, 2, 0], fov); UN.forEach(o => { UN.forEach(q => { q.G.visible = q === o; }); M.quadro(S, ''); M.quadro(S, ''); }); // aquece a placa de vídeo
  function quadro(x) {
    x = Math.min(x, F.dur - 1e-3); let i = C.findIndex(c => x < c.fim); if (i < 0) i = C.length - 1; const c = CN[i], ini = C[i].ini, fim = C[i].fim, k = lim((x - ini) / (fim - ini)); ds.forEach(d => d.em(x)); UN.forEach(o => { o.G.visible = o === c.peca; });
    // mergulho: sai acelerando para dentro da peça, a próxima chega freando
    const a = c.cam(k, x), sai = i < C.length - 1 && !c.semMergulho ? suave((x - fim + .3) / .3) : 0, che = i ? 1 - solta((x - ini) / .55) : 0, z = 1 - sai * .55 + che * .5; M.olha(a[0].map((p, n) => a[1][n] + (p - a[1][n]) * z), a[1], fov); M.cam.near = 1; M.cam.updateProjectionMatrix(); M.cam.updateMatrixWorld();
    const de = c.sol || [-7, 12, 8]; sol.target.position.set(...a[1]); sol.position.set(...de.map((q, n) => a[1][n] + q)); if (c.anda) c.anda(x, k);
    const kv = c.vira ? suave((x - c.vira.t + .25) / .5) : 0, nm = c.clima || 'papel', [fu, ti, to] = CC[nm].map((q, n) => kv ? q.clone().lerp(CC[c.vira.clima][n], kv) : q.clone()); M.pos.uniforms.tinta.value.copy(ti);
    const cl = CLIMA[kv > .5 ? c.vira.clima : nm], esc = cl[3], l = leg.find(l => x >= l.a - .03 && x < l.b);
    const pinta = g => { const d = prancha(g, { x, i, ini, fim, nome: c.nome, TI: esc ? '#f3f6f8' : '#15181c', DS: cl[4], FU: '#' + fu.getHexString(), proj }); d.margem(); if (c.textos) c.textos(d, x, k); if (l) d.legenda(l.t, esc); };
    return M.quadro(S, '', { traco: .95, fundo: fu.getHex(), tom: to, pinta });
  }
  return { dur: F.dur, tempos: C.map(c => (c.ini + c.fim) / 2 + .6), quadro };
}

// ---------- 5. PRANCHA 2D: tudo em pixels de 1080 x 1920, por cima do 3D ----------
export const mundo = (o, x = 0, y = 0, z = 0) => { o.updateWorldMatrix(true, false); const p = new THREE.Vector3(x, y, z).applyMatrix4(o.matrixWorld); return [p.x, p.y, p.z]; }; // ponto preso à peça, mesmo girando
function prancha(g, { x, i, ini, fim, nome, TI, DS, FU, proj }) {
  g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const fo = (s, p = 400) => { g.font = `${p} ${s}px Bahnschrift`; }, apag = (a, b = 99) => lim((x - a) / .3) * (1 - lim((x - b) / .2));
  const contorno = (s, X, Y, e = 9) => { g.lineWidth = e; g.strokeStyle = FU; g.strokeText(s, X, Y); g.fillStyle = TI; g.fillText(s, X, Y); };
  return {
    g, x, TI, DS, FU, fo, apag, contorno, proj, VER,
    margem() { g.save(); g.globalAlpha = .75; g.strokeStyle = g.fillStyle = TI; g.lineWidth = 2; g.strokeRect(34, 34, 1012, 1852); g.lineWidth = 1; g.strokeRect(58, 58, 964, 1804); fo(18); g.textAlign = 'center'; for (let n = 0; n < 6; n++) { const X = 58 + 964 / 6 * (n + .5); g.fillText(n + 1, X, 53); g.fillText(n + 1, X, 1880); } for (let n = 0; n < 10; n++) { const Y = 58 + 180.4 * (n + .5); g.fillText('ABCDEFGHIJ'[n], 46, Y + 6); g.fillText('ABCDEFGHIJ'[n], 1034, Y + 6); } g.textAlign = 'left'; fo(26); g.fillText(`DETALHE ${i + 1}  ·  ${nome}`, 84, 104); g.beginPath(); g.moveTo(84, 118); g.lineTo(84 + 420 * lim((x - ini) / .5), 118); g.stroke(); g.restore(); },
    tit(s, a, b = fim, c = TI, sz = 118, y = 262) { const k = apag(a, b - .2); if (k <= 0) return; g.save(); g.globalAlpha = k; fo(sz, 700); g.textAlign = 'left'; g.fillStyle = c; g.beginPath(); g.rect(60, y - sz, 980 * suave(k), sz * 1.4); g.clip(); g.lineWidth = 12; g.strokeStyle = FU; g.strokeText(s, 84, y, 910); g.fillText(s, 84, y, 910); g.restore(); },
    sub(s, a, b = fim, y = 322, sz = 42) { const k = apag(a, b - .2); if (k <= 0) return; g.save(); g.globalAlpha = k * .9; fo(sz); g.textAlign = 'left'; g.fillStyle = TI; g.fillText(s, 86, y, 900); g.restore(); },
    // linha de chamada: ponto 3D -> cotovelo -> nome em (X, Y). d = 1 nome na margem esquerda, -1 na direita
    cha(p, X, Y, s, a, d, b = fim, sz = 38) { const k = apag(a, b - .2); if (k <= 0) return; const [px, py] = proj(p), kk = suave(k); fo(sz, 600); const w = g.measureText(s).width, xi = X + d * w; g.save(); g.globalAlpha = Math.min(1, k * 2); g.strokeStyle = TI; g.lineWidth = 2.5; g.fillStyle = DS; g.beginPath(); g.arc(px, py, 7, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(px, py); g.lineTo(mix(px, xi, kk), mix(py, Y, kk)); if (k > .6) g.lineTo(mix(xi, X, lim((k - .6) / .4)), Y); g.stroke(); if (k > .5) { g.globalAlpha = lim((k - .5) * 2); g.textAlign = d > 0 ? 'left' : 'right'; contorno(s, X, Y - 10); } g.restore(); },
    // cota vertical entre dois pontos 3D, afastada dx pixels
    cot(p, q, s, a, dx) { const k = apag(a, fim - .2); if (k <= 0) return; let [x1, y1] = proj(p), [x2, y2] = proj(q); x1 += dx; x2 += dx; const ax = mix(x1, x2, suave(k)), ay = mix(y1, y2, suave(k)), an = Math.atan2(y2 - y1, x2 - x1); g.save(); g.strokeStyle = g.fillStyle = TI; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(ax, ay); g.stroke(); for (const [X, Y, r] of [[x1, y1, an], [ax, ay, an + PI]]) { g.save(); g.translate(X, Y); g.rotate(r); g.beginPath(); g.moveTo(0, 0); g.lineTo(20, -6); g.lineTo(20, 6); g.fill(); g.restore(); } g.translate(mix(x1, x2, .28), mix(y1, y2, .28)); g.rotate(-PI / 2); fo(36, 600); g.textAlign = 'center'; contorno(s, 0, -12); g.restore(); },
    // barras de comparação: L = [[nome, valor 0..1, texto, cor, t]]
    barras(L, fonte, a, b = fim) { const k = apag(a, b - .08); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = FU; g.fillRect(60, 130, 960, 70 + L.length * 156); g.textAlign = 'left'; L.forEach(([n, v, t, c, ta], j) => { const Y = 196 + j * 156; fo(40, 600); g.fillStyle = TI; g.fillText(n, 84, Y); g.fillStyle = c; g.fillRect(84, Y + 18, 800 * v * solta((x - ta) / .8), 62); fo(46, 700); g.fillStyle = '#fff'; if (x > ta + .4) g.fillText(t, 104, Y + 66); }); fo(30); g.fillStyle = TI; g.fillText(fonte, 84, 162 + L.length * 156); g.restore(); },
    carimbo(a, quem = '@well.free', nome = 'Well Machado') { const k = suave((x - a + .1) / .5); if (k <= 0) return; g.save(); g.globalAlpha = k; const X = 84, Y = 1440, w = 912, h = 190; g.fillStyle = FU; g.fillRect(X, Y, w, h); g.strokeStyle = TI; g.lineWidth = 4; g.strokeRect(X, Y, w, h); g.lineWidth = 2; g.beginPath(); g.moveTo(X + 620, Y); g.lineTo(X + 620, Y + h); g.moveTo(X + 620, Y + 95); g.lineTo(X + w, Y + 95); g.stroke(); g.fillStyle = DS; g.textAlign = 'left'; fo(92, 700); g.fillText(quem, X + 34, Y + 128, 560); g.fillStyle = TI; fo(24); g.fillText('DESENHO', X + 636, Y + 30); g.fillText('PRÓXIMA FOLHA', X + 636, Y + 125); fo(40, 600); g.fillText(nome, X + 636, Y + 76, 270); g.fillText('amanhã', X + 636, Y + 172); g.restore(); },
    legenda(s, esc) { fo(84, 700); g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = esc ? '#0e1318' : '#f6f4ee'; g.strokeText(s, 540, 1372); g.fillStyle = esc ? '#ffffff' : '#15181c'; g.fillText(s, 540, 1372); },
  };
}
