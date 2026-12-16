// ATO __N__ · PLANTA (blueprint) · falas __DE__ a __ATE__. Troque o exemplo pelos desenhos do DESIGN.md: 1 FIG. por fala.
export default function ato__N__(A, B, L, i0) {
  const { cue, seg, INI, outBack } = A, { ret, circ, barra, bez } = B, { D, E, pr, cota, balao, hachura, solo, titulo } = L;
  // EXEMPLO: caixa cotada. D = traço que se desenha (p de 0 a 1); e: 'c' contorno, 'd' detalhe, 'f' fino, 'h' hachura.
  const exemplo = n => (g, t) => {
    const t0 = INI[i0 + n]; titulo(g, n + 1, 'nome da figura', 'vista lateral', t, t0); solo(g, 150, 930, 1320, pr(t, t0 + 0.3));
    const q = ret(330, 820, 750, 1320, 12); D(g, q, pr(t, t0 + 0.5, 0, 0.8), { e: 'c' }); hachura(g, q, pr(t, t0 + 1), { a: 0.3 }); cota(g, 330, 760, 750, 760, 'a medida', pr(t, t0 + 1.2));
    balao(g, 1, 860, 700, 750, 900, pr(t, t0 + 1.4)); E(g, 'a piada mora aqui', 540, 560, 44, seg(t, t0 + 1.5, 0.5), { al: 'c', p: 700 });
  };
  const QUADROS = __Q__ - __CTA__;
__BLOCO_CTA__  return { sobre: L.folhaDe({ i0, quadros: Array.from({ length: QUADROS }, (_, n) => exemplo(n)), pecas: Array.from({ length: QUADROS }, () => [['Peça', 'material', 1], ['Outra', 'em falta', 0]]), titulo: 'NOME DO PROJETO', responsavel: 'você', situacao: 'EM ANÁLISE'__USA_CTA__ }) };
}
