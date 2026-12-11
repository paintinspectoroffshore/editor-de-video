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
      host.appendChild(XG.titulo('Reels', 'O estúdio de reels: estilos validados, a sua pele, um agente autor.'));
      const area = h('div'); host.appendChild(area);
      lista(area);
    },
  };

  async function lista(area) {
    XG.limpar(area);
    area.appendChild(h('div', { class: 'cartao-flat cab-estudio' }, h('span', { class: 'ico-caixa' }, XG.ico('film', 20)), h('div', null, h('strong', null, 'Estúdio de reels'), h('code', null, 'reels'))));

    /* --- novo reel: anexo (com remover), tema, ideias, duração, objetivo, até onde ir, estilo e o pedido montado ao vivo --- */
    let estiloSel = null, arquivoNome = '', dur = 45, objetivo = 'seguir', ate = 'roteiro', modo = 'zero';
    const arq = h('input', { type: 'file', accept: '.mp4,.mov,.webm,.mkv,.jpg,.jpeg,.png,.webp,video/*,image/*', hidden: true });
    const infoVazia = () => [h('strong', null, 'Arraste aqui o seu vídeo ou imagem (opcional)'), h('small', null, 'ou clique para escolher · mp4, mov, webm, jpg, png · sem anexo o Claude cria do zero')];
    const info = h('div', { class: 'drop-info' }, infoVazia());
    const drop = h('div', { class: 'drop', tabindex: 0, role: 'button', 'aria-label': 'Escolher vídeo do reel' }, h('span', { class: 'drop-mais' }, XG.ico('plus', 22)), info);
    const caminho = h('input', { type: 'text', placeholder: 'ou cole o caminho de um vídeo que já está no PC, ex.: D:\\VIDEO BRUTO\\_inbox\\reel.mp4', 'aria-label': 'Caminho do vídeo', oninput: () => atualizar() });
    const tema = h('textarea', { rows: 3, placeholder: 'Sobre o que é o reel? Ex.: "o app grátis que transforma foto em desenho" ou "por que a gente esquece o que estuda"', 'aria-label': 'Tema', oninput: () => atualizar() });
    const estilos = h('div', { class: 'estilos-9x16' });
    const saida = h('div', { class: 'progresso', hidden: true });
    const previaPedido = h('pre', { class: 'nr-pedido', 'aria-live': 'polite' });

    function removerAnexo(apagarArquivo) {
      const cam = caminho.value.trim();
      if (apagarArquivo && cam && /_inbox/i.test(cam)) {
        XG.post('/api/arquivo/excluir', { area: 'inbox', nome: cam }).then(() => XG.toast('Anexo removido (foi para a Lixeira).', 'ok')).catch((e) => XG.toast(e.message, 'erro'));
      }
      arquivoNome = ''; caminho.value = ''; arq.value = '';
      XG.limpar(info); info.append(...infoVazia()); drop.classList.remove('com-video');
      if (/^Editar o vídeo "/.test(tema.value)) tema.value = '';
      modo = 'zero'; pintarModo(); atualizar();
    }

    async function escolher(f) {
      if (!f) return;
      arquivoNome = f.name;
      const url = URL.createObjectURL(f);
      const img = /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif)$/i.test(f.name);
      const prev = img ? h('img', { src: url, alt: f.name, class: 'drop-video' })
        : h('video', { src: url, controls: true, muted: true, playsinline: true, autoplay: true, loop: true, class: 'drop-video' });
      prev.muted = true;
      const st = h('small', null, 'Enviando ao projeto…');
      if (!img) prev.addEventListener('error', () => { st.textContent = '⚠️ O navegador não toca este formato, mas o arquivo foi salvo e o Claude consegue usar.'; });
      const tirar = h('button', { type: 'button', class: 'btn-mini perigo nr-tirar', onclick: (e) => { e.stopPropagation(); if (confirm('Remover este anexo? O arquivo enviado vai para a Lixeira.')) removerAnexo(true); } }, XG.ico('trash', 12), ' Remover anexo');
      XG.limpar(info); info.append(prev, h('strong', null, f.name), st, tirar);
      drop.classList.add('com-video');
      modo = img ? 'imagem' : 'editar'; pintarModo();
      if (!tema.value) tema.value = (img ? 'Use a imagem "' : 'Editar o vídeo "') + f.name + '"';
      const t0 = Date.now();
      try {
        const r = await XG.enviarArquivo(f);
        caminho.value = r.caminho;
        st.textContent = '✓ Salvo em ' + r.caminho + ' (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)';
      } catch (e) { st.textContent = '✗ ' + e.message; XG.toast(e.message, 'erro', 7000); }
      atualizar();
    }
    drop.addEventListener('click', (e) => { if (!['VIDEO', 'BUTTON'].includes(e.target.tagName) && !e.target.closest('button')) arq.click(); });
    drop.addEventListener('keydown', (e) => { if (e.target === drop && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); arq.click(); } });
    arq.addEventListener('change', () => escolher(arq.files[0]));
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('arrasto'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('arrasto'));
    drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('arrasto'); escolher(e.dataTransfer.files[0]); });

    // grupos de pílulas (uma escolha por grupo)
    function pilulas(op, atual, aoEscolher) {
      const g = h('div', { class: 'nr-pilulas', role: 'radiogroup' });
      op.forEach(([v, rot, dica]) => g.appendChild(h('button', { type: 'button', role: 'radio', title: dica || '', 'aria-checked': String(v === atual()), class: 'nr-pil' + (v === atual() ? ' ativa' : ''),
        onclick: () => { aoEscolher(v); g.querySelectorAll('.nr-pil').forEach((b, k) => { const on = op[k][0] === v; b.classList.toggle('ativa', on); b.setAttribute('aria-checked', String(on)); }); atualizar(); } }, rot)));
      return g;
    }
    const gModo = h('div');
    function pintarModo() {
      XG.limpar(gModo);
      gModo.appendChild(pilulas([['zero', '✨ Criar do zero', 'O Claude pesquisa, escreve e monta'], ['editar', '✂️ Editar meu vídeo', 'Usa o vídeo anexado como base'], ['imagem', '🖼️ A partir da imagem', 'Usa a imagem anexada'], ['cortes', '🎞️ Cortes de vídeo longo', 'Link do YouTube → trechos 9:16']], () => modo, (v) => { modo = v; }));
    }
    pintarModo();
    const gDur = pilulas([[30, '30 s'], [45, '45 s'], [60, '60 s'], [70, '70 s']], () => dur, (v) => { dur = v; });
    const gObj = pilulas([['seguir', '➕ Ganhar seguidores'], ['salvar', '🔖 Ser salvo'], ['comentar', '💬 Comentários (link no Direct)'], ['vender', '🛒 Levar à loja X-GO']], () => objetivo, (v) => { objetivo = v; });
    const gAte = pilulas([['roteiro', '✋ Parar no roteiro (eu aprovo)'], ['previa', '👀 Ir até a prévia'], ['mp4', '🚀 Direto até o MP4 + Hermes']], () => ate, (v) => { ate = v; });

    // ideias rápidas
    const IDEIAS = ['O app grátis que ninguém te contou', 'Projeto do GitHub que vira instalador em 1 clique', 'IA que faz em 1 minuto o trabalho de 1 hora',
      'O erro que todo mundo comete com o ChatGPT', 'Como funciona por dentro (explicado para criança)', 'Mito ou verdade sobre tecnologia'];
    const ideias = h('div', { class: 'nr-ideias' }, h('small', null, 'Sem ideia? toque numa:'),
      IDEIAS.map((t) => h('button', { type: 'button', class: 'nr-ideia', onclick: () => { tema.value = t + ': '; tema.focus(); atualizar(); } }, t)));

    const OBJ = { seguir: 'ganhar seguidores (CTA final do Well Machado)', salvar: 'ser salvo (conteúdo de referência; pedido de salvar só perto do fim)',
      comentar: 'comentários: termine com "Comenta PALAVRA que eu te envio o link no direct" (liga a resposta automática no Hermes)', vender: 'levar à loja X-GO (xgoos.com.br) sem parecer anúncio' };
    const ATE = { roteiro: 'Pare no roteiro para eu aprovar.', previa: 'Pode gerar voz e prévia; pare na prévia para eu aprovar.',
      mp4: 'Eu autorizo ir direto até o MP4 final e enviar ao Hermes (lá eu dou o ok de publicar).' };
    const MODO = { zero: '', editar: 'Edite o meu vídeo anexado como base.', imagem: 'Use a imagem anexada como base.', cortes: 'É um vídeo longo: faça cortes 9:16 (cortes.py) do link/arquivo que eu passei.' };
    const montarPrompt = () => {
      let t = 'Crie um Reel 9:16 de ' + dur + ' segundos';
      t += estiloSel ? ' no estilo "' + estiloSel.nome + '" (id ' + estiloSel.id + ')' : ' no PADRÃO 01 (skill quadro)';
      t += '.\nTema: ' + (tema.value.trim() || '[escreva o tema]') + '.';
      if (MODO[modo]) t += '\n' + MODO[modo];
      if (caminho.value.trim()) t += '\nArquivo base: ' + caminho.value.trim() + (arquivoNome ? ' (' + arquivoNome + ')' : '') + '.';
      t += '\nObjetivo do post: ' + OBJ[objetivo] + '.';
      t += '\nGancho forte nos 3 primeiros segundos (3 opções, recomendada marcada), números com fonte na tela, tudo em PT-BR.';
      t += '\n' + ATE[ate];
      return t;
    };
    function atualizar() { previaPedido.textContent = montarPrompt(); }

    const criar = h('button', { class: 'btn-roxo', type: 'button', onclick: async () => {
      if (!tema.value.trim()) { XG.toast('Escreva o tema do reel.', 'erro'); tema.focus(); return; }
      if (ate === 'mp4' && !confirm('Direto até o MP4 gasta créditos da ElevenLabs e envia o vídeo ao Hermes (fila de aprovação). Continuar?')) return;
      criar.disabled = true;
      try {
        const id = await XG.enviarPedido('reels', montarPrompt(), { estilo_id: estiloSel ? estiloSel.id : undefined, titulo: tema.value.trim().slice(0, 60) });
        saida.hidden = false; if (id != null) XG.acompanhar(id, saida);
      } catch (e) { XG.toast(e.message, 'erro', 8000); }
      criar.disabled = false;
    } }, XG.ico('play', 14), ' Criar reel');
    const soPasta = h('button', { class: 'btn-fantasma', type: 'button', onclick: async () => {
      if (!estiloSel) { XG.toast('Escolha um estilo primeiro.', 'erro'); return; }
      const slug = window.prompt('Nome curto da pasta (slug):', (tema.value || '').toLowerCase().normalize('NFD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 40));
      if (!slug) return;
      try {
        const r = await XG.post('/api/projeto/novo', { estilo_id: estiloSel.id, slug: slug.trim() });
        XG.toast('Pasta criada: ' + (r.pasta || r.caminho || slug), 'ok', 8000); seusReels();
      } catch (e) { XG.toast(e.message, 'erro', 8000); }
    } }, 'Só criar a pasta');
    const limparTudo = h('button', { class: 'btn-fantasma', type: 'button', onclick: () => {
      if (caminho.value.trim() && !confirm('Limpar o formulário? O anexo enviado também vai para a Lixeira.')) return;
      removerAnexo(true); tema.value = ''; estiloSel = null; estilos.querySelectorAll('.est-card').forEach((x) => x.setAttribute('aria-pressed', 'false')); atualizar();
    } }, XG.ico('trash', 14), ' Limpar');
    const estNome = h('small', { class: 'nr-est-nome' }, 'Nenhum escolhido = Padrão 01');

    const bloco = (n, tit, ...filhos) => h('div', { class: 'nr-bloco' }, h('div', { class: 'nr-tit' }, h('span', { class: 'nr-n' }, n), h('strong', null, tit)), ...filhos);
    area.appendChild(h('section', { class: 'cartao-flat novo-reel' }, h('h2', null, 'Novo reel'),
      h('div', { class: 'nr-grade' },
        h('div', { class: 'nr-esq' },
          bloco('1', 'Sobre o que é?', tema, ideias),
          bloco('2', 'Material (opcional)', gModo, arq, drop, caminho),
          bloco('3', 'Duração e objetivo', gDur, gObj),
          bloco('4', 'Até onde eu vou sozinho?', gAte)),
        h('div', { class: 'nr-dir' },
          bloco('5', 'Estilo', estNome, estilos),
          h('div', { class: 'nr-bloco' }, h('div', { class: 'nr-tit' }, h('strong', null, 'Pedido que vai para o Claude')), previaPedido),
          h('div', { class: 'linha-form nr-acoes' }, criar, soPasta, limparTudo))),
      saida));
    atualizar();

    XG.get('/api/estilos?grupo=estilos').then((l) => {
      const r = l.filter((i) => String(i.formato || '').includes('9:16'));
      if (!r.length) { estilos.appendChild(XG.vazio('Nenhum estilo 9:16 encontrado.')); return; }
      r.forEach((i) => {
        const poster = i.poster || (i.video && /\/midia\/prontos\//.test(i.video) ? XG.miniatura(i.video) : null);
        const b = h('button', { class: 'est-card', type: 'button', 'aria-pressed': 'false', title: i.descricao || i.nome, onclick: () => {
          estiloSel = estiloSel && estiloSel.id === i.id ? null : i;
          estilos.querySelectorAll('.est-card').forEach((x) => x.setAttribute('aria-pressed', 'false'));
          if (estiloSel) b.setAttribute('aria-pressed', 'true');
          estNome.textContent = estiloSel ? 'Escolhido: ' + estiloSel.nome : 'Nenhum escolhido = Padrão 01';
          atualizar();
        } }, poster ? h('img', { src: XG.midia(poster), alt: '', loading: 'lazy' }) : h('div', { class: 'ph' }, (i.nome || '?').slice(0, 2)), h('span', null, i.nome));
        if (i.video) XG.previaHover(b, i.video);
        estilos.appendChild(b);
      });
    }).catch((e) => estilos.appendChild(XG.erro(e)));

    /* --- seus reels --- */
    const secao = h('section', { class: 'cartao-flat' }); area.appendChild(secao);
    async function seusReels() {
      XG.limpar(secao); secao.appendChild(h('h2', null, 'Seus reels'));
      const g = h('div', { class: 'grade-proj' }); secao.appendChild(g); g.appendChild(XG.vazio('Carregando…'));
      try {
        const l = await XG.get('/api/projetos?tipo=reels');
        XG.limpar(g);
        if (!l.length) { g.appendChild(XG.vazio('Nenhum reel ainda. Crie o primeiro acima.')); return; }
        l.forEach((p) => g.appendChild(cartaoProjeto(p, () => detalhe(area, p))));
      } catch (e) { XG.limpar(g); g.appendChild(XG.erro(e)); }
    }
    seusReels();
  }

  function cartaoProjeto(p, aoAbrir) {
    return h('article', { class: 'cartao-proj' },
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
