// maquina.js: a máquina do tempo de Morris, Thorne e Yurtsever (1988), desenhada como objeto de projeto.
// Espaço-tempo = duas folhas ligadas por uma dobra; buraco de minhoca = túnel em ampulheta entre as folhas;
// matéria exótica = o anel da garganta (a única peça com cor); relógios = um em cada boca, fora de sincronia.
// Medidas em metros. x = direita, y = cima, z = lado da câmera. Cada peça recebe `em` a partir dos tempos de etapa E.
import * as THREE from 'three';
import { hcUV, hcCilindro, hcPlano, varrer } from './lapis.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2;
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);

export function construirMaquina(K, cena, tr, guia, E) {
  const poe = (m, o, pos) => { if (pos) m.position.set(...pos); (o.pai || cena).add(m); return m; };
  const PAPEL = { ganho: 1.25, base: 0.10 };     // as folhas: quase papel no lado da luz
  const TUNEL = { ganho: 1.2, base: -0.02 };
  const METAL = { ganho: 1.25, base: 0.05 };
  const FERRO = { ganho: 1.2, base: -0.07 };

  // ---------------------------------------------------------------- medidas
  const HS = 1.5, X0 = -1.3, X1 = 1.3, Z0 = -1.0, Z1 = 1.0, R = 0.62, TH = 0.17;   // altura da folha de cima, folha, boca, garganta
  const raio = y => { const s = Math.abs(y - HS / 2) / (HS / 2); return TH + (R - TH) * Math.pow(s, 2.4); };

  // folha com furo redondo no meio (uma placa fina)
  function folha(y, o) {
    const sh = new THREE.Shape(); sh.moveTo(X0, Z0); sh.lineTo(X1, Z0); sh.lineTo(X1, Z1); sh.lineTo(X0, Z1); sh.lineTo(X0, Z0);
    const furo = new THREE.Path(); furo.absarc(0, 0, R + 0.004, 0, TAU, true); sh.holes.push(furo);
    const g = new THREE.ShapeGeometry(sh, 48); g.rotateX(Math.PI / 2); g.translate(0, y, 0);
    hcPlano(g); varrer(g, o.varre || [1, 0, 0.5]);
    return poe(K.solido(g, { ang: 0.9, leque: 0.2, duplo: true, sombra: false, ...o }), o);
  }
  // malha da folha, em riscos, desviando do furo
  function malha(y, o) {
    const out = [], passo = 0.26;
    const corta = (a, b) => {       // segmento reto [a,b] no plano (x,z) menos o círculo do furo
      const d = [b[0] - a[0], b[1] - a[1]], A = d[0] ** 2 + d[1] ** 2, B = 2 * (a[0] * d[0] + a[1] * d[1]), C = a[0] ** 2 + a[1] ** 2 - (R + 0.03) ** 2, disc = B * B - 4 * A * C;
      if (disc <= 0) return [[a, b]];
      const t1 = (-B - Math.sqrt(disc)) / (2 * A), t2 = (-B + Math.sqrt(disc)) / (2 * A), p = t => [a[0] + d[0] * t, a[1] + d[1] * t];
      const r = []; if (t1 > 0) r.push([a, p(Math.min(1, t1))]); if (t2 < 1) r.push([p(Math.max(0, t2)), b]); return r;
    };
    let i = 0;
    for (let x = X0 + passo; x < X1 - 0.01; x += passo) for (const [a, b] of corta([x, Z0], [x, Z1])) out.push([[a[0], y, a[1]], [b[0], y, b[1]], i++]);
    for (let z = Z0 + passo; z < Z1 - 0.01; z += passo) for (const [a, b] of corta([X0, z], [X1, z])) out.push([[a[0], y, a[1]], [b[0], y, b[1]], i++]);
    out.forEach(([a, b, k]) => tr.linha([a, b], { larg: 1.1, forca: 0.36, treme: 0.5, em: o.em + k * o.passo, dur: o.dur, fino: 0.6, seed: k * 1.7 + y }));
    // o aro do furo, mais forte
    const c = []; for (let k = 0; k <= 72; k++) { const a = (-90 + k / 72 * 365) * RAD; c.push([(R + 0.012) * Math.cos(a), y + 0.004, (R + 0.012) * Math.sin(a)]); }
    tr.linha(c, { larg: 1.9, forca: 0.85, treme: 0.4, em: o.em + 0.1, dur: 0.45, fino: 0.3, seed: y * 9 });
  }

  // ================================================================ linhas de construção (entram no gancho)
  {
    const G = { larg: 1.3, forca: 0.34, treme: 1.5, dur: 0.35, fino: 0.6 };
    let n = 0; const em = () => 0.15 + (n++) * 0.07;
    for (const y of [0, HS]) for (const z of [Z0, Z1]) guia.linha([[X0, y, z], [X1, y, z]], { ...G, passa: 0.16, em: em() });
    for (const y of [0, HS]) for (const x of [X0, X1]) guia.linha([[x, y, Z0], [x, y, Z1]], { ...G, passa: 0.14, em: em() });
    for (const x of [X0, X1]) for (const z of [Z0, Z1]) guia.linha([[x, 0, z], [x, HS, z]], { ...G, forca: 0.19, passa: 0.13, em: em() });
    guia.linha([[0, -0.1, 0], [0, HS + 0.35, 0]], { ...G, forca: 0.32, passa: 0.05, em: em() });                    // eixo do túnel
    for (const y of [0, HS / 2, HS]) { const c = [], r = y === HS / 2 ? TH + 0.01 : R + 0.01; for (let k = 0; k <= 66; k++) { const a = (-100 - k / 66 * 372) * RAD; c.push([r * Math.cos(a), y, r * Math.sin(a)]); } guia.linha(c, { ...G, forca: 0.3, treme: 1.1, em: em() }); }
    const P = { larg: 1.0, forca: 0.10, treme: 0.35, dur: 0.3, fino: 0.8 };   // piso, bem fraco
    for (let z = -2; z <= 2.01; z += 0.5) guia.linha([[-2.4, 0, z], [2.4, 0, z]], { ...P, em: em() * 0.5 });
    for (let x = -2; x <= 2.01; x += 0.5) guia.linha([[x, 0, -2.2], [x, 0, 2.2]], { ...P, em: em() * 0.5 });
  }

  // ================================================================ 1 · ESPAÇO-TEMPO (duas folhas e a dobra)
  const f = E.tecido;
  folha(0.006, { ...PAPEL, em: f + 0.1, dur: 0.55, enche: f + 0.5, encheDur: 0.6 });
  malha(0.008, { em: f + 0.2, passo: 0.035, dur: 0.18 });
  folha(HS, { ...PAPEL, em: f + 0.7, dur: 0.55, enche: f + 1.1, encheDur: 0.6, varre: [-1, 0, 0.5] });
  malha(HS + 0.003, { em: f + 0.8, passo: 0.035, dur: 0.18 });
  { // a dobra: meia-cana atrás, ligando a borda de trás das duas folhas
    const g = new THREE.CylinderGeometry(HS / 2, HS / 2, X1 - X0, 64, 1, true, 0, Math.PI);
    hcCilindro(g, HS / 2); g.rotateZ(Math.PI / 2); g.translate(0, HS / 2, Z0); varrer(g, [0, 1, -0.2]);
    poe(K.solido(g, { planar: true, ang: 0.1, leque: 0.3, duplo: true, sombra: false, ...PAPEL, base: 0.02, em: f + 1.6, dur: 0.6, enche: f + 2.1, encheDur: 0.6 }), {});
    for (const [x, k] of [[X0 + 0.5, 0], [0.1, 1], [X1 - 0.5, 2]]) { const c = []; for (let j = 0; j <= 30; j++) { const a = -Math.PI / 2 - j / 30 * Math.PI; c.push([x, HS / 2 + HS / 2 * Math.sin(a), Z0 + HS / 2 * Math.cos(a)]); } tr.linha(c, { larg: 1.1, forca: 0.36, treme: 0.5, em: f + 1.9 + k * 0.1, dur: 0.3, fino: 0.6 }); }
  }

  // ================================================================ 2 · BURACO DE MINHOCA (a cota "atalho" e o túnel)
  const b = E.tunel;
  { // cota entre as folhas, na frente à esquerda; o texto fica em pé
    const x = X1 + 0.1, z = Z1 + 0.02, L = { larg: 1.6, forca: 0.72, treme: 0.8, fino: 0.4 };
    for (const [y, dt] of [[0, 0], [HS, 0.08]]) tr.linha([[X1 - 0.15, y, z], [x + 0.07, y, z]], { ...L, forca: 0.5, em: b + 0.9 + dt, dur: 0.2 });
    tr.linha([[x, 0, z], [x, HS, z]], { ...L, em: b + 1.05, dur: 0.35, passa: 0.06 });
    for (const [y, dt] of [[0, 0.25], [HS, 0.45]]) tr.linha([[x - 0.045, y - 0.04, z], [x + 0.045, y + 0.04, z]], { larg: 2.6, forca: 0.95, cor: 1, treme: 0.3, em: b + 1.05 + dt, dur: 0.07 });
    tr.texto('ATALHO', [x + 0.2, HS / 2 - 0.36, z], 0.12, { eixoX: [0, 1, 0], eixoY: [-1, 0, 0], em: b + 1.4, porLetra: 0.06, larg: 2.6, forca: 0.9, seed: 8 });
  }
  { // o túnel: uma peça torneada em ampulheta, de baixo para cima
    const pts = []; for (let i = 0; i <= 40; i++) { const y = 0.004 + (HS - 0.008) * i / 40; pts.push(new THREE.Vector2(raio(y), y)); }
    const g = new THREE.LatheGeometry(pts, 72); hcUV(g, TAU * 0.4, HS * 1.15); varrer(g, [0, 1, 0]);
    poe(K.solido(g, { planar: true, ang: 1.25, leque: 0.4, duplo: true, ...TUNEL, em: b + 1.9, dur: 0.95, enche: b + 2.6, encheDur: 0.7, peso: 1 }), {});
    // perfil do túnel: dois riscos que chegam antes da peça
    for (const s of [-1, 1]) { const pf = []; for (let i = 0; i <= 24; i++) { const y = HS * i / 24; pf.push([s * raio(y) * 0.97, y, 0.06]); } guia.linha(pf, { larg: 1.5, forca: 0.45, treme: 0.6, passa: 0.05, em: s < 0 ? 0.9 : 1.3, dur: 0.7, fino: 0.5 }); }
    // anéis de seção, como quem estuda o volume
    [0.2, 0.45, 1.05, 1.3].forEach((y, k) => { const c = [], r = raio(y) + 0.004; for (let j = 0; j <= 56; j++) { const a = (-90 + j / 56 * 362) * RAD; c.push([r * Math.cos(a), y, r * Math.sin(a)]); } tr.linha(c, { larg: 1.2, forca: 0.55, treme: 0.4, em: b + 2.3 + k * 0.08, dur: 0.3, fino: 0.5 }); });
  }

  // ================================================================ 3 · MATÉRIA EXÓTICA (o anel da garganta, a peça com o acento)
  const x3 = E.exotica;
  const g = new THREE.TorusGeometry(TH + 0.03, 0.05, 18, 96); hcUV(g, TAU * (TH + 0.03), TAU * 0.05); varrer(g, 'u'); g.rotateX(Math.PI / 2);
  poe(K.solido(g, { planar: true, ang: 0.8, leque: 0.5, ganho: 1.1, base: 0.16, em: x3 + 0.35, dur: 0.45, enche: x3 + 0.9, encheDur: 0.5,
    aguada: '#e39478', aguadaEm: x3 + 1.36, aguadaDur: 0.8, tinta: '#b03a25', peso: 1 }), {}, [0, HS / 2, 0]);
  // três setas curtas apontando para fora: "segura a garganta aberta"
  [-40, 0, 40].forEach((a, i) => { const ca = Math.cos(a * RAD), sa = Math.sin(a * RAD), r0 = TH + 0.1, r1 = TH + 0.24, y = HS / 2;
    tr.linha([[r0 * sa, y, r0 * ca], [r1 * sa, y, r1 * ca]], { larg: 1.8, forca: 0.85, treme: 0.4, em: x3 + 2.2 + i * 0.08, dur: 0.12, fino: 0.4 });
    const p = [r1 * sa, y, r1 * ca], ta = [ca, 0, -sa];
    tr.linha([[p[0] - 0.05 * sa + 0.03 * ta[0], y, p[2] - 0.05 * ca + 0.03 * ta[2]], p, [p[0] - 0.05 * sa - 0.03 * ta[0], y, p[2] - 0.05 * ca - 0.03 * ta[2]]], { larg: 1.8, forca: 0.85, treme: 0.3, em: x3 + 2.3 + i * 0.08, dur: 0.08, fino: 0.3 }); });

  // ================================================================ 4 · RELÓGIOS (a boca de cima voa perto da luz; o relógio dela atrasa)
  const r4 = E.relogio;
  // rastro de velocidade na folha de cima: riscos longos atrás da boca
  [[-0.35, 0], [0, 0.1], [0.35, 0.2]].forEach(([z, dt]) => tr.linha([[-1.25, HS + 0.02, z], [-R - 0.08, HS + 0.02, z]], { larg: 1.7, forca: 0.8, treme: 0.6, em: r4 + 0.8 + dt, dur: 0.4, fino: 0.7 }));
  { // seta grande de movimento sobre a folha de cima
    const y = HS + 0.02, z = Z1 - 0.18;
    tr.linha([[-0.9, y, z], [0.95, y, z]], { larg: 2.4, forca: 0.9, treme: 0.4, em: r4 + 1.3, dur: 0.35, fino: 0.3 });
    tr.linha([[0.8, y, z - 0.09], [0.97, y, z], [0.8, y, z + 0.09]], { larg: 2.4, forca: 0.9, treme: 0.3, em: r4 + 1.62, dur: 0.12, fino: 0.3 });
  }
  function relogio(pos, horas, t) {
    const R0 = 0.2, gD = new THREE.CylinderGeometry(R0, R0, 0.05, 48, 1, false); hcCilindro(gD, R0); gD.rotateX(Math.PI / 2); varrer(gD, [1, 0.5, 0]);
    poe(K.solido(gD, { ang: 0.85, leque: 0.3, ...METAL, em: t, dur: 0.3, enche: t + 0.4 }), {}, [pos[0], pos[1] + R0 + 0.06, pos[2]]);
    const gB = new THREE.BoxGeometry(0.16, 0.06, 0.1); hcPlano(gB); varrer(gB, [1, 0, 0]);
    poe(K.solido(gB, { ang: 0.85, leque: 0.5, ...FERRO, em: t + 0.1, dur: 0.15 }), {}, [pos[0], pos[1] + 0.03, pos[2]]);
    const c = [pos[0], pos[1] + R0 + 0.06, pos[2] + 0.03];
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, r1 = R0 * 0.86, r2 = R0 * (k % 3 ? 0.76 : 0.68); tr.linha([[c[0] + r1 * Math.sin(a), c[1] + r1 * Math.cos(a), c[2]], [c[0] + r2 * Math.sin(a), c[1] + r2 * Math.cos(a), c[2]]], { larg: 1.5, forca: 0.8, treme: 0.2, em: t + 0.3 + k * 0.015, dur: 0.06, fino: 0.2 }); }
    const ah = horas / 12 * TAU;
    tr.linha([c, [c[0] + R0 * 0.45 * Math.sin(ah), c[1] + R0 * 0.45 * Math.cos(ah), c[2]]], { larg: 3.0, forca: 0.95, treme: 0.2, em: t + 0.55, dur: 0.1, fino: 0.1 });
    tr.linha([c, [c[0], c[1] + R0 * 0.66, c[2]]], { larg: 2.2, forca: 0.95, treme: 0.2, em: t + 0.65, dur: 0.1, fino: 0.1 });
    return V(c[0] - R0 * 0.95, c[1], c[2]);
  }
  const relCima = relogio([-0.92, HS, 0.62], 10, r4 + 2.3);   // a boca que viajou: 10 horas
  relogio([0.95, 0.006, 0.7], 12, r4 + 2.45);                 // a boca que ficou: meio-dia
  // o último risco: entra pela boca de cima, sai pela de baixo (no passado)
  {
    const e = []; for (let k = 0; k <= 24; k++) { const u = k / 24; e.push([0.55 - 0.5 * u, HS + 0.55 - 0.5 * u * u, 0.25 - 0.2 * u]); }
    tr.linha(e, { larg: 2.2, forca: 0.92, treme: 0.4, em: r4 + 3.45, dur: 0.35, fino: 0.3 });
    const p = e[e.length - 1]; tr.linha([[p[0] + 0.05, p[1] + 0.09, p[2]], p, [p[0] + 0.1, p[1] + 0.02, p[2]]], { larg: 2.2, forca: 0.92, treme: 0.3, em: r4 + 3.78, dur: 0.08 });
    const s = []; for (let k = 0; k <= 20; k++) { const u = k / 20; s.push([0.25 + 0.42 * u, 0.12 + 0.12 * Math.sin(u * Math.PI), 0.45 + 0.2 * u]); }
    tr.linha(s, { larg: 2.2, forca: 0.92, treme: 0.4, em: r4 + 4.17, dur: 0.3, fino: 0.3 });
    const q = s[s.length - 1]; tr.linha([[q[0] - 0.1, q[1] + 0.05, q[2] - 0.02], q, [q[0] - 0.08, q[1] - 0.06, q[2] - 0.02]], { larg: 2.2, forca: 0.92, treme: 0.3, em: r4 + 4.45, dur: 0.08 });
  }

  // onde cada nota aponta (pontos do lado esquerdo de cada peça)
  return {
    ancoras: [V(X0 + 0.25, 0.01, Z1 - 0.1), V(-raio(0.3) - 0.005, 0.3, 0.12), V(-(TH + 0.07), HS / 2, 0.06), relCima],
  };
}
