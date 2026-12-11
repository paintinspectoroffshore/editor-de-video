// Destaque na palavra: marca-texto que varre, círculo desenhado a mão ou sublinhado ondulado (highlight-sweep / circumscribe).
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONTE, cl, easeOut } from "./_util";

export const MarcaTexto: React.FC<{
  antes?: string;
  destaque: string;
  depois?: string;
  modo?: "marca" | "circulo" | "sublinha" | "caixa";
  fonte?: string;
  maiuscula?: boolean;
  finura?: number;
  inicio?: number;
  tamanho?: number;
  cor?: string;
  corMarca?: string;
}> = ({ antes = "", destaque, depois = "", modo = "marca", inicio = 10, tamanho = 110, cor = "#fff", corMarca = "#ffd23f", fonte = FONTE.titulo, maiuscula = true, finura = 1 }) => {
  const f = useCurrentFrame();
  const p = easeOut(interpolate(f, [inicio, inicio + 18], [0, 1], cl));
  const w = destaque.length * tamanho * 0.52 + 20;
  const h = tamanho * 1.2;
  const W = w + 90;
  const H = h + 50;
  const traco = { fill: "none", stroke: corMarca, strokeLinecap: "round", pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p } as const;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonte, fontSize: tamanho, color: cor, textTransform: maiuscula ? "uppercase" : "none", lineHeight: 1.2 }}>
      <span style={{ whiteSpace: "pre" }}>{antes}</span>
      <span style={{ position: "relative", display: "inline-block", padding: "0 10px", color: modo === "marca" && maiuscula ? "#111" : cor }}>
        {modo === "marca" && <span style={{ position: "absolute", left: 0, top: "12%", bottom: "6%", width: `${p * 100}%`, background: corMarca, transform: "skewX(-6deg)", zIndex: 0, borderRadius: 6, opacity: maiuscula ? 1 : 0.85 }} />}
        {modo === "caixa" && <span style={{ position: "absolute", inset: -tamanho * 0.12, border: `${3 * finura}px solid ${corMarca}`, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />}
        <span style={{ position: "relative", zIndex: 1 }}>{destaque}</span>
        {modo === "circulo" && (
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: -45, top: -25, overflow: "visible" }}>
            <path d={`M${W * 0.5},8 C${W * 0.95},-4 ${W * 1.02},${H * 0.9} ${W * 0.5},${H * 0.97} C-6,${H * 1.02} -8,${H * 0.1} ${W * 0.62},${H * 0.08}`} {...traco} strokeWidth={9 * finura} />
          </svg>
        )}
        {modo === "sublinha" && (
          <svg width={w} height={30} viewBox={`0 0 ${w} 30`} style={{ position: "absolute", left: 10, bottom: -6 }}>
            <path d={`M0,15 ${Array.from({ length: 8 }, (_, i) => `Q${(i * 2 + 1) * (w / 16)},${i % 2 ? 26 : 4} ${(i + 1) * (w / 8)},15`).join(" ")}`} {...traco} strokeWidth={8 * finura} />
          </svg>
        )}
      </span>
      <span style={{ whiteSpace: "pre" }}>{depois}</span>
    </div>
  );
};
