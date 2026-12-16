// Glitch com separação RGB e fatias deslocadas, em rajadas (glitch-rgb-split / glitch-scan-band).
import React from "react";
import { useCurrentFrame } from "remotion";
import { FONTE, rnd } from "./_util";

export const GlitchRGB: React.FC<{ texto: string; tamanho?: number; cor?: string; intensidade?: number; corA?: string; corB?: string; mistura?: React.CSSProperties["mixBlendMode"]; fonte?: string; maiuscula?: boolean }> = ({ texto, tamanho = 170, cor = "#fff", intensidade = 1, corA = "#ff2a55", corB = "#19e3ff", mistura = "screen", fonte = FONTE.titulo, maiuscula = true }) => {
  const f = useCurrentFrame();
  const bloco = Math.floor(f / 3);
  // rajada: ~40% dos blocos têm glitch forte; o resto só um tremor leve
  const forte = rnd(bloco * 3.7) > 0.6;
  const amp = (forte ? 22 : 3) * intensidade;
  const dx = (rnd(bloco * 1.3) - 0.5) * 2 * amp;
  const dy = (rnd(bloco * 2.1) - 0.5) * (forte ? 8 : 1);
  const base: React.CSSProperties = { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonte, fontSize: tamanho, textTransform: maiuscula ? "uppercase" : "none", whiteSpace: "pre", textAlign: "center", lineHeight: 1 };
  return (
    <div style={{ position: "relative", width: 1000, height: tamanho * 1.3 }}>
      <div style={{ ...base, color: corA, mixBlendMode: mistura, transform: `translate(${-dx}px,${dy}px)` }}>{texto}</div>
      <div style={{ ...base, color: corB, mixBlendMode: mistura, transform: `translate(${dx}px,${-dy}px)` }}>{texto}</div>
      <div style={{ ...base, color: cor, mixBlendMode: mistura === "screen" ? "screen" : "normal" }}>{texto}</div>
      {forte &&
        [0, 1, 2].map((k) => {
          const top = rnd(bloco + k * 9) * 80;
          const h = 6 + rnd(bloco * k + 4) * 14;
          const off = (rnd(bloco * 5 + k) - 0.5) * 120 * intensidade;
          return <div key={k} style={{ ...base, color: cor, clipPath: `inset(${top}% 0 ${100 - top - h}% 0)`, transform: `translateX(${off}px)` }}>{texto}</div>;
        })}
    </div>
  );
};
