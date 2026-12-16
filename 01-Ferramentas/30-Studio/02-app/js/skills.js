/* Skills: cartões com nome e descrição; "Usar no chat" abre o Chat com /<nome> */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.skills = {
    render(host) {
      host.appendChild(XG.titulo('Habilidades', 'As habilidades do Claude Code deste projeto, em português. Passe o mouse para ver o texto original.'));
      const busca = h('input', { type: 'search', placeholder: 'Buscar skill', 'aria-label': 'Buscar skill' });
      const grade = h('div', { class: 'grade-skills' });
      const chips = h('div', { class: 'chips-cat' });
      host.append(h('div', { class: 'barra-filtros' }, h('span', { class: 'busca' }, XG.ico('search', 14), busca)), chips, grade);
      let dados = [], cat = '';
      function pintarChips() {
        XG.limpar(chips);
        const cats = [...new Set(dados.map((s) => s.categoria).filter(Boolean))].sort();
        ['', ...cats].forEach((c) => chips.appendChild(h('button', { type: 'button', class: 'chip-cat' + (c === cat ? ' ativa' : ''), onclick: () => { cat = c; pintarChips(); pintar(); } },
          (c || 'Todas') + ' · ' + dados.filter((s) => !c || s.categoria === c).length)));
      }
      function pintar() {
        XG.limpar(grade);
        const q = busca.value.toLowerCase();
        const l = dados.filter((s) => (!cat || s.categoria === cat) && (!q || (s.nome + ' ' + (s.titulo || '') + ' ' + (s.descricao || '')).toLowerCase().includes(q)));
        if (!l.length) { grade.appendChild(XG.vazio('Nenhuma skill encontrada.')); return; }
        l.forEach((s) => grade.appendChild(h('article', { class: 'cartao-flat skill', title: s.descricao_original || '' },
          h('div', { class: 'skill-topo' }, h('strong', null, s.titulo || s.nome), s.categoria ? h('span', { class: 'skill-cat' }, s.categoria) : null),
          h('code', { class: 'skill-nome' }, '/' + s.nome), h('p', null, s.descricao || 'Sem descrição.'),
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => { XG.chatPre = '/' + s.nome + ' '; location.hash = '#chat'; } }, 'Usar no chat'))));
      }
      busca.addEventListener('input', pintar);
      grade.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/skills').then((l) => { dados = l; pintarChips(); pintar(); }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
    },
  };
})();
