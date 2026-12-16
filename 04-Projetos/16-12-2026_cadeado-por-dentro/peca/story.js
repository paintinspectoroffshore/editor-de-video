// Cadeado por dentro. Look RS-01 (porcelana, um vermelho, latão, chamada fina); mundo novo: o museu do chaveiro.
(() => {
  const { lerp, clamp, seg, TAU, E } = RS, INK = '#2a2723', RED = '#b5382a', F = '"Segoe UI", Arial, sans-serif', SER = 'Georgia, "Times New Roman", serif';
  let T, R, scene, cam, sun, hemi, env, S = [], M = {}, o = {};
  const std = (c, p = {}) => (M[c + JSON.stringify(p)] ||= new T.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, envMap: env, envMapIntensity: 0.55, ...p }));
  const porc = () => std('#f3efe7'), red = () => std(RED), brass = () => std('#b98a3e', { metalness: 1, roughness: 0.24, envMapIntensity: 1.1 }), steel = () => std('#9aa0a4', { metalness: 1, roughness: 0.28, envMapIntensity: 1 }), dark = () => std('#2b2622', { roughness: 0.8, clearcoat: 0 });
  const add = (g, ...m) => (g.add(...m), g), grp = (p) => { const g = new T.Group(); p && p.add(g); return g; };
  const bate = (u, t, d = 0.5) => (u < t ? 0 : Math.exp(-(u - t) / (d * 0.4)) * Math.sin((u - t) * 26)); // batida que amortece

  // ---- mecânica: 5 pinos. A linha de corte fica em y = CORTE; a chave certa põe todo pino exatamente nela
  const X = [-2.2, -1.1, 0, 1.1, 2.2], CORTE = 1.15, FUNDO = -0.85, CERTA = [-0.15, 0.1, -0.35, 0, -0.25], ERRADA = [0.1, -0.35, 0.05, -0.4, 0.1], TAMPA = 4.55;
  const pontos = (h) => { const p = [[-3.05, -0.75], [-2.75, -0.3]]; X.forEach((x, i) => { p.push([x - 0.17, h[i]], [x + 0.17, h[i]]); if (i < 4) p.push([x + 0.55, Math.max(h[i], h[i + 1]) + 0.16]); }); p.push([2.75, 0.12], [3.5, 0.12]); return p; };
  const topo = (h, x) => { const p = pontos(h); if (x <= p[0][0]) return FUNDO; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return 0.12; };
  const chave = (h, mat) => {
    const g = grp(), s = new T.Shape(), p = pontos(h); s.moveTo(-3.05, -0.9); p.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(3.5, -0.9); s.closePath();
    const b = new T.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); g.add(R3.mesh(b, mat, 0, 0, -0.08));
    const a = new T.Shape(); a.absarc(4.75, -0.39, 1.35, 0, TAU); const f = new T.Path(); f.absarc(5.35, -0.39, 0.36, 0, TAU); a.holes.push(f);
    g.add(R3.mesh(new T.ExtrudeGeometry(a, { depth: 0.2, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 48 }), mat, 0, 0, -0.1)); return g;
  };
  const mola = () => { const p = []; for (let i = 0; i <= 150; i++) { const a = (i / 150) * TAU * 7; p.push(new T.Vector3(Math.cos(a) * 0.24, i / 150, Math.sin(a) * 0.24)); } return new T.TubeGeometry(new T.CatmullRomCurve3(p), 260, 0.045, 8); };
  const pinoB = (r, L, m) => R3.mesh(new T.LatheGeometry([[0.001, 0], [r * 0.45, 0.02], [r, r * 0.75], [r, L - 0.03], [r - 0.03, L], [0.001, L]].map(([a, b]) => new T.Vector2(a, b)), 40), m);
  const pinoC = (r, L, m) => R3.mesh(new T.LatheGeometry([[0.001, 0], [r - 0.03, 0], [r, 0.03], [r, L - 0.06], [r - 0.06, L], [0.001, L]].map(([a, b]) => new T.Vector2(a, b)), 40), m);

  /** o miolo em fatia: carcaça de porcelana, cilindro de latão, cinco canais, pinos, contrapinos e molas */
  const corte = (pai) => {
    const g = grp(pai), c = { g, pb: [], pc: [], ml: [] }; g.add(R3.rbox(6.9, 3.75, 0.7, 0.16, porc(), 0, 3.08, -0.95)); c.miolo = grp(g); c.miolo.add(R3.rbox(6.9, 2.3, 0.62, 0.1, brass(), 0, 0, -0.95), R3.box(6.92, 1.06, 0.1, dark(), 0, -0.36, -0.62));
    g.add(R3.rbox(6.9, 0.55, 0.7, 0.14, porc(), 0, -1.47, -0.95));
    X.forEach((x, i) => { g.add(R3.box(0.74, 3.35, 0.1, dark(), x, 2.86, -0.6)); c.miolo.add(R3.box(0.74, 1.1, 0.1, dark(), x, 0.6, -0.62));
      const L = CORTE - CERTA[i]; c.pb[i] = pinoB(0.3, L, red()); c.pc[i] = pinoC(0.3, 1.1, brass()); c.ml[i] = R3.mesh(c.geo ||= mola(), steel()); for (const m of [c.pb[i], c.pc[i], c.ml[i]]) { m.position.set(x, 0, -0.22); g.add(m); } });
    g.add(R3.cyl(0.07, 0.07, 2.2, 14, brass(), -2, -2.8, -0.95), R3.cyl(0.07, 0.07, 2.2, 14, brass(), 2, -2.8, -0.95), R3.cyl(3.6, 3.7, 0.4, 72, porc(), 0, -4.05, -0.95), R3.cyl(3.72, 3.72, 0.06, 72, brass(), 0, -3.98, -0.95));
    /** alt(i) = altura do pé do pino; queda(i) 0..1 = pino chegando de cima */
    c.pose = (alt, queda = () => 1, aperto = 0) => X.forEach((x, i) => { const L = CORTE - CERTA[i], q = queda(i), y = alt(i) + (1 - q) * 5, t = y + L + 0.02 + aperto * (i % 2 ? 0.14 : 0.2); c.pb[i].position.y = y; c.pc[i].position.y = t; const h = TAMPA - (t + 1.1); c.ml[i].position.y = t + 1.1; c.ml[i].scale.y = Math.max(0.2, h); for (const m of [c.pb[i], c.pc[i], c.ml[i]]) m.visible = q > 0.02; c.ml[i].visible = q > 0.6; });
    return c;
  };
  /** o cadeado inteiro */
  const cadeado = (pai) => {
    const g = grp(pai), c = { g }; g.add(R3.rbox(4.7, 4.1, 1.9, 0.5, porc(), 0, 2.05, 0, 6), R3.rbox(4.78, 0.2, 1.98, 0.09, red(), 0, 3.35, 0), R3.rbox(4.78, 0.12, 1.98, 0.05, brass(), 0, 0.75, 0));
    const e = R3.cyl(0.95, 0.95, 0.14, 64, brass(), 0, 1.98, 1); e.rotation.x = Math.PI / 2; c.roda = grp(g); c.roda.position.set(0, 1.98, 1.09); const b = R3.cyl(0.62, 0.62, 0.08, 48, steel()); b.rotation.x = Math.PI / 2; c.roda.add(b, R3.box(0.17, 0.8, 0.06, dark(), 0, 0, 0.03)); g.add(e);
    for (const x of [-1.42, 1.42]) g.add(R3.cyl(0.42, 0.42, 0.14, 40, brass(), x, 4.14, 0));
    c.arco = grp(g); c.arco.position.set(-1.42, 4.1, 0); const p = [new T.Vector3(0, -0.9, 0), new T.Vector3(0, 0.2, 0), new T.Vector3(0, 1.1, 0)]; for (let i = 1; i < 12; i++) { const a = Math.PI - (i / 12) * Math.PI; p.push(new T.Vector3(1.42 + Math.cos(a) * 1.42, 1.1 + Math.sin(a) * 1.42, 0)); } p.push(new T.Vector3(2.84, 1.1, 0), new T.Vector3(2.84, 0.2, 0), new T.Vector3(2.84, -0.45, 0));
    c.arco.add(R3.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 120, 0.27, 24), steel())); return c;
  };
  const chao = (g, y) => { const m = R3.mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: 0.2 })); m.rotation.x = -Math.PI / 2; m.position.y = y; g.add(m); return m; };
  const etiqueta = () => { const g = grp(), tx = R3.tex(512, 256, (c) => { c.fillStyle = '#f7f0dd'; c.fillRect(0, 0, 512, 256); c.strokeStyle = RED; c.lineWidth = 10; c.strokeRect(22, 22, 468, 212); c.fillStyle = INK; c.textAlign = 'center'; c.font = '600 66px Georgia'; c.fillText('CASA DA', 256, 116); c.fillText('SOGRA', 256, 192); }); const m = R3.mesh(new T.BoxGeometry(2.5, 1.25, 0.05), new T.MeshStandardMaterial({ map: tx, roughness: 0.8 })); m.position.y = -1.25; g.add(m, R3.cyl(0.025, 0.025, 0.75, 8, brass(), 0, -0.3, 0)); return g; };

  const CENA = [
    { fundo: ['#fbf9f4', '#ece6da', '#d6cdbd'], sol: 2.5, ceu: 1.25, cor: '#fff4e2', cam: (k) => { const a = lerp(-0.16, 0.1, k.p), z = lerp(29, 25, seg(k.u, 1.6, 2.5, 'io')); return [Math.sin(a) * z, 5.4, Math.cos(a) * z, 0, 3.0, 0, 32]; },
      pose: (k) => o.pend.forEach((p, i) => { p.rotation.z = 0.1 * Math.sin(k.t * 3 + i) * seg(k.u, 0.6, 1.3) + bate(k.u, 0.97 + i * 0.05, 1.2) * 0.12; p.rotation.y = i === 2 ? 0.15 : 0.5 * Math.sin(i * 2 + k.t * 0.5); p.position.y = p.userData.y - (i === 2 ? 0.75 * seg(k.u, 1.75, 2.25, 'back') : 0); }) },
    { fundo: ['#f4f8f9', '#dfe7e8', '#bccacd'], sol: 2.1, ceu: 1.45, cor: '#eaf4ff', cam: (k) => { const q = seg(k.u, 0, 3.4, 'io'); return [lerp(-5, 3.2, q), lerp(3.4, 2.6, q), lerp(28, 25.5, q), 0, -0.45, 0, 32]; },
      pose: (k) => o.c2.pose(() => FUNDO, (i) => seg(k.u, 0.75 + i * 0.19, 1.2 + i * 0.19, 'bounce'), 0.75 * Math.max(0, Math.sin((k.u - 2.3) * 9)) * seg(k.u, 2.29, 2.5) * (1 - seg(k.u, 3.1, 3.4))) },
    { escuro: 1, fundo: ['#4a3f36', '#2a2420', '#15110f'], sol: 3.4, ceu: 0.28, cor: '#ffcf94', cam: (k) => { const a = lerp(0.42, 0.16, seg(k.u, 0, 3.9, 'io')); return [Math.sin(a) * 27, 3.2, Math.cos(a) * 27, 0, -0.95, 0, 32]; },
      pose: (k) => { const sep = seg(k.u, 0.9, 1.5, 'back') * (1 - seg(k.u, 2.0, 2.45, 'io')); o.cima.position.y = 1.85 + 1.15 * sep; o.baixo.position.y = -0.35 - 0.75 * sep; o.cima.position.z = o.baixo.position.z = 0.62 + 1.5 * sep; const t = k.u - 2.95; o.disco.rotation.z = t > 0 ? -0.075 * Math.abs(Math.sin(t * 8.5)) * Math.exp(-t * 0.9) : 0; o.cima.rotation.z = o.baixo.rotation.z = o.disco.rotation.z * 0.35; } },
    { fundo: ['#f7ddd3', '#e3b3a4', '#b57264'], sol: 2.3, ceu: 0.95, cor: '#ffd9cc', cam: (k) => [lerp(2.2, 1.2, k.p) + 0.05 * bate(k.u, 3.15, 1), 1.2, lerp(36.5, 34.5, k.p), 1.5, -1.3, 0, 32],
      pose: (k) => { const x = 8 * (1 - seg(k.u, 0.05, 1.15, 'io')), tr = 0.07 * bate(k.u, 3.12, 1.4); o.e4.position.set(x + tr, 0, -0.42); o.c4.miolo.rotation.x = 0.05 * bate(k.u, 3.12, 1.4); o.c4.g.position.x = tr * 0.6; o.c4.pose((i) => Math.max(FUNDO, topo(ERRADA, X[i] - x))); o.tag.rotation.z = 0.2 * Math.sin(k.t * 4) * (1 - 0.6 * k.p) + 0.35 * bate(k.u, 3.12, 1.6); } },
    { fundo: ['#fff6dc', '#f3dca4', '#cfa55a'], sol: 3.0, ceu: 1.15, cor: '#ffe3a6', cam: (k) => { const q = seg(k.u, 0.8, 3.2, 'io'); return [lerp(4.5, -1.2, q), lerp(4.4, 1.8, q), lerp(36, 33, q), 1.3, -1.25, 0, 32]; },
      pose: (k) => { const x = 8 * (1 - seg(k.u, 0.0, 1.15, 'io')); o.e5.position.set(x, 0, -0.42); o.c5.pose((i) => Math.max(FUNDO, topo(CERTA, X[i] - x))); const q = seg(k.u, 2.05, 2.8, 'io'); o.fio.visible = q > 0.01; o.fio.scale.y = Math.max(0.01, q); o.fio.position.x = -3.7 + 3.7 * q; o.luz.forEach((b, i) => { const s = seg(k.u, 2.05 + i * 0.13, 2.35 + i * 0.13, 'back'); b.visible = s > 0.01; b.scale.setScalar(Math.max(0.01, s)); }); } },
    { fundo: ['#ffffff', '#eaf1f3', '#c9d8dc'], sol: 2.9, ceu: 1.35, cor: '#fff8ec', cam: (k) => { const a = lerp(-0.42, 0.24, seg(k.u, 0, 3.6, 'io')) - 0.05 * seg(k.u, 3.6, 7), z = lerp(21, 25, seg(k.u, 1.6, 3.2, 'io')); return [Math.sin(a) * z, lerp(2.6, 3.4, k.p), Math.cos(a) * z, 0.35, 2.35, 0, 32]; },
      pose: (k) => { const g = seg(k.u, 0.6, 1.25, 'io') * (Math.PI / 2), ab = seg(k.u, 1.85, 2.3, 'back'), s = seg(k.u, 2.35, 3.3, 'io'); o.a6.roda.rotation.z = -g; o.a6.arco.position.y = 4.1 + 1.0 * ab; o.a6.arco.rotation.y = -0.75 * seg(k.u, 2.0, 2.7, 'out3'); o.a6.g.rotation.z = 0.03 * bate(k.u, 1.9, 1);
        const c = o.e6; c.position.set(lerp(0, -0.35, s), lerp(2.0, 7.9, s) + 0.08 * Math.sin(k.t * 1.6) * s, lerp(2.2, 3.2, s)); c.rotation.set(0, lerp(-Math.PI / 2, 0.3, s), 0); o.giro.rotation.x = -g * (1 - s) - Math.PI * s; o.giro.rotation.z = 0.1 * s; c.scale.setScalar(lerp(0.36, 0.52, s)); } },
  ];

  const render = (k) => { const c = CENA[k.i]; S.forEach((g, i) => (g.visible = i === k.i)); c.pose(k); sun.intensity = c.sol; sun.color.set(c.cor); hemi.intensity = c.ceu; const [x, y, z, a, b, d, f] = c.cam(k); cam.position.set(x, y, z); cam.lookAt(a, b, d); cam.fov = f; cam.updateProjectionMatrix(); scene.updateMatrixWorld(true); R.render(scene, cam); return R.domElement; };
  const naTela = (g, x, y, z) => { const v = new T.Vector3(x, y, z); g.localToWorld(v); v.project(cam); return [(v.x * 0.5 + 0.5) * 720, (0.5 - v.y * 0.5) * 1280]; };
  /** chamada fina: ponto no objeto, linha até o lado, versalete e itálico */
  const call = (g, a, x, y, s, sub, q, esc) => { if (q <= 0) return; const c = esc ? '#f6ead6' : INK, r = x > a[0], e = E.out3(q), dx = x + (r ? 34 : -34); g.globalAlpha = Math.min(1, q * 1.5); g.strokeStyle = c; g.lineWidth = 1.8; g.beginPath(); g.moveTo(...a); g.lineTo(lerp(a[0], x, e), lerp(a[1], y, e)); if (q >= 1) g.lineTo(dx, y); g.stroke(); RS.disc(g, a[0], a[1], 5, c); if (q >= 1) { const al = r ? 'left' : 'right'; RS.text(g, s.toUpperCase(), dx, y - 12, { font: F, size: 23, weight: 600, color: c, ls: 3, align: al }); if (sub) RS.text(g, sub, dx, y + 26, { font: SER, size: 27, weight: 400, style: 'italic', color: esc ? '#d8c3a0' : '#6d655a', align: al }); } g.globalAlpha = 1; };
  const P = (k, a, b) => seg(k.u, a, a + 0.3) * (b ? 1 - seg(k.u, b, b + 0.2) : 1);
  const FRENTE = [
    (g, k) => { call(g, naTela(o.pend[2], 0, -3.9, 0.1), 490, 335, 'Só uma', 'serve aqui', P(k, 0.9)); },
    (g, k) => { call(g, naTela(o.c2.ml[1], 0, 0.5, 0.2), 250, 84, 'Mola', 'empurra', P(k, 2.3)); call(g, naTela(o.c2.pb[3], 0.1, 0.8, 0.3), 530, 800, 'Pino', 'são cinco', P(k, 1.75)); },
    (g, k) => { call(g, naTela(o.cima, 0.8, 1.2, 0.3), 470, 96, 'Em cima', 'contrapino', P(k, 1.25), 1); call(g, naTela(o.baixo, -0.8, 1.2, 0.3), 210, 96, 'Embaixo', 'pino', P(k, 1.5, 2.75), 1); call(g, naTela(o.disco, -1.75, 0.5, 0.6), 210, 96, 'Miolo', 'preso', P(k, 3.0), 1); },
    (g, k) => { const q = seg(k.u, 1.6, 2.6, 'io'); if (q > 0) { const p = X.map((x, i) => naTela(o.c4.pb[i], 0, CORTE - CERTA[i] + 0.01, 0.31)); g.strokeStyle = '#c81e10'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); const n = q * 4; g.moveTo(...p[0]); for (let i = 1; i <= 4; i++) { const f = clamp(n - i + 1); if (f <= 0) break; g.lineTo(lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)); } g.stroke(); p.forEach((c, i) => n >= i && RS.disc(g, c[0], c[1], 8, '#c81e10')); call(g, p[2], 400, 190, 'Corte', 'fora do lugar', P(k, 2.3)); } },
    (g, k) => { call(g, naTela(o.c5.g, 3.3, CORTE, -0.1), 440, 190, 'Linha só', 'miolo livre', P(k, 2.6)); },
    (g, k) => { const p = naTela(o.giro, -0.55, 0.2, 0.1); call(g, p, 470, 330, 'Os dentes', 'são o segredo', P(k, 3.5)); },
  ];

  RS.define({
    three: true, scenes: CENA.map((c, i) => (g, k) => { const l = g.createRadialGradient(340, 470, 60, 360, 620, 900); c.fundo.forEach((x, n) => l.addColorStop([0, 0.6, 1][n], x)); g.fillStyle = l; g.fillRect(0, 0, 720, 1280); g.drawImage(render(k), 0, 0, 720, 1280); FRENTE[i](g, k); }),
    transition: 'fade', transDur: 0.35, creep: 0.012,
    init() {
      T = THREE; R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(1080, 1920, false); R.setClearColor(0, 0); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08;
      scene = new T.Scene(); cam = new T.PerspectiveCamera(32, 720 / 1280, 0.1, 300);
      env = R3.env(R, (g, a, b) => { g.fillStyle = RS.vgrad(g, [[0, '#ffffff'], [0.5, '#e6e0d5'], [1, '#b9b0a1']], 0, b); g.fillRect(0, 0, a, b); g.fillStyle = '#fff'; g.fillRect(a * 0.08, b * 0.1, a * 0.16, b * 0.45); g.fillStyle = '#6d665c'; g.fillRect(a * 0.36, b * 0.15, a * 0.05, b * 0.6); g.fillRect(a * 0.8, b * 0.15, a * 0.06, b * 0.6); });
      sun = R3.sun(scene, { color: '#fff4e2', power: 2.5, pos: [-9, 15, 15], size: 13, soft: 7 }); hemi = new T.HemisphereLight('#ffffff', '#d9cdb9', 1.25); scene.add(hemi); S = CENA.map(() => grp(scene));
      // 1 · vitrine: cadeado fechado e cinco chaves penduradas
      chao(S[0], 0); S[0].add(R3.cyl(3.5, 3.6, 0.6, 80, porc(), 0, 0.3, 0), R3.cyl(3.63, 3.63, 0.07, 80, brass(), 0, 0.5, 0)); o.a1 = cadeado(S[0]); o.a1.g.position.y = 0.6; o.a1.g.scale.setScalar(0.85);
      o.pend = X.map((x, i) => { const p = grp(S[0]); p.userData.y = 11.6 + (i % 2 ? 0.35 : 0); p.position.set(x * 0.8, p.userData.y, i % 2 ? -0.8 : 0.2); const c = chave([CERTA.map((v, j) => v + (j % 2 ? -0.2 : 0.1)), ERRADA, CERTA, [0, 0, -0.4, 0.1, -0.3], [-0.4, 0.1, -0.1, -0.4, 0]][i], i === 2 ? red() : brass()); c.scale.setScalar(0.27); c.rotation.z = Math.PI / 2; c.position.set(-0.11, -3.1, 0); p.add(c, R3.cyl(0.018, 0.018, 4, 8, brass(), 0, 0.28, 0)); return p; });
      // 2, 4, 5 · o miolo em fatia
      o.c2 = corte(S[1]); o.c4 = corte(S[3]); o.c5 = corte(S[4]); [1, 3, 4].forEach((i) => chao(S[i], -4.25));
      // 3 · o pino ampliado, na boca do miolo
      const s = new T.Shape(); s.moveTo(-3, -3.4); s.lineTo(3, -3.4); s.lineTo(3, 4.3); s.lineTo(-3, 4.3); s.closePath(); const f = new T.Path(); f.absarc(0, -0.7, 2.28, 0, TAU); s.holes.push(f); S[2].add(R3.mesh(new T.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, curveSegments: 80 }), porc(), 0, 0, -0.9));
      S[2].add(R3.box(1.5, 2.9, 0.1, dark(), 0, 2.85, 0.06)); o.disco = grp(S[2]); o.disco.position.y = -0.7; const d = R3.cyl(2.18, 2.18, 1, 96, brass(), 0, 0, -0.4); d.rotation.x = Math.PI / 2; o.disco.add(d, R3.box(1.5, 2.05, 0.08, dark(), 0, 1.08, 0.12), R3.box(0.34, 1.4, 0.08, dark(), 0, -0.75, 0.12)); for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * 0.12); o.disco.add(R3.cyl(0.06, 0.06, 0.06, 16, dark(), Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0.12)); o.disco.children.at(-1).rotation.x = Math.PI / 2; }
      o.baixo = pinoB(0.62, 2.16, red()); o.cima = pinoC(0.62, 1.7, std('#d9a552', { metalness: 1, roughness: 0.2, envMapIntensity: 1.3 })); S[2].add(o.baixo, o.cima, R3.cyl(0.09, 0.09, 2, 16, brass(), 0, -4.4, -0.45), R3.cyl(2.4, 2.5, 0.3, 64, porc(), 0, -5.4, -0.45)); chao(S[2], -5.55);
      o.e4 = chave(ERRADA, steel()); S[3].add(o.e4); o.tag = etiqueta(); o.tag.position.set(5.35, -1.25, 0.2); o.tag.scale.setScalar(0.95); o.e4.add(o.tag);
      o.e5 = chave(CERTA, red()); S[4].add(o.e5); o.fio = R3.cyl(0.055, 0.055, 7.4, 12, new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), 0, CORTE + 0.01, 0.2); o.fio.rotation.z = Math.PI / 2; o.fio.castShadow = false; S[4].add(o.fio); o.luz = X.map((x) => { const b = R3.mesh(new T.SphereGeometry(0.15, 24, 16), new T.MeshBasicMaterial({ color: '#fffbe6' }), x, CORTE + 0.01, 0.2); b.castShadow = false; S[4].add(b); return b; });
      // 6 · aberto
      chao(S[5], 0); S[5].add(R3.cyl(3.5, 3.6, 0.3, 80, porc(), 0, 0.15, 0), R3.cyl(3.63, 3.63, 0.07, 80, red(), 0, 0.2, 0)); o.a6 = cadeado(S[5]); o.a6.g.position.y = 0.3; o.a6.g.scale.setScalar(0.85); o.e6 = grp(S[5]); o.giro = grp(o.e6); const c6 = chave(CERTA, red()); c6.position.y = 0.39; o.giro.add(c6); const c7 = chave(ERRADA, steel()); c7.scale.setScalar(0.4); c7.rotation.set(-Math.PI / 2, 0, 0.5); c7.position.set(-1.2, 0.42, 2.75); S[5].add(c7);
    },
    after: (g, k) => RS.grain(g, 0.05, k.t),
    caption: (g, k) => RS.caption(g, k, k.i === 2 ? { font: SER, size: 50, weight: 400, y: 984, color: '#fbf1e0', hi: '#ff8a6b', shadow: null, stroke: 'rgba(22,17,14,.9)', sw: 14, maxw: 610 } : { font: SER, size: 50, weight: 400, y: 984, color: INK, hi: '#a82a1c', shadow: null, stroke: 'rgba(246,240,230,.92)', sw: 14, maxw: 610 }),
    sound: { music: 'lofi', bpm: 72, bed: 0.22, ui: 'tick', cut: 'swish', hit: 'chime', open: null, boom: 0.4 },
  });
})();
