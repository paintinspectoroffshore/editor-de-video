// Tempo e acaso determinísticos. Nada aqui guarda estado: tudo é função de t.
export const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, p) => a + (b - a) * p;
export const prog = (t, ini, dur) => lim((t - ini) / Math.max(1e-6, dur));
export const ease = {
  linear: p => p,
  saiForte: p => 1 - Math.pow(1 - p, 4),
  sai: p => 1 - Math.pow(1 - p, 2.4),
  entra: p => p * p * p,
  entraSai: p => (p < .5 ? 8 * p ** 4 : 1 - Math.pow(-2 * p + 2, 4) / 2),
  entraSaiSuave: p => p * p * (3 - 2 * p),
};
export const E = (t, ini, dur, e = 'saiForte') => ease[e](prog(t, ini, dur));
// aparece em [a, a+ea] e some em [b, b+eb]
export const janela = (t, a, b, ea = .15, eb = .15) => Math.min(prog(t, a, ea), 1 - prog(t, b, eb));
export function acaso(semente = 1) {
  let s = semente >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let r = Math.imul(s ^ (s >>> 15), 1 | s); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}
const H = (x, y, z) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export function ruido(x, y, z = 0) { // valor suave 0..1
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = v => v * v * (3 - 2 * v), u = f(x - X), v = f(y - Y), w = f(z - Z);
  const c = k => mix(mix(H(X, Y, Z + k), H(X + 1, Y, Z + k), u), mix(H(X, Y + 1, Z + k), H(X + 1, Y + 1, Z + k), u), v);
  return mix(c(0), c(1), w);
}
export const fbm = (x, y, z = 0, n = 4) => { let s = 0, a = .5, k = 0; for (let i = 0; i < n; i++) { s += a * ruido(x, y, z); k += a; x *= 2.03; y *= 2.03; z *= 2.03; a *= .5; } return s / k; };
// interpola pontos-chave [[t, {a, b}], [t, {a, b}, 'ease'], ...]
export function chave(pts, t, e = 'entraSai') {
  if (t <= pts[0][0]) return { ...pts[0][1] };
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) {
    const [t0, a] = pts[i - 1], [t1, b, ee] = pts[i], p = ease[ee || e](prog(t, t0, t1 - t0)), o = {};
    for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, j) => mix(v, b[k][j], p)) : mix(a[k], b[k], p);
    return o;
  }
  return { ...pts[pts.length - 1][1] };
}
