// Garrafa térmica (prova da skill objeto-3d-realista em objeto de revolução): aço escovado, faixa pintada,
// rótulo que abraça o corpo, tampa com estrias e rosca, alça de borracha, base com anel e gravação.
// Base em y = 0. pose(k): k abre a tampa (0 fechada · 1 desenroscada e levantada).
import * as THREE from 'three';
import { MAT } from '../estudio.js';
import { torno, cilindro, tubo, instancias, rotuloCilindro, caixa } from '../detalhe.js';

const R = 0.38, H = 2.1;
export default function criar() {
  const g = new THREE.Group(); g.name = 'garrafa';
  const aco = MAT.aluminio('#c8cacd', { r: 0.3 }), polido = MAT.polido('#e4e5e7', 0.14);
  const pintura = MAT.pintura('#141414', { r: 0.55, verniz: 0.2 }), amarelo = MAT.pintura('#f2b51c', { r: 0.35, verniz: 0.5 });
  const borracha = MAT.borracha('#1a1a1a');

  // corpo por torno: perfil com ombro, cintura leve e espessura de parede (sobe por fora, desce por dentro)
  const perfil = [[0, 0.02], [R - 0.03, 0], [R, 0.03], [R, 0.25], [R - 0.012, 0.9], [R, 1.55], [R, 1.7], [R - 0.07, 1.86], [0.22, 1.92], [0.22, 1.98], [0.2, 1.98], [0.2, 1.9], [0, 1.9]];
  g.add(torno(perfil, aco, 96));
  // faixa pintada preta no meio (pintura sobre metal) + anel polido de base
  const faixa = cilindro(R + 0.003, 0.7, pintura, 0, 0.95, 0, 'y', 96, R - 0.009); g.add(faixa);
  g.add(cilindro(R + 0.004, 0.025, polido, 0, 0.04, 0, 'y', 96));
  // rótulo em PT-BR que abraça a faixa (só a frente: arco de 140°)
  const rot = rotuloCilindro(R + 0.006, 0.42, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = '#f2b51c'; c.font = `bold ${h * 0.34}px Inter, Arial, sans-serif`; c.textAlign = 'center'; c.fillText('TÉRMICA', w / 2, h * 0.45);
    c.fillStyle = '#f1efe9'; c.font = `${h * 0.13}px Inter, Arial, sans-serif`; c.fillText('quente 12 h · gelado 24 h', w / 2, h * 0.72);
    c.fillStyle = '#f2b51c'; c.fillRect(w * 0.3, h * 0.84, w * 0.4, h * 0.03);
  }, { arco: THREE.MathUtils.degToRad(140) });
  rot.material.transparent = true; rot.material.alphaTest = 0.02; rot.position.y = 0.97; rot.rotation.y = 0; g.add(rot);

  // tampa: corpo + 36 estrias de pegada (instanciadas) + topo amarelo com anel + rosca visível
  const tampa = new THREE.Group(); tampa.position.y = 1.9; g.add(tampa);
  tampa.add(cilindro(0.27, 0.26, pintura, 0, 0.13, 0, 'y', 64));
  const estrias = []; for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; estrias.push({ p: [Math.sin(a) * 0.27, 0.13, Math.cos(a) * 0.27], s: [0.018, 0.2, 0.018], r: [0, a, 0] }); }
  tampa.add(instancias(new THREE.CylinderGeometry(1, 1, 1, 8), pintura, estrias));
  tampa.add(cilindro(0.255, 0.03, amarelo, 0, 0.27, 0, 'y', 64));
  tampa.add(cilindro(0.262, 0.012, polido, 0, 0.255, 0, 'y', 64));
  // rosca: hélice fina no gargalo (aparece quando a tampa sobe)
  const pts = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 6; pts.push([Math.sin(a) * 0.205, 1.9 + 0.012 + i / 120 * 0.06, Math.cos(a) * 0.205]); }
  g.add(tubo(pts, 0.006, aco, 240));
  // alça de borracha presa na tampa (curva suave, nunca reta)
  tampa.add(tubo([[-0.24, 0.1, 0], [-0.4, 0.28, 0], [-0.3, 0.5, 0], [0, 0.58, 0], [0.3, 0.5, 0], [0.4, 0.28, 0], [0.24, 0.1, 0]], 0.035, borracha, 96));
  for (const s of [-1, 1]) tampa.add(caixa(0.06, 0.08, 0.09, borracha, s * 0.255, 0.1, 0, 0.02));

  const pose = k => { tampa.position.y = 1.9 + 0.35 * k; tampa.rotation.y = -k * Math.PI * 3; };
  pose(0);
  return { grupo: g, pose, partes: { tampa } };
}
