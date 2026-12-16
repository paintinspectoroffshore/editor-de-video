// "Dark Tech Keynote" PARAMETRIZADO para anúncios de pequenos negócios (projeto 32- ANUNCIOS FACE).
// Cópia do DarkKeynote.tsx (Lemo-Opuscar by Lemomo (LemoLab), CC BY 4.0 - gramática visual, redesenhado do zero);
// o original continua intacto. Tudo vem por props; o vídeo sai SEM áudio (voz/trilha são mixadas depois no ffmpeg).
import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import "../fontes";

export type LinhaDK = { t: string; f: string; ok: string };
export type LegendaDK = { a: number; b: number; txt: string };
export type PropsDKN = {
  estilo: string;
  kicker: string;
  l1: string;
  l2: string;
  app: string;
  linhas: LinhaDK[];
  botao: string;
  contadorRotulo: string;
  contador: string;
  toast: string;
  legendas: LegendaDK[];
  cliques: number[]; // 3 tempos (s)
  duracao: number; // s
};

export const PADRAO_DKN: PropsDKN = {
  estilo: "ESTILO · KEYNOTE TECH ESCURO",
  kicker: "PIZZARIA DO BAIRRO · PEDIDO → MESA",
  l1: "Sua pizza na mesa",
  l2: "em 3 cliques",
  app: "pizzaria-delivery",
  linhas: [
    { t: "Escolha o sabor", f: "calabresa · 4 queijos", ok: "Escolhido" },
    { t: "Peça no WhatsApp", f: "pedido-pelo-zap", ok: "Pedido" },
    { t: "Receba quentinha", f: "em até 30 min", ok: "Chegou" },
  ],
  botao: "Clicar",
  contadorRotulo: "CLIQUES",
  contador: "3/3",
  toast: "Pedido feito. Sem fila.",
  legendas: [],
  cliques: [3.4, 4.9, 6.4],
  duracao: 9.6,
};

export const calcularMetadadosDKN: CalculateMetadataFunction<PropsDKN> = ({ props }) => ({
  durationInFrames: Math.max(60, Math.round((props.duracao || 9.6) * 30)),
});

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

const WX = 80, WY = 760, WW = 920, BAR = 90, RH = 190;
const BTN = { x: 770, w: 210 };
const rowCy = (i: number) => WY + BAR + RH * i + RH / 2;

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

export const DarkKeynoteNegocio: React.FC<PropsDKN> = (p) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const C = p.cliques.length === 3 ? p.cliques : PADRAO_DKN.cliques;

  const pts: [number, number][] = [[600, 600], ...[0, 1, 2].map((i) => [BTN.x + 130, rowCy(i)] as [number, number])];
  const arrive = [0, C[0] - 0.05, C[1] - 0.05, C[2] - 0.05];
  const cursorAt = (tt: number): [number, number] => {
    let k = 1;
    for (let i = 1; i < 4; i++) if (tt >= arrive[i] - 0.55) k = i;
    const q = outCubic(prog(tt, arrive[k] - 0.55, arrive[k]));
    const [x0, y0] = pts[k - 1];
    const [x1, y1] = pts[k];
    const bulge = Math.sin(Math.PI * q) * 36;
    return [x0 + (x1 - x0) * q - bulge, y0 + (y1 - y0) * q];
  };

  const caretOn = Math.floor(t * 2.2) % 2 === 0 || t < 2.1;
  const caretLine = t < 1.35 ? 1 : 2;
  const labelIn = outCubic(prog(t, 0.0, 0.4));

  const wp = outBack(prog(t, 2.0, 2.5));
  const sweep = prog(t, 2.0, 3.0);
  const sweepX = -300 + sweep * (WW + 600);

  const c0 = C[2] + 0.3;
  const lockT = [...p.contador].map((_, i) => c0 + 0.15 * (i + 1));
  const cntStr = [...p.contador]
    .map((ch, i) => (t >= lockT[i] ? ch : t < c0 ? " " : String(Math.floor(hash(f * 3 + i) * 10))))
    .join("");
  const cp = prog(t, c0, c0 + 0.2);
  const cntDone = t >= lockT[lockT.length - 1];

  const tFinal = c0 + 0.15 * p.contador.length + 0.35;
  const tp = outBack(prog(t, tFinal, tFinal + 0.2));
  const leg = p.legendas.find((l) => t >= l.a && t < l.b);
  const [cx, cy] = cursorAt(t);
  const press = Math.max(0, ...C.map((c) => 1 - Math.abs(t - c) / 0.12));

  const Pill: React.FC<{ txt: string; op: number; dy: number; acc?: boolean }> = ({ txt, op, dy, acc }) => (
    <div style={{ position: "absolute", left: 0, width: "100%", top: 1640, display: "flex", justifyContent: "center", opacity: op, transform: `translateY(${dy}px)` }}>
      <div
        style={{
          display: "flex", alignItems: "center", gap: 18, padding: "24px 40px", borderRadius: 60, maxWidth: 940,
          background: "rgba(16,20,27,0.88)", border: "1px solid rgba(255,255,255,0.12)", textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)", fontWeight: 600, fontSize: 40, color: T1, lineHeight: 1.2,
        }}
      >
        {acc && <div style={{ width: 18, height: 18, borderRadius: 9, background: ACC, boxShadow: `0 0 16px ${ACC}`, flexShrink: 0 }} />}
        {txt}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ fontFamily: INTER }}>
      <Stage />

      <div style={{ position: "absolute", top: 170, width: "100%", textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: ACC, opacity: 0.75 * labelIn }}>
        {p.estilo}
      </div>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: 8, color: T3, opacity: labelIn }}>
        {p.kicker}
      </div>

      <div style={{ position: "absolute", top: 340, width: "100%", textAlign: "center", fontWeight: 800, fontSize: 108, letterSpacing: -4, lineHeight: 1.12 }}>
        <div style={{ height: 126 }}>
          <Typed txt={p.l1} a={0.25} b={1.3} t={t} color={T1} />
          {caretLine === 1 && caretOn && <span style={{ color: ACC, marginLeft: 6 }}>|</span>}
        </div>
        <div style={{ height: 126 }}>
          <Typed txt={p.l2} a={1.4} b={2.0} t={t} color={ACC} />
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
          <div style={{ fontFamily: MONO, fontSize: 28, color: T2, letterSpacing: 2 }}>{p.app}</div>
        </div>
        {p.linhas.slice(0, 3).map((r, i) => {
          const rin = outBack(prog(t, 2.3 + i * 0.12, 2.65 + i * 0.12));
          const done = t >= C[i] + 0.05;
          const dp = outBack(prog(t, C[i] + 0.05, C[i] + 0.3));
          const pressed = t >= C[i] - 0.1 && t < C[i] + 0.1;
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
                  display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 40, flexShrink: 0,
                  transform: `scale(${done ? 1 + (1 - dp) * 0.2 : 1})`, boxShadow: done ? `0 0 34px ${ACC}77` : "none",
                }}
              >
                {done ? "✓" : String(i + 1)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 40, color: T1, letterSpacing: -1, whiteSpace: "nowrap" }}>{r.t}</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: T3, marginTop: 8, whiteSpace: "nowrap" }}>{r.f}</div>
              </div>
              <div
                style={{
                  width: BTN.w, height: 74, borderRadius: 37, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  fontWeight: 700, fontSize: 30, background: done ? "transparent" : S3, color: done ? ACC : T2,
                  border: done ? `1px solid ${ACC}66` : "1px solid rgba(255,255,255,0.1)", transform: `scale(${pressed ? 0.94 : 1})`,
                }}
              >
                {done ? r.ok : p.botao}
              </div>
            </div>
          );
        })}
        <div style={{ height: 90, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px" }}>
          <div style={{ fontFamily: MONO, fontSize: 24, color: T3, letterSpacing: 3 }}>{p.contadorRotulo}</div>
          <div
            style={{
              fontFamily: "Inter Tight, Inter, sans-serif", fontWeight: 800, fontSize: 54, letterSpacing: -2,
              color: cntDone ? ACC : T1, opacity: cp, minWidth: 110, textAlign: "right", whiteSpace: "pre",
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

      {t > 2.2 && t < tFinal + 0.6 && (
        <svg
          width="64" height="64" viewBox="0 0 24 24"
          style={{ position: "absolute", left: cx - 4, top: cy - 4, transform: `scale(${1 - press * 0.18})`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.7))" }}
        >
          <path d="M4 2 L4 19 L8.5 15 L11.5 21.5 L14 20.3 L11 14 L17 14 Z" fill="#fff" stroke="#0b0d12" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      )}

      {t < tFinal && leg && <Pill txt={leg.txt} op={1} dy={0} />}
      {t >= tFinal && <Pill txt={p.toast} op={clamp(tp * 1.5)} dy={(1 - tp) * 40} acc />}
    </AbsoluteFill>
  );
};
