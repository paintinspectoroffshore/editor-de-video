/* Roteador por hash e menu lateral */
(function () {
  'use strict';
  const { h } = XG;

  const ROTAS = {
    home: ['visao', 'Visão geral'], chat: ['chat', 'Conversa'], agenda: ['agenda', 'Agenda'], inbox: ['inbox', 'Caixa de entrada'], memoria: ['memoria', 'Memória'],
    studio: ['studio', 'Studio'], carrosseis: ['carrosseis', 'Carrosséis'], reels: ['reels', 'Reels'], projetos: ['projetos', 'Projetos'],
    biblioteca: ['biblioteca', 'Biblioteca'], skills: ['skills', 'Habilidades'], conexoes: ['conexoes', 'Conexões'], config: ['config', 'Configurações'],
  };
  const SECOES = [
    ['ESPAÇO DE TRABALHO', [['home', 'Visão geral', 'grid', '#8b5cf6'], ['chat', 'Conversa', 'chat', '#22d3ee'], ['agenda', 'Agenda', 'calendar', '#34d399'], ['inbox', 'Caixa de entrada', 'inbox', '#34d399'], ['memoria', 'Memória', 'brain', '#a78bfa']]],
    ['CRIAÇÃO', [['studio', 'Studio', 'palette', '#f59e0b'], ['carrosseis', 'Carrosséis', 'grid', '#fb923c'], ['reels', 'Reels', 'film', '#f43f5e'], ['projetos', 'Projetos', 'folder', '#ec4899'], ['biblioteca', 'Biblioteca', 'image', '#a855f7'], ['skills', 'Habilidades', 'sparkle', '#818cf8']]],
    [null, [['conexoes', 'Conexões', 'plug', '#8d88a0'], ['config', 'Configurações', 'sliders', '#8d88a0']]],
  ];

  function montarMenu() {
    const menu = document.getElementById('menu');
    const status = h('span', { class: 'ass-status' }, '● …');
    menu.appendChild(h('a', { class: 'marca', href: '#home' }, h('img', { src: 'img/logo.svg', alt: '', width: 34, height: 34 }),
      h('div', null, h('strong', null, 'X-GO ', h('em', null, 'Studio')), h('small', null, '@well.free'))));
    SECOES.forEach(([tit, itens], si) => {
      const grupo = h('nav', { class: 'menu-grupo' + (si === 2 ? ' fim' : ''), 'aria-label': tit || 'Sistema' }, tit ? h('div', { class: 'menu-tit' }, tit) : null);
      itens.forEach(([r, rot, ic, cor]) => {
        const it = h('a', { class: 'menu-item', href: '#' + r, 'data-rota': r, style: { '--traco': cor } }, h('i', { class: 'traco' }), XG.ico(ic, 17), h('span', null, rot),
          r === 'biblioteca' ? h('em', { class: 'menu-cont', id: 'cont-bib' }) : null);
        grupo.appendChild(it);
      });
      menu.appendChild(grupo);
      if (si === 0) {
        const dica = h('small', { id: 'ass-dica' }, 'Clique para conversar');
        menu.appendChild(h('button', { class: 'assistente', type: 'button', onclick: () => {
          if (XG._claudeLogado === false) XG.conectarClaude(); else location.hash = '#chat';
        } }, h('span', { class: 'ass-orbe' }), h('span', { class: 'ass-txt' }, h('strong', null, 'CLAUDE CODE'), status, dica)));
      }
    });
    XG.estado().then((e) => {
      const on = !!(e.assistente && e.assistente.logado);
      XG._claudeLogado = on;
      status.textContent = on ? '● conectado' : '● desconectado'; status.className = 'ass-status ' + (on ? 'on' : 'off');
      const d = document.getElementById('ass-dica'); if (d) d.textContent = on ? 'Clique para conversar' : 'Clique para conectar';
      const n = e.contagens && e.contagens.biblioteca;
      if (n != null) document.getElementById('cont-bib').textContent = n;
    }).catch(() => { status.textContent = '● sem servidor'; status.className = 'ass-status off'; });
  }

  let versao = 0;
  function rotear() {
    const [nome, sub] = (location.hash.replace(/^#/, '') || (XG.cfg && XG.cfg.aba_inicial) || 'home').split('/');
    const chave = ROTAS[nome] ? nome : 'home';
    const [tela, titulo] = ROTAS[chave];
    const meu = ++versao;
    document.querySelectorAll('.menu-item').forEach((a) => {
      const ativo = a.dataset.rota === chave;
      a.classList.toggle('ativo', ativo); if (ativo) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.getElementById('trilha-tela').textContent = titulo;
    document.title = titulo + ' · X-GO Studio';
    const cont = XG.limpar(document.getElementById('conteudo'));
    cont.className = 'conteudo tela-' + chave;
    try {
      const r = XG.telas[tela].render(cont, sub);
      if (r && r.catch) r.catch((e) => { if (meu === versao) cont.appendChild(XG.erro(e)); });
    } catch (e) { cont.appendChild(XG.erro(e)); console.error(e); }
    window.scrollTo(0, 0); cont.scrollTop = 0;
  }

  document.addEventListener('DOMContentLoaded', async () => {
    montarMenu();
    document.getElementById('btn-topo-chat').addEventListener('click', () => { location.hash = '#chat'; });
    document.getElementById('btn-topo-voz').addEventListener('click', () => {
      XG.focarChat = true;
      if (location.hash === '#chat') { const c = document.querySelector('.chat-campo'); if (c) c.focus(); } else location.hash = '#chat';
    });
    await XG.carregarCfg();
    window.addEventListener('hashchange', rotear);
    rotear();
  });
})();
