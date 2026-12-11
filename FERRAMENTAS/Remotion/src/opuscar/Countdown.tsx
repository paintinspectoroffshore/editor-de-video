// Estilo "Live Countdown Split-screen" (Lemo-Opuscar nº 03, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "Instalador pronto em 3-2-1". 9:16, 10 s, sem voz. Tempo de tela = tempo do relógio (zero em 7 s).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import "../fontes";

loadBarlowC("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });

export const DURACAO_COUNTDOWN = 300; // 10 s a 30 fps
const ZERO = 7.0; // T-0 em segundos de tela

const BG = "#06080A", PANEL = "#0B0E11", T1 = "#F2F5F7", T2 = "#7C878D";
const ACC = "#FF5B1F", RED = "#FF3B30", LINE = "rgba(222,232,238,.16)";
const COND = "'Barlow Condensed', sans-serif";
const MONO = "JetBrains Mono, monospace";
const SANS = "Inter, system-ui, sans-serif";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const io = Easing.inOut(Easing.cubic);
const outC = Easing.out(Easing.cubic);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

type R = [number, number, number, number];
type Id = "clock" | "repo" | "log" | "list" | "bar" | "fala" | "cam4";
type Layout = { t: number; dur: number; r: Partial<Record<Id, R>> };

// grade 2 colunas x 4 linhas (o relógio vira a célula do centro)
const C0 = 24, C1 = 544, CW = 512, RH = 462;
const ROW = [24, 494, 964, 1434];
const LAYOUTS: Layout[] = [
  { t: 0, dur: 0.01, r: { clock: [24, 24, 1032, 1872] } },
  { t: 1.4, dur: 0.34, r: { repo: [24, 24, 1032, 1100], clock: [24, 1132, 1032, 764] } },
  { t: 3.0, dur: 0.34, r: { repo: [24, 24, 512, 900], log: [544, 24, 512, 900], list: [24, 932, 1032, 500], clock: [24, 1440, 1032, 456] } },
  {
    t: 4.0, dur: 0.34,
    r: { repo: [C0, ROW[0], CW, RH], log: [C1, ROW[0], CW, RH], list: [C0, ROW[1], CW, RH], bar: [C1, ROW[1], CW, RH], clock: [24, ROW[2], 1032, RH] },
  },
  { t: 5.0, dur: 0.3, r: {} }, // "dois": abre a narração
  { t: 6.0, dur: 0.3, r: {} }, // "um": abre a prévia
  { t: ZERO, dur: 0.42, r: {} }, // muitos viram um
];
LAYOUTS[4].r = { ...LAYOUTS[3].r, fala: [C0, ROW[3], CW, RH] };
LAYOUTS[5].r = { ...LAYOUTS[4].r, cam4: [C1, ROW[3], CW, RH] };
LAYOUTS[6].r = {
  repo: [0, 0, 540, 480], log: [540, 0, 540, 480], list: [0, 480, 540, 480], bar: [540, 480, 540, 480],
  fala: [0, 1440, 540, 480], cam4: [540, 1440, 540, 480], clock: [24, 1600, 1032, 296],
};

const cellAt = (id: Id, t: number): { r: R; cw: number; ch: number; landed: number } | null => {
  let k = 0;
  for (let i = 0; i < LAYOUTS.length; i++) if (t >= LAYOUTS[i].t) k = i;
  const L = LAYOUTS[k];
  const p = io(prog(t, L.t, L.t + L.dur));
  const prev = k > 0 ? LAYOUTS[k - 1].r[id] : undefined;
  const next = L.r[id];
  if (prev && next) {
    const r = prev.map((v, i) => lerp(v, next[i], p)) as R;
    return { r, cw: r[2], ch: r[3], landed: -1 };
  }
  if (next) return { r: [next[0], next[1], next[2] * p, next[3]], cw: next[2], ch: next[3], landed: L.t + L.dur };
  if (prev && p < 1) return { r: [prev[0], prev[1], prev[2] * (1 - p), prev[3]], cw: prev[2], ch: prev[3], landed: -1 };
  return null;
};

// ---------- chip da câmera ----------
const Chip: React.FC<{ code: string; nome: string; sync?: boolean }> = ({ code, nome, sync = true }) => (
  <div
    style={{
      position: "absolute", left: 14, top: 14, display: "flex", alignItems: "center", gap: 10, padding: "7px 12px",
      background: "rgba(6,8,10,.84)", fontFamily: MONO, fontSize: 19, color: T1, letterSpacing: 1, zIndex: 5,
    }}
  >
    <div style={{ width: 11, height: 11, background: sync ? ACC : T2 }} />
    <span style={{ color: sync ? ACC : T2, fontWeight: 700 }}>{code}</span>
    <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 21 }}>{nome}</span>
  </div>
);

const Vinheta = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.36) 100%)" }} />;

// ---------- relógio ----------
const Digits: React.FC<{ txt: string; size: number; color: string; t: number; changeAt: number }> = ({ txt, size, color, t, changeAt }) => {
  const drop = 1 - outC(prog(t, changeAt, changeAt + 0.12));
  return (
    <span style={{ display: "inline-flex" }}>
      {[...txt].map((c, i) => (
        <span
          key={i}
          style={{
            display: "inline-block", width: c === ":" ? size * 0.26 : size * 0.5, textAlign: "center", color,
            transform: i === txt.length - 1 ? `translateY(${-14 * drop}px)` : undefined,
          }}
        >
          {c}
        </span>
      ))}
    </span>
  );
};

const Clock: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => {
  const pos = t >= ZERO;
  const v = pos ? t - ZERO : ZERO - t;
  const displaySec = Math.floor(v);
  const tenth = Math.floor((v * 10) % 10);
  const changeAt = pos ? ZERO + displaySec : ZERO - (displaySec + 1);
  const size = Math.min(w * 0.2, h * 0.42, 230);
  const fg = pos ? "#0A0B0C" : T1;
  const signC = pos ? "#0A0B0C" : ACC;
  const sub = pos ? Math.floor((v % 1) * 10) + 1 : Math.ceil((v % 1) * 10 - 1e-6);
  const segOn = (i: number) => i < sub;
  const ctrl = ["GITHUB", "BUILD", "INSTALADOR"];
  const active = t < 3.0 ? 0 : t < 6.0 ? 1 : 2;
  const handAt = [0, 3.0, 6.0][active];
  const flash = 1 - prog(t, handAt, handAt + 0.25);
  const hook = h > 1200;
  return (
    <AbsoluteFill style={{ background: pos ? ACC : PANEL, padding: 28, fontFamily: COND }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: MONO, fontSize: 20, color: pos ? "#0A0B0C" : T2 }}>
        <span>
          <span style={{ color: pos ? "#0A0B0C" : ACC }}>■ </span>
          {pos ? "TEMPO DECORRIDO" : "CONTAGEM REGRESSIVA"}
        </span>
        <span style={{ display: "flex", gap: 6 }}>
          {ctrl.map((c, i) => (
            <span
              key={c}
              style={{
                padding: "4px 10px",
                background: i === active ? (pos ? "#0A0B0C" : ACC) : "transparent",
                color: i === active ? (pos ? ACC : "#0A0B0C") : pos ? "#0A0B0C" : T2,
                border: `1px solid ${i === active ? "transparent" : pos ? "rgba(10,11,12,.4)" : LINE}`,
                boxShadow: i === active && flash > 0 ? `0 0 ${24 * flash}px ${ACC}` : undefined,
              }}
            >
              {c}
            </span>
          ))}
        </span>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        {hook && (
          <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 92, color: T1, lineHeight: 1.0, textAlign: "center", marginBottom: 60, opacity: outC(prog(t, 0, 0.3)), transform: `translateY(${20 * (1 - outC(prog(t, 0, 0.3)))}px)` }}>
            SEU APP DO GITHUB
            <br />
            <span style={{ color: ACC }}>VIRA INSTALADOR EM</span>
          </div>
        )}
        <div style={{ fontWeight: 600, fontSize: size, lineHeight: 1, display: "flex", alignItems: "baseline" }}>
          <span style={{ color: signC, fontSize: size * 0.85, marginRight: size * 0.04 }}>{pos ? "T+" : "T−"}</span>
          <Digits txt={`00:${String(displaySec).padStart(2, "0")}`} size={size} color={fg} t={t} changeAt={changeAt} />
          <span style={{ fontSize: size * 0.41, color: pos ? "rgba(10,11,12,.55)" : T2, marginLeft: 4 }}>.{tenth}</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: size * 0.12, width: size * 3.6 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: Math.max(6, size * 0.05), background: segOn(i) ? (pos ? "#0A0B0C" : ACC) : pos ? "rgba(10,11,12,.2)" : "rgba(222,232,238,.12)" }} />
          ))}
        </div>
        {hook && (
          <div style={{ marginTop: 70, fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: T2 }}>X-GO STORE · AO VIVO</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ---------- células ----------
const Repo: React.FC<{ t: number }> = ({ t }) => {
  const press = t > 2.2 && t < 2.45;
  const files = ["src/", "assets/", "README.md", "package.json", "LICENSE"];
  return (
    <AbsoluteFill style={{ background: "#0d1117", padding: "78px 28px 20px", fontFamily: SANS, color: "#c9d1d9" }}>
      <div style={{ fontSize: 30, fontWeight: 600 }}>
        <span style={{ color: T2 }}>autor / </span>projeto-legal
      </div>
      <div style={{ display: "flex", gap: 14, margin: "18px 0", alignItems: "center" }}>
        <div style={{ padding: "8px 18px", border: "1px solid #30363d", fontSize: 22, color: T2 }}>★ Estrelas</div>
        <div style={{ padding: "8px 18px", fontSize: 22, fontWeight: 700, background: press ? "#2ea043" : "#238636", color: "#fff", transform: `scale(${press ? 0.94 : 1})` }}>
          ⬇ Código
        </div>
      </div>
      <div style={{ border: "1px solid #30363d" }}>
        {files.map((f, i) => (
          <div key={f} style={{ padding: "12px 16px", fontSize: 22, borderTop: i ? "1px solid #21262d" : "none", display: "flex", justifyContent: "space-between" }}>
            <span>{f.endsWith("/") ? "▸ " : "· "}{f}</span>
            <span style={{ color: "#6e7681", fontFamily: MONO, fontSize: 18 }}>há {i + 2} dias</span>
          </div>
        ))}
      </div>
      <div style={{ border: "1px solid #30363d", borderTop: "none", padding: "22px 20px" }}>
        <div style={{ fontFamily: MONO, fontSize: 18, color: "#6e7681", marginBottom: 14 }}>README.md</div>
        <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 18 }}>projeto-legal</div>
        {[0.92, 0.78, 0.85, 0.6, 0.88, 0.7, 0.5].map((wd, i) => (
          <div key={i} style={{ height: 14, width: `${wd * 100}%`, background: "#21262d", marginBottom: 16 }} />
        ))}
      </div>
      <Vinheta />
    </AbsoluteFill>
  );
};

const LOG: [number, string, boolean?][] = [
  [3.05, "$ git clone autor/projeto-legal"],
  [3.4, "recebendo arquivos... 100%"],
  [3.9, "instalando dependências..."],
  [4.6, "✓ dependências ok", true],
  [5.2, "empacotando instalador..."],
  [5.9, "testando no Windows..."],
  [6.5, "✓ build concluído", true],
];
const Log: React.FC<{ t: number; h: number }> = ({ t, h }) => {
  const vis = LOG.filter((l) => t >= l[0]);
  const lh = 40;
  const max = Math.floor((h - 110) / lh);
  const shown = vis.slice(Math.max(0, vis.length - max));
  return (
    <AbsoluteFill style={{ background: "#050607", padding: "80px 22px 20px", fontFamily: MONO, fontSize: 21, color: "#b8c2c8" }}>
      {shown.map((l, i) => (
        <div key={l[1]} style={{ height: lh, whiteSpace: "nowrap", color: l[2] ? ACC : i === shown.length - 1 ? T1 : "#8a949a" }}>
          {l[1]}
        </div>
      ))}
      <div style={{ width: 13, height: 24, background: T1, opacity: Math.floor(t * 3) % 2 ? 1 : 0.2 }} />
      <Vinheta />
    </AbsoluteFill>
  );
};

const LIST: [number, string][] = [
  [6, "Projeto escolhido"],
  [4, "Código baixado"],
  [3, "Dependências"],
  [2, "Instalador gerado"],
  [1, "Teste rápido"],
  [0, "Pronto para instalar"],
];
const List: React.FC<{ t: number; w: number }> = ({ t, w }) => {
  const fs = w > 700 ? 28 : 23;
  return (
    <AbsoluteFill style={{ background: PANEL, padding: "76px 26px 18px", fontFamily: SANS, color: T1 }}>
      {LIST.map(([m, txt]) => {
        const done = t >= ZERO - m;
        const tickP = outC(prog(t, ZERO - m, ZERO - m + 0.15));
        return (
          <div key={txt} style={{ display: "flex", alignItems: "center", gap: 14, height: fs * 2.05, borderBottom: `1px solid rgba(222,232,238,.07)` }}>
            <div style={{ width: fs * 0.9, height: fs * 0.9, border: `2px solid ${done ? ACC : T2}`, background: done ? ACC : "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "#0A0B0C", fontSize: fs * 0.75, fontWeight: 900 }}>
              <span style={{ transform: `scale(${tickP})` }}>✓</span>
            </div>
            <span style={{ fontFamily: COND, fontWeight: 700, fontSize: fs * 1.05, color: done ? ACC : T2, width: fs * 2.4 }}>T−{m}</span>
            <span style={{ fontSize: fs, fontWeight: 600, color: done ? T1 : T2 }}>{txt}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Bar: React.FC<{ t: number }> = ({ t }) => {
  const p = io(prog(t, 4.1, 6.8));
  return (
    <AbsoluteFill style={{ background: "#08090b", padding: "96px 30px 20px", fontFamily: SANS, color: T1 }}>
      <div style={{ fontFamily: MONO, fontSize: 21, color: T2 }}>instalador-projeto.exe</div>
      <div style={{ fontFamily: COND, fontWeight: 600, fontSize: 150, lineHeight: 1.1, color: p >= 1 ? ACC : T1 }}>
        {Math.round(p * 100)}
        <span style={{ fontSize: 70, color: T2 }}>%</span>
      </div>
      <div style={{ height: 22, background: "rgba(222,232,238,.1)", marginTop: 8 }}>
        <div style={{ height: "100%", width: `${p * 100}%`, background: ACC }} />
      </div>
      <div style={{ fontFamily: MONO, fontSize: 19, color: T2, marginTop: 18 }}>{p >= 1 ? "pronto ✓" : "gerando..."}</div>
      <Vinheta />
    </AbsoluteFill>
  );
};

const FALA: [number, string][] = [
  [5.0, "dois..."],
  [6.0, "um..."],
  [6.7, "pronto."],
];
const Fala: React.FC<{ t: number }> = ({ t }) => {
  const atual = [...FALA].reverse().find((f) => t >= f[0]);
  const fade = atual ? prog(t, atual[0], atual[0] + 0.08) : 0;
  const speaking = atual && t - atual[0] < 0.6;
  return (
    <AbsoluteFill style={{ background: PANEL, padding: "26px 26px", fontFamily: SANS }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 19, color: T2 }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: speaking ? RED : "#3a2220", boxShadow: speaking ? `0 0 14px ${RED}` : undefined }} />
        <span style={{ color: ACC, fontWeight: 700 }}>NARRADOR</span>
        <span>· AO VIVO</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <span style={{ fontFamily: COND, fontWeight: 700, fontSize: 104, color: T1, opacity: fade }}>{atual ? atual[1] : ""}</span>
        <span style={{ width: 22, height: 80, marginLeft: 10, background: ACC, opacity: Math.floor(t * 3) % 2 ? 1 : 0.25 }} />
      </div>
    </AbsoluteFill>
  );
};

const Cam4: React.FC<{ t: number }> = ({ t }) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 10);
  return (
    <AbsoluteFill style={{ background: "#101418", padding: "88px 34px 24px", fontFamily: SANS }}>
      <div style={{ border: `1px solid ${LINE}`, background: "#171c21", padding: 22 }}>
        <div style={{ fontSize: 22, color: T2, marginBottom: 14 }}>Instalar projeto-legal</div>
        <div style={{ height: 10, background: "rgba(222,232,238,.1)", marginBottom: 22 }} />
        <div style={{ display: "inline-block", padding: "14px 30px", background: ACC, color: "#0A0B0C", fontWeight: 800, fontSize: 26, boxShadow: `0 0 ${10 + 18 * pulse}px rgba(255,91,31,.5)` }}>
          Instalar ▸
        </div>
      </div>
      <Vinheta />
    </AbsoluteFill>
  );
};

// ---------- quadro final (o zero) ----------
const Final: React.FC<{ t: number }> = ({ t }) => {
  const st = t - ZERO;
  const push = 1 + 0.05 * prog(t, ZERO, 10);
  const pop = (d: number) => outC(prog(st, d, d + 0.25));
  return (
    <AbsoluteFill style={{ background: "#0b0d10", fontFamily: SANS }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, background: "radial-gradient(ellipse 80% 55% at 50% 38%, rgba(255,91,31,.18), transparent 70%)" }}>
        <div style={{ position: "absolute", left: 90, right: 90, top: 300, border: `1px solid ${LINE}`, background: "#12161a", padding: "36px 44px 50px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 16, height: 16, background: i === 0 ? ACC : "rgba(222,232,238,.2)" }} />
            ))}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 26, color: T2, letterSpacing: 2, opacity: pop(0.35) }}>projeto-legal · instalador</div>
          <div style={{ display: "flex", alignItems: "center", gap: 28, margin: "40px 0 26px", opacity: pop(0.5), transform: `translateY(${20 * (1 - pop(0.5))}px)` }}>
            <div style={{ width: 120, height: 120, background: ACC, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, fontWeight: 900, color: "#0A0B0C" }}>✓</div>
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 128, lineHeight: 0.95, color: T1 }}>
              INSTALADOR
              <br />
              PRONTO
            </div>
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, color: T2, opacity: pop(0.66), lineHeight: 1.3 }}>
            Do GitHub para o seu PC
            <br />
            em <span style={{ color: T1 }}>poucos cliques.</span>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 50, opacity: pop(0.82) }}>
            <div style={{ padding: "22px 44px", background: ACC, color: "#0A0B0C", fontWeight: 800, fontSize: 36 }}>Abrir ▸</div>
            <div style={{ padding: "22px 34px", border: `1px solid ${LINE}`, color: T2, fontWeight: 600, fontSize: 36 }}>Concluir</div>
          </div>
        </div>
        <div style={{ position: "absolute", top: 1380, width: "100%", textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: T2, opacity: pop(1.1) }}>
          <span style={{ color: T1 }}>xgoos.com.br</span> · @well.free
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ top: 1180, background: "linear-gradient(transparent, rgba(0,0,0,.75))" }} />
    </AbsoluteFill>
  );
};

// ---------- composição ----------
const CELLS: { id: Id; chip?: [string, string, boolean?] }[] = [
  { id: "repo", chip: ["CAM 1", "Repositório"] },
  { id: "log", chip: ["CAM 2", "Compilação"] },
  { id: "list", chip: ["LISTA", "Etapas"] },
  { id: "bar", chip: ["CAM 3", "Download"] },
  { id: "fala" },
  { id: "cam4", chip: ["CAM 4", "Prévia"] },
  { id: "clock" },
];

const body = (id: Id, t: number, w: number, h: number) => {
  switch (id) {
    case "clock": return <Clock w={w} h={h} t={t} />;
    case "repo": return <Repo t={t} />;
    case "log": return <Log t={t} h={h} />;
    case "list": return <List t={t} w={w} />;
    case "bar": return <Bar t={t} />;
    case "fala": return <Fala t={t} />;
    case "cam4": return <Cam4 t={t} />;
  }
};

export const Countdown: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const merge = prog(t, ZERO, ZERO + 0.42);
  const contentFade = 1 - prog(t, ZERO, ZERO + 0.21);
  const flash = t >= ZERO ? 0.7 * Math.exp(-Math.max(0, t - ZERO - 0.12) / 0.11) * outC(prog(t, ZERO, ZERO + 0.12)) : 0;
  const standby: [Id, R][] = [["fala", [C0, ROW[3], CW, RH]], ["cam4", [C1, ROW[3], CW, RH]]];

  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      {t >= ZERO && <AbsoluteFill style={{ opacity: merge }}><Final t={t} /></AbsoluteFill>}

      {t >= 4.0 && t < ZERO &&
        standby.map(([id, r]) => (
          <div key={id} style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], border: `2px dashed rgba(222,232,238,.22)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: T2, opacity: outC(prog(t, 4.0, 4.34)) }}>
            EM ESPERA
          </div>
        ))}

      {CELLS.map(({ id, chip }) => {
        const c = cellAt(id, t);
        if (!c) return null;
        if (id !== "clock" && t >= ZERO + 0.42) return null;
        const [x, y, w, h] = c.r;
        if (w < 1) return null;
        const land = c.landed > 0 ? 1 - prog(t, c.landed, c.landed + 0.2) : 0;
        const fade = id === "clock" ? 1 : contentFade;
        const brd = t >= ZERO ? 1 - merge : 1;
        return (
          <div
            key={id}
            style={{
              position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden",
              outline: land > 0 && land < 1 ? `3px solid ${ACC}` : `1px solid rgba(222,232,238,${0.16 * brd})`, outlineOffset: -1,
            }}
          >
            <div style={{ position: "absolute", left: 0, top: 0, width: c.cw, height: c.ch, opacity: fade }}>
              {body(id, t, c.cw, c.ch)}
              {chip && <div style={{ opacity: t >= ZERO ? 1 - prog(t, ZERO, ZERO + 0.2) : 1 }}><Chip code={chip[0]} nome={chip[1]} sync={chip[2] !== false} /></div>}
            </div>
          </div>
        );
      })}

      {flash > 0.001 && <AbsoluteFill style={{ background: `rgba(255,248,236,${flash})` }} />}
    </AbsoluteFill>
  );
};
