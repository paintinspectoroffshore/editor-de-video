// Aquarela / tinta escorrendo (para o estilo Ink Doodle): uma mancha de pigmento cresce com borda irregular
// e pingos descem em velocidades diferentes. Ref: animation-styles 11_watercolour, awesome-ai-motion ink-bleed.
import React, { useId } from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { cl, rnd } from "./_util";

export const TintaEscorrendo: React.FC<{
  x?: number;
  y?: number;
  raio?: number;
  cor?: string;
  inicio?: number;
  duracao?: number;
  pingos?: number;
  semente?: number;
  largura_tela?: number;
  altura_tela?: number;
}> = ({ x = 540, y = 700, raio = 230, cor = "#2c6fa3", inicio = 0, duracao = 26, pingos = 7, semente = 3, largura_tela = 1080, altura_tela = 1920 }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const g = interpolate(f, [inicio, inicio + duracao], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const manchas = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 + rnd(semente + i) * 0.8;
    const d = raio * (0.25 + rnd(semente * 2 + i) * 0.45);
    return { cx: x + Math.cos(a) * d * g, cy: y + Math.sin(a) * d * g, r: raio * (0.38 + rnd(semente * 3 + i) * 0.3) * g };
  });
  return (
    <svg width={largura_tela} height={altura_tela} viewBox={`0 0 ${largura_tela} ${altura_tela}`} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply" }}>
      <defs>
        <filter id={`aq-${id}`} x="-30%" y="-30%" width="160%" height="260%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={4} seed={semente} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={46} result="d" />
          <feGaussianBlur in="d" stdDeviation={2.2} />
        </filter>
      </defs>
      <g filter={`url(#aq-${id})`} fill={cor}>
        {manchas.map((m, i) => <circle key={i} cx={m.cx} cy={m.cy} r={m.r} opacity={0.34} />)}
        <circle cx={x} cy={y} r={raio * 0.7 * g} opacity={0.4} />
        {Array.from({ length: pingos }, (_, i) => {
          const px = x + (i / (pingos - 1) - 0.5) * raio * 1.3 + (rnd(semente + i * 5) - 0.5) * 30;
          const larg = 10 + rnd(semente + i * 3) * 16;
          const ini = inicio + duracao * 0.5 + rnd(semente + i * 7) * 14;
          const comp = (60 + rnd(semente + i * 11) * 360) * interpolate(f, [ini, ini + 50 + rnd(i) * 30], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
          const y0 = y + raio * 0.4 * g;
          return (
            <g key={i} opacity={0.55}>
              <rect x={px - larg / 2} y={y0} width={larg} height={comp} rx={larg / 2} />
              <circle cx={px} cy={y0 + comp} r={larg * 0.85} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};
