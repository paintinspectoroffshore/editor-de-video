/* X-GO Studio: núcleo (API, helpers de DOM, ícones, toast, acompanhamento de pedidos) */
(function () {
  'use strict';
  const XG = (window.XG = { telas: {}, cfg: {}, _estado: null });
  // Se abrir o index.html direto do disco, fala com o servidor local.
  XG.BASE = location.protocol === 'file:' ? 'http://127.0.0.1:4340' : '';

  /* ---------- API ---------- */
  XG.api = async function (metodo, url, corpo) {
    const op = { method: metodo, headers: {} };
    if (metodo !== 'GET') {
      // Todo POST leva os dois cabeçalhos (o servidor recusa sem eles).
      op.headers['Content-Type'] = 'application/json';
      op.headers['X-Studio'] = '1';
      op.body = JSON.stringify(corpo === undefined ? {} : corpo);
    }
    let r;
    try {
      r = await fetch(XG.BASE + url, op);
    } catch (e) {
      throw new Error('Não consegui falar com o servidor do Studio (127.0.0.1:4340). Ele está ligado?');
    }
    let j = null;
    try { j = await r.json(); } catch (e) { /* sem corpo JSON */ }
    if (!r.ok || (j && !Array.isArray(j) && j.ok === false)) {
      throw new Error((j && j.erro) || 'Erro ' + r.status + ' em ' + url);
    }
    return j;
  };
  /* Listas pesadas (estilos ~480 KB, skills, biblioteca, memória) ficam 30 s na memória: trocar de tela não rebaixa nem reprocessa.
     Qualquer POST limpa tudo (a tela sempre vê o que acabou de mudar). */
  const LEMBRA = /^\/api\/(estilos|skills|biblioteca|memoria|projetos)(\?|$)/, memo = new Map();
  XG.get = (u) => {
    if (!LEMBRA.test(u)) return XG.api('GET', u);
    const m = memo.get(u);
    if (m && Date.now() - m.t < 30000) return m.p;
    const p = XG.api('GET', u); memo.set(u, { t: Date.now(), p });
    p.catch(() => memo.delete(u));
    return p;
  };
  const _api = XG.api;
  XG.api = (metodo, url, corpo) => { if (metodo !== 'GET') memo.clear(); return _api(metodo, url, corpo); };
  /* Upload real: o arquivo vai para 07-Video-Bruto/_inbox e volta o caminho para o Claude usar */
  XG.enviarArquivo = async function (f) {
    const r = await fetch(XG.BASE + '/api/upload', { method: 'POST', body: f, headers: { 'X-Studio': '1', 'X-Nome': encodeURIComponent(f.name), 'Content-Type': 'application/octet-stream' } });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.ok === false) throw new Error(d.erro || 'falha no envio (' + r.status + ')');
    return d;
  };
  XG.post = (u, c) => XG.api('POST', u, c);

  XG.estado = async function (forcar) {
    if (!XG._estado || forcar) XG._estado = XG.get('/api/estado');
    try { return await XG._estado; } catch (e) { XG._estado = null; throw e; }
  };
  XG.carregarCfg = async function () {
    try { XG.cfg = (await XG.get('/api/config')) || {}; } catch (e) { XG.cfg = {}; }
    XG.aplicarCfg(XG.cfg);
    return XG.cfg;
  };
  /* Personalização: cor de destaque, fundo, densidade (aplicadas no painel todo na hora) */
  XG.CORES = { roxo: ['#8b5cf6', '139, 92, 246'], rosa: ['#ec4899', '236, 72, 153'], azul: ['#3b82f6', '59, 130, 246'], verde: ['#22c55e', '34, 197, 94'],
    ambar: ['#f59e0b', '245, 158, 11'], ciano: ['#06b6d4', '6, 182, 212'], vermelho: ['#ef4444', '239, 68, 68'], laranja: ['#f97316', '249, 115, 22'], grafite: ['#64748b', '100, 116, 139'] };
  /* As chaves carta_* são só do layout atual; as antigas (tema, cor…) continuam valendo no layout anterior. */
  XG.TEMAS = { cinema: 'Cinema (escuro, padrão)', grafite: 'Grafite e amarelo', noite: 'Noite azul', preto: 'Preto total e verde', claro: 'Claro', sistema: 'Igual ao Windows' };
  const escuroSO = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  XG.aplicarCfg = function (c) {
    const raiz = document.documentElement, r = raiz.style;
    const rgb = (v) => { const hex = XG.CORES[v] ? XG.CORES[v][0] : v, m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null; const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
    const lum = (p) => { const k = p.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2]; };
    // texto em cima da cor escolhida: branco ou tinta, o que der mais contraste
    const sobre = (p) => (1.05 / (lum(p) + 0.05) >= (lum(p) + 0.05) / 0.06 ? '#ffffff' : '#0c1a2e');
    const pinta = (valor, nome, comRgb, nomeSobre) => {
      const p = rgb(valor);
      if (!p) { [nome, comRgb, nomeSobre].forEach((v) => v && r.removeProperty(v)); return; }
      r.setProperty(nome, 'rgb(' + p.join(', ') + ')');
      if (comRgb) r.setProperty(comRgb, p.join(', '));
      if (nomeSobre) r.setProperty(nomeSobre, sobre(p));
    };
    pinta(c.carta_cor, '--roxo', '--roxo-rgb', '--sobre');
    pinta(c.carta_cor2, '--rosa', '--rosa-rgb', '--sobre2');
    pinta(c.carta_cc, '--cc-cor', '--cc-rgb', '--cc-sobre');
    pinta(c.carta_banner1, '--banner1', null, '--banner-txt');
    pinta(c.carta_banner2, '--banner2');
    let tema = XG.TEMAS[c.carta_tema] ? c.carta_tema : 'cinema';
    try { localStorage.setItem('xgo.carta', tema); } catch (e) { /* sem storage */ }
    if (tema === 'sistema') tema = escuroSO && !escuroSO.matches ? 'claro' : 'cinema';
    raiz.dataset.tema = tema;
    raiz.classList.toggle('compacto', c.densidade === 'compacta');
  };
  if (escuroSO && escuroSO.addEventListener) escuroSO.addEventListener('change', () => XG.aplicarCfg(XG.cfg || {}));
  /* Aviso quando um pedido termina: som curto e notificação do sistema (se ligados) */
  XG.avisarFim = function (p) {
    const c = XG.cfg || {};
    if (c.som_fim !== false) {
      try { const ac = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.12].forEach((t, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = i ? 1046 : 784; g.gain.setValueAtTime(0.08, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 0.25); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.3); }); } catch (e) { /* sem som */ }
    }
    if (c.aviso_fim !== false && 'Notification' in window && Notification.permission === 'granted') {
      try { new Notification('X-GO Studio · ' + (p.status || 'fim'), { body: (p.titulo || 'Pedido') + (p.resumo ? ' — ' + String(p.resumo).slice(0, 140) : '') }); } catch (e) { /* sem aviso */ }
    }
  };

  XG.midia = (u) => (!u ? null : /^(https?:|data:|blob:)/.test(u) ? u : XG.BASE + u);
  /* capa leve (até 480 px) de vídeo ou imagem do projeto; o que não é /midia/ volta como está */
  XG.capa = (u) => (!u ? null : /^\/midia\//.test(u) ? XG.miniatura(u) : XG.midia(u));
  XG.miniatura = (u) => (u ? XG.BASE + '/api/miniatura?u=' + encodeURIComponent(u) : null);
  /* Capa leve falhou (servidor antigo ainda aberto, arquivo estranho)? Mostra a imagem original, nunca um buraco. */
  document.addEventListener('error', (e) => {
    const el = e.target, m = el && el.tagName === 'IMG' && /\/api\/miniatura\?u=([^&]+)/.exec(el.src || '');
    const u = m && decodeURIComponent(m[1]);
    if (u && /\.(jpe?g|png|webp|gif|avif)$/i.test(u)) el.src = XG.midia(u);
  }, true);
  XG.caminhoMidia = (raiz, pasta, arq) =>
    '/midia/' + raiz + '/' + [pasta].concat(String(arq).split(/[\\/]/)).map(encodeURIComponent).join('/');

  /* Player em janela (vídeo ou imagem) */
  /* Capa temática para card sem imagem/vídeo: o TEMA do projeto escrito grande, com a cor da família do estilo. Puro CSS (leve). */
  const PALETAS = [['#fde68a', '#f59e0b', '#3b2300'], ['#bfdbfe', '#3b82f6', '#0b2559'], ['#fbcfe8', '#ec4899', '#4a0a2a'], ['#bbf7d0', '#22c55e', '#06301a'],
    ['#ddd6fe', '#8b5cf6', '#24104f'], ['#a5f3fc', '#06b6d4', '#073640'], ['#fed7aa', '#f97316', '#4a1d05'], ['#e5e7eb', '#6b7280', '#111827']];
  XG.capaTema = function (titulo, sub) {
    const t = String(titulo || '?').replace(/^\d{2}-\d{2}-\d{4}_/, '').replace(/[-_]+/g, ' ').trim();
    let n = 0; for (const c of String(sub || t)) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    const [a, b, tx] = PALETAS[n % PALETAS.length];
    const el = XG.h('div', { class: 'capa-tema' }, XG.h('i', { class: 'ct-sel' }), XG.h('strong', null, t), sub ? XG.h('small', null, sub) : null);
    el.style.setProperty('--ct-a', a); el.style.setProperty('--ct-b', b); el.style.setProperty('--ct-t', tx);
    return el;
  };
  XG.capaProjeto = function (p) {
    const h = XG.h;
    if (p.video) return h('img', { src: XG.miniatura(p.video), alt: '', loading: 'lazy', decoding: 'async' });
    if (p.slides && p.slides[0]) return h('img', { src: XG.capa(p.slides[0]), alt: '', loading: 'lazy', decoding: 'async' });
    const img = p.mosaico || (p.final && /\.(jpe?g|png|webp)$/i.test(p.final) ? p.final : null);
    if (img) return h('img', { src: XG.capa(img), alt: '', loading: 'lazy', decoding: 'async', class: 'inteira' });
    return XG.capaTema(p.slug || p.pasta, [p.tipo === 'carrosseis' ? 'Carrossel' : 'Reel', p.estilo && p.estilo !== '—' ? p.estilo : '', p.status].filter(Boolean).join(' · '));
  };
  XG.tocar = function (url, nome, imagem, largo) {
    const h = XG.h;
    const fechar = () => { ov.remove(); document.removeEventListener('keydown', esc); window.removeEventListener('hashchange', fechar); };
    const esc = (e) => { if (e.key === 'Escape') fechar(); };
    const ov = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': nome || 'Prévia', onclick: (e) => { if (e.target === ov) fechar(); } },
      h('div', { class: 'modal-caixa' + (largo ? ' largo' : '') }, h('button', { class: 'chip-x modal-x', type: 'button', 'aria-label': 'Fechar', onclick: fechar }, XG.ico('x', 16)),
        imagem ? h('img', { src: XG.midia(url), alt: nome || '' }) : h('video', { src: XG.midia(url), controls: true, autoplay: true, loop: true, playsinline: true }),
        nome ? h('div', { class: 'modal-nome' }, nome) : null));
    document.body.appendChild(ov); document.addEventListener('keydown', esc); window.addEventListener('hashchange', fechar);
    ov.querySelector('button').focus();
  };
  /* Prévia que toca ao passar o mouse (mudo) sobre a capa */
  XG.previaHover = function (caixa, video) {
    if (!video) return;
    let v = null;
    caixa.addEventListener('mouseenter', () => { if (v) return; v = XG.h('video', { src: XG.midia(video), muted: true, autoplay: true, loop: true, playsinline: true, class: 'previa-hover' }); v.muted = true; caixa.appendChild(v); });
    caixa.addEventListener('mouseleave', () => { if (v) { v.pause(); v.remove(); v = null; } });
  };
  /* Barra de seleção múltipla: devolve { barra, alternar(id, on), limpar(), ids() } */
  XG.selecao = function (rotulo, aoExcluir) {
    const h = XG.h, sel = new Set();
    const txt = h('strong', null, '');
    const excluir = h('button', { class: 'btn-mini perigo', type: 'button', onclick: async () => {
      if (!sel.size) return;
      if (!confirm('Excluir ' + sel.size + ' ' + rotulo + '? Vai para a Lixeira do Windows (dá para restaurar de lá).')) return;
      excluir.disabled = true; await aoExcluir([...sel]); excluir.disabled = false;
    } }, XG.ico('trash', 12), ' Excluir selecionados');
    const barra = h('div', { class: 'barra-selecao', hidden: true }, txt, excluir,
      h('button', { class: 'btn-mini', type: 'button', onclick: () => api.limpar() }, 'Cancelar'));
    const api = {
      barra,
      alternar(id, on) { if (on) sel.add(id); else sel.delete(id); pintar(); },
      limpar() { sel.clear(); document.querySelectorAll('.sel-caixa input:checked').forEach((i) => { i.checked = false; i.closest('.sel-item') && i.closest('.sel-item').classList.remove('marcado'); }); pintar(); },
      tem: (id) => sel.has(id),
    };
    function pintar() { barra.hidden = !sel.size; txt.textContent = sel.size + ' selecionado' + (sel.size > 1 ? 's' : ''); }
    return api;
  };
  XG.caixaSel = function (sel, id, item) {
    const i = XG.h('input', { type: 'checkbox', 'aria-label': 'Selecionar', onclick: (e) => e.stopPropagation(), onchange: () => { sel.alternar(id, i.checked); const c = item || i.closest('.sel-item'); if (c) c.classList.toggle('marcado', i.checked); } });
    return XG.h('label', { class: 'sel-caixa', onclick: (e) => e.stopPropagation() }, i);
  };

  /* ---------- DOM ---------- */
  const PROPS = ['value', 'checked', 'disabled', 'selected', 'muted', 'loop', 'hidden', 'textContent'];
  XG.h = function (tag, attrs, ...filhos) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v; // só com texto estático nosso
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else if (PROPS.includes(k)) el[k] = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    const add = (f) => {
      if (f == null || f === false) return;
      if (Array.isArray(f)) f.forEach(add);
      else el.appendChild(f.nodeType ? f : document.createTextNode(String(f)));
    };
    filhos.forEach(add);
    return el;
  };
  XG.limpar = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  XG.vazio = (txt, cls) => XG.h('div', { class: 'estado-vazio ' + (cls || '') }, txt);
  XG.erro = (e) => XG.h('div', { class: 'estado-erro', role: 'alert' }, (e && e.message) || String(e));
  XG.num = (n) => (n == null ? '—' : Number(n).toLocaleString('pt-BR'));
  XG.data = (s) => {
    if (!s) return '—';
    const d = new Date(s);
    return isNaN(d) ? String(s) : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  };
  XG.dur = (s) => (s == null ? '' : String(s).replace('.', ',') + ' s');

  /* ---------- ícones (linha, 24x24) ---------- */
  const ICO = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V5a2 2 0 0 0-2-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1V5a2 2 0 0 1 2-1z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    send: '<path d="M4 12l16-8-6 16-3-6z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M6.5 7C3.7 8.8 2 12 2 12s4 7 10 7c1.5 0 2.8-.4 4-1M10 5.1A9 9 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7-2.6"/>',
    up: '<path d="M6 14l6-6 6 6"/>',
    down: '<path d="M6 10l6 6 6-6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    line: '<path d="M4 20L20 4"/>',
    back: '<path d="M14 6l-6 6 6 6"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
    save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
    clip: '<path d="M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  };
  XG.ico = function (nome, tam) {
    const s = XG.h('span', { class: 'ico', 'aria-hidden': 'true' });
    s.innerHTML = '<svg viewBox="0 0 24 24" width="' + (tam || 18) + '" height="' + (tam || 18) +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICO[nome] || '') + '</svg>';
    return s;
  };

  /* ---------- toast ---------- */
  XG.toast = function (msg, tipo, ms) {
    const caixa = document.getElementById('toasts');
    const t = XG.h('div', { class: 'toast ' + (tipo || '') }, msg);
    caixa.appendChild(t);
    setTimeout(() => { t.classList.add('sai'); setTimeout(() => t.remove(), 400); }, ms || 5000);
  };

  /* ---------- pedidos: status e acompanhamento ---------- */
  const FIM = /conclu|pronto|erro|falh|parad|cancel|finaliz|feito|encerr|janela|aguard|interromp/i;
  XG.statusClasse = function (s) {
    s = String(s || '').toLowerCase();
    if (/erro|falh/.test(s)) return 'st-erro';
    if (/conclu|pronto|feito|finaliz/.test(s)) return 'st-ok';
    if (/parad|cancel/.test(s)) return 'st-parado';
    if (/fila|aguard|janela/.test(s)) return 'st-fila';
    return 'st-andamento';
  };
  XG.badge = (s) => XG.h('span', { class: 'badge-st ' + XG.statusClasse(s) }, s || '—');
  XG.logTexto = (l) => (Array.isArray(l) ? l.join('\n') : l || '');
  // Mensagens que chegam em inglês (Claude Code, ElevenLabs...) viram PT-BR na tela.
  const PT = [[/Not logged in\s*·?\s*Please run \/login/gi, 'Sem login no Claude Code: clique em Conectar com o Claude'], [/Not logged in/gi, 'Sem login'],
    [/Please run \/login/gi, 'faça o login'], [/\bRunning\b/g, 'Rodando'], [/\bCompleted\b/g, 'Concluído'], [/\bcancell?ed\b/gi, 'cancelado'],
    [/\bTimed? ?out\b/gi, 'tempo esgotado'], [/\bPermission denied\b/gi, 'permissão negada'], [/\bNo such file or directory\b/gi, 'arquivo não encontrado'],
    [/\bWarning\b/g, 'Aviso'], [/\bsuccess\b/g, 'sucesso']];
  XG.pt = (s) => PT.reduce((t, [re, v]) => t.replace(re, v), String(s == null ? '' : s));
  const ABA_PT = { chat: 'conversa', reels: 'reels', motion: 'animação', video: 'vídeo', piloto: 'piloto', atlas: 'atlas 3D', carrossel: 'carrossel', imagem: 'imagem',
    website: 'site', apresentacao: 'apresentação', edicao: 'edição', lut: 'cor', teste: 'teste', studio: 'studio' };
  XG.abaPt = (a) => ABA_PT[a] || a;
  const PLANOS = { free: 'Grátis', starter: 'Starter', creator: 'Creator', pro: 'Pro', scale: 'Scale', business: 'Business' };
  XG.planoPt = (p) => (p ? PLANOS[String(p).toLowerCase()] || p : p);
  XG.idPedido = function (r) {
    if (!r) return null;
    const p = r.pedido != null ? r.pedido : r.id;
    return p && typeof p === 'object' ? p.id : p;
  };

  // Mostra status + log ao vivo de um pedido dentro de `host`; para sozinho quando termina ou sai da tela.
  XG.acompanhar = function (id, host, aoFinalizar) {
    XG.limpar(host);
    const estado = XG.h('span', { class: 'badge-st st-andamento' }, 'enviando…');
    const parar = XG.h('button', { class: 'btn-mini', type: 'button' }, 'Parar');
    const abrir = XG.h('button', { class: 'btn-mini roxo', type: 'button', hidden: true }, 'Abrir projeto');
    const log = XG.h('pre', { class: 'log' }, 'Aguardando o início…');
    host.appendChild(XG.h('div', { class: 'prog-topo' },
      XG.h('strong', null, 'Pedido ' + id), estado, XG.h('span', { class: 'esp' }), parar, abrir));
    host.appendChild(log);
    parar.addEventListener('click', async () => {
      try { await XG.post('/api/pedidos/' + encodeURIComponent(id) + '/parar'); XG.toast('Pedido parado.'); } catch (e) { XG.toast(e.message, 'erro'); }
    });
    const ini = Date.now();
    let ultimo = '';
    async function ciclo() {
      if (!host.isConnected || Date.now() - ini > 40 * 60 * 1000) return;
      let fim = false;
      try {
        const p = await XG.get('/api/pedidos/' + encodeURIComponent(id));
        estado.className = 'badge-st ' + XG.statusClasse(p.status);
        estado.textContent = p.status || '—';
        const t = XG.logTexto(p.log) || '(sem saída ainda)';
        if (t !== ultimo) {
          const perto = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
          log.textContent = t; ultimo = t;
          if (perto) log.scrollTop = log.scrollHeight;
        }
        if (p.pasta) {
          abrir.hidden = false;
          abrir.onclick = () => XG.post('/api/abrir', { caminho: p.pasta }).catch((e) => XG.toast(e.message, 'erro'));
        }
        fim = FIM.test(p.status || '');
        parar.hidden = fim;
        if (fim) XG.avisarFim(p);
        if (fim && aoFinalizar) aoFinalizar(p);
      } catch (e) {
        log.textContent = e.message;
      }
      if (!fim) setTimeout(ciclo, 2000);
    }
    ciclo();
  };

  // Copia texto para a área de transferência (com plano B).
  XG.copiar = async function (txt) {
    try { await navigator.clipboard.writeText(txt); }
    catch (e) {
      const t = XG.h('textarea', { style: { position: 'fixed', opacity: '0' } });
      t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }
  };

  // Cabeçalho padrão de tela.
  XG.titulo = (t, sub) => XG.h('div', { class: 'tela-titulo' }, XG.h('h1', null, t), sub ? XG.h('p', null, sub) : null);
})();
