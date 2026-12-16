// VÁRIOS ESTILOS EM UM VÍDEO SÓ (estilo 117). Junta atos, cada um num look, na mesma linha do tempo da narração.
// montarAtos(A, { acento, imagens: ['marca.png'], atos: [{ look: 'palco', falas: 4, cena }, …] })
// cena(A, B, L, i0) devolve { sobre(g, t, i), nota?(t, i) → texto, estado?(t, i), cam?(t, i) }: i0 = índice da 1ª fala do ato; L = ferramentas do look.
// Look novo: crie src/looks/<nome>.js com { plano, chega?|cai?, sai? } e registre em LOOKS (e a legenda dele em base.js).
import { base } from './base.js';
import { palco } from './palco.js';
import { oficina } from './oficina.js';
import { planta } from './planta.js';
export const LOOKS = { palco, oficina, planta };

export async function montarAtos(A, { acento, imagens, atos }) {
  const { INI, k, C } = A; let i0 = 0;
  const at = atos.map(a => { const r = { ...a, i0 }; i0 += a.falas; if (!LOOKS[a.look]) throw new Error('look desconhecido: ' + a.look); return r; });
  if (i0 !== INI.length) throw new Error(`os atos somam ${i0} falas e o roteiro tem ${INI.length}`);
  const de = i => at.findLast(a => i >= a.i0), B = await base(A, { imagens, acento, lookDe: i => de(i).look, iniAto: i => de(i).i0 });
  if (at.filter(a => a.look === 'oficina').length > 1) throw new Error('só um ato 3D (oficina) por vídeo');
  for (const a of at) { a.L = LOOKS[a.look](A, B, a); a.s = a.cena(A, B, a.L, a.i0); }
  const d3 = at.find(a => !a.L.plano), parada = C(0, 5, 20, 0, 4, 0), em3D = i => !!d3 && i >= d3.i0 && i < d3.i0 + d3.falas;
  if (d3 && !d3.s.cam) throw new Error('ato 3D precisa de cam(t, i)');
  const cam = (t, i) => (d3 ? d3.s.cam(t, i) : parada);
  // subquadros do 3D conforme o quanto a câmera anda com o obturador aberto: parada 8, corrida até 28
  const subs = t => { const i = INI.findLastIndex(x => t >= x), h = 0.25 / 24, a = cam(t - h, i), b = cam(t + h, i), r = Math.PI / 180;
    const anda = Math.hypot(...a.alvo.map((v, n) => v - b.alvo[n])) + (Math.abs(a.az - b.az) + Math.abs(a.el - b.el)) * r * 5 + Math.abs(a.dist - b.dist) * 0.3; return Math.round(Math.min(28, Math.max(8, anda / (2 * b.dist * Math.tan(b.fov * r / 2)) * 1920 / 2.2))); };
  const iEm = t => Math.max(0, INI.findLastIndex(x => t >= x));
  return {
    semPadrao: true, cams: INI.map(() => [parada, parada]), poeira: false, ctaFinal: false, veu: () => 0,
    imagem: { tom: 'neutro', exposicao: 1, contraste: 1, saturacao: 1, vinheta: 0.12, grao: 0.008, bloom: 0.1 },
    sub: rasc => t => (!em3D(iEm(t)) ? 1 : rasc ? 3 : subs(t)), so2D: (t, i) => !em3D(i), cam,
    estado(t, i) { if (!d3) return; d3.L.raiz.visible = em3D(i); if (em3D(i)) d3.s.estado?.(t, i); },
    sobre(g, t, i) {
      const n = at.findLastIndex(a => i >= a.i0), a = at[n], prox = at[n + 1]; g.save(); g.scale(k, k); g.textBaseline = 'alphabetic';
      a.s.sobre(g, t, i); if (n > 0) a.L.chega?.(g, t, INI[a.i0]);
      if (prox) (prox.L.cai || a.L.sai)?.(g, t, INI[prox.i0]);
      B.legenda(g, t, i); const nota = a.s.nota?.(t, i); if (nota) a.L.nota(g, nota); g.restore();   // nota: aviso ou fonte sob a legenda
    },
  };
}
