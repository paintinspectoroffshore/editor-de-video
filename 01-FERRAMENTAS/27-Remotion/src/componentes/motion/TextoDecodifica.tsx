// Texto "hacker": letras embaralhadas se resolvem uma a uma (flip-decode-text / hologram-text-boot).
import React from "react";
import { useCurrentFrame } from "remotion";
import { FONTE, rnd } from "./_util";

const GLIFOS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/";

export const TextoDecodifica: React.FC<{ texto: string; inicio?: number; atraso?: number; tamanho?: number; cor?: string; corRuido?: string; fonte?: string; peso?: number }> = ({
  texto, inicio = 0, atraso = 2, tamanho = 96, cor = "#7dffb2", corRuido = "#2f8f5a", fonte = FONTE.mono, peso = 700,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: fonte, fontWeight: peso, fontSize: tamanho, letterSpacing: 4, whiteSpace: "pre", textAlign: "center", textTransform: fonte === FONTE.mono ? "uppercase" : "none" }}>
      {texto.split("").map((c, i) => {
        const resolve = inicio + 6 + i * atraso;
        if (c === " ") return <span key={i}> </span>;
        if (f >= resolve) return <span key={i} style={{ color: cor, textShadow: fonte === FONTE.mono ? `0 0 ${f - resolve < 4 ? 24 : 8}px ${cor}` : "none" }}>{c}</span>;
        if (f < inicio) return <span key={i} style={{ opacity: 0 }}>{c}</span>;
        const g = GLIFOS[Math.floor(rnd(i * 31 + Math.floor(f / 2) * 7) * GLIFOS.length)];
        return <span key={i} style={{ color: corRuido }}>{g}</span>;
      })}
    </div>
  );
};
