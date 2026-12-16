// TEMPLATE diagrama: placas 2D sobre o preto. Uma lista de peças com tempo. Serve para medidor, ciclo, comparação de ondas, mapa de calor.
// params: { pecas: [{ tipo, quando, ate, ... }] } ; quando/ate = segundos locais ou palavra dita
//   medidor {x,y,r,ate,max,cima,baixo,rodape} · ciclo {x,y,r,n,trechos:[[quando,ate]],destaque} · numero {x,y,ate,un,tam} · frentes {x0,x1,y,h,passo,vel}
//   regua {x0,x1,y,n} · onda {x0,x1,y,amp,freq,env} · calor {x,y,w,h,seq} · texto {s,x,y,tam} · rotulo {s,p:[x,y],x,y} · mira {x,y,w,h} · cota {p,q,s}
//   objeto {modulo}: três dimensões ao fundo (default(K) -> { grupo, estado(t) })
export default async function (K, p) {
  const { THREE, H, T, scene, camera, cam, luz, prog, ease, lim, mix, fbm, janela } = K, q = v => typeof v === 'string' ? K.t(v) : v;
  const P = p.pecas.map(x => ({ ...x, a: q(x.quando ?? 0), b: q(x.sai ?? 1e3) })), ob = [];
  luz.iluminar(scene, p.clima || 'estudio', { sombra: K.qual.sombra }); for (const x of P) if (x.tipo === 'objeto') { const o = await (await import('/projeto/' + x.modulo)).default(K, x); scene.add(o.grupo); ob.push([o, x]); }
  const base = { alvo: [0, 0, 0], dist: 10, az: 0, el: 4, ...(p.camera || {}) };
  const D = {
    medidor: (g, t, x) => H.medidor(g, x.x, x.y, x.r, t, x.a, x),
    ciclo: (g, t, x) => { let on = 0; for (const [a, n] of x.trechos) on = Math.max(on, 0) + (n - on) * ease.entraSaiSuave(prog(t, q(a), x.dur || K.AN.ciclo.dur)); H.ciclo(g, x.x, x.y, x.r, x.n, { aceso: on, destaque: x.destaque, a: prog(t, x.a, .3) * (1 - prog(t, x.b, .2)) }); },
    numero: (g, t, x) => { const [v, vel] = H.contar(t, x.a, x.de || 0, x.ate, x.dur); H.contador(g, v, vel, x.x, x.y, { ...x, a: janela(t, x.a, x.b, .1, .12) }); },
    frentes: (g, t, x) => H.frentes(g, x.x0, x.x1, x.y, x.h, t, { ...x, a: janela(t, x.a, x.b, .25, .2) }),
    regua: (g, t, x) => H.regua(g, x.x0, x.x1, x.y, x.n, ease.saiForte(prog(t, x.a, .4))),
    onda: (g, t, x) => { const pts = [], e = ease.saiForte(prog(t, x.a, .6)); for (let i = 0; i <= 240 * e; i++) { const u = i / 240, v = x.env ? Math.exp(-(((u - .12) / .03) ** 2)) + .45 * Math.exp(-(((u - .62) / .06) ** 2)) : 1; pts.push([mix(x.x0, x.x1, u), x.y - x.amp * v * Math.sin(u * x.freq * 6.283 - t * (x.env ? 0 : 9))]); } H.sinal(g, pts, { lw: x.lw || 4, a: 1 - prog(t, x.b, .15) }); },
    calor: (g, t, x) => H.calor(g, x.x, x.y, x.w, x.h, (u, v) => { const b = fbm(u * 40, x.seq || 1, 0, 2), pico = Math.exp(-((((u * (x.rep || 6)) % 1 - .3) / .12) ** 2)); return Math.exp(-(((v - .28) / .13) ** 2)) * (.55 + .5 * b) + pico * .55 * Math.exp(-(((v - .55) / .25) ** 2)) * (1 - u * .4); }, prog(t, x.a, x.dur || .9)),
    texto: (g, t, x) => H.texto(g, x.s, x.x, x.y, { ...x, a: janela(t, x.a, x.b, .15, .12) }),
    rotulo: (g, t, x) => H.rotulo(g, x.s, x.p, x.x, x.y, t, x.a, x.b, x),
    mira: (g, t, x) => H.mira(g, x.x, x.y, x.w, x.h, t, x.a, x.b),
    cota: (g, t, x) => H.cota(g, x.p, x.q, t, x.a, x.b, x.s, x),
  };
  return { poeira: p.poeira ?? .5, estado(t, _, dur) { cam.aplicar(camera, cam.comPreset(K.CAM, base, [[0, dur + .5, 'deriva']], t)); ob.forEach(([o, x]) => o.estado?.(t - x.a, t)); }, hud(g, t) { for (const x of P) if (D[x.tipo] && t >= x.a - .2) D[x.tipo](g, t, x); } };
}
