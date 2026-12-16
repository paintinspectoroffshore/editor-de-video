/* Temas de vídeo (Atlas): vitrine com o estilo escolhido em destaque e fileiras por uso. A referência nº 1 do Studio.
   Motions 3D da skill motion-3d-por-referencia, estilos Opuscar e GitHub com vídeo. "Usar este estilo" manda ao Claude; "Copiar" leva o comando. */
(function () {
  'use strict';
  const { h } = XG;
  const CHAVE_SEL = 'atlas-escolhido', CHAVE_VISTA = 'atlas-vista';
  // Altura (em %) do ponto principal de cada demo Opuscar 9:16 recortada na miniatura; sem entrada = meio.
  const FOCO_OP = { countdown: '62%', 'pictogram-motion': '70%', 'assembly-line-diagram': '50%', 'dark-keynote': '24%', 'hologram-hud': '42%', spreadsheet: '22%' };
  const FILTROS = [['todos', 'Todos'], ['3d', 'Motions 3D'], ['op', 'Opuscar'], ['gh', 'GitHub']];
  const sem = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  XG.telas.atlas = {
    render(host) {
      const parado = () => (XG.cfg && XG.cfg.autoplay === false) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      let itens = [], sel = null, filtro = 'todos', q = '', cat = null, vista = localStorage.getItem(CHAVE_VISTA) === 'grade' ? 'grade' : 'filas';

      /* ---------- tema e ações ---------- */
      const tema = h('textarea', { id: 'atlas-tema', rows: 1, spellcheck: 'true', placeholder: 'ex.: o que tem dentro de uma garrafa térmica, 8 s, vertical' });
      localStorage.removeItem('atlas-tema');  // o tema nunca fica guardado: começa vazio e limpa depois de enviar
      const caixaHost = h('div', { class: 'atlas-caixa', hidden: true });
      let caixa = null;
      const comTema = (txt, t) => txt.replace(/\[(DIGA O SEU TEMA EM 1 FRASE|TEMA DO VÍDEO)\]/, () => t);
      const ctx = {
        async copiar(it) {
          const t = tema.value.trim(); let txt = (await XG.get('/api/estilo/' + it.id)).prompts.prompt;
          if (t) txt = comTema(txt, t);
          await XG.copiar(txt);
          XG.toast('Pedido completo copiado, com a regra e o passo a passo. Cole no Claude' + (t ? '.' : ' e troque o texto entre colchetes pelo seu tema.'), 'ok', 6000);
        },
        async enviar(it, btn) {
          const t = tema.value.trim();
          if (!t) { tema.focus(); XG.toast('Escreva o seu tema ou cole o roteiro e clique de novo.', 'erro', 5000); return; }
          btn.disabled = true; btn.textContent = 'Enviando…';
          try {
            const e = await XG.get('/api/estilo/' + it.id);
            const prompt = comTema(e.prompts.prompt, t);
            const c = XG.cfg || {};
            const titulo = 'Atlas ' + it.numero + ' · ' + it.nome + ' · ' + t.slice(0, 50);
            const r = await XG.post('/api/enviar', { aba: 'atlas', prompt, estilo_id: it.id, titulo, motor: 'fundo', modelo: c.modelo || 'sonnet' });
            const id = XG.idPedido(r); tema.value = '';
            const p = (r && r.pedido) || r || {};
            if (id != null && XG.abrirConversa) {
              XG.toast('Pedido enviado. Abrindo a Conversa para você acompanhar o Claude ao vivo.', 'ok', 4000);
              XG.abrirConversa(id, { titulo, texto: 'Usar o estilo Atlas ' + it.numero + ' (' + it.nome + ') com o tema: ' + t, modelo: p.modelo || c.modelo || 'sonnet', skill: p.skill || 'motion-3d-por-referencia', estilo: it.id + ' · ' + it.nome });
              return;
            }
            XG.toast('Pedido enviado ao Claude. Acompanhe na Caixa de entrada.', 'ok', 5000);
          } catch (err) { XG.toast(err.message, 'erro', 8000); }
          btn.disabled = false; btn.textContent = 'Usar este estilo';
        },
        async personalizar(it) {
          try {
            const e = await XG.get('/api/estilo/' + it.id);
            let txt = e.prompts.prompt;
            if (tema.value.trim()) txt = comTema(txt, tema.value.trim());
            XG.limpar(caixaHost); caixaHost.hidden = false;
            caixa = XG.caixaPrompt({ aba: 'atlas', texto: txt, duracao: false, titulo: () => 'Atlas ' + it.numero + ' · ' + it.nome });
            caixaHost.appendChild(h('div', { class: 'atlas-caixa-tit' }, h('b', null, String(it.numero).padStart(2, '0') + ' · ' + it.nome), ' — troque o que está entre colchetes (Tab pula) e envie.'));
            caixaHost.appendChild(caixa.el);
            caixaHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (err) { XG.toast(err.message, 'erro', 6000); }
        },
      };
      // Opuscar e GitHub: mesmas ações, com o prompt do próprio estilo
      const opPrompt = async (it) => (await XG.get('/api/estilo/' + it.id)).prompts.prompt;
      const ehMF = (it) => /^(MF|AN|CM|CV|AS|SM|MC|TS|MS|CF|DC|DE|AD|VB|RS|RV|BP|BF|IM|PR|PD|PX)-/.test(String(it.id));  // GitHub (MotionForge, Animate, Claude Motion, Claude Video, Animation Styles, Style Motion): mesma grade, logo depois dos Opuscar
      const SKILL_GH = { MF: 'motionforge', AN: 'animate', CM: 'cm-motion-design', CV: 'claude-video', AS: 'animation-styles', SM: 'style-motion', MC: 'mechanism', TS: 'true-story-video', MS: 'machine', CF: 'cinematic-film', DC: 'documentary-collage-motion', DE: 'objeto-3d-realista', AD: 'anidoodle', VB: 'vox-collage-broll' };  // os demais trazem a skill no próprio card
      const NOME_GH = { MF: 'MotionForge', AN: 'Animate', CM: 'Claude Motion', CV: 'Claude Video', AS: 'Animation Styles', SM: 'Style Motion', MC: 'Mechanism', TS: 'True Story', MS: 'Machine', CF: 'Cinematic Film', DC: 'Documentary Collage', DE: 'Decoder', AD: 'Anidoodle', VB: 'Vox Collage', RS: 'Reel Skills', RV: 'Reverse Engineer Video', BP: 'Blender Procedural', BF: 'Blender Film Making', IM: 'Idea to Motion', PR: 'Paper Reel', PD: 'Paper Doc Video', PX: 'Parallax Doc' };
      const pref = (it) => String(it.id).slice(0, 2);
      const ehDemo = (i) => (i.selo === 'Opuscar' || ehMF(i)) && i.video;
      const opCtx = {
        async copiar(it) {
          let t = await opPrompt(it); if (tema.value.trim()) t = comTema(t, tema.value.trim());
          await XG.copiar(t); XG.toast('Copiado. Cole no Claude Code' + (tema.value.trim() ? '.' : ' e troque [TEMA DO VÍDEO] pelo seu tema.'), 'ok', 5000);
        },
        async enviar(it, btn) {
          const t = tema.value.trim();
          if (!t) { tema.focus(); XG.toast('Escreva o seu tema ou cole o roteiro e clique de novo.', 'erro', 5000); return; }
          btn.disabled = true; btn.textContent = 'Enviando…';
          try {
            const prompt = comTema(await opPrompt(it), t);
            const c = XG.cfg || {};
            const titulo = it.id + ' · ' + it.nome + ' · ' + t.slice(0, 50);
            const r = await XG.post('/api/enviar', { aba: 'reels', prompt, estilo_id: it.id, titulo, motor: 'fundo', modelo: c.modelo || 'sonnet' });
            const id = XG.idPedido(r); tema.value = '';
            if (id != null && XG.abrirConversa) { XG.abrirConversa(id, { titulo, texto: 'Reel no estilo ' + it.nome + ': ' + t, modelo: c.modelo || 'sonnet', skill: ehMF(it) ? (it.skill || SKILL_GH[pref(it)]) : 'opuscar', estilo: it.id + ' · ' + it.nome }); return; }
            XG.toast('Pedido enviado ao Claude. Acompanhe na Caixa de entrada.', 'ok', 5000);
          } catch (err) { XG.toast(err.message, 'erro', 8000); }
          btn.disabled = false; btn.textContent = 'Usar este estilo';
        },
        async personalizar(it) {
          try {
            let txt = await opPrompt(it); if (tema.value.trim()) txt = comTema(txt, tema.value.trim());
            XG.limpar(caixaHost); caixaHost.hidden = false;
            caixa = XG.caixaPrompt({ aba: 'reels', texto: txt, duracao: false, titulo: () => it.id + ' · ' + it.nome });
            caixaHost.appendChild(h('div', { class: 'atlas-caixa-tit' }, h('b', null, it.id + ' · ' + it.nome), ' — troque o que está entre colchetes (Tab pula) e envie.'));
            caixaHost.appendChild(caixa.el);
            caixaHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (err) { XG.toast(err.message, 'erro', 6000); }
        },
      };

      /* ---------- destaque: o vídeo escolhido em tela larga ---------- */
      const fundo = h('img', { class: 'destaque-fundo', alt: '', 'aria-hidden': 'true' });
      const video = h('video', { class: 'destaque-video', loop: true, playsinline: true, preload: 'none' }); video.muted = true;
      const contador = h('span', { 'aria-live': 'polite' });
      const bola = (rot, ic, fn, cls) => h('button', { type: 'button', class: cls || '', 'aria-label': rot, title: rot, onclick: fn }, XG.ico(ic, 18));
      const onde = h('p', { class: 'destaque-onde' }), nome = h('h1'), resumo = h('p', { class: 'destaque-resumo' }), bom = h('p'), ficha = h('dl');
      const enviar = h('button', { type: 'button', class: 'btn-roxo', title: 'Manda o pedido direto ao Claude Code' }, 'Usar este estilo');
      const copiar = h('button', { type: 'button', class: 'btn-fantasma', title: 'Copia o pedido completo para colar no Claude Code' }, XG.ico('copy', 15), 'Copiar');
      const editar = h('button', { type: 'button', class: 'btn-fantasma', title: 'Abre o pedido completo para ajustar' }, XG.ico('text', 15), 'Personalizar');
      const bDet = h('button', { type: 'button', class: 'btn-fantasma', 'aria-expanded': 'false', title: 'Regra do estilo, ficha e passo a passo' }, XG.ico('info', 15), 'Detalhes');
      const ampliado = () => { if (sel && sel.it.video) XG.tocar(sel.it.video, sel.it.nome + (sel.estilo ? ' · ' + sel.estilo : ''), false, true); };
      video.addEventListener('click', ampliado);
      enviar.onclick = () => sel && sel.ctx.enviar(sel.it, enviar);
      copiar.onclick = () => sel && sel.ctx.copiar(sel.it);
      editar.onclick = () => sel && sel.ctx.personalizar(sel.it);
      tema.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar.click(); } });
      const destaque = h('section', { class: 'destaque', 'aria-label': 'Estilo escolhido' }, fundo, video,
        h('div', { class: 'destaque-txt' }, onde, nome, resumo,
          h('label', { for: 'atlas-tema' }, 'Seu tema ou roteiro ', h('span', null, '(uma frase ou o roteiro inteiro)')), tema,
          h('div', { class: 'destaque-acoes' }, enviar, copiar, editar, bDet)),
        h('div', { class: 'destaque-passos' }, contador, bola('Estilo anterior', 'back', () => andar(-1)), bola('Próximo estilo', 'back', () => andar(1), 'prox'), bola('Ver em tela grande', 'expand', ampliado)));
      const mundo = h('section', { class: 'mundo', hidden: true, 'aria-label': 'Como este estilo vira o seu vídeo' });
      const detalhes = h('section', { class: 'detalhes', hidden: true, 'aria-label': 'Detalhes do estilo' }, h('div', { class: 'detalhes-topo' }, h('div', null, h('h2', null, 'Bom para'), bom), ficha), mundo);
      bDet.onclick = () => { detalhes.hidden = !detalhes.hidden; bDet.setAttribute('aria-expanded', String(!detalhes.hidden)); if (!detalhes.hidden) { pintarMundo(sel); detalhes.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } };

      // O que o estilo empresta, o que é proibido repetir e o passo a passo (a mesma fonte da trava: mundos.py)
      async function pintarMundo(e) {
        let m; try { m = (await XG.get('/api/estilo/' + e.it.id)).mundo; } catch (er) { m = null; }
        if (sel !== e) return;
        const aberto = !!mundo.querySelector('details[open]');
        XG.limpar(mundo); mundo.hidden = !m; if (!m) return;
        const lista = h('details', null, h('summary', null, 'Passo a passo da produção (' + m.passos.length + ' etapas)'),
          h('ol', null, m.passos.map((p) => h('li', null, h('b', null, p.nome), h('span', null, p.faz), h('small', null, 'Só termina com: ' + p.prova)))));
        lista.open = aberto;
        mundo.append(h('h2', null, 'O estilo é emprestado, o mundo é novo'),
          h('div', { class: 'mundo-duas' },
            h('div', null, h('h3', null, 'Vem deste estilo'), h('p', null, m.tecnica ? m.tecnica.charAt(0).toUpperCase() + m.tecnica.slice(1) + '.' : 'Traço, cores, textura, luz, câmera, ritmo e tipografia do exemplo.')),
            h('div', null, h('h3', null, 'Nasce do seu roteiro'), h('p', null, 'Objetos, desenhos, cenários, personagens, ações e textos, inventados fala por fala.'),
              h('p', { class: 'mundo-nao' }, 'Proibido repetir do exemplo: ' + (m.proibido.length ? m.proibido.join(', ') + ' e o resto do cenário.' : 'qualquer objeto, cenário, personagem ou texto que aparece no vídeo.')))),
          lista);
      }

      /* ---------- catálogo: fileiras por uso; busca, filtro e "ver todos" viram grade ---------- */
      const busca = h('input', { type: 'search', placeholder: 'Buscar por nome, estilo ou uso', 'aria-label': 'Buscar estilo', oninput: () => { q = sem(busca.value.trim()); pintar(); } });
      const filtros = h('div', { class: 'catalogo-filtros', role: 'group', 'aria-label': 'Origem' });
      const bVista = h('button', { type: 'button', class: 'btn-mini', onclick: () => { if (cat) cat = null; else { vista = vista === 'filas' ? 'grade' : 'filas'; localStorage.setItem(CHAVE_VISTA, vista); } pintar(); } });
      const lista = h('div', null, XG.vazio('Carregando os estilos…'));
      const raiz = h('div', { class: 'atlas' }, destaque, caixaHost, detalhes, h('div', { class: 'catalogo-barra' }, h('span', { class: 'busca' }, XG.ico('search', 14), busca), filtros, bVista), lista);
      host.appendChild(raiz);

      const emPe = (e) => { const [l, a] = String(e.tamanho || '').split('×').map((x) => parseInt(x, 10)); return a > l; };
      const cartaz = (e) => {
        const b = XG.cartaz({ id: e.id, nome: e.it.nome, sub: e.estilo, poster: XG.capa(e.it.poster), video: XG.midia(e.it.video), foco: e.foco,
          aoClicar: () => { escolher(e); window.scrollTo({ top: 0, behavior: parado() ? 'auto' : 'smooth' }); } });
        b.setAttribute('aria-pressed', String(sel === e)); return b;
      };
      const visiveis = () => itens.filter((e) => (filtro === 'todos' || e.tipo === filtro) && (!q || e.texto.includes(q)) && (!cat || XG.prateleira(e.it) === cat));
      const marcar = () => lista.querySelectorAll('.cartaz').forEach((b) => b.setAttribute('aria-pressed', String(!!sel && b.dataset.id === sel.id)));
      let ordem = [];
      function contar() { const i = ordem.indexOf(sel); contador.textContent = i >= 0 ? (i + 1) + ' de ' + ordem.length : ''; }
      function pintar() {
        XG.limpar(filtros);
        FILTROS.forEach(([id, rot]) => {
          const n = id === 'todos' ? itens.length : itens.filter((e) => e.tipo === id).length;
          if (n || id === 'todos') filtros.appendChild(h('button', { type: 'button', 'aria-pressed': String(filtro === id), onclick: () => { filtro = id; cat = null; pintar(); } }, rot, h('small', null, String(n))));
        });
        const l = visiveis(), filas = vista === 'filas' && !q && !cat;
        bVista.textContent = filas ? 'Ver tudo em grade' : 'Ver por categoria'; bVista.hidden = !!q && !cat;
        XG.limpar(lista);
        const grupos = XG.prateleiras(l, (e) => e.it); ordem = filas ? grupos.flatMap((g) => g[1]) : l;
        if (!l.length) lista.appendChild(XG.vazio(itens.length ? 'Nada com esse nome. Tente outra palavra ou troque o filtro.' : 'O Atlas não foi encontrado em .claude/skills/motion-3d-por-referencia/atlas.'));
        else if (filas) grupos.forEach(([t, es]) => lista.appendChild(XG.fila(t, es.slice(0, 18).map(cartaz), { total: es.length, alta: es.filter(emPe).length > es.length * .6, verTodos: es.length > 6 ? () => { cat = t; pintar(); lista.scrollIntoView({ block: 'start' }); scrollBy(0, -150); } : null })));
        else lista.append(h('h2', { class: 'catalogo-tit' }, cat || (q ? l.length + (l.length === 1 ? ' resultado' : ' resultados') : 'Todos os estilos')), h('div', { class: 'catalogo-grade' }, l.map(cartaz)));
        marcar(); contar();
      }

      function escolher(e) {
        sel = e; try { sessionStorage.setItem(CHAVE_SEL, e.id); } catch (er) { /* sem storage */ }
        const it = e.it;
        caixaHost.hidden = true; if (!detalhes.hidden) pintarMundo(e);
        destaque.classList.toggle('em-pe', emPe(e)); destaque.classList.toggle('f45', /1350$/.test(e.tamanho || ''));
        fundo.src = XG.capa(it.poster) || ''; fundo.hidden = !it.poster;
        video.pause(); video.poster = XG.midia(it.poster) || ''; video.setAttribute('aria-label', 'Vídeo: ' + it.nome);
        if (it.video) { video.src = XG.midia(it.video); if (!parado()) video.play().catch(() => {}); } else { video.removeAttribute('src'); video.load(); }
        nome.textContent = it.nome; resumo.textContent = e.resumo || ''; resumo.title = it.descricao || '';
        XG.limpar(onde).append(...[h('b', null, XG.prateleira(it) || ''), e.estilo, e.dur ? XG.dur(e.dur) : '', emPe(e) ? 'vertical' : 'horizontal'].filter(Boolean).map((x) => (typeof x === 'string' ? h('span', null, x) : x)));
        bom.textContent = e.bom || 'Qualquer tema que combine com este visual.';
        XG.limpar(ficha);
        [['Número', e.num], ['Tipo', e.tipoTxt], ['Duração', e.dur ? XG.dur(e.dur) : ''], ['Tamanho', e.tamanho]].forEach(([k, v]) => { if (v) ficha.append(h('div', null, h('dt', null, k), h('dd', null, v))); });
        marcar(); contar();
      }
      function andar(d) {
        if (!ordem.length) return;
        const i = ordem.indexOf(sel); escolher(ordem[(i + d + ordem.length) % ordem.length]);
      }
      const teclas = (e) => {
        if (!raiz.isConnected) { removeEventListener('keydown', teclas); return; }
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector('.modal')) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); andar(e.key === 'ArrowRight' ? 1 : -1); }
      };
      addEventListener('keydown', teclas);
      // destaque fora da tela não gasta a placa de vídeo
      if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { if (!en.isIntersecting) video.pause(); else if (sel && sel.it.video && !parado()) video.play().catch(() => {}); }, { threshold: .15 }).observe(destaque);

      /* ---------- dados ---------- */
      const entrada3d = (it) => ({ id: String(it.id), it, ctx, tipo: '3d', num: String(it.numero).padStart(2, '0'), estilo: it.estilo || it.familia, resumo: it.resumo, bom: it.bom_para || it.bom_curto,
        tipoTxt: it.tipo, dur: it.duracao_s, tamanho: String(it.formato_txt || '').split(',')[0], texto: sem([it.numero, it.nome, it.estilo, it.familia, it.tipo, it.resumo, it.bom_para].join(' ')) });
      const entradaOp = (it) => {
        const gh = ehMF(it);
        return { id: String(it.id), it, ctx: opCtx, tipo: gh ? 'gh' : 'op', num: String(it.id), estilo: gh ? (NOME_GH[pref(it)] || it.familia.replace(' (GitHub)', '')) + ' (GitHub)' : 'Estilo de filme Opuscar · ' + it.familia,
          resumo: it.descricao || (gh ? '' : 'Estilo de filme Opuscar ' + it.slug_opuscar + '. Vídeo de exemplo feito no Remotion.'), bom: it.bom_para, tipoTxt: 'Reel', dur: gh ? (it.duracao_s || 6) : 10,
          // a vitrine segue o formato do VÍDEO de exemplo (o Reel continua saindo no formato do card)
          tamanho: it.demo_formato === '16:9' ? '1920×1080' : it.formato === '4:5' ? '1080×1350' : it.formato === '16:9' ? '1920×1080' : it.formato === '1:1' ? '1080×1080' : '1080×1920', foco: FOCO_OP[it.slug_opuscar],
          texto: sem([it.id, it.nome, it.familia, it.slug_opuscar, it.descricao, it.bom_para, gh ? NOME_GH[pref(it)] : 'opuscar'].join(' ')) };
      };
      const buscarOp = () => XG.get('/api/estilos?grupo=estilos').then((l) => l.filter(ehDemo)
        .sort((a, b) => (ehMF(a) - ehMF(b)) || (ehMF(a) ? String(a.id).localeCompare(String(b.id)) : a.numero - b.numero)).map(entradaOp));
      const juntar = (ops) => { itens = itens.filter((e) => e.tipo === '3d').concat(ops); pintar(); };
      // Demos novas (Opuscar/GitHub) aparecem sozinhas quando ficam prontas.
      const relogio = setInterval(() => {
        if (!raiz.isConnected) { clearInterval(relogio); return; }
        if (document.hidden) return;
        buscarOp().then((ops) => { if (ops.length !== itens.filter((e) => e.tipo !== '3d').length) juntar(ops); }).catch(() => {});
      }, 45000);

      XG.get('/api/estilos?grupo=3d').then(async (l) => {
        itens = l.slice().sort((a, b) => a.numero - b.numero).map(entrada3d);
        const guardado = sessionStorage.getItem(CHAVE_SEL);
        const inicial = itens.find((e) => e.id === guardado) || itens[0];
        if (inicial) escolher(inicial);
        pintar();
        try {
          const ops = await buscarOp(); if (!raiz.isConnected) return;
          juntar(ops);
          const g = guardado && itens.find((e) => e.id === guardado); if (g && g !== sel && sel === inicial) escolher(g);
          if (!sel && itens[0]) escolher(itens[0]);
        } catch (e) { /* sem Opuscar/GitHub: ficam os motions 3D */ }
      }).catch((e) => { XG.limpar(lista); lista.appendChild(XG.erro(e)); });
    },
  };
})();
