// LOOK OFICINA (Opuscar 46 Teardown): objeto 3D físico em estúdio grafite, peças num eixo só, luz quente na frente e fria atrás, linha fina numerada.
// Só LOOK. O objeto que se desmonta nasce do tema, no cena_ato*.js do projeto.
import { cameraPorChaves } from '../lib/camera.js';
import { caixaMacia } from '../lib/formas.js';

export function oficina(A, B) {
  const { THREE, RoundedBoxGeometry, scene, camera, mix, cl, ss, seg, outCubic, inOut, mulberry32, canvasTex, naTela, W, H, k } = A;
  const { O, T, bola, L, PI } = B, rr = mulberry32(46), raiz = new THREE.Group(); scene.add(raiz);

  // ---------------------------------------------------------------- materiais
  const ruido = (n, e, w = 256) => canvasTex(w, w, g => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { const v = 128 + (rr() - 0.5) * e | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rr() * w, rr() * w, 1 + rr() * 2, 1 + rr() * 2); } }, { srgb: false });
  const trama = canvasTex(128, 128, g => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const a = (x + y) % 2, d = g.createLinearGradient(x * 8, y * 8, x * 8 + (a ? 8 : 0), y * 8 + (a ? 0 : 8)); d.addColorStop(0, '#4a4a4a'); d.addColorStop(0.5, '#c4c4c4'); d.addColorStop(1, '#4a4a4a'); g.fillStyle = d; g.fillRect(x * 8, y * 8, 8, 8); } }, { srgb: false });
  const escova = canvasTex(512, 64, g => { for (let i = 0; i < 64; i++) { const v = 110 + rr() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, i, 512, 1); } }, { srgb: false });
  const P = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.6, metalness: 0, ...o });
  const rep = (tx, a, b) => { const x = tx.clone(); x.repeat.set(a, b); x.needsUpdate = true; return x; };
  const casca = P('#23262c', { roughness: 0.56, bumpMap: rep(ruido(5000, 120), 3, 3), bumpScale: 0.5 }), claro = P('#d9d4ca', { roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5, bumpMap: rep(ruido(4000, 60), 2, 2), bumpScale: 0.3 });
  const tecido = P('#5b6068', { roughness: 0.94, sheen: 0.8, sheenRoughness: 0.5, sheenColor: new THREE.Color('#aab4c4'), bumpMap: rep(trama, 1, 1), bumpScale: 2.2 });
  const alu = P('#c2c6cc', { metalness: 1, roughness: 0.3, bumpMap: rep(escova, 1, 2), bumpScale: 0.25 }), cromo = P('#e4e7ea', { metalness: 1, roughness: 0.12 }), aco = P('#80858d', { metalness: 1, roughness: 0.4 }), latao = P('#c99b52', { metalness: 1, roughness: 0.3 });
  const borracha = P('#141518', { roughness: 0.86 }), lar = P(O, { roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4 }), ouro = P('#e2b25a', { metalness: 1, roughness: 0.18 }), madeira = P('#6d4a30', { roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.35 });
  const luzq = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb070').multiplyScalar(0.9) });

  const mm = (geo, mat, pai, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
  const cx = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.05, h / 2.05, d / 2.05));
  const ci = (a, b, h, n = 48) => new THREE.CylinderGeometry(a, b, h, n);
  const G = (pai, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); pai.add(g); return g; };
  const tex = (w, h, f) => canvasTex(w, h, f, { repetir: false });
  function parafuso(pai, x, y, z, eixo = 'y', r = 0.085) { const g = G(pai, x, y, z); mm(ci(r, r * 0.92, 0.06, 24), cromo, g, 0, 0.02, 0); mm(ci(r * 0.48, r * 0.48, 0.02, 6), borracha, g, 0, 0.05, 0); if (eixo === 'z') g.rotation.x = PI / 2; if (eixo === 'x') g.rotation.z = -PI / 2; return g; }

  // ---------------------------------------------------------------- estúdio
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: 0.5 })); chao.rotation.x = -PI / 2; chao.receiveShadow = true; raiz.add(chao);
  const fundo = canvasTex(576, 1024, (g, w, h) => { const d = g.createRadialGradient(w * 0.46, h * 0.46, 0, w * 0.46, h * 0.46, h * 0.62); d.addColorStop(0, '#4c4b4a'); d.addColorStop(0.5, '#2a2a2a'); d.addColorStop(1, '#131313'); g.fillStyle = d; g.fillRect(0, 0, w, h); }, { repetir: false });
  scene.background = fundo; const dir = scene.children.filter(o => o.isDirectionalLight), [chave, contra] = dir; chave.color.set('#ffe3c4'); contra.color.set('#9fc4ff');
  const ambar = new THREE.PointLight('#ff8a3c', 0, 40, 1.6); ambar.position.set(-6, 9, 8); raiz.add(ambar); const topo = new THREE.DirectionalLight('#dfe8f5', 0.7); topo.position.set(0, 20, 2); raiz.add(topo); const kicker = new THREE.DirectionalLight('#a9c4f5', 0.8); kicker.position.set(-9, 6, -8); raiz.add(kicker);
  // luz por emoção (0 a 1): estúdio → íntimo (baixa e quente) → alerta (pulsa em âmbar)
  function luz(t, { intimo = 0, alerta = 0 } = {}) { chave.intensity = mix(mix(2.7, 1.5, intimo), 1.9, alerta); contra.intensity = mix(1.5, 1.2, intimo); scene.environmentIntensity = mix(mix(0.62, 0.34, intimo), 0.42, alerta); ambar.intensity = alerta * (95 + 50 * Math.sin(t * 7)); chave.color.set(alerta > 0.5 ? '#ffc791' : '#ffe3c4'); }
  // quanto a peça de ordem n está afastada (0 fechada, 1 aberta): abre em tA e, se houver, fecha em tF. Some a distância no eixo do objeto
  const explode = (t, n, tA, tF = 1e9, total = 6) => inOut(seg(t, tA + n * 0.1, 0.95)) * (1 - inOut(seg(t, tF + (total - n) * 0.06, 0.6)));

  // etiqueta: linha fina do ponto 3D até o índice, nome e especificação (no máximo 6 juntas)
  function etiqueta(g, t, t0, p3, n, nome, esp, yf, X = 694) {
    const a = outCubic(seg(t, t0, 0.35)); if (a <= 0) return; const p = naTela(camera, W, H, p3), x = p.x / k, y = p.y / k; if (y < 120 || y > 1500) return; const Y = yf ?? cl(y, 240, 1400);
    g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 10; bola(g, x, y, 6, '#F1EFE9'); L(g, [[x, y], [mix(x, X - 18, a), mix(y, Y, a)]], 'rgba(241,239,233,.75)', 1.8); T(g, n, X, Y - 6, 22, { al: 'left', f: 'Mono', p: 700, c: O }); T(g, nome, X + 38 + (1 - a) * 12, Y + 4, 44, { al: 'left', p: 600, c: '#F1EFE9' }); T(g, esp, X + 38 + (1 - a) * 12, Y + 44, 27, { al: 'left', f: 'Mono', p: 500, c: 'rgba(241,239,233,.72)', max: 290 }); g.restore();
  }
  // título no alto com sombra de leitura
  function titulo(g, s, sub, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; const f = g.createLinearGradient(0, 0, 0, 470); f.addColorStop(0, 'rgba(12,12,13,.96)'); f.addColorStop(0.72, 'rgba(12,12,13,.8)'); f.addColorStop(1, 'rgba(12,12,13,0)'); g.fillStyle = f; g.fillRect(0, 0, 1080, 470); T(g, s, 540, 262, 70, { p: 600, c: '#F1EFE9', max: 940, ls: -1.5 }); if (sub) T(g, sub, 540, 318, 27, { f: 'Mono', p: 500, c: 'rgba(241,239,233,.78)', max: 940 }); g.restore(); }
  const nota = (g, s) => T(g, s, 540, 1640, 25, { f: 'Mono', p: 500, c: 'rgba(241,239,233,.62)' });
  const veu = (g, a) => { if (a > 0) { g.fillStyle = `rgba(7,9,13,${a})`; g.fillRect(0, 0, 1080, 1920); } };
  const chega = (g, t, t0) => veu(g, 0.85 * (1 - ss(t, t0, t0 + 0.35))), sai = (g, t, t0) => veu(g, ss(t, t0 - 0.3, t0));
  return { plano: false, raiz, mat: { casca, claro, tecido, alu, cromo, aco, latao, borracha, lar, ouro, madeira, luzq }, P, ruido, rep, mm, cx, ci, G, tex, parafuso, caixaMacia, luz, explode, etiqueta, titulo, nota, cam: cameraPorChaves, chega, sai };
}
