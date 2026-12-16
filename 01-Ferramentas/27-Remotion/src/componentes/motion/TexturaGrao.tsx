// Textura por cima de tudo (film-grain / papel): grão de filme que muda a cada 2 frames + vinheta opcional.
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const TexturaGrao: React.FC<{ intensidade?: number; vinheta?: number; escala?: number; modo?: "overlay" | "multiply" | "screen" }> = ({ intensidade = 0.22, vinheta = 0.45, escala = 0.8, modo = "overlay" }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const seed = Math.floor(f / 2) % 9;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, mixBlendMode: modo, opacity: intensidade * 3 }}>
        <filter id={`gr-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency={escala} numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#gr-${id})`} />
      </svg>
      {vinheta > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${vinheta}) 100%)` }} />}
    </AbsoluteFill>
  );
};
