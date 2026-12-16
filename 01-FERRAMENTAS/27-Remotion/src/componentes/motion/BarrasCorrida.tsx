// Barras em corrida (bar-chart-race): ranking horizontal que se reordena conforme o valor muda por etapa.
// Cada item tem `valores[etapa]`; posição e largura interpolam suavemente entre etapas.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { FONTE, ED, cl } from "./_util";

export type ItemCorrida = { rotulo: string; valores: number[]; cor?: string };

export const BarrasCorrida: React.FC<{
  itens: ItemCorrida[];
  rotulosEtapa?: string[];
  inicio?: number;
  framesPorEtapa?: number;
  largura?: number;
  altura?: number; // altura de cada linha
  corPadrao?: string;
  corDestaque?: string;
  corTexto?: string;
}> = ({ itens, rotulosEtapa, inicio = 0, framesPorEtapa = 22, largura = 920, altura = 84, corPadrao = ED.tinta, corDestaque = ED.acento, corTexto = ED.tinta }) => {
  const f = useCurrentFrame();
  const etapas = itens[0].valores.length;
  const tt = Math.max(0, f - inicio) / framesPorEtapa;
  const e0 = Math.min(etapas - 1, Math.floor(tt));
  const e1 = Math.min(etapas - 1, e0 + 1);
  const fr = Easing.inOut(Easing.cubic)(Math.min(1, tt - e0));
  const rank = (e: number) => {
    const ord = itens.map((it, i) => ({ i, v: it.valores[e] })).sort((a, b) => b.v - a.v);
    const r: number[] = [];
    ord.forEach((o, k) => (r[o.i] = k));
    return r;
  };
  const r0 = rank(e0), r1 = rank(e1);
  const vals = itens.map((it) => it.valores[e0] + (it.valores[e1] - it.valores[e0]) * fr);
  const max = Math.max(...vals, 1);
  const lider = vals.indexOf(Math.max(...vals));
  const entra = interpolate(f, [inicio, inicio + 10], [0, 1], cl);
  return (
    <div style={{ position: "relative", width: largura, height: altura * itens.length * 1.25, fontFamily: FONTE.corpo, color: corTexto, opacity: entra }}>
      {rotulosEtapa && <div style={{ position: "absolute", right: 0, top: -altura * 1.6, fontFamily: FONTE.serif, fontSize: altura * 1.5, fontWeight: 800, color: ED.cinza, opacity: 0.45 }}>{rotulosEtapa[Math.round(e0 + fr)] ?? ""}</div>}
      {itens.map((it, i) => {
        const y = (r0[i] + (r1[i] - r0[i]) * fr) * altura * 1.25;
        const w = (vals[i] / max) * (largura - 330);
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: y, width: largura, height: altura, display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 200, textAlign: "right", fontSize: altura * 0.42, fontWeight: 700 }}>{it.rotulo}</div>
            <div style={{ width: w, height: altura * 0.62, background: it.cor ?? (i === lider ? corDestaque : corPadrao) }} />
            <div style={{ fontFamily: FONTE.serif, fontWeight: 800, fontSize: altura * 0.55 }}>{Math.round(vals[i])}</div>
          </div>
        );
      })}
    </div>
  );
};
