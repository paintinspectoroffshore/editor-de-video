// Estilo OBSERVAÇÃO (catálogo 83, documentário-01): sala de análise escura tratada como caso.
// Estudo, não cópia: feltro verde + madeira, mural de cortiça com fichas de jogo, monitor de sala de análise,
// mascote de terno com cabeça de bola facetada (icosaedro truncado de cristal) e olhos orbitando.
// HUD fixo (● AO VIVO + timecode + barra vermelha + @well.free), legenda Montserrat 900 com palavra-chave vermelha.
// Todo bloco: x y (CENTRO, px no quadro de referência 1080×1920) z em ate rot tam; `yt:{x,y,tam}` sobrepõe no 16:9.
// Formato: lê largura/altura de useVideoConfig() → serve 9:16 (Observacao), 16:9 (ObservacaoYt) e 4:5.
import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS, clamp, fmtBR, mola, prog, seg } from "../editorial/movimento";
import { Virus } from "./Virus";
import { Grafico } from "./Grafico";

export const OB = {
  preto: "#060606",
  fundo: "#0A0A0A",
  madeiraSombra: "#2A180D",
  madeira: "#5E3B1E",
  ambar: "#C98A3A",
  feltro: "#0B2016",
  cortica: "#8A5A2B",
  vermelho: "#D7263D",
  verde: "#1F8A4C",
  creme: "#E9E1CC",
  tinta: "#1A1814",
  postit: "#F5D33B",
  amarelo: "#F2C94C",
  fita: "#DCCB9F",
  branco: "#F4F1EA",
  cinza: "#8C8A85",
  azulIG: "#0095F6",
};
const F = {
  leg: "Montserrat, Archivo Black, sans-serif",
  maq: "'Special Elite', 'Courier New', monospace",
  mao: "Caveat, cursive",
  mono: "JetBrains Mono, monospace",
  ui: "Inter, sans-serif",
};

export type Palavra = { word: string; start: number; end: number };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type BlocoOb = { tipo: string; x?: number; y?: number; z?: number; em?: number; ate?: number; rot?: number; tam?: number; [k: string]: any };
/** Fundo vivo: vídeo mudo em cover atrás dos blocos (vinheta, grão e HUD continuam por cima).
 * `videos` + `troca` (s) = corte seco a cada `troca` s, em ciclo; 1 vídeo + `troca` = repete o trecho (clipe curto). */
export type FundoVideo = {
  video?: string;
  videos?: string[];
  troca?: number;
  /** 0–1: véu preto por cima (padrão 0.55) */
  escuro?: number;
  pb?: boolean;
  /** s de início no arquivo; número ou um por vídeo */
  inicio?: number | number[];
  vel?: number;
  /** 0–100: posição horizontal do recorte cover (50 = centro) */
  foco?: number;
  /** px de desfoque (0 = nítido) */
  desfoque?: number;
};
export type FundoOb = "mesa" | "mural" | "mural-vazio" | "preto" | FundoVideo;
export type CenaOb = {
  duracao: number;
  fundo?: FundoOb;
  legenda?: "base" | "topo" | "nao";
  /** "preto" = fade-through-black de 0,2 s na entrada (padrão: corte seco) */
  transicao?: "corte" | "preto";
  blocos: BlocoOb[];
};
export type RoteiroOb = {
  base: string;
  serie?: string;
  perfil?: string;
  narracao?: string;
  trilha?: string;
  volumeTrilha?: number;
  palavras?: Palavra[];
  destaques?: string[];
  cenas: CenaOb[];
};

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
/** segundos (número) → frame; âncora não resolvida (string) cai no padrão */
const fr = (s: unknown, padrao: number) => (typeof s === "number" ? seg(s) : padrao);
const ehVideo = (s: string) => /\.(mp4|webm|mov|m4v)$/i.test(s);
const midia = (base: string, src: string) => staticFile(src.startsWith("assets/") ? `${base}/${src}` : `${base}/assets/${src}`);

/* ================================================================ texturas (procedurais, sem arte de terceiros) */

const Textura: React.FC<{ id: string; tipo: "madeira" | "feltro" | "cortica"; style?: React.CSSProperties }> = ({ id, tipo, style }) => {
  const cfg = {
    madeira: { bf: "0.004 0.12", oct: 4, t: "turbulence", r: "0.10 0.26 0.42 0.30", g: "0.05 0.15 0.25 0.18", b: "0.02 0.07 0.12 0.09" },
    feltro: { bf: "0.75", oct: 2, t: "fractalNoise", r: "0.02 0.06", g: "0.08 0.17", b: "0.05 0.11" },
    cortica: { bf: "0.28", oct: 3, t: "fractalNoise", r: "0.28 0.50 0.66 0.42", g: "0.16 0.32 0.44 0.26", b: "0.07 0.16 0.23 0.11" },
  }[tipo];
  return (
    <svg style={{ position: "absolute", width: "100%", height: "100%", ...style }} preserveAspectRatio="none">
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters={tipo === "feltro" ? "sRGB" : "linearRGB"}>
        <feTurbulence type={cfg.t as "turbulence" | "fractalNoise"} baseFrequency={cfg.bf} numOctaves={cfg.oct} seed={7} />
        <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={cfg.r} />
          <feFuncG type="table" tableValues={cfg.g} />
          <feFuncB type="table" tableValues={cfg.b} />
        </feComponentTransfer>
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
};

const Grao: React.FC = () => {
  const f = useCurrentFrame();
  const sd = Math.floor(f / 2) % 50;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "overlay", opacity: 0.22, pointerEvents: "none" }}>
      <filter id={`grao${sd}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={sd} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grao${sd})`} />
    </svg>
  );
};

/* ================================================================ peças reutilizáveis */

/** Pino vermelho de mural */
const Pino: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = OB.vermelho }) => (
  <svg width={46 * s} height={56 * s} viewBox="0 0 46 56" style={{ overflow: "visible" }}>
    <ellipse cx="27" cy="50" rx="11" ry="4" fill="rgba(0,0,0,0.45)" />
    <rect x="21" y="26" width="4" height="22" fill="#9A9A9A" />
    <circle cx="23" cy="20" r="17" fill={cor} />
    <circle cx="23" cy="20" r="17" fill="url(#pinoLuz)" />
    <defs>
      <radialGradient id="pinoLuz" cx="0.35" cy="0.3" r="0.7">
        <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.45" />
      </radialGradient>
    </defs>
  </svg>
);

/** Escudo genérico (sem marca real): forma de brasão + 2 cores + sigla */
const Escudo: React.FC<{ cores?: [string, string]; sigla?: string; s?: number; faixa?: "v" | "h" | "d" }> = ({ cores = ["#1F8A4C", "#F4F1EA"], sigla = "", s = 1, faixa = "v" }) => {
  const id = `esc${norm(sigla)}${cores[0].slice(1)}${faixa}`;
  return (
    <svg width={120 * s} height={140 * s} viewBox="0 0 120 140">
      <defs>
        <clipPath id={id}>
          <path d="M10 10 H110 V70 Q110 115 60 134 Q10 115 10 70 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="120" height="140" fill={cores[0]} />
        {faixa === "v" && <rect x="44" width="32" height="140" fill={cores[1]} />}
        {faixa === "h" && <rect y="52" width="120" height="30" fill={cores[1]} />}
        {faixa === "d" && <polygon points="0,30 30,0 120,90 120,130 " fill={cores[1]} />}
        <rect width="120" height="140" fill="url(#escLuz)" />
      </g>
      <path d="M10 10 H110 V70 Q110 115 60 134 Q10 115 10 70 Z" fill="none" stroke="#0B0B0B" strokeWidth="5" />
      <defs>
        <linearGradient id="escLuz" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {sigla && (
        <text x="60" y="84" textAnchor="middle" fontFamily={F.leg} fontWeight={900} fontSize="34" fill="#0B0B0B" stroke="#F4F1EA" strokeWidth="5" paintOrder="stroke">
          {sigla}
        </text>
      )}
    </svg>
  );
};

/** Texto à máquina: caractere a caractere com cursor ▌ */
const Maquina: React.FC<{ texto: string; f: number; ini: number; cps?: number; cursor?: boolean }> = ({ texto, f, ini, cps = 1.2, cursor = true }) => {
  const n = Math.max(0, Math.min(texto.length, Math.floor((f - ini) * cps)));
  const digitando = n < texto.length;
  const pisca = Math.floor(f / 8) % 2 === 0;
  return (
    <>
      {texto.slice(0, n)}
      {cursor && (digitando || pisca) && f >= ini && <span style={{ opacity: 0.85 }}>▌</span>}
    </>
  );
};

/** Traço de caneta desenhado (stroke-dashoffset) */
const Caneta: React.FC<{ d: string; p: number; w?: number; cor?: string; comp?: number }> = ({ d, p, w = 7, cor = OB.vermelho, comp = 1200 }) => (
  <path d={d} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={comp} strokeDashoffset={comp * (1 - p)} />
);

/* ---------------------------------------------- cabeça facetada: icosaedro truncado (bola) de cristal */

type V3 = [number, number, number];
const PHI = (1 + Math.sqrt(5)) / 2;
const ciclos = (v: V3): V3[] => [v, [v[2], v[0], v[1]], [v[1], v[2], v[0]]];
const sinais = (v: V3): V3[] => {
  const out: V3[] = [];
  for (const a of [1, -1]) for (const b of [1, -1]) for (const c of [1, -1]) {
    const w: V3 = [v[0] * a, v[1] * b, v[2] * c];
    if (!out.some((o) => o[0] === w[0] && o[1] === w[1] && o[2] === w[2])) out.push(w);
  }
  return out;
};
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const VERT: V3[] = ([[0, 1, 3 * PHI], [1, 2 + PHI, 2 * PHI], [PHI, 2, 2 * PHI + 1]] as V3[]).flatMap((b) => sinais(b).flatMap(ciclos)).map(unit);
const face = (dir: V3, k: number) => {
  const n = unit(dir);
  const pts = [...VERT].sort((a, b) => dot(b, n) - dot(a, n)).slice(0, k);
  const u = unit(cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
  const w = cross(n, u);
  pts.sort((a, b) => Math.atan2(dot(a, w), dot(a, u)) - Math.atan2(dot(b, w), dot(b, u)));
  return { n, pts, pent: k === 5 };
};
const FACES = [
  ...sinais([0, 1, PHI]).flatMap(ciclos).map((d) => face(d, 5)),
  ...sinais([1, 1, 1]).map((d) => face(d, 6)),
  ...sinais([0, 1 / PHI, PHI]).flatMap(ciclos).map((d) => face(d, 6)),
];

const Cabeca: React.FC<{ r: number; f: number; vel?: number; olhos?: boolean }> = ({ r, f, vel = 1, olhos = true }) => {
  const ay = f * 0.014 * vel;
  const ax = 0.32 + Math.sin(f * 0.02) * 0.08;
  const rot = (v: V3): V3 => {
    const [x, y, z] = v;
    const x1 = x * Math.cos(ay) + z * Math.sin(ay);
    const z1 = -x * Math.sin(ay) + z * Math.cos(ay);
    const y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
    const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
    return [x1, y2, z2];
  };
  const luz = unit([-0.5, 0.6, 0.65]);
  const faces = FACES.map((fc) => {
    const n = rot(fc.n);
    const pts = fc.pts.map(rot);
    return { n, pts, pent: fc.pent, z: pts.reduce((s, p) => s + p[2], 0) / pts.length };
  }).sort((a, b) => a.z - b.z);
  const c = r * 1.5;
  const olhosPos = [0, 1, 2].map((k) => {
    const a = f * 0.045 * vel + (k * Math.PI * 2) / 3;
    return { x: c + Math.cos(a) * r * 1.38, y: c - r * 0.1 + Math.sin(a) * r * 0.32, z: Math.sin(a), k };
  });
  const Olho = ({ o }: { o: { x: number; y: number; z: number; k: number } }) => {
    const s = r * (0.1 + 0.03 * o.z);
    return (
      <g opacity={0.65 + 0.35 * o.z}>
        <circle cx={o.x} cy={o.y} r={s * 2.2} fill={o.k === 0 ? OB.vermelho : "#9FD8FF"} opacity={0.22} />
        <circle cx={o.x} cy={o.y} r={s} fill="#EDEDED" />
        <circle cx={o.x + s * 0.15} cy={o.y + s * 0.1} r={s * 0.48} fill="#0A0A0A" />
        <circle cx={o.x - s * 0.3} cy={o.y - s * 0.35} r={s * 0.22} fill="#fff" />
      </g>
    );
  };
  return (
    <svg width={c * 2} height={c * 2} viewBox={`0 0 ${c * 2} ${c * 2}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="cristalBrilho" cx="0.4" cy="0.35" r="0.65">
          <stop offset="0" stopColor="#E8F6FF" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#7FB6D6" stopOpacity="0.16" />
          <stop offset="1" stopColor="#0B1622" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      {olhos && olhosPos.filter((o) => o.z < 0).map((o) => <Olho key={o.k} o={o} />)}
      <circle cx={c} cy={c} r={r * 1.25} fill={OB.verde} opacity={0.08} />
      <circle cx={c} cy={c} r={r} fill="url(#cristalBrilho)" />
      {faces.map((fc, i) => {
        const frente = fc.n[2] > 0;
        const l = Math.max(0, dot(fc.n, luz));
        const d = fc.pts.map((p, k) => `${k ? "L" : "M"}${(c + p[0] * r).toFixed(1)} ${(c - p[1] * r).toFixed(1)}`).join(" ") + "Z";
        const fill = fc.pent
          ? `rgba(8,12,18,${frente ? 0.78 : 0.3})`
          : `rgba(${190 + l * 60},${225 + l * 30},255,${frente ? 0.05 + l * 0.34 : 0.03})`;
        return <path key={i} d={d} fill={fill} stroke={`rgba(255,255,255,${frente ? 0.35 + l * 0.45 : 0.1})`} strokeWidth={frente ? r * 0.012 : r * 0.006} strokeLinejoin="round" />;
      })}
      <ellipse cx={c - r * 0.35} cy={c - r * 0.45} rx={r * 0.22} ry={r * 0.1} fill="#fff" opacity={0.35} transform={`rotate(-30 ${c - r * 0.35} ${c - r * 0.45})`} />
      {olhos && olhosPos.filter((o) => o.z >= 0).map((o) => <Olho key={o.k} o={o} />)}
    </svg>
  );
};

/* ================================================================ blocos */

type Ctx = { f: number; ini: number; base: string; dur: number; W: number; H: number; u: number; sx: number; sy: number };

const Sombra = "0 30px 60px rgba(0,0,0,0.6), 0 8px 18px rgba(0,0,0,0.5)";

/** ficha de jogo (dentro da polaroid): 2 escudos genéricos, placar/“x”, probabilidades 1·X·2 que crescem */
const FichaJogo: React.FC<{ d: Record<string, unknown>; c: Ctx }> = ({ d, c }) => {
  const probs = (d.probs as number[] | undefined) ?? [];
  const p = prog(c.f, c.ini + 12, 24);
  const cores = (d.cores as [string, string][] | undefined) ?? [["#1F8A4C", "#F4F1EA"], ["#1E3A8A", "#F2C94C"]];
  return (
    <div style={{ width: 500, height: 500, background: "linear-gradient(160deg,#14301F,#0B1A12)", position: "relative", fontFamily: F.maq, color: OB.creme, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px)", backgroundSize: "100% 62px" }} />
      <div style={{ position: "absolute", top: 26, width: "100%", textAlign: "center", fontSize: 26, letterSpacing: 3, opacity: 0.8 }}>{String(d.liga ?? "RODADA · CASO Nº 01")}</div>
      <div style={{ position: "absolute", top: 86, width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center" }}>
        <Escudo cores={cores[0]} sigla={String(d.casa ?? "CAS")} faixa="v" />
        <div style={{ fontFamily: F.leg, fontWeight: 900, fontSize: d.placar ? 64 : 54, color: OB.branco }}>{String(d.placar ?? "×")}</div>
        <Escudo cores={cores[1]} sigla={String(d.fora ?? "VIS")} faixa="d" />
      </div>
      {probs.length === 3 && (
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 40, display: "flex", gap: 14, alignItems: "flex-end", height: 160 }}>
          {probs.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontFamily: F.leg, fontWeight: 900, fontSize: 30, color: i === 1 ? OB.creme : i === 0 ? "#7CE0A6" : OB.amarelo }}>{fmtBR(v * p, Number(d.casas ?? 1))}%</div>
              <div style={{ width: "100%", height: Math.max(4, (v / 100) * 140 * p), background: i === 0 ? OB.verde : i === 1 ? "#5E6B63" : "#B8912F" }} />
              <div style={{ fontSize: 24 }}>{["1", "X", "2"][i]}</div>
            </div>
          ))}
        </div>
      )}
      {d.data != null && <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontSize: 24, opacity: 0.7 }}>{String(d.data)}</div>}
    </div>
  );
};

const Polaroid: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const t = c.f - c.ini;
  const m = mola(c.f, c.ini, 140, 13);
  const balanco = Math.sin(t * 0.28) * 7 * Math.exp(-Math.max(0, t) / 14);
  return (
    <div style={{ transform: `translateY(${(1 - m) * -420}px) rotate(${balanco}deg)`, transformOrigin: "50% 0%", opacity: interpolate(m, [0, 0.2], [0, 1], clamp), position: "relative" }}>
      <div style={{ background: "#F3EFE6", padding: "30px 30px 0", width: 560, boxShadow: Sombra, position: "relative" }}>
        <div style={{ width: 500, height: 500, background: "#111", overflow: "hidden", position: "relative" }}>
          {b.foto ? (
            ehVideo(b.foto) ? (
              <OffthreadVideo src={midia(c.base, b.foto)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <Img src={midia(c.base, b.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.15) contrast(1.05)" }} />
            )
          ) : (
            <FichaJogo d={b.ficha ?? {}} c={c} />
          )}
          <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 50px rgba(0,0,0,0.45)" }} />
        </div>
        <div style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.maq, fontSize: 40, color: OB.tinta, textTransform: "uppercase", letterSpacing: 2 }}>
          {b.legenda ?? ""}
        </div>
      </div>
      {b.pino !== false && (
        <div style={{ position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)" }}>
          <Pino s={1.3} />
        </div>
      )}
    </div>
  );
};

const Etiqueta: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const m = mola(c.f, c.ini, 260, 16);
  const esc = interpolate(m, [0, 1], [1.12, 1]);
  const texto = String(b.texto ?? "").toUpperCase();
  return (
    <div
      style={{
        opacity: interpolate(m, [0, 0.15], [0, 1], clamp),
        transform: `scale(${esc})`,
        background: `linear-gradient(180deg, ${b.cor ?? OB.fita}EE, ${b.cor ?? OB.fita}D0)`,
        padding: "18px 40px",
        fontFamily: F.maq,
        fontSize: b.corpo ?? 48,
        color: OB.tinta,
        letterSpacing: 3,
        whiteSpace: "nowrap",
        boxShadow: "0 10px 22px rgba(0,0,0,0.5)",
        clipPath: "polygon(0 6%, 2% 0, 98% 4%, 100% 0, 99% 50%, 100% 96%, 97% 100%, 2% 95%, 0 100%, 1% 50%)",
      }}
    >
      <Maquina texto={texto} f={c.f} ini={c.ini + 3} cps={1.4} cursor={b.cursor ?? false} />
      <span style={{ visibility: "hidden", position: "absolute" }}>{texto}</span>
    </div>
  );
};

const PostIt: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const m = mola(c.f, c.ini, 220, 13);
  return (
    <div style={{ transform: `scale(${interpolate(m, [0, 1], [0.6, 1])})`, opacity: interpolate(m, [0, 0.2], [0, 1], clamp), position: "relative" }}>
      <div
        style={{
          width: b.w ?? 380,
          minHeight: b.w ?? 380,
          background: `linear-gradient(170deg, ${b.cor ?? OB.postit} 70%, #D9B62A)`,
          padding: "46px 34px 34px",
          boxSizing: "border-box",
          fontFamily: F.mao,
          fontWeight: 700,
          fontSize: b.corpo ?? 62,
          lineHeight: 1.05,
          color: OB.tinta,
          boxShadow: "0 22px 34px rgba(0,0,0,0.55)",
          borderBottomRightRadius: "36px 12px",
        }}
      >
        {String(b.texto ?? "")}
      </div>
      <div style={{ position: "absolute", top: -18, left: "50%", width: 150, height: 44, transform: "translateX(-50%) rotate(-3deg)", background: "rgba(235,228,205,0.7)" }} />
    </div>
  );
};

const Lista: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const m = mola(c.f, c.ini, 150, 16);
  const itens = (b.itens ?? []) as { t: string; em?: number }[];
  const W = b.w ?? 860;
  const linha = 92;
  const topo = 230;
  return (
    <div style={{ opacity: interpolate(m, [0, 0.2], [0, 1], clamp), transform: `translateY(${(1 - m) * 80}px)`, position: "relative", width: W, minHeight: topo + Math.max(4, itens.length + 1) * linha + 60, background: OB.creme, boxShadow: Sombra }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(transparent ${linha - 3}px, #9FB4C4 ${linha - 3}px, #9FB4C4 ${linha}px)`, backgroundSize: `100% ${linha}px`, backgroundPosition: `0 ${topo - linha + 20}px`, opacity: 0.55 }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 88, width: 3, background: "#D98A8A" }} />
      <div style={{ position: "absolute", top: 54, left: 120, right: 40, fontFamily: F.maq, fontSize: 38, color: OB.tinta, lineHeight: 1.25, textTransform: "uppercase" }}>
        <div>{b.titulo ?? ""}</div>
        {b.sub && <div style={{ fontSize: 30, opacity: 0.7 }}>{b.sub}</div>}
      </div>
      <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={W} height={topo + itens.length * linha + 60}>
        {itens.map((it, i) => {
          const ini = fr(it.em, c.ini + 10 + i * 30);
          const n = `${i + 1}. ${it.t}`.length;
          const fimTexto = ini + 3 + n / 1.1;
          const p = prog(c.f, fimTexto, 12);
          const y = topo + 20 + i * linha + linha - 18;
          const larg = Math.min(W - 160, 34 + n * 23);
          return b.sublinhado === false ? null : <Caneta key={i} d={`M120 ${y} q ${larg / 2} 8 ${larg} -4`} p={p} w={6} comp={larg + 40} />;
        })}
      </svg>
      {itens.map((it, i) => {
        const ini = fr(it.em, c.ini + 10 + i * 30);
        if (c.f < ini) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 120, right: 30, top: topo + 20 + i * linha + 24, fontFamily: F.maq, fontSize: 44, color: OB.tinta, textTransform: "uppercase", whiteSpace: "nowrap" }}>
            <Maquina texto={`${i + 1}. ${it.t}`} f={c.f} ini={ini + 3} cps={1.1} cursor={i === itens.length - 1 || c.f < fr(itens[i + 1]?.em, c.ini + 10 + (i + 1) * 30)} />
          </div>
        );
      })}
    </div>
  );
};

const CarimboVis: React.FC<{ texto: string; f: number; ini: number; cor?: string; rot?: number; fonte?: number }> = ({ texto, f, ini, cor = OB.vermelho, rot = -9, fonte = 58 }) => {
  if (f < ini) return null;
  const m = mola(f, ini, 320, 18);
  return (
    <div style={{ transform: `rotate(${rot}deg) scale(${interpolate(m, [0, 1], [1.7, 1])})`, opacity: interpolate(m, [0, 0.3], [0, 0.92], clamp), border: `7px solid ${cor}`, outline: `3px solid ${cor}`, outlineOffset: 6, padding: "10px 30px", fontFamily: F.leg, fontWeight: 900, fontSize: fonte, color: cor, letterSpacing: 4, textTransform: "uppercase", whiteSpace: "nowrap", mixBlendMode: "normal", WebkitMaskImage: "repeating-radial-gradient(circle at 30% 40%, #000 0 3px, rgba(0,0,0,0.75) 4px 5px)" }}>
      {texto}
    </div>
  );
};

const Carimbo: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => <CarimboVis texto={String(b.texto ?? "")} f={c.f} ini={c.ini} cor={b.cor === "verde" ? OB.verde : b.cor ?? OB.vermelho} rot={b.inclinacao ?? -9} fonte={b.corpo ?? 64} />;

/** Lupa com zoom real sobre `children` (mesmo conteúdo, ampliado), centrada em lx,ly */
const LupaVis: React.FC<{ lx: number; ly: number; R: number; zoom: number; children: React.ReactNode }> = ({ lx, ly, R, zoom, children }) => (
  <div style={{ position: "absolute", left: lx - R, top: ly - R, width: R * 2, height: R * 2 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", boxShadow: "inset 0 0 30px rgba(0,0,0,0.35)" }}>
      <div style={{ position: "absolute", left: R - lx * zoom, top: R - ly * zoom, transform: `scale(${zoom})`, transformOrigin: "0 0" }}>{children}</div>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.35), transparent 45%)" }} />
    </div>
    <div style={{ position: "absolute", inset: -14, borderRadius: "50%", border: "16px solid #2B2B2B", boxShadow: "0 18px 30px rgba(0,0,0,0.6)" }} />
    <div style={{ position: "absolute", left: R * 2 - 18, top: R * 2 - 18, width: 46, height: 190, background: "linear-gradient(90deg,#3A2414,#6B4426,#3A2414)", borderRadius: 18, transform: "rotate(-45deg)", transformOrigin: "50% 0" }} />
  </div>
);

/** Círculo de caneta vermelha à mão em volta de {x y w h} */
const CirculoCaneta: React.FC<{ r: { x: number; y: number; w: number; h: number }; p: number; W: number; H: number }> = ({ r, p, W, H }) => (
  <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} width={W} height={H}>
    <Caneta d={`M${r.x + r.w * 0.1} ${r.y - 6} C ${r.x + r.w * 1.05} ${r.y - 20}, ${r.x + r.w + 20} ${r.y + r.h + 14}, ${r.x + r.w * 0.4} ${r.y + r.h + 8} S ${r.x - 26} ${r.y + r.h * 0.3}, ${r.x + r.w * 0.2} ${r.y - 14}`} p={p} w={7} comp={2 * (r.w + r.h) + 300} />
  </svg>
);

/** Recorte de jornal: imagem de manchete (proporção da própria imagem) como papel recortado de borda serrilhada,
 * fita adesiva, sombra e crédito pequeno; cai na mesa com leve giro. `circulo`/`marca` {x y w h em} em px do recorte (largura `w`). */
const Recorte: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const W = b.w ?? 820;
  const m = mola(c.f, c.ini, 140, 14);
  const borda = 16;
  // borda serrilhada determinística (recortado à tesoura)
  const pts: string[] = [];
  const lado = (n: number, fn: (t: number, d: number) => [number, number]) => {
    for (let i = 0; i <= n; i++) pts.push(fn(i / n, random(`rc${b.img}${pts.length}`) * 0.9).map((v) => `${v.toFixed(2)}%`).join(" "));
  };
  lado(18, (t, d) => [t * 100, d]);
  lado(14, (t, d) => [100 - d, t * 100]);
  lado(18, (t, d) => [100 - t * 100, 100 - d]);
  lado(14, (t, d) => [d, 100 - t * 100]);
  const circ = b.circulo as { x: number; y: number; w: number; h: number; em?: number } | undefined;
  const marca = b.marca as { x: number; y: number; w: number; h: number; em?: number } | undefined;
  const pc = circ ? prog(c.f, fr(circ.em, c.ini + 30), 18) : 0;
  const pm = marca ? prog(c.f, fr(marca.em, c.ini + 22), 12) : 0;
  const Hl = b.h ?? W * 0.6; // só p/ o trajeto da lupa
  const Conteudo = (
    <div style={{ width: W, position: "relative" }}>
      <Img src={midia(c.base, String(b.img ?? ""))} style={{ display: "block", width: W, height: "auto", filter: "sepia(0.18) contrast(1.05) brightness(0.97)" }} />
      {marca && (
        <div style={{ position: "absolute", left: marca.x, top: marca.y, width: marca.w * pm, height: marca.h, background: "rgba(245,211,59,0.5)", mixBlendMode: "multiply", borderRadius: 4 }} />
      )}
    </div>
  );
  const lp = interpolate(c.f, [c.ini + 15, c.ini + Math.max(60, c.dur - c.ini - 20)], [0, 1], clamp);
  const lx = interpolate(lp, [0, 0.5, 1], [W * 0.3, W * 0.7, W * 0.4]);
  const ly = interpolate(lp, [0, 1], [Hl * 0.3, Hl * 0.65]);
  const Fita = ({ esq }: { esq: boolean }) => (
    <div style={{ position: "absolute", top: -26, [esq ? "left" : "right"]: 40, width: 170, height: 52, background: "rgba(232,222,190,0.72)", boxShadow: "0 2px 4px rgba(0,0,0,0.25)", transform: `rotate(${esq ? -8 : 7}deg)`, zIndex: 3 }} />
  );
  return (
    <div
      style={{
        position: "relative",
        opacity: interpolate(m, [0, 0.15], [0, 1], clamp),
        transform: `translateY(${(1 - m) * -160}px) rotate(${(1 - m) * 7}deg) scale(${interpolate(m, [0, 1], [1.08, 1])})`,
        filter: `drop-shadow(0 ${26 * m + 8}px ${30 * m + 10}px rgba(0,0,0,0.6))`,
      }}
    >
      <Fita esq />
      <Fita esq={false} />
      <div style={{ background: "#F1EBDC", padding: `${borda}px ${borda}px ${b.fonte ? 10 : borda}px`, clipPath: `polygon(${pts.join(", ")})` }}>
        <div style={{ position: "relative" }}>
          {Conteudo}
          {circ && <CirculoCaneta r={circ} p={pc} W={W} H={Hl} />}
          {b.lupa === true && c.f > c.ini + 10 && <LupaVis lx={lx} ly={ly} R={120} zoom={1.7}>{Conteudo}</LupaVis>}
        </div>
        {b.fonte && (
          <div style={{ fontFamily: F.maq, fontSize: 22, letterSpacing: 1.5, color: OB.tinta, opacity: 0.75, padding: "8px 4px 6px", textTransform: "uppercase" }}>fonte: {b.fonte}</div>
        )}
      </div>
    </div>
  );
};

/** Papel/artigo: print (imagem) ou título+linhas, lupa que percorre com zoom real, círculo vermelho, carimbo */
const Papel: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const m = mola(c.f, c.ini, 150, 16);
  const W = b.w ?? 820;
  const H = b.h ?? 1000;
  const kb = interpolate(c.f, [c.ini, c.ini + 180], [1, 1.08], clamp);
  const linhas = (b.linhas ?? []) as string[];
  const Conteudo = (
    <div style={{ width: W, height: H, background: "#EFE9DA", position: "relative", overflow: "hidden" }}>
      {b.print ? (
        <Img src={midia(c.base, b.print)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
      ) : (
        <div style={{ padding: "60px 56px", fontFamily: "Georgia, 'Times New Roman', serif", color: OB.tinta }}>
          {b.revista && <div style={{ fontFamily: F.maq, fontSize: 26, letterSpacing: 3, opacity: 0.7, marginBottom: 18, textTransform: "uppercase" }}>{b.revista}</div>}
          <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.12, marginBottom: 26 }}>{b.titulo ?? ""}</div>
          {b.autores && <div style={{ fontSize: 26, fontStyle: "italic", marginBottom: 30, opacity: 0.8 }}>{b.autores}</div>}
          <div style={{ height: 2, background: "#00000033", marginBottom: 30 }} />
          {linhas.map((l, i) => (
            <div key={i} style={{ fontSize: 30, lineHeight: 1.5, marginBottom: 6, background: b.marca === i ? "rgba(245,211,59,0.55)" : undefined }}>{l}</div>
          ))}
          {Array.from({ length: Math.max(0, 9 - linhas.length) }).map((_, i) => (
            <div key={`f${i}`} style={{ height: 14, margin: "22px 0", background: "#0000001A", width: `${70 + random(`pl${i}`) * 28}%` }} />
          ))}
        </div>
      )}
    </div>
  );
  // lupa: percorre do canto superior esquerdo até o fim do texto
  const lp = interpolate(c.f, [c.ini + 15, c.ini + Math.max(60, c.dur - c.ini - 20)], [0, 1], clamp);
  const R = 130;
  const zoom = 1.7;
  const lx = interpolate(lp, [0, 0.5, 1], [W * 0.3, W * 0.7, W * 0.4]);
  const ly = interpolate(lp, [0, 1], [H * 0.25, H * 0.6]);
  const circ = b.circulo as { x: number; y: number; w: number; h: number; em?: number } | undefined;
  const pc = circ ? prog(c.f, fr(circ.em, c.ini + 40), 18) : 0;
  return (
    <div style={{ opacity: interpolate(m, [0, 0.2], [0, 1], clamp), transform: `translateY(${(1 - m) * 90}px) scale(${kb})`, position: "relative", boxShadow: Sombra }}>
      {Conteudo}
      {circ && (
        <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={W} height={H}>
          <Caneta d={`M${circ.x + circ.w * 0.1} ${circ.y - 6} C ${circ.x + circ.w * 1.05} ${circ.y - 20}, ${circ.x + circ.w + 20} ${circ.y + circ.h + 14}, ${circ.x + circ.w * 0.4} ${circ.y + circ.h + 8} S ${circ.x - 26} ${circ.y + circ.h * 0.3}, ${circ.x + circ.w * 0.2} ${circ.y - 14}`} p={pc} w={7} comp={2 * (circ.w + circ.h) + 300} />
        </svg>
      )}
      {b.lupa !== false && c.f > c.ini + 10 && <LupaVis lx={lx} ly={ly} R={R} zoom={zoom}>{Conteudo}</LupaVis>}
      {b.carimbo && (
        <div style={{ position: "absolute", right: 30, bottom: 70 }}>
          <CarimboVis texto={String(b.carimbo)} f={c.f} ini={fr(b.carimboEm, c.ini + 50)} fonte={46} />
        </div>
      )}
    </div>
  );
};

/** Linha vermelha de barbante ligando 2 pontos (coordenadas do quadro 1080×1920) */
const Linha: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const a = b.a ?? { x: 300, y: 600 };
  const z = b.b ?? { x: 780, y: 600 };
  const ax = a.x * c.sx, ay = a.y * c.sy, bx = z.x * c.sx, by = z.y * c.sy;
  const comp = Math.hypot(bx - ax, by - ay);
  const curva = b.curva ?? 0.12;
  const mx = (ax + bx) / 2, my = (ay + by) / 2 + comp * curva;
  const p = prog(c.f, c.ini, b.duracao ? seg(b.duracao) : 16);
  const L = comp * 1.15;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={c.W} height={c.H}>
      <path d={`M${ax} ${ay + 8} Q ${mx} ${my + 8} ${bx} ${by + 8}`} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth={7 * c.u} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={`M${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`} fill="none" stroke={OB.vermelho} strokeWidth={5 * c.u} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {b.pinos !== false && (
        <>
          <g transform={`translate(${ax - 23 * c.u} ${ay - 22 * c.u}) scale(${c.u})`} opacity={p > 0 ? 1 : 0}><Pino /></g>
          <g transform={`translate(${bx - 23 * c.u} ${by - 22 * c.u}) scale(${c.u})`} opacity={p > 0.98 ? 1 : 0}><Pino /></g>
        </>
      )}
    </svg>
  );
};

const Numero: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const p = interpolate(c.f, [c.ini, c.ini + (b.contar ?? 26)], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const casas = b.casas ?? 0;
  const txt = `${b.prefixo ?? ""}${fmtBR((b.valor as number) * p, casas)}${b.sufixo ?? ""}`;
  const tam = b.corpo ?? (txt.length <= 3 ? 330 : txt.length <= 5 ? 250 : 190);
  const m = mola(c.f, c.ini, 200, 15);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `scale(${interpolate(m, [0, 1], [0.85, 1])})`, opacity: interpolate(m, [0, 0.2], [0, 1], clamp) }}>
      <div style={{ fontFamily: F.leg, fontWeight: 900, fontSize: tam, lineHeight: 0.95, color: b.cor === "verde" ? "#3FD07F" : OB.branco, whiteSpace: "nowrap", textShadow: "0 12px 40px rgba(0,0,0,0.7)" }}>{txt}</div>
      {b.rotulo && <div style={{ fontFamily: F.leg, fontWeight: 900, fontSize: 56, color: OB.vermelho, textTransform: "uppercase", letterSpacing: 2, textAlign: "center", opacity: prog(c.f, c.ini + 14, 10) }}>{b.rotulo}</div>}
      {b.fonte && <div style={{ marginTop: 14, fontFamily: F.mono, fontSize: 28, color: OB.creme, background: "rgba(0,0,0,0.55)", padding: "8px 22px", borderRadius: 30, opacity: prog(c.f, c.ini + 20, 10) }}>fonte: {b.fonte}</div>}
    </div>
  );
};

/** Painel embutido do monitor: barras que crescem + números que contam + fonte (dado real) */
const PainelDados: React.FC<{ d: Record<string, unknown>; c: Ctx; w: number; h: number }> = ({ d, c, w, h }) => {
  const itens = (d.itens as { nome: string; valor: number; destaque?: boolean }[] | undefined) ?? [];
  const max = Math.max(1, ...itens.map((i) => i.valor));
  const suf = String(d.sufixo ?? "%");
  const casas = Number(d.casas ?? 1);
  return (
    <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 40%, #0F231A, #050B08)", padding: "34px 40px", boxSizing: "border-box", fontFamily: F.mono, color: "#BFEFD3", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 2, opacity: 0.8, textTransform: "uppercase" }}>
        <span>{String(d.titulo ?? "painel")}</span>
        <span style={{ color: OB.vermelho }}>● {String(d.canal ?? "ao vivo")}</span>
      </div>
      <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 22 }}>
        {itens.map((it, i) => {
          const p = interpolate(c.f, [c.ini + 14 + i * 7, c.ini + 44 + i * 7], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: w * 0.28, fontSize: 28, textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden" }}>{it.nome}</div>
              <div style={{ flex: 1, height: 34, background: "rgba(255,255,255,0.06)" }}>
                <div style={{ width: `${(it.valor / max) * 100 * p}%`, height: "100%", background: it.destaque ? OB.vermelho : OB.verde, boxShadow: `0 0 18px ${it.destaque ? OB.vermelho : OB.verde}88` }} />
              </div>
              <div style={{ width: 130, textAlign: "right", fontSize: 32, fontWeight: 700, color: it.destaque ? "#FF8A97" : "#E9FFF2" }}>{fmtBR(it.valor * p, casas)}{suf}</div>
            </div>
          );
        })}
      </div>
      {d.nota != null && <div style={{ marginTop: 26, fontSize: 26, color: OB.amarelo }}>{String(d.nota)}</div>}
      {d.fonte != null && <div style={{ position: "absolute", left: 40, bottom: 24, fontSize: 22, opacity: 0.75 }}>fonte: {String(d.fonte)}</div>}
    </div>
  );
};

/** Monitor de sala de análise (CRT fino moderno): src .mp4/imagem ou painel de dados embutido; liga como CRT */
const Monitor: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const W = b.w ?? 940;
  const prop = String(b.proporcao ?? "16:9").split(":").map(Number);
  const H = Math.round((W * prop[1]) / prop[0]);
  const t = c.f - c.ini;
  const linhaH = interpolate(t, [0, 5], [0, 1], clamp);
  const abre = interpolate(t, [4, 11], [0.012, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const flash = interpolate(t, [4, 8, 16], [0, 0.9, 0], clamp);
  const flick = 0.96 + random(`fl${Math.floor(c.f / 2)}`) * 0.04;
  const m = mola(c.f, c.ini - 4, 160, 18);
  return (
    <div style={{ opacity: interpolate(m, [0, 0.2], [0, 1], clamp), transform: `translateY(${(1 - m) * 40}px)` }}>
      <div style={{ padding: 26, background: "linear-gradient(160deg,#2A2D31,#121315 60%,#1C1E21)", borderRadius: 30, boxShadow: `${Sombra}, inset 0 2px 0 rgba(255,255,255,0.08)` }}>
        <div style={{ width: W, height: H, borderRadius: 18, overflow: "hidden", position: "relative", background: "#030504", boxShadow: "inset 0 0 0 3px #000" }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${linhaH < 1 ? linhaH : 1}, ${abre})`, opacity: flick }}>
            {b.src ? (
              ehVideo(b.src) ? (
                <OffthreadVideo src={midia(c.base, b.src)} muted trimBefore={b.inicio ? seg(b.inicio) : undefined} style={{ width: "100%", height: "100%", objectFit: b.encaixe ?? "cover" }} />
              ) : (
                <Img src={midia(c.base, b.src)} style={{ width: "100%", height: "100%", objectFit: b.encaixe ?? "cover", transform: `scale(${interpolate(t, [0, 200], [1, 1.08], clamp)})` }} />
              )
            ) : (
              <PainelDados d={b.painel ?? {}} c={c} w={W} h={H} />
            )}
            {b.legendaAmarela && t > 14 && (
              <div style={{ position: "absolute", left: 40, right: 40, bottom: 28, textAlign: "center", fontFamily: F.ui, fontWeight: 700, fontSize: 34, color: OB.amarelo, textShadow: "0 2px 0 #000, 0 0 10px #000" }}>{b.legendaAmarela}</div>
            )}
          </div>
          <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 4px)", mixBlendMode: "multiply" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,0.6))" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,0.10), transparent 35%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "#E9FFF2", opacity: flash }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, padding: "0 10px", fontFamily: F.mono, fontSize: 22, letterSpacing: 3, color: "#8D949B", textTransform: "uppercase" }}>
          <span>{b.rotulo ?? "sala de análise · canal 01"}</span>
          <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 12, height: 12, borderRadius: 6, background: t > 4 ? "#3FD07F" : "#333", boxShadow: t > 4 ? "0 0 10px #3FD07F" : "none" }} />
            {b.fonte ? `fonte: ${b.fonte}` : "sinal"}
          </span>
        </div>
      </div>
    </div>
  );
};

/** Mascote: terno escuro + cabeça de bola facetada de cristal; poses frente | celular | pensando */
const Mascote: React.FC<{ b: BlocoOb; c: Ctx }> = ({ b, c }) => {
  const pose = String(b.pose ?? "frente");
  const m = prog(c.f, c.ini, 18);
  const resp = Math.sin(c.f * 0.06) * 3;
  const incl = pose === "pensando" ? 9 : 0;
  return (
    <div style={{ width: 600, height: 960, position: "relative", opacity: m, transform: `translateY(${(1 - m) * 40}px)` }}>
      <svg width={600} height={960} viewBox="0 0 600 960" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="terno" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2A2C31" />
            <stop offset="0.6" stopColor="#141518" />
            <stop offset="1" stopColor="#0A0A0C" />
          </linearGradient>
          <radialGradient id="luzCel" cx="0.5" cy="0.85" r="0.5">
            <stop offset="0" stopColor="#7CFFB2" stopOpacity="0.5" />
            <stop offset="1" stopColor="#7CFFB2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(0 ${resp})`}>
          <path d="M40 960 L62 600 Q78 470 228 440 L300 520 L372 440 Q522 470 538 600 L560 960 Z" fill="url(#terno)" />
          <path d="M242 444 L300 560 L358 444 L332 432 L300 470 L268 432 Z" fill="#D8D6D0" />
          <path d="M290 474 L310 474 L318 500 L307 650 L300 664 L293 650 L282 500 Z" fill={OB.vermelho} />
          <path d="M228 440 L300 640 L262 500 L214 470 Z" fill="#0C0D0F" />
          <path d="M372 440 L300 640 L338 500 L386 470 Z" fill="#0C0D0F" />
          <path d="M120 600 L150 960" stroke="#000" strokeOpacity="0.35" strokeWidth="6" />
          <path d="M480 600 L450 960" stroke="#000" strokeOpacity="0.35" strokeWidth="6" />
          <rect x="400" y="560" width="64" height="12" rx="3" fill="#E9E1CC" opacity="0.85" />
          <path d="M250 430 Q300 455 350 430 L340 410 Q300 425 260 410 Z" fill="#0A0A0A" />
          {pose === "celular" && (
            <g>
              <path d="M150 960 Q170 760 250 720 L290 740 Q240 790 230 960 Z" fill="#17181B" />
              <rect x="248" y="660" width="104" height="180" rx="16" fill="#0B0B0B" stroke="#333" strokeWidth="4" />
              <rect x="256" y="672" width="88" height="156" rx="10" fill="#9DFFC8" opacity="0.85" />
              <rect x="268" y="700" width="64" height="10" fill={OB.verde} />
              <rect x="268" y="720" width="40" height="10" fill={OB.verde} />
              <rect x="268" y="740" width="54" height="10" fill={OB.vermelho} />
              <path d="M250 840 Q300 870 350 840 L346 800 Q300 820 254 800 Z" fill="#C9B9A6" />
              <ellipse cx="300" cy="600" rx="260" ry="320" fill="url(#luzCel)" />
            </g>
          )}
          {pose === "pensando" && <path d="M420 960 Q440 760 360 640 L330 600 Q300 560 330 540 L350 560 Q420 640 470 760 L480 960 Z" fill="#17181B" />}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 300 - 225, top: 205 - 225 + resp, transform: `rotate(${incl}deg)` }}>
        <Cabeca r={150} f={c.f} vel={pose === "pensando" ? 0.5 : 1} />
      </div>
    </div>
  );
};

const Seguir: React.FC<{ b: BlocoOb; c: Ctx; perfil: string; serie: string }> = ({ b, c, perfil, serie }) => {
  const m = mola(c.f, c.ini, 170, 16);
  const pc = prog(c.f, fr(b.circuloEm, c.ini + 26), 16);
  const clique = fr(b.cliqueEm, c.ini + 44);
  const seguiu = c.f >= clique;
  const aperta = interpolate(c.f, [clique - 3, clique, clique + 4], [1, 0.92, 1], clamp);
  const num = serie.split("·")[0].trim();
  return (
    <div style={{ width: 880, opacity: interpolate(m, [0, 0.2], [0, 1], clamp), transform: `translateY(${(1 - m) * 70}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
      <div style={{ background: OB.fita, padding: "14px 34px", fontFamily: F.maq, fontSize: 40, color: OB.tinta, letterSpacing: 3, transform: "rotate(-2deg)", boxShadow: "0 10px 20px rgba(0,0,0,0.5)" }}>
        {(b.titulo ?? `${num} · ENCERRADA`).toUpperCase()}
      </div>
      <div style={{ width: "100%", background: "#101112", borderRadius: 36, padding: "46px 46px 40px", boxSizing: "border-box", boxShadow: Sombra, border: "2px solid #26282B" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
          <div style={{ width: 180, height: 180, borderRadius: 90, background: "radial-gradient(circle, #1B2A22, #050505)", border: `5px solid ${OB.vermelho}`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {b.avatar ? <Img src={midia(c.base, String(b.avatar))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ transform: "scale(0.5)" }}><Cabeca r={120} f={c.f} olhos={false} /></div>}
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "space-around", fontFamily: F.ui, color: OB.branco, textAlign: "center" }}>
            {[
              [b.posts ?? "—", "posts"],
              [b.seguidores ?? "—", "seguidores"],
              [b.seguindo ?? "—", "seguindo"],
            ].map(([v, r], i) => (
              <div key={i} style={{ position: "relative", padding: "8px 6px" }}>
                <div style={{ fontWeight: 800, fontSize: 46 }}>{v}</div>
                <div style={{ fontSize: 26, opacity: 0.7 }}>{r}</div>
                {i === 1 && (
                  <svg style={{ position: "absolute", left: -26, top: -18, overflow: "visible" }} width={200} height={140}>
                    <Caneta d="M30 10 C 170 -6, 210 120, 100 128 S -10 70, 40 4" p={pc} w={6} comp={520} />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 30, fontFamily: F.ui, color: OB.branco }}>
          <div style={{ fontWeight: 800, fontSize: 40 }}>{b.nome ?? "Well Machado"}</div>
          <div style={{ fontSize: 32, opacity: 0.7 }}>{b.perfil ?? perfil}</div>
          {b.bio && <div style={{ fontSize: 30, opacity: 0.85, marginTop: 10 }}>{b.bio}</div>}
        </div>
        <div style={{ marginTop: 34, height: 92, borderRadius: 18, background: seguiu ? "#26282B" : OB.azulIG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: OB.branco, transform: `scale(${aperta})` }}>
          {seguiu ? "Seguindo ✓" : "Seguir"}
        </div>
      </div>
      <CarimboVis texto={b.selo ?? "VOCÊ CHEGOU CEDO · OBSERVANDO JUNTO ✓"} f={c.f} ini={clique + 10} fonte={34} rot={-4} cor={OB.verde} />
    </div>
  );
};

/* ================================================================ fundos (mesa, mural, mural-vazio, preto) */

const Abajur: React.FC<{ s?: number; espelhar?: boolean }> = ({ s = 1, espelhar = false }) => (
  <svg width={520 * s} height={360 * s} viewBox="0 0 520 360" style={{ transform: espelhar ? "scaleX(-1)" : undefined, overflow: "visible" }}>
    <defs>
      <linearGradient id="vidroVerde" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3FBF6E" />
        <stop offset="0.5" stopColor="#1F8A4C" />
        <stop offset="1" stopColor="#0B3D21" />
      </linearGradient>
      <radialGradient id="cone" cx="0.5" cy="0" r="1">
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.55" />
        <stop offset="1" stopColor="#FFD58A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M90 200 L430 200 L620 760 L-100 760 Z" fill="url(#cone)" opacity="0.5" />
    <rect x="245" y="40" width="30" height="80" fill="#8C6B2E" />
    <path d="M60 210 Q60 110 260 110 Q460 110 460 210 Z" fill="url(#vidroVerde)" />
    <path d="M60 210 L460 210" stroke="#C9A24A" strokeWidth="10" />
    <path d="M110 160 Q170 128 250 124" stroke="#fff" strokeOpacity="0.35" strokeWidth="10" fill="none" strokeLinecap="round" />
    <ellipse cx="260" cy="214" rx="190" ry="14" fill="#FFE6A8" opacity="0.8" />
  </svg>
);

const Bandeirinha: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={260 * s} height={760 * s} viewBox="0 0 260 760">
    <g transform="rotate(-8 40 760)">
      <rect x="34" y="40" width="14" height="720" fill="#EDEDED" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x="34" y={80 + i * 76} width="14" height="34" fill="#1A1A1A" />)}
      <path d="M48 44 Q140 60 230 40 Q170 120 230 210 Q140 190 48 206 Z" fill={OB.vermelho} />
      <path d="M48 44 Q140 60 230 40 L210 70 Q140 84 48 74 Z" fill="#fff" opacity="0.15" />
    </g>
  </svg>
);

const FichaMural: React.FC<{ s?: number; rot?: number; cores?: [string, string] }> = ({ s = 1, rot = 0, cores }) => (
  <div style={{ transform: `rotate(${rot}deg) scale(${s})`, width: 300, height: 210, background: "#E4DCC6", boxShadow: "0 14px 24px rgba(0,0,0,0.55)", position: "relative", padding: 22, boxSizing: "border-box" }}>
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Escudo cores={cores} s={0.55} />
      <div style={{ flex: 1 }}>
        {[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 10, background: "#00000030", width: `${w * 100}%`, margin: "12px 0" }} />)}
      </div>
    </div>
    <div style={{ height: 3, background: OB.vermelho, width: "60%", marginTop: 14 }} />
    <div style={{ position: "absolute", top: -20, left: 130 }}><Pino s={0.8} /></div>
  </div>
);

const FundoVivo: React.FC<{ v: FundoVideo; base: string; dur: number; u: number }> = ({ v, base, dur, u }) => {
  const lista = v.videos?.length ? v.videos : v.video ? [v.video] : [];
  if (!lista.length) return <AbsoluteFill style={{ background: OB.preto }} />;
  const passo = v.troca && v.troca > 0 ? Math.max(1, seg(v.troca)) : dur + 30;
  const n = Math.ceil((dur + 30) / passo);
  const inicio = (k: number) => (Array.isArray(v.inicio) ? v.inicio[k % lista.length] ?? 0 : v.inicio ?? 0);
  const blur = (v.desfoque ?? 0) * u;
  const filtro = [v.pb ? "grayscale(1) contrast(1.08)" : "saturate(0.85)", blur > 0 ? `blur(${blur}px)` : ""].join(" ").trim();
  return (
    <AbsoluteFill style={{ background: OB.preto, overflow: "hidden" }}>
      {Array.from({ length: n }).map((_, k) => (
        <Sequence key={k} from={k * passo} durationInFrames={passo} layout="none">
          <AbsoluteFill style={{ transform: blur > 0 ? "scale(1.06)" : undefined, filter: filtro }}>
            <OffthreadVideo
              src={midia(base, lista[k % lista.length])}
              muted
              playbackRate={v.vel ?? 1}
              trimBefore={inicio(k) > 0 ? seg(inicio(k)) : undefined}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${v.foco ?? 50}% 50%` }}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "#000", opacity: v.escuro ?? 0.55 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 50% at 18% 30%, rgba(255,200,120,0.14), transparent 70%)" }} />
    </AbsoluteFill>
  );
};

const Fundo: React.FC<{ tipo: FundoOb; W: number; H: number; u: number; base: string; dur: number }> = ({ tipo, W, H, u, base, dur }) => {
  if (typeof tipo === "object") return <FundoVivo v={tipo} base={base} dur={dur} u={u} />;
  if (tipo === "preto") {
    return <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 55% at 50% 42%, #16130F, ${OB.preto} 75%)` }} />;
  }
  if (tipo === "mesa") {
    return (
      <AbsoluteFill style={{ background: OB.madeiraSombra }}>
        <Textura id="tMadeira" tipo="madeira" style={{ opacity: 0.95 }} />
        <div style={{ position: "absolute", left: W * 0.05, right: W * 0.05, top: H * 0.085, bottom: H * 0.035, borderRadius: 12 * u, overflow: "hidden", boxShadow: `inset 0 0 ${60 * u}px rgba(0,0,0,0.85), 0 0 0 ${10 * u}px #2A180D, 0 0 0 ${14 * u}px #7A5228` }}>
          <div style={{ position: "absolute", inset: 0, background: OB.feltro }} />
          <Textura id="tFeltro" tipo="feltro" style={{ opacity: 0.85 }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 65% 45% at 22% 22%, rgba(255,205,130,0.16), transparent 70%), radial-gradient(ellipse 90% 80% at 50% 45%, transparent 35%, rgba(0,0,0,0.6))" }} />
        </div>
        <div style={{ position: "absolute", left: -150 * u, top: H * 0.075 }}><Abajur s={u * 0.95} /></div>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 50% at 18% 30%, rgba(255,200,120,0.22), transparent 70%)` }} />
      </AbsoluteFill>
    );
  }
  const vazio = tipo === "mural-vazio";
  return (
    <AbsoluteFill style={{ background: "#1B110A" }}>
      <Textura id="tMadeira2" tipo="madeira" style={{ opacity: 0.8 }} />
      <div style={{ position: "absolute", left: W * 0.045, right: W * 0.045, top: H * 0.08, bottom: H * 0.05, overflow: "hidden", boxShadow: `inset 0 0 ${70 * u}px rgba(0,0,0,0.8), 0 0 0 ${16 * u}px #4A2E17, 0 0 0 ${20 * u}px #1A0F08` }}>
        <div style={{ position: "absolute", inset: 0, background: OB.cortica }} />
        <Textura id="tCortica" tipo="cortica" />
        {Array.from({ length: vazio ? 16 : 6 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: `${8 + random(`tx${i}`) * 80}%`, top: `${6 + random(`ty${i}`) * 84}%`, width: 90 * u, height: 30 * u, background: "rgba(226,214,180,0.35)", transform: `rotate(${(random(`tr${i}`) - 0.5) * 70}deg)` }} />
          ))}
        {vazio &&
          Array.from({ length: 22 }).map((_, i) => (
            <div key={`h${i}`} style={{ position: "absolute", left: `${5 + random(`hx${i}`) * 90}%`, top: `${5 + random(`hy${i}`) * 90}%`, width: 7 * u, height: 7 * u, borderRadius: 4 * u, background: "rgba(20,10,4,0.7)" }} />
          ))}
        {!vazio && (
          <>
            <div style={{ position: "absolute", left: W * 0.02, top: H * 0.03, opacity: 0.55, filter: "blur(2px)" }}><FichaMural rot={-6} s={u} /></div>
            <div style={{ position: "absolute", right: W * 0.03, top: H * 0.6, opacity: 0.5, filter: "blur(2px)" }}><FichaMural rot={5} s={u} cores={["#7A1C2B", "#F4F1EA"]} /></div>
          </>
        )}
      </div>
      {!vazio && <div style={{ position: "absolute", right: -30 * u, bottom: -20 * u, opacity: 0.9 }}><Bandeirinha s={u * 0.55} /></div>}
      <div style={{ position: "absolute", right: -160 * u, top: H * 0.0 }}><Abajur s={u * 0.9} espelhar /></div>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 55% at 10% 92%, rgba(201,138,58,0.45), transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.4), transparent 28%, transparent 58%, rgba(0,0,0,0.62))" }} />
    </AbsoluteFill>
  );
};

/* ================================================================ registro de blocos e sons */

const BLOCOS: Record<string, React.FC<{ b: BlocoOb; c: Ctx }>> = {
  monitor: Monitor,
  polaroid: Polaroid,
  etiqueta: Etiqueta,
  postit: PostIt,
  lista: Lista,
  papel: Papel,
  recorte: Recorte,
  numero: Numero,
  mascote: Mascote,
  carimbo: Carimbo,
  virus: Virus,
  grafico: Grafico,
};
const PADRAO: Record<string, [number, number]> = {
  monitor: [540, 720], polaroid: [540, 760], etiqueta: [540, 1180], postit: [760, 1060], lista: [540, 820],
  papel: [540, 820], recorte: [540, 760], numero: [540, 780], mascote: [540, 980], carimbo: [540, 900], seguir: [540, 860], virus: [540, 820], grafico: [540, 760],
};
export const TIPOS_OB = [...Object.keys(BLOCOS), "linha", "seguir"];

function sonsDoBloco(b: BlocoOb, ini: number): [number, string, number][] {
  const s: [number, string, number][] = [];
  const t = b.tipo;
  if (t === "polaroid" || t === "papel" || t === "recorte") s.push([ini, "whoosh", 0.25]);
  if (t === "etiqueta") s.push([ini, "click", 0.45], [ini + 5, "click", 0.3]);
  if (t === "postit" || t === "seguir") s.push([ini, "pop", 0.35]);
  if (t === "carimbo") s.push([ini, "carimbo", 0.6]);
  if (t === "papel" && b.carimbo) s.push([fr(b.carimboEm, ini + 50), "carimbo", 0.55]);
  if (t === "numero") s.push([ini, "tick", 0.5]);
  if (t === "monitor") s.push([ini + 4, "click", 0.4]);
  if (t === "linha") s.push([ini, "whoosh", 0.15]);
  if (t === "lista") ((b.itens ?? []) as { em?: number }[]).forEach((it, i) => s.push([fr(it.em, ini + 10 + i * 30) + 3, "click", 0.35]));
  if (t === "seguir") s.push([fr(b.cliqueEm, ini + 44), "click", 0.5]);
  return s;
}

/* ================================================================ legenda (karaokê leve, palavra-chave vermelha) */

function agrupar(p: Palavra[], cortes: number[]): number[][] {
  const g: number[][] = [];
  let a: number[] = [];
  p.forEach((w, i) => {
    const ant = p[i - 1];
    const corte = ant && cortes.some((c) => ant.start < c && w.start >= c - 0.05);
    if (a.length && (a.length >= 4 || /[.!?:;,]$/.test(ant.word) || w.start - ant.end > 0.3 || corte)) {
      g.push(a);
      a = [];
    }
    a.push(i);
  });
  if (a.length) g.push(a);
  return g;
}

type Janela = { inicio: number; fim: number; frames: number; from: number; pos: CenaOb["legenda"] };

const Legenda: React.FC<{ palavras: Palavra[]; destaques: string[]; janelas: Janela[]; W: number; H: number; u: number }> = ({ palavras, destaques, janelas, W, H, u }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const grupos = React.useMemo(() => agrupar(palavras, janelas.map((j) => j.inicio)), [palavras, janelas]);
  const dest = React.useMemo(() => new Set(destaques.map(norm)), [destaques]);
  const gi = grupos.findIndex((g, i) => {
    const ini = palavras[g[0]].start - 0.05;
    const prox = grupos[i + 1] ? palavras[grupos[i + 1][0]].start - 0.05 : palavras[g[g.length - 1]].end + 0.6;
    return t >= ini && t < Math.min(prox, palavras[g[g.length - 1]].end + 0.6);
  });
  if (gi < 0) return null;
  const g = grupos[gi];
  const jan = janelas.find((j) => palavras[g[0]].start >= j.inicio - 0.05 && palavras[g[0]].start < j.fim) ?? janelas[0];
  if (!jan || jan.pos === "nao") return null;
  const vertical = H > W;
  const top = jan.pos === "topo" ? H * 0.14 : H * (vertical ? 0.69 : 0.8);
  return (
    <div style={{ position: "absolute", top, left: W * 0.07, right: W * 0.07, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${18 * u}px` }}>
      {g.map((i) => {
        const w = palavras[i];
        const dita = t >= w.start - 0.03;
        const verm = dest.has(norm(w.word)) || /\d/.test(w.word);
        return (
          <span key={i} style={{ fontFamily: F.leg, fontWeight: 900, fontSize: 66 * u, lineHeight: 1.12, textTransform: "uppercase", color: verm ? OB.vermelho : OB.branco, opacity: dita ? 1 : 0.42, display: "inline-block", textShadow: "0 4px 18px rgba(0,0,0,0.9), 0 0 3px rgba(0,0,0,0.8)" }}>
            {w.word.replace(/[.,!?;:…]+$/, "")}
          </span>
        );
      })}
    </div>
  );
};

/* ================================================================ HUD fixo */

const tc = (f: number) => {
  const ff = f % FPS;
  const s = Math.floor(f / FPS);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(ff)}`;
};

const Hud: React.FC<{ total: number; perfil: string; serie: string; W: number; H: number; u: number }> = ({ total, perfil, serie, W, H, u }) => {
  const f = useCurrentFrame();
  const p = f / Math.max(1, total - 1);
  const pisca = Math.floor(f / 15) % 2 === 0;
  const topo = H * (H > W ? 0.05 : 0.06);
  const mx = W * 0.045;
  return (
    <>
      <div style={{ position: "absolute", left: mx, right: mx, top: topo - 34 * u, display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontWeight: 700, fontSize: 24 * u, letterSpacing: 2 * u, color: OB.branco }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 * u }}>
          <span style={{ color: OB.vermelho, opacity: pisca ? 1 : 0.25 }}>●</span>AO VIVO <span style={{ opacity: 0.85 }}>{tc(f)}</span>
        </span>
        <span style={{ opacity: 0.9 }}>{perfil}</span>
      </div>
      <div style={{ position: "absolute", left: mx, right: mx, top: topo, height: 3 * u, background: OB.vermelho, opacity: 0.9 }}>
        <div style={{ position: "absolute", left: `${p * 100}%`, top: -7 * u, width: 6 * u, height: 17 * u, background: OB.branco, transform: "translateX(-50%)", boxShadow: "0 0 8px rgba(255,255,255,0.8)" }} />
      </div>
      <div style={{ position: "absolute", left: mx, top: topo + 14 * u, fontFamily: F.maq, fontSize: 24 * u, letterSpacing: 2 * u, color: OB.creme, opacity: 0.75, textTransform: "uppercase" }}>{serie}</div>
    </>
  );
};

/* ================================================================ cena e vídeo */

const Cena: React.FC<{ cena: CenaOb; dur: number; base: string; perfil: string; serie: string }> = ({ cena, dur, base, perfil, serie }) => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const u = Math.min(W / 1080, H / 1350);
  const sx = W / 1080;
  const sy = H / 1920;
  const yt = W > H;
  const dolly = interpolate(f, [0, dur], [1, 1.06], clamp);
  const preto = cena.transicao === "preto" ? interpolate(f, [0, 6], [1, 0], clamp) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${dolly})`, transformOrigin: "50% 45%" }}>
        <Fundo tipo={cena.fundo ?? "mesa"} W={W} H={H} u={u} base={base} dur={dur} />
        {cena.blocos.map((b0, i) => {
          const b: BlocoOb = yt && b0.yt ? { ...b0, ...b0.yt } : b0;
          const ini = fr(b.em, 2 + i * 5);
          const fim = typeof b.ate === "number" ? seg(b.ate) : dur + 10;
          if (f > fim || f < ini - 1) return null;
          const saida = typeof b.ate === "number" ? interpolate(f, [fim - 5, fim], [1, 0], clamp) : 1;
          const c: Ctx = { f, ini, base, dur, W, H, u, sx, sy };
          if (b.tipo === "linha") {
            return (
              <div key={i} style={{ position: "absolute", inset: 0, zIndex: b.z ?? 1 + i, opacity: saida }}>
                <Linha b={b} c={c} />
              </div>
            );
          }
          const Comp = b.tipo === "seguir" ? null : BLOCOS[b.tipo];
          if (!Comp && b.tipo !== "seguir") return null;
          const [px, py] = PADRAO[b.tipo] ?? [540, 900];
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: (b.x ?? px) * sx,
                top: (b.y ?? py) * sy,
                zIndex: b.z ?? 1 + i,
                opacity: saida,
                transform: `translate(-50%, -50%) scale(${u * (b.tam ?? 1)}) rotate(${b.rot ?? 0}deg)`,
              }}
            >
              {Comp ? <Comp b={b} c={c} /> : <Seguir b={b} c={c} perfil={perfil} serie={serie} />}
            </div>
          );
        })}
      </AbsoluteFill>
      {preto > 0 && <AbsoluteFill style={{ background: "#000", opacity: preto }} />}
    </AbsoluteFill>
  );
};

export const VideoObservacao: React.FC<RoteiroOb> = (r) => {
  const { width: W, height: H } = useVideoConfig();
  const u = Math.min(W / 1080, H / 1350);
  const perfil = r.perfil ?? "@well.free";
  const serie = r.serie ?? "OBSERVAÇÃO Nº 01";
  let cursor = 0;
  const janelas: Janela[] = r.cenas.map((c) => {
    const frames = Math.round(c.duracao * FPS);
    const j = { inicio: cursor / FPS, fim: (cursor + frames) / FPS, frames, from: cursor, pos: c.legenda ?? "base" };
    cursor += frames;
    return j;
  });
  const total = Math.max(1, cursor);
  const sons: { frame: number; nome: string; vol: number }[] = [];
  r.cenas.forEach((c, i) => {
    c.blocos.forEach((b, k) => {
      const ini = fr(b.em, 2 + k * 5);
      sonsDoBloco(b, ini).forEach(([d, nome, vol]) => sons.push({ frame: janelas[i].from + Math.round(d), nome, vol }));
    });
  });

  return (
    <AbsoluteFill style={{ background: OB.fundo }}>
      {r.cenas.map((c, i) => (
        <Sequence key={i} from={janelas[i].from} durationInFrames={janelas[i].frames}>
          <Cena cena={c} dur={janelas[i].frames} base={r.base} perfil={perfil} serie={serie} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, transparent 45%, rgba(0,0,0,0.78) 100%)", pointerEvents: "none" }} />
      <Grao />
      <Legenda palavras={r.palavras ?? []} destaques={r.destaques ?? []} janelas={janelas} W={W} H={H} u={u} />
      <Hud total={total} perfil={perfil} serie={serie} W={W} H={H} u={u} />
      {r.narracao && <Audio src={staticFile(r.narracao)} />}
      {r.trilha && <Audio src={staticFile(r.trilha)} volume={r.volumeTrilha ?? 0.08} loop />}
      {sons.map((s, i) => (
        <Sequence key={`s${i}`} from={s.frame} durationInFrames={FPS}>
          <Audio src={staticFile(`sfx/${s.nome}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const calcularMetadadosOb: CalculateMetadataFunction<RoteiroOb> = ({ props }) => ({
  durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.round(c.duracao * FPS), 0)),
});
