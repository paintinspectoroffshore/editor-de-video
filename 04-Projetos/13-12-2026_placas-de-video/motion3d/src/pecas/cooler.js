// Cooler: dissipador de aletas, tubos de cobre e carcaça com três ventoinhas. Comprimento em x, base em y = 0.
import * as THREE from 'three';
import { canvasTex } from '../lib/formas.js';
import { mulberry32 } from '../lib/tempo.js';

export default function criar() {
  const g = new THREE.Group(), rr = mulberry32(9);
  const add = (geo, mat, x = 0, y = 0, z = 0, pai = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; pai.add(m); return m; };
  const escov = canvasTex(1024, 512, (x, w, h) => { x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const v = 90 + rr() * 90 | 0; x.fillStyle = `rgba(${v},${v},${v},0.35)`; x.fillRect(rr() * w, rr() * h, 40 + rr() * 260, 1); } }, { repetir: false });
  const aletas = new THREE.MeshStandardMaterial({ color: '#c3ccd6', roughness: 0.34, metalness: 1 });
  const cobre = new THREE.MeshStandardMaterial({ color: '#d9824a', roughness: 0.22, metalness: 1 });
  const corpo = new THREE.MeshPhysicalMaterial({ color: '#232a35', roughness: 0.32, metalness: 0.85, bumpMap: escov, bumpScale: 0.6, clearcoat: 0.4 });
  const escuro = new THREE.MeshPhysicalMaterial({ color: '#0e1116', roughness: 0.3, metalness: 0.4, clearcoat: 0.8 });
  const N = 96; const fin = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.85, 5.6), aletas, N); const o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { o.position.set(-6.7 + i * (13.4 / (N - 1)), 0.55, 0); o.updateMatrix(); fin.setMatrixAt(i, o.matrix); } fin.castShadow = true; fin.receiveShadow = true; g.add(fin);
  for (const z of [-2.2, -0.9, 0.9, 2.2]) { const p = add(new THREE.CylinderGeometry(0.17, 0.17, 14.1, 32), cobre, 0, 0.28, z); p.rotation.z = Math.PI / 2; }
  add(new THREE.BoxGeometry(3.0, 0.14, 3.0), cobre, 0.6, 0.05, 0);
  // carcaça com três aberturas redondas
  const s = new THREE.Shape(); const L = 7.3, D = 3.15, c = 0.7;
  s.moveTo(-L + c, -D); s.lineTo(L - c, -D); s.lineTo(L, -D + c); s.lineTo(L, D - c); s.lineTo(L - c, D); s.lineTo(-L + c, D); s.lineTo(-L, D - c); s.lineTo(-L, -D + c); s.closePath();
  const XS = [-4.6, 0, 4.6], R = 2.1;
  for (const x of XS) { const h = new THREE.Path(); h.absarc(x, 0, R, 0, Math.PI * 2, true); s.holes.push(h); }
  const casca = add(new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 4, curveSegments: 64 }), corpo, 0, 1.52, 0); casca.rotation.x = Math.PI / 2;
  const neon = c2 => new THREE.MeshBasicMaterial({ color: new THREE.Color(c2).multiplyScalar(2.6) });
  const CN = ['#35e0ff', '#8a6bff', '#ff4fd0'];
  const rotores = [];
  // pá: contorno curvo, torcida em volta do raio
  const pa = new THREE.Shape(); pa.moveTo(0.45, -0.1); pa.quadraticCurveTo(1.2, -0.55, 1.98, -0.3); pa.quadraticCurveTo(2.02, 0.2, 1.75, 0.55); pa.quadraticCurveTo(1.0, 0.45, 0.45, 0.25); pa.closePath();
  const paGeo = new THREE.ExtrudeGeometry(pa, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 24 });
  { const p = paGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + p.getY(i) * 0.55); paGeo.computeVertexNormals(); }
  const paMat = new THREE.MeshPhysicalMaterial({ color: '#3a4556', roughness: 0.2, metalness: 0.5, clearcoat: 1, side: THREE.DoubleSide });
  XS.forEach((x, i) => {
    const anel = add(new THREE.TorusGeometry(R + 0.06, 0.055, 16, 96), neon(CN[i]), x, 1.63, 0); anel.rotation.x = Math.PI / 2; anel.castShadow = false;
    const r = new THREE.Group(); r.position.set(x, 1.3, 0); g.add(r); rotores.push(r);
    for (let k = 0; k < 11; k++) { const b = new THREE.Group(); b.rotation.y = k / 11 * Math.PI * 2; const m = add(paGeo, paMat, 0, 0, 0, b); m.rotation.x = -Math.PI / 2; r.add(b); }
    add(new THREE.CylinderGeometry(0.56, 0.62, 0.34, 48), escuro, 0, 0.06, 0, r);
    const logo = canvasTex(256, 256, (cx) => { cx.fillStyle = '#10151d'; cx.fillRect(0, 0, 256, 256); cx.strokeStyle = CN[i]; cx.lineWidth = 10; cx.beginPath(); cx.arc(128, 128, 112, 0, 7); cx.stroke(); cx.fillStyle = '#fff'; cx.font = '900 66px Inter'; cx.textAlign = 'center'; cx.fillText('X-GO', 128, 150); }, { repetir: false });
    const t = add(new THREE.CircleGeometry(0.52, 48), new THREE.MeshStandardMaterial({ map: logo, roughness: 0.3, metalness: 0.5 }), 0, 0.235, 0, r); t.rotation.x = -Math.PI / 2;
  });
  for (const z of [-D + 0.18, D - 0.18]) for (const [x, c2] of [[-2.3, '#35e0ff'], [2.3, '#ff4fd0']]) { const m = add(new THREE.BoxGeometry(1.5, 0.05, 0.09), neon(c2), x, 1.63, z); m.castShadow = false; }
  for (const x of [-7.0, 7.0]) for (const z of [-2.5, 2.5]) add(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 24), aletas, x, 1.64, z);
  return { grupo: g, pose: (t = 0) => rotores.forEach((r, i) => { r.rotation.y = t * 9 + i; }) };
}
