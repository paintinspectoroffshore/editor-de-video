// Hachura à mão (hatch-fill; ideia do p5.brush hatch): preenche um polígono com riscos tremidos,
// um a um, e opcionalmente uma segunda camada cruzada. Recorte por clipPath.
import React, { useId } from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { cl, rnd } from "./_util";

type P = { x: number; y: number };

export const Hachura: React.FC<{
  poligono: P[];
  angulo?: number;
  espaco?: number;
  cor?: string;
  espessura?: number;
  cruzada?: boolean;
  inicio?: number;
  duracao?: number;
  contorno?: boolean;
  largura_tela?: number;
  altura_tela?: number;
}> = ({ poligono, angulo = 45, espaco = 20, cor = "#16130f", espessura = 4, cruzada = true, inicio = 0, duracao = 30, contorno = true, largura_tela = 1080, altura_tela = 1920 }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const xs = poligono.map((p) => p.x), ys = poligono.map((p) => p.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const R = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 10;
  const camada = (ang: number, atrasoFrac: number, semente: number) => {
    const a = (ang * Math.PI) / 180;
    const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    const n = Math.floor((2 * R) / espaco);
    return Array.from({ length: n + 1 }, (_, i) => {
      const o = -R + i * espaco + (rnd(semente + i) - 0.5) * espaco * 0.35;
      const x0 = cx + nx * o - dx * R, y0 = cy + ny * o - dy * R, x1 = cx + nx * o + dx * R, y1 = cy + ny * o + dy * R;
      const mx = (x0 + x1) / 2 + nx * (rnd(semente * 2 + i) - 0.5) * 10, my = (y0 + y1) / 2 + ny * (rnd(semente * 2 + i) - 0.5) * 10;
      const ini = inicio + atrasoFrac * duracao + (i / n) * duracao * 0.55;
      const p = interpolate(f, [ini, ini + duracao * 0.3], [0, 1], cl);
      return <path key={`${semente}-${i}`} d={`M${x0},${y0} Q${mx},${my} ${x1},${y1}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={0.6 + rnd(semente + i * 3) * 0.4} />;
    });
  };
  const d = poligono.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ") + " Z";
  const pc = interpolate(f, [inicio, inicio + duracao * 0.4], [0, 1], cl);
  return (
    <svg width={largura_tela} height={altura_tela} viewBox={`0 0 ${largura_tela} ${altura_tela}`} style={{ position: "absolute", inset: 0 }}>
      <clipPath id={`h-${id}`}><path d={d} /></clipPath>
      <g clipPath={`url(#h-${id})`} stroke={cor} strokeWidth={espessura} strokeLinecap="round" fill="none">
        {camada(angulo, 0, 3)}
        {cruzada && camada(angulo + 90, 0.45, 11)}
      </g>
      {contorno && <path d={d} fill="none" stroke={cor} strokeWidth={espessura * 1.6} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pc} />}
    </svg>
  );
};
