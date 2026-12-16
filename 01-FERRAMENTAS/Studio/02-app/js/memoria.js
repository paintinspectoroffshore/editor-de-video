/* Memória: lista à esquerda, texto à direita; criar, editar e excluir (vai para a Lixeira e o MEMORY.md acompanha). */
(function () {
  'use strict';
  const { h } = XG;

  const TIPOS = { user: 'Sobre você', feedback: 'Regra / preferência', project: 'Projeto', reference: 'Referência' };
  const ROTULOS = [[/\*\*Why:\*\*|\bWhy:/g, 'Por quê:'], [/\*\*How to apply:\*\*|\bHow to apply:/g, 'Como aplicar:']];
  const pt = (s) => ROTULOS.reduce((t, [re, v]) => t.replace(re, v), String(s || ''));

  // Markdown mínimo: títulos, listas e parágrafos. Tudo como texto (sem HTML solto).
  function md(txt) {
    const raiz = h('div', { class: 'md' });
    let ul = null;
    pt(txt).replace(/^---[\s\S]*?\n---\n?/, '').split('\n').forEach((l) => {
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
      const nova = h('button', { type: 'button', class: 'btn-roxo pequeno', onclick: () => formNova() }, XG.ico('plus', 13), ' Nova memória');
      host.appendChild(h('div', { class: 'mem-cab' }, XG.titulo('Memória', 'O que o Claude aprendeu e guarda sobre o seu jeito de trabalhar. Edite ou exclua quando quiser.'), nova));
      const esq = h('aside', { class: 'mem-lista' }), dir = h('div', { class: 'mem-texto' }, XG.vazio('Escolha uma nota na lista.'));
      host.appendChild(h('div', { class: 'mem-duas' }, esq, dir));

      function carregarLista(abrir) {
        XG.limpar(esq); esq.appendChild(XG.vazio('Carregando…'));
        XG.get('/api/memoria').then((l) => {
          XG.limpar(esq);
          if (!l.length) { esq.appendChild(XG.vazio('Nenhuma nota de memória encontrada.')); return; }
          l.forEach((m) => {
            const b = h('button', { type: 'button', class: 'mem-item', onclick: () => ver(m, b) },
              h('strong', null, m.titulo || m.arquivo), h('small', null, m.descricao || ''), TIPOS[m.tipo] ? h('span', { class: 'mem-tipo' }, TIPOS[m.tipo]) : null);
            esq.appendChild(b);
            if (abrir && abrir === m.arquivo) ver(m, b);
          });
        }).catch((e) => { XG.limpar(esq); esq.appendChild(XG.erro(e)); });
      }

      async function ver(m, b) {
        esq.querySelectorAll('.mem-item').forEach((x) => x.classList.remove('sel')); if (b) b.classList.add('sel');
        XG.limpar(dir); dir.appendChild(XG.vazio('Carregando…'));
        try {
          const r = await XG.get('/api/memoria/' + encodeURIComponent(m.arquivo));
          XG.limpar(dir);
          const editar = h('button', { type: 'button', class: 'btn-mini', onclick: () => edicao(m, r.texto) }, XG.ico('text', 12), ' Editar');
          const apagar = h('button', { type: 'button', class: 'btn-mini perigo', onclick: async () => {
            if (!confirm('Excluir a memória "' + (m.titulo || m.arquivo) + '"?\n\nO arquivo vai para a Lixeira do Windows e a linha sai do índice (MEMORY.md). O Claude deixa de lembrar disso.')) return;
            try { await XG.post('/api/memoria/' + encodeURIComponent(m.arquivo) + '/apagar'); XG.toast('Memória excluída (está na Lixeira).', 'ok'); XG.limpar(dir); dir.appendChild(XG.vazio('Escolha uma nota na lista.')); carregarLista(); }
            catch (e) { XG.toast(e.message, 'erro', 8000); }
          } }, XG.ico('trash', 12), ' Excluir');
          dir.appendChild(h('div', { class: 'mem-topo' }, h('h2', null, m.titulo || m.arquivo), h('span', { class: 'esp' }), editar, apagar));
          if (m.descricao) dir.appendChild(h('p', { class: 'nota' }, m.descricao));
          dir.appendChild(md(r.texto));
        } catch (e) { XG.limpar(dir); dir.appendChild(XG.erro(e)); }
      }

      function edicao(m, texto) {
        XG.limpar(dir);
        const ta = h('textarea', { class: 'mem-edit', spellcheck: 'false', 'aria-label': 'Texto da memória' }); ta.value = texto;
        const salvar = h('button', { type: 'button', class: 'btn-roxo', onclick: async () => {
          salvar.disabled = true;
          try { await XG.post('/api/memoria/' + encodeURIComponent(m.arquivo) + '/salvar', { texto: ta.value }); XG.toast('Memória salva.', 'ok'); carregarLista(m.arquivo); }
          catch (e) { XG.toast(e.message, 'erro', 8000); salvar.disabled = false; }
        } }, 'Salvar');
        dir.append(h('div', { class: 'mem-topo' }, h('h2', null, 'Editando: ' + (m.titulo || m.arquivo))),
          h('p', { class: 'nota' }, 'O bloco entre --- guarda nome, descrição e tipo (a descrição vira a linha do índice). Abaixo vai o texto.'),
          ta, h('div', { class: 'cfg-linha' }, salvar, h('button', { type: 'button', class: 'btn-fantasma', onclick: () => ver(m) }, 'Cancelar')));
        ta.focus();
      }

      function formNova() {
        esq.querySelectorAll('.mem-item').forEach((x) => x.classList.remove('sel'));
        XG.limpar(dir);
        const tit = h('input', { type: 'text', placeholder: 'Ex.: Vídeos sempre com legenda grande', 'aria-label': 'Título' });
        const desc = h('input', { type: 'text', placeholder: 'Uma linha: quando isso vale', 'aria-label': 'Descrição' });
        const tipo = h('select', { 'aria-label': 'Tipo' }, Object.entries(TIPOS).map(([v, t]) => h('option', { value: v }, t))); tipo.value = 'feedback';
        const ta = h('textarea', { class: 'mem-edit', placeholder: 'O que o Claude deve lembrar. Dica: escreva também o porquê e como aplicar.', 'aria-label': 'Texto' });
        const criar = h('button', { type: 'button', class: 'btn-roxo', onclick: async () => {
          criar.disabled = true;
          try { const r = await XG.post('/api/memoria/nova', { titulo: tit.value, descricao: desc.value, tipo: tipo.value, texto: ta.value }); XG.toast('Memória criada.', 'ok'); carregarLista(r.arquivo); }
          catch (e) { XG.toast(e.message, 'erro', 8000); criar.disabled = false; }
        } }, 'Criar memória');
        dir.append(h('div', { class: 'mem-topo' }, h('h2', null, 'Nova memória')),
          h('label', { class: 'campo' }, h('span', null, 'Título'), tit), h('label', { class: 'campo' }, h('span', null, 'Descrição'), desc),
          h('label', { class: 'campo' }, h('span', null, 'Tipo'), tipo), ta, h('div', { class: 'cfg-linha' }, criar));
        tit.focus();
      }

      carregarLista();
    },
  };
})();
