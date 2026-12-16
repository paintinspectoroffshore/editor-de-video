// Filme: um único boneco de anatomia; a câmera desce de órgão em órgão e cada peça é riscada a lápis e depois pintada
import { THREE, FACHO, mix, lim, suave, desenha, cor, macia, cil, tubo } from 'cartum/motor.js';
import { estagiario, maquina, aquario, roda, lupa, seta, envelope, lapis, grupo, em, volta, papel, serie, torno, ouro, PI } from './corpo.js';
import { sala, esqueleto, mini, banana, pistas, carteira } from './sala.js';
const TR = .62;
const LUZ = [
  { de: [7, 11, 10], sol: '#fff6e2', sombra: .62, tom: '#ffffff', f: .08 }, { de: [-5, 9, 10], sol: '#ffdc9c', sombra: .58, tom: '#fff0d6', f: 0 },
  { de: [4, 12, 9], sol: '#d8f4ff', sombra: .62, tom: '#dff3fb', f: .05 }, { de: [-6, 12, 10], sol: '#ffffff', sombra: .66, tom: '#ffffff', f: 0 },
  { de: [6, 8, 10], sol: '#ffcf86', sombra: .58, tom: '#ffecc9', f: 0 }, { de: [5, 14, 7], sol: '#fffdf2', sombra: .66, tom: '#fffdf6', f: 0 },
  { de: [-6, 12, 8], sol: '#a9c4ff', sombra: .58, tom: '#8e9fd6', f: .10 }, { de: [8, 9, 9], sol: '#ffe3ae', sombra: .62, tom: '#fff8ea', f: .12 },
].map(l => ({ ...l, sol: new THREE.Color(l.sol), tom: new THREE.Color(l.tom), de: new THREE.Vector3(...l.de) }));
export default async function (M) {
  const F = await (await fetch('/projeto/filme.json')).json(), P = F.palavras, C = F.cenas, n_ = s => s.toLowerCase().replace(/[^a-zà-ú0-9-]/g, '');
  const W = (i, w) => { const p = P.find(q => q.start >= C[i].ini - .05 && q.start < C[i].fim && n_(q.word) === w); if (!p) throw Error('palavra não achada: ' + w); return p.start; };
  const S = new THREE.Scene(), sol = M.luz(S, { area: 11, tam: 4096 }), amb = S.children.find(o => o.isAmbientLight), A = estagiario(), L = sala(); S.add(L, A.G);
  // órgãos
  const mq = em(maquina(), 0, 7.04, .02); mq.scale.setScalar(.9); const aq = aquario(); em(aq.G, 0, 4.5, .05); aq.G.scale.setScalar(1.14); const ro = roda(); em(ro.G, 0, 2.1, .0); ro.G.scale.setScalar(1.03); S.add(mq, aq.G, ro.G);
  const lu = lupa(), se = seta(); A.E.C.add(lu); A.D.C.add(se); se.scale.setScalar(.85); const envs = serie(7, () => { const e = envelope(); S.add(e); return e; });
  const mola = tubo(serie(60, i => [-1.45 - i * .012, .05 + Math.sin(i * .75) * .13, .15 + Math.cos(i * .75) * .13 + i * .012]), .022, cor('#bcc5ce', { brilho: .8 }), 240, 6); A.cab.add(mola);
  // lâmpada sem gênio
  const lamp = grupo(torno([[0, 0], [.3, .02], [.24, .1], [.5, .26], [.56, .4], [.4, .55], [.14, .62], [.1, .7], [0, .74]], ouro()), tubo([[.45, .35, 0], [.75, .38, 0], [.9, .6, 0], [1.05, .66, 0]], .075, ouro(), 24, 10), tubo([[-.46, .5, 0], [-.8, .56, 0], [-.82, .28, 0], [-.48, .24, 0]], .045, ouro(), 24, 8)); em(lamp, -.1, 4.52, .1); lamp.scale.setScalar(1.05); const fum = serie(4, i => { const b = cil(.1, .1, cor('#ffffff'), [0, 0, 0]); b.geometry = new THREE.SphereGeometry(.13 + i * .02, 20, 14); lamp.add(b); return b; }); S.add(lamp);
  // pista, carteira, esqueleto e placa
  const PS = .42, Z0 = 2.3, pi = pistas(Z0, PS), mn = ['#d9603f', '#3d86c2', '#4d9c57'].map((c, i) => { const m = mini(c); m.position.x = (i - 1) * 1.04; pi.add(m); return m; }), bn = [[0, 8], [1, 14]].map(([p, i]) => { const b = em(banana(), (p - 1) * 1.04, .09, Z0 + i * PS); pi.add(b); return b; }); S.add(pi);
  const band = grupo(cil(.025, 1.1, cor('#8d5733'), [0, .55, 0])), pano = papel(.6, .4, (g, w, h) => { g.fillStyle = '#4d9c57'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 50; g.beginPath(); g.moveTo(w * .3, h * .5); g.lineTo(w * .45, h * .72); g.lineTo(w * .74, h * .28); g.stroke(); }); em(pano, .3, .9, 0); band.add(pano); mn[2].add(band); em(band, .28, .4, .05);
  const ca = em(carteira(), 0, 0, 5.2), esq = em(esqueleto(), 4.5, 0, -2.1), pl = grupo(macia(4.6, 1.15, .16, .08, cor('#8d5733')), em(papel(4.3, .9, (g, w, h) => { g.fillStyle = '#f7efdb'; g.fillRect(0, 0, w, h); g.fillStyle = '#26303a'; g.textAlign = 'center'; g.font = '700 170px Poppins'; g.fillText('@well.free', w / 2, h * .74); }, { px: 1024 }), 0, 0, .09)); esq.scale.setScalar(.93); S.add(ca, esq, pl);
  const lp = lapis(); S.add(lp);
  [mq, aq.G, ro.G, lamp].forEach(g => g.traverse(o => { if (o.isMesh) o.receiveShadow = false; })); // dentro do corpo a luz entra cheia: cores vivas
  A.abre(1); // medidas com o corpo aberto
  const ds = [desenha(mq, W(1, 'cabeça') - .05, 1.3, .65, .68), desenha(aq.ob, W(2, 'peito') - .05, 1.2, .6, .66), desenha(lu, W(3, 'braços') - .1, .8, .5), desenha(se, W(3, 'braços') + .1, .8, .5), desenha(ro.G, W(4, 'barriga') - .1, 1.2, .55, .66), desenha(pi, C[5].ini - .15, .95, .6), desenha(ca, C[6].ini - .05, .85, .55), desenha(esq, C[7].ini + .1, 1.1, .6), desenha(A.G, -.42, 1.15, .6, .62)];
  const guia = [[ds[0], 0, 7.9, 1.2], [ds[1], 0, 5.3, 1.25], [ds[4], 0, 3.1, 1.2], [ds[8], .2, 7, 1.9]]; // peças em que o lápis aparece
  const leg = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[i + 1], junta = b && (a.word + b.word).length < 11 && b.start - a.end < .12 && !/[.,:?!]$/.test(a.word); leg.push({ t: junta ? a.word + ' ' + b.word : a.word, a: a.start, b: junta ? b.end : a.end }); if (junta) i++; } leg.forEach((l, i) => { const n = leg[i + 1]; if (n && n.a - l.b < .4) l.b = n.a; l.t = l.t.replace(/[.,:]$/, ''); });
  const g0 = (c, t) => lim((t - C[c].ini) / (C[c].fim - C[c].ini)), K = { de: new THREE.Vector3(), pa: new THREE.Vector3() }, v = new THREE.Vector3(), tAbre = W(0, 'meio') + .05;
  const CAM = [
    t => { const k = suave((t - tAbre + .25) / .8); return [[mix(1.4, .2, k), mix(8.1, 7.2, k), mix(10.2, 16.2, k) - g0(0, t) * .6], [mix(.1, -.35, k), mix(7.35, 5.75, k), 0]]; },
    t => { const k = g0(1, t); return [[mix(-.9, .55, k), mix(8.7, 8.35, k), mix(8.9, 7.9, k)], [-.12, 7.93, 0]]; },
    t => { const k = g0(2, t); return [[mix(.9, -.5, k), mix(5.9, 5.65, k), mix(8.6, 7.7, k)], [0, 5.28, 0]]; },
    t => { const k = g0(3, t); return [[mix(-1.4, 1.4, k), 6.6, mix(17.5, 19.6, k)], [0, 6.0, 0]]; },
    t => { const k = g0(4, t); return [[mix(-.8, .5, k), mix(3.5, 3.3, k), mix(8.5, 7.7, k)], [0, 3.02, 0]]; },
    t => { const k = g0(5, t); return [[mix(-1.2, .5, k), mix(9.0, 8.0, k), mix(17.2, 17.8, k)], [0, .5, mix(6.0, 7.4, k)]]; },
    t => { const k = g0(6, t); return [[mix(1.8, -.6, k), mix(5.6, 5.0, k), mix(16.4, 14.6, k)], [0, mix(4.5, 4.1, k), 4.5]]; },
    t => { const k = suave(g0(7, t) * 1.2); return [[mix(-1.5, 1.2, k), 6.4, mix(19, 22.5, k)], [mix(0, .95, k), mix(5.6, 4.95, k), 0]]; },
  ];
  // [cena, início, texto, cor, y, tamanho, fim]
  const TX = [[0, .25, 'agente de IA', '#fff', 300, 96, tAbre], [0, tAbre + .1, 'por dentro', '#ffd04a', 300, 150], [1, W(1, 'cabeça') + .2, 'modelo', '#ffd04a', 320, 160], [2, W(2, 'memória'), 'memória', '#ffd04a', 320, 160], [3, W(3, 'ferramentas'), 'ferramentas', '#ffd04a', 300, 140], [4, W(4, 'motor'), 'laço', '#ffd04a', 310, 170], [4, W(4, 'motor') + .25, 'fonte: Anthropic', '#fff', 388, 50], [5, W(5, 'cinco'), '5% de erro por passo', '#fff', 250, 80], [5, W(5, 'vinte'), '20 passos', '#ffd04a', 400, 150, W(5, 'uma') - .02], [5, W(5, 'uma'), '36% de acerto', '#ffd04a', 400, 136], [5, W(5, 'uma') + .25, 'exemplo: 0,95 elevado a 20', '#fff', 474, 46]];
  const puxa = [[1, W(1, 'cabeça') + .35, [.55, 8.75, .3], [250, -250]], [2, W(2, 'memória') + .1, [.2, 5.9, .5], [230, -330]], [4, W(4, 'motor') + .1, [0, 3.9, .3], [170, -330]]];
  const corS = new THREE.Color(), corT = new THREE.Color(), dir = new THREE.Vector3(), pisca = t => { const q = (t * .42) % 1; return q > .95 ? Math.abs(q - .975) / .025 : 1; };
  S.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); M.olha([0, 6, 30], [0, 5, 0], 42); M.quadro(S, ''); M.quadro(S, ''); // compila tudo antes: sem quadro piscando colorido
  function quadro(t) {
    t = Math.min(t, F.dur - 1e-3); let i = C.findIndex(c => t < c.fim); if (i < 0) i = 7; const c = C[i];
    // mistura de câmera e de luz: meio segundo em volta da troca
    let j = i, k = 0; if (i < 7 && c.fim - t < TR / 2) { j = i + 1; k = .5 - (c.fim - t) / TR; } else if (i > 0 && t - c.ini < TR / 2) { j = i - 1; k = .5 - (t - c.ini) / TR; } k = suave(k * 1) ; const a = CAM[i](t), b = CAM[j](t), l1 = LUZ[i], l2 = LUZ[j]; K.de.set(...a[0]).lerp(v.set(...b[0]), k); K.pa.set(...a[1]).lerp(v.set(...b[1]), k);
    ds.forEach(d => d.em(t)); const fecha = suave((t - C[7].ini - .15) / .55), abre = volta((t - tAbre) / .5, 1.2) * (t > tAbre ? 1 : 0) * (1 - fecha);
    // rosto pula para fora numa mola; portas do peito e da barriga abrem
    A.pc.position.set(-1.33 - abre * 1.42, abre * .1, .78 + abre * .5); A.pc.rotation.set(0, abre * .28, Math.sin(t * 5) * .05 * abre); A.pc.scale.setScalar(1 - abre * .36); mola.visible = abre > .15; mola.scale.x = 1;
    const espia = suave((t - F.fimVoz - .1) / .35); // tampas de boneco de anatomia: saltam e ficam encostadas no chão, uma de cada lado
    const ta = lim((t - tAbre) / .75) * (1 - fecha), sob = Math.sin(ta * PI) * 1.1, qa = suave(ta); A.pp.position.set(mix(-1.53, -4.75, qa), mix(5.35, 1.18, qa * qa) + sob, mix(.78, .7, qa)); A.pp.rotation.set(-qa * .2, qa * .25, qa * .07); A.pb.position.set(mix(-1.33, 1.95, qa), mix(3.05, 1.12, qa * qa) + sob * .7, mix(.73, -.2, qa)); A.pb.rotation.set(-qa * .2, -qa * .25 - espia * .95, -qa * .06);
    const susto = t > tAbre && t < C[1].ini || i === 5; A.cara(!susto && i !== 6, Math.sin(t * .9) * .7 + (i === 0 ? .2 : .5) * abre, i === 2 || i === 4 ? -.7 : 0, pisca(t));
    // braços
    const at = suave((t - C[3].ini + .1) / .5) * (1 - suave((t - C[4].ini) / .5)), p1 = volta((t - W(3, 'pesquisar')) / .45) * at * (t > W(3, 'pesquisar') ? 1 : 0), p2 = volta((t - W(3, 'clicar')) / .4) * at * (t > W(3, 'clicar') ? 1 : 0), clic = Math.max(0, 1 - Math.abs(t - W(3, 'clicar') - .5) / .12), tchau = suave((t - C[7].ini - .5) / .5);
    A.gE.visible = !lu.visible || i !== 3; A.gD.visible = !se.visible || i !== 3; lu.visible &&= i === 3 || i === 4 && t - C[4].ini < .3; se.visible &&= i === 3 || i === 4 && t - C[4].ini < .3; A.gE.visible = !lu.visible; A.gD.visible = !se.visible;
    A.E.A.rotation.z = -(.14 + at * .3 + p1 * .42); A.E.B.rotation.z = -(.05 + at * .35 + p1 * (1.3 + Math.sin(t * 5) * .14)); A.D.A.rotation.z = .14 + at * .3 + p2 * .42 + tchau * 2.15; A.D.B.rotation.z = .05 + at * .35 + p2 * 1.3 + tchau * (.65 + Math.sin(t * 9) * .32); A.D.B.rotation.x = -clic * .3; A.E.A.rotation.x = A.D.A.rotation.x = Math.sin(t * 2.2) * .03; A.G.position.y = 0;
    envs.forEach((e, q) => { const u = t - W(3, 'mandar') - q * .13, s = lim(u / .25) * (1 - lim((u - 1.5) / .3)); e.visible = u > 0 && s > 0; if (e.visible) { const sg = q % 2 ? 1 : -1; em(e, sg * (.5 + u * (1.1 + q * .16)) + Math.sin(u * 4 + q) * .15, 8.9 + u * (1.5 + (q % 3) * .4) - q * .18, 1.2 + u * .9); e.scale.setScalar(.8 * s); e.rotation.set(0, Math.sin(u * 3 + q) * .4, sg * -.15); e.userData.asas.forEach((z, w) => { z.rotation.z = (w ? 1 : -1) * (.25 + Math.sin(t * 22 + q) * .5); }); } });
    // cabeça: a palavra troca e trava
    const ch = W(1, 'chutar'), fx = W(1, 'palavra') + .12, op = ['muro', 'telhado', 'sofá', 'prédio', 'ônibus']; mq.visible = mq.visible && t < C[7].ini + .7; mq.userData.escreve('no', t < ch ? '' : t >= fx ? 'foguete?' : op[Math.floor((t - ch) / .13) % 5], t >= fx); mq.userData.carro.position.x = t > ch ? Math.sin(Math.floor(t * 8) * 1.7) * .05 * (t < fx ? 1 : 0) : 0;
    // peito
    const lam = t < C[1].ini + .4 && t > tAbre - .1; lamp.visible = lam; lamp.rotation.z = Math.sin(t * 20) * .05 * lim(1 - Math.abs(t - W(0, 'gênio') - .2) * 3); fum.forEach((q, z) => { const u = lim((t - W(0, 'gênio') - z * .12) / 1.1); q.visible = u > 0 && u < 1; em(q, 1.08 + u * .12 + Math.sin(u * 7 + z) * .06, .72 + u * .62, 0); q.scale.setScalar(Math.sin(u * PI) * 1.1 + .01); });
    const na = t > C[2].ini - .3 && t < C[7].ini + .6; aq.G.visible = na; aq.vaso.visible = aq.ag.visible = t > W(2, 'peito') + .75; const bi = W(2, 'bilhete') - .1; aq.G.userData.upd(t, t > bi - .35 && t < C[3].ini + .5 ? 1 : 0); aq.notas.forEach((n, q) => { const u = (t - bi - q * .16) / .22; n.visible = u > 0 && !(q > 1 && i === 4); n.scale.setScalar(n.userData.s * (1 + .45 * (1 - lim(u)))); });
    // barriga
    ro.G.visible = ro.G.visible && t > C[4].ini - .35; const pw = ['pensa', 'faz', 'confere', 'repete'].map(w => W(4, w)); ro.G.userData.upd(t, t > W(4, 'motor') && t < C[7].ini + .4 ? 1 : 0); ro.placas.forEach((q, z) => { const u = t - pw[z], pr = t >= pw[z] && (z === 3 || t < pw[z + 1]); q.visible = u > 0; q.scale.setScalar(volta(u / .3) * (pr || t > pw[3] + .3 ? 1 : .84)); }); if (espia > 0) { ro.h.position.z = .9 * espia; } else ro.h.position.z = 0;
    // pistas
    pi.visible = pi.visible && i === 5 || i === 5 || i === 6 && t - C[6].ini < .12; const q0 = C[5].ini + .75, fimP = W(5, 'três') + .05; mn.forEach((m, q) => { const vel = 20 / (fimP - q0), cai = q < 2 ? q0 + [8, 14][q] / vel : 99, u = Math.min(t, cai, fimP); m.position.z = Z0 + (u - q0) * vel * PS * (t > q0 ? 1 : 0); m.visible = t > q0 - .2; const anda = t > q0 && t < Math.min(cai, fimP); m.userData.anda(t * 13 + q, anda ? 1 : 0); m.rotation.set(0, 0, 0); m.position.y = .09; if (t >= cai) { const z = lim((t - cai) / .42); m.rotation.set(-.35 * z, .25 * z, (q ? -1 : 1) * z * PI / 2 * .98); m.position.y = .09 + Math.sin(z * PI) * .8 + z * .2; m.position.x = (q - 1) * 1.04 + (q ? -1 : 1) * z * .35; m.userData.b.forEach((b, w) => { b.rotation.z = (w ? 1 : -1) * 1.5 * z; }); } else { m.position.x = (q - 1) * 1.04; m.userData.b.forEach(b => { b.rotation.z = 0; }); } if (q === 2 && t > fimP) { m.userData.b.forEach(z => { z.rotation.x = 0; z.rotation.z = 0; }); m.position.y = .09 + Math.abs(Math.sin((t - fimP) * 9)) * .22; } }); band.visible = t > fimP; bn.forEach((z, q) => { const cai = q0 + [8, 14][q] / (20 / (fimP - q0)), u = t - cai; if (u > 0) { const h = Math.min(u, .8); z.position.y = .09 + h * 3.2 - h * h * 4; z.position.x = (q - 1) * 1.04 + (q ? .95 : -1) * h; z.rotation.z = h / .8 * PI * 2; } else { z.position.y = .09; z.position.x = (q - 1) * 1.04; z.rotation.z = 0; } });
    // carteira
    const U = ca.userData, tb = W(6, 'botão'), td = W(6, 'dorme'), noite = i === 6 ? 1 - (j === 5 || j === 7 ? k : 0) : j === 6 ? k : 0, pul = t > tb ? .5 + .5 * Math.sin((t - tb) * 9) : 0; ca.visible = ca.visible && t < C[7].ini + .12; U.tampa.rotation.x = -suave((t - tb + .1) / .35) * 1.75; U.bt.position.y = .34 + pul * .02; const s = lim((t - C[6].ini - .9) / .4) * (.55 + .45 * Math.sin(t * 2.6)) * (t > td ? 1.7 : 1); em(U.bolha, -.50 + s * .10, 2.72 - s * .02, .56 + s * .10); U.bolha.scale.setScalar(Math.max(.01, s * .72)); U.H.position.y = 2.88 + Math.sin(t * 2.6) * .025;
    // final
    esq.visible = esq.visible && t > C[7].ini; const eu = esq.userData; eu.E.A.rotation.z = -.12; eu.D.A.rotation.z = .15 + tchau * 2.1; eu.D.B.rotation.z = tchau * (.7 + Math.sin(t * 9 + 1) * .35); eu.mand.position.y = -.62 - Math.abs(Math.sin(t * 8)) * .06 * tchau; const ps = t - W(7, 'segue') + .25; pl.visible = ps > 0; em(pl, .3, mix(-1.2, .85, volta(ps / .45)), 3.1); pl.rotation.x = -.06;
    // lápis
    lp.visible = false; for (const [d, x, y, z] of guia) { const u = (t - d.t0) / d.a; if (u > 0 && u < 1.12) { lp.visible = true; const h = d.y1 - d.y0, sx = Math.sin(u * 34) * .75 * Math.min(1, u * 6); em(lp, x + sx, d.y1 - h * lim(u * 1.05) + Math.cos(u * 47) * .06, z); lp.rotation.set(.5, 0, -.6 + Math.sin(u * 34) * .1); lp.scale.setScalar(d === ds[8] ? .95 : .62); } }
    M.olha(K.de.toArray(), K.pa.toArray(), 42); sol.color.copy(corS.copy(l1.sol).lerp(l2.sol, k)); const so = mix(l1.sombra, l2.sombra, k); sol.intensity = (1 - so) * PI * 1.06; amb.intensity = so * PI; dir.copy(l1.de).lerp(l2.de, k); sol.target.position.set(0, 4, i === 5 ? 5 : 1); sol.position.copy(sol.target.position).add(dir); FACHO.value.w = mix(l1.f, l2.f, k); corT.copy(l1.tom).lerp(l2.tom, k);
    const l = leg.find(q => t >= q.a && t < q.b);
    const pinta = (g, txt) => {
      const luz = (x, y, z, rgb, al, R) => { v.set(x, y, z).project(M.cam); const X = (v.x + 1) * 540, Y = (1 - v.y) * 960, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${rgb},${al})`); q.addColorStop(.4, `rgba(${rgb},${al * .35})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); };
      if (noite > 0) { const q = g.createRadialGradient(540, 1000, 300, 540, 1000, 1200); q.addColorStop(0, 'rgba(10,14,44,0)'); q.addColorStop(1, `rgba(10,14,44,${.62 * noite})`); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); }
      g.save(); g.globalCompositeOperation = 'lighter'; if (noite > 0 && pul) luz(.98, 2.75, 5.4, '255,50,30', .62 * pul * noite, 520); if (noite > 0) luz(-2.2, 8, 1.2, '255,236,170', .22 * noite, 330);
      if (i === 0 || i === 7) { const q = g.createLinearGradient(1080, 0, 200, 1500); q.addColorStop(0, 'rgba(255,220,150,.22)'); q.addColorStop(.6, 'rgba(255,220,150,.03)'); q.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); } g.restore();
      for (const [n, a, s, co, y, tam, fim] of TX) if (n === i && t >= a && t < (fim || 99) && c.fim - t > .12) { const u = lim((t - a) / .22), e = Math.max(.01, 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2)); g.save(); g.translate(540, y); g.scale(e, e); g.translate(-540, 0); txt(s, 0, tam, co, Math.max(9, tam * .1)); g.restore(); }
    };
    return M.quadro(S, l ? l.t : '', { fundo: 0xcfe0d6, tom: corT, pinta, traco: .82 });
  }
  return { dur: F.dur, tempos: [2.6, W(1, 'palavra') + .4, W(2, 'colado'), W(3, 'mandar') + .75, W(4, 'repete') + .3, W(5, 'três') + .3, W(6, 'dorme') + .45, W(7, 'porque')], quadro };
}
