/* Inbox: pedidos enviados ao Claude, com status, prompt e log */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.inbox = {
    render(host) {
      host.appendChild(XG.titulo('Inbox', 'Pedidos enviados ao estúdio. Clique em um para ver o prompt e o log.'));
      const lista = h('div', { class: 'inbox-lista' }), det = h('div', { class: 'inbox-det' }, XG.vazio('Escolha um pedido.'));
      host.appendChild(h('div', { class: 'inbox-duas' }, lista, det));
      let aberto = null;

      async function carregar() {
        if (!host.isConnected) return;
        try {
          const l = await XG.get('/api/pedidos');
          XG.limpar(lista);
          if (!l.length) lista.appendChild(XG.vazio('Nenhum pedido ainda. Envie algo pelo Studio ou pelo Chat.'));
          l.forEach((p) => lista.appendChild(h('button', { type: 'button', class: 'ped-item' + (aberto === p.id ? ' sel' : ''), onclick: () => { aberto = p.id; carregar(); detalhe(p.id); } },
            h('div', { class: 'ped-topo' }, h('strong', null, p.titulo || p.resumo || 'Pedido ' + p.id), XG.badge(p.status)),
            h('small', null, [p.aba, p.modelo, XG.data(p.criado)].filter(Boolean).join(' · ')))));
        } catch (e) { XG.limpar(lista); lista.appendChild(XG.erro(e)); }
      }
      let tok = 0;
      async function detalhe(id, auto) {
        const meu = ++tok;
        if (!auto) { XG.limpar(det); }
        if (!auto) det.appendChild(XG.vazio('Carregando…'));
        try {
          const p = await XG.get('/api/pedidos/' + encodeURIComponent(id));
          if (meu !== tok) return;
          XG.limpar(det);
          const andamento = XG.statusClasse(p.status) === 'st-andamento';
          det.appendChild(h('div', { class: 'prog-topo' }, h('strong', null, p.titulo || 'Pedido ' + p.id), XG.badge(p.status), h('span', { class: 'esp' }),
            andamento ? h('button', { class: 'btn-mini', type: 'button', onclick: async () => { try { await XG.post('/api/pedidos/' + encodeURIComponent(id) + '/parar'); XG.toast('Pedido parado.'); detalhe(id); } catch (e) { XG.toast(e.message, 'erro'); } } }, XG.ico('stop', 12), ' Parar') : null,
            p.pasta ? h('button', { class: 'btn-mini roxo', type: 'button', onclick: () => XG.post('/api/abrir', { caminho: p.pasta }).catch((e) => XG.toast(e.message, 'erro')) }, 'Abrir projeto') : null));
          det.appendChild(h('h3', null, 'Prompt')); det.appendChild(h('pre', { class: 'texto-pre' }, p.prompt || '—'));
          det.appendChild(h('h3', null, 'Log')); const log = h('pre', { class: 'log grande' }, XG.logTexto(p.log) || '(sem saída ainda)'); det.appendChild(log);
          if (andamento) setTimeout(() => { if (meu === tok && det.isConnected) detalhe(id, true); }, 3000);
        } catch (e) { XG.limpar(det); det.appendChild(XG.erro(e)); }
      }
      carregar();
      (function volta() { setTimeout(() => { if (!host.isConnected) return; carregar(); volta(); }, 5000); })();
    },
  };
})();
