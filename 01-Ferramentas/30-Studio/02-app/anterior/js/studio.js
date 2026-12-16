/* Studio: abas numeradas e as abas mais simples (Vídeo, Website, Carrossel, Apresentação, Edição, Lut) */
(function () {
  'use strict';
  const { h } = XG;

  const ABAS = [
    ['atlas', '01', 'Atlas 3D'], ['piloto', '02', 'Piloto'], ['video', '03', 'Vídeo'], ['motion', '04', 'Animação'], ['carrossel', '05', 'Carrossel'],
    ['imagem', '06', 'Imagem'], ['website', '07', 'Site'], ['apresentacao', '08', 'Apresentação'], ['edicao', '09', 'Edição de vídeo'], ['lut', '10', 'Cor (LUT)'],
  ];

  // Abas sem galeria: caixa com modelo pronto + explicação da ferramenta que o Claude usa.
  const SIMPLES = {
    website: {
      t1: 'Site', t2: 'em minutos', aba: 'website',
      expl: 'O Claude monta uma página HTML/landing da X-GO Store (arquivo único, sem build), no visual da marca, pronta para abrir no navegador.',
      modelo: 'Crie uma página HTML (landing page) da X-GO Store, em arquivo único e sem dependências.\n\nObjetivo da página: [O QUE ELA VENDE OU EXPLICA]\nProduto ou projeto: [NOME E LINK DO GITHUB]\nChamada para ação: [TEXTO DO BOTÃO]\nVisual: [ESCURO COM ROXO/ROSA OU OUTRO]\n\nTudo em português do Brasil.',
    },
    apresentacao: {
      t1: 'Apresentação', t2: 'sem dor de cabeça', aba: 'apresentacao',
      expl: 'O Claude usa a skill pptx para gerar um arquivo .pptx com os slides, texto em PT-BR e o visual da X-GO.',
      modelo: 'Use a skill pptx para criar uma apresentação.\n\nTema: [TEMA]\nPúblico: [PARA QUEM]\nNúmero de slides: [8]\nTom: [DIRETO, DIDÁTICO, DIVERTIDO]\n\nCada slide com um título curto, no máximo 3 tópicos e uma sugestão de imagem. Salve o .pptx em [PASTA].',
    },
    edicao: {
      t1: 'Edição', t2: 'de vídeo', aba: 'edicao',
      expl: 'Vídeo longo do YouTube vira cortes 9:16: o Claude roda cortes.py (analisar, depois cortar) e usa a skill video-audio para limpar pausas e ajustar o áudio.',
      modelo: 'Use o cortes.py para transformar um vídeo longo em cortes verticais 9:16.\n\nLink do vídeo: [LINK DO YOUTUBE]\nQuantos cortes: [3]\nO que procurar: [TRECHOS MAIS FORTES SOBRE O TEMA]\n\nPrimeiro rode cortes.py analisar e me mostre a transcrição e o mosaico; depois cortar os trechos escolhidos. Use a skill video-audio para tirar pausas.',
    },
    lut: {
      t1: 'Correção', t2: 'de cor (LUT)', aba: 'lut',
      expl: 'Correção de cor com ffmpeg (filtros lut3d e eq) aplicada a um vídeo de uma pasta de PROJETOS, sem mexer no original.',
      modelo: 'Aplique correção de cor com ffmpeg (lut3d e/ou eq) neste vídeo: [CAMINHO DO VÍDEO EM PROJETOS]\n\nLook desejado: [QUENTE, FRIO, CINEMA, MAIS CONTRASTE]\nSe tiver um arquivo .cube: [CAMINHO OU "NÃO TENHO"]\n\nSalve como novo arquivo ao lado do original e me mostre um mosaico de antes e depois.',
    },
  };

  function abaSimples(host, c) {
    host.appendChild(h('div', { class: 'hero-simples' }, h('h1', null, c.t1, ' ', h('span', { class: 'grad-rosa' }, c.t2)), h('p', null, c.expl)));
    const caixa = XG.caixaPrompt({ aba: c.aba, texto: c.modelo, duracao: false });
    host.appendChild(caixa.el);
    host.appendChild(h('p', { class: 'nota' }, 'Troque o que está entre colchetes (Tab pula para a próxima lacuna) e envie. O Claude escolhe a ferramenta do projeto sozinho.'));
  }

  const ABAS_ESTILO = {
    video: {
      aba: 'video', titulo1: 'Vídeo vertical', titulo2: 'Reels 9:16', selo: 'Estilos de Reel do estúdio', mostrarModelar: false,
      placeholder: 'Diga o tema do reel. Arraste um logo, uma imagem, um vídeo ou um link.',
      abas: [{ id: 'reels', rotulo: 'Estilos de Reel', grupo: 'estilos', filtro: (i) => String(i.formato || '').includes('9:16') },
        { id: 'github', rotulo: 'GitHub (blocos e estilos)', grupo: 'estilos', filtro: (i) => /^(HF|AN|CM|MF|CV|AS|SM|MC|TS|MS|CF|DC|DE)-/.test(String(i.id)) }],
      explicacao: { reels: 'Estilos de Reel 9:16 do projeto. Escolha um como referência e diga o seu tema.',
        github: 'Vindos do GitHub: HyperFrames (147 blocos prontos, prévia original em inglês), Animate (7 looks desenhados em código), Claude Motion (Remotion e simulações), MotionForge, Claude Video (15 peças de estúdio em HTML+GSAP), Animation Styles (26 looks em Remotion) Style Motion (estilo por referência, fal.ai pago), Mechanism (desmontagem com fonte), Machine (máquina 3D em corte), True Story (documentário), Cinematic Film (filme narrado), Documentary Collage e Decoder. Filtre pela família.' },
    },
    carrossel: {
      aba: 'carrossel', titulo1: 'Carrossel', titulo2: 'animado 4:5', selo: 'Estilos de carrossel do estúdio', mostrarModelar: false, duracao: false,
      placeholder: 'Diga o tema do carrossel. Arraste um logo, uma imagem ou um link.',
      abas: [{ id: 'carrosseis', rotulo: 'Estilos de carrossel', grupo: 'estilos', filtro: (i) => String(i.formato || '').includes('4:5') }],
      explicacao: { carrosseis: 'Estilos de carrossel 4:5 do projeto. Escolha um como referência e diga o seu tema.' },
    },
  };

  XG.telas.studio = {
    render(host, sub) {
      let atual = ABAS.some((a) => a[0] === sub) ? sub : 'atlas';
      const barra = h('nav', { class: 'studio-abas', 'aria-label': 'Abas do Studio' });
      const corpo = h('div', { class: 'studio-corpo' });
      ABAS.forEach(([id, n, rot]) => barra.appendChild(h('a', { href: '#studio/' + id, class: 'studio-aba' + (id === atual ? ' ativa' : ''), 'aria-current': id === atual ? 'page' : null },
        h('small', null, n), ' ' + rot)));
      host.appendChild(barra); host.appendChild(corpo);
      if (atual === 'atlas') XG.telas.atlas.render(corpo);
      else if (atual === 'piloto') XG.telas.piloto.render(corpo);
      else if (atual === 'imagem') XG.telas.imagem.render(corpo);
      else if (atual === 'motion') XG.telas.motion.render(corpo);
      else if (ABAS_ESTILO[atual]) XG.estudioEstilos(corpo, ABAS_ESTILO[atual]);
      else abaSimples(corpo, SIMPLES[atual]);
    },
  };
})();
