/* Memória: lista de notas à esquerda, texto à direita (markdown simples) */
(function () {
  'use strict';
  const { h } = XG;

  // Markdown mínimo: títulos, listas e parágrafos. Tudo como texto (sem HTML solto).
  function md(txt) {
    const raiz = h('div', { class: 'md' });
    let ul = null;
    String(txt || '').replace(/^---[\s\S]*?\n---\n?/, '').split('\n').forEach((l) => {
      const t = l.trimEnd();
      let m;
      if ((m = /^(#{1,4})\s+(.*)/.exec(t))) { ul = null; raiz.appendChild(h('h' + Math.min(4, m[1].length + 1), null, m[2])); }
      else if ((m = /^\s*[-*]\s+(.*)/.exec(t))) { if (!ul) { ul = h('ul'); raiz.appendChild(ul); } ul.appendChild(h('li', null, m[1].replace(/\*\*/g, ''))); }
      else if (!t.trim()) ul = null;
      else { ul = null; raiz.appendChild(h('p', null, t.replace(/\*\*/g, ''))); }
    });
    return raiz;
  }

  XG.telas.memoria = {
    render(host) {
      host.appendChild(XG.titulo('Memória', 'O que o Claude aprendeu e guarda sobre o seu jeito de trabalhar.'));
      const esq = h('aside', { class: 'mem-lista' }), dir = h('div', { class: 'mem-texto' }, XG.vazio('Escolha uma nota na lista.'));
      host.appendChild(h('div', { class: 'mem-duas' }, esq, dir));
      esq.appendChild(XG.vazio('Carregando…'));
      XG.get('/api/memoria').then((l) => {
        XG.limpar(esq);
        if (!l.length) { esq.appendChild(XG.vazio('Nenhuma nota de memória encontrada.')); return; }
        l.forEach((m) => {
          const b = h('button', { type: 'button', class: 'mem-item', onclick: async () => {
            esq.querySelectorAll('.mem-item').forEach((x) => x.classList.remove('sel')); b.classList.add('sel');
            XG.limpar(dir); dir.appendChild(XG.vazio('Carregando…'));
            try { const r = await XG.get('/api/memoria/' + encodeURIComponent(m.arquivo)); XG.limpar(dir); dir.appendChild(h('h2', null, m.titulo || m.arquivo)); dir.appendChild(md(r.texto)); }
            catch (e) { XG.limpar(dir); dir.appendChild(XG.erro(e)); }
          } }, h('strong', null, m.titulo || m.arquivo), h('small', null, m.descricao || ''));
          esq.appendChild(b);
        });
      }).catch((e) => { XG.limpar(esq); esq.appendChild(XG.erro(e)); });
    },
  };
})();
