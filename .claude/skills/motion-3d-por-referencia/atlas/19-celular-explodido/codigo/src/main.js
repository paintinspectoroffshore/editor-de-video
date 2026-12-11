// Celular explodido em camadas: vidro, tela OLED, placa, bateria, câmeras e carcaça. Tudo em código.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas, FONTE } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 26, sub: 12, bloom: 0.5, expo: 1.0, vig: 0.28, env: 0.7, contraste: 0.22 });
const { scene, camera } = E;
const W = E.W, H = E.H;
E.fundoGradiente([[0, '#16233f'], [0.55, '#0a1020'], [1, '#04060d']], 0.55, 0.42, 0.8);

// luzes: chave fria + recortes coloridos
E.luzChave('#e8f0ff', 2.6, new THREE.Vector3(-5, 12, 6), 9);
const recA = new THREE.DirectionalLight('#26d0ff', 2.4); recA.position.set(7, 3, -5); scene.add(recA);
const recB = new THREE.DirectionalLight('#ff4fa3', 1.8); recB.position.set(-8, 2, -4); scene.add(recB);
scene.add(new THREE.AmbientLight('#4a5a88', 0.35));

// chão: só sombra + brilho radial + dois anéis de luz
const chao = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: '#000010', opacity: 0.55 })); chao.rotation.x = -Math.PI / 2; chao.position.y = -5.2; chao.receiveShadow = true; scene.add(chao);
const brilho = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: texCanvas(512, 512, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(38,208,255,0.42)'); g.addColorStop(0.45, 'rgba(60,90,200,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }) }));
brilho.rotation.x = -Math.PI / 2; brilho.position.y = -5.21; scene.add(brilho);
const halo = new THREE.Mesh(new THREE.RingGeometry(4.6, 4.7, 128), new THREE.MeshBasicMaterial({ color: '#26d0ff', transparent: true, opacity: 0.5 }));
halo.rotation.x = -Math.PI / 2; halo.position.y = -5.18; scene.add(halo);
const halo2 = new THREE.Mesh(new THREE.RingGeometry(6.6, 6.64, 128), new THREE.MeshBasicMaterial({ color: '#ff4fa3', transparent: true, opacity: 0.35 }));
halo2.rotation.x = -Math.PI / 2; halo2.position.y = -5.18; scene.add(halo2);

// ---------- peças ----------
const PW = 3.0, PH = 6.2, R = 0.46;
function rr(w, h, r) {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
function placa(w, h, r, esp, bis = 0.02) { const g = new THREE.ExtrudeGeometry(rr(w, h, r), { depth: esp, bevelEnabled: bis > 0, bevelSize: bis, bevelThickness: bis, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -esp / 2); return g; }

const G = new THREE.Group();
const camadas = {};
const mk = (nome, ...filhos) => { const g = new THREE.Group(); filhos.forEach(f => g.add(f)); G.add(g); camadas[nome] = g; return g; };
const malha = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };

// 1 vidro
const vidro = malha(placa(PW, PH, R, 0.06, 0.03), new THREE.MeshPhysicalMaterial({ color: '#cfe6ff', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6, depthWrite: false }), false);
const ilha = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.5, 8, 16).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#05070a', roughness: 0.3 })); ilha.position.set(0, PH / 2 - 0.34, 0.06);
mk('vidro', vidro, ilha);

// 2 tela OLED com papel de parede desenhado
const telaTex = texCanvas(512, 1060, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2b0f6b'); g.addColorStop(0.5, '#e0388f'); g.addColorStop(1, '#ff9a3c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { x.beginPath(); x.fillStyle = `rgba(255,255,255,${0.05 + i * 0.012})`; x.ellipse(w * 0.2 + i * 60, h * 0.78 - i * 30, 360 - i * 36, 190 - i * 14, -0.4, 0, 7); x.fill(); }
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `900 150px ${FONTE}`; x.fillText('9:41', w / 2, 330);
  x.font = `700 36px ${FONTE}`; x.globalAlpha = 0.85; x.fillText('sexta, 11 de dezembro', w / 2, 392);
  x.globalAlpha = 1; for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,255,255,0.18)'; x.beginPath(); x.roundRect(46, 560 + i * 100, w - 92, 80, 24); x.fill(); x.fillStyle = '#fff'; x.fillRect(80, 586 + i * 100, 28, 28); x.globalAlpha = 0.9; x.font = `700 28px ${FONTE}`; x.textAlign = 'left'; x.fillText(['Mensagem nova', 'Pedido a caminho', 'Pix recebido', 'Agenda: 15h'][i], 128, 612 + i * 100); x.globalAlpha = 1; x.textAlign = 'center'; }
});
const telaCorpo = malha(placa(PW - 0.1, PH - 0.1, R - 0.04, 0.07, 0.01), new THREE.MeshStandardMaterial({ color: '#06070b', roughness: 0.4, metalness: 0.2 }));
const telaImg = new THREE.Mesh(new THREE.ShapeGeometry(rr(PW - 0.26, PH - 0.26, R - 0.12), 24), new THREE.MeshBasicMaterial({ map: telaTex, toneMapped: false }));
{ const g = telaImg.geometry, p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + (PW - 0.26) / 2) / (PW - 0.26), (p.getY(i) + (PH - 0.26) / 2) / (PH - 0.26)); }
telaImg.position.z = 0.06; telaImg.material.color.setScalar(0.85);
mk('tela', telaCorpo, telaImg);

// 3 placa-mãe com chip e componentes
const pcbTex = texCanvas(512, 1024, (x, w, h) => {
  x.fillStyle = '#0d5a52'; x.fillRect(0, 0, w, h); const r = sem(5);
  x.strokeStyle = '#c9a24a'; x.lineWidth = 3; x.globalAlpha = 0.65;
  for (let i = 0; i < 70; i++) { let px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { if (r() > 0.5) px += (r() - 0.5) * 220; else py += (r() - 0.5) * 220; x.lineTo(px, py); } x.stroke(); }
  x.globalAlpha = 1; x.fillStyle = '#e0b84e'; for (let i = 0; i < 140; i++) { x.beginPath(); x.arc(r() * w, r() * h, 3 + r() * 3, 0, 7); x.fill(); }
});
const pcbGeo = new THREE.ExtrudeGeometry(rr(PW - 0.34, PH * 0.62, 0.3), { depth: 0.05, bevelEnabled: false }); pcbGeo.translate(0, 0.2, -0.025);
{ const p = pcbGeo.attributes.position, uv = pcbGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + PW / 2) / PW, (p.getY(i) + PH / 2) / PH); }
const pcb = malha(pcbGeo, new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.45, metalness: 0.25 }));
const socTex = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#15171c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a8f99'; x.lineWidth = 3; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = '#c8ccd4'; x.font = `900 40px ${FONTE}`; x.textAlign = 'center'; x.fillText('SoC', w / 2, 118); x.font = `700 26px ${FONTE}`; x.fillText('3 nm · 8 núcleos', w / 2, 158); });
const soc = malha(new THREE.BoxGeometry(0.95, 0.95, 0.12), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ map: socTex, roughness: 0.3, metalness: 0.5 }) : new THREE.MeshStandardMaterial({ color: '#20232a', roughness: 0.4, metalness: 0.6 }))); soc.position.set(-0.2, 1.25, 0.09);
const comps = new THREE.Group(); const rc = sem(11);
for (let i = 0; i < 22; i++) { const w = 0.18 + rc() * 0.34, h = 0.12 + rc() * 0.3; const b = malha(new THREE.BoxGeometry(w, h, 0.05 + rc() * 0.06), new THREE.MeshStandardMaterial({ color: rc() > 0.5 ? '#1a1d23' : '#b9bec7', roughness: 0.35, metalness: 0.7 })); b.position.set((rc() - 0.5) * 2.0, -1.6 + rc() * 3.7, 0.07); if (Math.abs(b.position.x + 0.2) < 0.75 && Math.abs(b.position.y - 1.25) < 0.75) b.position.y -= 1.2; comps.add(b); }
mk('placa', pcb, soc, comps);

// 4 bateria
const batTex = texCanvas(256, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e9edf3'); g.addColorStop(1, '#c4cad4'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#16a05d'; x.fillRect(0, 0, w, 54); x.fillStyle = '#10151c'; x.textAlign = 'center'; x.font = `900 54px ${FONTE}`; x.fillText('4.800', w / 2, 270); x.font = `700 34px ${FONTE}`; x.fillText('mAh · íon-lítio', w / 2, 316); x.font = `700 26px ${FONTE}`; x.fillText('3,87 V', w / 2, 360); });
const bat = malha(placa(2.2, 3.2, 0.2, 0.16, 0.025), new THREE.MeshStandardMaterial({ map: batTex, roughness: 0.4, metalness: 0.3 })); bat.position.y = -0.55;
mk('bateria', bat);

// 5 câmeras (módulo traseiro)
const mod = new THREE.Group();
mod.add(malha(placa(1.45, 1.45, 0.3, 0.16, 0.025), new THREE.MeshStandardMaterial({ color: '#10131a', roughness: 0.35, metalness: 0.8 })));
for (const [lx, ly, rd] of [[-0.36, 0.36, 0.27], [0.36, 0.36, 0.27], [0, -0.36, 0.27]]) {
  const aro = malha(new THREE.CylinderGeometry(rd + 0.06, rd + 0.06, 0.12, 48).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c9ced8', roughness: 0.22, metalness: 1 })); aro.position.set(lx, ly, 0.1);
  const lente = malha(new THREE.CylinderGeometry(rd, rd, 0.06, 48).rotateX(Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#04070f', roughness: 0.05, metalness: 0.2, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.8 })); lente.position.set(lx, ly, 0.17);
  const mira = malha(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshStandardMaterial({ color: '#3b6cff', emissive: '#1a3cff', emissiveIntensity: 1.5 })); mira.position.set(lx + 0.05, ly + 0.05, 0.2);
  mod.add(aro, lente, mira);
}
const flash = malha(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 24).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#fff3c0', emissive: '#ffe08a', emissiveIntensity: 0.8 })); flash.position.set(0.42, -0.4, 0.12); mod.add(flash);
mod.position.set(0.25, 1.9, 0);
mk('camera', mod);

// 6 carcaça: aro de alumínio + tampa traseira
const alu = new THREE.MeshStandardMaterial({ color: '#9aa4b3', roughness: 0.32, metalness: 1 });
const aro = (() => { const s = rr(PW, PH, R); s.holes.push(rr(PW - 0.16, PH - 0.16, R - 0.06)); const g = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -0.17); return malha(g, alu); })();
const tampa = malha(placa(PW - 0.12, PH - 0.12, R - 0.05, 0.06, 0.01), new THREE.MeshPhysicalMaterial({ color: '#2a3f66', roughness: 0.25, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.15 })); tampa.position.z = -0.14;
mk('carcaca', aro, tampa);

// ---------- linha do tempo ----------
const T = { titulo: 0.35, abre: 1.3, rot: 3.2, passo: 0.48, fecha: 6.6, frase: 7.9 };
const ORDEM = ['vidro', 'tela', 'placa', 'bateria', 'camera', 'carcaca'];
const Z0 = { vidro: 0.30, tela: 0.20, placa: 0.10, bateria: 0.0, camera: -0.14, carcaca: -0.26 };
const GAP = 1.55, N = ORDEM.length;
const CORES = ['#7fd9ff', '#ff7ac2', '#5ee0a0', '#ffd166', '#a78bfa', '#ff8a5c'];
const NOMES = [['VIDRO', 'proteção contra riscos'], ['TELA OLED', 'cada pixel emite a própria luz'], ['PLACA E CHIP', 'o cérebro do aparelho'], ['BATERIA', '4.800 mAh de íon-lítio'], ['CÂMERAS', 'três lentes e um flash'], ['CARCAÇA', 'alumínio e vidro traseiro']];
function ab(i, t) {
  const aOpen = outBack((t - T.abre - (N - 1 - i) * 0.09) / 1.25, 1.1);
  const fech = inOut((t - T.fecha - i * 0.07) / 1.0);
  return aOpen * (1 - fech);
}
const aberto = t => ss(t, T.abre - 0.1, T.abre + 1.2) * (1 - ss(t, T.fecha + 0.1, T.fecha + 1.6));
const palco = new THREE.Group(); palco.rotation.order = 'YXZ'; palco.add(G); scene.add(palco);
const ancoras = ORDEM.map((k, i) => new THREE.Vector3(i === 4 ? 0.95 : PW / 2 * 0.86, i === 4 ? 1.9 : (i === 2 ? 0.2 : -PH * 0.34), 0.0));

E.update = (t) => {
  const tip = ss(t, T.abre - 0.2, T.abre + 1.5) * (1 - ss(t, T.fecha + 0.5, T.fecha + 1.6));
  ORDEM.forEach((k, i) => { camadas[k].position.z = Z0[k] - (i - (N - 1) / 2) * GAP * ab(i, t); });
  palco.rotation.x = mix(-0.12, -1.32, tip); palco.rotation.y = THREE.MathUtils.degToRad(mix(-28, 12, t / 9));
  palco.position.y = mix(0.2, -0.55, tip) + 0.05 * Math.sin(t * 1.3);
  const ab_ = aberto(t);
  const el = THREE.MathUtils.degToRad(mix(9, 19, tip)), d = mix(17.5, 28, ab_) - 1.2 * ss(t, 8.2, 9);
  const alvo = new THREE.Vector3(mix(-2.6, -0.9, ss(t, 0.9, 2.4)), mix(0.1, -0.55, ab_), 0);
  const az = THREE.MathUtils.degToRad(mix(-8, 14, t / 9));
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el));
  camera.lookAt(alvo);
  soc.material[4].emissive = new THREE.Color('#26d0ff'); soc.material[4].emissiveIntensity = 0.8 * ab_ * (0.6 + 0.4 * Math.sin(t * 5));
  halo.material.opacity = 0.2 + 0.4 * ab_; halo2.material.opacity = 0.15 + 0.3 * ab_;
  halo.scale.setScalar(1 + 0.04 * Math.sin(t * 2)); halo2.rotation.z = t * 0.2;
};
for (const k of [0.8, 2.6, 4.2, 6.2, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

// ---------- camada 2D: título, chamadas numeradas e frase final ----------
E.overlay = (c, t) => {
  const s = W / 1920;
  const a1 = ss(t, T.titulo, T.titulo + 0.6) * (1 - ss(t, T.abre + 0.1, T.abre + 0.8));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - T.titulo) / 0.7)) * 24; texto(c, 'O QUE TEM DENTRO', 110 * s, (300 + dy) * s, { tam: 78 * s, peso: 900, cor: '#fff', alfa: a1, espaco: 2 }); texto(c, 'DO SEU CELULAR', 110 * s, (392 + dy) * s, { tam: 78 * s, peso: 900, cor: '#7fd9ff', alfa: a1, espaco: 2 }); c.fillStyle = `rgba(127,217,255,${a1})`; c.fillRect(110 * s, (430 + dy) * s, 150 * s * outCubic((t - T.titulo - 0.2) / 0.6), 6 * s); }
  const pos = ancoras.map((p, i) => { const w = new THREE.Vector3(); camadas[ORDEM[i]].localToWorld(w.copy(p)); const [x, y] = E.tela(w); return { x, y }; });
  const ord = pos.map((p, i) => i).sort((a, b) => pos[a].y - pos[b].y);
  const ys = []; let last = -1e9; for (const i of ord) { const y = Math.max(pos[i].y, last + 118 * s); ys[i] = y; last = y; }
  const shift = Math.max(0, (ys[ord[ord.length - 1]] - (H - 120 * s))); ord.forEach(i => ys[i] -= shift);
  const colX = 1330 * s;
  ORDEM.forEach((k, i) => {
    const ti = T.rot + i * T.passo;
    const al = ss(t, ti, ti + 0.4) * (1 - ss(t, T.fecha - 0.1, T.fecha + 0.5));
    if (al < 0.01) return;
    const [px, py] = [pos[i].x, pos[i].y], ly = ys[i];
    const p = outCubic((t - ti) / 0.55);
    c.save(); c.globalAlpha = al; c.strokeStyle = CORES[i]; c.lineWidth = 2.5 * s;
    c.beginPath(); c.moveTo(px, py); const mx = mix(px, colX - 30 * s, p), my = mix(py, ly, p); c.lineTo(mx, my); c.lineTo(mix(mx, colX - 8 * s, p), my); c.stroke();
    c.fillStyle = CORES[i]; c.beginPath(); c.arc(px, py, 7 * s, 0, 7); c.fill();
    c.restore();
    c.save(); c.globalAlpha = al * p;
    caixa(c, colX, ly - 44 * s, 52 * s, 52 * s, 26 * s, CORES[i]); texto(c, String(i + 1), colX + 26 * s, ly - 6 * s, { tam: 30 * s, peso: 900, cor: '#0a1020', alinha: 'center' });
    texto(c, NOMES[i][0], colX + 70 * s, ly - 10 * s, { tam: 36 * s, peso: 900, cor: '#fff', espaco: 1 }); texto(c, NOMES[i][1], colX + 70 * s, ly + 28 * s, { tam: 24 * s, peso: 700, cor: '#9fb3d9' });
    c.restore();
  });
  const a2 = ss(t, T.frase, T.frase + 0.5);
  if (a2 > 0.01) { const dy = (1 - outCubic((t - T.frase) / 0.6)) * 20; texto(c, 'SEIS CAMADAS', 110 * s, (920 + dy) * s, { tam: 70 * s, peso: 900, cor: '#fff', alfa: a2, espaco: 2 }); texto(c, 'UM APARELHO', 110 * s, (994 + dy) * s, { tam: 70 * s, peso: 900, cor: '#ff7ac2', alfa: a2, espaco: 2 }); }
};
E.pronto();
