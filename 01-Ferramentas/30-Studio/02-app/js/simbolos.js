/* Símbolos: teclas iluminadas com a marca de cada app (XG.app) e ícones de função por cor de área (XG.func). Tudo vetor, sem arquivo externo. */
(function () {
  'use strict';
  const raios = Array.from({ length: 12 }, (_, i) => {
    const r = [10.6, 9.4, 10.2, 9, 10.6, 9.6, 10.3, 9.1, 10.5, 9.5, 10.1, 9.2][i];
    return '<path d="M-.42 -1 L-.95 -' + (r - .5) + ' Q0 -' + (r + .7) + ' .95 -' + (r - .5) + ' L.42 -1z" transform="rotate(' + (i * 30 + (i % 2 ? 3 : -2)) + ')"/>';
  }).join('');
  // [cor clara, cor escura, desenho do símbolo (24x24, branco)]
  const APPS = {
    claude: ['#e88a66', '#b9532f', '<g transform="translate(12 12)">' + raios + '</g>'],
    elevenlabs: ['#4a4d57', '#17181d', '<rect x="6.6" y="3.5" width="3.7" height="17" rx=".5"/><rect x="13.7" y="3.5" width="3.7" height="17" rx=".5"/>'],
    codex: ['#26b592', '#0b6f58', '<path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.815 3.354-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>'],
    youtube: ['#ff4a4a', '#c40f17', '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"/>'],
    instagram: ['#f9b04b', '#7a2fc4', '<g fill="none" stroke="#fff" stroke-width="2.1"><rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6"/><circle cx="12" cy="12" r="4.5"/></g><circle cx="17.4" cy="6.6" r="1.35"/>', 'linear-gradient(40deg, #fdc24f 4%, #f0643c 32%, #d42f7d 60%, #7434c9 96%)', '#d8407f'],
    tiktok: ['#33363f', '#08090b', '<g id="t"><path fill="#25f4ee" transform="translate(-1 -.7)" d="TT"/><path fill="#fe2c55" transform="translate(1 .7)" d="TT"/><path d="TT"/></g>'.replace(/TT/g, 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z').replace(' id="t"', ''), null, '#25c9d0'],
    linkedin: ['#2f8fe6', '#0a569f', '<circle cx="5" cy="4.9" r="2.4"/><rect x="2.9" y="8.9" width="4.2" height="12.6" rx=".4"/><path d="M9.7 8.9h4v1.8c.7-1.2 2.1-2.1 4-2.1 3.6 0 4.6 2.3 4.6 5.6v7.3h-4.2v-6.6c0-1.6-.3-2.8-1.9-2.8-1.7 0-2.3 1.3-2.3 2.8v6.6H9.7z"/>'],
    hermes: ['#8b7cf6', '#4631b8', '<path d="M2.5 11.2 21.5 3l-4.2 18-5.6-5.2-3.2 3.4-.5-5.6L17 7.2 6.6 12.8z"/>'],
    telegram: ['#4bb9ee', '#1479b5', '<path d="M2 11.6 21.6 3.9 18.4 20l-6-4.4-3 3-.6-5.3 8.7-7.4-10.6 6.8z"/>'],
    composio: ['#5d6b80', '#27303d', '<g fill="none" stroke="#fff" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M9 6h6M7.4 8.6l3.2 6.8M16.6 8.6l-3.2 6.8"/></g>'],
  };
  /* Tecla do app. op: {tam, parado (sem pulso)}. O pulso só mexe em opacidade e escala (leve para a placa de vídeo). */
  XG.app = function (id, op) {
    op = op || {}; const a = APPS[String(id || '').toLowerCase()]; if (!a) return null;
    const s = XG.h('span', { class: 'app-tecla' + (op.parado ? ' parado' : ''), 'aria-hidden': 'true' });
    s.style.setProperty('--a1', a[0]); s.style.setProperty('--a2', a[1]); s.style.setProperty('--halo', a[4] || a[0]);
    if (a[3]) s.style.setProperty('--fundo', a[3]);
    if (op.tam) s.style.setProperty('--t', op.tam + 'px');
    s.style.setProperty('--atraso', (-(Object.keys(APPS).indexOf(String(id).toLowerCase()) * .43)).toFixed(2) + 's');
    s.innerHTML = '<i><svg viewBox="0 0 24 24" fill="#fff">' + a[2] + '</svg></i>';
    return s;
  };
  XG.func = (ico, area, tam) => XG.h('span', { class: 'func func-' + area, 'aria-hidden': 'true' }, XG.ico(ico, tam || 20));
})();
