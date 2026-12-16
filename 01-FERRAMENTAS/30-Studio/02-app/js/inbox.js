/* Inbox: pedidos enviados ao Claude, com status, prompt e log */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.inbox = {
    render(host) {
      host.appendChild(XG.titulo('Caixa de entrada', 'Pedidos enviados ao estúdio. Clique em um para ver o pedido e o registro.'));
      const limpar = async (so) => {
        if (!confirm(so ? 'Apagar todos os pedidos já terminados? (os que estão rodando ficam)' : 'Apagar TODOS os pedidos da Caixa de entrada? Os que estiverem rodando serão parados.')) return;
        try { const r = await XG.post('/api/pedidos/limpar', { so_finalizados: so }); XG.toast(r.apagados + ' pedido(s) apagado(s).'); aberto = null; XG.limpar(det); det.appendChild(XG.vazio('Escolha um pedido.')); carregar(); }
        catch (e) { XG.toast(e.message, 'erro'); }
      };
      host.appendChild(h('div', { class: 'inbox-barra' },
        h('button', { type: 'button', class: 'btn-mini', onclick: () => limpar(true) }, XG.ico('check', 12), ' Limpar terminados'),
        h('button', { type: 'button', class: 'btn-mini perigo', onclick: () => limpar(false) }, XG.ico('trash', 12), ' Limpar tudo')));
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
            h('small', null, [XG.abaPt(p.aba), p.modelo, XG.data(p.criado)].filter(Boolean).join(' · ')))));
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
            h('button', { class: 'btn-mini perigo', type: 'button', 'aria-label': 'Apagar este pedido', onclick: async () => {
              if (!confirm('Apagar este pedido da Caixa de entrada?')) return;
              try { await XG.post('/api/pedidos/' + encodeURIComponent(id) + '/apagar'); XG.toast('Pedido apagado.'); aberto = null; XG.limpar(det); det.appendChild(XG.vazio('Escolha um pedido.')); carregar(); } catch (e) { XG.toast(e.message, 'erro'); }
            } }, XG.ico('trash', 12), ' Apagar'),
            p.pasta ? h('button', { class: 'btn-mini roxo', type: 'button', onclick: () => XG.post('/api/abrir', { caminho: p.pasta }).catch((e) => XG.toast(e.message, 'erro')) }, 'Abrir projeto') : null));
          det.appendChild(h('h3', null, 'Pedido')); det.appendChild(h('pre', { class: 'texto-pre' }, p.prompt || '—'));
          det.appendChild(h('h3', null, 'Registro')); const log = h('pre', { class: 'log grande' }, XG.pt(XG.logTexto(p.log)) || '(sem saída ainda)'); det.appendChild(log);
          if (andamento) setTimeout(() => { if (meu === tok && det.isConnected) detalhe(id, true); }, 3000);
        } catch (e) { XG.limpar(det); det.appendChild(XG.erro(e)); }
      }
      carregar();
      (function volta() { setTimeout(() => { if (!host.isConnected) return; carregar(); volta(); }, 5000); })();
    },
  };
})();
