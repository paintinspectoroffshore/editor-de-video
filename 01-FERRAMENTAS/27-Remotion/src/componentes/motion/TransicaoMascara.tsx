// Transições por máscara entre duas cenas (iris-mask / clock-wipe / blinds-reveal / curtain-reveal).
// `de` fica embaixo; `para` aparece recortado por clip-path/máscara conforme o progresso.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { cl } from "./_util";

export type TipoMascara = "iris" | "relogio" | "persianas" | "cortina";

export const TransicaoMascara: React.FC<{
  de: React.ReactNode;
  para: React.ReactNode;
  tipo?: TipoMascara;
  inicio?: number;
  duracao?: number;
  centro?: { x: number; y: number };
  largura?: number;
  altura?: number;
}> = ({ de, para, tipo = "iris", inicio = 10, duracao = 24, centro, largura = 1080, altura = 1920 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [inicio, inicio + duracao], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const c = centro ?? { x: largura / 2, y: altura / 2 };
  let estilo: React.CSSProperties = {};
  if (tipo === "iris") {
    const r = p * Math.hypot(largura, altura);
    estilo = { clipPath: `circle(${r}px at ${c.x}px ${c.y}px)` };
  } else if (tipo === "relogio") {
    const ang = p * 360;
    const pts = [`${c.x}px ${c.y}px`, `${c.x}px ${-altura}px`];
    const R = Math.hypot(largura, altura) * 1.5;
    for (let a = 0; a < ang; a += 15) pts.push(`${c.x + Math.sin((a * Math.PI) / 180) * R}px ${c.y - Math.cos((a * Math.PI) / 180) * R}px`);
    pts.push(`${c.x + Math.sin((ang * Math.PI) / 180) * R}px ${c.y - Math.cos((ang * Math.PI) / 180) * R}px`);
    estilo = { clipPath: `polygon(${pts.join(",")})` };
  } else if (tipo === "persianas") {
    const n = 8;
    const g = `linear-gradient(180deg, #000 ${p * 100}%, transparent ${p * 100}%)`;
    estilo = { WebkitMaskImage: g, maskImage: g, WebkitMaskSize: `100% ${100 / n}%`, maskSize: `100% ${100 / n}%`, WebkitMaskRepeat: "repeat", maskRepeat: "repeat" };
  } else {
    estilo = { clipPath: `inset(0 ${50 * (1 - p)}% 0 ${50 * (1 - p)}%)` }; // cortina abrindo do centro
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill>{de}</AbsoluteFill>
      <AbsoluteFill style={estilo}>{para}</AbsoluteFill>
    </AbsoluteFill>
  );
};
