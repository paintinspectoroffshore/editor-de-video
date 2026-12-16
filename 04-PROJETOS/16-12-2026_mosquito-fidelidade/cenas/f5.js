// REF 30,9 s · infográfico: pulso agudo do emissor x faixa da audição humana (mosquito e voz)
import { mosquito, por } from './mosquito.js';
import { emissor, placa3d } from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, E, H, mix, prog, acaso, lim } = K, m = mosquito(K, { esc: .5 });
  luz.iluminar(scene, 'estudio', { area: 4, forca: 1.5, sombra: K.qual.sombra });
  const u = 4.0 / 1080, w = (x, y, z = 0) => [(x - 540) * u, (960 - y) * u, z], em = emissor(K, .325, { aneis: true }); em.position.set(...w(905, 662, .5)); em.rotation.set(0, -1.22, 0); scene.add(em);
  scene.add(mundo.malha(new THREE.BoxGeometry(.36, .8, .3), mat.fosco(0x101214, .6), w(985, 860, .1)));
  const wt = mat.desenhada(1024, 256, g => { const r = acaso(2); g.fillStyle = '#4a2e1a'; g.fillRect(0, 0, 1024, 256); for (let i = 0; i < 900; i++) { g.strokeStyle = r() < .5 ? 'rgba(20,10,5,.22)' : 'rgba(150,98,58,.14)'; g.lineWidth = 1 + r() * 2; const y = r() * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + r() * 18 - 9, 700, y + r() * 18 - 9, 1024, y + r() * 10 - 5); g.stroke(); } });
  const mesa = mundo.malha(new THREE.PlaneGeometry(7, 2.6), new THREE.MeshStandardMaterial({ map: wt, roughness: .6, envMapIntensity: .2 }), w(600, 800, -1.1), [-1.22, 0, 0]); scene.add(mesa); const pl = placa3d(K, 1.886); pl.position.set(...w(508, 712, -.55)); pl.rotation.set(-1.02, 0, .12); scene.add(pl);
  const r = acaso(8), fios = Array.from({ length: 150 }, () => { const a = -2.75 + r() * 2.1; return [a, r() * 22, 34 + r() * 60, r()]; });
  // orelha ilustrada (volumes chapados com luz), boca de perfil
  const cam2 = (g, P) => { g.beginPath(); const n = P.length; g.moveTo(...P[0]); for (let i = 0; i < n; i++) { const a = P[(i - 1 + n) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n]; g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, ...c); } };
  const orelha = document.createElement('canvas'); orelha.width = 720; orelha.height = 960; { const g = orelha.getContext('2d'); g.scale(2, 2); g.translate(40, 40); // quadro 360 x 480
    let G = g.createRadialGradient(150, 210, 60, 150, 210, 190); G.addColorStop(0, 'rgba(110,64,42,.75)'); G.addColorStop(1, 'rgba(40,20,12,0)'); g.fillStyle = G; g.fillRect(-40, -40, 360, 480);
    for (const [a, d, L, q] of fios) { const x = 128 + Math.cos(a) * (112 + d), y = 170 + Math.sin(a) * (158 + d); g.strokeStyle = `rgba(${52 + q * 50},${34 + q * 34},${24 + q * 26},.8)`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 14, y - L * .2, x - L * .55, y + L * .72); g.stroke(); }
    const O = [[60, 60], [110, 12], [172, 14], [206, 62], [208, 130], [196, 190], [200, 236], [222, 290], [216, 336], [186, 340], [150, 306], [108, 268], [62, 214], [42, 138]]; cam2(g, O); G = g.createLinearGradient(40, 20, 220, 340); G.addColorStop(0, '#e2a184'); G.addColorStop(.5, '#c67a5f'); G.addColorStop(1, '#a55a44'); g.fillStyle = G; g.fill(); g.save(); g.clip();
    const B = (P, c, bl = 0) => { g.filter = bl ? `blur(${bl}px)` : 'none'; cam2(g, P); g.fillStyle = c; g.fill(); g.filter = 'none'; };
    B([[84, 84], [122, 42], [168, 46], [186, 90], [182, 150], [166, 210], [176, 256], [150, 262], [112, 232], [78, 180], [68, 130]], '#8f4b39', 1.5); B([[100, 92], [130, 62], [160, 70], [172, 108], [164, 150], [140, 150], [112, 134]], '#6c3327', 2); B([[96, 110], [124, 92], [150, 112], [166, 160], [160, 214], [142, 226], [110, 196], [88, 154]], '#b96e55', 1); B([[112, 150], [142, 140], [160, 170], [158, 210], [140, 226], [114, 204]], '#8d4937', 2); B([[136, 176], [158, 168], [168, 186], [160, 206], [142, 204]], '#2a0f0a', 2); B([[160, 160], [186, 164], [190, 196], [172, 214], [158, 198]], '#d08d72', 1); B([[158, 250], [190, 262], [208, 306], [200, 330], [176, 316]], '#d48f74', 3);
    g.strokeStyle = 'rgba(255,214,190,.75)'; g.lineWidth = 5; g.filter = 'blur(1.6px)'; g.beginPath(); g.moveTo(58, 170); g.bezierCurveTo(40, 100, 74, 34, 128, 24); g.stroke(); g.filter = 'none'; g.restore(); cam2(g, O); g.strokeStyle = 'rgba(70,28,18,.8)'; g.lineWidth = 2; g.stroke(); }
  const boca = document.createElement('canvas'); boca.width = 400; boca.height = 520; { const g = boca.getContext('2d'); g.scale(2, 2); g.translate(10, 10); g.beginPath(); g.moveTo(160, 0); g.bezierCurveTo(110, 4, 60, 18, 22, 26); g.bezierCurveTo(6, 30, 0, 44, 14, 56); g.bezierCurveTo(24, 64, 26, 70, 20, 78); g.bezierCurveTo(6, 88, 8, 100, 22, 104); g.lineTo(38, 110); g.bezierCurveTo(16, 116, 12, 132, 26, 142); g.bezierCurveTo(36, 150, 30, 160, 24, 172); g.bezierCurveTo(22, 206, 60, 214, 96, 220); g.bezierCurveTo(126, 226, 146, 236, 160, 244); g.closePath();
    const G = g.createLinearGradient(8, 0, 160, 0); G.addColorStop(0, '#d08c70'); G.addColorStop(.35, '#9a5c45'); G.addColorStop(1, '#120906'); g.fillStyle = G; g.fill(); g.save(); g.clip(); g.filter = 'blur(2px)'; for (const [P, c] of [[[[6, 82], [30, 80], [56, 100], [36, 110], [12, 104]], '#b4483f'], [[[38, 110], [60, 108], [48, 132], [22, 140], [14, 126]], '#a03c36']]) { cam2(g, P); g.fillStyle = c; g.fill(); } g.filter = 'blur(5px)'; g.strokeStyle = 'rgba(30,8,4,.6)'; g.lineWidth = 8; g.beginPath(); g.moveTo(20, 152); g.lineTo(66, 160); g.stroke(); g.restore(); g.strokeStyle = 'rgba(240,206,188,.75)'; g.lineWidth = 2; g.stroke(); }
  const per = 180;
  return {
    poeira: .5,
    estado(t, p) { cam.aplicar(camera, { alvo: [0, 0, 0], dist: 12.4, az: mix(-1, 1, p), el: 0, fov: 32 }); const q = Math.exp(-((t * 330 % per) / per) * 4); em.userData.disco.material.color.set('#14180f').multiplyScalar(.8 + .5 * q); em.userData.sinais.forEach(o => o.material.color.set('#A9C85A').multiplyScalar(.16 + .3 * q)); },
    palco(g, t) { // a mesa some embaixo; o infográfico nasce no preto
      const G = g.createLinearGradient(0, 740, 0, 830); G.addColorStop(0, 'rgba(0,0,0,0)'); G.addColorStop(1, 'rgba(0,0,0,.94)'); g.fillStyle = G; g.fillRect(0, 740, 1080, 760); const N = g.createLinearGradient(0, 0, 1080, 0); N.addColorStop(0, 'rgba(0,0,0,.74)'); N.addColorStop(.75, 'rgba(0,0,0,.40)'); N.addColorStop(.86, 'rgba(0,0,0,.12)'); N.addColorStop(1, 'rgba(0,0,0,.1)'); g.fillStyle = N; g.fillRect(0, 400, 1080, 440);
      const a = E(t, .25, .45), b = E(t, .4, .45), c = E(t, .55, .45); g.save(); g.globalAlpha = a; g.drawImage(orelha, mix(-60, 22, a), 890, 345, 460); g.globalAlpha = b; por(g, m, mix(1120, 918, b), 962 + Math.sin(t * 6) * 3, 200, { luz: 1.15 }); g.globalAlpha = c; g.drawImage(boca, mix(1100, 852, c), 1088, 166, 250); g.restore(); },
    hud(g, t) {
      const f = E(t, .05, .6); // pacotes de pulso: 7 frentes, espaço, 7 frentes (agudo = frentes coladas)
      for (let k = -1; k < 7; k++) { const x0 = 800 - ((t * 330) % per) - k * per; for (let i = 0; i < 7; i++) { const x = x0 + i * 16, d = (820 - x) / 780; if (d < .03 || d > 1.02 || d > f * 1.1) continue; const h = mix(52, 196, lim(d * 3.4)), cv = mix(.42, .05, lim(d * 1.7)), P = []; for (let j = -9; j <= 9; j++) { const u = j / 9; P.push([x + (1 - Math.sqrt(1 - u * u * .85)) * h * cv * 1.6, 667 + u * h / 2]); } H.sinal(g, P, { lw: 3.7, halo: 7, a: lim((820 - x) / 60) * lim((x - 30) / 60) }); } }
      H.regua(g, 70, 1010, 815, 36, E(t, .15, .5), 4); H.texto(g, 'AUDIÇÃO HUMANA', 72, 866, { tam: 36, a: prog(t, .35, .2) });
      const fraca = (x0, x1, y, h, passo, vel, a) => { if (a > 0) H.frentes(g, x0, x1, y, h, t, { passo, vel, lw: 4.6, a: a * .24, curva: .34 }); };
      fraca(800, 318, 960, 168, 47, 120, prog(t, .6, .3)); fraca(800, 318, 1204, 216, 112, 120, prog(t, .75, .3));
      H.texto(g, 'zumbido do mosquito', 842, 1072, { tam: 33, peso: 600, cor: '#d3d3d3', alinha: 'right', a: prog(t, .65, .2) }); H.texto(g, 'voz', 1012, 1372, { tam: 34, peso: 600, cor: '#d3d3d3', alinha: 'right', a: prog(t, .8, .2) });
    },
    ponto: () => [860, 667],
  };
};
