// Estilo "Assembly-Line Diagram" (Lemo-Opuscar nº 51, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "a linha de montagem do instalador". Um gabinete de PC cortado em elevação: 4 andares, a carga
// (repositório do GitHub) desce pela linha: entra → prensa empacota → balança testa → doca entrega o instalador.
// 9:16, 10 s, sem voz. Função pura do tempo (sem Math.random/Date.now).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadShoulders } from "@remotion/google-fonts/BigShoulders";
import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";

loadShoulders("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
loadArchivo("normal", { weights: ["600", "800"], subsets: ["latin", "latin-ext"] });

export const DURACAO_ASSEMBLY = 300; // 10 s a 30 fps
// Gestos (s) para os SFX da trilha
export const GESTOS_ASSEMBLY = {
  placa: 0.12, cai: 0.5, chute: [1.45, 4.25, 7.15], pousa: [2.0, 4.8, 7.7],
  prensa: 3.02, lampadas: [5.7, 5.9, 6.1], ok: 6.35, etiqueta: 8.2, recuo: 8.35, placaFim: 9.0,
};

const DISPLAY = "'Big Shoulders', 'Barlow Condensed', sans-serif";
const SANS = "Archivo, Inter, sans-serif";
// paleta "turno da noite": papel, tinta, chão escuro, parede, corpo + 3 cores-legenda
const PAPER = "#F2ECE0", INK = "#1D2030", GROUND = "#24345A", WALL = "#FBF7EE", BODY = "#EE9F87";
const VERM = "#E04A2F", OCHRE = "#F3B23A", TEAL = "#2E8D87";
const SHADOW_IN = "#E2D6C0", SHADOW_OUT = "#151F38";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const io = Easing.inOut(Easing.cubic);
const ioX = Easing.inOut(Easing.exp);
const outX = Easing.out(Easing.exp);
const inQ = Easing.in(Easing.quad);
const backO = Easing.out(Easing.back(2.6));
const decay = (t: number, at: number, tau: number) => (t >= at ? Math.exp(-(t - at) / tau) : 0);
// placa que cai na corrente e quica uma vez
const queda = (t: number, at: number, alt = 600) => {
  if (t < at) return -alt;
  const p = prog(t, at, at + 0.26);
  if (p < 1) return -alt * (1 - inQ(p));
  const s = t - at - 0.26;
  return -34 * Math.exp(-s / 0.13) * Math.abs(Math.sin(s * 16));
};

// ---------- mundo (unidades do desenho) ----------
const CX0 = 80, CX1 = 940, CY0 = 300, CY1 = 2800, WALLW = 56, GROUND_Y = 2840;
const RX0 = 176, RX1 = 844, RH = 540;
const TOP = [380, 1000, 1620, 2240];
const BELT = TOP.map((y) => y + 420);
const FURO = [[760, 840], [170, 250], [760, 840]]; // buraco na laje abaixo do andar i
const CORES = [OCHRE, TEAL, VERM, OCHRE];

// ---------- carga ----------
type Carga = { x: number; y: number; est: number; amassa: number };
const carga = (t: number): Carga => {
  let x = 280, y = 150;
  if (t < 0.5) y = lerp(150, BELT[0], inQ(prog(t, 0, 0.5)));
  else if (t < 1.45) { y = BELT[0] - 14 * decay(t, 0.5, 0.08) * Math.abs(Math.sin((t - 0.5) * 20)); x = lerp(280, 800, io(prog(t, 0.6, 1.45))); }
  else if (t < 2.0) { x = 800; y = lerp(BELT[0], BELT[1], inQ(prog(t, 1.45, 2.0))); }
  else if (t < 3.6) { x = lerp(800, 430, io(prog(t, 2.05, 2.8))); y = BELT[1]; }
  else if (t < 4.25) { x = lerp(430, 210, io(prog(t, 3.6, 4.25))); y = BELT[1]; }
  else if (t < 4.8) { x = 210; y = lerp(BELT[1], BELT[2], inQ(prog(t, 4.25, 4.8))); }
  else if (t < 6.6) { x = lerp(210, 480, io(prog(t, 4.85, 5.45))); y = BELT[2]; }
  else if (t < 7.15) { x = lerp(480, 800, io(prog(t, 6.6, 7.15))); y = BELT[2]; }
  else if (t < 7.7) { x = 800; y = lerp(BELT[2], BELT[3], inQ(prog(t, 7.15, 7.7))); }
  else if (t < 8.35) { x = lerp(800, 540, io(prog(t, 7.75, 8.15))); y = BELT[3]; }
  else { x = lerp(540, -40, io(prog(t, 8.4, 9.4))); y = BELT[3]; }
  const est = t < 3.05 ? 0 : t < 6.35 ? 1 : t < 8.2 ? 2 : 3;
  const amassa = decay(t, 3.05, 0.1) + decay(t, 8.2, 0.1) * 0.5;
  return { x, y, est, amassa };
};

const Caixa: React.FC<{ c: Carga; t: number }> = ({ c, t }) => {
  const sq = 1 - 0.18 * c.amassa;
  if (c.est === 0) {
    return (
      <g transform={`translate(${c.x} ${c.y})`}>
        <rect x={-55 + 10} y={-92 + 10} width={110} height={92} fill={SHADOW_IN} opacity={0.55} />
        <rect x={-55} y={-92} width={110} height={92} fill={OCHRE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[-62, -31].map((yy) => <line key={yy} x1={-55} y1={yy} x2={55} y2={yy} stroke={INK} strokeWidth={3} />)}
        <line x1={-55} y1={-92} x2={55} y2={0} stroke={INK} strokeWidth={3} opacity={0.5} />
        <rect x={-34} y={-64} width={68} height={36} rx={4} fill={WALL} stroke={INK} strokeWidth={3} />
        <text x={0} y={-36} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={30} fill={INK}>{"</>"}</text>
      </g>
    );
  }
  const h = 70 * sq, w = 104 / sq;
  return (
    <g transform={`translate(${c.x} ${c.y})`}>
      <rect x={-w / 2 + 10} y={-h + 10} width={w} height={h} fill={SHADOW_IN} opacity={0.55} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={OCHRE} stroke={INK} strokeWidth={5} />
      <rect x={-8} y={-h} width={16} height={h} fill={c.est >= 2 ? TEAL : "#D8952A"} stroke={INK} strokeWidth={2.5} />
      {c.est >= 2 && c.est < 3 && (
        <g transform={`translate(${w / 2 - 6} ${-h + 4}) scale(${backO(prog(t, 6.35, 6.55))})`}>
          <circle r={20} fill={TEAL} stroke={INK} strokeWidth={3.5} />
          <polyline points="-9,0 -2,7 10,-7" fill="none" stroke={WALL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {c.est === 3 && (
        <g transform={`translate(0 ${-h / 2}) scale(${backO(prog(t, 8.2, 8.4))})`}>
          <rect x={-76} y={-22} width={152} height={44} rx={5} fill={VERM} stroke={INK} strokeWidth={3.5} />
          <text x={0} y={11} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={30} fill={WALL} letterSpacing={1}>INSTALADOR</text>
        </g>
      )}
    </g>
  );
};

// ---------- peças do desenho ----------
const Trab: React.FC<{ x: number; y: number; arm: number; flip?: number; cor?: string; placa?: string }> = ({ x, y, arm, flip = 1, cor = WALL, placa }) => {
  const a = (arm * Math.PI) / 180;
  const hx = 10 + Math.cos(a) * 30, hy = -54 + Math.sin(a) * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
      <line x1={-7} y1={0} x2={-5} y2={-26} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={7} y1={0} x2={5} y2={-26} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <rect x={-15} y={-64} width={30} height={42} rx={9} fill={cor} stroke={INK} strokeWidth={3.5} />
      <line x1={10} y1={-54} x2={hx} y2={hy} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cy={-76} r={11} fill={BODY} stroke={INK} strokeWidth={3.5} />
      <path d="M -12 -79 A 12 12 0 0 1 12 -79 Z" fill={WALL} stroke={INK} strokeWidth={3} />
      {placa && (
        <g transform={`translate(${hx} ${hy - 30}) scale(${flip} 1)`}>
          <line x1={0} y1={30} x2={0} y2={0} stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-40} width={60} height={40} rx={4} fill={TEAL} stroke={INK} strokeWidth={3.5} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={30} fill={WALL}>{placa}</text>
        </g>
      )}
    </g>
  );
};

const Esteira: React.FC<{ x0: number; x1: number; y: number; dir: number; t: number }> = ({ x0, x1, y, dir, t }) => {
  const rolos: number[] = [];
  for (let x = x0 + 22; x < x1 - 10; x += 44) rolos.push(x);
  const giro = dir * t * 420;
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={22} rx={11} fill={INK} />
      <line x1={x0 + 11} y1={y + 6} x2={x1 - 11} y2={y + 6} stroke={WALL} strokeWidth={3} strokeDasharray="10 14" strokeDashoffset={-dir * t * 120} opacity={0.6} />
      {rolos.map((x) => (
        <g key={x} transform={`translate(${x} ${y + 11}) rotate(${giro})`}>
          <circle r={7} fill="#6B7088" />
          <line x1={-6} y1={0} x2={6} y2={0} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {[x0 + 30, x1 - 30].map((x) => <path key={x} d={`M ${x - 18} ${y + 84} L ${x} ${y + 22} L ${x + 18} ${y + 84}`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
    </g>
  );
};

const Cano: React.FC<{ d: string; w: number; cor: string; t: number }> = ({ d, w, cor, t }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={w + 6} />
    <path d={d} stroke={cor} strokeWidth={w} />
    <path d={d} stroke="#fff" strokeOpacity={0.45} strokeWidth={w * 0.2} transform={`translate(${-w * 0.18} ${-w * 0.18})`} strokeDasharray="60 26" strokeDashoffset={-t * 90} />
  </g>
);

const Lampada: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <g>
    {on > 0 && <path d={`M ${x - 16} ${y + 18} L ${x - 70} ${y + 220} L ${x + 70} ${y + 220} L ${x + 16} ${y + 18} Z`} fill={OCHRE} opacity={0.16 * on} />}
    <line x1={x} y1={y - 40} x2={x} y2={y} stroke={INK} strokeWidth={3} />
    <path d={`M ${x - 20} ${y + 18} L ${x - 12} ${y} L ${x + 12} ${y} L ${x + 20} ${y + 18} Z`} fill={on > 0.5 ? OCHRE : "#9A8F7C"} stroke={INK} strokeWidth={3} />
  </g>
);

const Plaqueta: React.FC<{ x: number; y: number; n: string; txt: string; on: number; t: number; vis: number }> = ({ x, y, n, txt, on, t, vis }) => {
  const w = txt.length * 17.5 + 92;
  const pop = on > 0 ? lerp(0.9, 1, backO(prog(t, on, on + 0.22))) : 1;
  const cheio = on > 0 && t >= on;
  return (
    <g transform={`translate(${x} ${y})`} opacity={vis}>
      <rect x={6} y={-26 + 6} width={w} height={52} rx={3} fill={SHADOW_OUT} opacity={0.5} />
      <rect x={0} y={-26} width={w} height={52} rx={3} fill={WALL} stroke={INK} strokeWidth={2.6} />
      <g transform={`translate(30 0) scale(${cheio ? pop : 1})`}>
        <circle r={19} fill={cheio ? OCHRE : WALL} stroke={INK} strokeWidth={3} />
        <text y={9} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={26} fill={INK}>{n}</text>
      </g>
      <line x1={58} y1={-26} x2={58} y2={26} stroke={INK} strokeWidth={2} />
      <text x={70} y={12} fontFamily={DISPLAY} fontWeight={800} fontSize={34} fill={INK} letterSpacing={0.5}>{txt}</text>
    </g>
  );
};

const Legenda: React.FC<{ x: number; y: number; cor: string; txt: string; vis: number }> = ({ x, y, cor, txt, vis }) => (
  <g transform={`translate(${x} ${y})`} opacity={vis}>
    <rect x={4} y={4} width={txt.length * 15 + 62} height={40} rx={3} fill={SHADOW_IN} />
    <rect x={0} y={0} width={txt.length * 15 + 62} height={40} rx={3} fill={WALL} stroke={INK} strokeWidth={2.4} />
    <rect x={8} y={8} width={30} height={24} fill={cor} stroke={INK} strokeWidth={2} />
    <text x={48} y={30} fontFamily={DISPLAY} fontWeight={800} fontSize={28} fill={INK}>{txt}</text>
  </g>
);

// ---------- gabinete cortado ----------
const Gabinete: React.FC<{ t: number }> = ({ t }) => {
  const porta = io(prog(t, 8.25, 8.55));
  return (
    <g>
      {/* sombra Holmes do gabinete */}
      <rect x={CX0 + 18} y={CY0 + 18} width={CX1 - CX0} height={CY1 - CY0} rx={44} fill="#D9CDB6" />
      <rect x={CX0} y={CY0} width={CX1 - CX0} height={CY1 - CY0} rx={44} fill={BODY} stroke={INK} strokeWidth={6} />
      <rect x={CX0 + WALLW} y={CY0 + WALLW} width={CX1 - CX0 - 2 * WALLW} height={CY1 - CY0 - 2 * WALLW} rx={10} fill={GROUND} stroke={INK} strokeWidth={5} />
      {/* detalhes de PC: botão, respiros, pés */}
      <circle cx={CX1 - 70} cy={CY0 + 28} r={15} fill={TEAL} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={CX0 + 420 + i * 40} y1={CY0 + 16} x2={CX0 + 420 + i * 40} y2={CY0 + 40} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
      {[CX0 + 90, CX1 - 150].map((x) => <rect key={x} x={x} y={CY1 - 2} width={60} height={GROUND_Y - CY1 + 2} fill={INK} />)}
      {/* entrada no teto (parede quebrada com tampas) */}
      <rect x={228} y={CY0 - 4} width={104} height={WALLW + 10} fill={GROUND} />
      {[228, 332].map((x) => <line key={x} x1={x} y1={CY0} x2={x} y2={CY0 + WALLW} stroke={INK} strokeWidth={6} />)}
      {/* porta da doca na parede esquerda */}
      <rect x={CX0 - 4} y={BELT[3] - 130} width={WALLW + 10} height={152} fill={GROUND} />
      {[BELT[3] - 130, BELT[3] + 22].map((y) => <line key={y} x1={CX0} y1={y} x2={CX0 + WALLW} y2={y} stroke={INK} strokeWidth={6} />)}
      <g>
        <rect x={CX0 + 4} y={BELT[3] - 130} width={WALLW - 8} height={152 * (1 - porta)} fill={OCHRE} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 7 }).map((_, i) => {
          const yy = BELT[3] - 130 + 20 + i * 20;
          return yy < BELT[3] - 130 + 152 * (1 - porta) ? <line key={i} x1={CX0 + 6} y1={yy} x2={CX0 + WALLW - 6} y2={yy} stroke={INK} strokeWidth={2} /> : null;
        })}
      </g>
    </g>
  );
};

const Laje: React.FC<{ i: number }> = ({ i }) => {
  const y = TOP[i] + RH + 22, [h0, h1] = FURO[i];
  const segs: [number, number][] = [[CX0 + WALLW, h0], [h1, CX1 - WALLW]];
  return (
    <g>
      {segs.map(([a, b]) => (
        <g key={a}>
          <rect x={a} y={y} width={b - a} height={38} fill={BODY} stroke={INK} strokeWidth={4} />
          {Array.from({ length: Math.floor((b - a - 20) / 40) }).map((_, k) => <circle key={k} cx={a + 22 + k * 40} cy={y + 19} r={4} fill={INK} />)}
        </g>
      ))}
      {/* trilhos da calha */}
      <line x1={h0 + 4} y1={y - 22} x2={h0 + 4} y2={y + 60} stroke={OCHRE} strokeWidth={6} />
      <line x1={h1 - 4} y1={y - 22} x2={h1 - 4} y2={y + 60} stroke={OCHRE} strokeWidth={6} />
    </g>
  );
};

const Sala: React.FC<{ i: number; children?: React.ReactNode }> = ({ i, children }) => {
  const y = TOP[i];
  const furo = i > 0 ? FURO[i - 1] : null;
  return (
    <g>
      <rect x={RX0} y={y} width={RX1 - RX0} height={RH} fill={WALL} stroke={CORES[i]} strokeWidth={12} />
      <rect x={RX0} y={y} width={RX1 - RX0} height={RH} fill="none" stroke={INK} strokeWidth={3} />
      <rect x={RX0 + 6} y={y + RH - 40} width={RX1 - RX0 - 12} height={34} fill={BODY} stroke={INK} strokeWidth={3} />
      {furo && <rect x={furo[0]} y={y - 6} width={furo[1] - furo[0]} height={18} fill={GROUND} />}
      {children}
    </g>
  );
};

// ---------- estações ----------
const Entrada: React.FC<{ t: number }> = ({ t }) => {
  const y = TOP[0];
  return (
    <g>
      <Cano d={`M ${RX0 + 20} ${y + 60} H ${RX1 - 20}`} w={22} cor={OCHRE} t={t} />
      <path d={`M 222 ${y + 6} L 338 ${y + 6} L 312 ${y + 92} L 248 ${y + 92} Z`} fill={OCHRE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Lampada x={560} y={y + 150} on={t >= 0.5 ? 1 : 0} />
      <Esteira x0={190} x1={750} y={BELT[0]} dir={1} t={t} />
      <Trab x={600} y={y + RH - 40} arm={-60 + 40 * Math.sin(t * 9)} flip={-1} />
    </g>
  );
};

const PlacaTitulo: React.FC<{ t: number }> = ({ t }) => {
  const dy = queda(t, 0.12, 700);
  const sw = Math.sin(t * 3.2) * 1.2 * decay(t, 0.38, 1.2);
  const y = TOP[0] + 120 + dy, x = 400, w = 420, h = 132;
  return (
    <g transform={`rotate(${sw} ${x + w / 2} ${TOP[0]})`}>
      {[x + 50, x + w - 50].map((cx) => <line key={cx} x1={cx} y1={TOP[0]} x2={cx} y2={y} stroke={INK} strokeWidth={4} strokeDasharray="10 5" />)}
      <rect x={x + 8} y={y + 8} width={w} height={h} rx={4} fill={SHADOW_IN} />
      <rect x={x} y={y} width={w} height={h} rx={4} fill={VERM} stroke={INK} strokeWidth={5} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={2} fill="none" stroke={WALL} strokeWidth={2.5} />
      <text x={x + w / 2} y={y + 60} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={50} fill={WALL} textLength={370} lengthAdjust="spacingAndGlyphs">LINHA DE MONTAGEM</text>
      <text x={x + w / 2} y={y + 108} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={42} fill={OCHRE} textLength={280} lengthAdjust="spacingAndGlyphs">DO INSTALADOR</text>
    </g>
  );
};

const Prensa: React.FC<{ t: number; vis: number }> = ({ t, vis }) => {
  const y = TOP[1], x = 430;
  const desce = t < 3.02 ? io(prog(t, 2.85, 3.02)) : 1 - io(prog(t, 3.25, 3.65));
  const ram = lerp(y + 210, y + 350, desce);
  return (
    <g>
      <Cano d={`M ${RX1 - 20} ${y + 60} H ${RX0 + 20}`} w={22} cor={OCHRE} t={t} />
      <Lampada x={700} y={y + 150} on={t >= 3.05 ? 1 : 0} />
      <Esteira x0={270} x1={820} y={BELT[1]} dir={-1} t={t} />
      {/* cavalete */}
      <rect x={x - 118 + 12} y={y + 120 + 12} width={236} height={40} fill={SHADOW_IN} />
      <path d={`M ${x - 110} ${BELT[1] + 84} V ${y + 140} M ${x + 110} ${BELT[1] + 84} V ${y + 140}`} stroke={INK} strokeWidth={10} />
      <rect x={x - 118} y={y + 120} width={236} height={40} fill={TEAL} stroke={INK} strokeWidth={5} />
      <rect x={x - 12} y={y + 160} width={24} height={ram - y - 190} fill="#8E93A8" stroke={INK} strokeWidth={4} />
      <rect x={x - 78} y={ram - 34} width={156} height={34} rx={4} fill={VERM} stroke={INK} strokeWidth={5} />
      {t >= 3.02 && t < 3.3 && [-1, 1].map((s) => <g key={s} opacity={decay(t, 3.02, 0.08)}>{[0, 1, 2].map((k) => <line key={k} x1={x + s * (96 + k * 4)} y1={BELT[1] - 20 - k * 22} x2={x + s * (140 + k * 10)} y2={BELT[1] - 30 - k * 30} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}</g>)}
      <Trab x={620} y={y + RH - 40} arm={t > 2.85 && t < 3.3 ? 60 : -50} />
      <Legenda x={RX0 + 30} y={BELT[1] - 150} cor={OCHRE} txt="CÓDIGO" vis={vis} />
    </g>
  );
};

const Balanca: React.FC<{ t: number; vis: number }> = ({ t, vis }) => {
  const y = TOP[2], x = 480;
  const pesa = prog(t, 5.45, 6.2);
  const ag = -70 + 140 * pesa + 25 * Math.sin(pesa * 18) * (1 - pesa);
  const lamp = GESTOS_ASSEMBLY.lampadas;
  const ok = t >= 6.35;
  return (
    <g>
      <Cano d={`M ${RX0 + 20} ${y + 60} H ${RX1 - 20}`} w={22} cor={TEAL} t={t} />
      <Lampada x={330} y={y + 150} on={t >= 6.35 ? 1 : 0} />
      <Esteira x0={270} x1={750} y={BELT[2]} dir={1} t={t} />
      {/* mostrador da balança */}
      <rect x={x - 70 + 10} y={y + 150 + 10} width={140} height={150} rx={10} fill={SHADOW_IN} />
      <line x1={x} y1={y + 300} x2={x} y2={BELT[2]} stroke={INK} strokeWidth={10} />
      <rect x={x - 70} y={y + 150} width={140} height={150} rx={10} fill={OCHRE} stroke={INK} strokeWidth={5} />
      <circle cx={x} cy={y + 225} r={52} fill={WALL} stroke={INK} strokeWidth={4} />
      {[-60, -30, 0, 30, 60].map((a) => <line key={a} x1={x + Math.sin((a * Math.PI) / 180) * 40} y1={y + 225 - Math.cos((a * Math.PI) / 180) * 40} x2={x + Math.sin((a * Math.PI) / 180) * 48} y2={y + 225 - Math.cos((a * Math.PI) / 180) * 48} stroke={INK} strokeWidth={3} />)}
      <line x1={x} y1={y + 225} x2={x + Math.sin((ag * Math.PI) / 180) * 40} y2={y + 225 - Math.cos((ag * Math.PI) / 180) * 40} stroke={VERM} strokeWidth={5} strokeLinecap="round" />
      <circle cx={x} cy={y + 225} r={6} fill={INK} />
      {/* painel de testes */}
      <rect x={660} y={y + 180} width={150} height={130} rx={6} fill={GROUND} stroke={INK} strokeWidth={5} />
      {lamp.map((lt, k) => {
        const on = t >= lt;
        return <circle key={k} cx={692 + k * 43} cy={y + 245} r={14} fill={on ? TEAL : "#4A567A"} stroke={on ? WALL : INK} strokeWidth={3} transform={on ? `translate(${692 + k * 43} ${y + 245}) scale(${1 + 0.3 * decay(t, lt, 0.08)}) translate(${-(692 + k * 43)} ${-(y + 245)})` : undefined} />;
      })}
      <Trab x={600} y={y + RH - 40} arm={ok ? -80 : -10} flip={1} cor={WALL} placa={ok && vis > 0.5 ? "OK" : undefined} />
      <Legenda x={RX0 + 30} y={BELT[2] - 150} cor={TEAL} txt="TESTADO" vis={vis} />
    </g>
  );
};

const Doca: React.FC<{ t: number; vis: number }> = ({ t, vis }) => {
  const y = TOP[3], x = 540;
  const bate = t < 8.2 ? io(prog(t, 8.08, 8.2)) : 1 - io(prog(t, 8.3, 8.55));
  return (
    <g>
      <Cano d={`M ${RX1 - 20} ${y + 60} H ${RX0 + 20}`} w={22} cor={VERM} t={t} />
      <Lampada x={700} y={y + 150} on={t >= 8.2 ? 1 : 0} />
      <Esteira x0={150} x1={820} y={BELT[3]} dir={-1} t={t} />
      {/* etiquetadora */}
      <rect x={x - 90 + 10} y={y + 100 + 10} width={180} height={70} fill={SHADOW_IN} />
      <rect x={x - 90} y={y + 100} width={180} height={70} rx={6} fill={VERM} stroke={INK} strokeWidth={5} />
      <circle cx={x - 50} cy={y + 135} r={14} fill={WALL} stroke={INK} strokeWidth={3} />
      <rect x={x - 10} y={y + 170} width={20} height={lerp(30, 150, bate)} fill="#8E93A8" stroke={INK} strokeWidth={4} />
      <rect x={x - 40} y={y + 170 + lerp(30, 150, bate)} width={80} height={16} rx={3} fill={INK} />
      <Legenda x={RX1 - 230} y={BELT[3] - 150} cor={VERM} txt="INSTALADOR" vis={vis} />
    </g>
  );
};

// ---------- doca externa + placa final ----------
const Fora: React.FC<{ t: number }> = ({ t }) => {
  const dy = queda(t, GESTOS_ASSEMBLY.placaFim, 900);
  const x = -720, w = 580, y = 2180, h = 300;
  const url = outX(prog(t, 9.3, 9.7));
  return (
    <g>
      <line x1={-1400} y1={GROUND_Y} x2={2400} y2={GROUND_Y} stroke={INK} strokeWidth={6} />
      {/* plataforma da doca */}
      <rect x={-150} y={BELT[3]} width={CX0 + 150} height={GROUND_Y - BELT[3]} fill={BODY} stroke={INK} strokeWidth={5} />
      {[-130, -60, 10].map((xx) => <line key={xx} x1={xx} y1={BELT[3] + 30} x2={xx + 40} y2={GROUND_Y - 10} stroke={INK} strokeWidth={3} opacity={0.5} />)}
      <Trab x={-110} y={BELT[3]} arm={-100 + 25 * Math.sin(t * 10)} flip={1} cor={OCHRE} />
      {/* placa final em postes */}
      {[x + 90, x + w - 90].map((px) => <rect key={px} x={px - 9} y={y + h} width={18} height={GROUND_Y - y - h} fill={INK} />)}
      <g transform={`translate(0 ${dy})`}>
        <rect x={x + 16} y={y + 16} width={w} height={h} rx={6} fill="#D9CDB6" />
        <rect x={x} y={y} width={w} height={h} rx={6} fill={WALL} stroke={INK} strokeWidth={6} />
        <rect x={x} y={y} width={w} height={46} rx={6} fill={TEAL} stroke={INK} strokeWidth={6} />
        {[x + 26, x + w - 26].map((cx) => <circle key={cx} cx={cx} cy={y + 23} r={7} fill={WALL} stroke={INK} strokeWidth={3} />)}
        <text x={x + w / 2} y={y + 190} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={150} fill={INK} textLength={500} lengthAdjust="spacingAndGlyphs">X-GO STORE</text>
        <text x={x + w / 2} y={y + 262} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} fill={VERM} opacity={url} textLength={500} lengthAdjust="spacingAndGlyphs">xgoos.com.br · @well.free</text>
      </g>
    </g>
  );
};

// ---------- câmera ----------
const QUEDAS: [number, number, number][] = [[1.4, 2.1, 0], [4.2, 4.9, 1], [7.1, 7.8, 2]];
const RECUO: [number, number] = [8.35, 9.35];
const VISTA = { cx: 115, cy: 1560, z: 0.64 };
const cyAndar = (i: number) => TOP[i] + 300;
const camera = (t: number, c: Carga) => {
  let cy = cyAndar(0), dip = 0;
  if (t < 1.0) cy = lerp(620, cyAndar(0), io(prog(t, 0, 1.0)));
  for (const [a, b, i] of QUEDAS) {
    if (t >= a) cy = lerp(cyAndar(i), cyAndar(i + 1), ioX(prog(t, a, b)));
    if (t >= a && t <= b) dip = Math.sin(Math.PI * prog(t, a, b));
  }
  let z = lerp(1.5, 1.2, outX(prog(t, 0, 1.1))) - 0.16 * dip;
  let cx = 510 + (c.x - 510) * 0.3;
  const r = ioX(prog(t, RECUO[0], RECUO[1]));
  cx = lerp(cx, VISTA.cx, r); cy = lerp(cy, VISTA.cy, r); z = lerp(z, VISTA.z, r);
  return { cx, cy, z };
};

// ---------- tíquete de trabalho (legenda) ----------
const TIQUETES: { a: number; b: number; n: string; txt: string }[] = [
  { a: 0.35, b: 1.6, n: "◷", txt: "o repositório entra na linha" },
  { a: 2.15, b: 4.3, n: "1", txt: "a prensa empacota o código" },
  { a: 4.95, b: 7.2, n: "2", txt: "a balança testa tudo" },
  { a: 7.8, b: 8.75, n: "3", txt: "sai o instalador de 2 cliques" },
];
const Tiquete: React.FC<{ t: number }> = ({ t }) => {
  const tk = TIQUETES.find((k) => t >= k.a && t < k.b);
  if (!tk) return null;
  const e = outX(prog(t, tk.a, tk.a + 0.3)) * (1 - io(prog(t, tk.b - 0.18, tk.b)));
  return (
    <div style={{ position: "absolute", left: 48, top: 1690, display: "flex", transform: `translateY(${(1 - e) * 60}px)`, opacity: e, filter: `drop-shadow(6px 6px 0 ${SHADOW_OUT})` }}>
      <div style={{ width: 96, height: 120, background: OCHRE, border: `3px solid ${INK}`, borderRight: `3px dashed ${INK}`, borderRadius: "6px 0 0 6px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: INK }}>{tk.n}</div>
      <div style={{ height: 120, padding: "0 30px", background: WALL, border: `3px solid ${INK}`, borderLeft: "none", borderRadius: "0 6px 6px 0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, whiteSpace: "nowrap" }}>{tk.txt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 4, color: "#6B6455", marginTop: 4 }}>TÍQUETE {tk.n === "◷" ? "00" : `0${tk.n}`} · X-GO STORE</div>
      </div>
    </div>
  );
};

export const AssemblyLine: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const c = carga(t);
  const cam = camera(t, c);

  const perto = clamp((cam.z - 0.78) / 0.15); // itens pequenos somem de longe
  const on = [0.5, 3.05, 6.35, 8.2];
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="grao" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <g transform={`translate(${540 - cam.cx * cam.z} ${960 - cam.cy * cam.z}) scale(${cam.z})`}>
          <Fora t={t} />
          <Gabinete t={t} />
          <Cano d={`M ${CX0 + 28} ${CY0 + 90} V ${CY1 - 120}`} w={14} cor={TEAL} t={t} />
          <Cano d={`M ${CX1 - 28} ${CY0 + 90} V ${CY1 - 120}`} w={14} cor={VERM} t={t} />
          {[0, 1, 2].map((i) => <Laje key={i} i={i} />)}
          <Sala i={0}><Entrada t={t} /></Sala>
          <Sala i={1}><Prensa t={t} vis={perto} /></Sala>
          <Sala i={2}><Balanca t={t} vis={perto} /></Sala>
          <Sala i={3}><Doca t={t} vis={perto} /></Sala>
          <PlacaTitulo t={t} />
          <Plaqueta x={RX0 + 14} y={TOP[0]} n="0" txt="ENTRADA | REPOSITÓRIO" on={on[0]} t={t} vis={1} />
          <Plaqueta x={RX0 + 14} y={TOP[1]} n="1" txt="PRENSA | EMPACOTA" on={on[1]} t={t} vis={1} />
          <Plaqueta x={RX0 + 14} y={TOP[2]} n="2" txt="BALANÇA | TESTA" on={on[2]} t={t} vis={1} />
          <Plaqueta x={RX0 + 14} y={TOP[3]} n="3" txt="DOCA | ENTREGA" on={on[3]} t={t} vis={1} />
          <Caixa c={c} t={t} />
        </g>
        <rect width={1080} height={1920} filter="url(#grao)" opacity={0.07} style={{ mixBlendMode: "multiply" }} />
      </svg>
      <Tiquete t={t} />
    </AbsoluteFill>
  );
};
