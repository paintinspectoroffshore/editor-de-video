/* Projetos: tudo o que existe em PROJETOS/ e CARROSSEIS/, com filtro e busca */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.projetos = {
    render(host) {
      host.appendChild(XG.titulo('Projetos', 'Todos os reels e carrosséis do estúdio, do mais recente para o mais antigo.'));
      let filtro = 'todos', q = '', dados = [];
      const busca = h('input', { type: 'search', placeholder: 'Buscar projeto', 'aria-label': 'Buscar projeto', oninput: () => { q = busca.value.toLowerCase(); pintar(); } });
      const sel = h('select', { 'aria-label': 'Filtro', onchange: () => { filtro = sel.value; pintar(); } },
        h('option', { value: 'todos' }, 'Todos'), h('option', { value: 'reels' }, 'Reels'), h('option', { value: 'carrosseis' }, 'Carrosséis'));
      const grade = h('div', { class: 'grade-proj' });
      host.append(h('div', { class: 'barra-filtros' }, sel, h('span', { class: 'busca' }, XG.ico('search', 14), busca)), grade);
      function pintar() {
        XG.limpar(grade);
        const l = dados.filter((p) => (filtro === 'todos' || p.tipo === filtro || (p.tipo || '').startsWith(filtro.slice(0, 4))) && (!q || (p.slug + ' ' + p.pasta + ' ' + (p.estilo || '')).toLowerCase().includes(q)));
        if (!l.length) { grade.appendChild(XG.vazio('Nenhum projeto encontrado.')); return; }
        l.forEach((p) => grade.appendChild(h('article', { class: 'cartao-proj' },
          h('div', { class: 'cp-txt' }, h('strong', null, p.slug || p.pasta),
            h('small', null, [p.tipo, (p.estilo || '').toUpperCase(), p.etapa_n != null ? 'ETAPA ' + p.etapa_n : '', p.data].filter(Boolean).join(' · ')), XG.statusSelo(p.status)),
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => XG.post('/api/abrir', { caminho: p.pasta }).then(() => XG.toast('Pasta aberta.')).catch((e) => XG.toast(e.message, 'erro')) }, XG.ico('folder', 14), ' Abrir pasta'))));
      }
      grade.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/projetos?tipo=todos').then((l) => { dados = l; pintar(); }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
    },
  };
})();
