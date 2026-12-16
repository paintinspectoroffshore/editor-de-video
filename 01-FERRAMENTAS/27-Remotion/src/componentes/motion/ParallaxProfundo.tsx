// Profundidade falsa (deep-parallax / dolly): camadas deslizam em velocidades diferentes conforme a
// profundidade (0 = fundo parado, 1 = frente), com a câmera derivando e dando zoom lento.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export type CamadaParallax = { profundidade: number; children: React.ReactNode };

export const ParallaxProfundo: React.FC<{
  camadas: CamadaParallax[];
  deriva?: number; // pixels de deslocamento total da câmera
  zoom?: number; // zoom final (1 = sem zoom)
  duracao?: number;
}> = ({ camadas, deriva = 260, zoom = 1.18, duracao = 60 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, duracao], [-0.5, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z = interpolate(f, [0, duracao], [1, zoom], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {camadas.map((c, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, transform: `translate(${-t * deriva * c.profundidade * 2}px, ${t * deriva * 0.2 * c.profundidade}px) scale(${1 + (z - 1) * c.profundidade})`, willChange: "transform" }}>
          {c.children}
        </div>
      ))}
    </div>
  );
};
