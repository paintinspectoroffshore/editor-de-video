/* Carrosséis: Criar (lista + páginas + ajuste), Projetos e Modelos */
(function () {
  'use strict';
  const { h } = XG;
  const ABAS = [['criar', '01', 'Criar'], ['projetos', '02', 'Projetos'], ['modelos', '03', 'Modelos']];

  XG.telas.carrosseis = {
    render(host) {
      host.appendChild(XG.titulo('Carrosséis', 'Carrosséis animados 4:5: cada página é um vídeo que monta um fluxo.'));
      const barra = h('nav', { class: 'studio-abas', 'aria-label': 'Abas de carrosséis' });
      const corpo = h('div'); host.append(barra, corpo);
      let atual = 'criar', selecionado = null;
      function abrir(id) {
        atual = id; XG.limpar(barra); XG.limpar(corpo);
        ABAS.forEach(([i, n, r]) => barra.appendChild(h('button', { type: 'button', class: 'studio-aba' + (i === atual ? ' ativa' : ''), onclick: () => abrir(i) }, h('small', null, n), ' ' + r)));
        if (id === 'modelos') modelos(corpo);
        else criar(corpo, id === 'projetos', selecionado, (p) => { selecionado = p; });
      }
      abrir('criar');
    },
  };

  function modelos(corpo) {
    const caixaHost = h('div', { class: 'car-caixa' }); corpo.appendChild(caixaHost);
    const g = h('div', { class: 'grade-estilos' }); corpo.appendChild(g); g.appendChild(XG.vazio('Carregando modelos…'));
    XG.get('/api/estilos?grupo=estilos&todos=1').then((l) => {
      XG.limpar(g);
      const r = l.filter((i) => String(i.formato || '').includes('4:5'));
      const peso = (i) => (i.id === 'C01' ? 0 : /GitHub/.test(i.familia || '') ? 1 : 2);  // movimento primeiro
      r.sort((a, b) => peso(a) - peso(b));
      if (!r.length) { g.appendChild(XG.vazio('Nenhum modelo de carrossel (4:5) encontrado.')); return; }
      async function usarModelo(i) {
        try {
          const e = await XG.get('/api/estilo/' + encodeURIComponent(i.id));
          XG.limpar(caixaHost);
          const cx = XG.caixaPrompt({ aba: 'carrossel', duracao: false, texto: e.prompts.prompt, titulo: () => 'Carrossel · ' + i.nome });
          caixaHost.append(h('p', { class: 'nota' }, h('b', null, i.nome), ' — troque o que está entre colchetes (Tab pula) e envie ao Claude.'), cx.el);
          caixaHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch (err) { XG.toast(err.message, 'erro'); }
      }
      const comVideo = (i, capa) => { const c = h('div', { class: 'cartao-capa' }, h('img', { src: XG.capa(capa), alt: i.nome, loading: 'lazy', decoding: 'async' })); XG.previaHover(c, i.video); return c; };
      r.forEach((i) => {
        const poster = i.poster || (i.video && /\/midia\/prontos\//.test(i.video) ? XG.miniatura(i.video) : null);
        g.appendChild(h('article', { class: 'cartao-estilo' },
          h('div', { class: 'cartao-midia' }, !i.video && XG.cenasCarrossel && XG.cenasCarrossel.tem(i.id) ? XG.cenasCarrossel.capa(i.id) : i.video ? comVideo(i, poster || i.video)
            : poster ? h('img', { src: XG.capa(poster), alt: i.nome, loading: 'lazy', decoding: 'async' }) : h('div', { class: 'ph' }, (i.nome || '?').slice(0, 2))),
          h('div', { class: 'cartao-info' }, h('div', { class: 'cartao-linha' }, h('strong', null, i.nome), h('span', { class: 'selo selo-estudio' }, i.entrega ? (/vivo/.test(i.entrega) ? 'Vivo' : 'Estático') : i.status === 'novo' ? 'Novo' : (i.selo || 'Do estúdio'))), h('small', null, [i.familia, i.bom_para].filter(Boolean).join(' · ')),
            h('div', { class: 'btn-modelo-linha' },
              h('button', { type: 'button', class: 'btn-roxo btn-modelo', onclick: () => usarModelo(i) }, 'Usar este modelo'),
              XG.temPreviaCarrossel && XG.temPreviaCarrossel(i) ? h('button', { type: 'button', class: 'btn-fantasma btn-modelo', onclick: () => XG.previaCarrossel(i, () => usarModelo(i)) }, '👀 Prévia') : null))));
      });
    }).catch((e) => { XG.limpar(g); g.appendChild(XG.erro(e)); });
  }

  async function criar(corpo, soLista, selecionado, guardar) {
    const esq = h('aside', { class: 'car-lista' }), dir = h('div', { class: 'car-det' });
    corpo.appendChild(h('div', { class: soLista ? 'car-duas so-lista' : 'car-duas' }, esq, dir));
    const busca = h('input', { type: 'search', placeholder: 'Buscar projeto', 'aria-label': 'Buscar projeto' });
    const itens = h('div', { class: 'car-itens' });
    esq.append(h('h3', null, 'Projetos'), h('span', { class: 'busca' }, XG.ico('search', 14), busca), itens);
    let todos = [];
    function pintar() {
      XG.limpar(itens);
      const q = busca.value.toLowerCase();
      const l = todos.filter((p) => !q || (p.slug + ' ' + p.pasta).toLowerCase().includes(q));
      if (!l.length) { itens.appendChild(XG.vazio('Nenhum carrossel encontrado.')); return; }
      l.forEach((p) => itens.appendChild(h('button', { type: 'button', class: 'car-item' + (selecionado && selecionado.pasta === p.pasta ? ' sel' : ''), onclick: () => { selecionado = p; guardar(p); pintar(); mostrar(p); } },
        h('strong', null, p.slug || p.pasta), h('small', null, [p.data, p.status].filter(Boolean).join(' · ')))));
    }
    busca.addEventListener('input', pintar);

    async function mostrar(p) {
      XG.limpar(dir);
      dir.appendChild(h('div', { class: 'car-cab' }, h('h2', null, p.slug || p.pasta), h('span', { class: 'esp' }),
        h('button', { type: 'button', class: 'btn-mini', onclick: () => XG.post('/api/abrir', { caminho: p.pasta }).catch((e) => XG.toast(e.message, 'erro')) }, XG.ico('folder', 12), ' Abrir pasta'),
        h('button', { type: 'button', class: 'btn-mini perigo', onclick: async () => {
          if (!confirm('Excluir o carrossel "' + (p.slug || p.pasta) + '"? A pasta vai para a Lixeira do Windows (dá para restaurar).')) return;
          try { await XG.post('/api/pasta/excluir', { nome: p.pasta, tipo: 'carrossel' }); XG.toast('Carrossel movido para a Lixeira.'); todos = todos.filter((x) => x.pasta !== p.pasta); selecionado = null; guardar(null); pintar(); XG.limpar(dir); dir.appendChild(XG.vazio('Escolha um carrossel na lista.')); }
          catch (e) { XG.toast(e.message, 'erro', 7000); }
        } }, XG.ico('trash', 12), ' Excluir')));
      const pag = h('div', { class: 'paginas-car' }); dir.appendChild(pag); pag.appendChild(XG.vazio('Carregando páginas…'));
      let d = p;
      try { d = Object.assign({}, p, await XG.get('/api/projeto/' + encodeURIComponent(p.pasta) + '?tipo=carrosseis')); } catch (e) { XG.limpar(pag); pag.appendChild(XG.erro(e)); }
      XG.limpar(pag);
      // arquivos pode vir como lista de nomes ou de objetos {nome,url}
      const arqs = (d.arquivos || []).map((a) => (typeof a === 'string' ? { nome: a } : a));
      const videos = arqs.filter((a) => /\.mp4$/i.test(a.nome || a.url || '')).sort((a, b) => String(a.nome).localeCompare(String(b.nome)));
      if (videos.length) videos.forEach((v) => pag.appendChild(h('video', { src: XG.urlProjeto('carrosseis', d.pasta, v.url || v.nome), controls: true, muted: true, preload: 'metadata', class: 'pag-video' })));
      else if (d.mosaico) pag.appendChild(h('img', { src: XG.urlProjeto('carrosseis', d.pasta, d.mosaico), alt: 'Mosaico do carrossel', class: 'pag-mosaico' }));
      else pag.appendChild(XG.vazio('Este carrossel ainda não tem páginas nem mosaico.'));

      if (d.legenda) dir.appendChild(h('details', { class: 'legenda-car' }, h('summary', null, 'Legenda'), h('pre', { class: 'texto-pre' }, d.legenda)));
      const caixa = XG.caixaPrompt({ aba: 'carrossel', duracao: false, compacta: true, placeholder: 'Descreva seu carrossel ou peça um ajuste…',
        titulo: () => 'Carrossel ' + (d.slug || d.pasta), });
      // inclui a pasta no pedido: lacuna já preenchida no começo do texto
      caixa.definirTexto('Pasta do carrossel: ' + d.pasta + '\n');
      dir.appendChild(caixa.el);
    }

    try {
      todos = await XG.get('/api/projetos?tipo=carrosseis'); pintar();
      if (selecionado) mostrar(selecionado);
      else dir.appendChild(XG.vazio(todos.length ? 'Escolha um carrossel na lista.' : 'Nenhum carrossel ainda. Peça um ao Claude na caixa de Studio › Carrossel.'));
    } catch (e) { XG.limpar(itens); itens.appendChild(XG.erro(e)); }
  }
})();
