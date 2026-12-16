// Texto 3D falso: cada letra vira em rotateX com perspectiva, em cascata (letter-flip-3d / char-stagger).
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONTE, cl, easeOut } from "./_util";

export const LetrasFlip3D: React.FC<{ texto: string; inicio?: number; atraso?: number; tamanho?: number; cor?: string; fonte?: string; maiuscula?: boolean }> = ({
  texto, inicio = 0, atraso = 2, tamanho = 150, cor = "#fff", fonte = FONTE.titulo, maiuscula = true,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ perspective: 900, display: "flex", justifyContent: "center", fontFamily: fonte, fontSize: tamanho, color: cor, textTransform: maiuscula ? "uppercase" : "none", whiteSpace: "pre" }}>
      {texto.split("").map((c, i) => {
        const p = easeOut(interpolate(f - inicio - i * atraso, [0, 16], [0, 1], cl));
        return (
          <span key={i} style={{ display: "inline-block", transformOrigin: "50% 100%", transform: `rotateX(${(1 - p) * -95}deg) translateY(${(1 - p) * 40}px)`, opacity: p, textShadow: maiuscula ? `0 ${(1 - p) * 30}px 30px rgba(0,0,0,.4)` : "none" }}>
            {c}
          </span>
        );
      })}
    </div>
  );
};
