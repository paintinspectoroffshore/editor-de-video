// maquina.js: a máquina do tempo, só com formas simples (discos, tubos, toros, caixas e uma peça torneada).
// Medidas em metros. y = para cima; a câmera olha do lado +x/+z.
// Etapas: 1 BASE (disco, degrau, parafusos) · 2 CASCO (cápsula torneada, ripas, vigia) · 3 ANEL (toro inclinado, 12 marcas, aguada)
//         · 4 PAINEL (console com mostrador, botões, alavanca e antena) · último risco: três traços de giro ao redor do anel.
import * as THREE from 'three';
import { hcUV, hcCilindro, hcPlano, varrer } from './lapis.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2, Y = new THREE.Vector3(0, 1, 0);
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);

export function construirMaquina(K, cena, tr, guia, E) {
  const poe = (m, o, pos) => { if (pos) m.position.set(...pos); (o.pai || cena).add(m); return m; };

  // ---------------------------------------------------------------- formas
  function tubo(a, b, r, o = {}) {       // de a até b; o lápis vai de a para b
    const A = V(...a), B = V(...b), L = A.distanceTo(B);
    const g = new THREE.CylinderGeometry(o.r2 ?? r, r, L, o.seg ?? 20, 1, false);
    g.translate(0, L / 2, 0); hcCilindro(g, r); varrer(g, [0, 1, 0]);
    if (r <= 0.024 && !o.semEixo) guia.linha([a, b], { larg: 1.05, forca: 0.26, treme: 0.5, passa: 0.045, em: (o.em ?? -4) - 0.06, dur: (o.dur ?? 0.2) * 0.8, fino: 0.5 });
    const m = K.solido(g, { ang: Math.PI / 2, leque: 0.06, sombra: r >= 0.022, ...o }); m.position.copy(A); m.quaternion.setFromUnitVectors(Y, B.sub(A).normalize()); (o.pai || cena).add(m); return m;
  }
  function toro(R, r, pos, o = {}) {     // anel (no plano XY; gire depois)
    const g = new THREE.TorusGeometry(R, r, o.segT ?? 16, o.segR ?? 96, TAU);
    hcUV(g, TAU * R, TAU * r); varrer(g, 'u');
    return poe(K.solido(g, { planar: true, ang: 0.8, leque: 0.5, ...o }), o, pos);
  }
  function caixa(sx, sy, sz, pos, o = {}) {
    const g = new THREE.BoxGeometry(sx, sy, sz); hcPlano(g); varrer(g, o.varre || [1, 0.6, 0.2]);
    return poe(K.solido(g, { ang: 0.85, leque: 0.5, ...o }), o, pos);
  }
  function curva(pts, r, o = {}) {       // tubo que segue uma curva; o lápis percorre a curva
    const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', 0.5);
    const g = new THREE.TubeGeometry(c, o.seg ?? 48, r, 10, false);
    hcUV(g, c.getLength(), TAU * r); varrer(g, 'u');
    return poe(K.solido(g, { ang: 0.0, leque: 0.05, duplo: true, ...o }), o);
  }

  // ---------------------------------------------------------------- tons
  const METAL = { ganho: 1.25, base: 0.05 };
  const FERRO = { ganho: 1.2, base: -0.07 };
  const BORRACHA = { ganho: 1.15, base: -0.17 };
  const CROMO = { ganho: 1.3, base: 0.12 };

  // ---------------------------------------------------------------- medidas
  const RB = 0.95, HB = 0.10;              // disco da base
  const RA = 1.15, ra = 0.05, YA = 0.95, INCL = -0.14;   // anel: raio do eixo, raio do tubo, altura, inclinação (frente sobe)
  const perfil = [[0.0, 0.17], [0.56, 0.17], [0.66, 0.30], [0.72, 0.65], [0.69, 1.05], [0.58, 1.42], [0.40, 1.70], [0.20, 1.86], [0.0, 1.90]];
  const spl = new THREE.SplineCurve(perfil.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(48).map(p => new THREE.Vector2(Math.max(0, p.x), p.y));
  const raioEm = y => { let r = 0; for (let i = 1; i < spl.length; i++) if (spl[i].y >= y) { const a = spl[i - 1], b = spl[i], u = (y - a.y) / Math.max(1e-6, b.y - a.y); r = a.x + (b.x - a.x) * u; break; } return r; };
  const noAnel = (a, rr = RA, dy = 0) => {   // ponto do anel (coordenadas do mundo), a em graus
    const p = V(rr * Math.cos(a * RAD), dy, rr * Math.sin(a * RAD)).applyAxisAngle(V(1, 0, 0), INCL); p.y += YA; return p.toArray();
  };

  // ================================================================ linhas de construção (já estão no papel no quadro zero)
  {
    const G = { larg: 1.15, forca: 0.24, treme: 1.5, em: -4, dur: 0.3, fino: 0.6 };
    const X0 = -1.38, X1 = 1.38, Z0 = -1.38, Z1 = 1.38, H = 2.45;
    guia.linha([[-2.0, 0, 0], [2.0, 0, 0]], { ...G, forca: 0.34, passa: 0.1 });
    for (const z of [Z0, Z1]) { guia.linha([[X0, 0, z], [X1, 0, z]], { ...G, passa: 0.16 }); guia.linha([[X0, H, z], [X1, H, z]], { ...G, forca: 0.17, passa: 0.2 }); }
    for (const x of [X0, X1]) { guia.linha([[x, 0, Z0], [x, 0, Z1]], { ...G, passa: 0.14 }); guia.linha([[x, H, Z0], [x, H, Z1]], { ...G, forca: 0.17, passa: 0.14 }); for (const z of [Z0, Z1]) guia.linha([[x, 0, z], [x, H, z]], { ...G, forca: 0.19, passa: 0.13 }); }
    guia.linha([[0, -0.02, 0], [0, 2.62, 0]], { ...G, forca: 0.3, passa: 0.03 });                       // eixo vertical
    guia.linha([[-1.55, YA, 0], [1.55, YA, 0]], { ...G, passa: 0.05 });                                  // linha do anel
    const circ = (f, forca) => { const c = []; for (let i = 0; i <= 72; i++) c.push(f(i / 72 * 372 - 6)); guia.linha(c, { ...G, forca, treme: 1.1 }); };
    circ(a => [(RB + 0.006) * Math.cos(a * RAD), 0.001, (RB + 0.006) * Math.sin(a * RAD)], 0.3);       // círculo da base
    circ(a => noAnel(a, RA + 0.006), 0.3);                                                              // círculo do anel
    circ(a => [0.72 * Math.cos(a * RAD), 0.65, 0.72 * Math.sin(a * RAD)], 0.2);                         // seção mais larga do casco
    const P = { larg: 1.0, forca: 0.10, treme: 0.35, em: -4, dur: 0.3, fino: 0.8 };                      // malha do piso, bem fraca
    for (let z = -2.4; z <= 2.41; z += 0.6) if (Math.abs(z) > 0.01) guia.linha([[-2.6, 0, z], [3.0, 0, z]], P);
    for (let x = -1.8; x <= 2.41; x += 0.6) guia.linha([[x, 0, -2.4], [x, 0, 2.4]], P);
  }

  // ================================================================ 1 · BASE
  const b = E.base;
  tubo([0, 0, 0], [0, HB, 0], RB, { ...METAL, em: b, dur: 0.4, enche: b + 0.3, encheDur: 0.5, seg: 64, peso: 1 });                        // disco
  tubo([0, HB, 0], [0, 0.17, 0], 0.78, { ...METAL, em: b + 0.2, dur: 0.3, enche: b + 0.45, encheDur: 0.4, seg: 56 });                    // degrau
  for (let i = 0; i < 8; i++) {                                                                                                           // parafusos, um a um
    const a = (i * 45 + 22) * RAD, x = 0.87 * Math.cos(a), z = 0.87 * Math.sin(a);
    tubo([x, HB, z], [x, HB + 0.04, z], 0.035, { ...CROMO, em: b + 0.45 + i * 0.045, dur: 0.07, tampa: true, seg: 14 });
  }

  // ================================================================ 2 · CASCO
  const c = E.casco;
  {
    const g = new THREE.LatheGeometry(spl, 56); hcUV(g, TAU * 0.72, 1.95); varrer(g, [0, 1, 0]);
    cena.add(K.solido(g, { planar: true, ang: 0.8, leque: 0.5, duplo: true, ...METAL, em: c, dur: 0.5, enche: c + 0.25, encheDur: 0.75, peso: 1 }));
  }
  for (let i = 0; i < 8; i++) {                                                                                                           // ripas do casco, uma a uma
    const ph = (i * 45 - 20) * RAD, pts = [];
    for (let y = 0.34; y <= 1.78; y += 0.12) { const r = raioEm(y) + 0.012; pts.push([r * Math.cos(ph), y, r * Math.sin(ph)]); }
    curva(pts, 0.012, { ...METAL, sombra: false, em: c + 0.38 + i * 0.07, dur: 0.16 });
  }
  { // vigia: um aro na frente, abaixo do anel
    const r = raioEm(0.5) + 0.012, ph = 28 * RAD, g = new THREE.Group();
    g.position.set(r * Math.cos(ph), 0.5, r * Math.sin(ph)); g.rotation.y = -ph + Math.PI / 2; cena.add(g);
    toro(0.13, 0.02, [0, 0, 0], { ...CROMO, pai: g, em: c + 0.9, dur: 0.22, sombra: false });
    toro(0.085, 0.009, [0, 0, 0.004], { ...METAL, pai: g, em: c + 1.0, dur: 0.14, sombra: false });
  }

  // ================================================================ 3 · ANEL
  const a = E.anel;
  const gr = new THREE.Group(); gr.position.set(0, YA, 0); gr.rotation.x = INCL; cena.add(gr);
  {
    const m = toro(RA, ra, [0, 0, 0], { ...METAL, pai: gr, em: a, dur: 0.55, enche: a + 0.3, encheDur: 0.6, peso: 1, segT: 18, segR: 120,
      aguada: '#e39478', aguadaEm: E.aguada, aguadaDur: 0.78, tinta: '#b03a25' });                                                        // o anel: a peça com o acento vermelho
    m.rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 12; i++) {                                                                                                          // 12 marcas de hora, uma a uma
    const ang = (i * 30 - 90) * RAD, dir = [Math.cos(ang), 0, Math.sin(ang)], r0 = RA - 0.075, r1 = r0 - (i % 3 === 0 ? 0.13 : 0.075);
    tubo([dir[0] * r0, 0, dir[2] * r0], [dir[0] * r1, 0, dir[2] * r1], 0.03, { ...CROMO, pai: gr, sombra: false, semEixo: true, tampa: true, seg: 10, em: a + 0.45 + i * 0.04, dur: 0.08 });
  }

  // ================================================================ 4 · PAINEL
  const p = E.painel;
  {
    const gp = new THREE.Group(); gp.position.set(0, 1.60, 0.50); gp.rotation.x = 0.80; cena.add(gp);
    caixa(0.52, 0.06, 0.34, [0, 0, 0], { ...FERRO, pai: gp, em: p, dur: 0.22, enche: p + 0.1, encheDur: 0.4, varre: [1, 0.3, 0] });      // console
    toro(0.105, 0.012, [-0.1, 0.04, 0], { ...CROMO, pai: gp, sombra: false, em: p + 0.2, dur: 0.18 }).rotation.x = Math.PI / 2;           // mostrador
    for (let i = 0; i < 12; i++) { const an = i * 30 * RAD; tubo([-0.1 + 0.09 * Math.cos(an), 0.04, 0.09 * Math.sin(an)], [-0.1 + 0.1 * Math.cos(an), 0.04, 0.1 * Math.sin(an)], 0.006, { ...METAL, pai: gp, semEixo: true, sombra: false, seg: 6, em: p + 0.34 + i * 0.012, dur: 0.05 }); }
    tubo([-0.1, 0.04, 0], [-0.1, 0.04, -0.07], 0.007, { ...METAL, pai: gp, semEixo: true, sombra: false, seg: 6, em: p + 0.52, dur: 0.08 });  // ponteiros
    tubo([-0.1, 0.04, 0], [-0.04, 0.04, 0.03], 0.007, { ...METAL, pai: gp, semEixo: true, sombra: false, seg: 6, em: p + 0.58, dur: 0.08 });
    [0.12, 0.2].forEach((x, i) => tubo([x, 0.03, -0.07], [x, 0.075, -0.07], 0.03, { ...BORRACHA, pai: gp, tampa: true, seg: 18, em: p + 0.5 + i * 0.07, dur: 0.1 }));   // botões
    tubo([0.16, 0.03, 0.09], [0.2, 0.17, 0.09], 0.014, { ...METAL, pai: gp, semEixo: true, sombra: false, seg: 8, em: p + 0.62, dur: 0.12 });   // alavanca
    tubo([0.2, 0.17, 0.09], [0.205, 0.195, 0.09], 0.03, { ...BORRACHA, pai: gp, tampa: true, seg: 14, em: p + 0.7, dur: 0.07 });
  }
  tubo([0, 1.86, 0], [0, 2.28, 0], 0.02, { ...METAL, em: p + 0.62, dur: 0.16 });                                                         // antena
  tubo([0, 2.28, 0], [0, 2.34, 0], 0.05, { ...CROMO, tampa: true, seg: 18, em: p + 0.74, dur: 0.08 });

  // ================================================================ o último risco: três traços de giro ao redor do anel
  [[1.32, 0], [1.42, 1], [1.52, 2]].forEach(([rr, i]) => {
    const pts = []; for (let k = 0; k <= 18; k++) pts.push(noAnel(14 + k / 18 * (44 - i * 9), rr));
    tr.linha(pts, { larg: 2.8, forca: 1.0, treme: 0.5, em: E.risco + i * 0.07, dur: 0.16, fino: 0.5 });
  });

  // onde cada nota aponta: base, casco, anel, painel (em ordem de altura)
  return { ancoras: [V(0.8, 0.10, 0.45), V(0.62, 0.50, 0.30), V(...noAnel(0)), V(0.2, 1.64, 0.52)], RA, RB };
}
