/* Conexões: ferramentas, chaves (só existe/não existe), MCP e Hermes */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.conexoes = {
    render(host) {
      host.appendChild(XG.titulo('Conexões', 'O que está ligado e o que falta. Nenhuma chave aparece aqui: só se ela existe ou não.'));
      const grade = h('div', { class: 'grade-conx' }); host.appendChild(grade);
      grade.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/conexoes').then((l) => {
        XG.limpar(grade);
        if (!l.length) { grade.appendChild(XG.vazio('Nenhuma conexão informada pelo servidor.')); return; }
        l.forEach((c) => grade.appendChild(h('article', { class: 'cartao-flat conx ' + (c.ok ? 'ok' : 'pend') },
          h('span', { class: 'conx-ico' }, XG.ico(c.ok ? 'check' : 'info', 18)),
          h('div', null, h('strong', null, c.nome), h('small', null, c.tipo || ''), h('p', null, c.detalhe || ''), c.acao ? h('p', { class: 'conx-acao' }, c.acao) : null),
          h('span', { class: 'badge-st ' + (c.ok ? 'st-ok' : 'st-andamento') }, c.ok ? 'ok' : 'pendente'))));
      }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
    },
  };
})();
