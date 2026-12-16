/* Reels: novo reel, lista dos seus reels e detalhe (etapas, prévia, ações) */
(function () {
  'use strict';
  const { h } = XG;

  // Envia um pedido ao Claude com os valores padrão da configuração.
  XG.enviarPedido = async function (aba, prompt, extra) {
    const c = XG.cfg || {};
    const r = await XG.post('/api/enviar', Object.assign({ aba, prompt, motor: c.motor || 'fundo', modelo: c.modelo || 'padrao' }, extra || {}));
    return XG.idPedido(r);
  };
  // Resolve uma URL de mídia que pode vir completa ou só como nome de arquivo.
  XG.urlProjeto = function (raiz, pasta, v) {
    if (!v) return null;
    return XG.midia(String(v).startsWith('/midia/') || /^https?:/.test(v) ? v : XG.caminhoMidia(raiz, pasta, v));
  };
  XG.statusSelo = (s) => h('span', { class: 'selo-status ' + (/final/i.test(s || '') ? 'fin' : /pr[eé]via/i.test(s || '') ? 'prev' : 'rot') }, h('i'), s || 'sem status');

  const ETAPAS = ['Roteiro', 'Voz', 'Prévia', 'Entrega'];

  XG.telas.reels = {
    render(host) {
      host.appendChild(XG.titulo('Reels', 'Escreva o tema, escolha o estilo e clique em Criar.'));
      const area = h('div'); host.appendChild(area);
      lista(area);
    },
  };

  async function lista(area) {
    XG.limpar(area);
    /* --- novo reel (clean): tema → estilo → barra de opções → Criar. O resto fica em "Mais opções". --- */
    let estiloSel = null, arquivoNome = '', dur = 45, objetivo = 'seguir', ate = 'roteiro', tipoAnexo = '';
    const arq = h('input', { type: 'file', accept: '.mp4,.mov,.webm,.mkv,.jpg,.jpeg,.png,.webp,video/*,image/*', hidden: true });
    const caminho = h('input', { type: 'text', placeholder: 'Caminho de um vídeo que já está no PC (opcional)', 'aria-label': 'Caminho do vídeo', oninput: () => atualizar() });
    const tema = h('textarea', { class: 'nr2-tema', rows: 2, placeholder: 'Sobre o que é o reel?  Ex.: o app grátis que transforma foto em desenho', 'aria-label': 'Tema', oninput: () => atualizar() });
    const estilos = h('div', { class: 'nr2-estilos', role: 'radiogroup', 'aria-label': 'Estilo' });
    const saida = h('div', { class: 'progresso', hidden: true });
    const previaPedido = h('pre', { class: 'nr-pedido', 'aria-live': 'polite' });
    const anexoChip = h('span', { class: 'nr2-anexo', hidden: true });

    function removerAnexo(apagarArquivo) {
      const cam = caminho.value.trim();
      if (apagarArquivo && cam && /_inbox/i.test(cam)) {
        XG.post('/api/arquivo/excluir', { area: 'inbox', nome: cam }).then(() => XG.toast('Anexo removido (foi para a Lixeira).', 'ok')).catch((e) => XG.toast(e.message, 'erro'));
      }
      arquivoNome = ''; tipoAnexo = ''; caminho.value = ''; arq.value = '';
      anexoChip.hidden = true; XG.limpar(anexoChip); atualizar();
    }
    async function escolher(f) {
      if (!f) return;
      arquivoNome = f.name;
      tipoAnexo = /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif)$/i.test(f.name) ? 'imagem' : 'editar';
      const st = h('small', null, 'enviando…');
      XG.limpar(anexoChip);
      anexoChip.append(XG.ico('clip', 13), h('b', null, f.name), st,
        h('button', { type: 'button', class: 'chip-x', 'aria-label': 'Remover anexo', onclick: () => { if (confirm('Remover este anexo? O arquivo enviado vai para a Lixeira.')) removerAnexo(true); } }, XG.ico('x', 12)));
      anexoChip.hidden = false;
      try { const r = await XG.enviarArquivo(f); caminho.value = r.caminho; st.textContent = '✓ salvo'; st.title = r.caminho; }
      catch (e) { st.textContent = '✗ ' + e.message; XG.toast(e.message, 'erro', 7000); }
      atualizar();
    }
    arq.addEventListener('change', () => escolher(arq.files[0]));

    // segmentado (uma escolha)
    function seg(op, atual, aoEscolher, rotulo) {
      const g = h('div', { class: 'nr2-seg', role: 'radiogroup', 'aria-label': rotulo });
      op.forEach(([v, rot, dica]) => g.appendChild(h('button', { type: 'button', role: 'radio', title: dica || '', 'aria-checked': String(v === atual()), class: v === atual() ? 'ativa' : '',
        onclick: () => { aoEscolher(v); g.querySelectorAll('button').forEach((b, k) => { const on = op[k][0] === v; b.classList.toggle('ativa', on); b.setAttribute('aria-checked', String(on)); }); atualizar(); } }, rot)));
      return g;
    }
    function sel(op, atual, aoEscolher, rotulo) {
      const s = h('select', { class: 'nr2-sel', 'aria-label': rotulo, onchange: () => { aoEscolher(s.value); atualizar(); } },
        op.map(([v, rot]) => h('option', { value: v }, rot)));
      s.value = atual(); return s;
    }
    const gDur = seg([[30, '30s'], [45, '45s'], [60, '60s'], [70, '70s']], () => dur, (v) => { dur = v; }, 'Duração');
    const gObj = sel([['seguir', 'Objetivo: ganhar seguidores'], ['salvar', 'Objetivo: ser salvo'], ['comentar', 'Objetivo: comentários (link no Direct)'], ['vender', 'Objetivo: levar à minha loja']], () => objetivo, (v) => { objetivo = v; }, 'Objetivo');
    const gAte = sel([['roteiro', 'Parar no roteiro (eu aprovo)'], ['previa', 'Ir até a prévia'], ['mp4', 'Direto até o MP4 + Agenda']], () => ate, (v) => { ate = v; }, 'Até onde o Claude vai sozinho');

    const IDEIAS = ['O app grátis que ninguém te contou', 'Repositório do GitHub que vira instalador', 'O erro que todo mundo comete com o ChatGPT', 'Como funciona por dentro'];
    const ideias = h('div', { class: 'nr2-ideias' }, IDEIAS.map((t) => h('button', { type: 'button', onclick: () => { tema.value = t + ': '; tema.focus(); atualizar(); } }, t)));

    const OBJ = { seguir: 'ganhar seguidores (CTA final da marca)', salvar: 'ser salvo (conteúdo de referência; pedido de salvar só perto do fim)',
      comentar: 'comentários: termine com "Comenta PALAVRA que eu te envio o link no direct" ', vender: 'levar à loja ou ao site da marca sem parecer anúncio' };
    const ATE = { roteiro: 'Pare no roteiro para eu aprovar.', previa: 'Pode gerar voz e prévia; pare na prévia para eu aprovar.',
      mp4: 'Eu autorizo ir direto até o MP4 final e rodar o enviar.py (o post fica aguardando o meu ok).' };
    const modoAtual = () => (/youtu\.?be/i.test(tema.value) ? 'cortes' : tipoAnexo || (caminho.value.trim() ? 'editar' : ''));
    const MODO = { editar: 'Edite o meu vídeo anexado como base.', imagem: 'Use a imagem anexada como base.', cortes: 'É um vídeo longo: faça cortes 9:16 (cortes.py) do link que eu passei.' };
    const montarPrompt = () => {
      let t = 'Crie um Reel 9:16 de ' + dur + ' segundos';
      t += estiloSel && estiloSel.id !== '01' ? ' no estilo "' + estiloSel.nome + '" (id ' + estiloSel.id + ')' : ' no PADRÃO 01 (skill quadro)';
      t += '.\nTema: ' + (tema.value.trim() || '[escreva o tema]') + '.';
      if (MODO[modoAtual()]) t += '\n' + MODO[modoAtual()];
      if (caminho.value.trim()) t += '\nArquivo base: ' + caminho.value.trim() + (arquivoNome ? ' (' + arquivoNome + ')' : '') + '.';
      t += '\nObjetivo do post: ' + OBJ[objetivo] + '.';
      t += '\nGancho forte nos 3 primeiros segundos (3 opções, recomendada marcada), números com fonte na tela, tudo em PT-BR.';
      t += '\n' + ATE[ate];
      return t;
    };
    function atualizar() { previaPedido.textContent = montarPrompt(); criar.disabled = !tema.value.trim(); }

    const criar = h('button', { class: 'btn-roxo nr2-criar', type: 'button', disabled: true, onclick: async () => {
      if (!tema.value.trim()) { XG.toast('Escreva o tema do reel.', 'erro'); tema.focus(); return; }
      if (ate === 'mp4' && !confirm('Direto até o MP4 gasta créditos da ElevenLabs e põe o vídeo na Agenda, esperando o seu ok. Continuar?')) return;
      criar.disabled = true;
      try {
        const id = await XG.enviarPedido('reels', montarPrompt(), { estilo_id: estiloSel ? estiloSel.id : undefined, titulo: tema.value.trim().slice(0, 60) });
        tema.value = ''; removerAnexo(false);  // sempre vazio para o próximo
        saida.hidden = false; if (id != null) XG.acompanhar(id, saida);
      } catch (e) { XG.toast(e.message, 'erro', 8000); }
      atualizar();
    } }, XG.ico('play', 14), ' Criar reel');
    const soPasta = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
      const est = estiloSel || { id: '01' };
      const slug = window.prompt('Nome curto da pasta (slug):', (tema.value || '').toLowerCase().normalize('NFD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 40));
      if (!slug) return;
      try { const r = await XG.post('/api/projeto/novo', { estilo_id: est.id, slug: slug.trim() }); XG.toast('Pasta criada: ' + (r.pasta || r.caminho || slug), 'ok', 8000); seusReels(); }
      catch (e) { XG.toast(e.message, 'erro', 8000); }
    } }, XG.ico('folder', 13), ' Só criar a pasta');
    const limparTudo = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => {
      if (caminho.value.trim() && !confirm('Limpar o formulário? O anexo enviado também vai para a Lixeira.')) return;
      removerAnexo(true); tema.value = ''; atualizar();
    } }, XG.ico('trash', 13), ' Limpar');
    const anexar = h('button', { class: 'btn-fantasma nr2-anexar', type: 'button', title: 'Anexar vídeo ou imagem (ou arraste para cá)', onclick: () => arq.click() }, XG.ico('clip', 14), ' Anexar');

    // Simples: escreve o tema → Criar. Estilo já vem no Padrão 01 (troca só se quiser); o resto fica em "Mais opções".
    const estChip = h('span', { class: 'nr3-est-nome' }, 'Padrão 01');
    const trocaEst = h('details', { class: 'nr3-troca' }, h('summary', null, 'Trocar estilo'), estilos);
    tema.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || !e.shiftKey) && tema.value.trim()) { e.preventDefault(); criar.click(); } });
    tema.setAttribute('placeholder', 'Sobre o que é o reel? Escreva e aperte Enter.  Ex.: o app grátis que transforma foto em desenho');
    const cartao = h('section', { class: 'cartao-flat nr2 nr3' },
      h('h2', null, 'Novo reel'),
      h('div', { class: 'nr3-linha' }, tema, criar),
      ideias,
      h('div', { class: 'nr3-opcoes' },
        h('span', { class: 'nr3-est' }, h('small', null, 'Estilo:'), estChip), trocaEst,
        h('span', { class: 'nr2-esp' }), gDur, anexar, anexoChip, arq),
      h('details', { class: 'nr2-mais' }, h('summary', null, 'Mais opções'),
        h('div', { class: 'nr2-mais-c' },
          h('label', null, h('span', null, 'Objetivo do post'), gObj),
          h('label', null, h('span', null, 'Até onde o Claude vai sozinho'), gAte),
          h('label', null, h('span', null, 'Vídeo já no PC'), caminho),
          h('div', null, h('span', { class: 'nr2-lbl' }, 'Pedido que vai para o Claude'), previaPedido),
          h('div', { class: 'linha-form' }, soPasta, limparTudo))),
      saida);
    // arrastar arquivo em qualquer lugar do cartão
    cartao.addEventListener('dragover', (e) => { e.preventDefault(); cartao.classList.add('arrasto'); });
    cartao.addEventListener('dragleave', (e) => { if (!cartao.contains(e.relatedTarget)) cartao.classList.remove('arrasto'); });
    cartao.addEventListener('drop', (e) => { e.preventDefault(); cartao.classList.remove('arrasto'); escolher(e.dataTransfer.files[0]); });
    area.appendChild(cartao);
    atualizar();

    /* galeria: abas Estúdio / Opuscar / Todos + busca (pinta só o filtro: leve) */
    let todosEst = [], aba = 'estudio', qEst = '';
    const contar = (f) => todosEst.filter(f).length;
    const ehOp = (i) => i.selo === 'Opuscar';
    const abasEst = h('div', { class: 'nr2-abas', role: 'tablist' });
    const buscaEst = h('input', { type: 'search', class: 'nr2-busca', placeholder: 'Buscar estilo (ex.: neon, giz, mapa)', 'aria-label': 'Buscar estilo',
      oninput: () => { qEst = buscaEst.value.toLowerCase(); pintarEst(); } });
    estilos.before(h('div', { class: 'nr2-filtro' }, abasEst, buscaEst));
    const marcar = (i, b) => {
      estiloSel = i;
      estilos.querySelectorAll('.est-card').forEach((x) => x.setAttribute('aria-checked', 'false'));
      if (b) b.setAttribute('aria-checked', 'true');
      estChip.textContent = i.id === '01' ? 'Padrão 01' : i.nome; trocaEst.open = false; atualizar();
    };
    function pintarAbas() {
      XG.limpar(abasEst);
      [['estudio', 'Do estúdio', (i) => !ehOp(i)], ['opuscar', 'Opuscar', ehOp], ['todos', 'Todos', () => true]].forEach(([v, t, f]) =>
        abasEst.appendChild(h('button', { type: 'button', role: 'tab', 'aria-selected': String(aba === v), class: aba === v ? 'ativa' : '',
          onclick: () => { aba = v; pintarAbas(); pintarEst(); } }, t, h('small', null, String(contar(f))))));
    }
    function cardEst(i) {
      const poster = i.poster || (i.video && /\/midia\/prontos\//.test(XG.midia(i.video) || '') ? XG.miniatura(i.video) : null);
      const b = h('div', { class: 'est-card' + (i.video ? '' : ' so-poster'), role: 'radio', tabindex: 0, 'aria-checked': String(!!estiloSel && estiloSel.id === i.id),
        title: (i.nome + (i.validado && !/validad/i.test(i.status || '') ? ' · validado' : '') + (i.status ? ' · ' + i.status : '') + (i.reserva ? ' · produz pelo card ' + i.reserva : '') + '\n' + (i.bom_para || i.descricao || '')),
        onclick: () => marcar(i, b), onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); marcar(i, b); } } },
        poster ? h('img', { src: XG.midia(poster), alt: '', loading: 'lazy', decoding: 'async' }) : XG.capaTema(i.nome, i.familia),
        i.viab ? h('i', { class: 'est-viab', title: i.status }, i.viab) : null,
        h('span', null, i.nome));
      const zoom = i.video || (ehOp(i) && poster);
      if (i.video) XG.previaHover(b, i.video);
      if (zoom) b.appendChild(h('button', { type: 'button', class: 'est-zoom', title: 'Ampliar o exemplo', 'aria-label': 'Ampliar o exemplo de ' + i.nome,
        onclick: (e) => { e.stopPropagation(); i.video ? XG.tocar(i.video, i.nome) : XG.tocar(poster, i.nome, true, true); } }, XG.ico('expand', 13)));
      return b;
    }
    function pintarEst() {
      XG.limpar(estilos);
      const l = todosEst.filter((i) => (aba === 'todos' || (aba === 'opuscar') === ehOp(i)) &&
        (!qEst || (i.nome + ' ' + i.familia + ' ' + (i.bom_para || '') + ' ' + i.id).toLowerCase().includes(qEst)));
      if (!l.length) { estilos.appendChild(XG.vazio('Nenhum estilo com esse filtro.')); return; }
      const frag = document.createDocumentFragment();
      l.forEach((i) => frag.appendChild(cardEst(i)));
      estilos.appendChild(frag);
    }
    XG.get('/api/estilos?grupo=estilos').then((l) => {
      todosEst = l.filter((i) => String(i.formato || '').includes('9:16') && !/legado/i.test(i.status || ''));
      if (!todosEst.length) { estilos.appendChild(XG.vazio('Nenhum estilo 9:16 encontrado.')); return; }
      estiloSel = todosEst.find((i) => i.id === '01') || todosEst[0];
      estChip.textContent = estiloSel.id === '01' ? 'Padrão 01' : estiloSel.nome;
      pintarAbas(); pintarEst(); atualizar();
      vigiarDemos();
    }).catch((e) => estilos.appendChild(XG.erro(e)));
    /* demo nova pronta → card ganha o vídeo sozinho (a cada 45 s com a aba visível e ao voltar para a aba) */
    const assinVideos = (l) => l.filter((i) => i.video).map((i) => i.id + i.video).join('|');
    function vigiarDemos() {
      let ultima = assinVideos(todosEst);
      const conferir = () => {
        if (!estilos.isConnected) { clearInterval(t); document.removeEventListener('visibilitychange', conferir); return; }
        if (document.hidden) return;
        XG.get('/api/estilos?grupo=estilos').then((l) => {
          const novos = l.filter((i) => String(i.formato || '').includes('9:16') && !/legado/i.test(i.status || ''));
          const a = assinVideos(novos);
          if (a === ultima || !novos.length) return;
          ultima = a; todosEst = novos;
          if (estiloSel) estiloSel = todosEst.find((i) => i.id === estiloSel.id) || estiloSel;
          pintarAbas(); pintarEst();
        }).catch(() => {});
      };
      const t = setInterval(conferir, 45000);
      document.addEventListener('visibilitychange', conferir);
    }

    /* --- seus reels --- */
    const secao = h('section', { class: 'cartao-flat' }); area.appendChild(secao);
    async function seusReels() {
      XG.limpar(secao); secao.appendChild(h('h2', null, 'Em produção'));
      const g = h('div', { class: 'grade-proj' }); secao.appendChild(g); g.appendChild(XG.vazio('Carregando…'));
      try {
        const l = (await XG.get('/api/projetos?tipo=reels')).filter((p) => !p.video);
        XG.limpar(g);
        if (!l.length) { g.appendChild(XG.vazio('Nada em produção agora. Os reels finalizados estão na Biblioteca.')); return; }
        l.forEach((p) => g.appendChild(cartaoProjeto(p, () => detalhe(area, p))));
      } catch (e) { XG.limpar(g); g.appendChild(XG.erro(e)); }
    }
    seusReels();
  }

  function cartaoProjeto(p, aoAbrir) {
    const midia = p.video || p.final_url || null;
    const ver = (e) => { e.stopPropagation(); if (midia) XG.tocar(XG.midia(midia), p.slug); else if (p.mosaico) XG.tocar(XG.midia(p.mosaico), p.slug, true); };
    return h('article', { class: 'cartao-proj com-capa clicavel', tabindex: 0, title: 'Abrir ' + (p.slug || ''), onclick: (e) => { if (!e.target.closest('button')) aoAbrir(); },
      onkeydown: (e) => { if (e.key === 'Enter' && e.target === e.currentTarget) aoAbrir(); } },
      h('div', { class: 'cp-capa' }, XG.capaProjeto(p),
        (midia || p.mosaico) ? h('button', { class: 'cp-play', type: 'button', 'aria-label': midia ? 'Assistir' : 'Ver prévia', title: midia ? 'Assistir' : 'Ver prévia', onclick: ver }, XG.ico('play', 14)) : null),
      h('div', { class: 'cp-txt' }, h('strong', null, p.slug || p.pasta), h('small', null, [(p.estilo || '').toUpperCase(), p.etapa_n != null ? 'ETAPA ' + p.etapa_n : ''].filter(Boolean).join(' · ')), XG.statusSelo(p.status)),
      h('button', { class: 'btn-roxo pequeno', type: 'button', onclick: aoAbrir }, p.final ? 'Abrir' : 'Continuar'));
  }
  XG.cartaoProjeto = cartaoProjeto;

  /* ---------- detalhe de um reel ---------- */
  async function detalhe(area, p) {
    XG.limpar(area);
    area.appendChild(h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => lista(area) }, XG.ico('back', 14), ' Voltar aos reels'));
    area.appendChild(XG.titulo(p.slug || p.pasta, [(p.estilo || '').toUpperCase(), p.data].filter(Boolean).join(' · ')));
    const corpo = h('div'); area.appendChild(corpo); corpo.appendChild(XG.vazio('Carregando…'));
    let d;
    try { d = await XG.get('/api/projeto/' + encodeURIComponent(p.pasta) + '?tipo=reels'); } catch (e) { XG.limpar(corpo); corpo.appendChild(XG.erro(e)); return; }
    d = Object.assign({}, p, d);
    XG.limpar(corpo);

    const todos = /final/i.test(d.status || '');
    const n = d.etapa_n || 1;
    corpo.appendChild(h('div', { class: 'trilha-etapas' }, ETAPAS.map((t, i) => {
      const feita = todos || i + 1 < n;
      return h('div', { class: 'etapa' + (feita ? ' feita' : '') + (!todos && i + 1 === n ? ' atual' : '') },
        h('i', null, feita ? XG.ico('check', 12) : String(i + 1).padStart(2, '0')), h('span', null, t));
    })));

    const ehVideo = (u) => /\.(mp4|mov|webm|m4v)(\?|$)/i.test(u || '');
    const mosaico = XG.urlProjeto('projetos', d.pasta, d.mosaico);
    const vid = [d.video, d.final].find(ehVideo), final = vid ? XG.urlProjeto('projetos', d.pasta, vid) : null;
    const quadroFinal = !vid && d.final ? XG.urlProjeto('projetos', d.pasta, d.final) : null;
    const midias = h('div', { class: 'midias-proj' });
    if (mosaico) midias.appendChild(h('figure', null, h('img', { src: mosaico, alt: 'Mosaico da prévia' }), h('figcaption', null, 'Mosaico da prévia')));
    if (final) midias.appendChild(h('figure', null, h('video', { src: final, controls: true, playsinline: true, preload: 'metadata', poster: d.final && !ehVideo(d.final) ? XG.urlProjeto('projetos', d.pasta, d.final) : undefined }), h('figcaption', null, 'Vídeo final')));
    else if (quadroFinal) midias.appendChild(h('figure', null, h('img', { src: quadroFinal, alt: 'Quadros do final' }), h('figcaption', null, 'Quadros do final (o MP4 ainda não está em VIDEOS PRONTOS)')));
    if (!mosaico && !final && !quadroFinal) midias.appendChild(XG.vazio('Ainda sem prévia nem vídeo final.'));
    corpo.appendChild(midias);

    corpo.appendChild(h('section', { class: 'cartao-flat' }, h('h3', null, 'Roteiro'), d.roteiro ? h('pre', { class: 'texto-pre' }, d.roteiro) : XG.vazio('Sem roteiro ainda.')));

    const saida = h('div', { class: 'progresso', hidden: true });
    const enviar = async (prompt, titulo) => {
      try { const id = await XG.enviarPedido('reels', prompt + '\n\nPasta do projeto: ' + d.pasta, { titulo }); saida.hidden = false; if (id != null) XG.acompanhar(id, saida); }
      catch (e) { XG.toast(e.message, 'erro', 8000); }
    };
    const ajuste = h('textarea', { rows: 3, placeholder: 'O que mudar no roteiro? Ex.: gancho mais forte, cortar a cena 4…', 'aria-label': 'Ajuste no roteiro' });
    corpo.appendChild(h('section', { class: 'cartao-flat' }, h('h3', null, 'Ações'), ajuste,
      h('div', { class: 'linha-btns' },
        h('button', { class: 'btn-fantasma', type: 'button', onclick: () => { if (!ajuste.value.trim()) { XG.toast('Escreva o ajuste.', 'erro'); return; } enviar('Ajuste o roteiro deste reel: ' + ajuste.value.trim(), 'Ajuste de roteiro'); } }, 'Pedir ajuste no roteiro'),
        h('button', { class: 'btn-roxo', type: 'button', onclick: () => { if (confirm('Aprovar o roteiro vai gerar a voz e a prévia e GASTA créditos da ElevenLabs. Continuar?')) enviar('Roteiro aprovado. Gere a voz e a prévia deste reel (produzir.py rapido).', 'Roteiro aprovado'); } }, 'Aprovar roteiro → gerar voz e prévia'),
        h('button', { class: 'btn-roxo', type: 'button', onclick: () => { if (confirm('Aprovar a prévia vai renderizar o final e ENVIAR ao Hermes (fila de aprovação no app). Continuar?')) enviar('Prévia aprovada. Renderize o final e envie ao Hermes (entrega).', 'Prévia aprovada'); } }, 'Aprovar prévia → render final'),
        h('button', { class: 'btn-fantasma', type: 'button', onclick: () => XG.post('/api/abrir', { caminho: d.pasta }).then(() => XG.toast('Pasta aberta.')).catch((e) => XG.toast(e.message, 'erro')) }, XG.ico('folder', 14), ' Abrir pasta')),
      saida));
  }
})();
