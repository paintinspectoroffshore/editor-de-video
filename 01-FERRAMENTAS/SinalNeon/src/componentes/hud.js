// Camada 2D (coordenadas 1080x1920): rótulo com fio, contador de rolo, cota, mira, onda, cartão, medidor, ciclo, poeira.
import { lim, mix, prog, ease, janela, acaso } from '../lib/tempo.js';

export function criarHud(T, AN) {
  const fonte = (f, p, s) => `${p} ${s}px ${f}`;
  const H = { fonte };

  H.texto = (g, s, x, y, { tam = 35, peso = 700, cor = '#fff', alinha = 'left', esp = 0, a = 1, fonte: f = 'Inter', sombra = true } = {}) => {
    if (a <= 0 || !s) return 0;
    g.save(); g.globalAlpha *= a; g.font = fonte(f, peso, tam); g.letterSpacing = esp * tam + 'px'; g.textAlign = alinha; g.fillStyle = cor;
    if (sombra) { g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 10; }
    g.fillText(s, x + (alinha === 'center' ? esp * tam / 2 : 0), y);
    const w = g.measureText(s).width; g.restore(); return w;
  };

  // rótulo: o fio nasce no objeto, corre até o texto, o texto surge. p0 = ponto no objeto, (x, y) = base do texto
  H.rotulo = (g, s, p0, x, y, t, a, b = 1e3, { tam = T.rotulo.tamanho, alinha = 'left', cor = '#fff', esp = T.rotulo.espacamento, sub } = {}) => {
    const A = AN.rotulo, f = ease.saiForte(prog(t, a, A.fio)), q = prog(t, a + A.fio * .6, A.texto), out = 1 - prog(t, b, A.sai);
    if (f <= 0 || out <= 0 || !p0) return;
    g.save(); g.font = fonte('Inter', 700, tam); g.letterSpacing = esp * tam + 'px'; const w = g.measureText(s).width - esp * tam; g.restore();
    const x0 = alinha === 'center' ? x - w / 2 : alinha === 'right' ? x - w : x, acima = p0[1] > y;
    const sx = lim(p0[0], x0 + w * .25, x0 + w * .75), sy = acima ? y + tam * .42 : y - tam * 1.12;
    g.save(); g.globalAlpha *= out; g.strokeStyle = '#fff'; g.lineWidth = T.rotulo.fio; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 5;
    g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(mix(p0[0], sx, f), mix(p0[1], sy, f)); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(p0[0], p0[1], T.rotulo.ponto * lim(f * 3), 0, 7); g.fill(); g.restore();
    H.texto(g, s, x0, y, { tam, esp, a: q * out, cor });
    if (sub) H.texto(g, sub, x0, y + (acima ? -tam * 1.15 : tam * 1.05), { tam: tam * .68, peso: 400, a: q * out * .75, cor: '#cfcfcf' });
  };

  // contador de rolo: cada casa gira e borra conforme a velocidade
  H.contador = (g, v, vel, x, y, { tam = 118, un = '', alinha = 'center', a = 1, pre = '' } = {}) => {
    if (a <= 0) return;
    g.save(); g.globalAlpha *= a; g.font = fonte('Inter', 700, tam); g.fillStyle = '#fff'; g.letterSpacing = '0px';
    if (Math.abs(vel) <= .5) v = Math.round(v);
    const D = g.measureText('0').width + tam * T.numero.aperto, P = g.measureText('.').width, n = Math.max(1, Math.floor(Math.log10(Math.max(1, v)) + 1e-9) + 1);
    let wu = 0; if (un) { g.font = fonte('Inter', 600, tam * T.numero.unidadeEscala); wu = g.measureText(un).width + tam * .1; g.font = fonte('Inter', 700, tam); }
    const wp = pre ? g.measureText(pre).width : 0, nm = Math.floor((n - 1) / 3), W = wp + n * D + nm * P + wu;
    let cx = alinha === 'center' ? x - W / 2 : alinha === 'right' ? x - W : x;
    g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 16;
    if (pre) { g.fillText(pre, cx, y); cx += wp; }
    for (let i = n - 1; i >= 0; i--) {
      const pot = 10 ** i, b = v / pot, d = Math.floor(b + 1e-9) % 10;
      const fr = i === 0 ? (Math.abs(vel) > .5 ? b % 1 : 0) : lim(((v % pot) / pot - .9) * 10);
      const bl = Math.min(AN.contador.desfoqueMax, Math.abs(vel) / pot * .55) * (tam / 118), h = tam * 1.02, o = ease.entraSaiSuave(fr) * h;
      g.save(); g.beginPath(); g.rect(cx - 12, y - tam * .86, D + 24, h); g.clip(); if (bl > .6) g.filter = `blur(${bl.toFixed(1)}px)`;
      g.textAlign = 'center'; g.fillText(d, cx + D / 2, y - o); if (o > 0) g.fillText((d + 1) % 10, cx + D / 2, y - o + h);
      g.restore(); cx += D;
      if (i && i % 3 === 0) { g.textAlign = 'left'; g.fillText('.', cx, y); cx += P; }
    }
    if (un) { g.textAlign = 'left'; g.font = fonte('Inter', 600, tam * T.numero.unidadeEscala); g.fillText(un, cx + tam * .1, y); }
    g.restore();
  };
  // valor e velocidade (por 1/60 s) de uma contagem
  H.contar = (t, a, de, ate, dur = AN.contador.dur) => { const f = x => mix(de, ate, ease.saiForte(prog(x, a, dur))); return [f(t), f(t + .0083) - f(t - .0083)]; };

  // cota: linha com batentes que cresce do meio
  H.cota = (g, p, q, t, a, b, s, { cor = '#fff', tam = 32, dy = -22, dx = 0, lw = 2 } = {}) => {
    const f = ease.saiForte(prog(t, a, .25)), o = janela(t, a, b, .05, .12); if (o <= 0) return;
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ax = mix(mx, p[0], f), ay = mix(my, p[1], f), bx = mix(mx, q[0], f), by = mix(my, q[1], f);
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L * 13, ny = (q[0] - p[0]) / L * 13;
    g.save(); g.globalAlpha *= o; g.strokeStyle = cor; g.lineWidth = lw; g.shadowColor = '#000'; g.shadowBlur = 5; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by);
    for (const [x, y] of [[ax, ay], [bx, by]]) { g.moveTo(x - nx, y - ny); g.lineTo(x + nx, y + ny); }
    g.stroke(); g.restore();
    if (s) H.texto(g, s, mx + dx, my + dy, { tam, alinha: 'center', a: o * prog(t, a + .12, .12), cor });
  };

  // mira: 4 cantos que fecham no alvo
  H.mira = (g, x, y, w, h, t, a, b = 1e3) => {
    const f = ease.saiForte(prog(t, a, AN.mira.entra)), o = janela(t, a, b, .08, .1), k = mix(AN.mira.deEscala, 1, f); if (o <= 0) return;
    w *= k; h *= k; const c = Math.min(w, h) * .16;
    g.save(); g.globalAlpha *= o; g.strokeStyle = '#fff'; g.lineWidth = 3; g.shadowColor = '#000'; g.shadowBlur = 6;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x + sx * w / 2, Y = y + sy * h / 2; g.beginPath(); g.moveTo(X - sx * c, Y); g.lineTo(X, Y); g.lineTo(X, Y - sy * c); g.stroke(); }
    g.restore();
  };

  // linha de sinal 2D com halo. pts = [[x, y], ...]
  H.sinal = (g, pts, { a = 1, lw = T.sinal.traco, halo = T.sinal.halo, cor = T.cor.sinal } = {}) => {
    if (a <= 0 || pts.length < 2) return;
    const c = () => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = g.lineCap = 'round'; const a0 = g.globalAlpha * a;
    g.globalAlpha = a0 * .35; g.strokeStyle = T.cor.sinalHalo; g.lineWidth = lw * 2.6; g.shadowColor = cor; g.shadowBlur = halo; c();
    g.globalAlpha = a0; g.shadowBlur = 0; g.strokeStyle = cor; g.lineWidth = lw; c(); g.restore();
  };

  // frentes de onda: arcos que viajam de x0 a x1
  H.frentes = (g, x0, x1, y, h, t, { passo = 58, vel = 220, curva = .22, a = 1, lw = 5, amp = () => 1 } = {}) => {
    const L = Math.abs(x1 - x0), n = Math.ceil(L / passo) + 1, o = ((t * vel) % passo + passo) % passo, dir = x1 > x0 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      const d = i * passo + o; if (d > L) continue; const x = x0 + dir * d, f = Math.min(1, d / 50, (L - d) / 50) * amp(d / L), P = [];
      for (let k = -10; k <= 10; k++) { const u = k / 10; P.push([x - dir * curva * h * .8 * (1 - Math.sqrt(Math.max(0, 1 - u * u * .85))), y + u * h / 2]); }
      H.sinal(g, P, { a: a * f, lw: lw * mix(.7, 1, lim(f)) });
    }
  };

  // cartão de documento: sobe, escurece e vira fundo do número
  H.cartao = (g, t, a, { x = 92, y = 770, w = 896, h = 750, img, corpo, saida = 1e3 } = {}) => {
    const s = ease.saiForte(prog(t, a, AN.cartao.sobe)), esc = prog(t, a + AN.cartao.sobe, AN.cartao.escurece), o = janela(t, a, saida, .04, .2); if (o <= 0) return 0;
    const Y = mix(y + 900, y, s); g.save(); g.globalAlpha *= o; if (s < .9) g.filter = `blur(${((1 - s) * 22).toFixed(1)}px)`;
    g.beginPath(); g.roundRect(x, Y, w, h, 26); g.clip(); g.fillStyle = '#f4f5f6'; g.fillRect(x, Y, w, h);
    if (img) { const k = Math.max(w / img.width, h / img.height); g.drawImage(img, x, Y, img.width * k, img.height * k); } else corpo?.(g, x, Y, w, h);
    g.filter = 'none'; g.fillStyle = `rgba(8,10,12,${mix(0, 1 - AN.cartao.fundo, esc)})`; g.fillRect(x, Y, w, h); g.restore(); return esc;
  };

  // medidor: rosca cinza que enche com o número dentro
  H.medidor = (g, x, y, r, t, a, { de = 0, ate = 100, max = 100, cima = '', baixo = '', rodape = '', un = '' } = {}) => {
    const [v, vel] = H.contar(t, a, de, ate, AN.medidor.dur), p = lim(v / max), s = ease.saiForte(prog(t, a - .15, .3)); if (s <= 0) return;
    const lw = r * .17, an = -Math.PI / 2 + Math.PI * 2 * p, e = mix(.8, 1, s);
    g.save(); g.globalAlpha *= s; g.translate(x, y); g.scale(e, e); g.translate(-x, -y); g.lineWidth = lw;
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.arc(x, y, r - lw / 2, 0, 7); g.stroke();
    const gr = g.createLinearGradient(x - r, y - r, x + r, y + r); gr.addColorStop(0, '#4b4d50'); gr.addColorStop(.5, '#a9abae'); gr.addColorStop(1, '#5d5f62');
    g.strokeStyle = gr; g.beginPath(); g.arc(x, y, r - lw / 2, -Math.PI / 2, an); g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + Math.cos(an) * (r - lw * 1.2), y + Math.sin(an) * (r - lw * 1.2)); g.lineTo(x + Math.cos(an) * (r + 12), y + Math.sin(an) * (r + 12)); g.stroke();
    H.texto(g, cima, x, y - r * .4, { tam: r * .155, peso: 600, alinha: 'center' });
    H.contador(g, v, vel, x, y + r * .17, { tam: r * .6, un });
    H.texto(g, baixo, x, y + r * .42, { tam: r * .155, alinha: 'center' });
    H.texto(g, rodape, x, y + r * .62, { tam: r * .13, peso: 400, cor: '#a5a5a5', alinha: 'center' }); g.restore();
  };

  // ciclo: coroa de traços que acendem (tempo, quantidade, lote)
  H.ciclo = (g, x, y, r, n, { aceso = 0, destaque = 0, a = 1, gira = 0 } = {}) => {
    g.save(); g.globalAlpha *= a; g.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const an = -Math.PI / 2 + gira + (i + .5) / n * Math.PI * 2, on = lim(aceso - i), d = i < destaque ? 1 : 0, L = mix(22, d ? 62 : 34, on), R = r + (d ? 14 * on : 0);
      g.strokeStyle = `rgba(255,255,255,${mix(.2, .95, on)})`; g.lineWidth = mix(6, d ? 11 : 8, on); g.shadowColor = '#fff'; g.shadowBlur = on * 8;
      g.beginPath(); g.moveTo(x + Math.cos(an) * (R - L / 2), y + Math.sin(an) * (R - L / 2)); g.lineTo(x + Math.cos(an) * (R + L / 2), y + Math.sin(an) * (R + L / 2)); g.stroke();
    }
    if (aceso > 0) { g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r - 46, -Math.PI / 2 + gira, -Math.PI / 2 + gira + Math.PI * 2 * lim(aceso / n)); g.stroke(); }
    g.restore();
  };

  H.regua = (g, x0, x1, y, n = 28, p = 1, maior = 4) => {
    g.save(); g.strokeStyle = '#e9e9e9'; g.lineWidth = 2; const X = mix(x0, x1, p); g.beginPath(); g.moveTo(x0, y); g.lineTo(X, y);
    for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n); if (x > X) break; g.moveTo(x, y); g.lineTo(x, y - (i % maior ? 7 : 14)); }
    g.stroke(); g.restore();
  };

  // espectrograma: única peça multicolor do estilo (magma). f(u, v) -> 0..1
  const P6 = T.cor.calor.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)));
  H.calor = (g, x, y, w, h, f, p = 1, nx = 90, ny = 18) => {
    const c = document.createElement('canvas'); c.width = nx; c.height = ny; const q = c.getContext('2d'), d = q.createImageData(nx, ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = lim(f(i / nx, 1 - j / ny)) * (P6.length - 1), a = Math.min(P6.length - 2, Math.floor(v)), k = (j * nx + i) * 4; for (let m = 0; m < 3; m++) d.data[k + m] = mix(P6[a][m], P6[a + 1][m], v - a); d.data[k + 3] = 255; }
    q.putImageData(d, 0, 0); g.save(); g.fillStyle = '#000'; g.fillRect(x, y, w, h); g.beginPath(); g.rect(x, y, w * p, h); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(c, x, y, w, h); g.restore();
    g.save(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; g.strokeRect(x, y, w, h);
    if (p < 1) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + w * p, y - 6); g.lineTo(x + w * p, y + h + 6); g.stroke(); } g.restore();
  };

  // poeira de lente: pontinhos + bokeh sobre o palco
  const r = acaso(77), Z = T.poeira, po = Array.from({ length: Z.miudas + Z.bokeh }, (_, i) => ({ x: r() * 1180 - 50, y: r() * 1500, v: 6 + r() * 16, f: r() * 7, s: i < Z.miudas ? .8 + r() * 1.8 : mix(Z.bokehRaio[0], Z.bokehRaio[1], r()), b: i >= Z.miudas, a: r() }));
  H.poeira = (g, t, a = 1, cor = '200,205,190') => {
    if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter';
    for (const q of po) { const y = 330 + ((q.y - t * q.v) % 1500 + 1500) % 1500, x = q.x + Math.sin(t * .5 + q.f) * 22, m = lim((y - 400) / 160) * lim((1830 - y) / 160); g.fillStyle = `rgba(${cor},${(q.b ? Z.bokehAlfa * (.3 + .7 * q.a) : .15 + .5 * q.a) * a * m})`; g.beginPath(); g.arc(x, y, q.s, 0, 7); g.fill(); }
    g.restore();
  };
  H.nota = (g, s, a = 1, y = T.nota.y) => H.texto(g, s, T.nota.x, y, { tam: T.nota.tamanho, peso: 400, cor: T.cor.nota, a: a * .9 });
  return H;
}
