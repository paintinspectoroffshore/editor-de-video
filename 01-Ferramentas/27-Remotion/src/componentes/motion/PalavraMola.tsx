// Texto cinético: cada palavra entra com mola (overshoot), leve rotação e atraso em cascata.
// Fonte da técnica: awesome-ai-motion (spring-overshoot, kinetic-beats, char-stagger).
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { FONTE, cl } from "./_util";

export const PalavraMola: React.FC<{
  texto: string;
  inicio?: number;
  atraso?: number;
  tamanho?: number;
  cor?: string;
  destaque?: string[];
  corDestaque?: string;
  fonte?: string;
  maiuscula?: boolean;
}> = ({ texto, inicio = 0, atraso = 5, tamanho = 130, cor = "#fff", destaque = [], corDestaque = "#ffd23f", fonte = FONTE.titulo, maiuscula = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${tamanho * 0.28}px`, fontFamily: fonte, fontSize: tamanho, lineHeight: 1.05, textTransform: maiuscula ? "uppercase" : "none", color: cor, textAlign: "center" }}>
      {texto.split(" ").map((p, i) => {
        const t = f - inicio - i * atraso;
        const s = spring({ frame: t, fps, config: { damping: 7, stiffness: 170, mass: 0.7 } });
        const rot = interpolate(s, [0, 1], [i % 2 ? 12 : -12, 0], cl);
        const dest = destaque.map((d) => d.toLowerCase()).includes(p.toLowerCase());
        return (
          <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - s) * 90}px) scale(${0.3 + 0.7 * s}) rotate(${rot}deg)`, opacity: Math.min(1, Math.max(0, t / 3)), color: dest ? corDestaque : cor }}>
            {p}
          </span>
        );
      })}
    </div>
  );
};
