// ATO 1 · PALCO (look 67 Dark Keynote): falas 0 a 3
export function palco(A, B) {
  const { cue, mix, cl, ss, seg, outBack, outCubic, inOut, FIM, INI } = A;
  const { O, TXT, T2, T3, S0, S1, S2, S3, B: BD, B2, PI, T, RR, bola, L, em, brilho, grad, salto, cadeira, IMG, avatar } = B;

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
    if (o.titulo) { g.save(); g.beginPath(); g.roundRect(x, y, w, 62, [r, r, 0, 0]); g.fillStyle = 'rgba(255,255,255,.028)'; g.fill(); g.restore(); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, y + 62, w, 1.2); if (o.ponto) brilho(g, x + 36, y + 31, 30, '255,107,61', 0.6); RR(g, x + 27, y + 22, 18, 18, 5, o.ponto || T3); T(g, o.titulo, x + 62, y + 41, 27, { al: 'left', f: 'Mono', p: 500, c: T2 }); if (o.dir) T(g, o.dir, x + w - 28, y + 40, 24, { al: 'right', f: 'Mono', p: 500, c: T3 }); }
  }
  // varredura de luz que revela (gesto nativo do estilo)
  function varre(g, t, t0, d = 0.9, a = 0.16) { const u = seg(t, t0, d); if (u <= 0 || u >= 1) return; const x = mix(-500, 1600, inOut(u)); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, 0); g.transform(1, 0, -0.35, 1, 300, 0); g.fillStyle = grad(g, -260, 0, 260, 0, 'rgba(190,212,255,0)', `rgba(200,220,255,${a})`, 'rgba(190,212,255,0)'); g.fillRect(-260, 0, 520, 1920); g.restore(); }
  function cursor(g, x, y, s = 1, aperta = 0) { em(g, x, y, s * (1 - 0.14 * aperta), 0, () => { if (aperta > 0) bola(g, 0, 0, 20 + 46 * aperta, null, `rgba(255,107,61,${1 - aperta * 0.6})`, 4); brilho(g, 12, 18, 90, '255,107,61', 0.35); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; L(g, [[0, 0], [0, 66], [16, 52], [27, 78], [40, 72], [29, 47], [50, 45]], '#fff', 4, { fecha: 1, fill: O }); g.restore(); }); }
  // rosto mínimo: dois traços de cursor que piscam
  function cara(g, x, y, s, t, o = {}) { const u = (t + (o.f || 0)) % 2.7, p = o.dorme ? 0.14 : u < 0.13 ? 0.15 : 1; for (const q of [-1, 1]) { const h = 34 * s * p; RR(g, x + q * 22 * s - 5 * s + (o.dx || 0) * 10 * s, y - h / 2 + (o.dy || 0) * 8 * s, 10 * s, h, 5 * s, o.c || TXT); } }
  const aperto = (t, t0) => t < t0 || t > t0 + 0.32 ? 0 : Math.sin((t - t0) / 0.32 * PI);

  // ------------------------------------------------ fala 0: gigantes disputam uma cadeirinha
  function terno(g, x, y, s, inc, sobe, luz) {
    em(g, x, y + (1 - sobe) * 420, s, inc, () => {
      const borda = `rgba(176,200,240,${0.55 * luz})`, fino = `rgba(176,200,240,${0.26 * luz})`;
      const c = new Path2D('M-70,-566 C-120,-540 -205,-528 -238,-468 C-268,-400 -276,-180 -286,160 L286,160 C276,-180 268,-400 238,-468 C205,-528 120,-540 70,-566 Z');
      g.fillStyle = grad(g, 0, -560, 0, 120, '#10151F', '#19202D', '#2A3242'); g.fill(c); g.strokeStyle = borda; g.lineWidth = 2.2; g.stroke(c);
      // pescoço e cabeça só em contraluz
      const cab = new Path2D('M-44,-560 C-46,-600 -50,-612 -60,-640 C-92,-690 -92,-800 0,-806 C92,-800 92,-690 60,-640 C50,-612 46,-600 44,-560 C20,-535 -20,-535 -44,-560 Z'); g.fillStyle = grad(g, 0, -806, 0, -540, '#0A0E15', '#141A25'); g.fill(cab); g.strokeStyle = borda; g.lineWidth = 2.2; g.stroke(cab);
      const cam = new Path2D('M-52,-562 L0,-392 L52,-562 C24,-536 -24,-536 -52,-562 Z'); g.fillStyle = grad(g, 0, -560, 0, -392, '#4B5870', '#B9C6DA'); g.fill(cam);
      L(g, [[-17, -532], [17, -532], [11, -502], [27, -360], [0, -318], [-27, -360], [-11, -502]], null, 0, { fecha: 1, fill: grad(g, 0, -530, 0, -318, '#1A2232', '#303C52') });
      for (const q of [-1, 1]) { const l = new Path2D(`M${q * 58},-566 L${q * 112},-470 L${q * 78},-448 L${q * 96},-420 L0,-250 L${q * 20},-360 Z`); g.fillStyle = grad(g, 0, -566, 0, -250, '#151B27', '#232C3B'); g.fill(l); g.strokeStyle = fino; g.lineWidth = 1.6; g.stroke(l); }
      L(g, [[0, -250], [0, 160]], fino, 1.6); bola(g, 14, -170, 7, '#0B0F16', fino); bola(g, 14, -70, 7, '#0B0F16', fino);
    });
  }
  function braco(g, x0, y0, x1, y1, luz) {
    const a = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0), b = `rgba(176,200,240,${0.6 * luz})`, f = `rgba(176,200,240,${0.3 * luz})`;
    g.save(); g.translate(x1, y1); g.rotate(a); if (Math.cos(a) < 0) g.scale(1, -1);
    const m = new Path2D(`M${-d - 200},-64 C${-d * 0.5},-60 -80,-50 -26,-46 L-26,46 C-80,52 ${-d * 0.5},64 ${-d - 200},72 Z`); g.fillStyle = grad(g, 0, -64, 0, 70, '#333E52', '#141A25'); g.fill(m); g.strokeStyle = b; g.lineWidth = 2; g.stroke(m); L(g, [[-120, 34], [-118, 34]], f, 6); L(g, [[-96, 33], [-94, 33]], f, 6);
    RR(g, -34, -42, 30, 84, 5, grad(g, 0, -42, 0, 42, '#C9D5E8', '#55637C'));
    // mão aberta prestes a agarrar
    const p = new Path2D('M-6,-36 C30,-44 62,-40 78,-30 C104,-34 132,-30 146,-18 C152,-10 144,-4 134,-6 L92,-10 C120,-8 148,-2 152,8 C154,18 142,20 134,17 L92,10 C114,14 136,22 136,32 C136,42 124,42 116,38 L80,26 C92,32 106,42 102,50 C98,58 86,54 80,50 C60,42 30,40 -6,38 Z'); g.fillStyle = grad(g, 0, -40, 0, 50, '#7C8AA3', '#2A3447'); g.fill(p); g.strokeStyle = b; g.lineWidth = 1.8; g.stroke(p); L(g, [[40, -34], [72, -52], [96, -54]], '#6B7990', 18); L(g, [[40, -43], [72, -61], [97, -63]], b, 1.8);
    g.restore();
  }
  // ---- o celular: titânio escovado, botões, linhas de antena, borda preta, ilha, barra de status e vidro
  function corpoCel(g, z, y0, h) {
    const M = 50, y1 = y0 + h; g.save(); g.globalAlpha = Math.min(1, z * 1.6);
    brilho(g, 540, y0 + h * 0.4, 1250, '120,150,215', 0.2); brilho(g, 540, y1 - 60, 900, '255,150,100', 0.08);
    const bot = (x, y, a, q) => { RR(g, x, y, 22, a, 7, grad(g, x, 0, x + 22, 0, ...(q ? ['#59616E', '#C3CBD7', '#4A525F'] : ['#4A525F', '#C3CBD7', '#59616E'])), 'rgba(0,0,0,.55)', 1.5); RR(g, x + 3, y + 5, 16, 3, 1.5, 'rgba(255,255,255,.45)'); };
    bot(-M - 11, 250, 96); bot(-M - 11, 436, 178); bot(-M - 11, 654, 178); bot(1080 + M - 11, 480, 290, 1);
    g.save(); g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 110; g.shadowOffsetY = 50; RR(g, -M, y0 - M, 1080 + 2 * M, h + 2 * M, 202, '#0B0E14'); g.restore();
    const met = g.createLinearGradient(-M, 0, 1080 + M, 0); [[0, '#3B424D'], [0.006, '#AEB7C4'], [0.016, '#E8EDF5'], [0.026, '#79828F'], [0.04, '#4A515C'], [0.5, '#878F9B'], [0.96, '#454C57'], [0.974, '#7F8895'], [0.986, '#DDE3EC'], [0.995, '#8E97A4'], [1, '#2E343D']].forEach(([p, c]) => met.addColorStop(p, c));
    RR(g, -M, y0 - M, 1080 + 2 * M, h + 2 * M, 202, met); const v = grad(g, 0, y0 - M, 0, y1 + M, 'rgba(255,255,255,.34)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.08)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.42)'); RR(g, -M, y0 - M, 1080 + 2 * M, h + 2 * M, 202, v);
    for (const y of [y0 + 190, y1 - 190]) for (const x of [-M, 1080 + M - 22]) { RR(g, x, y, 22, 13, 1, 'rgba(36,41,49,.85)'); RR(g, x, y + 13, 22, 1.5, 0, 'rgba(255,255,255,.3)'); }   // antenas
    RR(g, -M + 1.5, y0 - M + 1.5, 1077 + 2 * M, h + 2 * M - 3, 200, null, 'rgba(255,255,255,.5)', 2.4);
    RR(g, -29, y0 - 29, 1138, h + 58, 181, '#14181F', 'rgba(0,0,0,.9)', 4); RR(g, -25, y0 - 25, 1130, h + 50, 177, '#010203', 'rgba(190,205,230,.28)', 1.6); g.restore();
  }
  function telaCel(g, t, tc, z, y0, h) {
    g.save(); g.globalAlpha = ss(z, 0.45, 0.95); const topo = g.createLinearGradient(0, y0, 0, y0 + 620); topo.addColorStop(0, 'rgba(6,8,12,.92)'); topo.addColorStop(0.55, 'rgba(6,8,12,.55)'); topo.addColorStop(1, 'rgba(6,8,12,0)'); g.fillStyle = topo; g.fillRect(0, y0, 1080, 620);
    const ys = y0 + 96; T(g, '9:41', 196, ys + 17, 50, { p: 600, ls: -1 });
    for (let i = 0; i < 4; i++) RR(g, 800 + i * 15, ys + 14 - (12 + i * 8), 10, 12 + i * 8, 3, TXT);
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(897, ys + 13, 9 + i * 12, -PI * 0.75, -PI * 0.25); g.strokeStyle = TXT; g.lineWidth = i ? 7 : 12; g.stroke(); }
    RR(g, 946, ys - 20, 68, 34, 11, null, 'rgba(243,246,251,.6)', 3); RR(g, 951, ys - 15, 46, 24, 7, TXT); RR(g, 1017, ys - 8, 5, 11, 2.5, 'rgba(243,246,251,.6)');
    // ilha com a lente da câmera
    RR(g, 367, y0 + 34, 346, 100, 50, '#000'); bola(g, 664, y0 + 84, 25, '#070A12', 'rgba(120,140,190,.28)', 2); const l = g.createRadialGradient(656, y0 + 76, 1, 664, y0 + 84, 18); l.addColorStop(0, '#5B74C8'); l.addColorStop(0.35, '#1B2550'); l.addColorStop(1, '#04060C'); bola(g, 664, y0 + 84, 17, l); bola(g, 657, y0 + 77, 4, 'rgba(225,235,255,.85)');
    // aviso que chega na tela de bloqueio
    const n = outBack(seg(t, tc - 0.02, 0.42), 1.1); if (n > 0) em(g, 540, y0 + 268 - (1 - n) * 130, 0.9 + 0.1 * n, 0, () => { g.globalAlpha *= cl(n * 1.5); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 18; RR(g, -490, -84, 980, 168, 48, 'rgba(47,56,74,.94)'); g.restore(); RR(g, -490, -84, 980, 168, 48, grad(g, 0, -84, 0, 84, 'rgba(255,255,255,.13)', 'rgba(255,255,255,.03)'), 'rgba(255,255,255,.2)', 1.6); RR(g, -460, -52, 104, 104, 25, grad(g, 0, -52, 0, 52, '#FF8A62', '#F0552A')); cadeira(g, -408, 42, 0.25, { linha: 'rgba(255,255,255,.9)' }); T(g, 'Vaga aberta no seu celular', -328, -8, 43, { al: 'left', p: 600, ls: -0.5, max: 660 }); T(g, '4 empresas disputando agora', -328, 46, 38, { al: 'left', p: 400, c: '#C9D3E2', max: 660 }); T(g, 'agora', 462, -10, 31, { al: 'right', p: 400, c: T2 }); });
    const b = g.createLinearGradient(0, y0 + h - 420, 0, y0 + h); b.addColorStop(0, 'rgba(6,8,12,0)'); b.addColorStop(1, 'rgba(6,8,12,.85)'); g.fillStyle = b; g.fillRect(0, y0 + h - 420, 1080, 420); RR(g, 350, y0 + h - 36, 380, 13, 6.5, 'rgba(243,246,251,.92)'); g.restore();
  }
  function vidroCel(g, t, tc, z, y0, h, r) {
    g.save(); g.globalAlpha = ss(z, 0.4, 1); g.save(); g.beginPath(); g.roundRect(0, y0, 1080, h, r + 0.1); g.clip(); g.globalCompositeOperation = 'lighter'; const d = mix(-60, 60, ss(t, tc, tc + 2));
    L(g, [[560 + d, y0], [1080, y0], [1080, y0 + 1180], [840 + d, y0 + h], [150 + d, y0 + h]], null, 0, { fecha: 1, fill: grad(g, 300, y0, 1080, y0 + 900, 'rgba(190,212,255,.012)', 'rgba(190,212,255,.05)', 'rgba(190,212,255,.012)') }); L(g, [[560 + d, y0], [150 + d, y0 + h]], 'rgba(210,226,255,.07)', 3);
    const u = seg(t, tc - 0.1, 0.9); if (u > 0 && u < 1) { const x = mix(-500, 1700, inOut(u)); g.translate(x, 0); g.transform(1, 0, -0.3, 1, 260, 0); g.fillStyle = grad(g, -200, 0, 200, 0, 'rgba(200,220,255,0)', 'rgba(215,230,255,.2)', 'rgba(200,220,255,0)'); g.fillRect(-200, y0, 400, h); } g.restore();
    RR(g, 1.5, y0 + 1.5, 1077, h - 3, r, null, 'rgba(200,216,245,.16)', 2.4); g.restore();
  }
  function c0(g, t) {
    const tc = cue(0, 'celular'), tr = cue(0, 'ricas'), te = cue(0, 'estagiario'), z = outCubic(seg(t, tc - 0.5, 0.65)), s = mix(1.02 + 0.02 * t, 0.588, z), ST = -209 * z, SH = 1920 + 418 * z, SR = 152 * z;
    fundo(g, { forca: 0.8 });
    g.save(); g.translate(540, 960 + 112 * z); g.rotate(-0.012 * z * Math.sin((t - tc) * 0.9 + 0.6)); g.scale(s, s); g.translate(-540, -960);
    if (z > 0) corpoCel(g, z, ST, SH);
    g.beginPath(); g.roundRect(0, ST, 1080, SH, SR + 0.1); g.save(); g.clip();
    fundo(g, { cy: 820, forca: 1.15 });
    const f = 0.42 + 0.58 * ss(t, te - 0.12, te + 0.06), resp = 1 + 0.012 * Math.sin(t * 2.1);
    brilho(g, 540, 560, 760, '120,150,215', 0.22);
    [[398, 1130, 0.9, 0.035], [692, 1130, 0.9, -0.035], [176, 1265, 1.08, 0.085], [912, 1265, 1.08, -0.085]].forEach(([x, y, e, r], n) => terno(g, x, y + Math.sin(t * 1.5 + n * 1.3) * 5, e * resp, r * (0.8 + 0.5 * ss(t, tr, 3)), 0.8 + 0.2 * outCubic(seg(t, tr - 0.35 + n * 0.08, 0.55)), n < 2 ? 0.7 : 1));
    // cone e poça de luz
    g.save(); g.globalCompositeOperation = 'lighter'; L(g, [[512, 300], [568, 300], [850, 1462], [230, 1462]], null, 0, { fecha: 1, fill: grad(g, 0, 300, 0, 1462, 'rgba(255,238,220,0)', `rgba(255,238,220,${0.05 * f})`, `rgba(255,238,220,${0.2 * f})`) }); g.restore();
    g.save(); g.translate(540, 1462); g.scale(1, 0.2); const p = g.createRadialGradient(0, 0, 0, 0, 0, 330); p.addColorStop(0, `rgba(255,243,228,${0.95 * f})`); p.addColorStop(0.72, `rgba(240,222,202,${0.62 * f})`); p.addColorStop(1, 'rgba(240,222,202,0)'); g.fillStyle = p; g.fillRect(-340, -340, 680, 680); g.restore();
    const q = outCubic(seg(t, tr + 0.1, 0.8)), tre = 4 * Math.sin(t * 19) * ss(t, 1.4, 2);
    braco(g, -60, 1010, mix(60, 292, q), mix(1120, 1266, q) + tre, 1); braco(g, 1140, 1010, mix(1020, 788, q), mix(1120, 1266, q) - tre, 1);
    g.save(); g.globalAlpha = 0.5; g.translate(540, 1466); g.scale(1, 0.16); bola(g, 0, 0, 92, 'rgba(0,0,0,.75)'); g.restore();
    brilho(g, 540, 1330, 230, '255,107,61', 0.22 * f); cadeira(g, 540 + 1.6 * Math.sin(t * 27) * ss(t, 1.4, 2), 1466, 0.86);
    vinheta(g, ST, SH); if (z > 0) telaCel(g, t, tc, z, ST, SH); g.restore(); if (z > 0) vidroCel(g, t, tc, z, ST, SH, SR); g.restore();
    // título da vaga: já no primeiro quadro (capa)
    const yt = mix(0, -8, z); g.save(); g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 46; T(g, 'VAGA ABERTA · 1 POSIÇÃO', 540, 196 + yt, 26, { f: 'Mono', p: 500, c: T2, ls: 7, a: 1 - z }); T(g, 'Estagiário digital', 540, 300 + yt * 6.6, mix(108, 96, z), { p: 700, ls: -4, max: 900, a: 1 - 0 * z }); g.restore();
    if (z < 1 && (t * 1.9) % 1 < 0.6) { g.save(); g.globalAlpha = 1 - z; brilho(g, 540, 372, 110, '255,107,61', 0.35); RR(g, 500, 366, 80, 8, 4, O); g.restore(); }
    const v = salto(t, te + 0.12, 0.34); em(g, 540, 1652, v * mix(1, 0.86, z), 0, () => { janela(g, -330, -46, 660, 86, { r: 43 }); RR(g, -306, -14, 22, 22, 7, O); T(g, 'benefício: vale-transporte', 22, 12, 36, { f: 'Mono', p: 500, max: 560 }); });
  }

  // ------------------------------------------------ fala 1: chatbot responde × agente faz
  const LINHAS = [['Cliente · orçamento', 'Responder até hoje'], ['Contador · nota fiscal', 'Falta 1 anexo'], ['Reunião com fornecedor', 'Quinta, às 15h?']];
  function c1(g, t) {
    const tr = cue(1, 'responde'), tf = cue(1, 'faz'), ta = cue(1, 'abre'), tm = cue(1, 'marca'), tz = cue(1, 'ronca'), tt = cue(1, 'trabalha');
    fundo(g, { cy: 1050, forca: 0.85 }); g.fillStyle = 'rgba(28,52,120,.10)'; g.fillRect(0, 0, 1080, 1920);
    T(g, '03:0' + (t > tt ? 1 : 0), 540, 292, 150, { p: 600, ls: -6 }); T(g, 'DA MADRUGADA', 540, 346, 24, { f: 'Mono', p: 500, c: T3, ls: 8 });
    // chatbot
    const a1 = outCubic(seg(t, INI[1], 0.4)), ap = 1 - 0.6 * ss(t, tf - 0.1, tf + 0.25);
    g.save(); g.globalAlpha = ap * a1; g.translate(0, (1 - a1) * 30 + 330 * (1 - inOut(seg(t, tf - 0.35, 0.4)))); janela(g, 90, 410, 900, 268, { titulo: 'chatbot', dir: 'responde' });
    const s = ['Claro! Aqui vão 7 dicas para', 'marcar a sua reunião:'], n = Math.floor(ss(t, tr - 0.5, tr + 0.5) * 48); RR(g, 122, 502, 640, 142, 26, '#222B3A', BD); T(g, s[0].slice(0, n), 152, 562, 37, { al: 'left', p: 400 }); T(g, s[1].slice(0, Math.max(0, n - 27)), 152, 612, 37, { al: 'left', p: 400 });
    if ((t * 2) % 1 < 0.55) RR(g, 156 + Math.min(n - 27, 21) * 17.2 * (n > 27) + (n <= 27 ? n * 17.4 : 0), n > 27 ? 582 : 532, 4, 38, 2, T2); T(g, 'sem mãos', 950, 630, 26, { al: 'right', f: 'Mono', p: 500, c: T3 }); g.restore();
    // agente
    const a2 = outBack(seg(t, tf - 0.12, 0.4), 1.15); if (t > tf - 0.12) {
      const vib = 5 * Math.sin(t * 34) * ss(t, tz, tz + 0.15); em(g, 540 + vib, 1080, 0.9 + 0.1 * a2, 0, () => { g.globalAlpha = cl(a2); brilho(g, 0, 0, 760, '255,107,61', 0.1);
        janela(g, -450, -350, 900, 690, { titulo: 'agente', dir: 'faz', ponto: O, borda: 'rgba(255,107,61,.5)' });
        T(g, 'CAIXA DE ENTRADA', -418, -248, 22, { al: 'left', f: 'Mono', p: 500, c: T3, ls: 4 });
        LINHAS.forEach(([a, b], i) => { const y = -226 + i * 84, ok = ss(t, ta + 0.15 + i * 0.22, ta + 0.3 + i * 0.22); RR(g, -418, y, 836, 72, 16, i === 2 && t > ta + 0.5 ? '#2A3547' : '#1B2331', BD); RR(g, -398, y + 18, 36, 36, 10, ok > 0 ? O : '#2B3648'); if (ok > 0) L(g, [[-390, y + 36], [-382, y + 44], [-370, y + 29]].slice(0, 1 + Math.ceil(ok * 2)), '#fff', 4.5); T(g, a, -342, y + 46, 31, { al: 'left', p: 600 }); T(g, b, 396, y + 46, 26, { al: 'right', p: 400, c: T2 }); });
        // semana: o compromisso encaixa na grade
        T(g, 'AGENDA', -418, 78, 22, { al: 'left', f: 'Mono', p: 500, c: T3, ls: 4 }); const D = ['seg', 'ter', 'qua', 'qui', 'sex'];
        D.forEach((d, i) => { const x = -418 + i * 169; RR(g, x, 98, 160, 214, 16, '#161D29', BD); T(g, d, x + 18, 134, 25, { al: 'left', f: 'Mono', p: 500, c: i === 3 ? TXT : T3 }); [[0, 154, 34], [1, 208, 46], [2, 164, 30], [4, 222, 52], [2, 246, 34]].forEach(([c, y, h]) => { if (c === i) RR(g, x + 12, y, 136, h, 8, '#2A3547'); }); });
        const m = outBack(seg(t, tm + 0.12, 0.34), 1.4); if (t > tm + 0.12) em(g, 169 + 0, 210, mix(1.35, 1, m), 0, () => { brilho(g, 0, 0, 170, '255,107,61', 0.4); RR(g, -68, -44, 136, 92, 12, O); T(g, '15h', 0, -4, 34, { p: 700 }); T(g, 'reunião', 0, 30, 25, { p: 600 }); });
        // as mãos do agente são dois cursores
        const k1 = outCubic(seg(t, ta - 0.25, 0.35)), p1 = [mix(-560, 60, k1), mix(260, -190, k1) + 168 * ss(t, ta + 0.2, ta + 0.75)], k2 = outCubic(seg(t, tm - 0.3, 0.4)); cursor(g, p1[0] + 10 * Math.sin(t * 3), p1[1], 1.05, aperto(t, ta + 0.12)); cursor(g, mix(600, 200, k2), mix(420, 226, k2) + 6 * Math.sin(t * 2.6), 1.05, aperto(t, tm + 0.08)); }); }
    // ronco em onda de áudio
    const zz = ss(t, tz - 0.35, tz); g.save(); g.globalAlpha = 0.4 + 0.6 * zz; for (let i = 0; i < 72; i++) { const e = Math.pow(Math.abs(Math.sin(i * 0.13 + t * 2.2)), 2) * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.7 + t * 9))); RR(g, 236 + i * 8.6, 1448 - 3 - 26 * e * (0.25 + zz), 4, 6 + 52 * e * (0.25 + zz), 2, '#8EA9E6'); } T(g, 'você', 90, 1456, 27, { al: 'left', f: 'Mono', p: 500, c: '#8EA9E6' }); T(g, 'zzz', 990, 1456, 27, { al: 'right', f: 'Mono', p: 500, c: '#8EA9E6' }); g.restore();
    vinheta(g);
  }

  // ------------------------------------------------ fala 2: audição, crachás no palco
  const CR = [['Grok Bot', 'do Musk', 'indicação: o dono'], ['Dots', 'da OpenAI', 'pontual'], ['Duet', 'da Anthropic', 'faz dupla'], ['Muse', 'da Meta', 'trouxe plateia']];
  function cordao(g, x, y, s, r) { em(g, x, y, s, r, () => { L(g, [[-30, -1300], [-9, -276], [9, -276], [30, -1300]], null, 0, { fecha: 1, fill: grad(g, -30, 0, 30, 0, '#1B2331', '#3A475C', '#1B2331') }); }); }
  function cracha(g, n, t, x, y, s, r, gira, luz, cont) {
    const c = CR[n]; em(g, x, y, s, r, () => { g.transform(1 - Math.abs(gira) * 0.3, gira * 0.1, 0, 1, 0, 0);
      RR(g, -26, -292, 52, 40, 9, grad(g, 0, -292, 0, -252, '#C6D1E2', '#5F6C82'));
      janela(g, -212, -262, 424, 520, { r: 34, alto: '#263042', baixo: '#141A24', borda: n === 3 && cont != null ? 'rgba(255,107,61,.65)' : 'rgba(255,255,255,.2)' }); RR(g, -38, -240, 76, 14, 7, '#07090D');
      RR(g, -176, -206, 352, 262, 22, grad(g, 0, -206, 0, 56, '#1A2130', '#0C1017'), BD); g.save(); g.beginPath(); g.roundRect(-176, -206, 352, 262, 22); g.clip(); brilho(g, 0, -120, 210, '140,170,230', 0.22); if (n === 1) { const e = 1.02 + 0.015 * Math.sin(t * 1.6); g.translate(0, -75); g.scale(e, e); g.drawImage(IMG.dots, -178, -133, 356, 265); } else { brilho(g, 0, -75, 200, ['230,236,250', '', '236,140,100', '70,140,255'][n], 0.28); avatar(g, ['grok', '', 'duet', 'muse'][n], 0, -75 + 3 * Math.sin(t * 2 + n), 208); } g.restore();
      T(g, c[0], -174, 120, 58, { al: 'left', p: 700, ls: -1.5 }); T(g, c[1], -172, 160, 30, { al: 'left', p: 400, c: T2 });
      if (cont == null) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-174, 182, 348, 1.4); T(g, c[2], -172, 224, 28, { al: 'left', f: 'Mono', p: 500, c: O, max: 344 }); }
      else { const v = Math.floor(cont).toLocaleString('pt-BR'); brilho(g, 0, 190, 220, '255,107,61', 0.25); T(g, v, 0, 226, 66, { p: 700, c: O, ls: -2, max: 350 }); }
      if (luz < 1) RR(g, -212, -262, 424, 520, 34, `rgba(7,9,13,${0.62 * (1 - luz)})`);
    });
  }
  function c2(g, t) {
    const tn = ['grok', 'dot', 'duet', 'muse'].map(p => cue(2, p)), td = cue(2, 'dez'), u = inOut(seg(t, td - 0.45, 0.6));
    fundo(g, { cy: 760, forca: 1.2 });
    for (const [x, f] of [[170, 0], [540, 2.1], [910, 4.2]]) { const a = Math.sin(t * 1.1 + f) * 150; g.save(); g.globalCompositeOperation = 'lighter'; for (const [l, q] of [[230, 0.045], [130, 0.06]]) L(g, [[x - 8, -20], [x + 8, -20], [x + a + l, 1500], [x + a - l, 1500]], null, 0, { fecha: 1, fill: grad(g, 0, 0, 0, 1500, `rgba(196,214,255,${q * 2.4})`, `rgba(196,214,255,${q})`, 'rgba(196,214,255,0)') }); g.restore(); }
    T(g, 'CANDIDATOS À VAGA', 540, 182, 26, { f: 'Mono', p: 500, c: T2, ls: 8, a: 1 - u }); T(g, 'Audição', 540, 270, 92, { p: 700, ls: -3, a: 1 - u });
    const P0 = [[290, 620], [790, 620], [290, 1180], [790, 1180]], P1 = [[200, 400], [540, 370], [880, 400], [540, 980]];
    const Q = []; for (const n of [0, 1, 2, 3]) { const a = seg(t, tn[n] - 0.2, 0.46); if (a <= 0) continue; const b = outBack(a, 1.1), x = mix(P0[n][0], P1[n][0], u), y = mix(P0[n][1], P1[n][1], u) - (1 - b) * 900; const es = n < 3 ? mix(1, 0.68, u) : mix(1, 1.3, u), ro = Math.sin(t * 1.7 + n) * 0.012 + (1 - b) * 0.1; cordao(g, x, y, es, ro); Q.push(() => cracha(g, n, t, x, y, es, ro, n < 3 ? u * [1, 0, -1][n] : 0, n < 3 ? 1 - u : 1, n === 3 && u > 0.35 ? 1e7 * outCubic(seg(t, td - 0.15, 1.1)) : null)); } Q.forEach(f => f());
    varre(g, t, tn[0], 0.7, 0.1); varre(g, t, tn[1], 0.7, 0.1); varre(g, t, tn[2], 0.7, 0.1); varre(g, t, tn[3], 0.7, 0.1);
    if (t > td) { T(g, 'downloads em 40 dias, só nos EUA', 540, 1412, 36, { p: 600, c: TXT, a: ss(t, td + 0.4, td + 0.7) }); }
    vinheta(g);
    const r = ss(t, td + 0.4, td + 0.8); if (r > 0) T(g, 'fonte: Sensor Tower, via TechCrunch', 540, 1640, 25, { f: 'Mono', p: 500, c: T2, a: r }); const f = ss(t, tn[0] + 0.5, tn[0] + 0.9) * (1 - u); if (f > 0) T(g, 'na fila: Gemini, OpenClaw e outros', 540, 1640, 25, { f: 'Mono', p: 500, c: T2, a: f });
  }

  // ------------------------------------------------ fala 3: os hóspedes de código aberto
  function c3(g, t) {
    const th = [cue(3, 'hermes'), cue(3, 'openbot')], tm = cue(3, 'mensalidade'), tmo = cue(3, 'moram'), tl = cue(3, 'luz'), fim = FIM(3), ap = n => 1 - ss(t, fim - 0.72 + n * 0.08, fim - 0.66 + n * 0.08);
    fundo(g, { cx: 820, cy: 1000, forca: 0.7 * ap(4) }); const ln = 'rgba(206,220,244,.5)';
    g.save(); g.globalAlpha = ap(4);
    T(g, 'CÓDIGO ABERTO', 540, 182, 26, { f: 'Mono', p: 500, c: T2, ls: 8 }); T(g, 'Na sua casa', 540, 278, 96, { p: 700, ls: -3 });
    const casa = [[78, 612], [540, 392], [1002, 612], [1002, 1424], [78, 1424]]; L(g, casa, ln, 2, { fecha: 1, fill: grad(g, 0, 392, 0, 1424, '#151B26', '#1B2331', '#10151E') }); L(g, [[44, 628], [540, 390], [1036, 628]], 'rgba(230,238,250,.8)', 4); RR(g, 78, 1418, 924, 10, 3, '#3A475C');
    for (let i = 0; i < 12; i++) L(g, [[78 + i * 84, 1418], [78 + i * 84 - 10, 1424]], ln, 1); L(g, [[78, 1392], [1002, 1392]], 'rgba(206,220,244,.16)', 1.2); g.restore();
    // geladeira: a única luz do cômodo
    g.save(); g.globalAlpha = ap(1); brilho(g, 850, 1130, 640, '160,200,255', 0.34); g.save(); g.globalCompositeOperation = 'lighter'; L(g, [[766, 880], [766, 1390], [330, 1418], [420, 840]], null, 0, { fecha: 1, fill: grad(g, 766, 0, 380, 0, 'rgba(190,220,255,.2)', 'rgba(190,220,255,0)') }); g.restore();
    RR(g, 758, 826, 208, 566, 20, grad(g, 758, 0, 966, 0, '#AEBBD0', '#5F6C82'), 'rgba(255,255,255,.5)', 1.5); RR(g, 774, 844, 176, 530, 10, grad(g, 0, 844, 0, 1374, '#FFFFFF', '#CFE2FA')); for (let i = 0; i < 4; i++) RR(g, 774, 952 + i * 106, 176, 4, 2, '#8FA4C0');
    RR(g, 792, 884, 30, 66, 7, '#7E8FA8'); RR(g, 800, 872, 14, 16, 3, '#4B5870'); RR(g, 834, 904, 48, 46, 8, '#A9B8CE'); RR(g, 892, 896, 40, 54, 6, '#93A4BD'); RR(g, 790, 1006, 100, 48, 6, '#B98A5E'); T(g, 'pizza', 840, 1038, 22, { f: 'Mono', p: 700, c: '#3A2412' }); if (t < tmo + 0.3) RR(g, 904, 1024, 34, 30, 6, '#7E8FA8');
    L(g, [[758, 828], [690, 856], [690, 1412], [758, 1390]], 'rgba(255,255,255,.5)', 1.5, { fecha: 1, fill: grad(g, 690, 0, 758, 0, '#46546B', '#8392AA') }); RR(g, 700, 1080, 7, 90, 3, '#D8E2F0'); g.restore();
    // medidor de luz
    const g0 = ss(t, tl - 0.15, tl + 0.5), vis = Math.floor(89 + Math.max(0, t - INI[3]) * 4 + 640 * g0); g.save(); g.globalAlpha = ap(2); janela(g, 128, 660, 268, 250, { r: 26 }); bola(g, 262, 760, 70, '#0B0F16', B2); for (let i = 0; i <= 24; i++) { const a = PI * 0.8 + i / 24 * PI * 1.4, q = i % 6 ? 6 : 13, ac = i / 24 < 0.16 + 0.8 * g0; L(g, [[262 + Math.cos(a) * 60, 760 + Math.sin(a) * 60], [262 + Math.cos(a) * (60 - q), 760 + Math.sin(a) * (60 - q)]], ac ? O : T3, 3); } const av = PI * 0.8 + PI * 1.4 * (0.16 + 0.8 * g0) + 0.03 * Math.sin(t * 46) * g0; if (g0 > 0) brilho(g, 262, 760, 130, '255,107,61', 0.4 * g0); L(g, [[262, 760], [262 + Math.cos(av) * 46, 760 + Math.sin(av) * 46]], TXT, 5); bola(g, 262, 760, 8, TXT); T(g, 'R$ ' + vis, 262, 884, 34, { f: 'Mono', p: 700, c: g0 > 0.1 ? O : TXT }); T(g, 'luz', 150, 696, 22, { al: 'left', f: 'Mono', p: 500, c: T3 }); g.restore();
    // três escovas no copo
    g.save(); g.globalAlpha = ap(0); L(g, [[452, 862], [654, 862]], ln, 3); for (const [x, c, r] of [[532, '#8EA9E6', -0.2], [553, '#E8EEF8', 0.02], [572, '#7E8FA8', 0.22]]) em(g, x, 820, 1, r, () => { RR(g, -4, -100, 8, 110, 4, c); RR(g, -4, -112, 17, 26, 3, '#FFFFFF'); }); RR(g, 514, 778, 78, 82, 10, 'rgba(174,192,220,.38)', 'rgba(255,255,255,.45)'); T(g, 'a sua é a azul', 553, 896, 22, { f: 'Mono', p: 500, c: T2 }); g.restore();
    // sofá
    const est = grad(g, 0, 1090, 0, 1400, '#4A5870', '#2B3547'); g.save(); g.globalAlpha = ap(3); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 20; RR(g, 150, 1100, 492, 230, 46, est); g.restore(); RR(g, 150, 1100, 492, 230, 46, est, ln); L(g, [[396, 1112], [396, 1270]], 'rgba(0,0,0,.35)', 2); for (const x of [186, 590]) RR(g, x, 1384, 22, 12, 3, '#8392AA'); g.restore();
    for (const n of [0, 1]) { const e = outCubic(seg(t, th[n] - 0.35, 0.5)); if (e <= 0) continue; const d = outBack(seg(t, tmo - 0.1 + n * 0.12, 0.42), 1.2), x = mix(1260, n ? 514 : 282, e), anda = Math.abs(Math.sin(t * 12)) * 14 * (1 - d) * (e < 1 ? 1 : 0);
      g.save(); g.globalAlpha = ap(3); em(g, x, mix(1190, 1200, d) - anda, 1, mix(0, n ? 0.17 : -0.2, d), () => { brilho(g, 0, -20, 190, n ? '150,150,255' : '235,240,250', 0.22); avatar(g, n ? 'openbot' : 'hermes', 0, -22, 208); }); g.restore(); }
    g.save(); g.globalAlpha = ap(3); RR(g, 122, 1186, 74, 204, 34, est, ln); RR(g, 596, 1186, 74, 204, 34, est, ln); RR(g, 184, 1288, 424, 98, 26, grad(g, 0, 1288, 0, 1386, '#5A6A85', '#38455A'), ln); L(g, [[396, 1298], [396, 1376]], 'rgba(0,0,0,.3)', 2);
    for (const n of [0, 1]) { const v = salto(t, th[n] + 0.1, 0.3); em(g, n ? 514 : 282, 1336, v, 0, () => { RR(g, -86, -27, 172, 54, 27, 'rgba(13,17,24,.92)', 'rgba(255,255,255,.25)'); T(g, n ? 'OpenBot' : 'Hermes', 0, 11, 32, { p: 700 }); }); }
    const ma = outCubic(seg(t, th[0] - 0.2, 0.6)); em(g, mix(1300, 700, ma), 1364, 0.78, 0, () => { RR(g, -26, -84, 52, 30, 10, null, '#8392AA', 7); RR(g, -72, -60, 144, 98, 16, grad(g, 0, -60, 0, 38, '#8392AA', '#4A5870'), ln); RR(g, -44, -34, 88, 44, 8, O); T(g, 'MIT', 0, 0, 31, { p: 700 }); }); g.restore();
    const pr = salto(t, tm - 0.05, 0.34) * ap(0); em(g, 540, 560, pr, 0, () => { brilho(g, 0, 0, 330, '255,107,61', 0.2); janela(g, -262, -50, 524, 92, { r: 46 }); T(g, 'mensalidade', -226, 8, 35, { al: 'left', f: 'Mono', p: 500, c: T2 }); T(g, 'R$ 0', 226, 12, 50, { al: 'right', p: 700, c: O }); });
    vinheta(g); T(g, 'o modelo de IA pode ser pago à parte', 540, 1640, 25, { f: 'Mono', p: 500, c: T2, a: ss(t, tm + 0.3, tm + 0.6) * ap(0) });
    const so = ss(t, fim - 0.45, fim - 0.2); if (so > 0) { brilho(g, 540, 900, 760, '110,125,160', 0.22 * so); g.save(); g.globalAlpha = so; cadeira(g, 540, 1300, 2.2); g.restore(); }
  }
  // troca de cena do estilo: um elemento da interface se abre até virar o quadro
  const cenas = [c0, c1, c2, c3], ORI = [null, [430, 1300, 220, 80], [440, 180, 200, 120], [640, 800, 160, 220]];
  return (g, t, i) => {
    const e = i === 0 ? 1 : outCubic(seg(t, INI[i], 0.42)); if (e >= 1) return cenas[i](g, t);
    cenas[i - 1](g, INI[i] - 0.001); g.fillStyle = `rgba(7,9,13,${0.6 * e})`; g.fillRect(0, 0, 1080, 1920); const [x, y, w, h] = ORI[i];
    g.save(); g.beginPath(); g.roundRect(mix(x, -4, e), mix(y, -4, e), mix(w, 1088, e), mix(h, 1928, e), mix(40, 0, e)); g.save(); g.clip(); cenas[i](g, t); g.restore(); g.strokeStyle = `rgba(255,107,61,${1 - e})`; g.lineWidth = 3; g.stroke(); g.restore();
  };
}
