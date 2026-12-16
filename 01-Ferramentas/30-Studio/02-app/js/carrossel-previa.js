/* Prévia dos modelos de carrossel: 5 slides de exemplo desenhados no visual de cada modelo (sem render, na hora).
   Tema de exemplo fixo para comparar modelos: "IA grátis no dia a dia". */
(function () {
  'use strict';
  const { h } = XG;
  // id → [tema visual, [ [chapéu, título, corpo], ... 5 slides ] ]
  const P = {
    C01: ['quadro', [['IA grátis', 'Como a IA lê o seu pedido', 'do texto à resposta, em 4 caixas'], ['passo 1', 'Você escreve', '→ o texto vira pedacinhos (tokens)'], ['passo 2', 'Ela prevê', '→ a próxima palavra mais provável'], ['passo 3', 'Ela confere', '→ regras e contexto da conversa'], ['fim', 'Salva para lembrar', 'me segue: todo dia tem algo novo']]],
    'C-EST': ['quadro', [['lista', '5 IAs grátis que pouca gente usa', ''], ['1', 'Resumir PDF', 'cole o arquivo e peça os pontos'], ['2', 'Tirar fundo de foto', '1 clique, sem programa'], ['3', 'Legendar vídeo', 'em português, automático'], ['fim', 'Qual você não conhecia?', 'salva e me segue']]],
    C02: ['quadro', [['quadro branco', 'A IA não pensa. Ela adivinha.', ''], ['o quê', 'Um corretor turbinado', 'completa frases como o teclado do celular'], ['como', 'Treinada com bilhões de textos', 'aprende o padrão, não a verdade'], ['prova', 'Por isso ela inventa', '"alucinação" é o palpite errado'], ['fim', 'Confira sempre a fonte', 'salva para não esquecer']]],
    C03: ['papel', [['recorte', 'O golpe da IA que imita voz', ''], ['como', '3 segundos de áudio bastam', 'tirados de um vídeo seu'], ['sinal', 'Pedido urgente de dinheiro', 'sempre com pressa'], ['defesa', 'Crie uma palavra-senha', 'só a família sabe'], ['fim', 'Manda para quem precisa', 'e me segue']]],
    C04: ['colagem', [['1956', 'A IA tem 70 anos', ''], ['1997', 'Computador vence o campeão', 'xadrez: Deep Blue × Kasparov'], ['2016', 'Vence no Go', 'jogo "impossível" para máquinas'], ['2022', 'Chega no seu celular', 'e fala português'], ['fim', 'E a próxima década?', 'comenta o seu palpite']]],
    C05: ['iso', [['por dentro', 'Onde a IA mora', ''], ['camada 1', 'Seu celular', 'manda o pedido'], ['camada 2', 'Data center', 'milhares de placas de vídeo'], ['camada 3', 'O modelo', 'faz a conta e responde'], ['fim', 'Tudo em 2 segundos', 'salva e me segue']]],
    C06: ['pincel', [['dica', 'Fale com a IA como com um estagiário', ''], ['1', 'Diga quem ela é', '"você é um professor de…"'], ['2', 'Dê o contexto', 'para quem é e para quê'], ['3', 'Peça o formato', 'lista, tabela, 3 linhas'], ['fim', 'Teste hoje', 'salva para usar']]],
    C07: ['hq', [['HQ', 'O dia em que a IA mentiu', ''], ['quadro 1', '"Me dá 3 fontes"', 'ela inventa 3 livros'], ['quadro 2', 'Você confere…', 'nenhum existe!'], ['lição', 'Peça o link', 'e abra antes de usar'], ['fim', 'Já aconteceu com você?', 'comenta aqui']]],
    C08: ['github', [['repositório', 'Rode uma IA no seu PC, grátis', '★ 90 mil no GitHub'], ['o que é', 'Um chat que não sai do PC', 'sem internet, sem conta'], ['instalar', '1 instalador, 3 cliques', 'Windows e Mac'], ['para quem', 'Quem quer privacidade', 'e não quer pagar'], ['fim', 'Comenta IA LOCAL', 'que eu te mando o link']]],
    C09: ['pixel', [['nível 1', 'Aprenda IA em 4 fases', ''], ['fase 1', 'Pergunte', 'use o chat todo dia'], ['fase 2', 'Peça formatos', 'tabela, lista, resumo'], ['fase 3', 'Automatize', 'deixe a IA repetir por você'], ['fim', 'Em que fase você está?', 'comenta o número']]],
    C10: ['keynote', [['mito', '"A IA vai roubar seu emprego"', ''], ['verdade', 'Ela troca tarefas, não pessoas', 'quem usa IA substitui quem não usa'], ['mito', '"Ela sabe tudo"', ''], ['verdade', 'Ela erra com confiança', 'confira sempre'], ['fim', 'Qual mito você ouviu?', 'salva e me segue']]],
    C11: ['blueprint', [['checklist', 'Antes de usar uma IA grátis', ''], ['☑ 1', 'Leia o que ela guarda', 'privacidade: ver termos'], ['☑ 2', 'Nunca cole senha', 'nem documento pessoal'], ['☑ 3', 'Confira a resposta', 'em uma 2ª fonte'], ['fim', 'Salva a lista', 'e me segue']]],
    C12: ['planilha', [['comparativo', 'ChatGPT × Gemini × Claude', 'versões grátis'], ['coluna 1', 'Escrever', '✔ ✔ ✔'], ['coluna 2', 'Ler imagem', '✔ ✔ ✔'], ['coluna 3', 'Limite por dia', 'baixo · médio · baixo'], ['fim', 'Qual você usa?', 'comenta e salva']]],
    C13: ['terminal', [['> log', 'A história da IA em 5 linhas', ''], ['> 1950', 'Turing pergunta', '"máquinas pensam?"'], ['> 2012', 'IA aprende a ver', 'reconhece fotos'], ['> 2022', 'IA aprende a conversar', 'chat para todos'], ['> fim', '_próxima linha: você', 'salva e me segue']]],
    C14: ['neon', [['top 3', 'IAs grátis mais úteis', ''], ['#3', 'Tirar fundo', 'em 1 clique'], ['#2', 'Resumir vídeo', 'do YouTube'], ['#1', 'Corrigir texto', 'e-mail sem erro'], ['fim', 'Faltou alguma?', 'comenta aqui']]],
    C15: ['manual', [['manual', 'Montar seu 1º assistente', 'peças: 1 chat + 1 prompt'], ['passo 1', 'Abra o chat', 'figura A'], ['passo 2', 'Cole o prompt', 'figura B'], ['passo 3', 'Salve como atalho', 'figura C'], ['fim', 'Pronto!', 'salva o manual']]],
    C16: ['quadro', [['antes × depois', 'Seu e-mail com IA', ''], ['antes', '20 min escrevendo', 'texto travado'], ['depois', '2 min revisando', 'a IA faz o rascunho'], ['ponte', 'O prompt certo', '"escreva curto e educado"'], ['fim', 'Teste amanhã', 'salva e me segue']]],
    C17: ['hq', [['erro × certo', 'O erro nº 1 com a IA', ''], ['erro', '"Faz um texto"', 'resultado genérico'], ['certo', '"Texto de 3 linhas para meu chefe"', 'resultado útil'], ['erro', 'Aceitar a 1ª resposta', ''], ['fim', 'Peça para melhorar', 'salva a dica']]],
    C18: ['colagem', [['caso real', 'A padaria que usou IA', ''], ['situação', 'Sem tempo para postar', ''], ['solução', 'IA escreve as legendas', '10 min por semana'], ['resultado', '+40% de pedidos', 'em 2 meses (exemplo)'], ['fim', 'Seu negócio caberia aqui?', 'comenta']]],
    C19: ['iso', [['print dissecado', 'A tela do chat por dentro', ''], ['1', 'Caixa de texto', 'o seu pedido'], ['2', 'Histórico', 'a memória da conversa'], ['3', 'Modelo', 'quem responde'], ['fim', 'Agora você sabe', 'salva e me segue']]],
    C20: ['papel', [['🧵 thread', 'O que aprendi usando IA 30 dias', ''], ['1/4', 'Ela não substitui você', 'ela acelera'], ['2/4', 'Prompt curto não funciona', ''], ['3/4', 'Confira os números', 'sempre'], ['fim', 'Me segue para a parte 2', '']]],
    C21: ['pincel', [['glossário', '4 palavras da IA', ''], ['Prompt', 'O pedido que você escreve', ''], ['Token', 'Pedacinho de palavra', ''], ['Alucinação', 'Quando ela inventa', ''], ['fim', 'Salva o dicionário', '']]],
    C22: ['giz', [['aula', 'Você pergunta, eu respondo', ''], ['P:', 'IA grátis é segura?', 'R: para coisas não pessoais, sim'], ['P:', 'Ela vê minhas conversas?', 'R: pode guardar; leia os termos'], ['P:', 'Qual a melhor?', 'R: a que você usa todo dia'], ['fim', 'Manda a sua dúvida', 'nos comentários']]],
    C23: ['game', [['tier list', 'Rankeei 8 IAs grátis', ''], ['S', 'Chat de texto', 'faz de tudo'], ['A', 'Tirar fundo', 'rápido e bom'], ['C', 'Gerar vídeo', 'ainda fraco'], ['fim', 'Discorda? comenta a sua', '']]],
    C24: ['sketch', [['mapa mental', 'IA no dia a dia', ''], ['galho 1', 'Escrever', 'e-mail · resumo · legenda'], ['galho 2', 'Imagem', 'fundo · foto · logo'], ['galho 3', 'Estudar', 'quiz · explicar · traduzir'], ['fim', 'Salva o mapa', '']]],
    C25: ['dados', [['quanto custa', 'R$ 0', 'para começar a usar IA'], ['dado 1', '78%', 'das tarefas cabem na versão grátis (exemplo)'], ['dado 2', '2 h/semana', 'economizadas'], ['dado 3', 'R$ 100/mês', 'é o plano pago médio'], ['fim', 'Comece pelo grátis', 'salva']]],
    C26: ['vidro', [['kit', '4 IAs que custam R$ 0', ''], ['peça 1', 'Resumir', '~~R$ 50~~ R$ 0'], ['peça 2', 'Legendar', '~~R$ 30~~ R$ 0'], ['peça 3', 'Tirar fundo', '~~R$ 20~~ R$ 0'], ['fim', 'Comenta KIT', 'que eu te mando os links']]],
    C27: ['suico', [['vale a pena?', 'Pagar pela IA', ''], ['pró', 'Sem limite diário', 'contra: R$ 100/mês'], ['pró', 'Modelos melhores', 'contra: grátis já resolve 80%'], ['placar', '2 × 2', ''], ['fim', 'Veredito: só se usar todo dia', 'salva']]],
    C28: ['pixel', [['quiz', 'Só 1 em 10 acerta tudo', ''], ['pergunta 1', 'IA pensa?', 'A) sim  B) não  C) às vezes'], ['resposta', 'B) não', 'ela prevê palavras'], ['pergunta 2', 'Ela pode inventar fonte?', 'A) sim  B) não'], ['fim', 'Quantas você acertou?', 'comenta']]],
    C29: ['jornal', [['URGENTE', 'IA grátis ganha nova função', ''], ['o que houve', 'Agora ela lê PDF', 'em todas as contas'], ['muda para você', 'Contrato, boleto, bula', 'resumidos em segundos'], ['cuidado', 'Não envie documento pessoal', ''], ['fim', 'Salva a notícia', '']]],
    C30: ['riso', [['desafio', '7 dias de IA', '5 min por dia'], ['dia 1', 'Resuma um texto', ''], ['dia 2', 'Corrija um e-mail', ''], ['dia 3', 'Crie uma lista de compras', ''], ['fim', 'Comenta EU TOPO', '']]],
    C31: ['holo', [['2030', 'O que vai mudar', ''], ['previsão 1', 'Assistente em todo app', 'certeza: alta'], ['previsão 2', 'Atendimento 24 h por IA', 'certeza: alta'], ['previsão 3', 'Aula personalizada', 'certeza: média'], ['fim', 'Comece hoje', 'me segue']]],
    C32: ['raiox', [['raio-x', 'O que tem dentro do chat', ''], ['camada 1', 'Interface', 'o que você vê'], ['camada 2', 'Filtro de segurança', 'o que ela não pode dizer'], ['camada 3', 'O modelo', 'bilhões de números'], ['fim', 'Salva para lembrar', '']]],
    C33: ['metro', [['linha IA', 'Do zero ao 1º resultado', ''], ['estação 1', 'Criar a conta', '5 min'], ['estação 2', 'Primeiro prompt', '10 min'], ['estação 3', 'Automatizar 1 tarefa', '1 dia'], ['fim', 'Salva o mapa', '']]],
    C34: ['dossie', [['CASO ABERTO', 'A IA que "vê o futuro"', ''], ['prova 1', 'Vídeo viral', 'editado'], ['prova 2', 'Sem fonte', 'nenhum artigo'], ['veredito', 'FALSO', ''], ['fim', 'Manda para quem acreditou', '']]],
    C35: ['pop', [['receita', 'Legenda perfeita em 1 min', ''], ['ingredientes', '1 chat + 1 foto', '+ seu público'], ['modo 1', 'Mande a foto', ''], ['modo 2', 'Peça 3 opções curtas', ''], ['fim', 'Salva a receita', '']]],
    C36: ['deco', [['um número', '100 milhões', ''], ['capítulo 1', 'Usuários em 2 meses', ''], ['capítulo 2', 'O app mais rápido da história', 'até então'], ['escala', 'O Instagram levou 2,5 anos', ''], ['fim', 'Salva a curiosidade', '']]],
  };

  // ---------- Prévia ANIMADA: os slides passam sozinhos como no Instagram, com som sintetizado (sem arquivo, sem render) ----------
  const Som = (() => {
    let ac = null;
    const c = () => ac || (ac = new (window.AudioContext || window.webkitAudioContext)());
    const tom = (f, d, tipo, v, f2) => {
      const x = c(), o = x.createOscillator(), g = x.createGain(), t = x.currentTime;
      o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
      g.gain.setValueAtTime(v || .15, t); g.gain.exponentialRampToValueAtTime(.0008, t + d);
      o.connect(g).connect(x.destination); o.start(t); o.stop(t + d + .02);
    };
    let ruido = null;
    const whoosh = () => {
      const x = c(), t = x.currentTime;
      if (!ruido) { const n = x.sampleRate * .4; ruido = x.createBuffer(1, n, x.sampleRate); const d = ruido.getChannelData(0); let k = 7; for (let i = 0; i < n; i++) { k = (k * 16807) % 2147483647; d[i] = (k / 1073741823 - 1) * (1 - i / n); } }
      const s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain();
      s.buffer = ruido; f.type = 'bandpass'; f.Q.value = .9; f.frequency.setValueAtTime(350, t); f.frequency.exponentialRampToValueAtTime(2800, t + .32);
      g.gain.setValueAtTime(.0008, t); g.gain.exponentialRampToValueAtTime(.3, t + .08); g.gain.exponentialRampToValueAtTime(.0008, t + .38);
      s.connect(f).connect(g).connect(x.destination); s.start(t);
    };
    return {
      whoosh, pop: () => tom(480, .13, 'triangle', .22, 960), tique: () => tom(1700, .035, 'square', .04),
      ding: () => { tom(880, .55, 'sine', .14); setTimeout(() => tom(1318, .7, 'sine', .11), 110); },
      fechar: () => { if (ac) { ac.close().catch(() => {}); ac = null; } },
    };
  })();

  function tocador(slides) {
    const palco = h('div', { class: 'cpa-palco' });
    slides.forEach((el) => { el.classList.add('cpa-sl'); palco.appendChild(el); });
    const pontos = h('div', { class: 'cpa-pontos' }, slides.map((_, k) => h('button', { type: 'button', 'aria-label': 'Ir ao slide ' + (k + 1), onclick: () => { ir(k); seguir(); } })));
    let i = -1, som = true, pausado = false, t = null;
    const btnSom = h('button', { type: 'button', class: 'btn-fantasma cpa-btn' }, '🔊 Som ligado');
    const btnPausa = h('button', { type: 'button', class: 'btn-fantasma cpa-btn' }, '⏸ Pausar');
    btnSom.onclick = () => { som = !som; btnSom.textContent = som ? '🔊 Som ligado' : '🔇 Sem som'; };
    btnPausa.onclick = () => {
      if (pausado && i === slides.length - 1) { pausado = false; palco.classList.remove('pausado'); btnPausa.textContent = '⏸ Pausar'; ir(0); seguir(); return; }
      pausado = !pausado; btnPausa.textContent = pausado ? '▶ Tocar' : '⏸ Pausar'; palco.classList.toggle('pausado', pausado);
    };
    const sons = (fim) => { if (!som) return; Som.whoosh(); setTimeout(Som.pop, 420); setTimeout(Som.tique, 700); setTimeout(Som.tique, 820); if (fim) setTimeout(Som.ding, 1000); };
    function ir(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((el, k) => { el.classList.toggle('ativo', k === i); el.classList.toggle('antes', k < i); });
      [...pontos.children].forEach((b, k) => b.classList.toggle('on', k === i));
      sons(i === slides.length - 1);
    }
    // toca UMA volta e para no último slide (sem laço infinito de som); ▶ Tocar ou clique recomeça
    function seguir() {
      clearTimeout(t);
      t = setTimeout(() => {
        if (pausado) return seguir();
        if (i === slides.length - 1) { pausado = true; btnPausa.textContent = '▶ Tocar de novo'; palco.classList.add('pausado'); return; }
        ir(i + 1); seguir();
      }, 2700);
    }
    palco.addEventListener('click', () => { pausado = false; palco.classList.remove('pausado'); btnPausa.textContent = '⏸ Pausar'; ir(i + 1); seguir(); });
    requestAnimationFrame(() => { ir(0); seguir(); });
    return {
      el: h('div', { class: 'cpa' }, palco, pontos, h('div', { class: 'cpa-ctl' }, btnPausa, btnSom, h('small', null, 'Clique no slide para avançar'))),
      parar: () => { clearTimeout(t); Som.fechar(); },
    };
  }

  const CEN = () => XG.cenasCarrossel || { tem: () => false };
  XG.temPreviaCarrossel = (x) => !!(CEN().tem(x && x.id ? x.id : x) || P[x && x.id ? x.id : x] || (x && x.previa_imgs && x.previa_imgs.length));
  // Modelos da aula (C37–C45): mostra os slides REAIS do exemplo, não uma simulação.
  function previaReal(modelo, aoUsar) {
    const fechar = () => { tc.parar(); m.remove(); removeEventListener('keydown', esc); removeEventListener('hashchange', fechar); };
    const esc = (e) => { if (e.key === 'Escape') fechar(); };
    const imgs = modelo.previa_imgs;
    const fig = (u, n) => h('figure', { class: 'cp-img' },
      h('img', { src: XG.midia(u), alt: 'Slide ' + (n + 1) + ' do exemplo', loading: 'lazy' }), h('figcaption', null, (n + 1) + '/' + imgs.length));
    const fila = h('div', { class: 'cp-fila cp-real' }, imgs.map(fig));
    const tc = tocador(imgs.map(fig));
    const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) fechar(); } },
      h('div', { class: 'modal-caixa cp-caixa', role: 'dialog', 'aria-label': 'Exemplo de ' + modelo.nome },
        h('button', { class: 'chip-x modal-x', type: 'button', 'aria-label': 'Fechar', onclick: fechar }, XG.ico('x', 16)),
        h('h3', null, modelo.nome),
        h('p', { class: 'nota' }, (imgs.length > 1 ? 'Os ' + imgs.length + ' slides do carrossel de exemplo' : 'A capa do carrossel de exemplo') +
          ' (aula "Carrossel Viral Animado"). O seu sai com o seu tema, no mesmo visual' + (modelo.entrega ? ' · entrega: ' + modelo.entrega : '') + '.'),
        tc.el, fila,
        h('div', { class: 'cfg-linha' }, h('button', { class: 'btn-roxo', type: 'button', onclick: () => { fechar(); aoUsar(); } }, 'Usar este modelo'), h('button', { class: 'btn-fantasma', type: 'button', onclick: fechar }, 'Fechar'))));
    document.body.appendChild(m); addEventListener('keydown', esc); addEventListener('hashchange', fechar);
  }
  XG.previaCarrossel = function (modelo, aoUsar) {
    const cen = CEN().tem(modelo.id);
    if (!cen && !P[modelo.id] && modelo.previa_imgs && modelo.previa_imgs.length) return previaReal(modelo, aoUsar);
    const p = P[modelo.id]; if (!p && !cen) return;
    const [tema, slides] = p || ['', []];
    const fechar = () => { tc.parar(); m.remove(); removeEventListener('keydown', esc); removeEventListener('hashchange', fechar); };
    const esc = (e) => { if (e.key === 'Escape') fechar(); };
    const mk = () => slides.map(([k, t, b], n) => {
      const el = h('div', { class: 'cp-slide t-' + tema + (n === 0 ? ' capa' : '') },
        h('span', { class: 'cp-k' }, k), h('strong', { class: 'cp-t' }, t), b ? h('span', { class: 'cp-b' }, b) : null, h('span', { class: 'cp-n' }, (n + 1) + '/' + slides.length), h('i', { class: 'cp-deco' }));
      if (n === 0 && modelo.poster) el.style.setProperty('--ref', 'url("' + XG.midia(modelo.poster) + '")');
      return el;
    });
    const gera = cen ? () => XG.cenasCarrossel.slides(modelo.id) : mk;
    const fila = h('div', { class: 'cp-fila' }, gera());
    const tc = tocador(gera());
    const temaTxt = cen ? XG.cenasCarrossel.tema(modelo.id) : slides[0][1];
    const nSl = cen ? XG.cenasCarrossel.total(modelo.id) : slides.length;
    const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) fechar(); } },
      h('div', { class: 'modal-caixa cp-caixa', role: 'dialog', 'aria-label': 'Prévia de ' + modelo.nome },
        h('button', { class: 'chip-x modal-x', type: 'button', 'aria-label': 'Fechar', onclick: fechar }, XG.ico('x', 16)),
        h('h3', null, modelo.nome), h('p', { class: 'nota' }, 'Prévia animada · tema rápido de exemplo: "' + temaTxt + '" (' + nSl + ' slides). O seu sai com o seu tema, até 10 slides, neste visual.'),
        tc.el, fila,
        h('div', { class: 'cfg-linha' }, h('button', { class: 'btn-roxo', type: 'button', onclick: () => { fechar(); aoUsar(); } }, 'Usar este modelo'), h('button', { class: 'btn-fantasma', type: 'button', onclick: fechar }, 'Fechar'))));
    document.body.appendChild(m); addEventListener('keydown', esc); addEventListener('hashchange', fechar);
  };
})();
