// maquina-do-tempo: a máquina do tempo de Thorne se desenha a grafite num caderno, etapa por etapa, cada uma com nota numerada.
// Método do atlas 14 (Como nasce uma moto), em 9:16 e 29 s, com os tempos presos às palavras da narração.
import * as THREE from 'three';
import { criarLapis } from './lapis.js';
import { construirMaquina } from './maquina.js';

const W = 1080, H = 1920, RAD = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = x => x * x * (3 - 2 * x);
const q = new URLSearchParams(location.search);

// ---------------------------------------------------------------- conteúdo
const TITULO = ['COMO NASCE UMA', 'MÁQUINA DO TEMPO'];
const SUBLINHA = 'COMO NASCE';
const ETAPAS = [                         // `em` = palavra da narração que abre a etapa
  { nome: 'ESPAÇO-TEMPO', em: 3.3 },     // "Primeiro, o espaço-tempo"
  { nome: 'BURACO DE MINHOCA', em: 6.7 },// "Dobra esse tecido..."
  { nome: 'MATÉRIA EXÓTICA', em: 10.0 }, // "Pra ele não fechar..."
  { nome: 'RELÓGIO ATRASADO', em: 13.3 },// "Agora leva uma das bocas..."
];
const FONTE = 'FONTE: MORRIS, THORNE E YURTSEVER, 1988';
const PERGUNTA = 'VOCÊ VOLTARIA PRA QUANDO?';
const PERFIL = '@WELL.FREE';
const DURATION = 29.0;
const CORES = { papel: '#f2ede2', grafite: '#34353b', acento: '#cf3f25' };

const E = { tecido: ETAPAS[0].em, tunel: ETAPAS[1].em, exotica: ETAPAS[2].em, relogio: ETAPAS[3].em };
const NOTA_EM = [3.92, 9.1, 11.3, 15.8];          // espaço-tempo · buraco · matéria · relógio
const T_TIT = 0.05, T_FONTE = 18.4, T_PERG = 21.7, T_PERFIL = 23.0, POR_LETRA = 0.055;
const NOTA = { x: 112, y: [1262, 1352, 1442, 1532], raio: 30, alt: 38 };
const TIT = { x: 74, y: [172, 268], alt: 56 };

// ---------------------------------------------------------------- cena
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false); document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.toneMapping = THREE.NoToneMapping;

const K = criarLapis({ renderer, W, H, SS: 2, ...CORES });
const cena = new THREE.Scene();
const sol = new THREE.DirectionalLight(0xffffff, Math.PI);
sol.position.set(0.25, 0.85, 0.5).normalize().multiplyScalar(9).add(new THREE.Vector3(0, 0.7, 0)); sol.target.position.set(0, 0.7, 0);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.006; sol.shadow.radius = 14; sol.shadow.blurSamples = 24;
Object.assign(sol.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 2, far: 20 });
cena.add(sol, sol.target, new THREE.AmbientLight(0xffffff, Math.PI * 0.13));
cena.add(K.chao(16));

const tr = K.Tracos(), guia = K.Tracos({ atravessa: true });
const maq = construirMaquina(K, cena, tr, guia, E);

// ---------------------------------------------------------------- camada plana: título, notas, fonte, pergunta
const cenaPlana = new THREE.Scene(), camPlana = new THREE.OrthographicCamera(0, W, 0, H, -1, 1);
const letras = K.Tracos({ plano: true }), guias = K.Tracos({ plano: true });
const PAUTA = { larg: 1.0, forca: 0.17, treme: 0.5, dur: 0.3, fino: 0.8 };
const pauta = (x0, x1, y, alt, em) => { for (const yy of [y + 1, y - alt - 1]) letras.linha([[x0, yy], [x1, yy]], { ...PAUTA, em, seed: yy }); };
{
  let t = T_TIT;
  TITULO.forEach((lin, k) => {
    const y = TIT.y[k], larg = letras.largura(lin, 0.27) * TIT.alt;
    pauta(TIT.x - 30, TIT.x + larg + 50, y, TIT.alt, t - 0.1);
    letras.texto(lin, [TIT.x, y], TIT.alt, { em: t, porLetra: POR_LETRA, larg: 4.0, forca: 0.95, seed: 2 + k, esp: 0.27 });
    t += lin.replace(/ /g, '').length * POR_LETRA;
  });
  const ls = letras.largura(SUBLINHA, 0.27) * TIT.alt, s = [], y0 = TIT.y[0];
  for (let i = 0; i <= 44; i++) { const u = i / 44; s.push([TIT.x - 8 + u * (ls + 16), y0 + 16 + Math.sin(u * 13) * 2.6 - u * 2]); }
  letras.linha(s, { larg: 3.8, forca: 0.92, cor: 1, treme: 1.0, em: t + 0.05, dur: 0.3, fino: 0.7 });
  // fonte, escrita quando a narração cita Thorne
  letras.texto(FONTE, [TIT.x, 336], 22, { em: T_FONTE, porLetra: 0.042, larg: 2.4, forca: 0.85, seed: 31, esp: 0.27 });
  // notas
  ETAPAS.forEach((e, i) => {
    const cy = NOTA.y[i], t0 = NOTA_EM[i], c = [];
    pauta(NOTA.x + NOTA.raio + 12, NOTA.x + NOTA.raio + 640, cy + NOTA.alt / 2, NOTA.alt, t0 - 0.2);
    for (let k = 0; k <= 44; k++) { const a = (-128 - k / 44 * 388) * RAD, r = NOTA.raio * (1 + 0.035 * Math.sin(k * 0.5 + i * 2)); c.push([NOTA.x + r * Math.cos(a), cy - r * Math.sin(a)]); }
    letras.linha(c, { larg: 3.0, forca: 0.92, cor: 1, treme: 0.6, em: t0, dur: 0.24, fino: 0.4, seed: i * 7 + 1 });
    const n = String(i + 1), ln = letras.largura(n) * 28;
    letras.texto(n, [NOTA.x - ln / 2 - 1, cy + 14], 28, { em: t0 + 0.2, porLetra: 0.12, larg: 3.2, forca: 0.95, cor: 1, seed: i + 20 });
    letras.texto(e.nome, [NOTA.x + NOTA.raio + 26, cy + NOTA.alt / 2], NOTA.alt, { em: t0 + 0.34, porLetra: 0.05, larg: 3.6, forca: 0.95, seed: i * 5 + 4, esp: 0.27 });
  });
  // pergunta e perfil
  const yp = 1660, lp = letras.largura(PERGUNTA, 0.27) * 44;
  pauta(TIT.x - 20, TIT.x + lp + 30, yp, 44, T_PERG - 0.2);
  letras.texto(PERGUNTA, [TIT.x, yp], 44, { em: T_PERG, porLetra: 0.028, larg: 3.8, forca: 0.95, seed: 41, esp: 0.27 });
  const s2 = []; for (let i = 0; i <= 44; i++) { const u = i / 44; s2.push([TIT.x - 6 + u * (lp + 12), yp + 22 + Math.sin(u * 11) * 2.4]); }
  letras.linha(s2, { larg: 3.6, forca: 0.92, cor: 1, treme: 1.0, em: T_PERG + 0.75, dur: 0.35, fino: 0.7 });
  letras.texto(PERFIL, [TIT.x, 1752], 40, { em: T_PERFIL, porLetra: 0.06, larg: 3.6, forca: 0.95, seed: 51, esp: 0.27 });
  guia.evita = [[0, 120, W, 350], [0, NOTA.y[0] - 50, W, H]];   // construção não passa por cima do texto
}
cena.add(tr.montar(), guia.montar());
cenaPlana.add(letras.montar(), guias.linha([[0, 0], [1, 1]], { em: 99 }).montar());

// ---------------------------------------------------------------- câmera: arco lento e contínuo, lente longa
const cam = new THREE.PerspectiveCamera(Number(q.get('fov') ?? 24), W / H, 1, 80), ALVO = new THREE.Vector3(-0.05, 0.62, -0.3);
const CAM = { az: [16, 38], el: [20, 27], dist: [16.6, 17.0], desloca: [0, Number(q.get('dy') ?? 170)], fim: 22.6 };
function posicionaCamera(t) {
  const u = suave(clamp(t / CAM.fim)), az = lerp(...CAM.az, u) * RAD, el = lerp(...CAM.el, u) * RAD, dist = lerp(...CAM.dist, u);
  cam.position.set(ALVO.x + dist * Math.sin(az) * Math.cos(el), ALVO.y + dist * Math.sin(el), ALVO.z + dist * Math.cos(az) * Math.cos(el));
  cam.lookAt(ALVO); cam.setViewOffset(W, H, CAM.desloca[0], CAM.desloca[1], W, H); cam.updateMatrixWorld(true);
}
const _v = new THREE.Vector3();
function naTela(p) { _v.copy(p).project(cam); return [(_v.x * 0.5 + 0.5) * W, (1 - (_v.y * 0.5 + 0.5)) * H]; }

function frame(t) {
  posicionaCamera(t);
  { const u = clamp(t / CAM.fim), mov = 6 * u * (1 - u); K.ferve(Math.floor(t * 8 + 1e-6), 0.75 * clamp(1 - mov / 0.45)); }
  // linhas-guia em cotovelo: saem da nota pela margem esquerda (uma faixa por nota) e sobem até a peça
  guias.limpar();
  ETAPAS.forEach((e, i) => {
    const b = naTela(maq.ancoras[i]), lane = 58 - i * 13, a = [NOTA.x - NOTA.raio - 8, NOTA.y[i] + 2];
    const t0 = NOTA_EM[i] + 0.34 + e.nome.length * 0.05 + 0.02;
    guias.linha([a, [lane, NOTA.y[i] + 2], [lane, b[1]], b], { larg: 2.0, forca: 0.8, treme: 0.8, em: t0, dur: 0.45, fino: 0.25, seed: i + 3 });
    const p = []; for (let k = 0; k <= 10; k++) { const an = k / 10 * Math.PI * 2.2; p.push([b[0] + 2.6 * Math.cos(an), b[1] + 2.6 * Math.sin(an)]); }
    guias.linha(p, { larg: 4.6, forca: 0.96, treme: 0, em: t0 + 0.44, dur: 0.05, fino: 0, seed: i });
  });
  guias.montar();
}

// ---------------------------------------------------------------- momentos-chave
const KEYS = [
  { id: '01-gancho', t: 2.4 }, { id: '02-folhas', t: 6.2 }, { id: '03-tunel', t: 9.9 }, { id: '04-exotica', t: 12.9 },
  { id: '05-relogios', t: 17.2 }, { id: '06-fonte', t: 20.5 }, { id: '07-pergunta', t: 22.6 }, { id: '08-final', t: 28.8 },
];
window.KEYS = KEYS; window.DURATION = DURATION;
window.renderAt = t => { frame(t); K.render(cena, cam, cenaPlana, camPlana, t); return t; };
window.renderKey = i => { window.renderAt(KEYS[i].t); return KEYS[i].id; };
window.K = K; window.CAM = CAM;
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'gpu desconhecida';
window.renderAt(Number(q.get('t') ?? 28.8));
window.ready = true;
