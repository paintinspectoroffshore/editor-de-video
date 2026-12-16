/* Projetos: tudo o que existe em 04-Projetos/ e 05-Carrosseis/, com capa, prévia ao passar o mouse, assistir e excluir (1 ou vários) */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.projetos = {
    render(host) {
      host.appendChild(XG.titulo('Projetos', 'O que está em produção: um card por trabalho. Os vídeos já finalizados ficam na Biblioteca.'));
      let filtro = 'todos', q = '', dados = [];
      const tudo = h('input', { type: 'checkbox', onchange: () => carregar() });
      const busca = h('input', { type: 'search', placeholder: 'Buscar projeto', 'aria-label': 'Buscar projeto', oninput: () => { q = busca.value.toLowerCase(); pintar(); } });
      const sel = h('select', { 'aria-label': 'Filtro', onchange: () => { filtro = sel.value; pintar(); } },
        h('option', { value: 'todos' }, 'Todos'), h('option', { value: 'reels' }, 'Reels'), h('option', { value: 'carrosseis' }, 'Carrosséis'));
      const grade = h('div', { class: 'grade-pj' });
      const selecao = XG.selecao('projeto(s)', async (ids) => { for (const id of ids) await excluirUm(dados.find((p) => p.pasta === id), true); selecao.limpar(); carregar(); });
      host.append(h('div', { class: 'barra-filtros' }, sel, h('span', { class: 'busca' }, XG.ico('search', 14), busca), h('label', { class: 'hf-chk' }, tudo, h('span', null, 'Mostrar finalizados, versões antigas e sem imagem')), selecao.barra), grade);

      async function excluirUm(p, lote) {
        if (!p) return;
        if (!lote && !confirm('Excluir o projeto "' + (p.slug || p.pasta) + '"?\nA pasta vai para a Lixeira do Windows (dá para restaurar). O vídeo pronto da Biblioteca continua lá.')) return;
        try { await XG.post('/api/pasta/excluir', { nome: p.pasta, tipo: p.tipo === 'carrosseis' ? 'carrossel' : 'projeto' }); XG.toast('Excluído: ' + (p.slug || p.pasta), 'ok'); if (!lote) carregar(); }
        catch (e) { XG.toast(e.message, 'erro', 8000); }
      }

      const capa = XG.capaProjeto;

      let lote = 0;
      function pintar() {
        XG.limpar(grade); const meuLote = ++lote;
        const l = dados.filter((p) => (filtro === 'todos' || p.tipo === filtro) && (!q || (p.slug + ' ' + p.pasta + ' ' + (p.estilo || '')).toLowerCase().includes(q)));
        if (!l.length) { grade.appendChild(XG.vazio(q ? 'Nada com esse nome em produção. Marque “Mostrar finalizados” ou procure na Biblioteca.' : 'Nada em produção agora. Os finalizados estão na Biblioteca.')); return; }
        const fatia = (ini) => l.slice(ini, ini + 36).forEach((p) => {
          const media = h('div', { class: 'pj-media' }, capa(p), p.video ? h('span', { class: 'bib-play' }, XG.ico('play', 22)) : null);
          XG.previaHover(media, p.video);
          const item = h('article', { class: 'pj-card sel-item' + (selecao.tem(p.pasta) ? ' marcado' : '') },
            XG.caixaSel(selecao, p.pasta, null),
            media,
            h('div', { class: 'pj-txt' },
              h('strong', { title: p.slug || p.pasta }, p.slug || p.pasta),
              h('small', null, [p.tipo === 'carrosseis' ? 'Carrossel' : 'Reel', p.estilo && p.estilo !== '—' ? p.estilo.toUpperCase() : '', p.data].filter(Boolean).join(' · ')),
              XG.statusSelo(p.status)),
            h('div', { class: 'pj-acoes' },
              h('button', { class: 'btn-mini', type: 'button', disabled: !p.video && !p.mosaico, onclick: () => p.video ? XG.tocar(p.video, p.slug) : XG.tocar(p.mosaico, p.slug, true) }, XG.ico('play', 12), p.video ? ' Assistir' : ' Ver prévia'),
              h('button', { class: 'btn-mini', type: 'button', title: 'Abrir pasta', onclick: () => XG.post('/api/abrir', { caminho: p.pasta }).then(() => XG.toast('Pasta aberta.')).catch((e) => XG.toast(e.message, 'erro')) }, XG.ico('folder', 12)),
              h('button', { class: 'btn-mini perigo', type: 'button', title: 'Excluir', onclick: () => excluirUm(p) }, XG.ico('trash', 12))));
          item.querySelector('.sel-caixa input').checked = selecao.tem(p.pasta);
          media.addEventListener('click', () => p.video ? XG.tocar(p.video, p.slug) : p.mosaico ? XG.tocar(p.mosaico, p.slug, true) : null);
          grade.appendChild(item);
        });
        /* primeiros 36 na hora; o resto em lotes no tempo ocioso (troca de tela e filtro não travam) */
        fatia(0);
        const resto = (ini) => { if (ini >= l.length || meuLote !== lote || !grade.isConnected) return; fatia(ini); setTimeout(() => resto(ini + 36), 30); };
        setTimeout(() => resto(36), 30);
      }
      function carregar() {
        XG.limpar(grade); grade.appendChild(XG.vazio('Carregando…'));
        XG.get('/api/projetos?tipo=todos' + (tudo.checked ? '&tudo=1' : '')).then((l) => { dados = tudo.checked ? l : l.filter((p) => p.tipo === 'carrosseis' || !p.video); pintar(); }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
      }
      carregar();
    },
  };
})();
