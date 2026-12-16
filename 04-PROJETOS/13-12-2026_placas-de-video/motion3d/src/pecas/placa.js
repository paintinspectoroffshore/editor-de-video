// Placa de vídeo aberta: PCB, GPU, VRAM, alimentação, conectores e trilhas de luz. Comprimento em x, largura em z, topo em y = 0.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mulberry32, ss } from '../lib/tempo.js';
import { canvasTex, M } from '../lib/formas.js';

export default function criar() {
  const g = new THREE.Group(), rr = mulberry32(77);
  const add = (geo, mat, x, y, z, sombra = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = sombra; m.receiveShadow = true; g.add(m); return m; };
  const BW = 15, BD = 6.6;

  // ---- PCB: máscara de solda com trilhas finas, vias e serigrafia
  const pcbTex = canvasTex(4096, 1800, (x, w, h) => {
    const d = x.createLinearGradient(0, 0, w, h); d.addColorStop(0, '#0a3442'); d.addColorStop(0.55, '#0b2c3c'); d.addColorStop(1, '#071f2c'); x.fillStyle = d; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 30000; i++) { x.fillStyle = `rgba(${rr() < 0.5 ? '40,140,160' : '0,0,0'},${0.04 + rr() * 0.1})`; x.fillRect(rr() * w, rr() * h, 2 + rr() * 5, 2 + rr() * 5); }   // trama da fibra
    x.lineCap = 'round';
    for (let i = 0; i < 700; i++) {   // feixes de trilhas finas em 45 graus
      let px = rr() * w, py = rr() * h; const horiz = rr() < 0.6, n = 2 + (rr() * 6 | 0), a = 60 + rr() * 300, b = 40 + rr() * 140, s = rr() < 0.5 ? 1 : -1;
      x.strokeStyle = `rgba(52,150,165,${0.35 + rr() * 0.3})`; x.lineWidth = 3;
      for (let k = 0; k < n; k++) { const o = k * 9; x.beginPath(); if (horiz) { x.moveTo(px, py + o); x.lineTo(px + a, py + o); x.lineTo(px + a + b, py + o + s * b); x.lineTo(px + a * 1.6 + b, py + o + s * b); } else { x.moveTo(px + o, py); x.lineTo(px + o, py + a); x.lineTo(px + o + s * b, py + a + b); } x.stroke(); }
    }
    for (let i = 0; i < 2600; i++) { const px = rr() * w, py = rr() * h; x.fillStyle = '#c9a24c'; x.beginPath(); x.arc(px, py, 4 + rr() * 3, 0, 7); x.fill(); x.fillStyle = '#04141c'; x.beginPath(); x.arc(px, py, 2, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(225,240,246,0.78)'; x.strokeStyle = 'rgba(225,240,246,0.5)'; x.lineWidth = 2; x.font = '700 26px Inter';
    const L = ['C', 'R', 'L', 'Q', 'U', 'D'];
    for (let i = 0; i < 420; i++) { const px = 40 + rr() * (w - 120), py = 40 + rr() * (h - 80); x.fillText(L[i % 6] + (rr() * 900 | 0), px, py); if (i % 3 === 0) x.strokeRect(px - 6, py + 8, 40 + rr() * 50, 20 + rr() * 20); }
    x.font = '900 70px Inter'; x.fillText('X-GO  ·  GRÁFICOS  ·  REV 2.1', 2700, h - 70);
  }, { repetir: false });
  const bordaPcb = new THREE.MeshStandardMaterial({ color: '#08222d', roughness: 0.6 });
  const topoPcb = new THREE.MeshPhysicalMaterial({ map: pcbTex, roughness: 0.42, metalness: 0.2, clearcoat: 0.5, clearcoatRoughness: 0.35, bumpMap: pcbTex, bumpScale: 0.35 });
  add(new THREE.BoxGeometry(BW, 0.24, BD), [bordaPcb, bordaPcb, topoPcb, bordaPcb, bordaPcb, bordaPcb], 0, -0.12, 0, false);

  const ouro = new THREE.MeshStandardMaterial({ color: '#c99a3c', roughness: 0.42, metalness: 1 });
  const prata = new THREE.MeshStandardMaterial({ color: '#cdd5de', roughness: 0.3, metalness: 1 });
  const preto = new THREE.MeshPhysicalMaterial({ color: '#10141a', roughness: 0.38, metalness: 0.2, clearcoat: 0.4 });

  // ---- GPU: substrato, moldura de aço, componentes e o silício espelhado
  const GX = 0.6;
  add(new RoundedBoxGeometry(3.4, 0.14, 3.4, 3, 0.03), new THREE.MeshStandardMaterial({ color: '#1f5a3c', roughness: 0.45, metalness: 0.25 }), GX, 0.07, 0);
  const moldura = new THREE.Shape(); moldura.moveTo(-1.55, -1.55); moldura.lineTo(1.55, -1.55); moldura.lineTo(1.55, 1.55); moldura.lineTo(-1.55, 1.55); moldura.closePath();
  const furo = new THREE.Path(); furo.moveTo(-1.28, -1.28); furo.lineTo(-1.28, 1.28); furo.lineTo(1.28, 1.28); furo.lineTo(1.28, -1.28); furo.closePath(); moldura.holes.push(furo);
  const fr = add(new THREE.ExtrudeGeometry(moldura, { depth: 0.1, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 }), prata, GX, 0.26, 0); fr.rotation.x = Math.PI / 2;
  const dieTex = canvasTex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#5d6676'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = `hsl(${200 + rr() * 110},${35 + rr() * 30}%,${30 + rr() * 34}%)`; x.fillRect(36 + i * 60, 36 + j * 60, 52, 52); x.fillStyle = 'rgba(255,255,255,0.14)'; for (let k = 0; k < 6; k++) x.fillRect(38 + i * 60, 40 + j * 60 + k * 8, 48, 2); }
    x.fillStyle = 'rgba(4,8,16,0.95)'; x.fillRect(212, 402, 600, 220); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 130px Inter'; x.fillText('GPU', w / 2, 525); x.font = '700 46px Inter'; x.fillText('milhares de núcleos', w / 2, 590);
  }, { repetir: false });
  const die = add(new RoundedBoxGeometry(2.0, 0.16, 2.0, 2, 0.015), [preto, preto, new THREE.MeshPhysicalMaterial({ map: dieTex, roughness: 0.3, metalness: 0.55, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessMinimum: 200, iridescenceThicknessMaximum: 600, emissive: '#ffffff', emissiveMap: dieTex, emissiveIntensity: 0.06 }), preto, preto, preto], GX, 0.24, 0);

  // ---- VRAM: 8 chips em volta
  const memTex = canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#12161d'; x.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(255,255,255,${rr() * 0.05})`; x.fillRect(rr() * w, rr() * h, 2, 2); } x.fillStyle = '#aab6c4'; x.textAlign = 'center'; x.font = '900 96px Inter'; x.fillText('VRAM', w / 2, 180); x.font = '700 44px Inter'; x.fillText('GDDR7 · 2 GB', w / 2, 250); x.beginPath(); x.arc(46, 46, 14, 0, 7); x.fill(); }, { repetir: false });
  const memTopo = new THREE.MeshPhysicalMaterial({ map: memTex, roughness: 0.4, clearcoat: 0.5 });
  const VR = [[GX - 1.25, -2.45], [GX + 0.05, -2.45], [GX + 1.35, -2.45], [GX - 1.25, 2.3], [GX + 0.05, 2.3], [GX + 1.35, 2.3], [GX - 2.75, 0], [GX + 2.75, 0]];
  VR.forEach(([x, z], i) => {
    const lat = i >= 6, W = lat ? 0.85 : 1.12, D = lat ? 1.12 : 0.85;
    const m = add(new RoundedBoxGeometry(W, 0.2, D, 2, 0.02), [preto, preto, memTopo, preto, preto, preto], x, 0.11, z);
    for (let k = -5; k <= 5; k++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(lat ? 0.1 : 0.045, 0.04, lat ? 0.045 : 0.1), prata, x + (lat ? s * 0.48 : k * 0.09), 0.03, z + (lat ? k * 0.09 : s * 0.48), false);
  });

  // ---- alimentação: bobinas, capacitores e transistores dos dois lados
  const bobTex = canvasTex(256, 256, (x) => { x.fillStyle = '#59616c'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(${rr() < 0.5 ? '255,255,255' : '0,0,0'},0.12)`; x.fillRect(rr() * 256, rr() * 256, 2, 2); } x.fillStyle = '#e6ecf3'; x.font = '900 84px Inter'; x.textAlign = 'center'; x.fillText('R22', 128, 158); }, { repetir: false });
  const bob = new THREE.MeshStandardMaterial({ map: bobTex, roughness: 0.5, metalness: 0.6 });
  const bobL = new THREE.MeshStandardMaterial({ color: '#4a525d', roughness: 0.55, metalness: 0.6 });
  for (const [x0, n] of [[-3.9, 6], [5.3, 4]]) for (let i = 0; i < n; i++) {
    const z = -2.4 + i * (n === 6 ? 0.96 : 1.5);
    add(new RoundedBoxGeometry(0.72, 0.56, 0.72, 3, 0.05), [bobL, bobL, bob, bobL, bobL, bobL], x0, 0.28, z);
    add(new THREE.BoxGeometry(0.34, 0.1, 0.5), preto, x0 - 0.68, 0.05, z);
    const c = add(new THREE.CylinderGeometry(0.24, 0.24, 0.58, 32), prata, x0 - 1.35, 0.29, z); add(new THREE.CircleGeometry(0.22, 32), new THREE.MeshStandardMaterial({ color: '#2b64c8', roughness: 0.35, metalness: 0.7 }), x0 - 1.35, 0.582, z, false).rotation.x = -Math.PI / 2;
  }

  // ---- miudezas SMD (centenas), o que dá a escala de placa de verdade
  const corpo = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.35 }), 1500);
  const o = new THREE.Object3D(), cor = new THREE.Color(); let n = 0;
  const livre = (x, z) => !(Math.abs(x - GX) < 3.4 && Math.abs(z) < 3.0) && !(x > -5.5 && x < -3.3) && !(x > 3.7 && x < 5.8);
  for (let i = 0; i < 900 && n < 1497; i++) {
    const x = -6.6 + rr() * 13.6, z = -3.0 + rr() * 5.6; if (!livre(x, z)) continue;
    const rot = rr() < 0.5 ? 0 : Math.PI / 2, tom = rr() < 0.55 ? '#a9815a' : '#14181f';
    for (const [dx, sx, c] of [[0, 0.13, tom], [-0.085, 0.045, '#d7dde6'], [0.085, 0.045, '#d7dde6']]) { o.position.set(x + Math.cos(rot) * dx, 0.045, z - Math.sin(rot) * dx); o.rotation.y = rot; o.scale.set(sx, 0.09, 0.1); o.updateMatrix(); corpo.setMatrixAt(n, o.matrix); corpo.setColorAt(n, cor.set(c)); n++; }
  }
  corpo.count = n; corpo.castShadow = true; corpo.receiveShadow = true; g.add(corpo);

  // ---- conector PCIe (dedos dourados), energia e suporte com as saídas de vídeo
  add(new THREE.BoxGeometry(6.2, 0.22, 0.55), new THREE.MeshStandardMaterial({ color: '#08222d', roughness: 0.5 }), -0.6, -0.12, BD / 2 + 0.27);
  for (let i = 0; i < 34; i++) add(new THREE.BoxGeometry(0.12, 0.03, 0.46), ouro, -3.55 + i * 0.178, 0.0, BD / 2 + 0.28, false);
  add(new RoundedBoxGeometry(1.5, 0.6, 0.62, 2, 0.05), preto, 4.3, 0.3, -BD / 2 + 0.4);
  for (let i = 0; i < 8; i++) add(new THREE.BoxGeometry(0.1, 0.02, 0.1), ouro, 3.75 + i * 0.16, 0.61, -BD / 2 + 0.4, false);
  add(new THREE.BoxGeometry(0.12, 2.2, BD + 0.4), prata, -BW / 2 - 0.06, 0.7, 0);
  for (const z of [-2.1, -0.7, 0.7, 2.1]) { add(new RoundedBoxGeometry(0.75, 0.42, 1.05, 2, 0.08), prata, -BW / 2 + 0.3, 0.22, z); add(new THREE.BoxGeometry(0.05, 0.24, 0.8), preto, -BW / 2 - 0.13, 0.22, z); }

  // ---- trilhas de luz: da GPU para cada chip de memória
  const matLuz = (c, ph) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { cor: { value: new THREE.Color(c) }, t: { value: 0 }, ph: { value: ph }, on: { value: 1 } },
    vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 cor; uniform float t, ph, on; varying float u; void main(){ float d = fract(u - t * 0.7 + ph); float p = pow(max(d,0.0), 9.0); vec3 c = cor * (0.55 + p * 4.0) + vec3(p * p * 1.6); gl_FragColor = vec4(c * on, (0.45 + p) * on); }' });
  const luzes = [];
  const cores = ['#35e0ff', '#35e0ff', '#35e0ff', '#ff4fd0', '#ff4fd0', '#ff4fd0', '#ffc23d', '#7dff6a'];
  VR.forEach(([x, z], i) => {
    for (let k = -3; k <= 3; k++) {
      const off = k * 0.085, lat = i >= 6, s = Math.sign(lat ? x - GX : z);
      const a = lat ? [GX + s * 0.98, off * 2.4] : [GX + (x - GX) * 0.42 + off, s * 0.98];
      const d = lat ? [x - s * 0.44, off * 2.4] : [x + off, z - s * 0.44];
      const meio = lat ? [[a[0] + s * 0.4, a[1]], [d[0] - s * 0.3, d[1]]] : [[a[0], s * 1.45], [d[0], s * 1.8]];
      const pts = [a, ...meio, d].map(p => new THREE.Vector3(p[0], 0.19 - (Math.abs(p[0] - GX) > 1.75 || Math.abs(p[1]) > 1.75 ? 0.15 : 0), p[1]));
      const cp = new THREE.CurvePath(); for (let j = 0; j < pts.length - 1; j++) cp.add(new THREE.LineCurve3(pts[j], pts[j + 1]));
      const m = matLuz(cores[i], rr()); luzes.push(m); add(new THREE.TubeGeometry(cp, 60, 0.02, 5, false), m, 0, 0, 0, false);
    }
  });
  const halo = canvasTex(256, 256, x => { const d = x.createRadialGradient(128, 128, 0, 128, 128, 128); d.addColorStop(0, 'rgba(60,220,255,0.55)'); d.addColorStop(0.5, 'rgba(120,80,255,0.16)'); d.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = d; x.fillRect(0, 0, 256, 256); }, { repetir: false });
  const h = add(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), GX, 0.012, 0, false); h.rotation.x = -Math.PI / 2;

  return { grupo: g, pose: (t = 0) => { luzes.forEach(m => { m.uniforms.t.value = t; }); h.material.opacity = 0.75 + 0.25 * Math.sin(t * 6); } };
}
