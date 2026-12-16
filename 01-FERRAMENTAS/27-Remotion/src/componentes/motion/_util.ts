// Utilidades comuns das técnicas de motion (tudo determinístico: só depende do frame).
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Ruído pseudo-aleatório estável: mesmo seed, mesmo valor (0..1). */
export const rnd = (s: number) => {
  const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const FONTE = {
  titulo: "'Anton', 'Archivo Black', sans-serif",
  corpo: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
  mao: "'Caveat', cursive",
  serif: "'Bodoni Moda', 'Fraunces', serif",
};

/** Paleta editorial das refs (awesome-ai-motion): papel creme, tinta, vermelho-laranja, marca-texto salmão. */
export const ED = { papel: "#efe8da", papel2: "#e4dcc6", tinta: "#16130f", acento: "#d9421c", marca: "#f2c4b3", cinza: "#8f877a" };

/** Progresso 0..1 linear entre inicio e inicio+duracao (em frames). */
export function useProgresso(inicio: number, duracao: number) {
  const f = useCurrentFrame();
  return interpolate(f, [inicio, inicio + duracao], [0, 1], cl);
}

/** Mola com overshoot, 0..1 (passa de 1 e assenta). */
export function useMola(inicio = 0, config: { damping?: number; stiffness?: number; mass?: number } = {}) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - inicio, fps, config: { damping: 9, stiffness: 140, mass: 0.8, ...config } });
}

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
