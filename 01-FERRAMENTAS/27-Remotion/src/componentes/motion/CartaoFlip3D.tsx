// 3D falso: cartão que levanta e vira 180° em rotateY (card-flip). Frente e verso são filhos livres.
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { cl } from "./_util";

export const CartaoFlip3D: React.FC<{
  frente: React.ReactNode;
  verso: React.ReactNode;
  inicio?: number;
  largura?: number;
  altura?: number;
}> = ({ frente, verso, inicio = 12, largura = 640, altura = 860 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - inicio, fps, config: { damping: 12, stiffness: 70, mass: 1.1 } });
  const ang = s * 180;
  const lev = Math.sin(Math.min(1, s) * Math.PI); // levanta no meio da virada
  const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: 36, overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  return (
    <div style={{ perspective: 1600 }}>
      <div style={{ position: "relative", width: largura, height: altura, transformStyle: "preserve-3d", transform: `translateZ(${lev * 160}px) rotateY(${ang}deg) rotateZ(${interpolate(s, [0, 1], [-4, 0], cl)}deg)` }}>
        <div style={{ ...face, boxShadow: `${-ang / 6}px ${30 + lev * 40}px ${50 + lev * 40}px rgba(0,0,0,.45)` }}>{frente}</div>
        <div style={{ ...face, transform: "rotateY(180deg)", boxShadow: `${(180 - ang) / 6}px ${30 + lev * 40}px ${50 + lev * 40}px rgba(0,0,0,.45)` }}>{verso}</div>
      </div>
    </div>
  );
};
