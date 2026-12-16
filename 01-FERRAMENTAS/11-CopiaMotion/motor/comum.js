// utilidades comuns das cópias
export const $ = (id) => document.getElementById(id);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = (k) => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const suave = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// câmera por pontos-chave [t, ...valores]; entre pontos usa ease
export function chave(K, t) {
  if (t <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], k = ease((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1], k)); }
  return K[K.length - 1].slice(1);
}

// legenda da ref.: palavra atual branca, anteriores cinza, futuras escondidas; caixa azul com alças
export function legenda(t, grupos) {
  const g = grupos.find((x) => t >= x.a && t < x.b); if (!g) return $('cap').innerHTML = '';
  let html = '';
  g.l.forEach((linha, li) => {
    html += (li ? '<br>' : '') + linha.map((w) => {
      if (t < w.t) return `<span style="visibility:hidden">${w.p}</span>`;
      const prox = g.l.flat().filter((x) => x.t <= t).pop() === w;
      const bx = w.box && t >= w.t ? `<span class="bx" style="opacity:${prog(t, w.t, .12)}"><i></i><i></i></span>` : '';
      return `<span class="${prox || w.box ? 'at' : ''}">${bx}<b>${w.p}</b></span>`;
    }).join(' ');
  });
  $('cap').innerHTML = `<div class="cap" style="top:${g.y || 318}px">${html}</div>`;
}
// monta grupos a partir de "palavra@tempo" e * = caixa azul
export function grupos(spec) {
  return spec.map(([a, b, linhas, y]) => ({ a, b, y, l: linhas.map((ln) => ln.split(' ').map((s) => { const box = s.startsWith('*'); const [p, tt] = s.replace('*', '').split('@'); return { p, t: +tt, box }; })) }));
}
