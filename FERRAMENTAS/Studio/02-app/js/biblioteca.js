/* Biblioteca: vídeos prontos (9:16) e imagens salvas — prévia ao passar o mouse, assistir, excluir 1 ou vários (vai para a Lixeira) */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.biblioteca = {
    render(host) {
      host.appendChild(XG.titulo('Biblioteca', 'Vídeos prontos e imagens salvas. Passe o mouse para ver, clique para assistir, marque para excluir vários.'));
      const vids = h('div', { class: 'grade-bib' }), ims = h('div', { class: 'grade-bib img' });
      let mapa = {};
      const chave = (area, nome) => area + '|' + nome;
      const selecao = XG.selecao('arquivo(s)', async (ids) => { for (const id of ids) await excluirUm(id, true); selecao.limpar(); carregar(); });
      host.append(h('div', { class: 'barra-filtros' }, selecao.barra), h('h2', { class: 'sec' }, 'Vídeos prontos'), vids, h('h2', { class: 'sec' }, 'Imagens salvas'), ims);

      async function excluirUm(id, lote) {
        const [area, nome] = id.split('|');
        if (!lote && !confirm('Excluir "' + nome.split('/').pop() + '"?\nVai para a Lixeira do Windows (dá para restaurar de lá).')) return;
        try { await XG.post('/api/arquivo/excluir', { area, nome }); XG.toast('Excluído: ' + nome.split('/').pop(), 'ok'); if (!lote) carregar(); }
        catch (e) { XG.toast(e.message, 'erro', 8000); }
      }
      function item(area, nome, url, tipo, rotulo, sub, capa) {
        const id = chave(area, nome);
        const media = h('div', { class: 'bib-media' + (tipo === 'imagem' ? ' quadro' : '') }, h('img', { src: capa, alt: '', loading: 'lazy', decoding: 'async' }),
          tipo === 'imagem' ? null : h('span', { class: 'bib-play' }, XG.ico('play', 22)));
        if (tipo !== 'imagem') XG.previaHover(media, url);
        const el = h('article', { class: 'bib-item sel-item', tabindex: 0, onclick: () => XG.tocar(url, rotulo, tipo === 'imagem'), onkeydown: (e) => { if (e.key === 'Enter') XG.tocar(url, rotulo, tipo === 'imagem'); } },
          XG.caixaSel(selecao, id, null), media, h('strong', { title: rotulo }, rotulo),
          h('div', { class: 'bib-rod' }, h('small', null, sub),
            h('button', { class: 'btn-mini perigo', type: 'button', title: 'Excluir', 'aria-label': 'Excluir ' + rotulo, onclick: (e) => { e.stopPropagation(); excluirUm(id); } }, XG.ico('trash', 12))));
        return el;
      }
      function carregar() {
        XG.limpar(vids); XG.limpar(ims); vids.appendChild(XG.vazio('Carregando…'));
        XG.get('/api/biblioteca').then((b) => {
          XG.limpar(vids); mapa = {};
          if (!(b.videos || []).length) vids.appendChild(XG.vazio('Nenhum vídeo pronto ainda.'));
          (b.videos || []).forEach((v) => {
            const nome = decodeURIComponent(v.url.replace(/^\/midia\/prontos\//, ''));
            vids.appendChild(item('prontos', nome, v.url, 'video', v.nome, [v.tamanho_mb != null ? String(v.tamanho_mb).replace('.', ',') + ' MB' : '', (v.data || '').slice(0, 10), v.publicado ? 'publicado' : ''].filter(Boolean).join(' · '), XG.midia(v.poster) || XG.miniatura(v.url)));
          });
          if (!(b.imagens || []).length) ims.appendChild(XG.vazio('Nenhuma imagem salva. Use Studio › Imagem › Salvar na biblioteca.'));
          (b.imagens || []).forEach((i) => ims.appendChild(item('biblioteca', i.nome, i.url, 'imagem', i.nome, (i.data || '').slice(0, 10), XG.midia(i.url))));
        }).catch((e) => { XG.limpar(vids); vids.appendChild(XG.erro(e)); });
      }
      carregar();
    },
  };
})();
