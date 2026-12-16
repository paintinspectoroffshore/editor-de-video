/* Vitrine: fileiras por categoria com rolagem lateral, usadas no Atlas, nas galerias de estilo e na Visão geral. */
(function () {
  'use strict';
  const { h } = XG;

  /* Em que fileira cada estilo entra: pelo uso, não pela origem técnica. A ordem desta lista é a ordem na tela. */
  const ORDEM = ['Contar uma história', 'Explicar e ensinar', 'Mostrar dados e números', 'Apresentar um produto', 'Títulos e vinhetas', 'Quadro branco', 'Cinema e documentário', 'Por dentro das coisas',
    'Desenho e ilustração', 'Massinha, anime e retrô', 'Peças de estúdio', 'Estilos de filme', 'Colagem e papel', 'Carrosséis', 'Blocos prontos', 'Mais estilos'];
  const POR_TIPO = { 'História': 0, 'Explicação': 1, Explicativo: 1, 'Passo a passo': 1, Dado: 2, Produto: 3, 'Promo de produto': 3, 'Transformação': 3 };
  const POR_SIGLA = { AN: 8, AS: 8, AD: 8, MF: 9, CV: 10, CM: 10, SM: 10, MC: 7, MS: 7, DE: 7, TS: 6, CF: 6, DC: 6, VB: 12, HF: 14, OM: 10, RS: 12, RV: 6, BP: 8, BF: 8, IM: 2, PR: 12, PD: 12, PX: 6 };
  const POR_ID = { 'RS-01': 3, 'RS-02': 0, 'RS-05': 6, 'RV-02': 4, 'PD-04': 2, 'OP-92': 6, 'OP-98': 6, 'OP-86': 6, 'OP-46': 7, 'OP-82': 3 };  // quando a sigla não basta
  XG.prateleira = function (it) {
    if (it.grupo === '3d') return ORDEM[it.tipo in POR_TIPO ? POR_TIPO[it.tipo] : 4];
    if (it.grupo === 'inspiracao' || it.grupo === 'meus') return null;
    if (String(it.formato || '').startsWith('4:5') && !/^(AS|CV|MC|TS|AN)-/.test(it.id)) return ORDEM[13];
    if (it.id in POR_ID) return ORDEM[POR_ID[it.id]];
    const s = /^([A-Z]{2})-/.exec(String(it.id)); if (s && s[1] in POR_SIGLA) return ORDEM[POR_SIGLA[s[1]]];
    if (it.selo === 'Opuscar') return ORDEM[11];
    if (/quadro/i.test(it.familia || '')) return ORDEM[5];
    if (/colagem|papel/i.test(it.familia || '')) return ORDEM[12];
    return ORDEM[15];
  };
  /* [[título, itens]] na ordem fixa; itens sem categoria viram uma fileira só */
  XG.prateleiras = function (itens, item, sobra) {
    const m = new Map();
    itens.forEach((x) => { const t = XG.prateleira(item ? item(x) : x) || sobra || 'Todos'; if (!m.has(t)) m.set(t, []); m.get(t).push(x); });
    const pos = (t) => { const i = ORDEM.indexOf(t); return i < 0 ? 99 : i; };
    return [...m].sort((a, b) => pos(a[0]) - pos(b[0]));
  };

  /* op: {total, verTodos(), alta (cartões em pé)} */
  XG.fila = function (titulo, cartoes, op) {
    op = op || {};
    const pista = h('div', { class: 'fila-pista' }, cartoes);
    if (op.verTodos && op.total > cartoes.length) pista.appendChild(h('button', { type: 'button', class: 'fila-mais', onclick: op.verTodos }, h('b', null, '+' + (op.total - cartoes.length)), 'Ver todos'));
    const rolar = (d) => pista.scrollBy({ left: d * pista.clientWidth * .85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const ant = h('button', { type: 'button', class: 'fila-seta ant', 'aria-label': 'Voltar em ' + titulo, onclick: () => rolar(-1) }, XG.ico('back', 22));
    const prox = h('button', { type: 'button', class: 'fila-seta prox', 'aria-label': 'Avançar em ' + titulo, onclick: () => rolar(1) }, XG.ico('back', 22));
    const ver = () => { ant.hidden = pista.scrollLeft < 8; prox.hidden = pista.scrollLeft + pista.clientWidth > pista.scrollWidth - 8; };
    pista.addEventListener('scroll', ver, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(ver).observe(pista); else setTimeout(ver, 300);
    return h('section', { class: 'fila' + (op.alta ? ' alta' : ''), 'aria-label': titulo },
      h('div', { class: 'fila-topo' }, h('h2', null, titulo), h('small', null, String(op.total != null ? op.total : cartoes.length)), op.extra || null,
        op.verTodos ? h('button', { type: 'button', class: 'link', onclick: op.verTodos }, 'Ver todos') : null),
      h('div', { class: 'fila-janela' }, ant, pista, prox));
  };

  /* Cartão de vídeo: pôster parado; toca ao passar o mouse ou focar, um por vez. op: {nome, sub, poster, video, foco, aoClicar, id} */
  let ativo = null;
  const soltar = (v) => { if (!v) return; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); if (ativo === v) ativo = null; };
  XG.cartaz = function (op) {
    let v = null;  // o <video> só nasce quando o mouse para em cima (centenas de players parados pesavam a tela)
    const img = op.poster ? h('img', { src: op.poster, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', { class: 'cartaz-sem' }, op.nome);
    if (op.foco && op.poster) img.style.objectPosition = '50% ' + op.foco;
    const tela = h('span', { class: 'cartaz-tela' }, img);
    const criar = () => { const n = h('video', { loop: true, playsinline: true, tabindex: -1, 'aria-hidden': 'true' }); n.muted = true; if (op.foco) n.style.objectPosition = '50% ' + op.foco;
      n.addEventListener('playing', () => n.classList.add('tocando')); tela.appendChild(n); return n; };
    const b = h('button', { type: 'button', class: 'cartaz', 'data-id': op.id || null, title: op.nome + (op.sub ? ' · ' + op.sub : ''), onclick: op.aoClicar },
      tela, h('span', { class: 'cartaz-txt' }, h('b', null, op.nome), op.sub ? h('small', null, op.sub) : null));
    let t = null;
    const ir = () => { if (!op.video || (XG.cfg && XG.cfg.autoplay === false)) return; clearTimeout(t); t = setTimeout(() => { if (ativo) soltar(ativo); ativo = v = criar(); v.src = op.video; v.play().catch(() => {}); }, 180); };
    const fim = () => { clearTimeout(t); soltar(v); v = null; };
    b.addEventListener('mouseenter', ir); b.addEventListener('mouseleave', fim); b.addEventListener('focus', ir); b.addEventListener('blur', fim);
    return b;
  };
})();
