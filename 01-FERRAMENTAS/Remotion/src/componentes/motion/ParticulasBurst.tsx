// Explosão de partículas/confete (particle-burst): saem de um ponto, sobem, caem com gravidade e somem.
// Totalmente determinístico (semente fixa), sem estado.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rnd } from "./_util";

export const ParticulasBurst: React.FC<{
  x?: number;
  y?: number;
  n?: number;
  inicio?: number;
  duracao?: number;
  forca?: number;
  gravidade?: number;
  cores?: string[];
  semente?: number;
}> = ({ x = 540, y = 900, n = 70, inicio = 0, duracao = 50, forca = 26, gravidade = 1.1, cores = ["#ffd23f", "#ff4d6d", "#19e3ff", "#7dffb2", "#fff"], semente = 1 }) => {
  const t = useCurrentFrame() - inicio;
  if (t < 0 || t > duracao) return null;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = rnd(semente + i * 1.7) * Math.PI * 2;
        const v = forca * (0.35 + rnd(semente + i * 2.9) * 0.9);
        const arrasto = Math.pow(0.93, t); // desacelera
        const px = x + Math.cos(a) * v * ((1 - arrasto) / 0.07);
        const py = y + Math.sin(a) * v * ((1 - arrasto) / 0.07) + 0.5 * gravidade * t * t * 0.55;
        const vida = 1 - t / duracao;
        const tam = 12 + rnd(semente + i * 4.1) * 22;
        const forma = i % 3;
        return (
          <div key={i} style={{ position: "absolute", left: px, top: py, width: tam, height: forma === 1 ? tam * 0.4 : tam, borderRadius: forma === 0 ? "50%" : 3, background: cores[i % cores.length], opacity: Math.min(1, vida * 1.6), transform: `rotate(${t * (6 + rnd(i) * 14)}deg) scale(${0.4 + vida * 0.6})` }} />
        );
      })}
    </div>
  );
};
