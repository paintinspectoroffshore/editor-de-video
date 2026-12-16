// A vaga mais disputada do mundo · 3 looks: Dark Keynote (0–3), Teardown 3D (4–6), Blueprint (7–11)
import { base } from './cena_base.js';
import { palco } from './cena_palco.js';
import { oficina } from './cena_oficina.js';
import { planta } from './cena_planta.js';

export default async function montar(A) {
  const B = await base(A), { k } = A;
  const ato1 = palco(A, B), ato2 = oficina(A, B), ato3 = planta(A, B);
  // subquadros do 3D conforme o quanto a câmera anda na tela enquanto o obturador está aberto: parada 8, corrida até 28
  const subs = t => { const i = A.INI.findLastIndex(x => t >= x), h = 0.25 / 24, a = ato2.cam(t - h, i), b = ato2.cam(t + h, i), r = Math.PI / 180;
    const anda = Math.hypot(...a.alvo.map((v, n) => v - b.alvo[n])) + (Math.abs(a.az - b.az) + Math.abs(a.el - b.el)) * r * 5 + Math.abs(a.dist - b.dist) * 0.3, px = anda / (2 * b.dist * Math.tan(b.fov * r / 2)) * 1920; return Math.round(Math.min(28, Math.max(8, px / 2.2))); };
  return {
    semPadrao: true, cams: A.INI.map(() => [A.C(0, 5, 20, 0, 4, 0), A.C(0, 5, 20, 0, 4, 0)]), poeira: false, ctaFinal: false, veu: () => 0,
    imagem: { tom: 'neutro', exposicao: 1, contraste: 1, saturacao: 1, vinheta: 0.12, grao: 0.008, bloom: 0.1 },
    sub: rasc => t => (t < A.INI[4] || t >= A.INI[7] ? 1 : rasc ? 3 : subs(t)),   // 2D não precisa de subquadro
    so2D: (t, i) => i < 4 || i >= 7,   // palco e planta cobrem a tela: pula o 3D
    cam: (t, i) => ato2.cam(t, i),
    estado: (t, i) => ato2.estado(t, i),
    sobre(ctx, t, i) {
      ctx.save(); ctx.scale(k, k); ctx.textBaseline = 'alphabetic';
      if (i < 4) ato1(ctx, t, i); else if (i < 7) { ato2.sobre(ctx, t, i); ato3.cai?.(ctx, t, i); } else ato3(ctx, t, i);
      B.legenda(ctx, t, i);
      if (i >= 4 && i < 7) B.T(ctx, i === 6 ? 'contador e balança: ilustração, sem escala' : 'modelo ilustrativo', 540, 1640, 25, { f: 'Mono', p: 500, c: 'rgba(241,239,233,.62)' });
      ctx.restore();
    },
  };
}
