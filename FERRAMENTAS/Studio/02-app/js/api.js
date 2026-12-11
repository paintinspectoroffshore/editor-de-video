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
  XG.get = (u) => XG.api('GET', u);
  XG.post = (u, c) => XG.api('POST', u, c);

  XG.estado = async function (forcar) {
    if (!XG._estado || forcar) XG._estado = XG.get('/api/estado');
    try { return await XG._estado; } catch (e) { XG._estado = null; throw e; }
  };
  XG.carregarCfg = async function () {
    try { XG.cfg = (await XG.get('/api/config')) || {}; } catch (e) { XG.cfg = {}; }
    return XG.cfg;
  };

  XG.midia = (u) => (!u ? null : /^(https?:|data:|blob:)/.test(u) ? u : XG.BASE + u);
  XG.miniatura = (u) => (u ? XG.BASE + '/api/miniatura?u=' + encodeURIComponent(u) : null);
  XG.caminhoMidia = (raiz, pasta, arq) =>
    '/midia/' + raiz + '/' + [pasta].concat(String(arq).split(/[\\/]/)).map(encodeURIComponent).join('/');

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
