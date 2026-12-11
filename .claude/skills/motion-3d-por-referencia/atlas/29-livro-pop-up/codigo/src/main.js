// Livro pop-up de papel: o livro abre sobre a mesa e as peças recortadas (céu, morros, casa, árvores, placa, flores)
// levantam uma a uma com dobradiça na base; nuvens e faixa do título descem penduradas em fios.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0, expo: 1.05, vig: 0.32, env: 0.55, contraste: 0.16 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#5a3d27'], [0.55, '#2c1c12'], [1, '#140c07']], 0.5, 0.35, 0.85);
scene.add(new THREE.HemisphereLight('#fff1dc', '#5c3d22', 0.75));
const key = E.luzChave('#ffe2b8', 2.6, new THREE.Vector3(-6, 11, 8), 9, 4096);
const rim = new THREE.DirectionalLight('#bcd8ff', 0.7); rim.position.set(7, 5, -8); scene.add(rim);

// ---------- recortes de papel: canvas com borda creme grossa + contorno marrom (o "corte de faca") ----------
const PX = 220; // pixels por unidade de cena
const BORDA = '#fff3dc', TINTA = '#5b3a22';
function carta(wm, hm, desenha) {
  const tex = texCanvas(Math.round(wm * PX), Math.round(hm * PX), (x, w, h) => {
    const F = (caminho, fill, borda = true) => {
      x.save(); x.lineJoin = 'round'; x.beginPath(); caminho(x, w, h);
      if (borda) { x.strokeStyle = TINTA; x.lineWidth = 26; x.stroke(); x.strokeStyle = BORDA; x.lineWidth = 19; x.stroke(); }
      x.fillStyle = fill; x.fill(); x.restore();
    };
    desenha(x, w, h, F);
  });
  const g = new THREE.PlaneGeometry(wm, hm); g.translate(0, hm / 2, 0); // base da peça no y = 0 (dobradiça)
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.92 }));
  m.castShadow = true; m.receiveShadow = true;
  const dob = new THREE.Group(); dob.add(m); return dob;
}
const rr = sem(29);

// ---------- mesa e livro ----------
const mesa = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ roughness: 0.75, map: texCanvas(1024, 1024, (x, w, h) => {
  x.fillStyle = '#6b4528'; x.fillRect(0, 0, w, h); const r = sem(5);
  for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${40 + r() * 40},${22 + r() * 20},${10 + r() * 10},${0.25 + r() * 0.3})`; x.lineWidth = 1 + r() * 5; x.beginPath(); const y0 = r() * h; x.moveTo(0, y0); x.bezierCurveTo(w * 0.3, y0 + (r() - 0.5) * 30, w * 0.6, y0 + (r() - 0.5) * 30, w, y0 + (r() - 0.5) * 20); x.stroke(); }
}, true) }));
mesa.material.map.repeat.set(4, 4); mesa.rotation.x = -Math.PI / 2; mesa.receiveShadow = true; scene.add(mesa);

const PW = 6, PD = 8, TOPO = 0.37; // página 6 x 8; topo do miolo a 0,37
const capa = new THREE.MeshStandardMaterial({ color: '#b8322a', roughness: 0.6 });
const miolo = new THREE.MeshStandardMaterial({ color: '#f3e6cc', roughness: 0.95 });
const malha = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };
// página dupla pintada num canvas só (12 x 8): campo, caminho de areia, pontinhos de flor, sombra da lombada
const pagTex = texCanvas(2400, 1600, (x, w, h) => {
  x.fillStyle = '#f3e6cc'; x.fillRect(0, 0, w, h);
  const g = x.createLinearGradient(0, h * 0.35, 0, h); g.addColorStop(0, '#9ccf5e'); g.addColorStop(1, '#6fae3f'); x.fillStyle = g; x.fillRect(30, h * 0.32, w - 60, h * 0.66);
  x.fillStyle = '#e9cf8f'; x.beginPath(); x.moveTo(w * 0.55, h * 0.36); x.bezierCurveTo(w * 0.62, h * 0.55, w * 0.42, h * 0.62, w * 0.5, h * 0.98); x.lineTo(w * 0.64, h * 0.98); x.bezierCurveTo(w * 0.56, h * 0.64, w * 0.7, h * 0.52, w * 0.58, h * 0.36); x.fill();
  const r = sem(3); for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(90,60,30,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1); }
  for (let i = 0; i < 140; i++) { x.fillStyle = ['#ffffff', '#ffd75e', '#ff8fb1'][i % 3]; x.beginPath(); x.arc(40 + r() * (w - 80), h * 0.4 + r() * h * 0.56, 4 + r() * 4, 0, 7); x.fill(); }
  const s = x.createLinearGradient(w / 2 - 60, 0, w / 2 + 60, 0); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(0.5, 'rgba(60,35,15,0.35)'); s.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = s; x.fillRect(w / 2 - 60, 0, 120, h);
});
const decal = (lado) => { const t = pagTex.clone(); t.needsUpdate = true; t.repeat.set(0.5, 1); t.offset.set(lado < 0 ? 0 : 0.5, 0);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; };
// metade direita (fixa)
const dir = new THREE.Group(); dir.position.y = TOPO; scene.add(dir);
const cD = malha(new THREE.BoxGeometry(PW + 0.25, 0.12, PD + 0.4), capa); cD.position.set(PW / 2 + 0.1, 0.06 - TOPO, 0);
const mD = malha(new THREE.BoxGeometry(PW, 0.25, PD), miolo); mD.position.set(PW / 2, 0.245 - TOPO, 0);
const dD = decal(1); dD.position.set(PW / 2, 0.002, 0); dir.add(cD, mD, dD);
// metade esquerda: gira na lombada (x = 0, y = TOPO). Fechada (rotation.z = -PI) deita por cima da direita.
const esq = new THREE.Group(); esq.position.set(0, TOPO, 0); scene.add(esq);
const mE = malha(new THREE.BoxGeometry(PW, 0.25, PD), miolo); mE.position.set(-PW / 2, -0.125, 0);
const cE = malha(new THREE.BoxGeometry(PW + 0.25, 0.12, PD + 0.4), capa); cE.position.set(-PW / 2 - 0.1, -0.31, 0);
const dE = decal(-1); dE.position.set(-PW / 2, 0.002, 0); esq.add(mE, cE, dE);
// título dourado na capa (visível com o livro fechado)
const capaTit = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.2), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.5, metalness: 0.4, map: texCanvas(920, 440, (x, w, h) => {
  x.fillStyle = '#f2c86a'; x.textAlign = 'center'; x.font = '900 120px Inter'; x.fillText('X-GO', w / 2, 170); x.font = '700 54px Inter'; x.fillText('HISTÓRIAS DE PAPEL', w / 2, 270);
  x.strokeStyle = '#f2c86a'; x.lineWidth = 6; x.strokeRect(20, 20, w - 40, h - 40);
}) }));
capaTit.rotation.set(Math.PI / 2, 0, Math.PI); capaTit.position.set(-PW / 2 - 0.1, -0.375, 0); esq.add(capaTit);

// ---------- peças do pop-up (cada uma: dobradiça na base, deitada para trás até levantar) ----------
const pecas = [];
function poe(g, pai, x, z, t0, giro = 0) { g.position.set(x, 0, z); g.rotation.y = giro; pai.add(g); pecas.push({ g, t0 }); return g; }
const ceu = carta(11.4, 5.2, (x, w, h, F) => {
  F((c) => c.roundRect(14, 14, w - 28, h - 28, 40), (() => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7cc3df'); g.addColorStop(1, '#d6eef0'); return g; })());
  x.fillStyle = 'rgba(255,255,255,0.55)'; for (const [cx, cy, r] of [[300, 260, 70], [380, 240, 90], [470, 270, 60], [1700, 330, 60], [1790, 300, 85], [1880, 330, 55]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
});
ceu.position.set(0, TOPO, -3.75); scene.add(ceu); pecas.push({ g: ceu, t0: 1.45 });
const morros = carta(11.4, 2.6, (x, w, h, F) => {
  F((c) => { c.moveTo(14, h - 14); c.lineTo(14, h * 0.55); c.bezierCurveTo(w * 0.12, h * 0.1, w * 0.28, h * 0.12, w * 0.4, h * 0.5); c.bezierCurveTo(w * 0.52, h * 0.05, w * 0.72, h * 0.02, w * 0.84, h * 0.42); c.bezierCurveTo(w * 0.9, h * 0.3, w * 0.96, h * 0.3, w - 14, h * 0.45); c.lineTo(w - 14, h - 14); c.closePath(); }, '#8cc66a');
  F((c) => { c.moveTo(14, h - 14); c.lineTo(14, h * 0.8); c.bezierCurveTo(w * 0.2, h * 0.45, w * 0.35, h * 0.5, w * 0.55, h * 0.75); c.bezierCurveTo(w * 0.7, h * 0.5, w * 0.85, h * 0.55, w - 14, h * 0.78); c.lineTo(w - 14, h - 14); c.closePath(); }, '#6fb04f');
});
morros.position.set(0, TOPO, -2.6); scene.add(morros); pecas.push({ g: morros, t0: 1.7 });
const sol = carta(1.7, 2.9, (x, w, h, F) => {
  F((c) => c.rect(w / 2 - 14, h * 0.5, 28, h * 0.5 - 10), '#c9a26a', false);
  const cx = w / 2, cy = h * 0.3, R = w * 0.33;
  F((c) => { for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r2 = i % 2 ? R * 1.32 : R * 1.05; c.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); } c.closePath(); }, '#ffb52e');
  F((c) => c.arc(cx, cy, R * 0.92, 0, 7), '#ffcf4a');
  x.fillStyle = TINTA; x.beginPath(); x.arc(cx - 40, cy - 14, 11, 0, 7); x.arc(cx + 40, cy - 14, 11, 0, 7); x.fill();
  x.lineWidth = 9; x.strokeStyle = TINTA; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy + 6, 38, 0.3, Math.PI - 0.3); x.stroke();
  x.fillStyle = 'rgba(255,120,90,0.6)'; x.beginPath(); x.arc(cx - 70, cy + 22, 14, 0, 7); x.arc(cx + 70, cy + 22, 14, 0, 7); x.fill();
});
poe(sol, dir, 3.9, -3.05, 1.95);
const casa = carta(2.8, 3.2, (x, w, h, F) => {
  F((c) => c.rect(w * 0.16, h * 0.45, w * 0.68, h * 0.55 - 14), '#f6e7c8');
  F((c) => { c.moveTo(w * 0.05, h * 0.5); c.lineTo(w / 2, h * 0.06); c.lineTo(w * 0.95, h * 0.5); c.closePath(); }, '#d9463a');
  x.fillStyle = '#fff3dc'; for (const [px, py, r] of [[0.38, 0.33, 20], [0.55, 0.22, 15], [0.66, 0.38, 22], [0.28, 0.43, 12]]) { x.beginPath(); x.arc(w * px, h * py, r, 0, 7); x.fill(); }
  F((c) => c.roundRect(w * 0.42, h * 0.66, w * 0.18, h * 0.34 - 14, [40, 40, 0, 0]), '#a8683a');
  F((c) => c.arc(w * 0.28, h * 0.62, 32, 0, 7), '#8fd3f0');
  x.fillStyle = TINTA; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText('X-GO', w * 0.73, h * 0.64);
});
poe(casa, esq, -3.1, -0.9, 2.15, 0.12);
const pinheiro = carta(1.4, 2.9, (x, w, h, F) => {
  F((c) => c.rect(w / 2 - 16, h * 0.78, 32, h * 0.22 - 12), '#8a5a33');
  for (const [y0, y1, k] of [[0.5, 0.82, 0.5], [0.28, 0.62, 0.42], [0.06, 0.42, 0.33]]) F((c) => { c.moveTo(w / 2, h * y0); c.lineTo(w / 2 + w * k * 0.95, h * y1); c.lineTo(w / 2 - w * k * 0.95, h * y1); c.closePath(); }, '#3f8f4a');
});
poe(pinheiro, esq, -5.1, 0.4, 2.3, 0.2);
const desenhaArvore = (x, w, h, F) => {
  F((c) => c.rect(w / 2 - 20, h * 0.55, 40, h * 0.45 - 12), '#8a5a33');
  F((c) => { c.arc(w / 2, h * 0.36, w * 0.4, 0, 7); }, '#55a851');
  x.fillStyle = 'rgba(255,255,255,0.25)'; x.beginPath(); x.arc(w * 0.38, h * 0.26, 34, 0, 7); x.fill();
};
poe(carta(1.9, 2.8, desenhaArvore), esq, -1.0, -1.6, 2.42);
poe(carta(1.9, 2.8, desenhaArvore), dir, 5.0, -0.8, 2.48, -0.2);
const cerca = carta(2.6, 0.9, (x, w, h, F) => {
  F((c) => c.rect(10, h * 0.42, w - 20, h * 0.18), '#fbf2e2');
  for (let i = 0; i < 7; i++) { const px = 30 + i * (w - 60) / 6; F((c) => { c.moveTo(px - 20, h - 12); c.lineTo(px - 20, h * 0.25); c.lineTo(px, h * 0.08); c.lineTo(px + 20, h * 0.25); c.lineTo(px + 20, h - 12); c.closePath(); }, '#fbf2e2'); }
});
poe(cerca, esq, -2.3, 1.3, 2.58, 0.08);
const placa = carta(2.2, 1.9, (x, w, h, F) => {
  F((c) => c.rect(w / 2 - 16, h * 0.4, 32, h * 0.6 - 10), '#8a5a33');
  F((c) => { c.moveTo(20, h * 0.08); c.lineTo(w * 0.82, h * 0.08); c.lineTo(w - 18, h * 0.27); c.lineTo(w * 0.82, h * 0.46); c.lineTo(20, h * 0.46); c.closePath(); }, '#f0b44a');
  x.fillStyle = TINTA; x.font = '900 64px Inter'; x.textAlign = 'center'; x.fillText('INSTALAR', w * 0.45, h * 0.33);
});
poe(placa, dir, 1.9, 0.5, 2.72, -0.15);
['#ff6f91', '#ffd23f', '#b48cff', '#ff8a3d', '#ff6f91', '#7fd1ff'].forEach((cor, i) => {
  const f = carta(0.62, 1.0, (x, w, h, F) => {
    F((c) => c.rect(w / 2 - 6, h * 0.42, 12, h * 0.58 - 10), '#4e9b45', false);
    F((c) => { c.ellipse(w / 2 + 22, h * 0.7, 26, 12, -0.5, 0, 7); }, '#5cb453');
    F((c) => { for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; c.moveTo(w / 2 + Math.cos(a) * 30 + 18, h * 0.26 + Math.sin(a) * 30); c.arc(w / 2 + Math.cos(a) * 30, h * 0.26 + Math.sin(a) * 30, 18, 0, 7); } }, cor);
    x.fillStyle = '#ffe28a'; x.beginPath(); x.arc(w / 2, h * 0.26, 14, 0, 7); x.fill();
  });
  const xs = [-4.6, -3.2, -1.6, 0.9, 2.8, 4.4][i]; poe(f, xs < 0 ? esq : dir, xs, 2.6 + (i % 2) * 0.5, 2.85 + i * 0.07, (rr() - 0.5) * 0.4);
});
// nuvens e faixa do título penduradas em fios (descem do alto com mola)
const fioMat = new THREE.MeshStandardMaterial({ color: '#3a2a1f', roughness: 0.8 });
const pendurados = [];
function pendura(card, hm, x, y, z, t0, fios) {
  const g = new THREE.Group(); g.add(card);
  for (const fx of fios) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 12, 5), fioMat); f.position.set(fx, hm + 6, 0); g.add(f); }
  g.position.set(x, y, z); scene.add(g); pendurados.push({ g, y, t0, fase: rr() * 6 }); return g;
}
const nuvem = (w) => carta(w, w * 0.55, (x, ww, hh, F) => F((cc) => { cc.moveTo(30, hh - 30); cc.arc(ww * 0.25, hh * 0.62, hh * 0.3, Math.PI, Math.PI * 1.9); cc.arc(ww * 0.5, hh * 0.45, hh * 0.38, Math.PI * 1.1, Math.PI * 1.95); cc.arc(ww * 0.76, hh * 0.62, hh * 0.28, Math.PI * 1.2, 0); cc.lineTo(ww - 30, hh - 30); cc.closePath(); }, '#ffffff'));
pendura(nuvem(2.0), 1.1, -3.6, 4.2, -2.4, 3.0, [0]);
pendura(nuvem(1.5), 0.83, 1.2, 4.6, -2.9, 3.15, [0]);
pendura(nuvem(1.7), 0.94, 4.6, 3.6, -1.9, 3.3, [0]);
const faixa = carta(4.6, 2.0, (x, w, h, F) => {
  F((c) => c.roundRect(40, h * 0.3, w - 80, h * 0.66, 30), '#fbf2e2');
  F((c) => { c.moveTo(w * 0.22, h * 0.04); c.lineTo(w * 0.78, h * 0.04); c.lineTo(w * 0.74, h * 0.18); c.lineTo(w * 0.78, h * 0.32); c.lineTo(w * 0.22, h * 0.32); c.lineTo(w * 0.26, h * 0.18); c.closePath(); }, '#d9463a');
  x.textAlign = 'center'; x.fillStyle = '#fff3dc'; x.font = '900 58px Inter'; x.fillText('CAPÍTULO 1', w / 2, h * 0.24);
  x.fillStyle = '#d98a1c'; x.font = '900 130px Inter'; x.fillText('O instalador', w / 2, h * 0.73);
  x.fillStyle = TINTA; x.font = '700 44px Inter'; x.fillText('do código à sua tela, sem terminal', w / 2, h * 0.88);
});
pendura(faixa, 2.0, 0, 4.0, -1.2, 3.6, [-1.8, 1.8]);

// ---------- linha do tempo ----------
const T = { abre: [0.2, 1.6], fim: 7.1 };
E.update = (t) => {
  esq.rotation.z = -Math.PI * (1 - inOut((t - T.abre[0]) / (T.abre[1] - T.abre[0])));
  for (const p of pecas) { const k = outBack((t - p.t0) / 0.55, 1.5); p.g.children[0].rotation.x = -Math.PI / 2 * (1 - k) * 0.995; p.g.visible = t > p.t0 - 0.05; }
  for (const p of pendurados) {
    const k = cl((t - p.t0) / 1.1); const mola = k <= 0 ? 1 : Math.exp(-5 * k) * Math.cos(k * 11);
    p.g.position.y = p.y + 7 * Math.max(mola, -0.08) + Math.sin(t * 1.4 + p.fase) * 0.05;
    p.g.rotation.z = Math.sin(t * 1.1 + p.fase) * 0.025; p.g.visible = t > p.t0 - 0.05;
  }
  // câmera: de cima do livro fechado até a altura dos olhos do pop-up; gesto final sobe e recua girando
  const kc = inOut(ss(t, 0.2, 3.6));
  const az = THREE.MathUtils.degToRad(mix(0, -9, ss(t, 0, 4)) + 15 * ss(t, 3.6, 9));
  const el = THREE.MathUtils.degToRad(mix(58, 13, kc) + 9 * ss(t, T.fim, 9));
  const d = mix(15, 17.2, kc) + 1.6 * ss(t, T.fim, 9);
  const alvo = new THREE.Vector3(mix(2.6, 0, kc), mix(0.2, 2.2, kc), mix(0, -0.6, kc));
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
};
for (const k of [0.6, 1.8, 2.8, 4.2, 6.0, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.0, 2.5));
  if (a1 > 0.01) { c.save(); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 24 * S; texto(c, 'ERA UMA VEZ UM PROGRAMA', W / 2, 150 * S, { tam: 60 * S, peso: 900, cor: '#fff3dc', alfa: a1, alinha: 'center' }); texto(c, 'que ninguém conseguia instalar…', W / 2, 205 * S, { tam: 34 * S, peso: 700, cor: '#ffd98a', alfa: a1, alinha: 'center' }); c.restore(); }
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = 30 * S; texto(c, 'ATÉ VIRAR HISTÓRIA', W / 2, (930 + dy) * S, { tam: 58 * S, peso: 900, cor: '#fff3dc', alfa: a3, alinha: 'center' }); texto(c, 'DE 3 CLIQUES', W / 2, (1000 + dy) * S, { tam: 58 * S, peso: 900, cor: '#f2c86a', alfa: a3, alinha: 'center' }); c.restore(); }
};
E.pronto();
