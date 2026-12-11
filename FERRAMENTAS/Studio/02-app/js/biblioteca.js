/* Biblioteca: vídeos prontos (9:16, abre em modal) e imagens salvas */
(function () {
  'use strict';
  const { h } = XG;

  function modal(v) {
    const fechar = () => { ov.remove(); document.removeEventListener('keydown', esc); };
    const esc = (e) => { if (e.key === 'Escape') fechar(); };
    const ov = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': v.nome, onclick: (e) => { if (e.target === ov) fechar(); } },
      h('div', { class: 'modal-caixa' }, h('button', { class: 'chip-x modal-x', type: 'button', 'aria-label': 'Fechar', onclick: fechar }, XG.ico('x', 16)),
        v.tipo === 'imagem' ? h('img', { src: XG.midia(v.url), alt: v.nome }) : h('video', { src: XG.midia(v.url), controls: true, autoplay: true }),
        h('div', { class: 'modal-nome' }, v.nome)));
    document.body.appendChild(ov); document.addEventListener('keydown', esc);
    ov.querySelector('button').focus();
  }

  XG.telas.biblioteca = {
    render(host) {
      host.appendChild(XG.titulo('Biblioteca', 'Vídeos prontos e imagens salvas no estúdio.'));
      const vids = h('div', { class: 'grade-bib' }), ims = h('div', { class: 'grade-bib img' });
      host.append(h('h2', { class: 'sec' }, 'Vídeos prontos'), vids, h('h2', { class: 'sec' }, 'Imagens salvas'), ims);
      vids.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/biblioteca').then((b) => {
        XG.limpar(vids);
        if (!(b.videos || []).length) vids.appendChild(XG.vazio('Nenhum vídeo pronto ainda.'));
        (b.videos || []).forEach((v) => vids.appendChild(h('button', { class: 'bib-item', type: 'button', onclick: () => modal(v) },
          h('div', { class: 'bib-media' }, h('img', { src: XG.midia(v.poster) || XG.miniatura(v.url), alt: '', loading: 'lazy' }), h('span', { class: 'bib-play' }, XG.ico('play', 22))),
          h('strong', null, v.nome), h('small', null, [v.tamanho_mb != null ? String(v.tamanho_mb).replace('.', ',') + ' MB' : '', v.data].filter(Boolean).join(' · ')))));
        if (!(b.imagens || []).length) ims.appendChild(XG.vazio('Nenhuma imagem salva. Use Studio › Imagem › Salvar na biblioteca.'));
        (b.imagens || []).forEach((i) => ims.appendChild(h('button', { class: 'bib-item', type: 'button', onclick: () => modal(Object.assign({ tipo: 'imagem' }, i)) },
          h('div', { class: 'bib-media quadro' }, h('img', { src: XG.midia(i.url), alt: i.nome, loading: 'lazy' })), h('strong', null, i.nome), h('small', null, i.data || ''))));
      }).catch((e) => { XG.limpar(vids); vids.appendChild(XG.erro(e)); });
    },
  };
})();
