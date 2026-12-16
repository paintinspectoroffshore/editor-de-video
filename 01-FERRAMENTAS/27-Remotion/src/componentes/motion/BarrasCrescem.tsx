// Gráfico de barras horizontais que crescem em cascata, com número contando junto (bar-grow / bar-chart-race).
import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { FONTE, ED } from "./_util";

export type DadoBarra = { rotulo: string; valor: number; cor?: string };

export const BarrasCrescem: React.FC<{
  dados: DadoBarra[];
  largura?: number;
  inicio?: number;
  atraso?: number;
  sufixo?: string;
  corTexto?: string;
  corPadrao?: string;
  tamanho?: number;
  editorial?: boolean;
}> = ({ dados, largura = 900, inicio = 0, atraso = 6, sufixo = "", corTexto = "#fff", corPadrao = "#19e3ff", tamanho = 46, editorial = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...dados.map((d) => d.valor));
  return (
    <div style={{ width: largura, display: "flex", flexDirection: "column", gap: tamanho * 0.7, fontFamily: FONTE.corpo, color: corTexto }}>
      {dados.map((d, i) => {
        const s = spring({ frame: f - inicio - i * atraso, fps, config: { damping: 14, stiffness: 90, mass: 0.9 } });
        const w = Math.max(0, s) * (d.valor / max) * (largura - 40);
        return (
          <div key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: tamanho * 0.62, fontWeight: 700, marginBottom: 8, opacity: Math.min(1, Math.max(0, s) * 2) }}>
              <span>{d.rotulo}</span>
              <span style={{ fontFamily: editorial ? FONTE.serif : FONTE.mono }}>{Math.round(d.valor * Math.min(1, Math.max(0, s)))}{sufixo}</span>
            </div>
            <div style={{ height: editorial ? tamanho * 0.55 : tamanho, background: editorial ? "transparent" : "rgba(255,255,255,.08)", borderRadius: editorial ? 0 : tamanho / 2 }}>
              <div style={{ width: w, height: "100%", borderRadius: editorial ? 0 : tamanho / 2, background: editorial ? (i === 0 ? ED.acento : ED.tinta) : (d.cor ?? corPadrao), boxShadow: editorial ? "none" : `0 0 28px ${d.cor ?? corPadrao}66` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
