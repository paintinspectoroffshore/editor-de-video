// Estilo "Circuit Board" (Lemo-Opuscar nº 73, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "por dentro da máquina". O sinal de 1 clique corre pelas trilhas de cobre, passa pelos chips
// DOWNLOAD → DEPENDÊNCIAS (fluxo prata do GitHub vira corrente âmbar = movimento nativo) → INSTALAÇÃO
// e acende o LED "APP PRONTO"; a câmera sobe até a placa inteira. 9:16, 10 s, sem voz.
// Função pura do tempo (sem Math.random/Date.now). Fonte de silkscreen roteada 0/45/90° desenhada em código.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";

export const DURACAO_CIRCUIT = 300; // 10 s a 30 fps
// Gestos (s) para os SFX (o mix em ffmpeg usa os mesmos tempos)
export const GESTOS_CIRCUIT = {
  clique: 0.5, largada: 1.0, chegadas: [1.9, 3.7, 5.6], dados: 3.15,
  pinos: [3.8, 3.95, 4.1, 4.25, 4.4], saida2: 4.8, barra: [5.7, 6.35], led: 6.8, sobe: 7.9, rodape: 8.7,
};
const G = GESTOS_CIRCUIT;

// ---------- paleta (STYLE §3) ----------
const LAM = "#05190F", POUR = "#1C6A44", RIM = "#4AA977", TRF = "#2C8A58", GOLD = "#D9B25B", GOLDH = "#F3DB98";
const SILK = "#F2EEE1", DESK = "#020906", BODY = "#0B110E";
const AMB = "rgb(255,190,84)", AMBC = "#FFF4DC", PRATA = "rgb(170,214,226)";

const W = 1080, H = 1920;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const io = Easing.inOut(Easing.cubic);
const outC = Easing.out(Easing.cubic);
const outX = Easing.out(Easing.exp);
const inQ = Easing.in(Easing.quad);
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- geometria ----------
type P = [number, number];
const segLen = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const medir = (pts: P[]) => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + segLen(pts[i - 1], pts[i])); return c; };
const emS = (pts: P[], cum: number[], s: number): P => {
  s = clamp(s, 0, cum[cum.length - 1]);
  let i = 1;
  while (i < cum.length - 1 && cum[i] < s) i++;
  const q = (s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)];
};
const trecho = (pts: P[], cum: number[], a: number, b: number): P[] => {
  a = clamp(a, 0, cum[cum.length - 1]); b = clamp(b, 0, cum[cum.length - 1]);
  if (b <= a) return [];
  const out: P[] = [emS(pts, cum, a)];
  for (let i = 1; i < pts.length - 1; i++) if (cum[i] > a && cum[i] < b) out.push(pts[i]);
  out.push(emS(pts, cum, b));
  return out;
};
const distSeg = (p: P, a: P, b: P) => {
  const vx = b[0] - a[0], vy = b[1] - a[1];
  const q = clamp(((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy || 1));
  return Math.hypot(p[0] - (a[0] + q * vx), p[1] - (a[1] + q * vy));
};

// ---------- fonte de silkscreen roteada (grade 4×6, traços 0/45/90°, cantos chanfrados) ----------
type Gl = { w: number; s: P[][] };
const O_: P[] = [[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]];
const PP: P[] = [[0, 6], [0, 0], [3, 0], [4, 1], [4, 2], [3, 3], [0, 3]];
const GL: Record<string, Gl> = {
  A: { w: 4, s: [[[0, 6], [0, 1], [1, 0], [3, 0], [4, 1], [4, 6]], [[0, 3.5], [4, 3.5]]] },
  B: { w: 4, s: [[[0, 3], [3, 3], [4, 2], [4, 1], [3, 0], [0, 0], [0, 6], [3, 6], [4, 5], [4, 4], [3, 3]]] },
  C: { w: 4, s: [[[4, 0], [1, 0], [0, 1], [0, 5], [1, 6], [4, 6]]] },
  D: { w: 4, s: [[[0, 0], [3, 0], [4, 1], [4, 5], [3, 6], [0, 6], [0, 0]]] },
  E: { w: 4, s: [[[4, 0], [0, 0], [0, 6], [4, 6]], [[0, 3], [3, 3]]] },
  F: { w: 4, s: [[[4, 0], [0, 0], [0, 6]], [[0, 3], [3, 3]]] },
  G: { w: 4, s: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3], [2, 3]]] },
  H: { w: 4, s: [[[0, 0], [0, 6]], [[4, 0], [4, 6]], [[0, 3], [4, 3]]] },
  I: { w: 2, s: [[[0, 0], [2, 0]], [[1, 0], [1, 6]], [[0, 6], [2, 6]]] },
  J: { w: 4, s: [[[4, 0], [4, 5], [3, 6], [1, 6], [0, 5]]] },
  K: { w: 4, s: [[[0, 0], [0, 6]], [[4, 0], [1, 3], [0, 3]], [[1, 3], [4, 6]]] },
  L: { w: 4, s: [[[0, 0], [0, 6], [4, 6]]] },
  M: { w: 4, s: [[[0, 6], [0, 0], [2, 2], [4, 0], [4, 6]]] },
  N: { w: 4, s: [[[0, 6], [0, 0], [4, 4]], [[4, 0], [4, 6]]] },
  O: { w: 4, s: [O_] },
  P: { w: 4, s: [PP] },
  Q: { w: 4, s: [O_, [[2.5, 4.5], [4, 6]]] },
  R: { w: 4, s: [PP, [[2, 3], [4, 5], [4, 6]]] },
  S: { w: 4, s: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 2], [1, 3], [3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]] },
  T: { w: 4, s: [[[0, 0], [4, 0]], [[2, 0], [2, 6]]] },
  U: { w: 4, s: [[[0, 0], [0, 5], [1, 6], [3, 6], [4, 5], [4, 0]]] },
  V: { w: 4, s: [[[0, 0], [0, 4], [2, 6], [4, 4], [4, 0]]] },
  W: { w: 4, s: [[[0, 0], [0, 6], [2, 4], [4, 6], [4, 0]]] },
  X: { w: 4, s: [[[0, 0], [0, 1], [4, 5], [4, 6]], [[4, 0], [4, 1], [0, 5], [0, 6]]] },
  Y: { w: 4, s: [[[0, 0], [0, 1], [2, 3], [4, 1], [4, 0]], [[2, 3], [2, 6]]] },
  Z: { w: 4, s: [[[0, 0], [4, 0], [4, 1], [0, 5], [0, 6], [4, 6]]] },
  "0": { w: 4, s: [O_, [[1, 4.5], [3, 1.5]]] },
  "1": { w: 3, s: [[[0, 1], [1.5, 0], [1.5, 6]], [[0, 6], [3, 6]]] },
  "2": { w: 4, s: [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [0, 6], [4, 6]]] },
  "3": { w: 4, s: [[[0, 0], [4, 0], [4, 1], [2, 3], [3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]] },
  "5": { w: 4, s: [[[4, 0], [0, 0], [0, 3], [3, 3], [4, 4], [4, 5], [3, 6], [0, 6]]] },
  "7": { w: 4, s: [[[0, 0], [4, 0], [4, 1], [1, 4], [1, 6]]] },
  ".": { w: 1, s: [[[0.5, 5.8], [0.5, 6]]] },
  "·": { w: 1, s: [[[0.5, 2.9], [0.5, 3.1]]] },
  "-": { w: 3, s: [[[0, 3], [3, 3]]] },
  "+": { w: 4, s: [[[2, 1.5], [2, 4.5]], [[0.5, 3], [3.5, 3]]] },
  "%": { w: 4, s: [[[0, 6], [4, 0]], [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], [[3, 5], [4, 5], [4, 6], [3, 6], [3, 5]]] },
  "@": { w: 4, s: [[[3, 4], [3, 2], [1.5, 2], [1.5, 4], [4, 4], [4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [4, 6]]] },
  " ": { w: 2, s: [] },
};
GL["Ê"] = { w: 4, s: [...GL.E.s, [[1, -1], [2, -2], [3, -1]]] };
GL["Ã"] = { w: 4, s: [...GL.A.s, [[0, -1], [1, -2], [3, -1], [4, -2]]] };
GL["Ç"] = { w: 4, s: [...GL.C.s, [[2, 6], [2, 7.4], [1, 7.4]]] };
const GAP = 1.6;
const largU = (s: string) => [...s].reduce((u, ch, i) => u + (GL[ch]?.w ?? 4) + (i ? GAP : 0), 0);
const largT = (s: string, cap: number) => (largU(s) * cap) / 6;
// traços do texto no mundo (x = esquerda, y = topo das maiúsculas)
const tracosTexto = (s: string, x: number, y: number, cap: number) => {
  const k = cap / 6;
  const out: P[][] = [];
  let u = 0;
  [...s].forEach((ch, i) => {
    if (i) u += GAP;
    const g = GL[ch] ?? GL[" "];
    for (const pl of g.s) out.push(pl.map(([gx, gy]) => [x + (u + gx) * k, y + gy * k] as P));
    u += g.w;
  });
  return out;
};

// ---------- a placa (mundo, px a z = 1) ----------
const BOARD = { x0: -150, y0: -260, x1: 1450, y1: 3100 };
type Chip = { d: string; cx: number; cy: number; w: number; h: number; n: number };
const CHIPS: Chip[] = [
  { d: "U1", cx: 650, cy: 640, w: 300, h: 180, n: 4 },
  { d: "U2", cx: 350, cy: 1330, w: 380, h: 200, n: 5 },
  { d: "U3", cx: 650, cy: 2040, w: 320, h: 180, n: 4 },
];
const pinY = (c: Chip, i: number) => c.cy - c.h / 2 + 30 + (i * (c.h - 60)) / (c.n - 1);
const MAIN: P[] = [[650, 260], [650, 640], [650, 800], [350, 1100], [350, 1330], [350, 1550], [650, 1850], [650, 2040], [650, 2520]];
const MC = medir(MAIN);
const SCHIP = [MC[1], MC[4], MC[7]];
const SLED = MC[8];
// barramento prata: J1 (GITHUB) → pinos direitos do U2 (paralelas 45° com o mesmo afastamento)
const BUS: P[][] = [-35, 0, 35].map((off) => [
  [1150, 1000 + off], [1000 + 0.414 * off, 1000 + off], [670 + 0.414 * off, 1330 + off], [CHIPS[1].cx + CHIPS[1].w / 2 + 25, 1330 + off],
]);
const BUSC = BUS.map(medir);
// trilho de alimentação real (VCC → pino de cada chip) e terra do LED
const RAIL: P[][] = [
  [[70, -90], [70, 2020]],
  [[70, pinY(CHIPS[0], 1)], [CHIPS[0].cx - CHIPS[0].w / 2 - 25, pinY(CHIPS[0], 1)]],
  [[70, pinY(CHIPS[1], 2)], [CHIPS[1].cx - CHIPS[1].w / 2 - 25, pinY(CHIPS[1], 2)]],
  [[70, pinY(CHIPS[2], 1)], [CHIPS[2].cx - CHIPS[2].w / 2 - 25, pinY(CHIPS[2], 1)]],
  [[650, 2630], [760, 2630]],
];
const TRACES: { pts: P[]; w: number }[] = [{ pts: MAIN, w: 16 }, ...BUS.map((pts) => ({ pts, w: 11 })), ...RAIL.map((pts) => ({ pts, w: 12 }))];

type Pad = { x: number; y: number; w: number; h: number; round?: boolean; furo?: number; sq?: boolean };
const PADS: Pad[] = [];
for (const c of CHIPS) {
  for (let i = 0; i < c.n; i++) {
    PADS.push({ x: c.cx - c.w / 2 - 8, y: pinY(c, i), w: 34, h: 15 });
    PADS.push({ x: c.cx + c.w / 2 + 8, y: pinY(c, i), w: 34, h: 15 });
  }
  PADS.push({ x: c.cx, y: c.cy - c.h / 2 - 14, w: 42, h: 26 });
  PADS.push({ x: c.cx, y: c.cy + c.h / 2 + 14, w: 42, h: 26 });
}
const J1 = [965, 1000, 1035].map((y, i) => ({ x: 1150, y, w: 26, h: 26, round: i > 0, sq: i === 0, furo: 6 }));
PADS.push(...J1);
const LEDA = { x: 650, y: 2520, w: 40, h: 26 }, LEDK = { x: 650, y: 2630, w: 40, h: 26 };
PADS.push(LEDA, LEDK);
const BARRA = Array.from({ length: 8 }, (_, i) => ({ x: 700 + i * 28, y: 2180, w: 18, h: 18, round: true }));
PADS.push(...BARRA);
const TPS = [{ x: 560, y: 960, d: "TP1" }, { x: 470, y: 1760, d: "TP2" }];
for (const tp of TPS) PADS.push({ x: tp.x, y: tp.y, w: 22, h: 22, round: true });
const FURO_M: P[] = [[-80, -190], [1380, -190], [-80, 3030], [1380, 3030]];
const FIDS: P[] = [[20, -190], [1280, 3030], [1280, -190]];

type R = { x0: number; y0: number; x1: number; y1: number };
const KEEP: R[] = [
  ...CHIPS.map((c) => ({ x0: c.cx - c.w / 2 - 40, y0: c.cy - c.h / 2 - 34, x1: c.cx + c.w / 2 + 40, y1: c.cy + c.h / 2 + 34 })),
  { x0: 1110, y0: 935, x1: 1190, y1: 1065 },
  { x0: 600, y0: 2498, x1: 700, y1: 2654 },
  { x0: 682, y0: 2162, x1: 914, y1: 2198 },
  ...TPS.map((p) => ({ x0: p.x - 24, y0: p.y - 24, x1: p.x + 24, y1: p.y + 24 })),
];
const BOTAO: P = [650, 260];

// rótulos (silk plotado) e micro silk (já impresso)
type Lbl = { s: string; x: number; y: number; cap: number; al: "l" | "c" | "r"; a: number; b: number };
const LBLS: Lbl[] = [
  { s: "1 CLIQUE", x: 650, y: 108, cap: 58, al: "c", a: 0.04, b: 0.5 },
  { s: "DOWNLOAD", x: 676, y: 772, cap: 36, al: "l", a: 1.95, b: 2.45 },
  { s: "12 MB", x: 676, y: 826, cap: 22, al: "l", a: 2.3, b: 2.55 },
  { s: "GITHUB", x: 1150, y: 896, cap: 26, al: "c", a: 3.1, b: 3.4 },
  { s: "DEPENDÊNCIAS", x: 372, y: 1472, cap: 40, al: "l", a: 3.75, b: 4.35 },
  { s: "+3 PACOTES", x: 372, y: 1530, cap: 22, al: "l", a: 4.2, b: 4.5 },
  { s: "INSTALAÇÃO", x: 628, y: 2158, cap: 38, al: "r", a: 5.65, b: 6.15 },
  { s: "100%", x: 920, y: 2169, cap: 22, al: "l", a: 6.32, b: 6.5 },
  { s: "APP PRONTO", x: 650, y: 2692, cap: 44, al: "c", a: 6.9, b: 7.45 },
  { s: "XGOOS.COM.BR · @WELL.FREE", x: 650, y: 2880, cap: 40, al: "c", a: 8.7, b: 9.4 },
];
const MICRO: Lbl[] = [
  { s: "X-GO STORE · PCB 73 · REV A", x: 650, y: -200, cap: 20, al: "c", a: -1, b: -1 },
  { s: "VCC 5V", x: 92, y: -96, cap: 18, al: "l", a: -1, b: -1 },
  { s: "SW1", x: 760, y: 330, cap: 16, al: "l", a: -1, b: -1 },
  { s: "J1", x: 1196, y: 1050, cap: 16, al: "l", a: -1, b: -1 },
  { s: "D1", x: 704, y: 2560, cap: 16, al: "l", a: -1, b: -1 },
  { s: "GND", x: 780, y: 2622, cap: 14, al: "l", a: -1, b: -1 },
  ...CHIPS.map((c) => ({ s: c.d, x: c.cx - c.w / 2 - 4, y: c.cy - c.h / 2 - 36, cap: 16, al: "l" as const, a: -1, b: -1 })),
  ...TPS.map((p) => ({ s: p.d, x: p.x + 18, y: p.y + 14, cap: 12, al: "l" as const, a: -1, b: -1 })),
];
const xEsq = (l: Lbl) => (l.al === "l" ? l.x : l.al === "c" ? l.x - largT(l.s, l.cap) / 2 : l.x - largT(l.s, l.cap));
const RLBL: R[] = [...LBLS, ...MICRO].map((l) => ({ x0: xEsq(l) - 12, y0: l.y - l.cap * 0.4 - 10, x1: xEsq(l) + largT(l.s, l.cap) + 12, y1: l.y + l.cap * 1.25 + 10 }));
const dentro = (p: P, r: R, m = 0) => p[0] > r.x0 - m && p[0] < r.x1 + m && p[1] > r.y0 - m && p[1] < r.y1 + m;
const longeDeTudo = (p: P, folga: number) => {
  for (const tr of TRACES) for (let i = 1; i < tr.pts.length; i++) if (distSeg(p, tr.pts[i - 1], tr.pts[i]) < tr.w / 2 + folga) return false;
  for (const r of KEEP) if (dentro(p, r, 8)) return false;
  for (const r of RLBL) if (dentro(p, r)) return false;
  if (segLen(p, BOTAO) < 112) return false;
  for (const m of FURO_M) if (segLen(p, m) < 60) return false;
  if (p[0] < BOARD.x0 + 40 || p[0] > BOARD.x1 - 40 || p[1] < BOARD.y0 + 40 || p[1] > BOARD.y1 - 40) return false;
  return true;
};
// vias de costura (grade) e cercas de vias ao longo da trilha principal: calculadas uma vez
const VIAS: P[] = [];
for (let j = 0, y = BOARD.y0 + 50; y < BOARD.y1 - 30; y += 66, j++) for (let x = BOARD.x0 + 50 + (j % 2) * 33; x < BOARD.x1 - 30; x += 66) if (longeDeTudo([x, y], 30)) VIAS.push([x, y]);
const CERCA: P[] = [];
for (let s = 20; s < SLED; s += 44) {
  const a = emS(MAIN, MC, s), b = emS(MAIN, MC, s + 1);
  const L = segLen(a, b) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  for (const sg of [-1, 1]) {
    const p: P = [a[0] + nx * 34 * sg, a[1] + ny * 34 * sg];
    let ok = true;
    for (const tr of TRACES.slice(1)) for (let i = 1; i < tr.pts.length; i++) if (distSeg(p, tr.pts[i - 1], tr.pts[i]) < 26) ok = false;
    for (const r of KEEP) if (dentro(p, r, 4)) ok = false;
    for (const r of RLBL) if (dentro(p, r)) ok = false;
    if (segLen(p, BOTAO) < 108) ok = false;
    if (ok) CERCA.push(p);
  }
}
const MANCHAS = Array.from({ length: 16 }, (_, i) => ({
  x: lerp(BOARD.x0, BOARD.x1, hash(i + 3)), y: lerp(BOARD.y0, BOARD.y1, hash(i + 41)), r: 180 + 260 * hash(i + 77), clara: i % 2 === 0,
}));

// ---------- cabeça do sinal (corrente contínua) ----------
const HK: [number, number][] = [[G.largada, 0], [G.chegadas[0], SCHIP[0]], [2.7, SCHIP[0]], [G.chegadas[1], SCHIP[1]], [G.saida2, SCHIP[1]], [G.chegadas[2], SCHIP[2]], [6.4, SCHIP[2]], [G.led, SLED]];
const sHead = (t: number) => {
  if (t <= HK[0][0]) return 0;
  for (let i = 1; i < HK.length; i++) {
    if (t <= HK[i][0]) {
      const p = prog(t, HK[i - 1][0], HK[i][0]);
      return lerp(HK[i - 1][1], HK[i][1], i === HK.length - 1 ? inQ(p) : io(p));
    }
  }
  return SLED;
};

// ---------- câmera (sempre de cima; mundo → tela) ----------
type Cam = { x: number; y: number; z: number };
const geo = (a: number, b: number, p: number) => Math.exp(lerp(Math.log(a), Math.log(b), p));
const mix = (a: Cam, b: Cam, p: number): Cam => ({ x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: geo(a.z, b.z, p) });
const chaves = (K: [number, number][], t: number, g = false) => {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const p = io(prog(t, K[i - 1][0], K[i][0])); return g ? geo(K[i - 1][1], K[i][1], p) : lerp(K[i - 1][1], K[i][1], p); }
  return K[K.length - 1][1];
};
const ZF: [number, number][] = [[1.0, 2.55], [1.6, 1.35], [1.9, 1.55], [2.6, 1.55], [3.1, 1.25], [3.6, 1.05], [4.8, 1.05], [5.2, 1.35], [5.6, 1.45], [6.8, 1.45]];
const XOFF: [number, number][] = [[3.0, 0], [3.6, 300], [4.7, 300], [5.2, 0]];
const camera = (t: number): Cam => {
  // monta na cabeça do pulso: média da posição numa janela à frente (olha para onde a luz vai)
  let fx = 0, fy = 0;
  for (let k = 0; k <= 8; k++) { const p = emS(MAIN, MC, sHead(t + k * 0.07)); fx += p[0]; fy += p[1]; }
  const seg: Cam = { x: fx / 9 + chaves(XOFF, t), y: fy / 9, z: chaves(ZF, t, true) };
  const macro: Cam = { x: 650, y: lerp(232, 252, prog(t, 0, 1)), z: geo(2.3, 2.55, io(prog(t, 0, 1))) };
  let c = mix(macro, seg, io(prog(t, 1.0, 1.5)));
  const led: Cam = { x: 650, y: lerp(2640, 2652, prog(t, 6.86, 7.9)), z: geo(2.3, 2.4, prog(t, 6.86, 7.9)) };
  c = mix(c, led, outX(prog(t, 6.62, 6.86)));
  const tudo: Cam = { x: 650, y: 1420, z: geo(0.56, 0.545, prog(t, 9.3, 10)) };
  return mix(c, tudo, io(prog(t, 7.9, 9.3)));
};

// pad que acende ao chegar: bloom rápido e depois brilho firme
const acende = (t: number, a: number) => (t < a ? 0 : t < a + 0.3 ? 1 + 1.8 * (1 - outC(prog(t, a, a + 0.3))) : 1);

export const CircuitBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cam = camera(t);
  const z = cam.z;
  const X = (wx: number) => W / 2 + (wx - cam.x) * z;
  const Y = (wy: number) => H / 2 + (wy - cam.y) * z;
  const dP = (pts: P[]) => pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join("");
  const vx0 = cam.x - W / 2 / z - 40, vx1 = cam.x + W / 2 / z + 40, vy0 = cam.y - H / 2 / z - 40, vy1 = cam.y + H / 2 / z + 40;
  const visivel = (p: P) => p[0] > vx0 && p[0] < vx1 && p[1] > vy0 && p[1] < vy1;
  const s = sHead(t);
  const ligado = t >= G.largada;

  // ----- cobre: canais (clearance) com aro claro, depois trilhas (aro + miolo) -----
  const canais: React.ReactNode[] = [];
  const trilhas: React.ReactNode[] = [];
  TRACES.forEach((tr, i) => {
    const d = dP(tr.pts);
    canais.push(<path key={`ca${i}`} d={d} fill="none" stroke={RIM} strokeWidth={(tr.w + 26) * z} strokeLinejoin="round" strokeLinecap="round" />);
    trilhas.push(<path key={`cb${i}`} d={d} fill="none" stroke={LAM} strokeWidth={(tr.w + 22) * z} strokeLinejoin="round" strokeLinecap="round" />);
  });
  const keepEls: React.ReactNode[] = [];
  KEEP.forEach((r, i) => {
    keepEls.push(<rect key={`ka${i}`} x={X(r.x0) - 2 * z} y={Y(r.y0) - 2 * z} width={(r.x1 - r.x0 + 4) * z} height={(r.y1 - r.y0 + 4) * z} rx={14 * z} fill={RIM} />);
    keepEls.push(<rect key={`kb${i}`} x={X(r.x0)} y={Y(r.y0)} width={(r.x1 - r.x0) * z} height={(r.y1 - r.y0) * z} rx={12 * z} fill={LAM} />);
  });
  const cobre: React.ReactNode[] = [];
  TRACES.forEach((tr, i) => {
    const d = dP(tr.pts);
    cobre.push(<path key={`ta${i}`} d={d} fill="none" stroke={RIM} strokeWidth={tr.w * z} strokeLinejoin="round" strokeLinecap="round" />);
    cobre.push(<path key={`tb${i}`} d={d} fill="none" stroke={TRF} strokeWidth={(tr.w - 5) * z} strokeLinejoin="round" strokeLinecap="round" />);
  });

  // ----- vias -----
  const vias: React.ReactNode[] = [];
  const via = (p: P, k: string, r = 7) => {
    if (!visivel(p)) return;
    vias.push(<circle key={k} cx={X(p[0])} cy={Y(p[1])} r={r * z} fill={GOLD} />);
    if (r * z > 1.6) vias.push(<circle key={`${k}b`} cx={X(p[0])} cy={Y(p[1])} r={r * 0.45 * z} fill={LAM} />);
  };
  VIAS.forEach((p, i) => via(p, `v${i}`, 6.5));
  CERCA.forEach((p, i) => via(p, `f${i}`, 5.5));
  via([760, 2630], "gnd", 10);

  // ----- pads de ouro (ENIG: brilho no terço de cima, furo escuro) -----
  const pads: React.ReactNode[] = [];
  PADS.forEach((p, i) => {
    if (!visivel([p.x, p.y])) return;
    const x = X(p.x - p.w / 2), y = Y(p.y - p.h / 2), w = p.w * z, h = p.h * z;
    pads.push(
      <g key={`p${i}`}>
        {p.round ? <circle cx={X(p.x)} cy={Y(p.y)} r={(p.w / 2) * z} fill={GOLD} /> : <rect x={x} y={y} width={w} height={h} rx={p.sq ? 0 : 3 * z} fill={GOLD} />}
        {!p.round && <rect x={x + 2 * z} y={y + 2 * z} width={w - 4 * z} height={h * 0.3} fill={GOLDH} opacity={0.55} />}
        {p.furo && <circle cx={X(p.x)} cy={Y(p.y)} r={p.furo * z} fill={LAM} />}
      </g>,
    );
  });

  // ----- silk: traços (plotados por tempo) -----
  const silk: React.ReactNode[] = [];
  const plota = (l: Lbl, k: string, cor = SILK) => {
    if (l.cap * z < 5) return;
    const strokes = tracosTexto(l.s, xEsq(l), l.y, l.cap);
    const lens = strokes.map((pl) => medir(pl));
    const total = lens.reduce((a, c) => a + c[c.length - 1], 0);
    let resta = l.a < 0 ? total : total * prog(t, l.a, l.b);
    if (resta <= 0) return;
    const sw = Math.max(1.2, l.cap * 0.12 * z);
    strokes.forEach((pl, i) => {
      if (resta <= 0) return;
      const L = lens[i][lens[i].length - 1];
      const parte = resta >= L ? pl : trecho(pl, lens[i], 0, resta);
      resta -= L;
      if (parte.length > 1) silk.push(<path key={`${k}-${i}`} d={dP(parte)} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />);
    });
  };
  MICRO.forEach((l, i) => plota(l, `m${i}`));
  LBLS.forEach((l, i) => plota(l, `l${i}`));
  const silkW = Math.max(1, 2.6 * z);
  // contornos de componentes
  const contornos: React.ReactNode[] = [];
  CHIPS.forEach((c, i) => {
    contornos.push(<rect key={`co${i}`} x={X(c.cx - c.w / 2 - 12)} y={Y(c.cy - c.h / 2 - 12)} width={(c.w + 24) * z} height={(c.h + 24) * z} fill="none" stroke={SILK} strokeWidth={silkW} />);
    contornos.push(<circle key={`p1${i}`} cx={X(c.cx - c.w / 2 - 24)} cy={Y(c.cy - c.h / 2 - 22)} r={5 * z} fill={SILK} />);
  });
  contornos.push(<circle key="sw" cx={X(BOTAO[0])} cy={Y(BOTAO[1])} r={92 * z} fill="none" stroke={SILK} strokeWidth={silkW} />);
  contornos.push(<rect key="j1" x={X(1124)} y={Y(942)} width={52 * z} height={116 * z} fill="none" stroke={SILK} strokeWidth={silkW} />);
  contornos.push(<circle key="d1" cx={X(650)} cy={Y(2575)} r={48 * z} fill="none" stroke={SILK} strokeWidth={silkW} />);
  contornos.push(<path key="d1k" d={dP([[606, 2610], [694, 2610]])} stroke={SILK} strokeWidth={silkW * 1.6} />);
  FIDS.forEach((p, i) => contornos.push(<circle key={`fd${i}`} cx={X(p[0])} cy={Y(p[1])} r={20 * z} fill={LAM} />, <circle key={`fe${i}`} cx={X(p[0])} cy={Y(p[1])} r={8 * z} fill={GOLD} />));
  FURO_M.forEach((p, i) => contornos.push(
    <circle key={`ma${i}`} cx={X(p[0])} cy={Y(p[1])} r={46 * z} fill={LAM} />,
    <circle key={`mb${i}`} cx={X(p[0])} cy={Y(p[1])} r={34 * z} fill={GOLD} />,
    <circle key={`mc${i}`} cx={X(p[0])} cy={Y(p[1])} r={22 * z} fill={DESK} />,
  ));

  // ----- chips: corpo epóxi + símbolo da função (silk que conduz) -----
  const SIMB: P[][][] = [
    [[[0, -48], [0, 28]], [[-30, -2], [0, 28], [30, -2]], [[-46, 50], [46, 50]]], // seta para baixo: download
    [[[0, -58], [0, -12]], [[-90, 40], [-90, -12], [90, -12], [90, 40]], [[0, -12], [0, 40]], [[-104, 40], [-76, 40], [-76, 62], [-104, 62], [-104, 40]], [[-14, 40], [14, 40], [14, 62], [-14, 62], [-14, 40]], [[76, 40], [104, 40], [104, 62], [76, 62], [76, 40]]], // árvore: dependências
    [[[-70, -44], [70, -44]], [[-70, -10], [70, -10]], [[-70, 24], [70, 24]], [[-70, 52], [-40, 52]]], // camadas: instalação
  ];
  const corpos: React.ReactNode[] = [];
  const conduz: React.ReactNode[] = [];
  CHIPS.forEach((c, i) => {
    corpos.push(<rect key={`cb${i}`} x={X(c.cx - c.w / 2)} y={Y(c.cy - c.h / 2)} width={c.w * z} height={c.h * z} rx={8 * z} fill={BODY} stroke="#1d2a23" strokeWidth={2 * z} />);
    corpos.push(<rect key={`cc${i}`} x={X(c.cx - c.w / 2 + 6)} y={Y(c.cy - c.h / 2 + 6)} width={(c.w - 12) * z} height={c.h * 0.32 * z} rx={6 * z} fill="#ffffff" opacity={0.035} />);
    const ch = G.chegadas[i];
    const forte = t >= ch - 0.05 ? (t < ch + 0.15 ? 1.6 : 1) * (i === 1 ? (t < G.saida2 ? 1 : 0.55) : (t < ch + 0.8 ? 1 : 0.55)) : 0;
    SIMB[i].forEach((pl, j) => {
      const d = dP(pl.map(([a, b]) => [c.cx + a, c.cy + b] as P));
      corpos.push(<path key={`cs${i}-${j}`} d={d} fill="none" stroke={SILK} strokeOpacity={0.55} strokeWidth={Math.max(1, 3.2 * z)} strokeLinecap="round" strokeLinejoin="round" />);
      if (forte > 0) {
        conduz.push(<path key={`cg${i}-${j}`} d={d} fill="none" stroke={AMB} strokeOpacity={0.35 * Math.min(1, forte)} strokeWidth={Math.min(26, 12 * z * forte)} strokeLinecap="round" strokeLinejoin="round" />);
        conduz.push(<path key={`ch${i}-${j}`} d={d} fill="none" stroke={AMBC} strokeOpacity={Math.min(1, 0.6 * forte)} strokeWidth={Math.max(1.4, 3.4 * z)} strokeLinecap="round" strokeLinejoin="round" />);
      }
    });
  });

  // ----- LUZ (camada aditiva: 2 desfoques + cópia nítida) -----
  const luz: React.ReactNode[] = [];
  const luzW = Math.min(16, 11 * z);
  if (ligado) {
    const corpo = trecho(MAIN, MC, 0, s);
    if (corpo.length > 1) {
      const d = dP(corpo);
      luz.push(<path key="st" d={d} fill="none" stroke={AMB} strokeOpacity={0.5} strokeWidth={luzW} strokeLinecap="round" strokeLinejoin="round" />);
      luz.push(<path key="sk" d={d} fill="none" stroke="#ffe2a8" strokeOpacity={0.75} strokeWidth={Math.max(1.5, 2.4 * z)} strokeDasharray={`${10 * z} ${46 * z}`} strokeDashoffset={-t * 150 * z} strokeLinecap="round" />);
      const rastro = trecho(MAIN, MC, s - 320, s);
      if (rastro.length > 1) {
        const dr = dP(rastro);
        luz.push(<path key="ra" d={dr} fill="none" stroke={AMB} strokeWidth={luzW} strokeLinecap="round" strokeLinejoin="round" />);
        luz.push(<path key="rc" d={dr} fill="none" stroke={AMBC} strokeWidth={Math.max(2, 3 * z)} strokeLinecap="round" strokeLinejoin="round" />);
      }
      const hp = emS(MAIN, MC, s);
      if (s < SLED - 1 && visivel(hp)) {
        luz.push(<circle key="hd" cx={X(hp[0])} cy={Y(hp[1])} r={Math.min(30, 16 * z)} fill="url(#gl)" />);
        luz.push(<circle key="hc" cx={X(hp[0])} cy={Y(hp[1])} r={Math.min(12, 7 * z)} fill="#ffffff" />);
      }
    }
  }
  // botão: brilho pulsando antes do clique, flash no clique
  {
    const kb = acende(t, G.clique);
    const pre = t < G.clique ? 0.35 + 0.25 * Math.sin(t * 12) : 0;
    const rr = Math.min(300, 120 * z * (kb > 0 ? 0.9 + 0.35 * kb : 1));
    luz.push(<circle key="bt" cx={X(BOTAO[0])} cy={Y(BOTAO[1])} r={rr} fill="url(#gl)" opacity={kb > 0 ? Math.min(1, 0.45 * kb) : pre * 0.5} />);
    if (kb > 0) luz.push(<circle key="btc" cx={X(BOTAO[0])} cy={Y(BOTAO[1])} r={Math.min(90, 26 * z)} fill={AMBC} opacity={Math.min(1, 0.55 * kb)} />);
  }
  // pads dos chips acendem na chegada
  CHIPS.forEach((c, i) => {
    const k = acende(t, G.chegadas[i] - 0.08);
    if (k <= 0) return;
    for (const yy of [c.cy - c.h / 2 - 14, c.cy + c.h / 2 + 14]) {
      if (yy > c.cy && t < (i === 1 ? G.saida2 : HK[2 * i + 2]?.[0] ?? 99) - 0.05) continue; // saída só acende quando a luz sai
      luz.push(<circle key={`pc${i}-${yy}`} cx={X(c.cx)} cy={Y(yy)} r={Math.min(60, 26 * z * Math.min(1.8, k))} fill="url(#gl)" opacity={Math.min(1, 0.55 * k)} />);
    }
  });
  // MOVIMENTO NATIVO: fluxo prata (pacotes do GitHub) entra nos pinos e sai corrente âmbar
  const opDados = prog(t, G.dados, G.dados + 0.25) * (1 - prog(t, 4.75, 5.1));
  if (opDados > 0) {
    BUS.forEach((pts, i) => {
      const L = BUSC[i][BUSC[i].length - 1];
      const ate = L * outC(prog(t, G.dados, G.dados + 0.6));
      const pr = trecho(pts, BUSC[i], 0, ate);
      if (pr.length < 2) return;
      const d = dP(pr);
      const vel = i === 1 ? 420 : 280 + 30 * i;
      luz.push(<path key={`bf${i}`} d={d} fill="none" stroke={PRATA} strokeOpacity={0.3 * opDados} strokeWidth={Math.min(12, 8 * z)} strokeLinecap="round" strokeLinejoin="round" />);
      luz.push(<path key={`bd${i}`} d={d} fill="none" stroke={PRATA} strokeOpacity={opDados} strokeWidth={Math.min(9, 6 * z)} strokeDasharray={`${16 * z} ${26 * z}`} strokeDashoffset={-t * vel * z} strokeLinecap="round" />);
      luz.push(<path key={`bg${i}`} d={d} fill="none" stroke="#ffffff" strokeOpacity={0.8 * opDados} strokeWidth={Math.max(1.2, 1.8 * z)} strokeDasharray={`${3 * z} ${150 * z}`} strokeDashoffset={-t * vel * 1.3 * z - i * 40} strokeLinecap="round" />);
    });
    J1.forEach((p, i) => luz.push(<circle key={`j${i}`} cx={X(p.x)} cy={Y(p.y)} r={Math.min(40, 20 * z)} fill="url(#gs)" opacity={0.5 * opDados} />));
  }
  const U2 = CHIPS[1];
  G.pinos.forEach((tp, i) => {
    const k = acende(t, tp);
    if (k <= 0) return;
    const fade = 1 - 0.55 * prog(t, 4.9, 5.4);
    luz.push(<circle key={`pn${i}`} cx={X(U2.cx + U2.w / 2 + 8)} cy={Y(pinY(U2, i))} r={Math.min(46, 18 * z * Math.min(1.8, k))} fill="url(#gl)" opacity={Math.min(1, 0.6 * k) * fade} />);
    luz.push(<circle key={`pm${i}`} cx={X(U2.cx + U2.w / 2 + 8)} cy={Y(pinY(U2, i))} r={Math.min(10, 5 * z)} fill={AMBC} opacity={fade} />);
  });
  // barra de progresso (LEDs de status ao lado do U3)
  BARRA.forEach((p, i) => {
    const tp = G.barra[0] + (i * (G.barra[1] - G.barra[0])) / 7;
    const k = acende(t, tp);
    if (k <= 0) return;
    luz.push(<circle key={`br${i}`} cx={X(p.x)} cy={Y(p.y)} r={Math.min(34, 13 * z * Math.min(1.8, k))} fill="url(#gl)" opacity={Math.min(1, 0.7 * k)} />);
    luz.push(<circle key={`bs${i}`} cx={X(p.x)} cy={Y(p.y)} r={Math.min(9, 5 * z)} fill={AMBC} />);
  });
  // LED: APP PRONTO
  const kL = acende(t, G.led);
  if (kL > 0) {
    const pulsa = 1 + 0.06 * Math.sin((t - G.led) * 5);
    luz.push(<circle key="lg" cx={X(650)} cy={Y(2575)} r={Math.min(300, 110 * z * Math.min(2.2, kL) * pulsa)} fill="url(#gl)" opacity={Math.min(1, 0.5 * kL)} />);
    luz.push(<circle key="lc" cx={X(650)} cy={Y(2575)} r={Math.min(70, 24 * z)} fill={AMBC} />);
  }

  // ----- tela: luz-chave quente, partículas desfocadas, vinheta -----
  const motes: React.ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    const par = 0.35 + 0.5 * hash(i + 9);
    const mx = (((hash(i + 1) * 1400 - cam.x * z * par * 0.35 + t * 8 * (hash(i + 5) - 0.5)) % 1400) + 1400) % 1400 - 160;
    const my = (((hash(i + 2) * 2300 - cam.y * z * par * 0.35 - t * 14 * par) % 2300) + 2300) % 2300 - 190;
    const r = 18 + 46 * hash(i + 7);
    motes.push(<circle key={`mo${i}`} cx={mx} cy={my} r={r} fill="url(#mote)" opacity={0.25 + 0.4 * hash(i + 11)} />);
  }
  const pat = 18 * z / Math.pow(2, Math.floor(Math.log2(z)));
  const kx = 260 + 80 * Math.sin(t * 0.4), ky = 300 + 60 * Math.cos(t * 0.3);

  const luzEl = (k: string) => <g key={k}>{luz}</g>;
  return (
    <AbsoluteFill style={{ backgroundColor: DESK }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <pattern id="trama" patternUnits="userSpaceOnUse" width={pat} height={pat} x={X(0)} y={Y(0)}>
            <path d={`M0 ${pat * 0.25}H${pat}M0 ${pat * 0.75}H${pat}M${pat * 0.25} 0V${pat}M${pat * 0.75} 0V${pat}`} stroke="#0c2a1a" strokeWidth={pat * 0.18} />
          </pattern>
          <radialGradient id="mote"><stop offset="0" stopColor="#fff1cf" stopOpacity={0.55} /><stop offset="0.6" stopColor="#fff1cf" stopOpacity={0.12} /><stop offset="1" stopColor="#fff1cf" stopOpacity={0} /></radialGradient>
          <radialGradient id="mancha"><stop offset="0" stopColor="#ffffff" stopOpacity={0.05} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
          <radialGradient id="manchaE"><stop offset="0" stopColor="#000000" stopOpacity={0.12} /><stop offset="1" stopColor="#000000" stopOpacity={0} /></radialGradient>
          <radialGradient id="chave" cx={kx / W} cy={ky / H} r="0.9"><stop offset="0" stopColor="#ffd9a0" stopOpacity={0.16} /><stop offset="0.5" stopColor="#ffd9a0" stopOpacity={0.04} /><stop offset="1" stopColor="#ffd9a0" stopOpacity={0} /></radialGradient>
          <radialGradient id="vinheta" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.62} /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="rgb(255,206,120)" stopOpacity={1} /><stop offset="0.4" stopColor="rgb(255,190,84)" stopOpacity={0.55} /><stop offset="1" stopColor="rgb(255,170,60)" stopOpacity={0} /></radialGradient>
          <radialGradient id="gs"><stop offset="0" stopColor="rgb(200,232,240)" stopOpacity={1} /><stop offset="1" stopColor="rgb(170,214,226)" stopOpacity={0} /></radialGradient>
          <filter id="b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={12} /></filter>
          <filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={3} /></filter>
          <filter id="b3"><feGaussianBlur stdDeviation={0.35} /></filter>
        </defs>

        {/* laminado + cobre (pour) */}
        <rect x={X(BOARD.x0)} y={Y(BOARD.y0)} width={(BOARD.x1 - BOARD.x0) * z} height={(BOARD.y1 - BOARD.y0) * z} rx={22 * z} fill={LAM} />
        <rect x={X(BOARD.x0)} y={Y(BOARD.y0)} width={(BOARD.x1 - BOARD.x0) * z} height={(BOARD.y1 - BOARD.y0) * z} rx={22 * z} fill="url(#trama)" />
        <rect x={X(BOARD.x0 + 16)} y={Y(BOARD.y0 + 16)} width={(BOARD.x1 - BOARD.x0 - 32) * z} height={(BOARD.y1 - BOARD.y0 - 32) * z} rx={14 * z} fill={POUR} stroke={RIM} strokeWidth={2 * z} />
        {MANCHAS.map((m, i) => <circle key={`mn${i}`} cx={X(m.x)} cy={Y(m.y)} r={m.r * z} fill={m.clara ? "url(#mancha)" : "url(#manchaE)"} />)}
        {canais}
        {keepEls}
        {trilhas}
        {cobre}
        {vias}
        <circle cx={X(650)} cy={Y(2575)} r={34 * z} fill="#dfe8e2" opacity={0.85} />
        <circle cx={X(650)} cy={Y(2575)} r={24 * z} fill="#f6faf7" opacity={0.9} />
        {pads}
        <g filter="url(#b3)">{contornos}{silk}</g>
        {/* luz sobre o cobre */}
        <g filter="url(#b1)" opacity={0.9} style={{ mixBlendMode: "screen" }}>{luzEl("l1")}</g>
        <g filter="url(#b2)" opacity={0.8} style={{ mixBlendMode: "screen" }}>{luzEl("l2")}</g>
        <g style={{ mixBlendMode: "screen" }}>{luzEl("l3")}</g>
        {corpos}
        {conduz}
        {/* espaço de tela */}
        <rect x={0} y={0} width={W} height={H} fill="url(#chave)" />
        {motes}
        <rect x={0} y={0} width={W} height={H} fill="url(#vinheta)" />
      </svg>
    </AbsoluteFill>
  );
};
