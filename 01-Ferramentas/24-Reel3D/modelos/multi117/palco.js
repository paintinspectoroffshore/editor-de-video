// ATO __N__ · PALCO (dark keynote) · falas __DE__ a __ATE__. Troque o exemplo pelo mundo do DESIGN.md: 1 função por fala.
export default function ato__N__(A, B, L, i0) {
  const { cue, mix, ss, seg, outCubic, INI, FIM } = A, { O, TXT, T2, T, RR, bola, em, brilho, salto, icone } = B;
  // EXEMPLO: uma janela que acende. cue(fala, 'palavra') = instante em que a palavra é dita: toda ação nasce daí.
  const exemplo = i => (g, t) => {
    L.fundo(g); const s = salto(t, INI[i] + 0.1);
    em(g, 540, 860, s, 0, () => L.janela(g, -380, -220, 760, 440, { titulo: 'cena ' + (i + 1), ponto: O }));
    L.varre(g, t, INI[i] + 0.4); L.vinheta(g); T(g, 'Título da cena', 540, 262, 96, { p: 700, ls: -3 });
  };
  const cenas = Array.from({ length: __Q__ }, (_, n) => exemplo(i0 + n));
  const ori = [null];   // de onde nasce cada cena: [x, y, largura, altura] de um objeto da cena anterior
  return { sobre: L.trocas(cenas, ori, i0), nota: (t, i) => '' };   // nota: fonte do número falado
}
