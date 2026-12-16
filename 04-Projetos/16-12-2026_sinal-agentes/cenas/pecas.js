// Peças do mundo: a loja de madrugada e o agente como objeto (módulo, celular, placa-mãe, atendente de pontos)
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const PI2 = Math.PI * 2;
export const bloco = (K, w, h, d, R, m, pos, rot) => K.mundo.malha(new RoundedBoxGeometry(w, h, d, 4, R), typeof m === 'number' ? new K.THREE.MeshStandardMaterial({ color: m, roughness: .5, metalness: .1, envMapIntensity: .6 }) : m, pos, rot);
export const face = (K, w, h, map, o = {}) => { const m = new K.THREE.Mesh(new K.THREE.PlaneGeometry(w, h), new K.THREE.MeshStandardMaterial({ map, roughness: .45, metalness: .1, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .5, envMapIntensity: .3, ...o })); m.receiveShadow = true; return m; };
export const aco = (K, c = 0x6f7480, q = .34, o = {}) => K.mat.metal(c, q, { envMapIntensity: .95, bumpScale: .06, ...o });

// bancada com malha técnica e quina iluminada (composição da abertura do estilo)
export function bancada(K, Y) {
  const { THREE, mundo, scene } = K, mesa = mundo.piso({ tam: 12, cor: 0x0a0a09, passo: .42, rough: .9 }); mesa.scale.y = .27; mesa.position.set(0, Y, .48); mesa.traverse(o => { if (o.isMesh) { o.material.envMapIntensity = .12; o.material.color.multiplyScalar(.45); } }); scene.add(mesa);
  for (const [z, c] of [[2.1, 0x5d5c55], [-1.1, 0x2a2a27]]) scene.add(mundo.malha(new THREE.BoxGeometry(12, .013, .012), new THREE.MeshBasicMaterial({ color: c }), [0, Y, z]));
  const p = []; for (let i = 0; i <= 10; i++) { const z = -1.1 + .32 * i; p.push(new THREE.Vector3(-5, Y + .004, z), new THREE.Vector3(5, Y + .004, z)); } for (let i = -11; i <= 11; i++) p.push(new THREE.Vector3(i * .42, Y + .004, -1.1), new THREE.Vector3(i * .42, Y + .004, 2.1));
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p), new THREE.LineBasicMaterial({ color: 0x262622 })));
}

// conversa no celular (cinza e branco: verde é só do sinal) ou tela bloqueada do desfecho
export const tela = (K, fim) => K.mat.desenhada(620, 1280, (g, w, h) => {
  const tx = (s, x, y, t, p = 400, c = '#fff', al = 'left') => { g.font = `${p} ${t}px Inter`; g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); }, bal = (x, y, W, H, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, W, H, 26); g.fill(); };
  g.fillStyle = '#0c0e10'; g.fillRect(0, 0, w, h); tx(fim ? '03:02' : '03:00', 44, 58, 28, 600); g.fillStyle = '#ddd'; g.fillRect(520, 36, 50, 24); g.fillStyle = '#0c0e10'; g.fillRect(526, 41, 26, 14);
  if (fim) { tx('03:02', w / 2, 330, 168, 600, '#fff', 'center'); tx('quarta-feira, 16 de dezembro', w / 2, 400, 32, 400, '#b9bec2', 'center'); bal(34, 610, w - 68, 250, '#2b3035'); g.fillStyle = '#0c0e10'; g.beginPath(); g.roundRect(64, 642, 70, 70, 18); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(99, 677, 18, 0, 7); g.stroke(); tx('Agente da loja', 156, 690, 34, 700); tx('agora', w - 64, 690, 26, 400, '#b9bec2', 'right'); tx('12 pedidos prontos.', 64, 772, 42, 600); tx('Volta a dormir.', 64, 826, 42, 600); bal(60, 884, w - 120, 60, '#1a1d20'); return; }
  g.fillStyle = '#1a1e21'; g.fillRect(0, 84, w, 124); g.fillStyle = '#4b5359'; g.beginPath(); g.arc(98, 146, 40, 0, 7); g.fill(); g.fillStyle = '#9aa3a9'; g.beginPath(); g.arc(98, 134, 15, 0, 7); g.fill(); g.beginPath(); g.ellipse(98, 172, 26, 16, 0, Math.PI, 0); g.fill(); tx('Cliente', 158, 140, 36, 700); tx('online', 158, 180, 26, 400, '#a9b1b6');
  for (let i = 0; i < 150; i++) { g.fillStyle = 'rgba(255,255,255,.018)'; g.beginPath(); g.arc(K.ruido(i, 3) * w, 220 + K.ruido(i, 9) * 960, 10, 0, 7); g.fill(); }
  bal(232, 250, 156, 50, '#1d2226'); tx('HOJE', 310, 285, 24, 600, '#aab2b7', 'center'); bal(30, 340, 470, 204, '#2c3338'); tx('Oi! Tem o tênis', 62, 400, 46, 500); tx('preto, número 42?', 62, 460, 46, 500); tx('03:00', 470, 520, 26, 400, '#a3abb0', 'right');
  bal(170, 580, 420, 150, '#e9ecee'); tx('Tem, sim. Separo', 202, 640, 42, 500, '#15181a'); tx('agora?', 202, 694, 42, 500, '#15181a'); tx('03:00', 560, 706, 26, 400, '#5c6469', 'right'); bal(30, 766, 250, 104, '#2c3338'); tx('Pode!', 62, 832, 46, 500);
  bal(24, h - 130, w - 150, 88, '#23292d'); tx('Mensagem', 64, h - 74, 34, 400, '#8b9499'); g.fillStyle = '#e9ecee'; g.beginPath(); g.arc(w - 72, h - 86, 44, 0, 7); g.fill(); g.fillStyle = '#15181a'; g.beginPath(); g.moveTo(w - 88, h - 108); g.lineTo(w - 50, h - 86); g.lineTo(w - 88, h - 64); g.fill();
});
export function celular(K, { fim = false, suporte = true } = {}) { // 0,62 x 1,27; frente em +z
  const { THREE, mundo, mat } = K, o = new THREE.Group(), T = tela(K, fim); o.add(bloco(K, .66, 1.33, .075, .035, aco(K, 0x8a8f98, .28)), bloco(K, .645, 1.315, .078, .035, new THREE.MeshStandardMaterial({ color: 0x030405, roughness: .08, envMapIntensity: .5 })));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.24), new THREE.MeshBasicMaterial({ map: T })); s.position.z = .0405; o.add(s); o.userData.tela = s; o.add(mundo.malha(new THREE.CylinderGeometry(.012, .012, .004, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }), [0, .595, .041], [Math.PI / 2, 0, 0]));
  for (const [y, h] of [[.3, .14], [.12, .2]]) o.add(bloco(K, .012, h, .03, .005, aco(K, 0x9aa0aa, .25), [-.334, y, 0]));
  if (suporte) { const m = aco(K, 0x33373d, .42); o.add(bloco(K, .46, .05, .2, .02, m, [0, -.66, .05]), bloco(K, .1, .6, .035, .015, m, [0, -.42, -.12], [.28, 0, 0]), bloco(K, .46, .035, .46, .016, m, [0, -.72, -.06]), bloco(K, .46, .07, .025, .01, m, [0, -.63, .145])); }
  return o;
}

// o agente como objeto: caixa de metal com aletas, visor redondo com o anel do sinal, contatos de ouro
export function modulo(K, { nome = 'AGENTE', simples = false } = {}) { // 1 x ,62 x ,72; frente em +z
  const { THREE, mat, mundo, acaso } = K, o = new THREE.Group(), r = acaso(nome.length + 3), corpo = aco(K, 0x6b727c, .4, { emissive: 0x0d0f12 }), esc = aco(K, 0x24282d, .5), claro = aco(K, 0xb9bfc8, .28);
  o.add(bloco(K, 1, .5, .72, .045, corpo, [0, .25, 0]), bloco(K, .94, .06, .66, .02, esc, [0, .0, 0]));
  for (let i = 0; i < (simples ? 9 : 14); i++) { const n = simples ? 8 : 13; o.add(bloco(K, .03, .12, .6, .008, corpo, [-.43 + .86 * i / n, .55, 0])); }
  const t = mat.desenhada(800, 400, (g, w, h) => { const G = g.createLinearGradient(0, 0, w, h); G.addColorStop(0, '#4a5057'); G.addColorStop(.5, '#2c3035'); G.addColorStop(1, '#1b1e22'); g.fillStyle = G; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${r() * .05})`; g.fillRect(r() * w, r() * h, 40 + r() * 160, 1); }
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.beginPath(); g.roundRect(18, 18, w - 36, h - 36, 26); g.stroke(); g.fillStyle = '#eef1f3'; g.letterSpacing = '5px'; g.font = `700 ${nome.length > 8 ? 50 : 62}px Inter`; g.fillText(nome, 385, 160); g.letterSpacing = '0px'; g.font = '500 25px Inter'; g.fillStyle = '#9aa3aa'; g.fillText('ENTRADA  24 V', 388, 212); g.fillText('SAÍDA  TAREFA', 388, 248);
    for (let i = 0; i < 18; i++) { g.fillStyle = r() < .6 ? '#8b949b' : '#3b4147'; g.fillRect(388 + i * 20, 286, 11, 40); } });
  const f = face(K, .95, .46, t, { roughness: .4, metalness: .5 }); f.position.set(0, .25, .362); o.add(f);
  for (const [x, y] of [[-.45, .05], [.45, .05], [-.45, .45], [.45, .45]]) o.add(mundo.malha(new THREE.CylinderGeometry(.016, .016, .012, 12), claro, [x, y, .366], [Math.PI / 2, 0, 0]));
  const vz = [-.25, .25, .366]; o.add(mundo.malha(new THREE.TorusGeometry(.155, .022, 12, 48), claro, vz), mundo.malha(new THREE.CylinderGeometry(.145, .145, .02, 40), new THREE.MeshStandardMaterial({ color: 0x040506, roughness: .12 }), vz, [Math.PI / 2, 0, 0]));
  const led = new THREE.Mesh(new THREE.TorusGeometry(.09, .011, 8, 40), new THREE.MeshBasicMaterial({ color: '#C9F24D' })), olho = new THREE.Mesh(new THREE.CircleGeometry(.03, 24), new THREE.MeshBasicMaterial({ color: '#C9F24D' })); led.position.set(-.25, .25, .379); olho.position.set(-.25, .25, .379); o.add(led, olho);
  for (let i = 0; i < 12; i++) o.add(mundo.malha(new THREE.BoxGeometry(.045, .03, .05), mat.metal(0xf0bf4c, .25, { emissive: 0x3a2804 }), [-.4 + i * .073, -.02, .34]));
  o.userData.sinal = k => { led.material.color.set('#C9F24D').multiplyScalar(k); olho.material.color.set('#C9F24D').multiplyScalar(k); }; o.userData.olho = new THREE.Vector3(...vz); return o;
}

// placa-mãe escura: trilhas em 45 graus, barramentos paralelos, peças pequenas e furos dourados
export const placaMae = (K, W = 1500, H = 1500, sem = 31) => K.mat.desenhada(W, H, g => {
  const r = K.acaso(sem), ret = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; const G = g.createLinearGradient(0, 0, W, H); G.addColorStop(0, '#22282a'); G.addColorStop(.5, '#14181a'); G.addColorStop(1, '#0a0c0d'); g.fillStyle = G; g.fillRect(0, 0, W, H);
  for (let b = 0; b < 26; b++) { let x = r() * W, y = r() * H, d = Math.floor(r() * 4) * Math.PI / 2, n = 4 + Math.floor(r() * 7), P = [[x, y]]; for (let k = 0; k < 5; k++) { const L = 80 + r() * 260; x += Math.cos(d) * L; y += Math.sin(d) * L; P.push([x, y]); d += (r() < .5 ? 1 : -1) * Math.PI / 4; } for (let i = 0; i < n; i++) { g.strokeStyle = `rgba(150,172,180,${.10 + r() * .09})`; g.lineWidth = 3; g.beginPath(); P.forEach(([a, c], j) => j ? g.lineTo(a + i * 9, c + i * 9) : g.moveTo(a + i * 9, c + i * 9)); g.stroke(); } }
  for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H; g.fillStyle = '#b1924a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillStyle = '#050606'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
  for (let i = 0; i < 24; i++) { const x = 30 + r() * (W - 200), y = 30 + r() * (H - 200), w = 60 + r() * 100, h = 50 + r() * 90; for (let k = 4; k < w - 6; k += 12) { ret(x + k, y - 8, 6, 8, '#a4abb0'); ret(x + k, y + h, 6, 8, '#a4abb0'); } const q = g.createLinearGradient(x, y, x + w, y + h); q.addColorStop(0, '#4b4e50'); q.addColorStop(1, '#1d2022'); g.fillStyle = q; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(200,212,218,.35)'; g.lineWidth = 2; g.strokeRect(x, y, w, h); g.fillStyle = 'rgba(206,214,218,.55)'; g.font = '600 18px Inter'; g.fillText('U' + (i + 3), x + 10, y + h / 2); }
  for (let i = 0; i < 150; i++) { const x = Math.floor(r() * 74) * 20, y = Math.floor(r() * 74) * 20, v = r() < .5, c = ['#8f938f', '#7a6248', '#343b3f', '#c2bda8'][i % 4]; for (let k = 0; k < 3; k++) { const a = x + (v ? k * 20 : 0), b = y + (v ? 0 : k * 20), w = v ? 12 : 24, h = v ? 24 : 12; ret(a, b, w, h, c); v ? (ret(a, b, w, 6, '#d4d8d6'), ret(a, b + 18, w, 6, '#d4d8d6')) : (ret(a, b, 6, h, '#d4d8d6'), ret(a + 18, b, 6, h, '#d4d8d6')); } }
});

// loja em contas de luz: piso em grade, prateleiras com caixas, balcão, porta com a placa, luminária
export function loja(K, Y) {
  const { THREE, mundo, mat, sinal, acaso } = K, m = mat.fosco(), o = new THREE.Group(), r = acaso(6), B = (w, h, d, p) => o.add(mundo.malha(new THREE.BoxGeometry(w, h, d), m, p));
  for (const [x0, L] of [[-3.1, 1.9], [1.55, 1.9]]) for (let j = 0; j < 4; j++) { const y = Y + .55 + j * .72; B(L, .035, .5, [x0 + L / 2, y, -3.4]); for (let x = x0 + .08; x < x0 + L - .3;) { const w = .2 + r() * .26, h = .18 + r() * .32; if (r() < .86) B(w, h, .34, [x + w / 2, y + h / 2 + .02, -3.35]); x += w + .05; } }
  for (const x of [-3.1, -1.2, 1.55, 3.45]) B(.04, 3.2, .5, [x, Y + 1.6, -3.4]);
  B(3.0, .06, .7, [.15, Y + .98, -2.2]); B(2.9, .94, .04, [.15, Y + .48, -1.9]);
  const pts = sinal.amostrar(o, 15000, { arestasPct: .93 }), e = [];
  // grade do piso e linha do rodapé em contas
  for (let i = -9; i <= 9; i++) for (let k = 0; k < 90; k++) e.push(i * .5, Y, -1.15 - k / 90 * 2.6); for (let j = 0; j < 8; j++) for (let k = 0; k < 190; k++) e.push(-4.6 + k / 190 * 9.2, Y, -1.15 - j * .36);
  // porta com placa FECHADO
  const c = document.createElement('canvas'); c.width = 220; c.height = 60; const g = c.getContext('2d'); g.font = '700 38px Inter'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('FECHADO', 110, 44); const d = g.getImageData(0, 0, 220, 60).data; const placa = [];
  for (let y = 0; y < 60; y += 1.5) for (let x = 0; x < 220; x += 1.5) if (d[(Math.floor(y) * 220 + Math.floor(x)) * 4 + 3] > 130) placa.push((x - 110) * .0042, (30 - y) * .0042, 0); for (let i = 0; i < 700; i++) { const u = i / 700 * 4, s = Math.floor(u), f = u - s, a = .5, b = .15; placa.push(...[[mixa(-a, a, f), b], [a, mixa(b, -b, f)], [mixa(a, -a, f), -b], [-a, mixa(-b, b, f)]][s], 0); } for (let i = 0; i < 50; i++) { placa.push(mixa(-.35, 0, i / 50), mixa(.15, .42, i / 50), 0, mixa(.35, 0, i / 50), mixa(.15, .42, i / 50), 0); }
  return { pts: new Float32Array([...pts, ...e]), placa: new Float32Array(placa) };
}
const mixa = (a, b, p) => a + (b - a) * p;

// atendente em pontos: corpo por campo de distância suave; a densidade desenha luz e contorno (só o lado visível)
export function atendente(K, n = 17000, { vira = 0, sem = 8 } = {}) {
  const r = K.acaso(sem), L = Math.hypot, caps = (p, a, b, R0, R1) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], X = p[0] - a[0], Y = p[1] - a[1], Z = p[2] - a[2], h = Math.min(1, Math.max(0, (X * x + Y * y + Z * z) / (x * x + y * y + z * z))); return L(X - x * h, Y - y * h, Z - z * h) - (R0 + (R1 - R0) * h); }, el = (p, c, R) => { const a = (p[0] - c[0]) / R[0], b = (p[1] - c[1]) / R[1], d = (p[2] - c[2]) / R[2], k = L(a, b, d); return (k - 1) * Math.min(...R) * (k > 1 ? 1 : 1); }, sm = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
  const cv = Math.cos(vira), sv = Math.sin(vira), hd = p => [p[0] * cv - p[2] * sv, p[1], p[0] * sv + p[2] * cv];
  const f = p => { const q = hd(p); let c = el(q, [0, .66, .0], [.135, .175, .158]); c = sm(c, el(q, [0, .565, .05], [.088, .085, .098]), .06); c = sm(c, el(q, [0, .64, .162], [.02, .04, .03]), .03); c = sm(c, el(q, [0, .7, .13], [.1, .022, .035]), .03); // crânio, queixo, nariz, testa
    c = sm(c, el(q, [0, .555, .142], [.045, .018, .022]), .02); c = sm(c, caps(p, [0, .32, -.02], [0, .53, -.01], .07, .062), .05); let d = caps(p, [-.25, .23, -.02], [.25, .23, -.02], .095, .095); d = sm(d, el(p, [0, -.02, 0], [.28, .34, .15]), .14); d = sm(d, caps(p, [0, .33, -.02], [0, .24, -.02], .1, .16), .1); c = sm(c, d, .05);
    for (const s of [-1, 1]) { c = sm(c, caps(p, [s * .31, .2, 0], [s * .39, -.1, .08], .078, .062), .05); c = sm(c, caps(p, [s * .39, -.1, .08], [s * .17, -.2, .4], .06, .042), .03); c = sm(c, el(p, [s * .13, -.2, .44], [.05, .028, .07]), .03); c = Math.min(c, el(q, [s * .155, .65, .0], [.036, .068, .06])); }
    const ar = L(L(q[0], q[1] - .66) - .192, q[2]) - .014; c = Math.min(c, q[1] > .66 ? ar : 1); c = Math.min(c, caps(q, [-.16, .61, .04], [-.06, .535, .2], .009, .009)); c = Math.min(c, el(q, [-.055, .533, .205], [.022, .016, .016])); return c; };
  const o = [], h = .002; let g = 0; while (o.length < n * 3 && g++ < n * 40) { const p = [(r() - .5) * 1.05, -.34 + r() * 1.25, -.22 + r() * .78]; let N = [0, 0, 1], d = f(p); if (Math.abs(d) > .12) continue; for (let k = 0; k < 5; k++) { const a = f([p[0] + h, p[1], p[2]]) - d, b = f([p[0], p[1] + h, p[2]]) - d, e = f([p[0], p[1], p[2] + h]) - d, l = L(a, b, e) || 1; N = [a / l, b / l, e / l]; for (let i = 0; i < 3; i++) p[i] -= N[i] * d * .9; d = f(p); } if (Math.abs(d) > .004 || p[1] < -.32) continue;
    if (N[2] < -.15) continue; const borda = Math.pow(1 - Math.abs(N[2]), 2.2), luz = Math.max(0, N[0] * -.45 + N[1] * .65 + N[2] * .35); if (r() > .06 + .75 * borda + .5 * luz * luz) continue; o.push(...p); }
  return new Float32Array(o);
}
