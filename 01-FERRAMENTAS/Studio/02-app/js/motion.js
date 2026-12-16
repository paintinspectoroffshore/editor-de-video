/* Studio › Motion: herói com estrelas, caixa de prompt, passos e galeria de estilos (reaproveitado por Vídeo e Carrossel) */
(function () {
  'use strict';
  const { h } = XG;

  const MODELO_REF = 'Recrie em three.js (skill motion-3d-por-referencia) um motion a partir da minha referência.\n\n' +
    'Referência: [COLE O LINK OU ANEXE O VÍDEO/IMAGEM]\nTema: [SEU TEMA]\nTextos na tela: [FRASES EM PT-BR]\nCores: [PALETA OU "IGUAL À REFERÊNCIA"]\n' +
    'Formato: [9:16, 4:5 ou 16:9]\n\nMeça câmera, luz, cor e movimento da referência e entregue um MP4 com o mesmo sistema de design.';

  /* ---------- estrelas caindo (leve; pausa com a aba oculta) ---------- */
  function estrelas(canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, hh = 0, itens = [];
    function ajustar() {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, r.width); hh = canvas.height = Math.max(1, r.height);
    }
    function novo(topo) {
      return { x: Math.random() * w, y: topo ? -10 : Math.random() * hh, v: 0.3 + Math.random() * 0.9, r: 0.8 + Math.random() * 2.2, t: Math.random() < 0.3 ? 1 : 0, rot: Math.random() * 6 };
    }
    ajustar();
    itens = Array.from({ length: 34 }, () => novo(false));
    function quadro() {
      if (!canvas.isConnected) return;
      if (!document.hidden && canvas.getBoundingClientRect().bottom > 0) {
        ctx.clearRect(0, 0, w, hh);
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        for (const s of itens) {
          s.y += s.v; s.rot += 0.01;
          if (s.y > hh + 10) Object.assign(s, novo(true));
          if (s.t) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.fillRect(-s.r * 1.5, -s.r, s.r * 3, s.r * 2); ctx.restore(); }
          else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.3); ctx.fill(); }
        }
      }
      requestAnimationFrame(quadro);
    }
    window.addEventListener('resize', ajustar);
    requestAnimationFrame(quadro);
  }

  /* ---------- galeria ---------- */
  const seloClasse = (s) => {
    s = String(s || '').toLowerCase();
    if (s === '3d') return 'selo-3d';
    if (s.includes('estúdio') || s.includes('estudio')) return 'selo-estudio';
    if (s === 'seu' || s.includes('meu')) return 'selo-seu';
    if (s.includes('opuscar')) return 'selo-opuscar';
    return 'selo-outro';
  };

  function cartao(it, onAcao) {
    const poster = it.poster || (it.video && /\/midia\/prontos\//.test(it.video) ? XG.miniatura(it.video) : null);
    const sigla = (it.nome || '?').split(/\s+/).map((p) => p[0]).join('').slice(0, 3).toUpperCase();
    let midia, video = null;
    if (it.video) {
      // capa leve e preguiçosa; o <video> só nasce quando o mouse passa
      video = true;
      midia = poster ? h('img', { src: XG.capa(poster), alt: it.nome, loading: 'lazy', decoding: 'async' }) : h('div', { class: 'ph' }, sigla);
    } else if (poster) midia = h('img', { src: XG.capa(poster), alt: it.nome, loading: 'lazy', decoding: 'async' });
    else midia = h('div', { class: 'ph' }, sigla);

    const btn = (rot, tip, modo) => h('button', { class: 'acao-hover', type: 'button', title: tip, 'data-tip': tip, onclick: (e) => { e.stopPropagation(); onAcao(modo, it); } }, rot);
    const acoes = h('div', { class: 'acoes-hover' },
      btn('✦ Referência + perguntas', 'Põe este motion na caixa e você só diz o seu tema: o estúdio pergunta o essencial e preenche as lacunas deste estilo por você.', 'perguntas'),
      btn('▤ Referência + prompt', 'Põe este motion e o prompt completo na caixa, com lacunas entre colchetes para você trocar pelo seu tema.', 'prompt'),
      btn('+ Usar como referência', 'Só coloca o motion como referência; a caixa fica vazia para você escrever o tema.', 'referencia'));
    if (it.previa_imgs && it.previa_imgs.length && XG.previaCarrossel) {
      acoes.appendChild(h('button', { class: 'acao-hover leve', type: 'button', title: 'Abre os slides reais do carrossel de exemplo.', onclick: (e) => { e.stopPropagation(); XG.previaCarrossel(it, () => onAcao('prompt', it)); } }, 'Ver exemplo'));
    }
    if (it.comando && it.grupo !== '3d') {
      acoes.appendChild(h('button', { class: 'acao-hover leve', type: 'button', title: 'Cria a pasta do projeto com o comando de custo zero deste estilo.', onclick: async (e) => {
        e.stopPropagation();
        const slug = window.prompt('Nome curto da pasta (slug), ex.: meu-video:');
        if (!slug) return;
        try {
          const r = await XG.post('/api/projeto/novo', { estilo_id: it.id, slug: slug.trim() });
          if (r.ok === false || !r.pasta) XG.toast('Não criou: ' + (r.saida || r.erro || 'veja o log').slice(-200), 'erro', 9000);
          else XG.toast('Pasta criada: ' + (r.tipo === 'carrosseis' ? '05-Carrosseis/' : '04-Projetos/') + r.pasta, 'ok', 8000);
        } catch (err) { XG.toast(err.message, 'erro', 8000); }
      } }, 'Criar pasta'));
    }
    const card = h('article', { class: 'cartao-estilo', tabindex: 0 },
      h('div', { class: 'cartao-midia' }, midia, acoes),
      h('div', { class: 'cartao-info' },
        h('div', { class: 'cartao-linha' }, h('strong', null, it.nome), h('span', { class: 'selo ' + seloClasse(it.selo) }, it.selo || it.grupo || ''), h('span', { class: 'esp' }), it.n_provas ? h('span', { class: 'selo-prova', title: 'Vídeos finais reais feitos neste estilo' }, '✓ ' + it.n_provas + (it.n_provas > 1 ? ' vídeos' : ' vídeo')) : null, h('span', { class: 'num' }, it.numero != null ? String(it.numero).padStart(2, '0') : '')),
        h('small', { title: it.bom_para || it.descricao || '' }, [it.familia, it.tipo || it.formato, it.duracao_s != null ? XG.dur(it.duracao_s) : ''].filter(Boolean).join(' · ')),
        it.motor_nome ? h('small', { class: 'cartao-motor', title: 'Motor que gera este estilo (ficha em 04-estilos/motores.json)' }, '⚙ ' + it.motor_nome) : null));
    // card inteiro clicável: abre o exemplo (slides do carrossel, vídeo ou imagem) em tela grande
    const abrirExemplo = () => {
      if (it.previa_imgs && it.previa_imgs.length && XG.previaCarrossel) XG.previaCarrossel(it, () => onAcao('prompt', it));
      else if (it.video) XG.tocar(XG.midia(it.video), it.nome);
      else if (poster) XG.tocar(XG.midia(poster), it.nome, true);
      else onAcao('perguntas', it);
    };
    card.classList.add('clicavel');
    card.addEventListener('click', (e) => { if (!e.target.closest('button')) abrirExemplo(); });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === card) abrirExemplo(); });
    if (video) {
      /* só 1 vídeo carregado por vez: ao sair, pausa e LIBERA o arquivo (src vazio) */
      let v = null;
      const tocar = () => {
        if (v && v.isConnected) return;
        if (XG._vidAtivo) soltar(XG._vidAtivo);
        v = h('video', { loop: true, playsinline: true, class: 'sobre-capa' }); v.muted = true; v.src = XG.midia(it.video);
        v.addEventListener('playing', () => v && v.classList.add('tocando'));
        XG._vidAtivo = v; midia.after(v); v.play().catch(() => {});
      };
      const soltar = (x) => { if (!x) return; x.pause(); x.removeAttribute('src'); x.load(); x.remove(); if (XG._vidAtivo === x) XG._vidAtivo = null; };
      card.addEventListener('mouseenter', tocar);
      card.addEventListener('mouseleave', () => { soltar(v); v = null; });
      card.addEventListener('focusin', tocar);
      card.addEventListener('focusout', () => { soltar(v); v = null; });
    }
    return card;
  }

  // cfg: {abas:[{id,rotulo,grupo,filtro,fixo}], explicacao:{id:texto}, faixa3d, onAcao}
  XG.galeria = function (cfg) {
    const cache = {};
    const estadoUi = { aba: cfg.abas[0].id, familia: '', busca: '', cat: null };
    const barra = h('div', { class: 'gal-abas', role: 'tablist' });
    const filtros = h('div', { class: 'gal-filtros' });
    const texto = h('p', { class: 'gal-expl' });
    const faixa = h('div', { class: 'faixa-3d' });
    const grade = h('div', { class: 'grade-estilos' });
    const raiz = h('section', { class: 'galeria' }, barra, texto, faixa, grade);
    const selFam = h('select', { 'aria-label': 'Família', onchange: () => { estadoUi.familia = selFam.value; pintar(); } }, h('option', { value: '' }, 'Todas as famílias'));
    const busca = h('input', { type: 'search', placeholder: 'Buscar estilo', 'aria-label': 'Buscar estilo', oninput: () => { estadoUi.busca = busca.value.toLowerCase(); pintar(); } });
    filtros.appendChild(selFam); filtros.appendChild(h('span', { class: 'busca' }, XG.ico('search', 14), busca));

    const contagens = {};
    function pintarAbas() {
      XG.limpar(barra);
      cfg.abas.forEach((a) => {
        const n = a.id in contagens ? contagens[a.id] : null;
        barra.appendChild(h('button', { type: 'button', role: 'tab', class: 'gal-aba' + (estadoUi.aba === a.id ? ' ativa' : ''), 'aria-selected': estadoUi.aba === a.id ? 'true' : 'false',
          onclick: () => { estadoUi.aba = a.id; estadoUi.cat = null; estadoUi.familia = ''; selFam.value = ''; pintarAbas(); carregar(); } },
          a.rotulo, n != null ? h('span', { class: 'cont' }, String(n)) : null));
      });
      barra.appendChild(h('button', { type: 'button', class: 'gal-aba fraca', onclick: () => {
        XG.toast('Extensões são skills extras do Claude Code. Veja e use as instaladas na tela Skills.');
        location.hash = '#skills';
      } }, 'Extensões'));
      barra.appendChild(h('span', { class: 'esp' }));
      barra.appendChild(filtros);
    }

    async function carregar() {
      const a = cfg.abas.find((x) => x.id === estadoUi.aba);
      texto.textContent = (cfg.explicacao && cfg.explicacao[a.id]) || '';
      texto.hidden = !texto.textContent;
      faixa.hidden = !(cfg.faixa3d && a.id === '3d');
      XG.limpar(grade); grade.appendChild(XG.vazio('Carregando estilos…'));
      try {
        if (!cache[a.id]) cache[a.id] = (await XG.get('/api/estilos?grupo=' + a.grupo + (XG.cfg && XG.cfg.so_validados === false ? '&todos=1' : ''))).filter(a.filtro || (() => true));
        contagens[a.id] = cache[a.id].length;
        pintarAbas();
        const fams = Array.from(new Set(cache[a.id].map((i) => i.familia).filter(Boolean))).sort();
        XG.limpar(selFam); selFam.appendChild(h('option', { value: '' }, 'Todas as famílias'));
        fams.forEach((f) => selFam.appendChild(h('option', { value: f }, f)));
        pintar();
      } catch (e) { XG.limpar(grade); grade.appendChild(XG.erro(e)); }
    }
    function pintar() {
      const lista = (cache[estadoUi.aba] || []).filter((i) =>
        (!estadoUi.familia || i.familia === estadoUi.familia) &&
        (!estadoUi.busca || [i.nome, i.familia, i.descricao, i.bom_para].join(' ').toLowerCase().includes(estadoUi.busca)));
      XG.limpar(grade);
      if (!lista.length) { grade.appendChild(XG.vazio('Nenhum estilo encontrado aqui.')); return; }
      // sem busca nem família: fileiras por uso; com filtro (ou "ver todos"), grade
      const grupos = !estadoUi.familia && !estadoUi.busca && !estadoUi.cat ? XG.prateleiras(lista) : [];
      grade.classList.toggle('em-filas', grupos.length > 1);
      if (grupos.length > 1) { grupos.forEach(([t, its]) => grade.appendChild(XG.fila(t, its.slice(0, 14).map((i) => cartao(i, cfg.onAcao)), { total: its.length, verTodos: its.length > 4 ? () => { estadoUi.cat = t; pintar(); raiz.scrollIntoView({ block: 'start' }); scrollBy(0, -80); } : null }))); return; }
      if (estadoUi.cat) grade.appendChild(h('div', { class: 'fila-topo', style: { gridColumn: '1 / -1' } }, h('h2', null, estadoUi.cat), h('button', { type: 'button', class: 'link', onclick: () => { estadoUi.cat = null; pintar(); } }, 'Voltar às categorias')));
      lista.filter((i) => !estadoUi.cat || XG.prateleira(i) === estadoUi.cat).forEach((i) => grade.appendChild(cartao(i, cfg.onAcao)));
    }
    if (cfg.faixa3d) {
      faixa.appendChild(h('span', null, h('strong', null, 'Tem a sua própria referência, ou quer criar do zero? '),
        'Use o 3D sem escolher um estilo: solte um vídeo, uma imagem ou um link na caixa, ou só descreva a ideia.'));
      faixa.appendChild(h('button', { class: 'btn-fantasma', type: 'button', onclick: () => cfg.onAcao('modelar') }, '+ Usar o 3D com a minha referência'));
    }
    // contagens iniciais vindas do estado (sem inventar: só se vierem)
    XG.estado().then((e) => {
      const c = (e && e.contagens) || {};
      cfg.abas.forEach((a) => { if (a.contagem && c[a.contagem] != null && !(a.id in contagens)) contagens[a.id] = c[a.contagem]; });
      pintarAbas();
    }).catch(() => {});
    pintarAbas(); carregar();
    return raiz;
  };

  /* ---------- tela de estúdio por estilos ---------- */
  // cfg: {aba, titulo1, titulo2, placeholder, abas, explicacao, faixa3d, selo, mostrarModelar, passos}
  XG.estudioEstilos = function (host, cfg) {
    const canvas = h('canvas', { class: 'estrelas', 'aria-hidden': 'true' });
    const selo = h('div', { class: 'selo-hero' }, h('i', { class: 'ponto-ok' }), ' ' + (cfg.selo || 'Biblioteca de motion'));
    const passo = (n, t) => h('span', { class: 'passo' }, h('i', null, String(n)), t);
    const p1 = passo(1, 'Escolha um estilo'), p2 = passo(2, 'Descreva a ideia'), p3 = passo(3, 'Adicione seu logo ou uma referência');
    const modelar = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => caixa.definirTexto(MODELO_REF) }, XG.ico('sparkle', 13), ' Modelar uma referência');
    const passos = h('div', { class: 'passos' }, p1, p2, p3, cfg.mostrarModelar === false ? null : h('span', { class: 'ou' }, 'ou'), cfg.mostrarModelar === false ? null : modelar);

    function marcarPassos(c) {
      const feito = [!!c.ref(), !!c.texto().trim(), c.anexos().length > 0 || /https?:\/\//.test(c.texto())];
      const atual = feito.findIndex((f) => !f);
      [p1, p2, p3].forEach((p, i) => { p.className = 'passo' + (feito[i] ? ' feito' : '') + (i === atual ? ' atual' : ''); });
    }
    const caixa = XG.caixaPrompt({ aba: cfg.aba, placeholder: cfg.placeholder, onChange: marcarPassos, duracao: cfg.duracao });

    async function onAcao(modo, it) {
      if (modo === 'modelar') { caixa.definirRef(null); caixa.definirTexto(MODELO_REF); caixa.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); caixa.focar(); return; }
      try {
        const d = await XG.get('/api/estilo/' + encodeURIComponent(it.id));
        const p = d.prompts || {};
        caixa.definirRef(Object.assign({}, it, d), modo);
        if (modo === 'perguntas') caixa.definirTexto(p.perguntas || '');
        else if (modo === 'prompt') caixa.definirTexto(p.prompt || '');
        else caixa.definirTexto('');
        caixa.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        caixa.focar();
        XG.toast(d.nome + ' é a referência e o prompt está na caixa: troque o que está entre colchetes pelo seu tema (Tab pula para a próxima lacuna).', 'ok', 7000);
      } catch (e) { XG.toast(e.message, 'erro', 7000); }
    }

    const gal = XG.galeria({ abas: cfg.abas, explicacao: cfg.explicacao, faixa3d: cfg.faixa3d, onAcao });
    const hero = h('div', { class: 'hero-motion' }, canvas,
      h('div', { class: 'hero-txt' }, selo, h('h1', null, cfg.titulo1, h('br'), h('span', { class: 'grad-rosa' }, cfg.titulo2))));
    host.appendChild(hero); host.appendChild(caixa.el); host.appendChild(passos); host.appendChild(gal);
    marcarPassos(caixa);
    requestAnimationFrame(() => estrelas(canvas));
    if (cfg.selo === undefined || /Biblioteca/.test(cfg.selo)) {
      XG.estado().then((e) => {
        const n = e.contagens && (e.contagens.estilos != null ? e.contagens.estilos : null);
        if (n != null) selo.lastChild.textContent = ' Biblioteca de motion · ' + n + ' estilos vivos';
      }).catch(() => {});
    }
  };

  XG.telas.motion = {
    render(host) {
      XG.estudioEstilos(host, {
        aba: 'motion', titulo1: 'Animação', titulo2: 'catálogo completo', selo: 'Biblioteca de motion',
        abas: [
          { id: '3d', rotulo: '3D · Atlas', grupo: '3d', contagem: 'atlas' },
          { id: 'estilos', rotulo: 'Estilos', grupo: 'estilos', contagem: 'estilos' },
          { id: 'inspiracao', rotulo: 'Inspiração', grupo: 'inspiracao', contagem: 'inspiracao' },
          { id: 'meus', rotulo: 'Meus motions', grupo: 'meus' },
        ],
        explicacao: {
          '3d': 'Motions 3D aprovados, feitos só com código (three.js). Escolha um como ponto de partida e diga o seu tema na caixa: do exemplo ficam o estilo, a técnica e o ritmo; o tema, os textos e as cores são seus. Vem da skill Motion 3D por referência.',
          inspiracao: 'Referências de estudo: inspire-se no visual e no ritmo, sem copiar.',
          meus: 'Os motions que você já criou aqui.',
        },
        faixa3d: true,
      });
    },
  };
})();
