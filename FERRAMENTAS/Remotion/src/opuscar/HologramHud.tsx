// Estilo "Sci-fi Hologram HUD" (Lemo-Opuscar nº 69, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "painel de status da instalação". O HUD escaneia o app do GitHub (caixa em wireframe de luz),
// trava o alvo em 3 dependências (tampa abre no eixo, valores rolam), barra 0→100% e o holograma acende: INSTALADO.
// 9:16, 10 s, sem voz. Função pura do tempo (sem Math.random/Date.now). Wireframe 3D projetado à mão em SVG.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadRajdhani } from "@remotion/google-fonts/Rajdhani";
import { loadFont as loadMono } from "@remotion/google-fonts/ShareTechMono";

loadRajdhani("normal", { weights: ["300", "500", "600"], subsets: ["latin", "latin-ext"] });
loadMono("normal", { weights: ["400"], subsets: ["latin"] });

export const DURACAO_HOLOGRAM = 300; // 10 s a 30 fps
// Gestos (s) para os SFX
export const GESTOS_HOLOGRAM = {
  scan: 0.0, travaGeral: 0.55, tampa: 1.7, travas: [2.2, 3.4, 4.6], valores: [3.05, 4.25, 5.45],
  barra: [5.7, 7.4], fecha: 7.05, acende: 7.4, fim: 8.7,
};

const RAJ = "Rajdhani, 'Barlow Condensed', sans-serif";
const MONO = "'Share Tech Mono', 'Consolas', monospace";
const HUE = "#5FE3FF", HOT = "#E8FDFF", ACC = "#FFA53A", BG = "#02080C";
const hueA = (a: number) => `rgba(95,227,255,${a.toFixed(3)})`;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const io = Easing.inOut(Easing.cubic);
const outC = Easing.out(Easing.cubic);
const DEG = Math.PI / 180;

// ---------- modelo 3D (linhas) ----------
type V3 = [number, number, number];
type Seg = [V3, V3];
const caixa = (a: V3, b: V3): Seg[] => {
  const [x0, y0, z0] = a, [x1, y1, z1] = b;
  const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
  const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  return e.map(([i, j]) => [c[i], c[j]]);
};
const anel = (cx: number, y: number, cz: number, r: number, n = 40, a0 = 0, frac = 1): Seg[] => {
  const s: Seg[] = [];
  for (let i = 0; i < n * frac; i++) {
    const a = a0 + (i / n) * Math.PI * 2, b = a0 + ((i + 1) / n) * Math.PI * 2;
    s.push([[cx + Math.cos(a) * r, y, cz + Math.sin(a) * r], [cx + Math.cos(b) * r, y, cz + Math.sin(b) * r]]);
  }
  return s;
};
const cilindro = (cx: number, cz: number, r: number, y0: number, y1: number, aneis: number, lados = 10): Seg[] => {
  const s: Seg[] = [];
  for (let k = 0; k <= aneis; k++) s.push(...anel(cx, lerp(y0, y1, k / aneis), cz, r, 28));
  for (let i = 0; i < lados; i++) {
    const a = (i / lados) * Math.PI * 2;
    s.push([[cx + Math.cos(a) * r, y0, cz + Math.sin(a) * r], [cx + Math.cos(a) * r, y1, cz + Math.sin(a) * r]]);
  }
  return s;
};
const poli = (pts: V3[]): Seg[] => pts.slice(1).map((p, i) => [pts[i], p]);

// gabinete do app: caixa 2.0 x 1.1 x 1.4
const W = 1.0, H = 1.1, D = 0.7;
const CASCO: Seg[] = [
  ...caixa([-W, 0, -D], [W, H, D]),
  ...caixa([-W + 0.06, 0.06, D], [W - 0.06, H - 0.06, D]).filter(([a, b]) => a[2] === D && b[2] === D),
  // borda dupla no topo
  ...poli([[-W + 0.07, H, -D + 0.07], [W - 0.07, H, -D + 0.07], [W - 0.07, H, D - 0.07], [-W + 0.07, H, D - 0.07], [-W + 0.07, H, -D + 0.07]]),
  // glifo </> na frente
  ...poli([[-0.42, 0.78, D], [-0.66, 0.55, D], [-0.42, 0.32, D]]),
  ...poli([[0.42, 0.78, D], [0.66, 0.55, D], [0.42, 0.32, D]]),
  [[0.14, 0.82, D], [-0.14, 0.28, D]],
  // respiros na lateral direita
  ...[0.3, 0.42, 0.54, 0.66, 0.78].map((y): Seg => [[W, y, -0.45], [W, y, 0.45]]),
  // costuras verticais nas costas e lado esquerdo
  ...[-0.5, 0, 0.5].map((x): Seg => [[x, 0.06, -D], [x, H - 0.06, -D]]),
  ...[-0.3, 0.3].map((z): Seg => [[-W, 0.06, z], [-W, H - 0.06, z]]),
];
const TAMPA: Seg[] = [
  ...caixa([-W - 0.05, H, -D - 0.05], [W + 0.05, H + 0.14, D + 0.05]),
  ...poli([[-0.35, H + 0.14, 0], [-0.3, H + 0.24, 0], [0.3, H + 0.24, 0], [0.35, H + 0.14, 0]]),
  [[-0.3, H + 0.24, -0.08], [-0.3, H + 0.24, 0.08]],
  [[0.3, H + 0.24, -0.08], [0.3, H + 0.24, 0.08]],
];
// 3 dependências dentro do gabinete
const PY: V3 = [-0.55, 0.5, -0.05], FF: V3 = [0.08, 0.5, 0.05], MD: V3 = [0.62, 0.45, -0.05];
const MOD_PY: Seg[] = [...cilindro(PY[0], PY[2], 0.2, 0.12, 0.9, 4, 8), ...anel(PY[0], 0.96, PY[2], 0.1, 20)];
const MOD_FF: Seg[] = [
  ...[0.18, 0.36, 0.54, 0.72].flatMap((y) => [...anel(FF[0], y, FF[2], 0.27, 32), ...anel(FF[0], y + 0.05, FF[2], 0.27, 32), ...anel(FF[0], y + 0.025, FF[2], 0.08, 14)]),
  [[FF[0], 0.08, FF[2]], [FF[0], 0.92, FF[2]]],
];
const MOD_MD: Seg[] = [
  ...caixa([MD[0] - 0.18, 0.15, MD[2] - 0.18], [MD[0] + 0.18, 0.75, MD[2] + 0.18]),
  ...[0.3, 0.45, 0.6].map((y): Seg => [[MD[0] - 0.18, y, MD[2] + 0.18], [MD[0] + 0.18, y, MD[2] + 0.18]]),
  ...[-0.06, 0.06].map((x): Seg => [[MD[0] + x, 0.15, MD[2] + 0.18], [MD[0] + x, 0.75, MD[2] + 0.18]]),
  ...[-0.1, 0, 0.1].flatMap((x): Seg[] => [[[MD[0] + x, 0.75, MD[2]], [MD[0] + x, 0.84, MD[2]]]]),
];
const BBOX: [V3, V3][] = [
  [[PY[0] - 0.2, 0.12, PY[2] - 0.2], [PY[0] + 0.2, 0.96, PY[2] + 0.2]],
  [[FF[0] - 0.27, 0.08, FF[2] - 0.27], [FF[0] + 0.27, 0.92, FF[2] + 0.27]],
  [[MD[0] - 0.18, 0.15, MD[2] - 0.18], [MD[0] + 0.18, 0.84, MD[2] + 0.18]],
];
const FOCO: V3[] = [PY, FF, MD];
const MODS = [MOD_PY, MOD_FF, MOD_MD];

// ---------- câmera ----------
type Cam = { yaw: number; pitch: number; dist: number; tgt: V3; f: number; sx: number; sy: number };
const camera = (t: number): Cam => {
  const L = GESTOS_HOLOGRAM.travas;
  const spin = 115 * io(prog(t, 7.35, 9.6));
  const yaw = -38 + 7 * t + spin;
  const pitch = lerp(36, 22, io(prog(t, 0, 2.2)));
  let dist = lerp(7.4, 6.2, outC(prog(t, 0, 1.6)));
  dist = lerp(dist, 5.0, io(prog(t, 1.9, 2.4)));
  dist = lerp(dist, 6.6, io(prog(t, 5.55, 6.6)));
  // a câmera segue o alvo, começando antes da trava
  let tgt: V3 = [0, 0.62, 0];
  const base: V3 = [0, 0.62, 0];
  for (let k = 0; k < 3; k++) {
    const p = io(prog(t, L[k] - 0.35, L[k] + 0.05));
    if (p > 0) tgt = [lerp(tgt[0], lerp(base[0], FOCO[k][0], 0.55), p), lerp(tgt[1], 0.55, p), lerp(tgt[2], FOCO[k][2] * 0.5, p)];
  }
  const back = io(prog(t, 5.5, 6.4));
  tgt = [lerp(tgt[0], base[0], back), lerp(tgt[1], base[1], back), lerp(tgt[2], base[2], back)];
  return { yaw: yaw * DEG, pitch: pitch * DEG, dist, tgt, f: 1500, sx: 540, sy: 900 };
};
type P2 = { x: number; y: number; d: number };
const proj = (c: Cam, p: V3): P2 => {
  const vx = p[0] - c.tgt[0], vy = p[1] - c.tgt[1], vz = p[2] - c.tgt[2];
  const x1 = vx * Math.cos(c.yaw) - vz * Math.sin(c.yaw);
  const z1 = vx * Math.sin(c.yaw) + vz * Math.cos(c.yaw);
  const y2 = vy * Math.cos(c.pitch) - z1 * Math.sin(c.pitch);
  const d = c.dist - (vy * Math.sin(c.pitch) + z1 * Math.cos(c.pitch));
  return { x: c.sx + (c.f * x1) / d, y: c.sy - (c.f * y2) / d, d };
};

// segmentos → caminhos SVG agrupados por nível de névoa (perto claro, longe ~25 %)
type Camada = { segs: Seg[]; off?: V3; hot?: boolean; quente?: (s: Seg) => boolean };
const NIV = [1, 0.72, 0.48, 0.26];
const desenhar = (c: Cam, camadas: Camada[], scanY: number) => {
  const paths = NIV.map(() => [] as string[]);
  const hot: string[] = [];
  for (const cm of camadas) {
    const o = cm.off ?? [0, 0, 0];
    for (const s of cm.segs) {
      let a: V3 = [s[0][0] + o[0], s[0][1] + o[1], s[0][2] + o[2]];
      let b: V3 = [s[1][0] + o[0], s[1][1] + o[1], s[1][2] + o[2]];
      // recorte pelo plano de varredura (só o que já foi escaneado aparece)
      if (a[1] > scanY && b[1] > scanY) continue;
      if (a[1] > scanY || b[1] > scanY) {
        const [lo, hi] = a[1] <= b[1] ? [a, b] : [b, a];
        const k = (scanY - lo[1]) / (hi[1] - lo[1]);
        const cut: V3 = [lerp(lo[0], hi[0], k), scanY, lerp(lo[2], hi[2], k)];
        a = lo; b = cut;
      }
      const pa = proj(c, a), pb = proj(c, b);
      const seg = `M${pa.x.toFixed(1)} ${pa.y.toFixed(1)}L${pb.x.toFixed(1)} ${pb.y.toFixed(1)}`;
      if (cm.hot || (cm.quente && cm.quente([a, b]))) { hot.push(seg); continue; }
      const dd = (pa.d + pb.d) / 2 - (c.dist - 1.4);
      const n = Math.min(3, Math.max(0, Math.floor(dd / 0.75)));
      paths[n].push(seg);
    }
  }
  return { paths: paths.map((p) => p.join("")), hot: hot.join("") };
};

// ---------- texto que rola de lixo para o valor ----------
const GLIFOS = "0123456789ABCDEF#%&/<>?=+*";
const hash = (a: number, b: number) => Math.abs(((a * 73856093) ^ (b * 19349663)) % 9973);
const rolar = (txt: string, t: number, a: number, b: number, frame: number) => {
  if (t < a) return "";
  const n = txt.length;
  return txt.split("").map((ch, i) => {
    if (ch === " ") return " ";
    const lock = a + ((b - a) * (n - i)) / n; // trava da direita para a esquerda
    return t >= lock ? ch : GLIFOS[hash(i + 1, frame + 7) % GLIFOS.length];
  }).join("");
};

// ---------- peças do HUD ----------
const Plato: React.FC<{ x: number; y: number; w: number; h: number; op?: number; borda?: string; children?: React.ReactNode }> = ({ x, y, w, h, op = 1, borda = hueA(0.45), children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: op, background: "rgba(1,9,13,0.8)", border: `1px solid ${borda}` }}>
    {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy]) => (
      <div key={`${cx}${cy}`} style={{ position: "absolute", left: cx ? w - 13 : -3, top: cy ? h - 13 : -3, width: 14, height: 14, borderLeft: cx ? "none" : `3px solid ${HUE}`, borderRight: cx ? `3px solid ${HUE}` : "none", borderTop: cy ? "none" : `3px solid ${HUE}`, borderBottom: cy ? `3px solid ${HUE}` : "none" }} />
    ))}
    {children}
  </div>
);

const CARDS = [
  { n: "01", nome: "PYTHON", val: "3.11", un: "", det: "dependência encontrada" },
  { n: "02", nome: "FFMPEG", val: "7.1", un: "", det: "codec de vídeo pronto" },
  { n: "03", nome: "MODELO IA", val: "1.2", un: "GB", det: "baixado e conferido" },
];
const CARD_Y = [1290, 1402, 1514], CARD_X = 56, CARD_W = 640, CARD_H = 96;

const Valor: React.FC<{ s: string; cor: string; size: number }> = ({ s, cor, size }) => (
  // ponto decimal = quadradinho (um "." brilhante parece vírgula)
  <span style={{ fontFamily: MONO, fontSize: size, color: cor, letterSpacing: 2, textShadow: `0 0 18px ${cor}` }}>
    {s.split("").map((ch, i) => ch === "." ? <span key={i} style={{ display: "inline-block", width: size * 0.16, height: size * 0.16, background: cor, margin: `0 ${size * 0.08}px`, verticalAlign: "0.05em" }} /> : <span key={i}>{ch}</span>)}
  </span>
);

const Card: React.FC<{ k: number; t: number; frame: number }> = ({ k, t, frame }) => {
  const L = GESTOS_HOLOGRAM.travas[k];
  const e = outC(prog(t, L + 0.45, L + 0.7));
  if (e <= 0) return null;
  const c = CARDS[k];
  const vA = L + 0.6, vB = GESTOS_HOLOGRAM.valores[k];
  const v = rolar(c.val, t, vA, vB, frame);
  const travado = t >= vB;
  const flash = t >= vB && t < vB + 1 / 30;
  return (
    <Plato x={CARD_X - (1 - e) * 60} y={CARD_Y[k]} w={CARD_W} h={CARD_H} op={e} borda={flash ? HOT : hueA(0.45)}>
      <div style={{ position: "absolute", left: 22, top: 14, fontFamily: MONO, fontSize: 22, color: hueA(0.7) }}>{c.n}</div>
      <div style={{ position: "absolute", left: 70, top: 6, fontFamily: RAJ, fontWeight: 600, fontSize: 40, letterSpacing: 3, color: HOT }}>{c.nome}</div>
      <div style={{ position: "absolute", left: 70, top: 52, fontFamily: RAJ, fontWeight: 500, fontSize: 25, letterSpacing: 1, color: hueA(0.75) }}>{c.det}</div>
      <div style={{ position: "absolute", right: 22, top: 14, display: "flex", alignItems: "baseline", gap: 8 }}>
        <Valor s={v} cor={flash ? "#FFFFFF" : travado ? ACC : HUE} size={56} />
        {c.un && travado && <span style={{ fontFamily: RAJ, fontWeight: 600, fontSize: 28, color: ACC }}>{c.un}</span>}
      </div>
    </Plato>
  );
};

// caixa-alvo: grande, girada 45°, encaixa em ~0,2 s e pisca branco 3 quadros
const Alvo: React.FC<{ r: { x0: number; y0: number; x1: number; y1: number }; t: number; at: number; fim: number; rotulo: string }> = ({ r, t, at, fim, rotulo }) => {
  if (t < at - 0.02 || t > fim + 0.3) return null;
  const p = outC(prog(t, at, at + 0.2));
  const sai = 1 - prog(t, fim, fim + 0.3);
  const flash = t >= at + 0.2 && t < at + 0.2 + 3 / 30;
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2;
  const w = (r.x1 - r.x0) + 36, h = (r.y1 - r.y0) + 36;
  const s = lerp(1.9, 1, p), rot = lerp(45, 0, p);
  const cor = flash ? "#FFFFFF" : HUE;
  const L = Math.min(w, h) * 0.22;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`} opacity={lerp(0.25, 1, p) * sai}>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => (
        <path key={`${sx}${sy}`} d={`M${(sx * w) / 2} ${(sy * h) / 2 - sy * L}V${(sy * h) / 2}H${(sx * w) / 2 - sx * L}`} fill="none" stroke={cor} strokeWidth={flash ? 5 : 3} />
      ))}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={hueA(0.25)} strokeWidth={1} strokeDasharray="4 8" />
      <text x={-w / 2} y={-h / 2 - 12} fontFamily={MONO} fontSize={20} fill={cor}>{rotulo}</text>
    </g>
  );
};

const retangulo = (c: Cam, bb: [V3, V3]) => {
  const [a, b] = bb;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) {
    const p = proj(c, [x, y, z]);
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
  }
  return { x0, y0, x1, y1 };
};

// faces translúcidas do holograma sólido (Fresnel aproximado)
const FACES: { n: V3; pts: V3[] }[] = [
  { n: [0, 0, 1], pts: [[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]] },
  { n: [0, 0, -1], pts: [[-W, 0, -D], [W, 0, -D], [W, H, -D], [-W, H, -D]] },
  { n: [1, 0, 0], pts: [[W, 0, -D], [W, 0, D], [W, H, D], [W, H, -D]] },
  { n: [-1, 0, 0], pts: [[-W, 0, -D], [-W, 0, D], [-W, H, D], [-W, H, -D]] },
  { n: [0, 1, 0], pts: [[-W, H + 0.14, -D], [W, H + 0.14, -D], [W, H + 0.14, D], [-W, H + 0.14, D]] },
];

export const HologramHud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const G = GESTOS_HOLOGRAM;
  const cam = camera(t);

  const scanY = t < 1.05 ? lerp(-0.12, 1.5, outC(prog(t, 0.0, 1.05))) : 99; // depois da varredura nada é cortado
  const abre = t < G.fecha ? outC(prog(t, G.tampa, G.tampa + 0.45)) : 1 - io(prog(t, G.fecha, G.fecha + 0.25));
  const tampaOff: V3 = [0, 0.6 * abre, 0];
  const aceso = prog(t, G.acende, G.acende + 0.5);
  const onda = lerp(-0.1, 1.5, prog(t, G.acende, G.acende + 0.9));
  const ondaQ = (s: Seg) => t > G.acende && t < G.acende + 0.95 && Math.abs((s[0][1] + s[1][1]) / 2 - onda) < 0.09;

  // ping de cada dependência: quente enquanto a tampa está aberta e pisca na trava
  const modHot = (k: number) => abre > 0.6 && t >= G.travas[k] && t < G.valores[k] + 0.25;
  const camadas: Camada[] = [
    { segs: CASCO, quente: ondaQ },
    { segs: TAMPA, off: tampaOff, quente: ondaQ },
    ...MODS.map((m, k): Camada => ({ segs: m, hot: modHot(k), quente: ondaQ })),
  ];
  const linhas = desenhar(cam, camadas, scanY);
  // plataforma do projetor (gira devagar e acompanha o giro)
  const giro = t * 0.35 + cam.yaw * 0.4;
  const pad = desenhar(cam, [
    { segs: [...anel(0, -0.02, 0, 1.75, 72, giro), ...anel(0, -0.02, 0, 1.35, 64)] },
    { segs: anel(0, -0.02, 0, 1.55, 72, -giro * 1.6).filter((_, i) => i % 2 === 0) },
    { segs: Array.from({ length: 36 }).map((_, i): Seg => { const a = giro + (i / 36) * Math.PI * 2; return [[Math.cos(a) * 1.75, -0.02, Math.sin(a) * 1.75], [Math.cos(a) * (i % 3 ? 1.84 : 1.95), -0.02, Math.sin(a) * (i % 3 ? 1.84 : 1.95)]]; }) },
  ], 9);
  const padHot = desenhar(cam, [{ segs: anel(0, -0.02, 0, 1.15, 64, 0, 1), hot: true }], 9).hot;
  // plano de varredura (elipse quente)
  const scanVis = t < 1.2 ? 1 - prog(t, 1.0, 1.2) : 0;
  const scanPlano = scanVis > 0 ? desenhar(cam, [{ segs: [...anel(0, scanY, 0, 1.45, 64), ...anel(0, scanY, 0, 1.3, 64)], hot: true }], 9).hot : "";

  const rGeral = retangulo(cam, [[-W, 0, -D], [W, H + 0.24, D]]);
  const rMods = BBOX.map((bb) => retangulo(cam, bb));
  const padC = proj(cam, [0, -0.02, 0]);
  const topo = proj(cam, [0, 2.6, 0]);

  // faces do holograma sólido
  const faces = aceso > 0 ? FACES.map((fc, i) => {
    const pts = fc.pts.map((p) => proj(cam, p));
    const n = fc.n;
    const nz1 = n[0] * Math.sin(cam.yaw) + n[2] * Math.cos(cam.yaw);
    const nd = n[1] * Math.sin(cam.pitch) + nz1 * Math.cos(cam.pitch);
    const fres = 1 - Math.abs(nd);
    return <polygon key={i} points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill={hueA((0.05 + 0.22 * fres) * aceso)} />;
  }) : null;

  // HUD: status ao vivo
  const status = t < 1.6 ? "VARRENDO REPOSITÓRIO" : t < 5.6 ? "CHECANDO DEPENDÊNCIAS" : t < G.acende ? "INSTALANDO" : "INSTALADO";
  const pisca = Math.floor(t * 4) % 2 === 0;
  const pct = Math.round(100 * io(prog(t, G.barra[0], G.barra[1])));
  const barraVis = outC(prog(t, G.barra[0] - 0.25, G.barra[0]));
  const nome = rolar("APP DO GITHUB", t, 0.3, 1.1, frame);
  const instalado = rolar("INSTALADO", t, G.acende + 0.05, G.acende + 0.5, frame);
  const fimVis = outC(prog(t, G.fim, G.fim + 0.5));
  const flash0 = t < 2 / 30 ? 1 - frame / 2 : 0;
  const glitchF = frame - Math.round(G.acende * fps);
  const glitch = glitchF >= 0 && glitchF < 3 ? [26, -18, 9][glitchF] : 0;
  const brack = outC(prog(t, 0, 0.3));
  const par = (cam.yaw / DEG) * 3; // paralaxe do fundo e das réguas

  // guias (leader): anel no corpo da peça → diagonal → horizontal até o card
  const guias = G.travas.map((L, k) => {
    const p = outC(prog(t, L + 0.15, L + 0.6));
    if (p <= 0) return null;
    const r = rMods[k];
    const ax = (r.x0 + r.x1) / 2, ay = (r.y0 + r.y1) / 2;
    const cy = CARD_Y[k] + CARD_H / 2, ex = CARD_X + CARD_W, mx = Math.max(ex + 50, Math.min(ax, 900));
    const len1 = Math.hypot(mx - ax, cy - ay), len2 = mx - ex, tot = len1 + len2;
    const d = tot * p;
    let path = `M${ax.toFixed(1)} ${ay.toFixed(1)}`;
    if (d <= len1) path += `L${lerp(ax, mx, d / len1).toFixed(1)} ${lerp(ay, cy, d / len1).toFixed(1)}`;
    else path += `L${mx.toFixed(1)} ${cy.toFixed(1)}L${(mx - (d - len1)).toFixed(1)} ${cy.toFixed(1)}`;
    const op = (1 - 0.6 * prog(t, G.valores[k] + 0.3, G.valores[k] + 0.6)) * (1 - prog(t, G.acende - 0.5, G.acende));
    return (
      <g key={k} opacity={op}>
        <circle cx={ax} cy={ay} r={14 * outC(prog(t, L + 0.15, L + 0.3))} fill="none" stroke={HOT} strokeWidth={2.5} />
        <circle cx={ax} cy={ay} r={4} fill={HOT} />
        <path d={path} fill="none" stroke={HUE} strokeWidth={2} />
      </g>
    );
  });

  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateX(${glitch}px)` }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="lift" cx="50%" cy="44%" r="55%">
              <stop offset="0%" stopColor="#0B3340" stopOpacity={0.9} />
              <stop offset="100%" stopColor={BG} stopOpacity={0} />
            </radialGradient>
            <radialGradient id="vinheta" cx="50%" cy="48%" r="75%">
              <stop offset="55%" stopColor="#000" stopOpacity={0} />
              <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
            </radialGradient>
            <pattern id="pontos" width={44} height={44} patternUnits="userSpaceOnUse" patternTransform={`translate(${(-par * 0.4) % 44} 0)`}>
              <circle cx={22} cy={22} r={1.6} fill={hueA(0.22)} />
            </pattern>
            <pattern id="entrelaca" width={8} height={6} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${(t * 40) % 6})`}>
              <rect width={8} height={2} fill={hueA(0.35)} />
            </pattern>
            <linearGradient id="feixe" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={HUE} stopOpacity={0.28} />
              <stop offset="100%" stopColor={HUE} stopOpacity={0} />
            </linearGradient>
            <filter id="glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={7} /></filter>
            <filter id="glow2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={2.2} /></filter>
          </defs>
          <rect width={1080} height={1920} fill="url(#lift)" />
          <rect width={1080} height={1920} fill="url(#pontos)" opacity={0.8} />

          {/* feixe do projetor (depois que acende) */}
          {aceso > 0 && (
            <path d={`M${padC.x - 330} ${padC.y} L${topo.x - 120} ${topo.y} L${topo.x + 120} ${topo.y} L${padC.x + 330} ${padC.y} Z`} fill="url(#feixe)" opacity={aceso} />
          )}

          {/* plataforma */}
          <g fill="none" strokeLinecap="round">
            <g filter="url(#glow)" opacity={0.6}>{pad.paths.map((d, i) => <path key={i} d={d} stroke={HUE} strokeWidth={3} opacity={NIV[i]} />)}</g>
            {pad.paths.map((d, i) => <path key={i} d={d} stroke={HUE} strokeWidth={1.4} opacity={NIV[i] * 0.8} />)}
            <path d={padHot} stroke={HOT} strokeWidth={2.2} opacity={0.5 + 0.5 * aceso} />
          </g>

          {/* faces do holograma sólido */}
          {faces && <g>{faces}</g>}
          {faces && aceso > 0 && (
            <g opacity={aceso * 0.8}>{FACES.map((fc, i) => <polygon key={i} points={fc.pts.map((p) => { const q = proj(cam, p); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ")} fill="url(#entrelaca)" />)}</g>
          )}

          {/* wireframe de luz: 2 passes de brilho + traço */}
          <g fill="none" strokeLinecap="round">
            <g filter="url(#glow)" opacity={0.75}>{linhas.paths.map((d, i) => <path key={i} d={d} stroke={HUE} strokeWidth={4 + 2 * aceso} opacity={NIV[i]} />)}<path d={linhas.hot} stroke={HOT} strokeWidth={6} /></g>
            <g filter="url(#glow2)" opacity={0.8}>{linhas.paths.map((d, i) => <path key={i} d={d} stroke={HUE} strokeWidth={2.4} opacity={NIV[i]} />)}</g>
            {linhas.paths.map((d, i) => <path key={i} d={d} stroke={HUE} strokeWidth={1.4 + 0.9 * aceso} opacity={NIV[i]} />)}
            <path d={linhas.hot} stroke={HOT} strokeWidth={2.2} />
            {scanPlano && <g opacity={scanVis}><path d={scanPlano} stroke={HOT} strokeWidth={8} filter="url(#glow)" /><path d={scanPlano} stroke={HOT} strokeWidth={2} /></g>}
          </g>

          {/* alvo geral (gancho) e alvos das dependências */}
          <Alvo r={rGeral} t={t} at={G.travaGeral - 0.2} fim={1.6} rotulo="ALVO // APP DO GITHUB" />
          {G.travas.map((L, k) => <Alvo key={k} r={rMods[k]} t={t} at={L} fim={G.valores[k] + 0.35} rotulo={`DEP.0${k + 1}`} />)}
          {guias}

          {/* réguas laterais (paralaxe mais rápida) */}
          <g stroke={hueA(0.45)} strokeWidth={1.5}>
            {Array.from({ length: 34 }).map((_, i) => {
              const y = ((i * 56 + par * 1.6) % 1904 + 1904) % 1904 + 8;
              return <g key={i}><line x1={18} y1={y} x2={i % 4 ? 30 : 44} y2={y} /><line x1={1062} y1={y} x2={i % 4 ? 1050 : 1036} y2={y} /></g>;
            })}
          </g>
          <rect width={1080} height={1920} fill="url(#vinheta)" />
          {/* linhas de varredura da tela */}
          <rect width={1080} height={1920} fill="url(#entrelaca)" opacity={0.06} />
        </svg>

        {/* cantos do HUD (entram de fora) */}
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy]) => {
          const off = (1 - brack) * 80;
          return <div key={`${cx}${cy}`} style={{ position: "absolute", left: cx ? 1080 - 60 - 70 + off : 60 - off, top: cy ? 1920 - 60 - 70 + off : 60 - off, width: 70, height: 70, borderLeft: cx ? "none" : `3px solid ${HUE}`, borderRight: cx ? `3px solid ${HUE}` : "none", borderTop: cy ? "none" : `3px solid ${HUE}`, borderBottom: cy ? `3px solid ${HUE}` : "none", opacity: brack }} />;
        })}

        {/* topo: sujeito // modo e status ao vivo */}
        <div style={{ position: "absolute", left: 84, top: 88, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hueA(0.85) }}>X-GO // PAINEL DE INSTALAÇÃO</div>
        <div style={{ position: "absolute", right: 84, top: 88, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: t >= G.acende ? ACC : HUE, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 12, height: 12, borderRadius: 6, background: t >= G.acende ? ACC : HUE, opacity: t >= G.acende || pisca ? 1 : 0.25 }} />{status}
        </div>
        {/* nome que rola como um valor */}
        <Plato x={84} y={148} w={560} h={124} op={outC(prog(t, 0.2, 0.45))}>
          <div style={{ position: "absolute", left: 24, top: 6, fontFamily: RAJ, fontWeight: 300, fontSize: 70, letterSpacing: 7, color: HOT, whiteSpace: "nowrap" }}>{nome}</div>
          <div style={{ position: "absolute", left: 26, top: 84, fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: hueA(0.75), opacity: prog(t, 1.1, 1.4) }}>REPO 069 · 3 DEPENDÊNCIAS · 2 CLIQUES</div>
        </Plato>

        {/* INSTALADO (o valor final) */}
        {t >= G.acende && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: RAJ, fontWeight: 300, fontSize: 132, letterSpacing: 24, color: glitchF < 1 ? "#fff" : t >= G.acende + 0.5 ? ACC : HOT, textShadow: `0 0 30px ${ACC}88` }}>{instalado}</div>
        )}

        {CARDS.map((_, k) => <Card key={k} k={k} t={t} frame={frame} />)}

        {/* barra de instalação 0 → 100 % */}
        {barraVis > 0 && (
          <Plato x={56} y={1636} w={968} h={104} op={barraVis}>
            <div style={{ position: "absolute", left: 24, top: 10, fontFamily: RAJ, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: HOT }}>{pct >= 100 ? "INSTALAÇÃO CONCLUÍDA" : "INSTALANDO"}</div>
            <div style={{ position: "absolute", right: 24, top: 2 }}><Valor s={`${String(pct).padStart(3, "0")}%`} cor={pct >= 100 ? ACC : HUE} size={44} /></div>
            <div style={{ position: "absolute", left: 24, right: 24, top: 66, height: 18, border: `1px solid ${hueA(0.5)}` }}>
              <div style={{ position: "absolute", left: 3, top: 3, bottom: 3, width: `calc(${pct}% - 6px)`, background: `repeating-linear-gradient(90deg, ${HUE} 0 14px, transparent 14px 18px)`, boxShadow: `0 0 14px ${HUE}` }} />
            </div>
          </Plato>
        )}

        {/* telemetria ao vivo + assinatura discreta */}
        <div style={{ position: "absolute", left: 84, bottom: 92, fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: hueA(0.6) }}>
          {`HOLO.069 · YAW ${((cam.yaw / DEG) % 360).toFixed(1)}° · DIST ${cam.dist.toFixed(2)} M`}
        </div>
        <div style={{ position: "absolute", right: 84, bottom: 92, fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: hueA(0.6) }}>{`Q ${String(frame).padStart(3, "0")}`}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1770, textAlign: "center", fontFamily: RAJ, fontWeight: 500, fontSize: 32, letterSpacing: 6, color: hueA(0.85), opacity: fimVis }}>xgoos.com.br · @well.free</div>
      </AbsoluteFill>

      {/* faixas do glitch (3 quadros, no acender) */}
      {glitch !== 0 && [0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: (hash(i + 3, glitchF + 1) % 1800), height: 20 + (hash(i, glitchF) % 60), background: hueA(0.18), transform: `translateX(${(i % 2 ? -1 : 1) * 40}px)` }} />
      ))}
      {flash0 > 0 && <AbsoluteFill style={{ background: HOT, opacity: flash0 * 0.7 }} />}
    </AbsoluteFill>
  );
};
