// Pincel natural em SVG (ideia do p5.brush, MIT): um traço vira um feixe de cerdas com largura
// afinando nas pontas, opacidade variável, "pincel seco" (cerdas que acabam antes) e borda áspera.
// Implementação própria, sem dependências. Desenha sozinho entre inicio e inicio+duracao.
import React, { useId } from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { cl, rnd } from "./_util";

type P = { x: number; y: number };

/** Amostra uma spline Catmull-Rom que passa por todos os pontos. */
export function amostrarSpline(pts: P[], passos = 14): P[] {
  if (pts.length < 3) return pts;
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < passos; s++) {
      const t = s / passos, t2 = t * t, t3 = t2 * t;
      const c = (a: number, b: number, c_: number, d: number) => 0.5 * (2 * b + (-a + c_) * t + (2 * a - 5 * b + 4 * c_ - d) * t2 + (-a + 3 * b - 3 * c_ + d) * t3);
      out.push({ x: c(p0.x, p1.x, p2.x, p3.x), y: c(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export const PincelTraco: React.FC<{
  pontos: P[];
  largura?: number;
  cor?: string;
  cerdas?: number;
  semente?: number;
  inicio?: number;
  duracao?: number;
  seco?: number; // 0..1: quanto de "pincel seco" (falhas) no fim do traço
  largura_tela?: number;
  altura_tela?: number;
  opacidade?: number;
}> = ({ pontos, largura = 70, cor = "#16130f", cerdas = 18, semente = 1, inicio = 0, duracao = 24, seco = 0.6, largura_tela = 1080, altura_tela = 1920, opacidade = 1 }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const prog = interpolate(f, [inicio, inicio + duracao], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const s = amostrarSpline(pontos);
  const n = s.length;
  // normais suavizadas
  const nor = s.map((p, i) => {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    return { x: -dy / l, y: dx / l };
  });
  const afina = (i: number) => Math.min(1, Math.sin((i / (n - 1)) * Math.PI) * 2.2 + 0.18); // ponta fina nos dois lados
  const bristles = Array.from({ length: cerdas }, (_, k) => {
    const off = (k / (cerdas - 1) - 0.5) * 2; // -1..1 no feixe
    const corta = rnd(semente * 13 + k * 7.1) < seco ? 0.55 + rnd(semente + k * 3.3) * 0.45 : 1; // cerda seca acaba antes
    let d = "";
    s.forEach((p, i) => {
      const ruido = (rnd(semente * 5 + k * 17 + i * 0.37) - 0.5) * largura * 0.08;
      const lado = off * (largura / 2) * afina(i) + ruido;
      d += `${i ? "L" : "M"}${(p.x + nor[i].x * lado).toFixed(1)},${(p.y + nor[i].y * lado).toFixed(1)} `;
    });
    return { d, op: 0.35 + rnd(semente * 3 + k * 5.5) * 0.55, w: (largura / cerdas) * (1.5 + rnd(k * 2.2 + semente) * 1.2), corta };
  });
  return (
    <svg width={largura_tela} height={altura_tela} viewBox={`0 0 ${largura_tela} ${altura_tela}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id={`asp-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={semente} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        </filter>
      </defs>
      <g filter={`url(#asp-${id})`} stroke={cor} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {bristles.map((b, k) => {
          const p = Math.min(1, prog / b.corta); // cerdas curtas terminam mais cedo
          return <path key={k} d={b.d} strokeWidth={b.w} opacity={b.op * opacidade} pathLength={1} strokeDasharray={`${b.corta} 1`} strokeDashoffset={b.corta - p * b.corta} />;
        })}
      </g>
    </svg>
  );
};
