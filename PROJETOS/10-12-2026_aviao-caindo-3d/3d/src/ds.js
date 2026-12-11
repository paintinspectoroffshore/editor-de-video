// Sistema de design do filme "avião caindo" (look atlas 03, versão dark: noite de tempestade, fogo como único acento).
export const DS = {
  fundo: ['#060812', '#020308'],
  tinta: '#e8e4dc', acento: '#ff5a14',
  pecas: ['#3a4033', '#c79a22', '#15161a'],
  fonte: 'Inter',
  heroi: [0, 0, 0],
  chave: { cor: '#ff7a40', forca: 0.9, pos: [-4.5, 3, -9], raio: 0.9 },
  contra: { cor: '#8ea4d8', forca: 0.45, pos: [3, 10, 4] },
  ambiente: 0.12,
  sombra: { cor: '#000000', opacidade: 0.4 },
  // aces: noite, fogo e fotorreal (regra 3 da skill)
  imagem: { tom: 'aces', exposicao: 1.0, contraste: 1.08, saturacao: 1.02, vinheta: 0.28, grao: 0.03 },
};
