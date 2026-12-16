// FALA 5 · a tarefa corre: celular, agente, banco de dados, automação. Objetos reais + frentes de onda + tabela
import { bloco, aco, celular, modulo } from './pecas.js';
export default async K => {
  const { THREE, scene, camera, cam, luz, mat, mundo, sinal, E, H, mix, prog, acaso, T } = K, u = 4.0 / 1080, w = (x, y, z = 0) => new THREE.Vector3((x - 540) * u, (960 - y) * u, z), r = acaso(3);
  luz.iluminar(scene, 'estudio', { area: 4, forca: 2.1, sombra: K.qual.sombra });
  const cel = celular(K, { suporte: false }); cel.scale.setScalar(1.06); cel.position.copy(w(196, 842)); cel.rotation.set(-.06, .42, .03); scene.add(cel);
  const ag = modulo(K, { nome: 'AGENTE' }); ag.scale.setScalar(.98); ag.position.copy(w(545, 1120)); ag.rotation.set(.2, -.3, 0); scene.add(ag);
  // banco de dados: três discos de aço com painel de leitura
  const db = new THREE.Group(), leds = []; db.position.copy(w(872, 840)); db.rotation.set(.3, -.25, 0); scene.add(db);
  for (let k = 0; k < 3; k++) {
    const y = .38 - k * .38, pts = [[0, .15], [.4, .15], [.435, .125], [.435, -.125], [.4, -.15], [0, -.15]].map(p => new THREE.Vector2(...p)), m = mundo.malha(new THREE.LatheGeometry(pts.reverse(), 96), aco(K, 0xa4abb6, .32, { emissive: 0x1c2026, side: 2 })); m.position.y = y; db.add(m);
    db.add(mundo.malha(new THREE.TorusGeometry(.437, .006, 6, 96), new THREE.MeshBasicMaterial({ color: 0x868e99 }), [0, y + .06, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 11; i++) { const a = -.75 + i * .15, o = new THREE.Mesh(new THREE.BoxGeometry(.03, .05, .006), new THREE.MeshBasicMaterial({ color: 0x9aa3ab })); o.position.set(Math.sin(a) * .438, y - .045, Math.cos(a) * .438); o.rotation.y = a; db.add(o); leds.push([o, r(), k]); }
    if (k < 2) db.add(mundo.malha(new THREE.CylinderGeometry(.33, .33, .1, 48), mat.fosco(0x060708), [0, y - .19, 0]));
  }
  const an = [0, 1].map(() => { const o = sinal.anel(T.cor.sinal, { px: 1.9, halo: 6 }); o.rotation.x = Math.PI / 2; db.add(o); return o; });
  // impressora de etiquetas
  const im = new THREE.Group(); im.position.copy(w(850, 1330)); im.rotation.set(.26, -.42, 0); im.scale.setScalar(1.12); scene.add(im);
  im.add(bloco(K, .86, .4, .62, .06, aco(K, 0x6a717b, .42, { emissive: 0x14171b })), bloco(K, .6, .03, .07, .01, 0x020203, [0, .2, .12]), bloco(K, .8, .05, .02, .008, aco(K, 0xaab1ba, .28), [0, .06, .315]));
  for (let i = 0; i < 3; i++) im.add(mundo.malha(new THREE.CylinderGeometry(.026, .026, .02, 16), aco(K, 0xb9bfc8, .3), [.2 + i * .08, -.07, .315], [Math.PI / 2, 0, 0]));
  const et = mat.desenhada(500, 640, (g, W, h) => { g.fillStyle = '#e9e6dc'; g.fillRect(0, 0, W, h); g.fillStyle = '#16181a'; g.font = '700 54px Inter'; g.fillText('PEDIDO 1042', 40, 90); g.font = '500 38px Inter'; g.fillText('Tênis preto 42', 40, 150); g.fillRect(40, 180, 420, 5); for (let x = 40; x < 450;) { const q = 3 + Math.floor(r() * 9); g.fillRect(x, 220, q, 150); x += q + 4 + r() * 8; } g.font = '500 32px Inter'; g.fillText('Rua das Flores, ?', 40, 430); for (let i = 0; i < 3; i++) g.fillRect(40, 470 + i * 40, 380 - i * 70, 12); });
  const papel = new THREE.Mesh(new THREE.PlaneGeometry(.5, .64), new THREE.MeshStandardMaterial({ map: et, roughness: .85, side: 2, emissive: 0xffffff, emissiveMap: et, emissiveIntensity: .25 })); papel.rotation.x = -.16; im.add(papel);
  const tM = K.t('mensagem') - .3, tC = K.t('consulta') - .05, tD = K.t('dispara') - .05, tF = .12, P = { c: [300, 900], a: [430, 1010], a2: [660, 985], d: [770, 890], a3: [655, 1140], i: [770, 1245] };
  // frentes de onda entre dois pontos da tela (mesmo desenho do pulso)
  const onda = (g, p, q, t, a, { h = 92, passo = 27, vel = 190 } = {}) => { if (a <= 0) return; const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), X = dx / L, Y = dy / L, n = Math.ceil(L / passo) + 1, o = (t * vel) % passo; for (let i = 0; i < n; i++) { const d = i * passo + o; if (d > L) continue; const f = Math.min(1, d / 26, (L - d) / 26), k = mix(.5, 1, d / L), S = []; for (let j = -8; j <= 8; j++) { const v = j / 8, b = d - (1 - Math.sqrt(1 - v * v * .8)) * h * k * .3; S.push([p[0] + X * b - Y * v * h * k / 2, p[1] + Y * b + X * v * h * k / 2]); } H.sinal(g, S, { a: a * f, lw: 3.4, halo: 8 }); } };
  return {
    poeira: .5, bloom: .4,
    estado(t, p) {
      cam.aplicar(camera, { alvo: [0, 0, 0], dist: mix(12.5, 12.2, p), az: mix(-1.2, 1.2, p), el: 0, fov: 32 }); const e = (a, o, y, d) => { o.position.y = w(0, y).y + (1 - E(t, a, .4)) * d; };
      e(tF, cel, 842, .5); e(tF + .08, ag, 1120, -.6); e(tF + .14, db, 840, .6); e(tF + .2, im, 1330, -.7); const q = Math.exp(-((t * 2.667) % 1) * 3); ag.userData.sinal(.4 + q * (t > tM ? 1 : .2));
      const c = prog(t, tC, .12) * (1 - prog(t, tD + .25, .3)); an.forEach((o, i) => { const k = (t * 1.3 + i * .5) % 1; o.position.y = mix(.55, -.55, k); o.userData.u.uR.value = .47; o.userData.u.uA.value = c * Math.sin(k * 3.14) * .95; }); leds.forEach(([o, s, k]) => { const a = c * (((t * 7 + s * 5 + k) % 1) < .5 ? 1 : .3); o.material.color.setScalar(.22 + .78 * a); });
      const s = E(t, K.t('automação') - .25, .55); papel.position.set(0, mix(-.12, .5, s), .1); papel.visible = s > 0;
    },
    hud(g, t) {
      onda(g, P.c, P.a, t, prog(t, tM, .12) * mix(1, .25, prog(t, tC, .2))); const c = prog(t, tC, .12); onda(g, P.a2, P.d, t, c * (1 - prog(t, tC + .42, .12))); onda(g, P.d, P.a2, t, prog(t, tC + .5, .12) * mix(1, .25, prog(t, tD, .2))); onda(g, P.a3, P.i, t, prog(t, tD, .12));
      H.rotulo(g, 'WHATSAPP', K.tela(cel.localToWorld(new THREE.Vector3(0, .6, .04))), 92, 575, t, .3); H.rotulo(g, 'BANCO DE DADOS', K.tela(db.localToWorld(new THREE.Vector3(0, .52, .1))), 1020, 575, t, .45, 1e3, { alinha: 'right' }); H.rotulo(g, 'AUTOMAÇÃO', K.tela(im.localToWorld(new THREE.Vector3(-.36, .1, .3))), 440, 1400, t, tD + .05, 1e3, { alinha: 'left', tam: 33 });
      // tabela de estoque: a linha consultada acende
      const a = prog(t, tC - .1, .2); if (a > 0) { const x = 66, y = 1208, L = [['MODELO', 'Nº', 'QTD'], ['Branco', '40', '7'], ['Preto', '42', '3'], ['Preto', '43', '0']]; g.save(); g.globalAlpha *= a; L.forEach((l, i) => { const Y = y + i * 44, on = i === 2 ? prog(t, tC + .4, .12) : 0; if (on) { g.strokeStyle = `rgba(255,255,255,${on})`; g.lineWidth = 2; g.strokeRect(x - 12, Y - 31, 330, 42); } const cor = i === 0 ? '#8d959b' : on ? '#fff' : '#b4babe'; [0, 168, 246].forEach((dx, j) => H.texto(g, l[j], x + dx, Y, { tam: i ? 27 : 21, peso: i === 0 ? 600 : on > .5 ? 700 : 400, cor })); if (i < 3 && !on) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x - 12, Y + 11, 330, 1.5); } }); g.restore(); }
    },
    ponto: () => K.tela(im.localToWorld(new THREE.Vector3(0, .5, .1))),
  };
};
