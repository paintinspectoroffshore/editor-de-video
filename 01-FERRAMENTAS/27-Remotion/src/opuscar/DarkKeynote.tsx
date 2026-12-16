// Estilo "Dark Tech Keynote" (Lemo-Opuscar by Lemomo (LemoLab), CC BY 4.0 - gramatica visual, redesenhado do zero).
// Demo X-GO: "Seu app do GitHub em 3 cliques". 9:16, 7 s, sem voz.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import "../fontes";

export const DURACAO_DARKKEYNOTE = 210; // 7 s a 30 fps
const ACC = "#B7F34A";
const S1 = "#10141b", S2 = "#161b24", S3 = "#1d2330";
const T1 = "#f2f5f8", T2 = "#9aa4b2", T3 = "#5d6775";
const INTER = "Inter, system-ui, sans-serif";
const MONO = "JetBrains Mono, monospace";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const outBack = Easing.out(Easing.back(1.3));
const outCubic = Easing.out(Easing.cubic);
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const ROWS = [
  { n: "1", t: "Escolha o projeto", f: "projeto-do-github", ok: "Escolhido", click: 3.0 },
  { n: "2", t: "Baixe o instalador", f: "instalador.exe", ok: "Baixado", click: 4.0 },
  { n: "3", t: "Instale", f: "pronto para abrir", ok: "Instalado", click: 5.0 },
];
const WX = 80, WY = 760, WW = 920, BAR = 90, RH = 190;
const BTN = { x: 770, w: 190 };
const rowCy = (i: number) => WY + BAR + RH * i + RH / 2;
const PTS: [number, number][] = [
  [600, 600],
  [BTN.x + 120, rowCy(0)],
  [BTN.x + 120, rowCy(1)],
  [BTN.x + 120, rowCy(2)],
];
const ARRIVE = [0, 2.95, 3.95, 4.95];

const cursorAt = (t: number): [number, number] => {
  let k = 1;
  for (let i = 1; i < 4; i++) if (t >= ARRIVE[i] - 0.5) k = i;
  const p = outCubic(prog(t, ARRIVE[k] - 0.5, ARRIVE[k]));
  const [x0, y0] = PTS[k - 1];
  const [x1, y1] = PTS[k];
  const bulge = Math.sin(Math.PI * p) * 36;
  return [x0 + (x1 - x0) * p - bulge, y0 + (y1 - y0) * p];
};

const Stage: React.FC = () => (
  <AbsoluteFill style={{ background: "#06080c" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 45% at 50% 12%, rgba(120,150,200,0.16), transparent 70%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle 700px at 70% 78%, rgba(183,243,74,0.05), transparent 70%)" }} />
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "192px 192px",
      }}
    />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 45%, rgba(0,0,0,0.6) 100%)" }} />
  </AbsoluteFill>
);

const Typed: React.FC<{ txt: string; a: number; b: number; t: number; color: string }> = ({ txt, a, b, t, color }) => {
  const n = Math.round(txt.length * prog(t, a, b));
  return <span style={{ color }}>{txt.slice(0, n)}</span>;
};

export const DarkKeynote: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;

  const l1 = "Seu app do GitHub";
  const l2 = "em 3 cliques";
  const caretOn = Math.floor(t * 2.2) % 2 === 0 || t < 2.1;
  const caretLine = t < 1.45 ? 1 : 2;
  const labelIn = outCubic(prog(t, 0.0, 0.4));

  const wp = outBack(prog(t, 2.0, 2.5));
  const sweep = prog(t, 2.0, 3.0);
  const sweepX = -300 + sweep * (WW + 600);

  const lockT = [5.25, 5.4, 5.55];
  const cntStr = [..."3/3"]
    .map((c, i) => (t >= lockT[i] ? c : t < 5.1 ? " " : String(Math.floor(hash(f * 3 + i) * 10))))
    .join("");
  const cp = prog(t, 5.1, 5.3);

  const tp = outBack(prog(t, 5.6, 5.8));
  const [cx, cy] = cursorAt(t);
  const press = Math.max(0, ...ROWS.map((r) => 1 - Math.abs(t - r.click) / 0.12));

  return (
    <AbsoluteFill style={{ fontFamily: INTER }}>
      <Stage />

      <div
        style={{
          position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: MONO,
          fontSize: 26, letterSpacing: 8, color: T3, opacity: labelIn,
        }}
      >
        X-GO STORE · GITHUB → INSTALADOR
      </div>

      <div style={{ position: "absolute", top: 340, width: "100%", textAlign: "center", fontWeight: 800, fontSize: 112, letterSpacing: -4, lineHeight: 1.12 }}>
        <div style={{ height: 126 }}>
          <Typed txt={l1} a={0.25} b={1.4} t={t} color={T1} />
          {caretLine === 1 && caretOn && <span style={{ color: ACC, marginLeft: 6 }}>|</span>}
        </div>
        <div style={{ height: 126 }}>
          <Typed txt={l2} a={1.5} b={2.1} t={t} color={ACC} />
          {caretLine === 2 && caretOn && <span style={{ color: ACC, marginLeft: 6 }}>|</span>}
        </div>
      </div>

      <div
        style={{
          position: "absolute", left: WX, top: WY + (1 - wp) * 90, width: WW, height: BAR + RH * 3 + 90,
          opacity: clamp(wp * 2), borderRadius: 28, background: S1, border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)", overflow: "hidden",
        }}
      >
        <div style={{ height: BAR, display: "flex", alignItems: "center", padding: "0 34px", gap: 16, background: S2, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: ACC, boxShadow: `0 0 18px ${ACC}88` }} />
          <div style={{ fontFamily: MONO, fontSize: 28, color: T2, letterSpacing: 2 }}>xgo-instalador</div>
        </div>
        {ROWS.map((r, i) => {
          const rin = outBack(prog(t, 2.3 + i * 0.12, 2.65 + i * 0.12));
          const done = t >= r.click + 0.05;
          const dp = outBack(prog(t, r.click + 0.05, r.click + 0.3));
          const pressed = t >= r.click - 0.1 && t < r.click + 0.1;
          return (
            <div
              key={i}
              style={{
                height: RH, display: "flex", alignItems: "center", padding: "0 34px", gap: 28,
                borderBottom: "1px solid rgba(255,255,255,0.05)", opacity: clamp(rin), transform: `translateY(${(1 - rin) * 26}px)`,
              }}
            >
              <div
                style={{
                  width: 76, height: 76, borderRadius: 22, background: done ? ACC : S3, color: done ? "#0b1000" : T2,
                  display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 40,
                  transform: `scale(${done ? 1 + (1 - dp) * 0.2 : 1})`, boxShadow: done ? `0 0 34px ${ACC}77` : "none",
                }}
              >
                {done ? "✓" : r.n}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 40, color: T1, letterSpacing: -1 }}>{r.t}</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: T3, marginTop: 8 }}>{r.f}</div>
              </div>
              <div
                style={{
                  width: BTN.w, height: 74, borderRadius: 37, display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 30, background: done ? "transparent" : S3, color: done ? ACC : T2,
                  border: done ? `1px solid ${ACC}66` : "1px solid rgba(255,255,255,0.1)",
                  transform: `scale(${pressed ? 0.94 : 1})`,
                }}
              >
                {done ? r.ok : "Clicar"}
              </div>
            </div>
          );
        })}
        <div style={{ height: 90, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px" }}>
          <div style={{ fontFamily: MONO, fontSize: 24, color: T3, letterSpacing: 3 }}>CLIQUES</div>
          <div
            style={{
              fontFamily: "Inter Tight, Inter, sans-serif", fontWeight: 800, fontSize: 54, letterSpacing: -2,
              color: t >= 5.55 ? ACC : T1, opacity: cp, minWidth: 110, textAlign: "right", whiteSpace: "pre",
            }}
          >
            {cntStr}
          </div>
        </div>
        <div
          style={{
            position: "absolute", top: 0, bottom: 0, left: sweepX, width: 260,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)",
            transform: "skewX(-18deg)", opacity: sweep > 0 && sweep < 1 ? 1 : 0,
          }}
        />
      </div>

      {t > 2.2 && (
        <svg
          width="64" height="64" viewBox="0 0 24 24"
          style={{ position: "absolute", left: cx - 4, top: cy - 4, transform: `scale(${1 - press * 0.18})`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.7))" }}
        >
          <path d="M4 2 L4 19 L8.5 15 L11.5 21.5 L14 20.3 L11 14 L17 14 Z" fill="#fff" stroke="#0b0d12" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      )}

      <div
        style={{
          position: "absolute", left: 0, width: "100%", top: 1665, display: "flex", justifyContent: "center",
          opacity: clamp(tp * 1.5), transform: `translateY(${(1 - tp) * 40}px)`,
        }}
      >
        <div
          style={{
            display: "flex", alignItems: "center", gap: 18, padding: "26px 44px", borderRadius: 60,
            background: "rgba(16,20,27,0.85)", border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)", fontWeight: 600, fontSize: 42, color: T1,
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: 9, background: ACC, boxShadow: `0 0 16px ${ACC}` }} />
          Instalado. Sem terminal.
        </div>
      </div>
    </AbsoluteFill>
  );
};
