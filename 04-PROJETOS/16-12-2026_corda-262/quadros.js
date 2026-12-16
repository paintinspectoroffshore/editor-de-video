// Filme: 8 bancadas lado a lado na mesma oficina; a câmera viaja de uma para a outra nas trocas de fala
import { THREE, FACHO, mix, lim, suave } from 'cartum/motor.js';
import { b1, b2, b3, b4 } from './bancadas1.js';
import { b5, b6, b7, b8 } from './bancadas2.js';
const PASSO = 30, TR = .34; // distância entre bancadas, duração da viagem
// luz por fala: direção, cor do sol, força da sombra, tom geral, fundo, faixas de janela
const LUZ = [
  { de: [6, 11, 9], sol: '#fff4dc', sombra: .62, tom: '#ffffff', fundo: '#dfedf8', f: .10 },
  { de: [-7, 10, 8], sol: '#ffe9bf', sombra: .62, tom: '#fff6e6', fundo: '#dcefe8', f: .08 },
  { de: [4, 9, 9], sol: '#ffdf9a', sombra: .6, tom: '#fff0d8', fundo: '#8a5f30', f: 0 },
  { de: [-4, 12, 8], sol: '#ffffff', sombra: .66, tom: '#ffffff', fundo: '#7fa08c', f: 0 },
  { de: [-8, 7, 9], sol: '#ffcf7a', sombra: .64, tom: '#fff1dc', fundo: '#6a4022', f: 0 },
  { de: [7, 10, 8], sol: '#cfe0ff', sombra: .6, tom: '#dfe6ff', fundo: '#7c89a9', f: .12 },
  { de: [1.5, 12, 7], sol: '#fff3d0', sombra: .46, tom: '#e8e2ff', fundo: '#2a2740', f: 0 },
  { de: [7, 8, 5], sol: '#ffdfae', sombra: .62, tom: '#fff7ee', fundo: '#f09a5c', f: 0 },
];
export default async function (M) {
  const F = await (await fetch('/projeto/filme.json')).json(), P = F.palavras, C = F.cenas; let i0 = 0;
  const acha = (c, w) => { const n = s => s.toLowerCase().replace(/[^a-zà-ú0-9-]/g, ''), p = P.find(q => q.start >= c.ini - .05 && q.start < c.fim && n(q.word) === n(w)); if (!p) throw Error('palavra não achada: ' + w); return p.start - c.ini; };
  const BB = [b1, b2, b3, b4, b5, b6, b7, b8], S = new THREE.Scene(), sol = M.luz(S, { area: 9, tam: 4096 }), amb = S.children.find(o => o.isAmbientLight), B = [];
  C.forEach((c, i) => { const b = BB[i](w => acha(c, w), F.fimVoz - c.ini); b.G.position.x = i * PASSO; S.add(b.G); B.push(b); });
  // legenda: 1 a 2 palavras curtas por vez, como na referência
  const leg = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[i + 1], junta = b && (a.word + b.word).length < 11 && b.start - a.end < .12 && !/[.,:?!]$/.test(a.word); leg.push({ t: junta ? a.word + ' ' + b.word : a.word, a: a.start, b: junta ? b.end : a.end }); if (junta) i++; } leg.forEach((l, i) => { const n = leg[i + 1]; if (n && n.a - l.b < .35) l.b = n.a; l.t = l.t.replace(/[.,:]$/, ''); });
  const cA = new THREE.Color(), cB = new THREE.Color(), v = new THREE.Vector3(), W = (i, w) => C[i].ini + acha(C[i], w);
  // números e fontes: [cena, início, fim (null = fim da cena), texto, cor, y, tamanho]
  const TX = [[0, W(0, 'duzentas'), null, '262×', '#ffd04a', 400, 230], [0, W(0, 'duzentas') + .3, null, 'tempo de tarefa · METR', '#fff', 492, 50], [1, C[1].ini + .15, null, '2023 · GPT-4', '#fff', 300, 84], [1, W(1, 'quatro'), null, '4 min', '#ffd04a', 470, 170], [2, C[2].ini + .15, null, '2026 · Claude Mythos', '#fff', 270, 74], [2, W(2, 'dezessete'), null, '17 h', '#ffd04a', 440, 180], [2, W(2, 'dezessete') + .25, null, 'estimativa · METR', '#fff', 512, 50], [3, W(3, 'metade'), null, '50%', '#ffd04a', 400, 200], [3, W(3, 'metade') + .2, null, 'de acerto · METR', '#fff', 478, 50], [4, W(4, 'cinco'), null, '5× por ano', '#ffd04a', 340, 140], [4, W(4, 'cinco') + .25, null, 'computação de treino · Epoch AI', '#fff', 418, 50]];
  const limpo = { tom: new THREE.Color() };
  function quadro(T) {
    T = Math.min(T, F.dur - 1e-3); let i = C.findIndex(c => T < c.fim); if (i < 0) i = C.length - 1; const c = C[i], t = T - c.ini, d = c.fim - c.ini;
    // viagem: os últimos TR/2 s de uma fala e os primeiros TR/2 s da seguinte
    let j = i, k = 0; if (i < 7 && c.fim - T < TR / 2) { j = i + 1; k = .5 - (c.fim - T) / TR; } else if (i > 0 && t < TR / 2) { j = i - 1; k = .5 + t / TR; }
    B.forEach((b, n) => { b.G.visible = n === i || n === j; if (b.G.visible) { const q = C[n]; b.upd(Math.max(0, T - q.ini), q.fim - q.ini); } });
    const cam = n => { const q = C[n], r = B[n].cam(lim(T - q.ini, 0, q.fim - q.ini), q.fim - q.ini), x = n * PASSO; return { de: [r.de[0] + x, r.de[1], r.de[2]], para: [r.para[0] + x, ...r.para.slice(1)], fov: r.fov }; };
    // a viagem é um chicote curto: cada bancada cobre a sua metade para não mostrar o vão entre elas
    const K = cam(i); let rastro = 0; if (j !== i) { const e = j > i ? Math.pow(k * 2, 3) : -Math.pow((1 - k) * 2, 3), dx = e * 5.2; K.de[0] += dx; K.para[0] += dx; rastro = Math.abs(e) * 330; }
    M.olha(K.de, K.para, K.fov); const L = LUZ[i]; sol.color.set(L.sol); sol.intensity = (1 - L.sombra) * Math.PI * 1.06; amb.intensity = L.sombra * Math.PI; const ax = K.para[0]; sol.target.position.set(ax, 2, 0); sol.position.set(ax + L.de[0], 2 + L.de[1], L.de[2]); FACHO.value.w = L.f; limpo.tom.set(L.tom);
    const l = leg.find(q => T >= q.a && T < q.b), luzes = B[i].luzes ? B[i].luzes(t) : [];
    const pinta = (g, txt) => {
      g.save(); g.globalCompositeOperation = 'lighter'; for (const [x, y, z, rgb, a] of luzes) if (a) { v.set(x + i * PASSO, y, z).project(M.cam); const X = (v.x + 1) * 540, Y = (1 - v.y) * 960, R = 330, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${rgb},${.5 * a})`); q.addColorStop(.35, `rgba(${rgb},${.18 * a})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); }
      if (i === 0 || i === 5 || i === 7) { const q = g.createLinearGradient(i === 0 ? 1080 : 1000, 0, 200, 1500), cor = i === 5 ? '170,190,255' : '255,214,140'; q.addColorStop(0, `rgba(${cor},.26)`); q.addColorStop(.6, `rgba(${cor},.04)`); q.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); } g.restore();
      if (i === 6) { const q = g.createRadialGradient(540, 930, 330, 540, 930, 1100); q.addColorStop(0, 'rgba(14,10,34,0)'); q.addColorStop(1, 'rgba(14,10,34,.78)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); }
      for (const [n, a, , s, co, y, tam] of TX) if (n === i && T >= a && j === i) { const u = lim((T - a) / .22), e = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); g.save(); g.translate(540, y); g.scale(Math.max(.01, e), Math.max(.01, e)); g.translate(-540, 0); txt(s, 0, tam, co, Math.max(9, tam * .1)); g.restore(); }
    };
    return M.quadro(S, l ? l.t : '', { fundo: L.fundo, tom: limpo.tom, rastro, pinta, traco: 1.35 });
  }
  return { dur: F.dur, tempos: C.map((c, n) => c.ini + (c.fim - c.ini) * [.86, .9, .88, .85, .9, .85, .88, .5][n]), quadro };
}
