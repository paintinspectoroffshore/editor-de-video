// Bloco `grafico` do estilo Observação: gráfico de dados reais redesenhado e animado (barras sobem, números contam, pizza abre).
// modo: "colunas" (empilhadas a/b por rótulo) | "barras" (horizontais) | "pizza" · sempre com `fonte` em pílula.
import React from "react";
import { FPS, clamp, fmtBR } from "../editorial/movimento";
import { interpolate } from "remotion";

type It = { rotulo: string; a?: number; b?: number; valor?: number; cor?: string; em?: number | string; destaque?: boolean };
type BlocoG = { tipo: string; modo?: string; titulo?: string; sub?: string; fonte?: string; itens?: It[]; legA?: string; legB?: string; corA?: string; corB?: string; w?: number; h?: number; sufixo?: string; nota?: string; [k: string]: any };
type CtxG = { f: number; ini: number; u: number };

const MONO = "JetBrains Mono, monospace";
const LEG = "Montserrat, Archivo Black, sans-serif";
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const VERM = "#D7263D", CINZA = "#8C8A85", CREME = "#E9E1CC", VERDE = "#3FD07F", AMAR = "#F2C94C";

export const Grafico: React.FC<{ b: BlocoG; c: CtxG }> = ({ b, c }) => {
  const t = (c.f - c.ini) / FPS; // segundos desde que o bloco entrou
  const itens = b.itens ?? []; const W = b.w ?? 940, H = b.h ?? 640;
  const modo = b.modo ?? "colunas";
  const ini = (it: It, i: number) => (typeof it.em === "number" ? it.em - c.ini / FPS : 0.5 + i * 0.35);
  const corA = b.corA ?? VERM, corB = b.corB ?? CINZA;
  const entrada = interpolate(c.f, [c.ini, c.ini + 8], [0, 1], clamp);
  const cab = (
    <div style={{ marginBottom: 18 }}>
      {b.titulo && <div style={{ fontFamily: LEG, fontWeight: 900, fontSize: 46, color: CREME, textTransform: "uppercase", letterSpacing: 1, lineHeight: 1.05 }}>{b.titulo}</div>}
      {b.sub && <div style={{ fontFamily: MONO, fontSize: 26, color: "#A8AAB0", marginTop: 8 }}>{b.sub}</div>}
    </div>
  );
  let corpo: React.ReactNode = null;
  if (modo === "colunas") {
    const max = Math.max(1, ...itens.map((i) => (i.a ?? 0) + (i.b ?? 0)));
    const hb = H - 190, cw = Math.min(120, (W - 80) / Math.max(1, itens.length) - 26);
    corpo = (
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: hb + 110, borderBottom: "3px solid #D9D2BE", paddingBottom: 0 }}>
        {itens.map((it, i) => {
          const p = ease(Math.min(1, Math.max(0, (t - ini(it, i)) / 0.8)));
          const a = (it.a ?? 0), bb = (it.b ?? 0), tot = a + bb;
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: cw + 30, position: "relative" }}>
              <div style={{ fontFamily: LEG, fontWeight: 900, fontSize: 44, color: it.destaque ? "#fff" : CREME, opacity: p > 0.85 ? 1 : 0, marginBottom: 6 }}>{tot}</div>
              <div style={{ width: cw, height: (tot / max) * hb * p, display: "flex", flexDirection: "column", justifyContent: "flex-end", boxShadow: it.destaque ? `0 0 40px ${corA}88` : "none" }}>
                {a > 0 && <div style={{ height: (a / Math.max(1, tot)) * 100 + "%", background: corA, color: "#fff", fontFamily: MONO, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", minHeight: p > 0.5 ? 26 : 0 }}>{p > 0.9 ? a : ""}</div>}
                {bb > 0 && <div style={{ height: (bb / Math.max(1, tot)) * 100 + "%", background: corB, color: "#fff", fontFamily: MONO, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", minHeight: p > 0.5 ? 26 : 0 }}>{p > 0.9 ? bb : ""}</div>}
              </div>
              <div style={{ fontFamily: MONO, fontSize: 30, color: it.destaque ? "#fff" : "#C9CCD3", fontWeight: it.destaque ? 800 : 400, padding: "12px 0" }}>{it.rotulo}</div>
            </div>
          );
        })}
      </div>
    );
  } else if (modo === "barras") {
    const max = Math.max(1, ...itens.map((i) => i.valor ?? 0));
    corpo = (
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {itens.map((it, i) => {
          const p = ease(Math.min(1, Math.max(0, (t - ini(it, i)) / 0.8)));
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ width: 250, fontFamily: MONO, fontSize: 30, color: "#C9CCD3", textAlign: "right" }}>{it.rotulo}</div>
              <div style={{ flex: 1, height: 58, background: "rgba(255,255,255,0.06)", position: "relative" }}>
                <div style={{ width: ((it.valor ?? 0) / max) * 100 * p + "%", height: "100%", background: it.cor ?? (it.destaque ? corA : "#B8B2A0") }} />
              </div>
              <div style={{ width: 90, fontFamily: LEG, fontWeight: 900, fontSize: 46, color: "#fff", opacity: p > 0.7 ? 1 : 0 }}>{fmtBR((it.valor ?? 0) * p, 0)}{b.sufixo ?? ""}</div>
            </div>
          );
        })}
      </div>
    );
  } else {
    const tot = itens.reduce((s, i) => s + (i.valor ?? 0), 0) || 1; const R = 230; const cx = 260, cy = 260;
    const varre = ease(Math.min(1, t / 1.4)); let ang = -Math.PI / 2;
    const cores = [corA, "#F2A33A", CINZA, VERDE];
    corpo = (
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <svg width={520} height={520}>
          {itens.map((it, i) => {
            const fr = (it.valor ?? 0) / tot; const a0 = ang; const a1 = ang + fr * Math.PI * 2 * varre; ang += fr * Math.PI * 2 * 1; // ângulo acumulado cheio
            const ini0 = -Math.PI / 2 + itens.slice(0, i).reduce((s, q) => s + ((q.valor ?? 0) / tot) * Math.PI * 2, 0) * varre;
            const fim0 = ini0 + fr * Math.PI * 2 * varre;
            const lg = fim0 - ini0 > Math.PI ? 1 : 0;
            const d = `M${cx},${cy} L${cx + R * Math.cos(ini0)},${cy + R * Math.sin(ini0)} A${R},${R} 0 ${lg} 1 ${cx + R * Math.cos(fim0)},${cy + R * Math.sin(fim0)} Z`;
            void a0; void a1;
            return <path key={i} d={d} fill={it.cor ?? cores[i % cores.length]} stroke="#0A0A0A" strokeWidth={4} />;
          })}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {itens.map((it, i) => (
            <div key={i} style={{ opacity: interpolate(t, [1 + i * 0.4, 1.4 + i * 0.4], [0, 1], clamp) }}>
              <div style={{ fontFamily: LEG, fontWeight: 900, fontSize: 84, color: it.cor ?? cores[i % cores.length], lineHeight: 1 }}>{Math.round(((it.valor ?? 0) / tot) * 100)}%</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: "#C9CCD3" }}>{it.rotulo} · {it.valor}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  const leg = (b.legA || b.legB) && modo === "colunas" ? (
    <div style={{ display: "flex", gap: 36, fontFamily: MONO, fontSize: 26, color: "#C9CCD3", marginTop: 6 }}>
      {b.legA && <span><span style={{ display: "inline-block", width: 22, height: 22, background: corA, marginRight: 10 }} />{b.legA}</span>}
      {b.legB && <span><span style={{ display: "inline-block", width: 22, height: 22, background: corB, marginRight: 10 }} />{b.legB}</span>}
    </div>
  ) : null;
  return (
    <div style={{ width: W, padding: "34px 40px 30px", background: "rgba(8,10,16,0.88)", border: "2px solid rgba(233,225,204,0.35)", borderRadius: 6, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: entrada, transform: `translateY(${(1 - entrada) * 30}px)` }}>
      {cab}{corpo}{leg}
      {b.nota && <div style={{ fontFamily: LEG, fontWeight: 800, fontSize: 30, color: AMAR, marginTop: 14 }}>{b.nota}</div>}
      {b.fonte && <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, color: CREME, background: "rgba(255,255,255,0.08)", padding: "7px 20px", borderRadius: 30, display: "inline-block" }}>fonte: {b.fonte}</div>}
    </div>
  );
};
