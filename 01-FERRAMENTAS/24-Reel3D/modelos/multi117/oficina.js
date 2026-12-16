// ATO __N__ · OFICINA (teardown 3D) · falas __DE__ a __ATE__. Troque o exemplo pelo objeto do DESIGN.md (skill objeto-3d-realista).
export default function ato__N__(A, B, L, i0) {
  const { C, ss, INI, FIM, cue } = A, { mat, mm, cx, ci, G, raiz } = L;
  // EXEMPLO: 3 peças num eixo só. Cada peça é um grupo; o que nunca se mexe o motor funde sozinho.
  const p1 = G(raiz), p2 = G(raiz), p3 = G(raiz); mm(cx(4, 1, 4, 0.2), mat.casca, p1, 0, 0.5, 0); mm(cx(3.6, 0.8, 3.6, 0.2), mat.claro, p2, 0, 1.4, 0); mm(ci(1.2, 1.4, 1, 64), mat.alu, p3, 0, 2.3, 0);
  const PECAS = [[p1, 0, 2], [p2, 1.6, 1], [p3, 3.4, 0]], tA = INI[i0] + 0.8, fim = FIM(i0 + __Q__ - 1);
  // câmera: chaves no tempo, nunca parada. C(giro, altura, distância, alvoX, alvoY, alvoZ, lente)
  const CH = [{ t: INI[i0] - 0.2, cam: C(-30, 14, 20, 0, 2.2, 0) }, { t: tA + 1, cam: C(-18, 12, 26, 1.6, 3.6, 0) }, { t: fim, cam: C(8, 10, 24, 1.6, 3.6, 0) }];
  return {
    cam: t => L.cam(CH, t),
    estado(t, i) { for (const [g, d, o] of PECAS) g.position.y = d * L.explode(t, o, tA); L.luz(t, { intimo: 0, alerta: 0 }); },
    sobre(g, t, i) { if (i === i0) { L.etiqueta(g, t, tA + 0.7, [1.2, 5.7, 0], '01', 'Peça A', 'o que ela faz'); L.etiqueta(g, t, tA + 0.9, [1.8, 3, 1.8], '02', 'Peça B', 'o que ela faz'); } },
    nota: () => 'modelo ilustrativo',
  };
}
