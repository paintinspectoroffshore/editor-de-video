// Legenda: palavra atual em negrito branco, passadas em cinza fino, palavra-chave na caixa azul de seleção.
import { prog, ease, mix } from '../lib/tempo.js';
export const limpa = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9%]/g, '');

// trocas: [["noventa e nove por cento", "99%"]] junta palavras faladas num texto curto de tela
const med = document.createElement('canvas').getContext('2d');
export function montarLegenda(palavras, { destaques = [], trocas = [] }, T) {
  const W = palavras.map(p => ({ w: p.word, a: p.start, b: p.end }));
  for (const [de, para] of trocas) {
    const k = de.split(/\s+/).map(limpa);
    for (let i = 0; i + k.length <= W.length; i++) if (k.every((x, j) => limpa(W[i + j].w) === x)) {
      const u = W[i + k.length - 1], fim = (u.w.match(/[.,?!:]$/) || [''])[0]; W.splice(i, k.length, { w: para + fim, a: W[i].a, b: u.b });
    }
  }
  const D = new Set(destaques.map(limpa)), M = T.legenda, blocos = []; let b = null;
  const novo = p => { b = { linhas: [[]], a: p.a, b: p.b }; blocos.push(b); };
  for (const p of W) {
    p.chave = D.has(limpa(p.w)); if (!b) novo(p);
    let L = b.linhas[b.linhas.length - 1]; if (p.a - b.b > M.pausaQuebra || b.linhas.flat().length >= M.maxPalavras) { novo(p); L = b.linhas[0]; }
    med.font = `${M.pesoAtual} ${M.tamanho}px ${M.fonte}`; const n = L.reduce((s, q) => s + med.measureText(q.w).width * .95 + 17, 0) + med.measureText(p.w).width;
    if (L.length && n > M.maxLargura) { if (b.linhas.length < M.maxLinhas) { L = []; b.linhas.push(L); } else { novo(p); L = b.linhas[0]; } }
    L.push(p); b.b = p.b;
    if (/[.?!:]$/.test(p.w) || (/,$/.test(p.w) && (b.linhas.length > 1 || n > 300))) b = null;
  }
  blocos.forEach((k, i) => { const prox = blocos[i + 1]; k.fim = Math.min(prox ? prox.a - .035 : 1e9, k.b + .9); });
  return blocos;
}

export function desenharLegenda(g, blocos, t0, T, AN) {
  const A = AN.legenda, M = T.legenda, C = M.caixa, t = t0 + A.adianta, B = blocos.find(k => t >= k.a && t < k.fim + A.sai); if (!B) return;
  const atual = B.linhas.flat().filter(p => p.a <= t).length - 1; if (atual < 0) return;
  g.save(); g.globalAlpha *= 1 - prog(t, B.fim, A.sai); g.textAlign = 'left'; g.letterSpacing = M.letra || '-0.4px'; let k = 0;
  const F = f => `${f ? M.pesoAtual : M.pesoPassado} ${M.tamanho}px ${M.fonte}`;
  B.linhas.forEach((L, li) => {
    const vis = []; for (const p of L) { if (k <= atual) vis.push({ p, forte: k === atual || p.chave }); k++; } if (!vis.length) return;
    for (const m of vis) { g.font = F(m.forte); m.w = g.measureText(m.p.w).width; m.c = m.p.chave ? C.padX : 0; }
    const esp = M.espaco || 17, W = vis.reduce((s, m) => s + m.w + m.c * 2, 0) + esp * (vis.length - 1), y = M.baseline1 + li * M.entrelinha; let x = 540 - W / 2;
    for (const m of vis) {
      const { p } = m, dt = t - p.a, e = prog(dt, 0, A.entra); x += m.c;
      const X0 = x - C.padX, X1 = x + m.w + C.padX, Y0 = y + C.topo, Y1 = Y0 + C.altura, mx = (X0 + X1) / 2;
      if (p.chave) { // o contorno cresce do meio para as pontas e depois sobe os lados
        const q = ease.sai(prog(dt, A.caixaAtraso, A.caixa)), w = prog(q, 0, .7), h = prog(q, .7, .3);
        if (w > 0) {
          if (q >= 1) { g.fillStyle = T.cor.selecaoFundo; g.fillRect(X0, Y0, X1 - X0, Y1 - Y0); }
          g.strokeStyle = T.cor.selecao; g.lineWidth = C.traco; g.beginPath();
          for (const Y of [Y0, Y1]) { g.moveTo(mix(mx, X0, w), Y); g.lineTo(mix(mx, X1, w), Y); }
          if (h > 0) { g.moveTo(X0, mix(Y1, Y0, h)); g.lineTo(X0, Y1); g.moveTo(X1, Y0); g.lineTo(X1, mix(Y0, Y1, h)); } g.stroke();
        }
      }
      g.save(); g.font = F(m.forte); g.fillStyle = m.forte ? T.cor.texto : T.cor.textoPassado;
      if (e < 1) { g.globalAlpha *= .25 + .75 * e; g.filter = `blur(${((1 - e) * A.desfoque).toFixed(1)}px)`; }
      g.fillText(p.w, x, y + (1 - e) * A.sobe); g.restore();
      if (p.chave) { // alças nos cantos opostos
        const al = ease.saiForte(prog(dt, A.alcaAtraso, A.alca));
        if (al > 0) for (const [X, Y] of [[X0 - 2, Y0 - 2], [X1 + 2, Y1 + 3]]) {
          g.beginPath(); g.arc(X, Y, C.alcaRaio * al, 0, 7); g.fillStyle = '#fff'; g.fill();
          g.beginPath(); g.arc(X, Y, Math.max(0, C.alcaRaio * al - C.alcaBorda), 0, 7); g.fillStyle = T.cor.selecao; g.fill();
        }
      }
      x += m.w + m.c + esp;
    }
  });
  g.restore();
}
