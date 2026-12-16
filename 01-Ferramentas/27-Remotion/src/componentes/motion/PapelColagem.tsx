// Papercraft / colagem de papel (DNA do vox-director, MIT, reescrito para Remotion):
// recorte com borda rasgada + sombra real, fita adesiva, retícula (halftone), manchete "carta de resgate",
// entradas de papel (voa, tapa, cai, pop) com overshoot e balanço leve, confete de papel e fundo de cor chapada.
// Tudo determinístico (só depende do frame e da seed).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTE, cl, rnd } from "./_util";

/** Polígono de borda rasgada (clip-path) em %; amp = profundidade do rasgo em % do lado. */
export function bordaRasgada(seed = 1, amp = 1.6, passos = 26): string {
  const pts: string[] = [];
  const lado = (k: number, f: (t: number, j: number) => [number, number]) => {
    for (let i = 0; i < passos; i++) {
      const t = i / passos;
      const j = (rnd(seed * 31 + k * 97 + i * 7.3) - 0.5) * 2 * amp;
      const [x, y] = f(t, j);
      pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
    }
  };
  lado(0, (t, j) => [t * 100, amp + j * 0.5]);
  lado(1, (t, j) => [100 - amp - j * 0.5, t * 100]);
  lado(2, (t, j) => [100 - t * 100, 100 - amp - j * 0.5]);
  lado(3, (t, j) => [amp + j * 0.5, 100 - t * 100]);
  return `polygon(${pts.join(",")})`;
}

const back = (t: number, s = 1.7) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
const bounce = (t: number) => {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};

export type EntradaPapel = "voa" | "tapa" | "cai" | "pop" | "nenhuma";

/** Estado da entrada no frame f (desloc. x/y em px, escala, giro extra, opacidade). */
export function entradaPapel(modo: EntradaPapel, f: number, inicio: number, fps: number, de: "E" | "D" | "C" | "B" = "D", seed = 1) {
  const t = (seg: number) => interpolate(f, [inicio, inicio + seg * fps], [0, 1], cl);
  if (modo === "voa") {
    const p = back(t(0.7));
    const dx = de === "E" ? -1400 : de === "D" ? 1400 : 0;
    const dy = de === "C" ? -2100 : de === "B" ? 2100 : 0;
    const giro = (rnd(seed) > 0.5 ? 1 : -1) * 10;
    return { x: dx * (1 - p), y: dy * (1 - p), s: 1, r: giro * (1 - p), a: f >= inicio ? 1 : 0 };
  }
  if (modo === "tapa") {
    const p = t(0.25);
    return { x: 0, y: 0, s: interpolate(p, [0, 0.75, 1], [1.9, 0.96, 1]), r: 0, a: interpolate(p, [0, 0.15], [0, 1], cl) };
  }
  if (modo === "cai") {
    const p = bounce(t(0.8));
    return { x: 0, y: -1500 * (1 - p), s: 1, r: 0, a: f >= inicio ? 1 : 0 };
  }
  if (modo === "pop") {
    const p = t(0.5);
    const e = 1 - Math.pow(1 - p, 3);
    return { x: 0, y: 0, s: 1.35 - 0.35 * e, r: 6 * (1 - e), a: interpolate(p, [0, 0.2], [0, 1], cl) };
  }
  return { x: 0, y: 0, s: 1, r: 0, a: 1 };
}

/** Tira de fita adesiva semitransparente. */
export const FitaAdesiva: React.FC<{ largura?: number; giro?: number; cor?: string; style?: React.CSSProperties }> = ({ largura = 170, giro = -8, cor = "rgba(244,236,200,0.78)", style }) => (
  <div
    style={{
      position: "absolute", width: largura, height: largura * 0.28, background: cor, transform: `rotate(${giro}deg)`,
      clipPath: "polygon(2% 8%,98% 0,100% 92%,0 100%)", boxShadow: "0 2px 6px rgba(0,0,0,.12)", mixBlendMode: "multiply", ...style,
    }}
  />
);

/** Retícula de pontos (halftone / Ben-Day). */
export const Reticula: React.FC<{ cor?: string; passo?: number; ponto?: number; opacidade?: number; style?: React.CSSProperties }> = ({ cor = "#000", passo = 14, ponto = 2.6, opacidade = 0.16, style }) => (
  <div style={{ position: "absolute", inset: 0, opacity: opacidade, backgroundImage: `radial-gradient(${cor} ${ponto}px, transparent ${ponto + 0.6}px)`, backgroundSize: `${passo}px ${passo}px`, pointerEvents: "none", ...style }} />
);

/**
 * Recorte de papel: conteúdo (foto, texto) num pedaço de papel com borda rasgada, sombra real,
 * fita, retícula, entrada de papel e balanço leve depois de assentar (nunca 100% parado).
 */
export const RecortePapel: React.FC<{
  x: number; y: number; largura: number; altura?: number;
  giro?: number; cor?: string; seed?: number; rasgo?: number; margem?: number;
  entrada?: EntradaPapel; de?: "E" | "D" | "C" | "B"; inicio?: number;
  fita?: boolean; reticula?: boolean; balanco?: number; sombra?: number;
  children?: React.ReactNode;
}> = ({ x, y, largura, altura, giro = -2, cor = "#f4efe3", seed = 1, rasgo = 1.6, margem = 14, entrada = "tapa", de = "D", inicio = 0, fita = true, reticula = false, balanco = 1, sombra = 1, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = entradaPapel(entrada, f, inicio, fps, de, seed);
  const vivo = f - inicio;
  const sway = balanco * Math.sin(vivo / fps * 1.6 + seed) * 0.8;
  const resp = 1 + balanco * 0.006 * Math.sin(vivo / fps * 2.1 + seed * 2);
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: largura, height: altura, opacity: e.a,
        transform: `translate(-50%,-50%) translate(${e.x}px,${e.y}px) rotate(${giro + e.r + sway}deg) scale(${e.s * resp})`,
        filter: `drop-shadow(${6 * sombra}px ${10 * sombra}px ${8 * sombra}px rgba(0,0,0,.35))`,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", padding: margem, background: cor, clipPath: bordaRasgada(seed, rasgo), boxSizing: "border-box", overflow: "hidden" }}>
        {children}
        {reticula && <Reticula />}
      </div>
      {fita && <FitaAdesiva giro={-10 + rnd(seed + 3) * 20} style={{ left: "50%", top: -18, marginLeft: -85 }} />}
    </div>
  );
};

/** Foto recortada (PNG com fundo transparente) com contorno de papel branco e sombra, como recorte de revista. */
export const FotoRecortada: React.FC<{
  src: string; x: number; y: number; largura: number; giro?: number; entrada?: EntradaPapel; de?: "E" | "D" | "C" | "B"; inicio?: number; seed?: number; contorno?: number;
}> = ({ src, x, y, largura, giro = 0, entrada = "voa", de = "D", inicio = 0, seed = 2, contorno = 10 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = entradaPapel(entrada, f, inicio, fps, de, seed);
  const sway = Math.sin((f - inicio) / fps * 1.4 + seed) * 0.7;
  const c = contorno;
  const borda = [`${c}px 0`, `-${c}px 0`, `0 ${c}px`, `0 -${c}px`, `${c * 0.7}px ${c * 0.7}px`, `-${c * 0.7}px ${c * 0.7}px`, `${c * 0.7}px -${c * 0.7}px`, `-${c * 0.7}px -${c * 0.7}px`]
    .map((o) => `drop-shadow(${o} 0 #fbf8f0)`).join(" ");
  return (
    <img
      src={src}
      style={{
        position: "absolute", left: x, top: y, width: largura, opacity: e.a,
        transform: `translate(-50%,-50%) translate(${e.x}px,${e.y}px) rotate(${giro + e.r + sway}deg) scale(${e.s})`,
        filter: `${borda} drop-shadow(8px 12px 8px rgba(0,0,0,.35))`,
      }}
    />
  );
};

const CORES_RESGATE = ["#f4efe3", "#111", "#d9421c", "#ffd23f", "#2b59c3", "#f2c4b3"];
const FONTES_RESGATE = [FONTE.titulo, FONTE.serif, FONTE.mono, "'Archivo Black', sans-serif", FONTE.corpo];

/** Manchete "carta de resgate": cada letra num retalho de papel diferente, entrando em tapa escalonado. */
export const MancheteResgate: React.FC<{ texto: string; tamanho?: number; inicio?: number; intervalo?: number; seed?: number }> = ({ texto, tamanho = 120, inicio = 0, intervalo = 2, seed = 5 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  let k = 0;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: tamanho * 0.08, rowGap: tamanho * 0.18 }}>
      {texto.split(" ").map((pal, wi) => (
        <div key={wi} style={{ display: "flex", gap: tamanho * 0.04, marginRight: tamanho * 0.25 }}>
          {pal.split("").map((ch) => {
            const i = k++;
            const bg = CORES_RESGATE[Math.floor(rnd(seed + i * 3.1) * CORES_RESGATE.length)];
            const fg = bg === "#111" || bg === "#2b59c3" || bg === "#d9421c" ? "#f4efe3" : "#111";
            const e = entradaPapel("tapa", f, inicio + i * intervalo, fps, "D", seed + i);
            return (
              <span
                key={i}
                style={{
                  display: "inline-block", padding: `${tamanho * 0.06}px ${tamanho * 0.1}px`, background: bg, color: fg,
                  fontFamily: FONTES_RESGATE[Math.floor(rnd(seed + i * 5.7) * FONTES_RESGATE.length)], fontSize: tamanho * (0.85 + rnd(seed + i) * 0.3),
                  lineHeight: 1, textTransform: "uppercase", opacity: e.a, clipPath: bordaRasgada(seed + i, 3, 10),
                  transform: `rotate(${(rnd(seed + i * 2.3) - 0.5) * 14}deg) scale(${e.s})`, filter: "drop-shadow(3px 5px 3px rgba(0,0,0,.3))",
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Confete de papel caindo e flutuando (use com moderação: 1 cena de celebração, não o vídeo todo). */
export const ConfetePapel: React.FC<{ n?: number; cores?: string[]; seed?: number; velocidade?: number }> = ({ n = 46, cores = ["#d9421c", "#ffd23f", "#2b59c3", "#f2c4b3", "#16130f"], seed = 7, velocidade = 1 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const vy = (2 + rnd(seed + i) * 3) * velocidade;
        const y = ((rnd(seed + i * 1.7) * height + f * vy) % (height + 80)) - 40;
        const x = rnd(seed + i * 2.9) * width + Math.sin(f * 0.05 * (1 + rnd(i)) + i) * 30;
        const giro = f * (4 + rnd(seed + i * 4.1) * 8);
        const w = 12 + rnd(i * 3.3) * 16;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.55, background: cores[i % cores.length], transform: `rotate(${giro}deg) scaleX(${Math.cos(giro / 30)})`, boxShadow: "1px 2px 2px rgba(0,0,0,.2)" }} />
        );
      })}
    </AbsoluteFill>
  );
};

/** Fundo de papel: cor chapada forte + grão + vinheta leve (1 cor por bloco, a paleta viaja entre blocos). */
export const FundoPapel: React.FC<{ cor?: string; grao?: number; children?: React.ReactNode }> = ({ cor = "#e9e1d0", grao = 0.18, children }) => (
  <AbsoluteFill style={{ background: cor }}>
    <AbsoluteFill
      style={{
        opacity: grao, mixBlendMode: "multiply",
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .2 0 0 0 .9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }}
    />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.18))" }} />
    {children}
  </AbsoluteFill>
);
