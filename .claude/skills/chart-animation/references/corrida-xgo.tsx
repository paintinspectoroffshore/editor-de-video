// Corrida de barras (X-GO): versão corrigida do bar-chart-race.md para Reel 9:16.
// O original usa o ranking inteiro (0,1,2…) e a barra PULA na ultrapassagem; aqui a posição é contínua e ela desliza.
// Sem d3. Copie para 01-Ferramentas/27-Remotion/src/<slug>/ e troque dados, cores e fonte. A fonte do dado é obrigatória.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export type Linha = { data: string; valores: Record<string, number> };
export type CorridaProps = {
  titulo: string;
  fonte: string;
  unidade?: string;
  linhas: Linha[];
  cores: Record<string, string>;
  segPorLinha?: number;
  introSeg?: number;
};

const suave = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const num = new Intl.NumberFormat("pt-BR");

// duração = introSeg + (linhas - 1) * segPorLinha + 2,5 s de pausa final
export const Corrida: React.FC<CorridaProps> = ({ titulo, fonte, unidade = "", linhas, cores, segPorLinha = 1.5, introSeg = 1 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const nomes = Object.keys(linhas[0].valores);
  const pos = Math.min(Math.max((frame / fps - introSeg) / segPorLinha, 0), linhas.length - 1);
  const i = Math.min(Math.floor(pos), linhas.length - 2);
  const f = suave(pos - i);
  const valor = (n: string) => linhas[i].valores[n] + (linhas[i + 1].valores[n] - linhas[i].valores[n]) * f;
  const max = Math.max(...nomes.map(valor));
  // posição contínua: soma de "quanto cada rival está na frente" (0 a 1), com transição em ~3% do líder
  const lugar = (n: string) =>
    nomes.reduce((s, o) => (o === n ? s : s + 1 / (1 + Math.exp(-(valor(o) - valor(n)) / (max * 0.012)))), 0);

  const m = width * 0.07;
  const topo = height * 0.24;
  const passo = (height * 0.52) / nomes.length;
  const barra = passo * 0.5;
  const larg = width - m * 2 - width * 0.2;
  return (
    <AbsoluteFill style={{ background: "#f1ede4", color: "#1c1b19", fontFamily: "Inter, Arial, sans-serif" }}>
      <div style={{ position: "absolute", left: m, right: m, top: height * 0.1, fontSize: width * 0.07, fontWeight: 800, lineHeight: 1.05 }}>{titulo}</div>
      {nomes.map((n) => (
        <div key={n} style={{ position: "absolute", left: m, top: topo + lugar(n) * passo }}>
          <div style={{ fontSize: passo * 0.2, fontWeight: 700, marginBottom: 6 }}>{n}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ height: barra, width: (valor(n) / max) * larg, background: cores[n], borderRadius: 6 }} />
            <div style={{ fontSize: passo * 0.24, fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
              {num.format(Math.round(valor(n)))}{unidade}
            </div>
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", right: m, bottom: height * 0.13, fontSize: width * 0.16, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
        {linhas[f < 0.5 ? i : i + 1].data}
      </div>
      <div style={{ position: "absolute", left: m, bottom: height * 0.11, fontSize: width * 0.026, opacity: 0.65 }}>Fonte: {fonte}</div>
    </AbsoluteFill>
  );
};
