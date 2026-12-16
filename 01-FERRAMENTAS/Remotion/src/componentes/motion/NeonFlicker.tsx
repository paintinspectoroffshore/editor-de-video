// Letreiro neon que liga piscando e depois zumbe de leve (neon-sign-flicker).
import React from "react";
import { useCurrentFrame } from "remotion";
import { FONTE, rnd } from "./_util";

export const NeonFlicker: React.FC<{ texto: string; inicio?: number; tamanho?: number; cor?: string; fonte?: string; maiuscula?: boolean }> = ({ texto, inicio = 4, tamanho = 150, cor = "#ff3df2", fonte = FONTE.titulo, maiuscula = true }) => {
  const t = useCurrentFrame() - inicio;
  // sequência de acendidas falhas antes de firmar (t >= 26)
  const falhas = [2, 5, 6, 11, 14, 19, 20, 24];
  const aceso = t >= 26 || falhas.includes(Math.floor(t));
  const zumbido = t >= 26 ? 0.92 + rnd(Math.floor(t / 2)) * 0.08 : 1;
  const k = t < 0 ? 0 : aceso ? zumbido : 0.12;
  return (
    <div style={{ fontFamily: fonte, fontSize: tamanho, textTransform: maiuscula ? "uppercase" : "none", textAlign: "center", color: `rgba(255,255,255,${0.35 + k * 0.65})`, textShadow: k > 0.5 ? `0 0 6px ${cor}, 0 0 20px ${cor}, 0 0 50px ${cor}, 0 0 90px ${cor}` : `0 0 4px ${cor}55`, opacity: 0.35 + k * 0.65, lineHeight: 1.1, whiteSpace: "pre-line" }}>
      {texto}
    </div>
  );
};
