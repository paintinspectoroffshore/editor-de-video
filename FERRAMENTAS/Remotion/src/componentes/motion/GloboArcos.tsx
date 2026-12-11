// Globo pontilhado girando com arcos de conexão entre cidades (dotted-globe / globe-connection-arcs).
// Projeção ortográfica feita à mão: pontos em grade de lat/lon, "terra" por ruído de senos (sem mapa).
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONTE, cl } from "./_util";

export type Cidade = { nome: string; lat: number; lon: number };
const rad = (d: number) => (d * Math.PI) / 180;
const vec = (lat: number, lon: number) => [Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon))];
const terra = (lat: number, lon: number) => {
  const a = Math.sin(rad(lon) * 2.1 + 1.3) * Math.cos(rad(lat) * 1.7) + Math.sin(rad(lon) * 0.9 - rad(lat) * 2.6) * 0.8 + Math.cos(rad(lon) * 3.4 + rad(lat) * 1.1) * 0.45;
  return a > 0.35 && Math.abs(lat) < 72;
};

export const GloboArcos: React.FC<{
  cidades: Cidade[];
  arcos: [number, number][];
  raio?: number;
  inicio?: number;
  duracaoArco?: number;
  corPonto?: string;
  corArco?: string;
  corMar?: string;
  giro?: number; // graus por frame
  lon0?: number;
}> = ({ cidades, arcos, raio = 380, inicio = 6, duracaoArco = 28, corPonto = "#7aa7d9", corArco = "#ffb347", corMar = "#0b1d33", giro = 0.5, lon0 = -50 }) => {
  const f = useCurrentFrame();
  const rot = rad(lon0 + f * giro);
  const S = raio * 2 + 160, c = S / 2;
  const proj = (v: number[]) => {
    const x = v[0] * Math.cos(rot) - v[2] * Math.sin(rot);
    const z = v[0] * Math.sin(rot) + v[2] * Math.cos(rot);
    return { x: c + x * raio, y: c - v[1] * raio, z };
  };
  const pontos: React.ReactNode[] = [];
  for (let lat = -80; lat <= 80; lat += 5) {
    const passo = 5 / Math.max(0.25, Math.cos(rad(lat)));
    for (let lon = -180; lon < 180; lon += passo) {
      const q = proj(vec(lat, lon));
      if (q.z <= 0) continue;
      const t = terra(lat, lon);
      pontos.push(<circle key={`${lat}-${lon}`} cx={q.x} cy={q.y} r={t ? 3.4 : 1.4} fill={corPonto} opacity={(t ? 0.95 : 0.3) * (0.35 + 0.65 * q.z)} />);
    }
  }
  const arcoPath = (a: Cidade, b: Cidade, p: number) => {
    const va = vec(a.lat, a.lon), vb = vec(b.lat, b.lon);
    const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
    const om = Math.acos(dot) || 1e-3;
    let d = "", vis = false;
    const N = 40;
    for (let k = 0; k <= N * p; k++) {
      const t = k / N;
      const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om);
      const alt = 1 + Math.sin(t * Math.PI) * 0.28 * (om / 1.5 + 0.3);
      const v = [0, 1, 2].map((j) => (va[j] * s1 + vb[j] * s2) * alt);
      const q = proj(v);
      if (q.z > -0.05) { d += `${vis ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)} `; vis = true; } else vis = false;
    }
    return d;
  };
  return (
    <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ overflow: "visible" }}>
      <defs><radialGradient id="mar-g" cx="40%" cy="35%"><stop offset="0" stopColor="#16365c" /><stop offset="1" stopColor={corMar} /></radialGradient></defs>
      <circle cx={c} cy={c} r={raio} fill="url(#mar-g)" />
      <circle cx={c} cy={c} r={raio + 10} fill="none" stroke={corPonto} strokeOpacity={0.25} strokeWidth={3} />
      {pontos}
      {arcos.map(([a, b], i) => {
        const p = interpolate(f, [inicio + i * 10, inicio + i * 10 + duracaoArco], [0, 1], cl);
        const d = arcoPath(cidades[a], cidades[b], p);
        return d ? <path key={i} d={d} fill="none" stroke={corArco} strokeWidth={5} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${corArco})` }} /> : null;
      })}
      {cidades.map((ci, i) => {
        const q = proj(vec(ci.lat, ci.lon));
        if (q.z <= 0.02) return null;
        return (
          <g key={i}>
            <circle cx={q.x} cy={q.y} r={9} fill={corArco} />
            <circle cx={q.x} cy={q.y} r={9 + ((f + i * 7) % 30) * 0.9} fill="none" stroke={corArco} strokeOpacity={1 - ((f + i * 7) % 30) / 30} strokeWidth={3} />
            <text x={q.x + 16} y={q.y - 12} fill="#fff" fontFamily={FONTE.corpo} fontWeight={700} fontSize={26}>{ci.nome}</text>
          </g>
        );
      })}
    </svg>
  );
};
