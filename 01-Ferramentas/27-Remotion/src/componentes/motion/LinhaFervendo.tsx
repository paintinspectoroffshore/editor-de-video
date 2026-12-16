// Traço "fervendo" (line-boil): o contorno de qualquer filho treme como animação feita a mão.
// O deslocamento troca de semente a cada `passo` frames (12 fps visuais), sem CSS animation.
import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

export const LinhaFervendo: React.FC<{ children: React.ReactNode; forca?: number; passo?: number; frequencia?: number }> = ({ children, forca = 6, passo = 3, frequencia = 0.02 }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const seed = Math.floor(f / passo) % 6;
  return (
    <>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={`boil-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency={frequencia} numOctaves={2} seed={seed + 1} result="r" />
          <feDisplacementMap in="SourceGraphic" in2="r" scale={forca} />
        </filter>
      </svg>
      <div style={{ filter: `url(#boil-${id})` }}>{children}</div>
    </>
  );
};
