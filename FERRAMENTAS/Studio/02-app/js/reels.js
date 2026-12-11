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

    /* --- novo reel --- */
    let estiloSel = null, arquivoNome = '';
    const arq = h('input', { type: 'file', accept: '.mp4,.mov,.webm,video/*', hidden: true });
    const info = h('div', { class: 'drop-info' }, h('strong', null, 'Arraste o vídeo do seu reel aqui'), h('small', null, 'ou clique para escolher · mp4, mov, webm'));
    const drop = h('div', { class: 'drop', tabindex: 0, role: 'button', 'aria-label': 'Escolher vídeo do reel' }, h('span', { class: 'drop-mais' }, XG.ico('plus', 22)), info);
    const caminho = h('input', { type: 'text', placeholder: 'Cole o caminho completo do vídeo, ex.: D:\\VIDEO BRUTO\\_inbox\\reel.mp4', 'aria-label': 'Caminho do vídeo' });
    const tema = h('input', { type: 'text', placeholder: 'Tema do reel (o que ele precisa mostrar)', 'aria-label': 'Tema' });
    const estilos = h('div', { class: 'estilos-9x16' });
    const saida = h('div', { class: 'progresso', hidden: true });

    function escolher(f) {
      if (!f) return;
      arquivoNome = f.name;
      XG.limpar(info); info.append(h('strong', null, f.name), h('small', null, 'O navegador não informa a pasta: cole o caminho abaixo para o Claude achar o arquivo.'));
      if (!tema.value) tema.value = 'Editar o vídeo "' + f.name + '"';
      caminho.focus();
    }
    drop.addEventListener('click', () => arq.click());
    drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); arq.click(); } });
    arq.addEventListener('change', () => escolher(arq.files[0]));
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('arrasto'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('arrasto'));
    drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('arrasto'); escolher(e.dataTransfer.files[0]); });

    const montarPrompt = () => {
      let t = 'Crie um Reel 9:16';
      if (estiloSel) t += ' no estilo "' + estiloSel.nome + '" (id ' + estiloSel.id + ')';
      t += '.\nTema: ' + tema.value.trim() + '.';
      if (caminho.value.trim()) t += '\nUse como base este vídeo: ' + caminho.value.trim() + (arquivoNome ? ' (arquivo ' + arquivoNome + ')' : '') + '.';
      return t;
    };
    const criar = h('button', { class: 'btn-roxo', type: 'button', onclick: async () => {
      if (!tema.value.trim()) { XG.toast('Escreva o tema do reel.', 'erro'); return; }
      criar.disabled = true;
      try {
        const id = await XG.enviarPedido('reels', montarPrompt(), { estilo_id: estiloSel ? estiloSel.id : undefined, titulo: tema.value.trim().slice(0, 60) });
        saida.hidden = false; if (id != null) XG.acompanhar(id, saida);
      } catch (e) { XG.toast(e.message, 'erro', 8000); }
      criar.disabled = false;
    } }, 'Criar reel');
    const soPasta = h('button', { class: 'btn-fantasma', type: 'button', onclick: async () => {
      if (!estiloSel) { XG.toast('Escolha um estilo primeiro.', 'erro'); return; }
      const slug = window.prompt('Nome curto da pasta (slug):', (tema.value || '').toLowerCase().normalize('NFD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 40));
      if (!slug) return;
      try {
        const r = await XG.post('/api/projeto/novo', { estilo_id: estiloSel.id, slug: slug.trim() });
        XG.toast('Pasta criada: ' + (r.pasta || r.caminho || slug), 'ok', 8000); seusReels();
      } catch (e) { XG.toast(e.message, 'erro', 8000); }
    } }, 'Só criar a pasta');

    area.appendChild(h('section', { class: 'cartao-flat' }, h('h2', null, 'Novo reel'), arq, drop,
      h('label', { class: 'campo largo' }, h('span', null, 'O vídeo já está numa pasta? cole o caminho'), caminho),
      h('h3', { class: 'sub' }, 'Estilo'), estilos,
      h('div', { class: 'linha-form' }, tema, criar, soPasta), saida));

    XG.get('/api/estilos?grupo=estilos').then((l) => {
      const r = l.filter((i) => String(i.formato || '').includes('9:16'));
      if (!r.length) { estilos.appendChild(XG.vazio('Nenhum estilo 9:16 encontrado.')); return; }
      r.forEach((i) => {
        const poster = i.poster || (i.video && /\/midia\/prontos\//.test(i.video) ? XG.miniatura(i.video) : null);
        const b = h('button', { class: 'est-card', type: 'button', 'aria-pressed': 'false', onclick: () => {
          estiloSel = estiloSel && estiloSel.id === i.id ? null : i;
          estilos.querySelectorAll('.est-card').forEach((x) => x.setAttribute('aria-pressed', 'false'));
          if (estiloSel) b.setAttribute('aria-pressed', 'true');
        } }, poster ? h('img', { src: XG.midia(poster), alt: '', loading: 'lazy' }) : h('div', { class: 'ph' }, (i.nome || '?').slice(0, 2)), h('span', null, i.nome));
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

    const mosaico = XG.urlProjeto('projetos', d.pasta, d.mosaico), final = XG.urlProjeto('projetos', d.pasta, d.final || d.video);
    const midias = h('div', { class: 'midias-proj' });
    if (mosaico) midias.appendChild(h('figure', null, h('img', { src: mosaico, alt: 'Mosaico da prévia' }), h('figcaption', null, 'Mosaico da prévia')));
    if (final) midias.appendChild(h('figure', null, h('video', { src: final, controls: true, preload: 'metadata' }), h('figcaption', null, 'Vídeo final')));
    if (!mosaico && !final) midias.appendChild(XG.vazio('Ainda sem prévia nem vídeo final.'));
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
