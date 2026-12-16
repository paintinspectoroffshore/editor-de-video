// Compositor: identidade (JSON) + vídeo (projeto/video.json + módulos de cena) -> renderAt(t) puro.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as tempo from './lib/tempo.js';
import * as cam from './lib/camera.js';
import * as luz from './lib/luz.js';
import * as mat from './lib/material.js';
import * as sinal from './componentes/sinal.js';
import * as mundo from './componentes/mundo.js';
import { criarHud } from './componentes/hud.js';
import { montarLegenda, desenharLegenda, limpa } from './componentes/legenda.js';

const { lim, mix, prog, ease } = tempo;
const q = new URLSearchParams(location.search), RASC = q.get('q') === 'rascunho';
const J = async u => { const r = await fetch(u); if (!r.ok) throw new Error('faltou ' + u); return r.json(); };
const [T, CAM, AN, RC, V] = await Promise.all([...['STYLE_TOKENS', 'CAMERA_PRESETS', 'ANIMATION_PRESETS', 'RENDER_CONFIG'].map(n => J(`/identidade/${n}.json`)), J('/projeto/video.json')]);
const Q = RC[q.get('q') || 'final'], W = +(q.get('w') || Q.w), Hh = Math.round(W * 16 / 9), S = W / 1080, FPS = +(q.get('fps') || Q.fps);

// ---------- telas e renderizador
const tela = document.getElementById('tela'); tela.width = W; tela.height = Hh; const g = tela.getContext('2d');
const novoC = () => { const c = document.createElement('canvas'); c.width = W; c.height = Hh; return c; };
const palco = novoC(), gp = palco.getContext('2d'), acum = novoC(), ga = acum.getContext('2d');
const R = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
R.setSize(W, Hh, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE[RC.tom + 'ToneMapping']; R.toneMappingExposure = RC.exposicao;
const dbg = R.getContext().getExtension('WEBGL_debug_renderer_info'); window.gpuInfo = dbg ? R.getContext().getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?';
const env = luz.ambiente(R), comp = new EffectComposer(R, new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, samples: Q.msaa }));
const rp = new RenderPass(new THREE.Scene(), cam.nova()), bl = new UnrealBloomPass(new THREE.Vector2(W * Q.bloom.escala, Hh * Q.bloom.escala), Q.bloom.forca, Q.bloom.raio, Q.bloom.limiar);
comp.addPass(rp); comp.addPass(bl); comp.addPass(new OutputPass());
const Hud = criarHud(T, AN);
for (const f of ['300 69px Figtree', '700 69px Figtree', '400 24px Inter', '600 24px Inter', '700 35px Inter']) await document.fonts.load(f, 'açãoéí0%');

// ---------- conteúdo
const pal = V.palavras ? (Array.isArray(V.palavras) ? V.palavras : await J('/projeto/' + V.palavras)) : [];
// quando a palavra é dita (tempo global); n = ocorrência a partir de "de"
const dita = (w, de = 0, n = 1) => { const k = limpa(w), a = pal.filter(p => p.start >= de - .05 && limpa(p.word) === k)[n - 1]; if (!a) throw new Error(`palavra "${w}" não aparece na fala depois de ${de.toFixed(1)}s`); return a.start; };
const imagem = u => new Promise((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ruim(new Error('imagem ' + u)); i.src = '/projeto/' + u; });
const blocos = montarLegenda(pal, V, T), cenas = [];
for (const [i, c] of V.cenas.entries()) {
  const ini = typeof c.ini === 'number' ? c.ini : Math.max(0, dita(c.ini.palavra, c.ini.depois ?? (cenas[i - 1] ? cenas[i - 1].ini + .1 : 0), c.ini.n || 1) - (c.ini.antes ?? .1));
  const m = await import(c.template ? `/src/templates/${c.template}.js` : `/projeto/${c.modulo}`), scene = new THREE.Scene(), camera = cam.nova();
  scene.environment = env; scene.background = new THREE.Color(0);
  const K = { THREE, T, CAM, AN, H: Hud, ...tempo, cam, luz, mat, sinal, mundo, imagem, scene, camera, ini, qual: Q, json: J,
    t: (w, n = 1) => dita(w, ini - .3, n) - ini, // tempo LOCAL em que a palavra é dita
    tela: p => { const v = (p.isVector3 ? p.clone() : new THREE.Vector3(...p)).project(camera); return [(v.x * .5 + .5) * 1080, (.5 - v.y * .5) * 1920]; } };
  const o = await m.default(K, c.params || {});
  scene.traverse(x => { if (x.material?.uniforms?.uEsc) x.material.uniforms.uEsc.value = S; });
  cenas.push({ ...c, ini, o, K, scene, camera, tr: { tipo: 'viagem', dir: 1, ...(typeof c.transicao === 'string' ? { tipo: c.transicao } : c.transicao) } });
}
const total = V.duracao || (pal.length ? pal[pal.length - 1].end + 1 : 5);
cenas.forEach((c, i) => { c.fim = cenas[i + 1]?.ini ?? total; c.s = i ? (c.tr.s || AN.transicoes[c.tr.tipo].s) : 0; });
window.DURATION = total; window.CENAS = cenas.map(c => ({ id: c.id, ini: c.ini, fim: c.fim, tr: c.tr.tipo }));

// ---------- composição
// camada que anda ou muda de tamanho tem as bordas dissolvidas: no estilo não existe "quadro" cortado, só preto
// palco(g, t, p, dur): arte 2D da cena (1080x1920) DENTRO do palco: entra em fade, transição e borrão de movimento
const misto = novoC(), gm = misto.getContext('2d');
const solta = novoC(), gs = solta.getContext('2d'), moldura = (() => {
  const c = novoC(), x = c.getContext('2d'), m = W * .2; for (const [x0, y0, x1, y1] of [[0, 0, m, 0], [W, 0, W - m, 0], [0, 0, 0, m], [0, Hh, 0, Hh - m]]) { const G = x.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i <= 6; i++) G.addColorStop(i / 6, `rgba(0,0,0,${1 - ease.entraSaiSuave(i / 6)})`); x.fillStyle = G; x.fillRect(0, 0, W, Hh); } return c; })();
function gl(c, t, desenha = true) {
  const u = t - c.ini; c.o.estado?.(u, lim(u / (c.fim - c.ini)), c.fim - c.ini);
  if (desenha) { rp.scene = c.scene; rp.camera = c.camera; bl.strength = Q.bloom.forca * (c.o.bloom ?? 1); comp.render(); }
}
function camada(c, t, { a = 1, esc = 1, dx = 0, dy = 0, blur = 0 }) {
  if (a <= .004) return; gl(c, t); let fonte = R.domElement; const anda = dx || dy || esc < 1;
  if (c.o.palco) { const u = t - c.ini; gm.setTransform(1, 0, 0, 1, 0, 0); gm.globalAlpha = 1; gm.globalCompositeOperation = 'source-over'; gm.drawImage(R.domElement, 0, 0); gm.save(); gm.scale(S, S); c.o.palco(gm, u, lim(u / (c.fim - c.ini)), c.fim - c.ini); gm.restore(); fonte = misto; }
  if (anda) { const f = lim(Math.max(Math.abs(dx) / 120, Math.abs(dy) / 120, (1 - esc) * 8)); gs.globalAlpha = 1; gs.drawImage(fonte, 0, 0); gs.globalAlpha = f; gs.drawImage(moldura, 0, 0); }
  gp.save(); gp.globalCompositeOperation = 'lighter'; gp.globalAlpha = a; if (blur > .5) gp.filter = `blur(${(blur * S).toFixed(1)}px)`;
  gp.translate(W / 2 + dx * S, Hh * .52 + dy * S); gp.scale(esc, esc); gp.drawImage(anda ? solta : fonte, -W / 2, -Hh * .52); gp.restore();
}
function transicao(c, p) { // [como A sai, como B entra]
  const e = ease.entraSai(p), d = c.tr.dir || 1, m = Math.sin(Math.PI * p);
  switch (c.tr.tipo) {
    case 'viagem': return [{ dy: -d * 1150 * e, a: 1 - prog(p, .45, .4), blur: 10 * m }, { dy: d * 1150 * (1 - e), a: prog(p, .2, .4), blur: 10 * m }];
    case 'lado': return [{ dx: -d * 900 * e, a: 1 - prog(p, .45, .4), blur: 9 * m }, { dx: d * 900 * (1 - e), a: prog(p, .2, .4), blur: 9 * m }];
    case 'mergulho': return [{ esc: 1 + 1.6 * ease.entra(p) + .3 * p, a: 1 - prog(p, .35, .4), blur: 16 * p }, { esc: mix(.62, 1, ease.saiForte(p)), a: prog(p, .35, .35), blur: 10 * (1 - prog(p, .3, .6)) }];
    case 'ponto': return [{ a: 1 - prog(p, 0, .4) }, { a: prog(p, .6, .4) }];
    case 'escuro': return [{ a: 1 - prog(p, 0, .5) }, { a: prog(p, .5, .5) }];
    default: return [{ a: 1 - prog(p, .2, .6) }, { a: prog(p, .2, .6) }];
  }
}
// cena com baseCheia: true não apaga embaixo (a imagem vai até a borda), topoCheio: 1 não apaga em cima; grade: 0..1 regula a malha do fundo
const faz = (topo, base) => { // o palco nasce do preto em cima (legenda) e morre no preto embaixo
  const c = novoC(), x = c.getContext('2d'), G = x.createLinearGradient(0, 0, 0, Hh), P = T.palco, f = v => v / 1920;
  if (topo) { G.addColorStop(0, '#000'); for (let i = 0; i <= 8; i++) G.addColorStop(f(mix(P.topoPreto, P.topoCheio, i / 8)), `rgba(0,0,0,${1 - ease.entraSaiSuave(i / 8)})`); }
  if (base) { for (let i = 0; i <= 8; i++) G.addColorStop(f(mix(P.baseCheia, P.basePreta, i / 8)), `rgba(0,0,0,${ease.entraSaiSuave(i / 8)})`);
  G.addColorStop(1, '#000'); } x.fillStyle = G; x.fillRect(0, 0, W, Hh); return c;
}, mascTopo = faz(1, 0), mascBase = faz(0, 1);
const grade = (() => { const c = novoC(), x = c.getContext('2d'), G = T.grade; x.scale(S, S); x.fillStyle = '#fff'; for (let a = G.x0; a < 1080; a += G.passo) x.fillRect(a, 0, 1.4, 1920); for (let b = G.y0; b < 1920; b += G.passo) x.fillRect(0, b, 1080, 1.4); return c; })();
function pontoVivo(x, y, a, t) {
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; const G = g.createRadialGradient(x, y, 0, x, y, 46);
  G.addColorStop(0, '#f2ffce'); G.addColorStop(.16, T.cor.sinal); G.addColorStop(.3, 'rgba(110,147,28,.5)'); G.addColorStop(1, 'rgba(110,147,28,0)'); g.fillStyle = G; g.fillRect(x - 50, y - 50, 100, 100);
  g.strokeStyle = T.cor.sinal; g.globalAlpha = a * .35; g.lineWidth = 2; for (const r of [24, 38]) { g.beginPath(); g.arc(x, y, r * (1 + .25 * Math.sin(t * 16)), 0, 7); g.stroke(); } g.restore();
}

function renderAt(t) {
  let i = 0; while (i + 1 < cenas.length && t >= cenas[i + 1].ini - cenas[i + 1].s / 2) i++;
  const c = cenas[i], A0 = cenas[i - 1], P = x => c.s ? prog(x, c.ini - c.s / 2, c.s) : 1, p = P(t), tr = p < 1 && i > 0;
  const n = RASC ? 1 : tr ? AN.ritmo.subquadrosTransicao : (c.o.subquadros?.(t - c.ini) || 1);
  for (let k = 0; k < n; k++) { // subquadros = borrão de movimento real
    const tt = t + (n > 1 ? (k / n - .5) * .6 / FPS : 0); gp.globalAlpha = 1; gp.globalCompositeOperation = 'source-over'; gp.fillStyle = '#000'; gp.fillRect(0, 0, W, Hh);
    if (tr) { const [A, B] = transicao(c, P(tt)); camada(A0, tt, A); camada(c, tt, B); } else camada(c, tt, {});
    ga.globalAlpha = 1 / (k + 1); ga.drawImage(palco, 0, 0);
  }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(acum, 0, 0);
  const mist = (k, d) => tr ? mix(A0.o[k] ?? d, c.o[k] ?? d, p) : c.o[k] ?? d; g.globalAlpha = 1 - mist('topoCheio', 0); g.drawImage(mascTopo, 0, 0); g.globalAlpha = 1 - mist('baseCheia', 0); g.drawImage(mascBase, 0, 0);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = T.grade.alfa * mist('grade', 1); g.drawImage(grade, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  g.save(); g.scale(S, S);
  const hud = (k, a) => { if (a <= 0) return; const u = t - k.ini; g.save(); g.globalAlpha = a; gl(k, t, false); k.o.hud?.(g, u, lim(u / (k.fim - k.ini)), k.fim - k.ini); g.restore(); if (k.nota) Hud.nota(g, k.nota, a * prog(u, .1, .2), k.notaY); };
  if (tr) { hud(A0, 1 - prog(p, 0, .35)); hud(c, prog(p, .65, .35)); } else hud(c, 1);
  if (tr && c.tr.tipo === 'ponto') { gl(A0, t, false); gl(c, t, false); const a = A0.o.ponto?.(t - A0.ini) || [540, 900], b = c.o.ponto?.(t - c.ini) || [540, 900], e = ease.entraSai(prog(p, .2, .6)); pontoVivo(mix(a[0], b[0], e), mix(a[1], b[1], e), Math.min(prog(p, 0, .25), 1 - prog(p, .8, .2)), t); }
  Hud.poeira(g, t, c.o.poeira ?? .7); desenharLegenda(g, blocos, t, T, AN); g.restore();
}
window.renderAt = renderAt; window.grab = (qual, tipo = 'jpeg') => tela.toDataURL('image/' + tipo, qual).split(',')[1];
renderAt(0); window.ready = true;
