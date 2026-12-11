// Mapa topográfico que ganha relevo: a folha plana com curvas de nível vira um bloco 3D com laterais em camadas;
// a câmera sai da vista de cima para a oblíqua e duas rotas se desenham (a reta pelo pico e a que contorna o vale).
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.35, expo: 1.0, vig: 0.28, env: 0.35, contraste: 0.26 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#d8ccb2'], [0.6, '#a8977a'], [1, '#5e523f']], 0.5, 0.45, 0.9);
scene.add(new THREE.HemisphereLight('#fffaf0', '#6b5a40', 0.55));
const key = E.luzChave('#fff1d8', 3.0, new THREE.Vector3(-9, 12, 6), 13, 4096);

// ---------- relevo (função usada pela malha E pelas rotas) ----------
const MW = 20, MD = 13;
const PICOS = [[0, 0.3, 3.4, 1.9], [-3.6, -3.3, 1.9, 1.5], [4.4, 3.6, 2.1, 1.6], [6.4, -4.0, 1.5, 1.3], [-6.2, 3.8, 1.2, 1.4]];
const fbm = (x, z) => Math.sin(x * 0.9 + z * 0.4) * 0.12 + Math.sin(z * 1.3 - x * 0.6) * 0.1 + Math.sin(x * 2.1 + z * 1.7) * 0.05 + Math.sin(x * 3.7 - z * 2.9) * 0.025;
const alt = (x, z) => { let h = 0.18 + fbm(x, z); for (const [px, pz, a, s] of PICOS) { const d2 = (x - px) ** 2 + (z - pz) ** 2; h += a * Math.exp(-d2 / (2 * s * s)) * (1 + 0.12 * Math.sin(x * 3 + z * 2)); } return h; };

const bloco = new THREE.Group(); scene.add(bloco);
const terG = new THREE.PlaneGeometry(MW, MD, 280, 182); terG.rotateX(-Math.PI / 2);
{ const p = terG.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, alt(p.getX(i), p.getZ(i))); terG.computeVertexNormals(); }
// material PBR com tinta hipsométrica + curvas de nível injetadas (altura em espaço do objeto: não muda com scale.y)
const terMat = new THREE.MeshStandardMaterial({ roughness: 0.92 });
const U = { passo: { value: 0.2 }, curvas: { value: 0 } };
terMat.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, U);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAlt; varying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlt = position.y; vXZ = position.xz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    varying float vAlt; varying vec2 vXZ; uniform float passo, curvas;
    vec3 hipso(float h){ vec3 c = mix(vec3(0.52,0.74,0.42), vec3(0.86,0.80,0.52), smoothstep(0.2, 1.0, h));
      c = mix(c, vec3(0.80,0.58,0.36), smoothstep(1.0, 2.0, h)); c = mix(c, vec3(0.55,0.38,0.26), smoothstep(2.0, 2.9, h)); return mix(c, vec3(0.97,0.96,0.93), smoothstep(3.0, 3.5, h)); }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 base = hipso(vAlt);
      float f = vAlt / passo; float d = abs(fract(f - 0.5) - 0.5) / max(fwidth(f), 1e-4);
      float fi = abs(fract(vAlt / (passo * 5.0) - 0.5) - 0.5) / max(fwidth(vAlt / (passo * 5.0)), 1e-4);
      float lin = (1.0 - smoothstep(0.0, 1.3, d)) * 0.7 + (1.0 - smoothstep(0.0, 2.2, fi)) * 0.6;
      vec2 g = abs(fract(vXZ / 2.0 - 0.5) - 0.5) / fwidth(vXZ / 2.0); float grade = 1.0 - min(min(g.x, g.y), 1.0);
      diffuseColor.rgb = mix(base, vec3(0.32,0.18,0.08), clamp(lin, 0.0, 1.0) * curvas);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35,0.5,0.75), grade * 0.22);`);
};
const ter = new THREE.Mesh(terG, terMat); ter.castShadow = true; ter.receiveShadow = true; bloco.add(ter);
// laterais do bloco: faixas que descem do contorno do relevo até a base, com estratos pintados
const estratos = texCanvas(512, 256, (x, w, h) => { const cs = ['#8a6a4c', '#a1805c', '#7a5c42', '#b39270', '#6d513b', '#94755a']; let y = 0, i = 0; const r = sem(8); while (y < h) { const e = 14 + r() * 30; x.fillStyle = cs[i++ % cs.length]; x.fillRect(0, y, w, e); y += e; } }, true);
const ladoMat = new THREE.MeshStandardMaterial({ map: estratos, roughness: 0.95 });
const BASE = -1.0;
function lateral(pts) { const pos = [], uv = [], idx = []; pts.forEach(([x, z], i) => { const h = alt(x, z); pos.push(x, h, z, x, BASE, z); const u = i / (pts.length - 1) * 4; uv.push(u, 1, u, 0); if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: estratos, roughness: 0.95, side: THREE.DoubleSide })); m.castShadow = true; m.receiveShadow = true; bloco.add(m); }
const N = 200, hw = MW / 2, hd = MD / 2;
lateral([...Array(N + 1)].map((_, i) => [-hw + i / N * MW, hd])); lateral([...Array(N + 1)].map((_, i) => [-hw + i / N * MW, -hd]));
lateral([...Array(N + 1)].map((_, i) => [hw, -hd + i / N * MD])); lateral([...Array(N + 1)].map((_, i) => [-hw, -hd + i / N * MD]));
// folha do mapa por baixo (maior que o bloco): margem, coordenadas, rosa dos ventos
const folha = new THREE.Mesh(new THREE.PlaneGeometry(30, 21), new THREE.MeshStandardMaterial({ roughness: 0.95, map: texCanvas(3000, 2100, (x, w, h) => {
  x.fillStyle = '#f4ecda'; x.fillRect(0, 0, w, h); const r = sem(4); for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(120,90,50,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2, 2); }
  x.strokeStyle = '#6b5236'; x.lineWidth = 6; x.strokeRect(440, 360, w - 880, h - 720); x.lineWidth = 2; x.strokeRect(410, 330, w - 820, h - 660);
  x.fillStyle = '#6b5236'; x.font = '700 34px Inter'; x.textAlign = 'center';
  for (let i = 0; i <= 10; i++) { const px = 440 + i * (w - 880) / 10; x.fillText(`${45 + i}°O`, px, 310); x.fillRect(px - 1, 330, 2, 30); }
  x.textAlign = 'right'; for (let i = 0; i <= 6; i++) { const py = 360 + i * (h - 720) / 6; x.fillText(`${20 + i}°S`, 390, py + 12); }
  const cx = w - 300, cy = h - 260; x.save(); x.translate(cx, cy); x.fillStyle = '#b8402e'; x.beginPath(); x.moveTo(0, -120); x.lineTo(26, 0); x.lineTo(0, 0); x.closePath(); x.fill(); x.fillStyle = '#6b5236'; x.beginPath(); x.moveTo(0, -120); x.lineTo(-26, 0); x.lineTo(0, 0); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(0, 120); x.lineTo(26, 0); x.lineTo(-26, 0); x.closePath(); x.fill(); x.font = '900 48px Inter'; x.textAlign = 'center'; x.fillText('N', 0, -140); x.restore();
  x.textAlign = 'left'; x.font = '900 64px Inter'; x.fillText('SERRA DO EXEMPLO', 440, h - 230); x.font = '700 34px Inter'; x.fillText('curvas de nível a cada 20 m · mapa ilustrativo', 440, h - 180);
}) }));
folha.rotation.x = -Math.PI / 2; folha.position.y = BASE - 0.01; folha.receiveShadow = true; scene.add(folha);
const mesa = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: '#cbbd9f', roughness: 1 })); mesa.rotation.x = -Math.PI / 2; mesa.position.y = BASE - 0.02; mesa.receiveShadow = true; scene.add(mesa);

// ---------- rotas (tubos que se revelam por uv.x) e alfinetes ----------
const A = [-7.6, -0.6], B = [7.4, 0.9];
const sobe = (pts) => pts.map(([x, z]) => new THREE.Vector3(x, alt(x, z) + 0.07, z));
const reta = [...Array(80)].map((_, i) => [mix(A[0], B[0], i / 79), mix(A[1], B[1], i / 79)]);
const vale = new THREE.CatmullRomCurve3([[...A], [-5.2, 1.8], [-2.2, 3.6], [1.4, 4.8], [3.6, 1.4], [5.8, 0.6], [...B]].map(([x, z]) => new THREE.Vector3(x, 0, z))).getPoints(160).map(v => [v.x, v.z]);
const matRota = (cor) => new THREE.ShaderMaterial({ uniforms: { prog: { value: 0 }, cor: { value: new THREE.Color(cor) } },
  vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform float prog; uniform vec3 cor; varying float u; void main(){ if (u > prog) discard; float cab = smoothstep(prog - 0.03, prog, u); gl_FragColor = vec4(cor * (1.0 + cab * 2.5), 1.0); }' });
const rotas = [{ pts: reta, cor: '#d8382a', t: [3.0, 4.5], nome: 'A RETA', sub: 'curta, mas sobe o pico' }, { pts: vale, cor: '#1f6fd1', t: [4.8, 6.5], nome: 'O VALE', sub: 'mais longo, quase plano' }];
rotas.forEach(r => { r.curva = new THREE.CatmullRomCurve3(sobe(r.pts)); r.mat = matRota(r.cor); bloco.add(new THREE.Mesh(new THREE.TubeGeometry(r.curva, 500, 0.075, 6, false), r.mat)); });
const alfinete = (cor) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 16), new THREE.MeshStandardMaterial({ color: '#d9d9d9', metalness: 0.8, roughness: 0.3 })); c.rotation.x = Math.PI; c.position.y = 0.35;
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.35 })); b.position.y = 0.85; c.castShadow = b.castShadow = true; g.add(c, b); bloco.add(g); return g; };
const pinA = alfinete('#2a2a2a'), pinB = alfinete('#f0b429');
pinA.position.set(A[0], alt(...A), A[1]); pinB.position.set(B[0], alt(...B), B[1]);
const corredor = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.6, 4) })); bloco.add(corredor);

// ---------- linha do tempo ----------
const T = { curvas: [0.3, 1.0], sobe: [1.1, 3.0], pinos: 2.6, fim: 6.9 };
E.update = (t) => {
  const kr = inOut((t - T.sobe[0]) / (T.sobe[1] - T.sobe[0]));
  bloco.scale.y = mix(0.015, 1, kr); U.curvas.value = ss(t, T.curvas[0], T.curvas[1]);
  [pinA, pinB].forEach((p, i) => { const k = outBack((t - T.pinos - i * 0.15) / 0.45, 1.8); const kk = Math.max(k, 0.001); p.visible = k > 0.01; p.scale.set(kk, kk / bloco.scale.y, kk); });
  rotas.forEach(r => r.mat.uniforms.prog.value = inOut((t - r.t[0]) / (r.t[1] - r.t[0])) * 1.001);
  const kc = cl((t - 6.6) / 2.2); corredor.visible = t > 6.6; corredor.position.copy(rotas[1].curva.getPointAt(inOut(kc))); corredor.position.y += 0.1;
  // câmera: de cima (mapa) para oblíqua, gira devagar, recua no fim
  const kc2 = inOut(ss(t, 0.9, 3.4));
  const el = THREE.MathUtils.degToRad(mix(89, 36, kc2) + 10 * ss(t, T.fim, 9));
  const az = THREE.MathUtils.degToRad(mix(0, -14, kc2) + 18 * ss(t, 3.4, 9));
  const d = mix(31, 27, kc2) + 2.5 * ss(t, T.fim, 9);
  const alvo = new THREE.Vector3(0, mix(-0.6, 0.4, kc2), mix(0, 0.6, kc2));
  camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el));
  camera.up.set(0, 1, 0); if (el > 1.5) camera.up.set(0, 0, -1); camera.lookAt(alvo);
  key.position.set(-9, 12, 6);
};
for (const k of [0.6, 2.0, 3.4, 5.0, 6.4, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

const tmp = new THREE.Vector3();
function etiqueta(c, pos, txt, sub, cor, a) {
  if (a < 0.01) return; const [x, y] = E.tela(pos);
  c.save(); c.font = `900 ${32 * S}px Inter`; const tw = Math.max(c.measureText(txt).width, (c.font = `700 ${22 * S}px Inter`, c.measureText(sub).width)); c.restore();
  const bx = x - (tw + 40 * S) / 2, by = y - 120 * S - (1 - outCubic(a)) * 16 * S;
  c.save(); c.globalAlpha = a; c.strokeStyle = cor; c.lineWidth = 3 * S; c.beginPath(); c.moveTo(x, y); c.lineTo(x, by + 84 * S); c.stroke(); c.restore();
  caixa(c, bx, by, tw + 40 * S, 84 * S, 14 * S, `rgba(255,250,240,${0.95 * a})`, cor, 3 * S);
  texto(c, txt, x, by + 38 * S, { tam: 32 * S, peso: 900, cor, alfa: a, alinha: 'center' }); texto(c, sub, x, by + 68 * S, { tam: 22 * S, peso: 700, cor: '#5b4630', alfa: a, alinha: 'center' });
}
E.overlay = (c, t) => {
  const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.6, 3.0));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(255,250,240,0.9)'; c.shadowBlur = 20 * S; texto(c, 'NO MAPA,', 110 * S, (200 + dy) * S, { tam: 84 * S, peso: 900, cor: '#3d2c1c', alfa: a1 }); texto(c, 'A RETA SEMPRE GANHA', 110 * S, (290 + dy) * S, { tam: 84 * S, peso: 900, cor: '#d8382a', alfa: a1 }); c.restore(); }
  const fimA = 1 - ss(t, T.fim - 0.3, T.fim);
  rotas.forEach((r, i) => { const a = ss(t, r.t[1] - 0.6, r.t[1] - 0.1) * fimA; r.curva.getPointAt(i ? 0.42 : 0.5, tmp); bloco.localToWorld(tmp); etiqueta(c, tmp, r.nome, r.sub, r.cor, a); });
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(255,250,240,0.95)'; c.shadowBlur = 26 * S; texto(c, 'O CAMINHO MAIS CURTO', W / 2, (120 + dy) * S, { tam: 64 * S, peso: 900, cor: '#3d2c1c', alfa: a3, alinha: 'center' }); texto(c, 'NEM SEMPRE É O MAIS RÁPIDO', W / 2, (195 + dy) * S, { tam: 64 * S, peso: 900, cor: '#1f6fd1', alfa: a3, alinha: 'center' }); c.restore(); }
};
E.pronto();
