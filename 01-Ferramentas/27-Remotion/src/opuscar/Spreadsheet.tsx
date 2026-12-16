// Estilo "Spreadsheet Film" (Lemo-Opuscar nº 71, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "instalar na mão × instalador X-GO". Planilha genérica desenhada à mão em SVG: células pintam por regra,
// fórmula digitada na barra, gag do ### (coluna estreita), contagem desenhada em células, =SE decide o vencedor
// e o zoom-out revela a escala de cores + um ✓ feito de células. 9:16, 10 s, sem voz. Função pura do tempo.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily: INTER } = loadFont("normal", { weights: ["400", "500", "700", "800"], subsets: ["latin", "latin-ext"] });

export const DURACAO_SPREADSHEET = 300; // 10 s a 30 fps
// Gestos (s) para os SFX (o mix em ffmpeg usa os mesmos tempos)
export const GESTOS_SPREADSHEET = {
  pintaC: [-1, 0.1, 0.2, 0.3],
  f1: [0.3, 1.1], enter1: 1.2,
  alarga: [1.5, 2.0],
  barra: [2.0, 2.7], // 23 células, uma por comando
  saltosD: [2.8, 2.95, 3.1, 3.25, 3.4, 3.55],
  f2: [3.65, 4.45], enter2: 4.55,
  merge: 4.85,
  f3: [4.95, 6.05], enter3: 6.15,
  zoomOut: [6.9, 8.4], escala: [6.9, 8.2],
  cartao: 8.5, rodape: 8.9,
};
const G = GESTOS_SPREADSHEET;
export const FORMULAS_SPREADSHEET = ["=SOMA(C5:C8)", "=SOMA(D5:D8)", '=SE(D10<C10;"X-GO VENCE";"MÃO")'];
const [F1, F2, F3] = FORMULAS_SPREADSHEET;

const INK = "#17120a", RED = "#e8382d", LIME = "#b8f25a", GRN = "#3d8f1f", IND = "#2a2f6c", AMB = "#ffb21f";
const SH1 = "#dcdbd5", SH2 = "#f1f0eb", GRID = "#dad9d3", GRIDD = "rgba(6,4,18,0.42)", CINZA = "#77736a";
const BANDAS = ["#fff3b0", "#ffcf5c", "#e6f6b8", "#b8f25a", "#d6eef8", "#8ecae6", "#ebe0f8", "#c3a9ea"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const io = Easing.inOut(Easing.cubic);
const outB = Easing.out(Easing.back(2.2));

// ---------- casca (tela, fixa) ----------
const W = 1080, H = 1920;
const TB = 52, TL = 70, FB = 82, CH = 40, RW = 78, TABS = 58, ST = 50;
const VT = TB + TL + FB + CH, VB = H - TABS - ST, VL = RW;
const VW = W - VL, VH = VB - VT;

// ---------- planilha (mundo) ----------
const NC = 30, NR = 120, RH = 22;
type Lay = { w: number[]; x: number[] };
const layout = (t: number): Lay => {
  const w: number[] = [], x: number[] = [];
  let acc = 0;
  for (let i = 0; i < NC; i++) {
    const wi = i === 0 ? 40 : i === 1 ? 170 : i === 2 ? lerp(44, 120, io(prog(t, G.alarga[0], G.alarga[1]))) : i === 3 ? 120 : 64;
    x.push(acc); w.push(wi); acc += wi;
  }
  return { w, x };
};
const colXf = (L: Lay, c: number) => { const i = Math.min(NC - 1, Math.floor(c)); return L.x[i] + (c - i) * L.w[i]; };
const colName = (i: number) => (i < 26 ? String.fromCharCode(65 + i) : String.fromCharCode(64 + Math.floor(i / 26)) + String.fromCharCode(65 + (i % 26)));

const KEYS = [
  { t: 0, c: 1.65, r: 7.4, z: 4.3 },
  { t: 1.35, c: 1.9, r: 7.8, z: 4.0 },
  { t: 2.6, c: 2.0, r: 12, z: 2.0 },
  { t: 6.9, c: 2.0, r: 12, z: 2.12 },
  { t: 8.4, c: 0, r: 0, z: 0.93 },
  { t: 10, c: 0, r: 0, z: 0.96 },
];
const camera = (t: number, L: Lay) => {
  let k = 0;
  while (k < KEYS.length - 2 && t >= KEYS[k + 1].t) k++;
  const a = KEYS[k], b = KEYS[k + 1];
  const p = io(prog(t, a.t, b.t));
  const z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), p));
  let cx = lerp(colXf(L, a.c), colXf(L, b.c), p), cy = lerp(a.r * RH, b.r * RH, p);
  cx = Math.max(cx, VW / 2 / z); cy = Math.max(cy, VH / 2 / z); // não rola acima da linha 1 nem antes da coluna A
  return { cx, cy, z };
};

// ---------- conteúdo das células ----------
type Cel = { fill?: string; txt?: string; cor?: string; tam?: number; neg?: boolean; al?: "l" | "c" | "r"; num?: boolean; pinta?: number; esc?: number };
const LBL: Record<number, string> = { 5: "Tempo (min)", 6: "Comandos", 7: "Erros na tela", 8: "Terminal (1 = sim)" };
const VC: Record<number, string> = { 5: "47,5", 6: "23", 7: "6", 8: "1" };
const VD: Record<number, string> = { 5: "1,5", 6: "0", 7: "0", 8: "0" };
const PC: Record<number, number> = { 5: G.pintaC[0], 6: G.pintaC[1], 7: G.pintaC[2], 8: G.pintaC[3] };
const PD: Record<number, number> = { 5: G.saltosD[0], 6: G.saltosD[1], 7: G.saltosD[2], 8: G.saltosD[3] };
const PD13 = G.saltosD[4];
const pop = (t: number, a: number) => (t < a ? 1 : 1 + 0.3 * (1 - outB(prog(t, a, a + 0.28))) * (t < a + 0.28 ? 1 : 0));

const tabela = (c: number, r: number, t: number): Cel | null => {
  if (r === 4) {
    if (c === 1) return { txt: "Critério", neg: true };
    if (c === 2) return { txt: "Na mão", neg: true, al: "c" };
    if (c === 3) return t >= G.enter3 ? { txt: "X-GO", neg: true, al: "c", fill: AMB, pinta: G.enter3 } : { txt: "X-GO", neg: true, al: "c" };
  }
  if (r >= 5 && r <= 8) {
    if (c === 1) return { txt: LBL[r] };
    if (c === 2 && t >= PC[r]) return { txt: VC[r], num: true, fill: RED, cor: "#fff", neg: true, pinta: PC[r], al: "r" };
    if (c === 3 && t >= PD[r]) return { txt: VD[r], num: true, fill: LIME, cor: INK, neg: true, pinta: PD[r], al: "r" };
  }
  if (r === 10) {
    if (c === 1) return { txt: "DOR TOTAL", neg: true };
    if (c === 2 && t >= G.enter1) return { txt: "77,5", num: true, fill: RED, cor: "#fff", neg: true, tam: 20, pinta: G.enter1, esc: pop(t, G.enter1), al: "r" };
    if (c === 3 && t >= G.enter2) return { txt: "1,5", num: true, fill: LIME, cor: INK, neg: true, tam: 20, pinta: G.enter2, esc: pop(t, G.enter2), al: "r" };
  }
  if (r === 13) {
    if (c === 1) return { txt: "Comandos digitados", neg: true };
    if (c === 3 && t >= PD13) return { txt: "0", fill: LIME, num: true, neg: true, pinta: PD13, al: "c" };
  }
  if (r === 14) {
    if (c === 1) return { txt: "1 célula = 1 comando", cor: CINZA, tam: 10 };
    if (c === 3 && t >= PD13) return { txt: "nenhum", cor: GRN, tam: 11, neg: true, al: "c" };
  }
  if (c === 2 && r >= 13 && r <= 35) {
    const i = r - 13, tp = G.barra[0] + (i * (G.barra[1] - G.barra[0])) / 23;
    if (t >= tp) return { txt: String(i + 1), fill: RED, cor: "#ffd9d4", tam: 10, pinta: tp, al: "c" };
  }
  return null;
};

// ✓ feito de células (o quadro é a resposta)
const BOX = { x: 60, y: 880, w: 980, h: 572 };
const PTS = [[0.06, 0.52], [0.36, 0.86], [0.94, 0.1]].map(([u, v]) => [BOX.x + u * BOX.w, BOX.y + v * BOX.h]);
const distSeg = (px: number, py: number, a: number[], b: number[]) => {
  const vx = b[0] - a[0], vy = b[1] - a[1];
  const q = clamp(((px - a[0]) * vx + (py - a[1]) * vy) / (vx * vx + vy * vy));
  return Math.hypot(px - (a[0] + q * vx), py - (a[1] + q * vy));
};
const noCheck = (x: number, y: number) => Math.min(distSeg(x, y, PTS[0], PTS[1]), distSeg(x, y, PTS[1], PTS[2])) < 62;
const D10 = { x: 40 + 170 + 120 + 60, y: 9 * RH + 11 };
const RING_MAX = 31;

const fundo = (t: number, wx: number, wy: number): Cel | null => {
  const ring = Math.max(Math.abs(wx - D10.x) / 64, Math.abs(wy - D10.y) / 50);
  const tp = G.escala[0] + (ring / RING_MAX) * (G.escala[1] - G.escala[0]);
  if (t < tp) return null;
  if (noCheck(wx, wy)) return { fill: IND, txt: "1", cor: LIME, tam: 10, al: "c", pinta: tp, neg: true };
  const s = Math.floor(ring / 2.5) % 8;
  return { fill: BANDAS[s], txt: String(s + 1), cor: "rgba(23,18,10,0.38)", tam: 9, al: "c", pinta: tp };
};

// ---------- seleção, fórmulas ----------
type Sel = { c0: number; r0: number; c1: number; r1: number; nome: string };
const selecao = (t: number): Sel => {
  if (t >= G.cartao) { const c1 = 1 + Math.min(9, Math.floor(prog(t, G.cartao, G.cartao + 0.3) * 10)); return { c0: 1, r0: 68, c1, r1: 70, nome: "B68" }; }
  if (t >= G.merge) { const c1 = 1 + Math.min(2, Math.floor(prog(t, G.merge, G.merge + 0.15) * 3)); return { c0: 1, r0: 11, c1, r1: 11, nome: "B11" }; }
  const S = G.saltosD;
  for (let i = S.length - 1; i >= 0; i--) if (t >= S[i]) return { c0: 3, r0: 5 + i, c1: 3, r1: 5 + i, nome: `D${5 + i}` };
  return { c0: 2, r0: 10, c1: 2, r1: 10, nome: "C10" };
};
const nDig = (t: number, a: number, b: number, s: string) => (t < a ? 0 : Math.min(s.length, Math.floor(((t - a) / (b - a)) * s.length) + 1));
const corRef = (ref: string) => (ref.startsWith("C") ? RED : GRN);
const partes = (s: string, n: number) => {
  const out: { s: string; cor: string }[] = [];
  let usados = 0;
  for (const tok of s.split(/([A-Z]+\d+(?::[A-Z]+\d+)?)/)) {
    if (!tok) continue;
    const cor = /^[A-Z]+\d/.test(tok) && tok !== "X" ? corRef(tok) : INK;
    const resto = n - usados;
    if (resto <= 0) break;
    out.push({ s: tok.slice(0, resto), cor });
    usados += tok.length;
  }
  return out;
};
// edição em curso: qual fórmula, quantos caracteres
const edicao = (t: number) => {
  if (t >= G.f1[0] && t < G.enter1) return { f: F1, n: nDig(t, G.f1[0], G.f1[1], F1), cel: [2, 10] };
  if (t >= G.f2[0] && t < G.enter2) return { f: F2, n: nDig(t, G.f2[0], G.f2[1], F2), cel: [3, 10] };
  if (t >= G.f3[0] && t < G.enter3) return { f: F3, n: nDig(t, G.f3[0], G.f3[1], F3), cel: [1, 11] };
  return null;
};
const barraFormula = (t: number, sel: Sel): string => {
  if (t >= G.cartao + 0.3) return "Instalou. Sem terminal.";
  if (t >= G.enter3) return F3;
  if (t >= G.merge) return "";
  if (t >= G.enter2 && sel.nome === "D10") return F2;
  if (sel.c0 === 3 && sel.r0 <= 8) return VD[sel.r0];
  if (sel.nome === "C10" && t >= G.enter1) return F1;
  return "";
};
const fmtMil = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const Spreadsheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const L = layout(t);
  const { cx, cy, z } = camera(t, L);
  const X = (wx: number) => VL + VW / 2 + (wx - cx) * z;
  const Y = (wy: number) => VT + VH / 2 + (wy - cy) * z;
  const rowY = (r: number) => (r - 1) * RH;

  // faixa visível
  const wx0 = cx - VW / 2 / z, wx1 = cx + VW / 2 / z, wy0 = cy - VH / 2 / z, wy1 = cy + VH / 2 / z;
  const cols: number[] = [];
  for (let i = 0; i < NC; i++) if (L.x[i] + L.w[i] > wx0 && L.x[i] < wx1 && L.w[i] > 0.5) cols.push(i);
  const r0 = Math.max(1, Math.floor(wy0 / RH) + 1), r1 = Math.min(NR, Math.ceil(wy1 / RH) + 1);
  const desenhaTxt = 11 * z >= 6.5;

  const ed = edicao(t);
  const sel = selecao(t);

  // ----- células -----
  const fills: React.ReactNode[] = [];
  const textos: React.ReactNode[] = [];
  for (let r = r0; r <= r1; r++) {
    const y = Y(rowY(r)), h = RH * z;
    for (const c of cols) {
      const x = X(L.x[c]), w = L.w[c] * z;
      const wcx = L.x[c] + L.w[c] / 2, wcy = rowY(r) + RH / 2;
      const cel = c <= 3 && r <= 36 ? tabela(c, r, t) : fundo(t, wcx, wcy);
      const flash = cel?.pinta !== undefined && t - cel.pinta < 0.12;
      const fill = cel?.fill ? (flash ? "#ffffff" : cel.fill) : "#ffffff";
      fills.push(<rect key={`f${c}-${r}`} x={x} y={y} width={w} height={h} fill={fill} stroke={cel?.fill ? GRIDD : GRID} strokeWidth={1} />);
      if (cel?.txt && desenhaTxt) {
        const tam = (cel.tam ?? 12) * z;
        let s = cel.txt;
        if (cel.num) { // gag do ####: número que não cabe vira cerquilhas
          const cw = 0.6 * tam;
          if (s.length * cw > w - 8) s = "#".repeat(Math.max(1, Math.floor((w - 8) / cw)));
        }
        const al = cel.al ?? "l";
        const tx = al === "l" ? x + 4 * z : al === "c" ? x + w / 2 : x + w - 4 * z;
        const ty = y + h / 2;
        const e = cel.esc ?? 1;
        textos.push(
          <text key={`t${c}-${r}`} x={tx} y={ty} fontSize={tam} fontWeight={cel.neg ? 700 : 400} fill={flash ? INK : cel.cor ?? INK}
            textAnchor={al === "l" ? "start" : al === "c" ? "middle" : "end"} dominantBaseline="central"
            transform={e !== 1 ? `translate(${tx} ${ty}) scale(${e}) translate(${-tx} ${-ty})` : undefined}>{s}</text>,
        );
      }
    }
  }

  // ----- células mescladas (o palco) -----
  const rect = (c0: number, rr0: number, c1: number, rr1: number) => {
    const x = X(L.x[c0]), y = Y(rowY(rr0));
    return { x, y, w: X(L.x[c1] + L.w[c1]) - x, h: Y(rowY(rr1) + RH) - y };
  };
  const mesc: React.ReactNode[] = [];
  const mescla = (k: string, c0: number, rr0: number, c1: number, rr1: number, fill: string, txt: string, tam: number, peso: number, e = 1, corT = INK, esq = false) => {
    const R = rect(c0, rr0, c1, rr1);
    const tx = esq ? R.x + 8 * z : R.x + R.w / 2, ty = R.y + R.h / 2;
    mesc.push(
      <g key={k}>
        <rect x={R.x} y={R.y} width={R.w} height={R.h} fill={fill} stroke={INK} strokeWidth={Math.max(1.5, 1.2 * z)} />
        {txt && (
          <text x={tx} y={ty} fontSize={tam * z} fontWeight={peso} fill={corT} textAnchor={esq ? "start" : "middle"} dominantBaseline="central"
            transform={e !== 1 ? `translate(${tx} ${ty}) scale(${e}) translate(${-tx} ${-ty})` : undefined}>{txt}</text>
        )}
      </g>,
    );
  };
  mescla("tit", 1, 2, 3, 2, "#ffffff", "INSTALAR UM APP DO GITHUB", 13, 800, 1, INK, true);
  if (t >= G.merge) {
    const c1 = sel.nome === "B11" ? sel.c1 : 3;
    const venceu = t >= G.enter3;
    const flash = venceu && t - G.enter3 < 0.12;
    mescla("res", 1, 11, c1, 11, venceu ? (flash ? "#ffffff" : AMB) : "#ffffff", venceu ? "X-GO VENCE" : "", 18, 800, pop(t, G.enter3));
  }
  if (t >= G.cartao) {
    const c1 = sel.nome === "B68" ? sel.c1 : 10;
    const ok = t >= G.cartao + 0.3;
    mescla("card", 1, 68, c1, 70, ok && t - (G.cartao + 0.3) < 0.12 ? "#ffffff" : AMB, ok ? "Instalou. Sem terminal." : "", 40, 800, pop(t, G.cartao + 0.3));
  }
  if (t >= G.rodape) mescla("rod", 1, 71, 10, 72, "#ffffff", "xgoos.com.br · @well.free", 24, 500, 1, INK);

  // ----- caixas de referência (cor = nome na fórmula) -----
  const refs: React.ReactNode[] = [];
  if (ed) {
    const vistos = partes(ed.f, ed.n).filter((p) => p.cor !== INK).map((p) => p.s);
    const caixas: Record<string, [number, number, number, number]> = { "C5:C8": [2, 5, 2, 8], "D5:D8": [3, 5, 3, 8], D10: [3, 10, 3, 10], C10: [2, 10, 2, 10] };
    vistos.forEach((ref, i) => {
      const b = caixas[ref];
      if (!b) return;
      const R = rect(b[0], b[1], b[2], b[3]);
      const cor = corRef(ref);
      refs.push(
        <g key={`ref${i}`}>
          <rect x={R.x + 2} y={R.y + 2} width={R.w - 4} height={R.h - 4} fill="none" stroke={cor} strokeWidth={5} />
          {[[R.x, R.y], [R.x + R.w, R.y], [R.x, R.y + R.h], [R.x + R.w, R.y + R.h]].map(([qx, qy], j) => (
            <rect key={j} x={qx - 6} y={qy - 6} width={12} height={12} fill={cor} />
          ))}
        </g>,
      );
    });
  }

  // ----- texto em edição dentro da célula -----
  let editor: React.ReactNode = null;
  if (ed) {
    const [ec, er] = ed.cel;
    const R = ed.cel[0] === 1 ? rect(1, 11, sel.c1, 11) : rect(ec, er, ec, er);
    const tam = 12 * z;
    const ps = partes(ed.f, ed.n);
    const larg = Math.max(R.w, ed.f.length * 0.6 * tam + 12 * z);
    editor = (
      <g>
        <rect x={R.x} y={R.y} width={larg} height={R.h} fill="#ffffff" stroke={INK} strokeWidth={1} />
        <text x={R.x + 4 * z} y={R.y + R.h / 2} fontSize={tam} fill={INK} dominantBaseline="central">
          {ps.map((p, i) => <tspan key={i} fill={p.cor}>{p.s}</tspan>)}
          <tspan fill={INK}>|</tspan>
        </text>
      </g>
    );
  }

  // ----- herói: célula selecionada -----
  const SR = rect(sel.c0, sel.r0, sel.c1, sel.r1);
  const heroi = (
    <g>
      <rect x={SR.x} y={SR.y} width={SR.w} height={SR.h} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={SR.x} y={SR.y} width={SR.w} height={SR.h} fill="none" stroke="#ffffff" strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-t * 60} />
      <rect x={SR.x + SR.w - 8} y={SR.y + SR.h - 8} width={16} height={16} fill={INK} stroke="#ffffff" strokeWidth={2} />
    </g>
  );

  // ----- cabeçalhos (letras e números) -----
  const cab: React.ReactNode[] = [];
  for (const c of cols) {
    const x = X(L.x[c]), w = L.w[c] * z;
    const ativo = c >= sel.c0 && c <= sel.c1;
    cab.push(
      <g key={`h${c}`}>
        <rect x={x} y={VT - CH} width={w} height={CH} fill={ativo ? "#c9c7bf" : SH2} stroke="#bdbbb3" strokeWidth={1} />
        {w > 18 && <text x={x + w / 2} y={VT - CH / 2} fontSize={20} fontWeight={ativo ? 700 : 500} fill={INK} textAnchor="middle" dominantBaseline="central">{colName(c)}</text>}
      </g>,
    );
  }
  const linhasCab: React.ReactNode[] = [];
  const passo = RH * z < 18 ? 2 : 1;
  for (let r = r0; r <= r1; r++) {
    const y = Y(rowY(r)), h = RH * z;
    const ativo = r >= sel.r0 && r <= sel.r1;
    linhasCab.push(
      <g key={`r${r}`}>
        <rect x={0} y={y} width={RW} height={h} fill={ativo ? "#c9c7bf" : SH2} stroke="#bdbbb3" strokeWidth={1} />
        {(r % passo === 0 || ativo) && <text x={RW / 2} y={y + h / 2} fontSize={Math.min(20, h * 0.75)} fontWeight={ativo ? 700 : 400} fill={INK} textAnchor="middle" dominantBaseline="central">{r}</text>}
      </g>,
    );
  }

  // ----- casca: barra de fórmula, status -----
  const fbTxt = ed ? null : barraFormula(t, sel);
  const caret = Math.floor(t * 8) % 2 === 0;
  let status = "Pronto";
  if (t < G.enter1) status = "Editando";
  else if (t >= G.barra[0] && t < G.barra[1] + 0.25) status = `Contando… ${Math.min(23, Math.floor(prog(t, G.barra[0], G.barra[1]) * 23) + 1)} células`;
  else if (ed) status = "Editando";
  else if (t >= G.escala[0] && t < G.escala[1] + 0.3) status = `Escala de cores · ${fmtMil(Math.round(1480 * io(prog(t, G.escala[0], G.escala[1]))))} células`;
  const zoomPct = Math.round(z * 100);
  const knob = lerp(860, 1000, clamp((Math.log(z) - Math.log(0.5)) / (Math.log(5) - Math.log(0.5))));
  const regra = t >= G.escala[0] ? "Regra: escala de cores, 8 passos" : "Formatação condicional ▾";

  // comentário de célula (legenda muda)
  const notas: [number, number, string, string][] = [
    [0, 2.6, "Na mão:", "some a dor toda."],
    [2.7, 6.1, "Instalador X-GO:", "mesma tarefa."],
    [6.2, 6.9, "77,5 × 1,5.", "Fim de papo."],
  ];
  const nota = notas.find(([a, b]) => t >= a && t < b);

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff", fontFamily: INTER }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ fontFamily: INTER }}>
        <defs>
          <clipPath id="vp"><rect x={VL} y={VT} width={VW} height={VH} /></clipPath>
          <clipPath id="vpc"><rect x={VL} y={VT - CH} width={VW} height={CH} /></clipPath>
          <clipPath id="vpr"><rect x={0} y={VT} width={RW} height={VH} /></clipPath>
        </defs>
        <g clipPath="url(#vp)">
          {fills}
          {textos}
          {mesc}
          {refs}
          {heroi}
          {editor}
        </g>
        <g clipPath="url(#vpc)">{cab}</g>
        <g clipPath="url(#vpr)">{linhasCab}</g>
        <rect x={0} y={VT - CH} width={RW} height={CH} fill={SH1} stroke="#bdbbb3" />

        {/* barra de título */}
        <rect x={0} y={0} width={W} height={TB} fill={SH1} />
        {[0, 1, 2].map((i) => <circle key={i} cx={26 + i * 28} cy={TB / 2} r={8} fill="#b4b2aa" />)}
        <text x={W / 2} y={TB / 2} fontSize={24} fontWeight={600} fill={INK} textAnchor="middle" dominantBaseline="central">instalar-vs-xgo.planilha</text>
        <text x={W - 20} y={TB / 2} fontSize={20} fill={CINZA} textAnchor="end" dominantBaseline="central">{t >= G.cartao ? "Salvo" : "Editado"}</text>

        {/* barra de ferramentas */}
        <rect x={0} y={TB} width={W} height={TL} fill={SH2} stroke="#cfcdc5" />
        <g fontSize={22} fill={INK}>
          <text x={22} y={TB + TL / 2} dominantBaseline="central">↶  ↷</text>
          <rect x={96} y={TB + 14} width={110} height={42} fill="#fff" stroke="#bdbbb3" />
          <text x={108} y={TB + TL / 2} dominantBaseline="central">Inter ▾</text>
          <rect x={214} y={TB + 14} width={60} height={42} fill="#fff" stroke="#bdbbb3" />
          <text x={226} y={TB + TL / 2} dominantBaseline="central">12</text>
          <text x={292} y={TB + TL / 2} fontWeight={800} dominantBaseline="central">N</text>
          <text x={322} y={TB + TL / 2} fontStyle="italic" dominantBaseline="central">I</text>
          <text x={344} y={TB + TL / 2} textDecoration="underline" dominantBaseline="central">S</text>
          <text x={380} y={TB + TL / 2} dominantBaseline="central">%   ,00   Σ</text>
          <rect x={520} y={TB + 22} width={26} height={26} fill={t >= G.escala[0] ? AMB : LIME} stroke={INK} strokeWidth={1.5} />
          <text x={556} y={TB + TL / 2} fontSize={21} fontWeight={t >= G.escala[0] ? 700 : 400} dominantBaseline="central">{regra}</text>
        </g>

        {/* caixa de nome + barra de fórmula */}
        <rect x={0} y={TB + TL} width={W} height={FB} fill="#ffffff" stroke="#cfcdc5" />
        <rect x={12} y={TB + TL + 14} width={150} height={FB - 28} fill="#ffffff" stroke="#bdbbb3" />
        <text x={26} y={TB + TL + FB / 2} fontSize={28} fontWeight={700} fill={INK} dominantBaseline="central">{sel.nome}</text>
        <text x={182} y={TB + TL + FB / 2} fontSize={26} fill={ed ? INK : "#a9a69c"} dominantBaseline="central">✕  ✓</text>
        <text x={256} y={TB + TL + FB / 2} fontSize={28} fontStyle="italic" fontWeight={700} fill={INK} dominantBaseline="central">fx</text>
        <line x1={300} y1={TB + TL + 14} x2={300} y2={TB + TL + FB - 14} stroke="#cfcdc5" strokeWidth={2} />
        <text x={316} y={TB + TL + FB / 2} fontSize={34} fontWeight={500} fill={INK} dominantBaseline="central">
          {ed ? partes(ed.f, ed.n).map((p, i) => <tspan key={i} fill={p.cor}>{p.s}</tspan>) : fbTxt}
          {ed && <tspan fill={INK}>|</tspan>}
          {!ed && fbTxt === "" && caret && t < G.f1[0] ? <tspan fill={INK}>|</tspan> : null}
        </text>

        {/* abas */}
        <rect x={0} y={VB} width={W} height={TABS} fill={SH2} stroke="#cfcdc5" />
        <text x={24} y={VB + TABS / 2} fontSize={24} fill={CINZA} dominantBaseline="central">‹ ›  +</text>
        <rect x={120} y={VB} width={210} height={TABS - 8} fill="#ffffff" stroke="#bdbbb3" />
        <text x={225} y={VB + (TABS - 8) / 2} fontSize={22} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">comparativo</text>
        <text x={360} y={VB + TABS / 2} fontSize={22} fill={CINZA} dominantBaseline="central">notas</text>

        {/* status */}
        <rect x={0} y={VB + TABS} width={W} height={ST} fill={SH1} />
        <text x={20} y={VB + TABS + ST / 2} fontSize={21} fontWeight={600} fill={INK} dominantBaseline="central">{status}</text>
        <text x={830} y={VB + TABS + ST / 2} fontSize={20} fill={INK} textAnchor="end" dominantBaseline="central">{zoomPct}%</text>
        <line x1={860} y1={VB + TABS + ST / 2} x2={1000} y2={VB + TABS + ST / 2} stroke="#8d8a80" strokeWidth={2} />
        <rect x={knob - 5} y={VB + TABS + ST / 2 - 11} width={10} height={22} fill={INK} />
        <text x={1030} y={VB + TABS + ST / 2} fontSize={22} fill={INK} textAnchor="middle" dominantBaseline="central">+</text>

        {/* comentário de célula = legenda */}
        {nota && (
          <g>
            <rect x={92} y={1628} width={400} height={146} fill="#fff6bf" stroke={INK} strokeWidth={3} />
            <polygon points={`${492 - 22},1628 492,1628 492,${1628 + 22}`} fill={RED} />
            <text x={112} y={1676} fontSize={32} fontWeight={800} fill={INK} dominantBaseline="central">{nota[2]}</text>
            <text x={112} y={1726} fontSize={30} fontWeight={500} fill={INK} dominantBaseline="central">{nota[3]}</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
