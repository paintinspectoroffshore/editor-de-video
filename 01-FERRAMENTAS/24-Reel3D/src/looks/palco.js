// LOOK PALCO (Opuscar 67 Dark Keynote): palco quase preto azulado, grade de 1 px, janelas em degraus, varredura de luz, um acento.
// Só LOOK. Cenário, objetos e piadas nascem do tema, no cena_ato*.js do projeto.
export function palco(A, B) {
  const { mix, ss, seg, outCubic, inOut, INI } = A;
  const { O, RGB, TXT, T2, T3, S1, B: BD, PI, T, RR, bola, L, em, brilho, grad } = B;

  // palco quase preto: elevação fria no alto, grade fina de 48 px, vinheta
  function fundo(g, o = {}) {
    const { cx = 540, cy = 620, forca = 1, frio = 1 } = o;
    g.fillStyle = '#07090D'; g.fillRect(-700, -700, 2500, 3400);
    const d = g.createRadialGradient(cx, cy, 0, cx, cy, 1300); d.addColorStop(0, `rgba(40,50,72,${0.78 * forca})`); d.addColorStop(0.45, `rgba(22,28,41,${0.6 * forca})`); d.addColorStop(1, 'rgba(7,9,13,0)'); g.fillStyle = d; g.fillRect(-700, -700, 2500, 3400);
    brilho(g, 860, 1500, 900, '60,96,190', 0.1 * frio);
    for (let n = -14; n < 40; n++) { g.fillStyle = `rgba(255,255,255,${n % 4 ? 0.016 : 0.036})`; g.fillRect(n * 48 + 12, -700, 1, 3400); }
    for (let n = -14; n < 56; n++) { g.fillStyle = `rgba(255,255,255,${n % 4 ? 0.016 : 0.036})`; g.fillRect(-700, n * 48, 2500, 1); }
  }
  function vinheta(g, y0 = 0, h = 1920) { const d = g.createRadialGradient(540, 900, 560, 540, 900, 1240); d.addColorStop(0, 'rgba(0,0,0,0)'); d.addColorStop(1, 'rgba(0,0,0,.62)'); g.fillStyle = d; g.fillRect(0, y0, 1080, h); }
  // janela: superfície em degraus, borda de 1 px, brilho interno no topo, sombra macia
  function janela(g, x, y, w, h, o = {}) {
    const r = o.r ?? 28; g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 60; g.shadowOffsetY = 26; RR(g, x, y, w, h, r, S1); g.restore();
    RR(g, x, y, w, h, r, grad(g, 0, y, 0, y + h, o.alto || '#1C2431', o.baixo || '#11161F'), o.borda || BD, o.lw || 1.5);
    L(g, [[x + r, y + 1.6], [x + w - r, y + 1.6]], 'rgba(255,255,255,.16)', 1.2);
    if (o.titulo) { g.save(); g.beginPath(); g.roundRect(x, y, w, 62, [r, r, 0, 0]); g.fillStyle = 'rgba(255,255,255,.028)'; g.fill(); g.restore(); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, y + 62, w, 1.2); if (o.ponto) brilho(g, x + 36, y + 31, 30, RGB, 0.6); RR(g, x + 27, y + 22, 18, 18, 5, o.ponto || T3); T(g, o.titulo, x + 62, y + 41, 27, { al: 'left', f: 'Mono', p: 500, c: T2 }); if (o.dir) T(g, o.dir, x + w - 28, y + 40, 24, { al: 'right', f: 'Mono', p: 500, c: T3 }); }
  }
  // varredura de luz que revela (gesto nativo do estilo)
  function varre(g, t, t0, d = 0.9, a = 0.16) { const u = seg(t, t0, d); if (u <= 0 || u >= 1) return; const x = mix(-500, 1600, inOut(u)); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, 0); g.transform(1, 0, -0.35, 1, 300, 0); g.fillStyle = grad(g, -260, 0, 260, 0, 'rgba(190,212,255,0)', `rgba(200,220,255,${a})`, 'rgba(190,212,255,0)'); g.fillRect(-260, 0, 520, 1920); g.restore(); }
  function cursor(g, x, y, s = 1, aperta = 0) { em(g, x, y, s * (1 - 0.14 * aperta), 0, () => { if (aperta > 0) bola(g, 0, 0, 20 + 46 * aperta, null, `rgba(${RGB},${1 - aperta * 0.6})`, 4); brilho(g, 12, 18, 90, RGB, 0.35); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; L(g, [[0, 0], [0, 66], [16, 52], [27, 78], [40, 72], [29, 47], [50, 45]], '#fff', 4, { fecha: 1, fill: O }); g.restore(); }); }
  // rosto mínimo: dois traços de cursor que piscam
  function cara(g, x, y, s, t, o = {}) { const u = (t + (o.f || 0)) % 2.7, p = o.dorme ? 0.14 : u < 0.13 ? 0.15 : 1; for (const q of [-1, 1]) { const h = 34 * s * p; RR(g, x + q * 22 * s - 5 * s + (o.dx || 0) * 10 * s, y - h / 2 + (o.dy || 0) * 8 * s, 10 * s, h, 5 * s, o.c || TXT); } }
  const aperto = (t, t0) => t < t0 || t > t0 + 0.32 ? 0 : Math.sin((t - t0) / 0.32 * PI);

  // troca de cena do look: um retângulo da interface se abre até virar o quadro. cenas = [f(g,t)…] uma por fala do ato;
  // ori = [x, y, l, a] de onde a cena nova nasce (um por fala; aponte para um objeto da cena anterior)
  const trocas = (cenas, ori, i0) => (g, t, i) => {
    const n = i - i0, e = n === 0 ? 1 : outCubic(seg(t, INI[i], 0.42)); if (e >= 1) return cenas[n](g, t);
    cenas[n - 1](g, INI[i] - 0.001); g.fillStyle = `rgba(7,9,13,${0.6 * e})`; g.fillRect(0, 0, 1080, 1920); const [x, y, w, h] = ori?.[n] || [440, 860, 200, 200];
    g.save(); g.beginPath(); g.roundRect(mix(x, -4, e), mix(y, -4, e), mix(w, 1088, e), mix(h, 1928, e), mix(40, 0, e)); g.save(); g.clip(); cenas[n](g, t); g.restore(); g.strokeStyle = `rgba(${RGB},${1 - e})`; g.lineWidth = 3; g.stroke(); g.restore();
  };
  // ponte para este ato: véu que fecha a cena anterior e abre no palco
  const chega = (g, t, t0) => { const a = 1 - ss(t, t0, t0 + 0.35); if (a > 0) { g.fillStyle = `rgba(7,9,13,${a})`; g.fillRect(0, 0, 1080, 1920); } };
  const sai = (g, t, t0) => { const a = ss(t, t0 - 0.35, t0); if (a > 0) { g.fillStyle = `rgba(7,9,13,${a})`; g.fillRect(0, 0, 1080, 1920); } };
  const nota = (g, s) => T(g, s, 540, 1640, 25, { f: 'Mono', p: 500, c: T2, max: 900 });
  return { plano: true, nota, fundo, vinheta, janela, varre, cursor, cara, aperto, trocas, chega, sai };
}
