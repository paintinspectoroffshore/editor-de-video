// PROVA DO KIT: tema novo (Face ID) montado só com peças do kit, no estilo da ref. 2. Sem referência para medir: avaliação visual.
import { $, clamp, lerp, ease, prog, legenda, grupos, chave } from '/m/comum.js';
import { FILTROS, fundoGrade, VINHETA, cronometro, rotulo, painelDados, pilha, caixa, fichas, painelDecisao, contador } from '/m/kit.js';

const LEG = grupos([
  [0, 1.5, ['Seu@0 celular@.25', 'te@.7 *reconhece@.9']],
  [1.5, 2.9, ['em@1.5 menos@1.7 de@1.95', 'um@2.1 *piscar.@2.3']],
  [2.9, 5, ['E@2.95 só@3.1 decide:@3.35', '*abre@3.8 ou@4.0 não.@4.15']],
]);
const PONTOS = ['olho', 'olho', 'nariz', 'boca', 'queixo', 'testa'];
const CAM = [[0, 1.08, 540, 960], [1.5, 1, 540, 960], [2.9, 1, 540, 960], [3.3, 1.12, 520, 900], [5, 1.16, 515, 890]];

window.seek = (t) => {
  const [z, cx, cy] = chave(CAM, t);
  const ach = ease(prog(t, 2.9, .35));
  const passada = t > .4 && t < 2.9 ? ((t - .4) * 6 % 1) * 13 - 2 : null;
  const n = clamp(Math.floor((t - .4) * 4) + 1, 0, 6);
  let s = `<defs>${FILTROS}</defs>`;
  s += pilha(t, { x: 300, y: lerp(560, 600, ach), w: 400, n: 10, ach, passada, op: prog(t, 0, .25), rotulo: 'rede neural · 12 camadas', estrela: '◆' });
  s += caixa(96, lerp(820, 660, ach), 'Face ID', prog(t, .1, .25), '#6c63ff');
  const oc = prog(t, .4, .2) * (1 - ach);
  s += contador(735, 840, n, n > 1 ? 'pontos' : 'ponto', oc * (1 - prog(t, 1.45, .1)));
  if (oc > 0) s += `<g opacity="${oc}" stroke="#cfd0d4" stroke-width="2" fill="none"><path d="M712 600 L720 600 L720 1200 L520 1200 L520 1222"/></g>` + fichas(PONTOS, n, 90, 1225, oc) + `<text x="119" y="1325" font-family="IN" font-weight="500" font-size="31" fill="#dcdce0" opacity="${oc}">30 mil pontos de luz no seu rosto</text>`;
  // painel de decisão
  $('fundo').innerHTML = fundoGrade();
  $('cena').innerHTML = `<svg width="1080" height="1920"><g transform="translate(${540 - z * cx} ${960 - z * cy}) scale(${z})">${s}</g></svg>`;
  // interface fixa na tela: cronômetro + painel de dados + rótulo
  const v = clamp((t - .4) * .12, 0, .3);
  let ui = `<svg width="1080" height="1920" style="position:absolute"><defs>${FILTROS}</defs>`;
  ui += cronometro(640, 1480, v, 'iPhone, Face ID', prog(t, .35, .2) * (1 - prog(t, 2.85, .15)));
  ui += rotulo(380, 590, 300, 520, 'câmera TrueDepth', prog(t, .2, .2) * (1 - prog(t, 1.4, .15)));
  ui += painelDecisao(t, 3.6, 96, 1010, { titulo: '· bloqueado', sim: 'abrir', p: 'p(você)', l1: 'você', l2: 'outra pessoa' }) + '</svg>';
  ui += painelDados(t, 121, 760, 716, [['rosto · confere', 'Você', 98, 1.5], ['olhos · abertos', 'sim', 96, 1.75], ['máscara · usando', 'não', 12, 2.05]], 2.85);
  $('ui').innerHTML = ui;
  $('vin').style.background = VINHETA;
  legenda(t, LEG);
};
