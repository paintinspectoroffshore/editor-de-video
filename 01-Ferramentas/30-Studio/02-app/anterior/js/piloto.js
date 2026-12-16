/* Piloto: um pedido livre. O projeto é o motor; o Claude Code é o piloto que escolhe skill, ferramenta e estilo. */
(function () {
  'use strict';
  const { h } = XG;

  // Atalhos: cada um preenche um pedido-modelo. O roteamento fino é do Claude (REGRAS do servidor).
  const CAPACIDADES = [
    { ico: 'film', nome: 'Vídeo (padrão 01)', usa: 'skill quadro · padrao01.py',
      modelo: 'Quero um Reel 9:16 no PADRÃO 01 sobre: [TEMA]\n\nDuração: [ATÉ 60 S]\nPúblico: [QUEM VAI ASSISTIR]\nLink ou repositório (se houver): [LINK OU "NÃO TEM"]' },
    { ico: 'sparkle', nome: 'Motion 3D do Atlas', usa: 'motion-3d-por-referencia · atlas.py',
      modelo: '/referencia — escolha o motion do Atlas que melhor serve a este tema e me diga qual e por quê antes de produzir.\n\nMeu tema: [TEMA]\nFormato: [16:9 / 9:16 / 4:5]\nDuração: [8 S]' },
    { ico: 'brain', nome: 'Objeto 3D realista', usa: 'objeto-3d-realista · Motor3D',
      modelo: 'Use a skill objeto-3d-realista para criar no Motor3D um objeto 3D de alto nível: [OBJETO, EX.: NOTEBOOK GAMER]\n\nDetalhes que não podem faltar: [MARCA, CORES, PEÇAS]\nUso: [VÍDEO, PADRÃO 01 COM --alfa OU PÁGINA HTML]\n\nMe mostre as 4 vistas antes de usar no vídeo.' },
    { ico: 'eye', nome: 'Copiar estilo de um vídeo', usa: 'skill catalogo · catalogar.py · dissecar.py',
      modelo: 'Aprenda o estilo deste vídeo de referência e transforme em estilo do projeto (BIBLIOTECA quadro a quadro: personagens, câmera, transições, cor, textura, ritmo).\n\nVídeo: [ARRASTE O VÍDEO AQUI OU COLE O LINK]\nNome do estilo: [NOME CURTO]\n\nNo fim, faça uma amostra curta e rode dissecar.py conferir.' },
    { ico: 'list', nome: 'Carrossel animado', usa: 'carrossel-animado · produzir.py',
      modelo: 'Quero um carrossel animado 4:5 (C01) sobre: [TEMA]\n\nNúmero de páginas: [6]\nCTA final: [COMENTA X / SEGUE]' },
    { ico: 'download', nome: 'Cortes do YouTube', usa: 'cortes.py · video-audio',
      modelo: 'Transforme este vídeo longo em cortes 9:16: [LINK DO YOUTUBE]\n\nQuantos cortes: [3]\nO que procurar: [TRECHOS MAIS FORTES SOBRE O TEMA]' },
    { ico: 'palette', nome: 'Estilo Opuscar', usa: 'skill opuscar (99 estilos)',
      modelo: 'Quero um Reel 9:16 no estilo Opuscar "[NOME DO ESTILO]" sobre: [TEMA]' },
    { ico: 'folder', nome: 'Recriar uma referência', usa: 'motion-3d-por-referencia · catalogo',
      modelo: 'Recrie esta referência o mais perto possível (mesmo design, câmera e ritmo), trocando só o conteúdo pelo meu tema.\n\nReferência: [ARRASTE O VÍDEO/IMAGEM OU COLE O LINK]\nMeu tema: [TEMA]' },
  ];

  XG.telas.piloto = {
    render(host) {
      host.appendChild(h('div', { class: 'hero-simples' },
        h('h1', null, 'Peça qualquer coisa. ', h('span', { class: 'grad-rosa' }, 'O Claude pilota.')),
        h('p', null, 'O projeto é o motor (skills, scripts, estilos, Atlas, Motor3D); o Claude Code é o piloto: escolhe o que usar, quando e como, cria a pasta e para na sua aprovação. Arraste um vídeo ou imagem para a caixa: o arquivo é salvo em 07-Video-Bruto/_inbox e o Claude recebe o caminho.')));
      const caixa = XG.caixaPrompt({ aba: 'piloto', duracao: false, placeholder: 'Ex.: "copie o estilo deste vídeo e faça um Reel sobre o Ollama" (arraste o vídeo aqui)' });
      const grade = h('div', { class: 'piloto-grade' });
      CAPACIDADES.forEach((c) => grade.appendChild(h('button', { type: 'button', class: 'piloto-cap', onclick: () => { caixa.definirTexto(c.modelo); caixa.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
        h('span', { class: 'piloto-ico' }, XG.ico(c.ico, 18)), h('strong', null, c.nome), h('small', null, c.usa))));
      host.appendChild(grade);
      host.appendChild(caixa.el);
      host.appendChild(h('p', { class: 'nota' }, 'Troque o que está entre colchetes (Tab pula para a próxima lacuna). Sem custo: voz, render final e publicação só com o seu OK.'));
    },
  };
})();
