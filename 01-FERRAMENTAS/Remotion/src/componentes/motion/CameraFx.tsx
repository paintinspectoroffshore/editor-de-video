// Wrapper de câmera virtual: envolve qualquer cena com shake (tremor), dolly (zoom lento + deriva) ou
// punch (soco de zoom que assenta). Ref: awesome-ai-motion shake / push-in. Só useCurrentFrame.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { cl, rnd, easeOut } from "./_util";

export const CameraFx: React.FC<{
  children: React.ReactNode;
  modo?: "shake" | "dolly" | "punch";
  inicio?: number;
  duracao?: number;
  forca?: number; // shake: px; dolly: zoom extra (0.15); punch: zoom extra (0.22)
}> = ({ children, modo = "shake", inicio = 0, duracao = 30, forca }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [inicio, inicio + duracao], [0, 1], cl);
  let tr = "none";
  if (modo === "shake") {
    const k = (forca ?? 26) * (1 - t) * (f >= inicio ? 1 : 0); // decai
    tr = `translate(${(rnd(f * 1.7) - 0.5) * 2 * k}px, ${(rnd(f * 2.3) - 0.5) * 2 * k}px) rotate(${(rnd(f * 3.1) - 0.5) * k * 0.08}deg)`;
  } else if (modo === "dolly") {
    const z = 1 + (forca ?? 0.15) * easeOut(t);
    tr = `scale(${z}) translate(${-t * 30}px, ${-t * 14}px)`;
  } else {
    const pico = 1 + (forca ?? 0.22);
    const z = f < inicio ? 1 : interpolate(f - inicio, [0, 3, duracao], [1, pico, 1], cl);
    tr = `scale(${z})`;
  }
  return <div style={{ position: "absolute", inset: 0, transform: tr, transformOrigin: "50% 50%" }}>{children}</div>;
};
