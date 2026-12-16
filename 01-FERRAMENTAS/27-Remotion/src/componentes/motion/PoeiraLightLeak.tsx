// Acabamento de cinema em SVG/CSS: poeira flutuando, riscos de película e light leak (vazamento de luz) que varre.
// Ref: awesome-ai-motion light-sweep, claude-motion-studio super8/god-rays. Coloque por cima da cena.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { rnd, cl } from "./_util";

export const PoeiraLightLeak: React.FC<{
  poeira?: number;
  riscos?: boolean;
  leak?: boolean;
  corLeak?: string;
  corLeak2?: string;
  corPoeira?: string;
  intensidade?: number;
  duracao?: number;
}> = ({ poeira = 70, riscos = true, leak = true, corLeak = "#ff8a3d", corLeak2 = "#ff3d81", corPoeira = "#fff", intensidade = 1, duracao = 60 }) => {
  const f = useCurrentFrame();
  const W = 1080, H = 1920;
  const p = interpolate(f, [0, duracao], [0, 1], cl);
  const pisca = 0.75 + rnd(Math.floor(f / 2)) * 0.25;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {leak && (
        <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.85 * intensidade * pisca, background: `radial-gradient(ellipse 55% 38% at ${-10 + p * 75}% ${18 + Math.sin(p * 3) * 6}%, ${corLeak}cc 0%, ${corLeak2}66 45%, transparent 75%), radial-gradient(ellipse 35% 50% at ${105 - p * 40}% ${85 - p * 20}%, ${corLeak2}88 0%, transparent 70%)` }} />
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: poeira }, (_, i) => {
          const r = 1.2 + rnd(i * 3.3) * 4.2;
          const x = (rnd(i * 1.9) * W + f * (0.4 + rnd(i * 5.1) * 1.4) * (i % 2 ? 1 : -1) + W * 4) % W;
          const y = (rnd(i * 7.7) * H + f * (0.6 + rnd(i * 2.2) * 1.6) + H * 4) % H;
          const o = (0.25 + rnd(i * 9.1) * 0.6) * (0.5 + 0.5 * Math.sin(f / 4 + i)) * intensidade;
          return <circle key={i} cx={x} cy={y} r={r} fill={corPoeira} opacity={o} />;
        })}
        {riscos &&
          Array.from({ length: 5 }, (_, k) => {
            const b = Math.floor(f / 3);
            if (rnd(b * 5 + k) <= 0.72) return null;
            const x = rnd(b * 11 + k * 3) * W;
            const y0 = rnd(k + b) * H * 0.5;
            return <line key={k} x1={x} x2={x + (rnd(k * 9 + b) - 0.5) * 8} y1={y0} y2={y0 + 300 + rnd(k + 8) * 900} stroke={corPoeira} strokeWidth={1.6} opacity={0.35 * intensidade} />;
          })}
      </svg>
    </AbsoluteFill>
  );
};
