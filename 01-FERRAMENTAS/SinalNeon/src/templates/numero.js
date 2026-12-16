// TEMPLATE numero: documento/fonte sobe claro, escurece e vira fundo do número gigante que rola.
// params: { ate, de, un, pre, tam, quando (palavra ou s), imagem (print da fonte), titulo, faixa (trecho citado), faixaQuando, y }
export default async function (K, p) {
  const { H, T, E, lim, mix, prog, ease } = K, img = p.imagem ? await K.imagem(p.imagem) : null, q = v => typeof v === 'string' ? K.t(v) : v, a = q(p.quando ?? .35), f = p.faixa ? q(p.faixaQuando ?? a + 1.3) : 1e9, y = p.y || 1105;
  const corpo = (g, x, Y, w) => { // página neutra quando não há print
    g.fillStyle = '#e4e7ea'; g.fillRect(x, Y, w, 62); g.fillStyle = '#c3c9cf'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x + 34 + i * 30, Y + 31, 8, 0, 7); g.fill(); } g.fillRect(x + 180, Y + 20, w * .55, 22);
    g.fillStyle = '#23303d'; g.fillRect(x + 44, Y + 92, w - 88, 320); g.fillStyle = '#1b1f23'; g.font = '700 44px Inter'; g.textAlign = 'left'; g.fillText(p.titulo || '', x + 60, Y + 486);
    g.fillStyle = '#aab0b6'; for (let i = 0; i < 7; i++) g.fillRect(x + 60, Y + 530 + i * 30, (w - 320) * (i % 3 === 2 ? .7 : 1), 9); for (let i = 0; i < 5; i++) g.fillRect(x + w - 200, Y + 530 + i * 30, 130, 9); };
  return {
    poeira: .35, estado() { },
    hud(g, t, _, dur) {
      const z = 1 + .05 * prog(t, a + 1, dur), fim = p.saida ?? 1e3; g.save(); g.translate(540, y); g.scale(z, z); g.translate(-540, -y);
      H.cartao(g, t, p.cartao ?? a - .5, { img, corpo, saida: fim, ...(p.caixa || {}) });
      const [v, vel] = H.contar(t, a, p.de || 0, p.ate, p.dur), o = Math.min(prog(t, a, .12), 1 - prog(t, fim, .2)); H.contador(g, v, vel, 540, y, { tam: p.tam || 250, un: p.un, pre: p.pre, a: o });
      if (p.faixa) { const e = ease.saiForte(prog(t, f, .25)); if (e > 0) { g.save(); g.font = '400 62px Figtree'; const w = g.measureText(p.faixa).width + 44, k = mix(.45, 1, e); g.globalAlpha = o * prog(t, f, .06); g.translate(540, y + 150); g.scale(k, k); g.shadowColor = '#000'; g.shadowBlur = 30; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-w / 2, -48, w, 92, 8); g.fill(); g.shadowBlur = 0; g.fillStyle = '#2b2f33'; g.textAlign = 'center'; g.fillText(p.faixa, 0, 20); g.strokeStyle = '#fff'; g.lineWidth = 5; const l = ease.sai(prog(t, f + .12, .3)) * (w - 60); g.beginPath(); g.moveTo(-w / 2 + 30, 70); g.lineTo(-w / 2 + 30 + l, 70); g.stroke(); g.restore(); } }
      g.restore();
    },
  };
}
