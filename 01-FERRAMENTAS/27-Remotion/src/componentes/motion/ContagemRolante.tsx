// Contador tipo odômetro: cada dígito é uma fita 0-9 que rola até o valor, em cascata (glyph-roll / count-up).
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { FONTE, cl } from "./_util";

export const ContagemRolante: React.FC<{
  valor: number;
  prefixo?: string;
  sufixo?: string;
  inicio?: number;
  duracao?: number;
  tamanho?: number;
  cor?: string;
  corCaixa?: string;
  fonte?: string;
  larguraDigito?: number;
}> = ({ valor, prefixo = "", sufixo = "", inicio = 0, duracao = 40, tamanho = 220, cor = "#fff", corCaixa = "rgba(255,255,255,.08)", fonte = FONTE.titulo, larguraDigito = 0.62 }) => {
  const f = useCurrentFrame();
  const digitos = String(Math.round(valor)).split("").map(Number);
  const n = digitos.length;
  const h = tamanho * 1.1;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonte, fontSize: tamanho, color: cor, gap: tamanho * 0.04 }}>
      {prefixo && <span style={{ marginRight: tamanho * 0.1 }}>{prefixo}</span>}
      {digitos.map((d, i) => {
        // dígitos da direita terminam por último; cada um gira voltas extras
        const p = interpolate(f, [inicio + (n - 1 - i) * 0 + i * 3, inicio + duracao + i * 3], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
        const voltas = 1 + (n - 1 - i);
        const pos = p * (voltas * 10 + d); // posição na fita
        const tira = Array.from({ length: (voltas + 1) * 10 + 10 }, (_, k) => k % 10);
        return (
          <div key={i} style={{ height: h, width: tamanho * larguraDigito, overflow: "hidden", background: corCaixa, borderRadius: tamanho * 0.1, textAlign: "center" }}>
            <div style={{ transform: `translateY(${-pos * h}px)` }}>
              {tira.map((x, k) => <div key={k} style={{ height: h, lineHeight: `${h}px` }}>{x}</div>)}
            </div>
          </div>
        );
      })}
      {sufixo && <span style={{ marginLeft: tamanho * 0.1, fontSize: tamanho * 0.5 }}>{sufixo}</span>}
    </div>
  );
};
