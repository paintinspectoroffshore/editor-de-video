/* Skills: cartões com nome e descrição; "Usar no chat" abre o Chat com /<nome> */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.skills = {
    render(host) {
      host.appendChild(XG.titulo('Skills', 'As habilidades do Claude Code instaladas neste projeto.'));
      const busca = h('input', { type: 'search', placeholder: 'Buscar skill', 'aria-label': 'Buscar skill' });
      const grade = h('div', { class: 'grade-skills' });
      host.append(h('div', { class: 'barra-filtros' }, h('span', { class: 'busca' }, XG.ico('search', 14), busca)), grade);
      let dados = [];
      function pintar() {
        XG.limpar(grade);
        const q = busca.value.toLowerCase();
        const l = dados.filter((s) => !q || (s.nome + ' ' + (s.descricao || '')).toLowerCase().includes(q));
        if (!l.length) { grade.appendChild(XG.vazio('Nenhuma skill encontrada.')); return; }
        l.forEach((s) => grade.appendChild(h('article', { class: 'cartao-flat skill' }, h('strong', null, s.nome), h('p', null, s.descricao || 'Sem descrição.'),
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => { XG.chatPre = '/' + s.nome + ' '; location.hash = '#chat'; } }, 'Usar no chat'))));
      }
      busca.addEventListener('input', pintar);
      grade.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/skills').then((l) => { dados = l; pintar(); }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
    },
  };
})();
