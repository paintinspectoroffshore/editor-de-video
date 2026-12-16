// Gráfico de linha que se desenha, com área em degradê, ponto na ponta e valor final (line-draw / chart-path).
import React, { useId } from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { FONTE, cl } from "./_util";

export const LinhaGrafico: React.FC<{
  serie: number[];
  largura?: number;
  altura?: number;
  cor?: string;
  inicio?: number;
  duracao?: number;
  rotuloFinal?: string;
  corTexto?: string;
  espessura?: number;
  brilho?: boolean;
  area?: boolean;
  grade?: string;
  fonteRotulo?: string;
}> = ({ serie, largura = 900, altura = 520, cor = "#7dffb2", inicio = 0, duracao = 40, rotuloFinal, corTexto = "#fff", espessura = 9, brilho = true, area = true, grade = "rgba(255,255,255,.12)", fonteRotulo = FONTE.titulo }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const p = interpolate(f, [inicio, inicio + duracao], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const min = Math.min(...serie), max = Math.max(...serie);
  const pad = 30;
  const pt = (v: number, i: number) => ({ x: pad + (i / (serie.length - 1)) * (largura - pad * 2), y: pad + (1 - (v - min) / (max - min || 1)) * (altura - pad * 2) });
  const pts = serie.map(pt);
  const d = pts.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");
  // posição da ponta, interpolando entre pontos
  const idx = p * (pts.length - 1), i0 = Math.min(pts.length - 2, Math.floor(idx)), fr = idx - i0;
  const ponta = { x: pts[i0].x + (pts[i0 + 1].x - pts[i0].x) * fr, y: pts[i0].y + (pts[i0 + 1].y - pts[i0].y) * fr };
  return (
    <div style={{ position: "relative", width: largura, height: altura }}>
      <svg width={largura} height={altura} viewBox={`0 0 ${largura} ${altura}`}>
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cor} stopOpacity={0.35} /><stop offset="1" stopColor={cor} stopOpacity={0} /></linearGradient>
          <clipPath id={`c-${id}`}><rect x={0} y={0} width={ponta.x} height={altura} /></clipPath>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={pad} x2={largura - pad} y1={pad + g * (altura - pad * 2)} y2={pad + g * (altura - pad * 2)} stroke={grade} strokeWidth={2} strokeDasharray="6 10" />)}
        {area && <path d={`${d} L${pts[pts.length - 1].x},${altura - pad} L${pts[0].x},${altura - pad} Z`} fill={`url(#g-${id})`} clipPath={`url(#c-${id})`} />}
        <path d={d} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: brilho ? `drop-shadow(0 0 12px ${cor})` : "none" }} />
        <circle cx={ponta.x} cy={ponta.y} r={16} fill={cor} />
        <circle cx={ponta.x} cy={ponta.y} r={30 + Math.sin(f / 4) * 4} fill="none" stroke={cor} strokeWidth={3} opacity={0.6} />
      </svg>
      {rotuloFinal && <div style={{ position: "absolute", left: Math.max(0, ponta.x - 260), top: Math.max(0, ponta.y - 20), fontFamily: fonteRotulo, fontSize: 64, color: corTexto, opacity: interpolate(p, [0.85, 1], [0, 1], cl) }}>{rotuloFinal}</div>}
    </div>
  );
};
