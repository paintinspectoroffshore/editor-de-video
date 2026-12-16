/* Navegação e roteador por hash. Áreas na coluna estreita; na gaveta, as funções da área agrupadas por título. */
(function () {
  'use strict';
  const { h } = XG;

  const ROTAS = {
    home: 'visao', chat: 'chat', agenda: 'agenda', inbox: 'inbox', memoria: 'memoria', studio: 'studio', carrosseis: 'carrosseis', reels: 'reels',
    projetos: 'projetos', biblioteca: 'biblioteca', skills: 'skills', conexoes: 'conexoes', config: 'config',
  };
  /* Mapa único do sistema: menu, busca e Visão geral leem daqui. Área > título > [rota, nome, o que faz, ícone] */
  const MAPA = XG.MAPA = [
    { id: 'inicio', nome: 'Início', ico: 'grid', grupos: [
      ['Comece aqui', 'O resumo e o pedido livre', [
        ['home', 'Visão geral', 'Apps, funções e vídeos recentes', 'grid'],
        ['studio/piloto', 'Piloto', 'Peça qualquer coisa, o Claude escolhe o caminho', 'send'],
        ['chat', 'Conversa', 'Fale com o Claude e veja ele trabalhar', 'chat']]]] },
    { id: 'criar', nome: 'Criar', ico: 'sparkle', grupos: [
      ['Vídeos', 'Do tema ao vídeo pronto', [
        ['studio/atlas', 'Temas de vídeo', 'A vitrine: escolha pelo visual', 'film'],
        ['reels', 'Reels', 'Crie rápido e veja os seus', 'play'],
        ['studio/video', 'Estilos de Reel', 'Catálogo vertical 9:16', 'palette'],
        ['studio/motion', 'Animação', 'Catálogo completo, com 3D e blocos', 'sparkle']]],
      ['Carrosséis e imagens', 'Posts para deslizar e capas', [
        ['carrosseis', 'Carrosséis', 'Crie e veja os seus', 'copy'],
        ['studio/carrossel', 'Estilos de carrossel', 'Catálogo 4:5', 'palette'],
        ['studio/imagem', 'Imagem', 'Capa, arte e camadas', 'image']]],
      ['Edição', 'Para vídeo que já existe', [
        ['studio/edicao', 'Cortes de vídeo', 'Vídeo longo vira cortes 9:16', 'line'],
        ['studio/lut', 'Cor do vídeo', 'Corrige e dá um clima', 'eye']]],
      ['Páginas', 'Site e slides', [
        ['studio/website', 'Site', 'Página de venda em um arquivo', 'expand'],
        ['studio/apresentacao', 'Apresentação', 'Slides prontos em .pptx', 'text']]]] },
    { id: 'acompanhar', nome: 'Acompanhar', ico: 'inbox', grupos: [
      ['Produção e publicação', 'O que está em andamento e o que vai ao ar', [
        ['inbox', 'Caixa de entrada', 'Pedidos, andamento e erros', 'inbox'],
        ['agenda', 'Agenda', 'Aprovar e agendar posts', 'calendar']]]] },
    { id: 'acervo', nome: 'Acervo', ico: 'folder', grupos: [
      ['Seus arquivos', 'Tudo o que já foi feito', [
        ['projetos', 'Projetos', 'Reels e carrosséis, por pasta', 'folder'],
        ['biblioteca', 'Biblioteca', 'Vídeos prontos e imagens', 'film']]],
      ['O que o Claude sabe', 'Conhecimento do estúdio', [
        ['skills', 'Habilidades', 'O que ele sabe fazer', 'sparkle'],
        ['memoria', 'Memória', 'O que aprendeu com você', 'brain']]]] },
    { id: 'sistema', nome: 'Sistema', ico: 'sliders', grupos: [
      ['Ajustes', 'Contas e aparência', [
        ['conexoes', 'Conexões', 'Ligue Claude, voz e redes', 'plug'],
        ['config', 'Configurações', 'Tema, cores e padrões', 'sliders']]]] },
  ];
  const TELAS = []; MAPA.forEach((a) => a.grupos.forEach((g) => g[2].forEach((t) => TELAS.push({ rota: t[0], nome: t[1], faz: t[2], ico: t[3], area: a, grupo: g[0] }))));
  const raiz = document.documentElement, $ = (id) => document.getElementById(id);
  const estreito = () => matchMedia('(max-width: 1180px)').matches;
  const lembrar = (v) => { try { localStorage.setItem('xgo.gaveta', v); } catch (e) { /* sem storage */ } };
  const ultima = {}; let areaAberta = null, atual = null, nBiblioteca = null;

  function abrirGaveta(area) {
    areaAberta = area;
    const g = XG.limpar($('submenu'));
    g.className = 'gaveta area-' + area.id;
    g.append(h('div', { class: 'gaveta-topo' }, h('strong', null, area.nome), h('button', { type: 'button', class: 'gaveta-fechar', title: 'Recolher o menu', 'aria-label': 'Recolher o menu', onclick: recolher }, XG.ico('back', 16))));
    area.grupos.forEach(([tit, , telas]) => g.append(h('div', { class: 'gaveta-grupo' }, h('h2', null, tit), telas.map(([rota, nome, faz, ico]) => {
      const on = atual && atual.rota === rota;
      return h('a', { class: 'gaveta-item' + (on ? ' ativo' : ''), href: '#' + rota, 'data-rota': rota, 'aria-current': on ? 'page' : null, onclick: () => raiz.classList.remove('gaveta-solta') },
        XG.ico(ico, 17), h('span', null, h('b', null, nome, rota === 'biblioteca' && nBiblioteca != null ? h('em', null, String(nBiblioteca)) : null), h('small', null, faz)));
    }))));
    const aberta = estreito() ? raiz.classList.contains('gaveta-solta') : !raiz.classList.contains('gaveta-fechada');
    document.querySelectorAll('.area').forEach((b) => b.setAttribute('aria-expanded', String(aberta && b.dataset.area === area.id)));
  }
  function recolher() { if (estreito()) raiz.classList.remove('gaveta-solta'); else { raiz.classList.add('gaveta-fechada'); lembrar('fechada'); } }
  function clicarArea(area) {
    if (estreito()) { raiz.classList.toggle('gaveta-solta', areaAberta !== area || !raiz.classList.contains('gaveta-solta')); abrirGaveta(area); return; }
    if (raiz.classList.contains('gaveta-fechada')) { raiz.classList.remove('gaveta-fechada'); lembrar('aberta'); }
    if (atual && atual.area !== area) location.hash = '#' + (ultima[area.id] || area.grupos[0][2][0][0]); else abrirGaveta(area);
  }

  /* Ir para: acha qualquer função pelo nome ou pelo que ela faz (Ctrl+K) */
  const sem = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function irPara() {
    if (document.querySelector('.ir')) return;
    let n = 0, achados = [];
    const lista = h('div', { class: 'ir-lista' });
    const campo = h('input', { type: 'search', placeholder: 'O que você quer fazer?', 'aria-label': 'Ir para', oninput: () => { n = 0; pintar(); } });
    const m = h('div', { class: 'modal ir', onclick: (e) => { if (e.target === m) m.remove(); } }, h('div', { class: 'ir-caixa', role: 'dialog', 'aria-label': 'Ir para' }, h('span', { class: 'ir-campo' }, XG.ico('search', 18), campo), lista));
    const ir = (t) => { m.remove(); location.hash = '#' + t.rota; };
    function pintar() {
      const q = sem(campo.value.trim()); achados = TELAS.filter((t) => !q || sem([t.nome, t.faz, t.grupo, t.area.nome].join(' ')).includes(q));
      XG.limpar(lista); if (!achados.length) lista.append(XG.vazio('Nenhuma função com esse nome.'));
      achados.forEach((t, i) => lista.append(h('button', { type: 'button', class: i === n ? 'ativo' : '', onclick: () => ir(t) }, XG.func(t.ico, t.area.id, 17), h('span', null, h('b', null, t.nome), h('small', null, t.faz)), h('em', null, t.grupo))));
      const a = lista.querySelector('.ativo'); if (a) a.scrollIntoView({ block: 'nearest' });
    }
    m.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') m.remove();
      else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && achados.length) { e.preventDefault(); n = (n + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length; pintar(); }
      else if (e.key === 'Enter' && e.target === campo && achados[n]) { e.preventDefault(); ir(achados[n]); }
    });
    document.body.append(m); pintar(); campo.focus();
  }

  function montarTopo() {
    MAPA.forEach((a) => $('menu').append(h('button', { type: 'button', class: 'area area-' + a.id, 'data-area': a.id, 'aria-controls': 'submenu', onclick: () => clicarArea(a) }, XG.ico(a.ico, 22), h('span', null, a.nome))));
    const status = h('span', { class: 'ass-status' }, '…');
    const botao = h('button', { class: 'assistente', type: 'button', title: 'Conversar com o Claude Code', onclick: () => { if (XG._claudeLogado === false) XG.conectarClaude(); else location.hash = '#chat'; } }, XG.app('claude', { tam: 26 }), h('strong', null, 'Claude Code'), status);
    $('topo-acoes').prepend(botao);
    XG.estado().then((e) => {
      const on = !!(e.assistente && e.assistente.logado);
      XG._claudeLogado = on;
      status.textContent = on ? 'conectado' : 'conectar'; status.className = 'ass-status ' + (on ? 'on' : 'off');
      botao.title = on ? 'Clique para conversar' : 'Clique para conectar';
      nBiblioteca = e.contagens && e.contagens.biblioteca; if (areaAberta && areaAberta.id === 'acervo') abrirGaveta(areaAberta);
    }).catch(() => { status.textContent = 'sem servidor'; status.className = 'ass-status off'; });
    $('btn-ir').addEventListener('click', irPara);
    $('sombra-gaveta').addEventListener('click', () => raiz.classList.remove('gaveta-solta'));
    addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); irPara(); } else if (e.key === 'Escape') raiz.classList.remove('gaveta-solta'); });
  }

  let versao = 0;
  function rotear() {
    let [nome, sub] = (location.hash.replace(/^#/, '') || (XG.cfg && XG.cfg.aba_inicial) || 'home').split('/');
    if (!Object.prototype.hasOwnProperty.call(ROTAS, nome)) nome = 'home';
    if (nome === 'studio' && !XG.ABAS_STUDIO.some((a) => a[0] === sub)) sub = 'atlas';
    const rota = nome === 'studio' ? 'studio/' + sub : nome, meu = ++versao;
    atual = TELAS.find((t) => t.rota === rota) || TELAS[0];
    ultima[atual.area.id] = rota; raiz.classList.remove('gaveta-solta');
    abrirGaveta(atual.area);
    document.querySelectorAll('.area').forEach((b) => b.classList.toggle('ativa', b.dataset.area === atual.area.id));
    XG.limpar($('caminho')).append(h('span', null, atual.area.nome), XG.ico('back', 13), h('span', null, atual.grupo), XG.ico('back', 13), h('b', null, atual.nome));
    document.title = atual.nome + ' · X-GO Studio';
    const cont = XG.limpar($('conteudo'));
    cont.className = 'conteudo tela-' + nome + (nome === 'studio' ? ' aba-' + sub : '');
    try {
      const r = XG.telas[ROTAS[nome]].render(cont, sub);
      if (r && r.catch) r.catch((e) => { if (meu === versao) cont.appendChild(XG.erro(e)); });
    } catch (e) { cont.appendChild(XG.erro(e)); console.error(e); }
    window.scrollTo(0, 0);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try { if (localStorage.getItem('xgo.gaveta') === 'fechada') raiz.classList.add('gaveta-fechada'); } catch (e) { /* sem storage */ }
    montarTopo();
    $('btn-topo-chat').addEventListener('click', () => { location.hash = '#chat'; });
    $('btn-topo-voz').addEventListener('click', () => {
      XG.focarChat = true;
      if (location.hash === '#chat') { const c = document.querySelector('.chat-campo'); if (c) c.focus(); } else location.hash = '#chat';
    });
    await XG.carregarCfg();
    window.addEventListener('hashchange', rotear);
    rotear();
  });
})();
