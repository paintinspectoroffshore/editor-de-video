// Write-on de texto à mão: a letra "é escrita" da esquerda para a direita, contorno primeiro,
// depois o preenchimento acompanhando a caneta (um ponto vermelho na ponta). Fonte manuscrita (Caveat).
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONTE, ED, cl } from "./_util";

export const EscritaMao: React.FC<{
  texto: string;
  inicio?: number;
  atraso?: number; // frames entre letras
  tamanho?: number;
  cor?: string;
  fonte?: string;
  caneta?: boolean;
}> = ({ texto, inicio = 0, atraso = 3, tamanho = 150, cor = ED.tinta, fonte = FONTE.mao, caneta = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", fontFamily: fonte, fontWeight: 700, fontSize: tamanho, lineHeight: 1.1, whiteSpace: "pre", color: cor }}>
      {texto.split("").map((c, i) => {
        const p = interpolate(f - inicio - i * atraso, [0, atraso * 3], [0, 1], cl);
        const contorno = interpolate(p, [0, 0.55], [1, 0], cl);
        return (
          <span key={i} style={{ position: "relative", display: "inline-block" }}>
            <span style={{ position: "absolute", inset: 0, color: "transparent", WebkitTextStroke: `${Math.max(2, tamanho / 55)}px ${cor}`, opacity: contorno * (p > 0 ? 1 : 0), clipPath: `inset(-10% ${(1 - Math.min(1, p * 1.6)) * 100}% -10% 0)` }}>{c}</span>
            <span style={{ display: "inline-block", clipPath: `inset(-10% ${(1 - p) * 100}% -10% 0)`, opacity: p > 0 ? 1 : 0 }}>{c}</span>
            {caneta && p > 0 && p < 1 && <span style={{ position: "absolute", left: `${p * 100}%`, top: "62%", width: tamanho * 0.1, height: tamanho * 0.1, borderRadius: "50%", background: ED.acento, transform: "translate(-50%,-50%)" }} />}
          </span>
        );
      })}
    </div>
  );
};
