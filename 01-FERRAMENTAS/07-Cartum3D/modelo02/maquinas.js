// EXEMPLO DE TÉCNICA (apague e desenhe as peças do seu tema). Mostra: caixa em corte, par de engrenagens, motor aberto e vista explodida.
import { T, PI, grupo, em, serie, caixa, cil, dente, cofre, casca, bobina, blocos, pinos, solta } from 'cartum/engenharia.js';
export function exemplo() {
  const G = grupo(), tampa = grupo(), corpo = cofre(3.4, 2.4, 1.5, .14, T.aco), a = em(dente(.55, 18, .22, T.latao), -.75, 1.2, .1), b = em(dente(.825, 27, .22, T.cobre), .625, 1.2, .1);
  G.add(corpo, a, b, blocos(T.acoE, serie(9, i => [-1.5 + i * .375, 2.46, 0, .06, .12, 1.3])), caixa(4, .12, 2, T.graf, [0, -.06, 0]));
  // motor: carcaça de revolução em corte, rotor e bobinas
  const mo = em(grupo(), 0, 3.9, 0), ro = grupo(cil(.12, 2.6, T.aco), cil(.42, 1.2, T.acoE), blocos(T.cobre, serie(12, i => [.43 * Math.cos(i / 6 * PI), 0, .43 * Math.sin(i / 6 * PI), .05, 1.1, .05]))); mo.rotation.z = PI / 2;
  mo.add(casca([[.8, -1], [1, -1], [1, 1], [.8, 1]], T.aco), ro); for (const y of [-.8, .5]) mo.add(em(bobina(.66, .3, 5, .035, T.cobre), 0, y, 0)); G.add(mo);
  tampa.add(caixa(3.4, 2.4, .08, T.graf, [0, 1.2, 0]), pinos(T.aco, [[-1.5, .2], [1.5, .2], [-1.5, 2.2], [1.5, 2.2]].map(([x, y]) => [x, y, .07, .07, .08]), 'z')); tampa.position.z = .85; G.add(tampa);
  return { G, a, b, mo, ro, tampa, anda(x, t0) { a.rotation.z = x * 2; b.rotation.z = -x * 2 * 18 / 27 + PI / 27; ro.rotation.y = x * 6; const k = solta((x - t0) / .9); tampa.position.set(k * .3, -k * 2.3, .85 + k * 1.2); tampa.rotation.x = -k * .9; } };
}
