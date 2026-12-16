// Uma entrada por fala. cam: pol(distância, giro, altura, alvo). textos: d.tit, d.sub, d.cha, d.cot, d.barras, d.carimbo. W(i, 'palavra') = segundo em que ela é dita.
import { filme, tempos, pol, mix, suave, mundo } from 'cartum/engenharia.js';
import { exemplo } from './maquinas.js';
const ORDEM = ['papel', 'frio', 'grafite', 'planta', 'quente', 'tarde', 'papel', 'papel'];
export default async function (M) {
  const { F, W } = await tempos(), p = exemplo(), n = F.cenas.length;
  return filme(M, F, F.cenas.map((c, i) => ({
    nome: 'TROQUE O NOME', clima: ORDEM[i % 8], peca: p, sol: [i % 2 ? 7 : -7, 12, 8],
    cam: k => pol(mix(19, 16, suave(k)), mix(-.35, .4, k), mix(.2, .35, k), [.3, 2.4, 0]),
    anda: x => p.anda(x, F.cenas[0].ini + .9),
    textos: d => { d.tit('título curto', c.ini + .2); d.sub('explicação em uma linha', c.ini + .5); d.cha(mundo(p.b, .5, .3, .15), 985, 1180, 'engrenagem', c.ini + .9, -1); d.cha(mundo(p.ro, 0, .3, .4), 90, 560, 'rotor', c.ini + 1.1, 1); if (i === n - 1) d.carimbo(c.ini + 1.5); },
  })));
}
