// um quadro por instante da referência (a chave é o segundo dela)
import { THREE, FACHO } from 'cartum/motor.js';
import { shopping, escada, pessoa, noDegrau, rodasDoAlto, pente, traves, ANDA } from './cena.js';
import { motor, freio, escova } from './detalhes.js';
const inteira = { degrau: 'caixa', ranhura: 1, borda: 1, roda: 'preta', trilho: 1, trilho2: 1 };
const A = { camisa: '#eeb541', rabo: 1, calca: '#3b4f86' }, SRA = { pele: '#f0b48c', camisa: '#8a56b8', calca: '#3a4152', cabelo: '#9a9590', sapato: '#6d4030', coque: 1, longa: 1 };
export default function (M) {
  const Q = {
    2.74: { cam: [[8.785, 8.414, 16.788], -.468, -.276, 38.7], leg: 'floor', faz: S => S.add(escada({ degrau: 'placa' }, .1), rodasDoAlto()) },
    12.88: { so: 1, traco: 1.15, olha: [[1.75, 4.25, 4.75], [.08, .12, -.1], 48.5], leg: '100', faz: S => S.add(motor()) },
    24.72: { cam: [[9.978, 4.957, 14.035], -.679, -.147, 41], leg: 'of', faz: S => S.add(escada({ degrau: 'placa', alta: 1, trilho: 1 }, .1), rodasDoAlto(), noDegrau(pessoa({ coque: 1 }), 5.0, -.3), noDegrau(pessoa({ camisa: '#5b86c9', calca: '#5b4a3c' }), 5.7, -.35), noDegrau(pessoa(A), 7.2, .15)) },
    38.14: { furo: -8, w: { baixo: 1, caixaTopo: false, laje: false }, cam: [[4.2, 2, 1.3], -1.571, 0, 40.4], leg: 'in back', faz: S => S.add(escada({ degrau: 'bloco', dz: -1.2, roda: 'verde', trilho: 1 }, .1), traves([4.2, 2, 1.3], 40.4, -.95, [[-20, 585, 215, 668], [150, 480, 215, 580], [338, 365, 303, 525], [368, 340, 452, 465], [405, 318, 560, 372], [560, 630, 265, 692, 19], [276, 685, 237, 836, 22], [480, 545, 560, 605]])) },
    43.14: { furo: -8, w: { baixo: 1, caixaTopo: false, dzLoja: 1.31 }, cam: [[7.37, 1.87, 1], -1.571, 0, 40.4], leg: 'level', faz: S => S.add(escada({ degrau: 'caixa', dz: -2.45, roda: 'preta', trilho: 1, trilho2: 1 }, .1), traves([7.37, 1.87, 1], 40.4, -.95, [[200, 560, 168, 700, 13], [163, 690, 192, 822, 13], [-10, 640, 110, 690, 11], [335, 530, 394, 640, 11], [394, 640, 384, 702, 11], [240, 702, 388, 702, 11], [478, 415, 505, 500, 13], [500, 430, 548, 520, 11]])) },
    74.11: { olha: [[2.72, 4.57, 8.5], [-.83, 1.6, 4.08], 42], leg: 'that', faz: S => { const v = pessoa({ ...SRA, pernaE: [.42, .75], pernaD: [-.1, .12], bracoE: [-.35, 1.5, 1.0], bracoD: [.1, 1.5, .95] }); noDegrau(v, 3.62, .08, .12); v.rotation.y = -.42; v.scale.multiplyScalar(.94); S.add(escada({ ...inteira, trelica: 'fundo' }, .1), v, pente(2.55)); } },
    86.17: { cam: [[8.973, 5.715, 11.396], -.768, -.182, 39.4], leg: 'speed', faz: S => S.add(escada({ ...inteira, preto: 1, trelica: 1, grade: 'verde' }, .1), noDegrau(pessoa({ ...SRA, calca: '#7f95ab', bracoD: [.5, .6, .1] }), 7.6, .05, .2), noDegrau(pessoa({ ...A, calca: '#5674a8', bracoD: [.4, .6, .1] }), 5.6, -.05, .2), noDegrau(pessoa({ pele: '#e8b08a', camisa: '#2f8f6b', calca: '#8fa6b8', cabelo: '#6b3a22', bracoD: [.5, .7, .1] }), 4.8, -.05, .2)) },
    106.07: { so: 1, traco: 1.25, olha: [[0, 2.75, 7.6], [.0, .12, 0], 41], leg: 'the motor', faz: S => S.add(freio()) },
    141.69: { so: 1, traco: 1.15, cam: [[1.575, 4.136, 2.871], -0.433, -0.903, 48.0], leg: 'in', faz: S => S.add(escova()) },
  };
  // t = segundo da referência; entre a chave e a chave + 3 s a escada anda a 0,5 m/s
  const cache = {}, K = Object.keys(Q).map(Number).sort((a, b) => a - b), solta = g => g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
  return { dur: 150, tempos: K, quadro(t) {
    const k = K.filter(x => x <= t + 1e-3 && t < x + 3).at(-1) ?? K[0], q = Q[k]; let c = cache[k];
    if (!c) { c = cache[k] = { S: new THREE.Scene(), g: null, t: -1 }; FACHO.value.w = 0; M.luz(c.S, q.so ? { de: [-5, 12, 8], para: [0, 0, 0], area: 5 } : {}); if (!q.so) c.S.add(shopping(q.furo, q.w)); }
    if (!c.g || (!q.so && c.t !== t)) { if (c.g) { c.S.remove(c.g); solta(c.g); } ANDA.s = (t - k) * .5; c.g = new THREE.Group(); q.faz(c.g); c.S.add(c.g); c.t = t; }
    FACHO.value.w = q.so ? 0 : .07; q.cam ? M.mira(...q.cam) : M.olha(...q.olha); return M.quadro(c.S, q.leg, q);
  } };
}
