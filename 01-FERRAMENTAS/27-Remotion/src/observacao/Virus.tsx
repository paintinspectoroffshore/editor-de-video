// Bloco `virus` do estilo Observação: nuvem de partículas (ref. 95) para explicar vírus, contágio e evolução no corpo.
// Estudo, não cópia: tudo gerado por código (pontos sobre preto-azulado, kicker com bolinha âmbar = esquema, rótulos mono com fio).
// modo: "particulas" (vírus girando + corte + rótulos) | "contagio" (3 rotas de transmissão) | "corpo" (evolução da lesão em dias)
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { FPS, clamp } from "../editorial/movimento";
import { interpolate } from "remotion";

type BlocoV = { tipo: string; modo?: string; rotulos?: { t: string; em?: number | string; lado?: string }[]; kicker?: string; aviso?: string; cor?: string; [k: string]: any };
type CtxV = { f: number; ini: number; u: number; W: number; H: number };

const S = 1000; // lado do quadro do bloco (px de referência)
const MONO = "JetBrains Mono, monospace";
const COND = "Montserrat, Archivo Black, sans-serif";
const SEG = (n: number) => { let s = n >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const sgnpow = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e);
type P = { x: number; y: number; z: number; c: [number, number, number]; r: number; g: number };

const gerarVirus = (): P[] => {
  const R = SEG(7); const pts: P[] = [];
  const A = 300, B = 215, C = 215, E = 0.42;
  const normal = (x: number, y: number, z: number): [number, number, number] => { const l = Math.hypot(x / A, y / B, z / C) || 1; return [x / A / l, y / B / l, z / C / l]; };
  // envelope: superelipsoide (tijolo arredondado)
  for (let i = 0; i < 5200; i++) {
    const u = (R() - 0.5) * Math.PI, v = (R() - 0.5) * 2 * Math.PI;
    const x = A * sgnpow(Math.cos(u), E) * sgnpow(Math.cos(v), E);
    const y = B * sgnpow(Math.cos(u), E) * sgnpow(Math.sin(v), E);
    const z = C * sgnpow(Math.sin(u), E);
    pts.push({ x, y, z, c: [195, 200, 211], r: 1.25, g: 0 });
  }
  // túbulos de superfície (rosa): anéis pequenos
  for (let k = 0; k < 150; k++) {
    const u = (R() - 0.5) * Math.PI, v = (R() - 0.5) * 2 * Math.PI;
    const x = A * sgnpow(Math.cos(u), E) * sgnpow(Math.cos(v), E), y = B * sgnpow(Math.cos(u), E) * sgnpow(Math.sin(v), E), z = C * sgnpow(Math.sin(u), E);
    const n = normal(x, y, z);
    for (let q = 0; q < 9; q++) { const a = (q / 9) * Math.PI * 2; const d = 7; pts.push({ x: x + n[0] * 9 + Math.cos(a) * d * (1 - Math.abs(n[0])), y: y + n[1] * 9 + Math.sin(a) * d, z: z + n[2] * 9, c: [216, 144, 184], r: 1.6, g: 1 }); }
  }
  // núcleo em halteres + corpos laterais (laranja) — só aparecem no corte
  for (let i = 0; i < 2600; i++) {
    const side = i % 2 ? 1 : -1; const r = 85 * Math.cbrt(R()), a = R() * Math.PI * 2, b = Math.acos(2 * R() - 1);
    pts.push({ x: side * 125 + r * Math.sin(b) * Math.cos(a) * 1.0, y: r * 0.95 * Math.sin(b) * Math.sin(a), z: r * Math.cos(b), c: [224, 160, 96], r: 1.35, g: 2 });
  }
  for (let i = 0; i < 1500; i++) { // corpo central (DNA)
    const a = R() * Math.PI * 2, b = Math.acos(2 * R() - 1), r = 70 * Math.cbrt(R());
    pts.push({ x: 150 * Math.cos(a) * Math.sin(b) * 0.6 * Math.cbrt(R()), y: 120 * Math.sin(a) * Math.sin(b) * Math.cbrt(R()) * 0.7, z: r * Math.cos(b) * 0.6, c: [242, 200, 120], r: 1.2, g: 3 });
  }
  // lateral bodies (2 "feijões") laterais ao núcleo, translúcidos
  for (let i = 0; i < 1400; i++) {
    const side = i % 2 ? 1 : -1; const a = R() * Math.PI * 2, b = Math.acos(2 * R() - 1);
    pts.push({ x: 0.5 * 100 * side * 0.0 + 30 * Math.sin(b) * Math.cos(a) * side + 0, y: side * 150 + 55 * Math.sin(b) * Math.sin(a), z: 40 * Math.cos(b), c: [180, 190, 205], r: 1.1, g: 4 });
  }
  return pts;
};

const proj = (x: number, y: number, z: number, cx: number, cy: number, esc: number, rx: number, ry: number) => {
  const cYs = Math.cos(ry), sYs = Math.sin(ry); const x1 = x * cYs + z * sYs, z1 = -x * sYs + z * cYs;
  const cXs = Math.cos(rx), sXs = Math.sin(rx); const y1 = y * cXs - z1 * sXs, z2 = y * sXs + z1 * cXs;
  const k = 1100 / (1100 + z2 * esc);
  return { X: cx + x1 * esc * k, Y: cy + y1 * esc * k, k, z: z2 };
};

const tsec = (c: CtxV) => Math.max(0, (c.f - c.ini) / FPS);
const rot = (v: number | string | undefined, d: number) => (typeof v === "number" ? v : d);

/* ---------- modo particulas ---------- */
const desenharVirus = (g: CanvasRenderingContext2D, pts: P[], t: number, b: BlocoV) => {
  g.clearRect(0, 0, S, S);
  const zoom = interpolate(t, [0, 2.4], [2.4, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const ry = 0.5 + t * 0.55, rx = -0.25 + Math.sin(t * 0.7) * 0.12;
  const planoX = interpolate(t, [2.2, 5.0], [340, -30], clamp);
  const cortando = t > 2.2;
  const esc = 1.3 * zoom;
  const ord = pts.map((p) => { const q = proj(p.x, p.y, p.z, S / 2, S / 2 - 40, esc, rx, ry); return { p, q }; }).sort((a, b2) => b2.q.z - a.q.z);
  for (const { p, q } of ord) {
    let a = 0.8; const grupo = p.g;
    if (grupo >= 2 && !cortando) a = 0.0;
    if (grupo >= 2 && cortando) a = interpolate(t, [2.4, 3.2], [0, 0.95], clamp);
    if (grupo <= 1 && cortando) { const rel = (p.x - planoX); a = rel > 0 ? Math.max(0, 0.8 - rel / 40) : 0.8; if (grupo === 1) a *= 0.9; }
    if (a <= 0.01) continue;
    const luz = 0.6 + 0.4 * (1 - (q.z + 300) / 600);
    g.fillStyle = `rgba(${p.c[0] * luz | 0},${p.c[1] * luz | 0},${p.c[2] * luz | 0},${a})`;
    const r = p.r * q.k * Math.max(0.8, zoom * 0.85);
    g.fillRect(q.X - r, q.Y - r, r * 2 + 0.6, r * 2 + 0.6);
  }
  // rótulos com fio (aparecem em sequência)
  const rot0 = b.rotulos ?? [];
  rot0.forEach((r, i) => {
    const ini = rot(r.em, 3 + i * 1.6); if (t < ini) return;
    const p = Math.min(1, (t - ini) / 0.4);
    const lado = r.lado === "esq" ? -1 : 1;
    const ax = S / 2 + lado * (i % 2 ? 90 : 20), ay = S / 2 - 40 + (i - (rot0.length - 1) / 2) * 120;
    const bx = S / 2 + lado * (lado < 0 ? 215 : 330), by = ay - 30 + (i % 2) * 60;
    g.strokeStyle = `rgba(245,246,250,${0.85 * p})`; g.lineWidth = 2;
    g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + (bx - ax) * p, ay + (by - ay) * p); g.stroke();
    g.fillStyle = `rgba(245,246,250,${p})`; g.beginPath(); g.arc(ax, ay, 5, 0, 7); g.fill();
    g.font = `600 30px ${MONO}`; g.textAlign = lado > 0 ? "left" : "right"; g.fillText(r.t.toUpperCase(), bx + lado * 8, by + 10);
  });
};

/* ---------- modo contagio ---------- */
const pessoa = (R: () => number, n: number): { x: number; y: number }[] => {
  const o: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    if (i < n * 0.28) { const a = R() * 7, r = 46 * Math.sqrt(R()); o.push({ x: Math.cos(a) * r, y: -92 + Math.sin(a) * r }); }
    else { const yy = R(); const w = 40 + yy * 38; o.push({ x: (R() * 2 - 1) * w, y: -34 + yy * 150 }); }
  }
  return o;
};
const desenharContagio = (g: CanvasRenderingContext2D, t: number, b: BlocoV, base: { A: { x: number; y: number }[]; ob: { x: number; y: number }[] }) => {
  g.clearRect(0, 0, S, S);
  const rotas = [
    { y: 190, nome: "CONTATO DIRETO COM AS LESÕES", t0: 0.3, obj: false, perto: false },
    { y: 520, nome: "OBJETOS: TOALHA, ROUPA, ROUPA DE CAMA", t0: 2.4, obj: true, perto: false },
    { y: 850, nome: "CONTATO PRÓXIMO E PROLONGADO · SECREÇÕES", t0: 4.6, obj: false, perto: true },
  ];
  rotas.forEach((r, k) => {
    const lab = (b.rotulos ?? [])[k]; const t0 = rot(lab?.em, r.t0); if (t < t0) return;
    const p = Math.min(1, (t - t0) / 0.5);
    const xA = 190, xB = r.perto ? 380 : 810;
    const cor = (a: number) => `rgba(195,200,211,${a * p})`;
    [xA, xB].forEach((cx, j) => base.A.forEach((q, i) => { g.fillStyle = cor(j ? 0.55 : 0.8); g.fillRect(cx + q.x * 1.0 - 1, r.y + q.y * 0.8 - 1, 2, 2); }));
    if (r.obj) base.ob.forEach((q) => { g.fillStyle = `rgba(224,160,96,${0.8 * p})`; g.fillRect(500 + q.x - 1, r.y + 30 + q.y - 1, 2.2, 2.2); });
    // lesão da pessoa A
    g.fillStyle = `rgba(216,80,100,${p})`; g.beginPath(); g.arc(xA + 36, r.y - 5, 8 + Math.sin(t * 6) * 1.5, 0, 7); g.fill();
    // partículas de vírus em fluxo (rosa) até o alvo
    const dest = r.obj ? 500 : xB - (r.perto ? 40 : 60);
    const N = 46; const tt = t - t0 - 0.3;
    for (let i = 0; i < N; i++) {
      const ph = ((tt * 0.55 + i / N) % 1 + 1) % 1; if (tt < 0) break;
      const sx = xA + 36, sy = r.y - 5;
      const arco = Math.sin(ph * Math.PI) * (r.perto ? 40 : 90);
      const x = sx + (dest - sx) * ph + Math.sin(i * 7.3) * 10, y = sy - arco + Math.cos(i * 3.1) * 12 + (r.perto ? ph * 20 : 0);
      g.fillStyle = `rgba(240,120,170,${Math.sin(ph * Math.PI) * 0.95})`; g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
    }
    if (r.obj && tt > 0.8) { // do objeto até a pessoa B
      for (let i = 0; i < 28; i++) { const ph = (((tt - 0.8) * 0.5 + i / 28) % 1 + 1) % 1; const x = 540 + (xB - 60 - 540) * ph, y = r.y + 40 - Math.sin(ph * Math.PI) * 55 + Math.cos(i) * 8; g.fillStyle = `rgba(240,120,170,${Math.sin(ph * Math.PI) * 0.9})`; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    }
    g.font = `600 27px ${MONO}`; g.textAlign = "left"; g.fillStyle = `rgba(245,246,250,${p})`;
    g.fillText((lab?.t ?? r.nome).toUpperCase(), 70, r.y + 150);
  });
};

/* ---------- modo corpo ---------- */
const silhueta = (R: () => number) => {
  const o: { x: number; y: number }[] = [];
  for (let i = 0; i < 2400; i++) {
    const s = R();
    if (s < 0.12) { const a = R() * 7, r = 62 * Math.sqrt(R()); o.push({ x: Math.cos(a) * r, y: -330 + Math.sin(a) * r * 1.1 }); }
    else if (s < 0.62) { const yy = R(); const w = 95 + yy * 8; o.push({ x: (R() * 2 - 1) * w, y: -250 + yy * 330 }); }
    else if (s < 0.82) { const side = R() < 0.5 ? -1 : 1; const yy = R(); o.push({ x: side * (118 + yy * 90 + R() * 26), y: -240 + yy * 270 }); }
    else { const side = R() < 0.5 ? -1 : 1; const yy = R(); o.push({ x: side * (28 + R() * 38), y: 80 + yy * 300 }); }
  }
  return o;
};
const ETAPAS = [
  { d: "DIA 0", n: "contato com o vírus", c: [195, 200, 211], r: 0 },
  { d: "DIA 3–16", n: "incubação · sem sintomas", c: [195, 200, 211], r: 0 },
  { d: "DIA ~5–21", n: "febre · dor · ínguas", c: [242, 163, 58], r: 0 },
  { d: "MÁCULA", n: "mancha plana", c: [216, 120, 140], r: 5 },
  { d: "PÁPULA", n: "elevada", c: [226, 80, 100], r: 8 },
  { d: "VESÍCULA → PÚSTULA", n: "líquido · pus", c: [240, 190, 90], r: 12 },
  { d: "CROSTA", n: "só some quando cicatriza", c: [150, 120, 100], r: 9 },
];
const desenharCorpo = (g: CanvasRenderingContext2D, t: number, b: BlocoV, sil: { x: number; y: number }[], les: { x: number; y: number }[]) => {
  g.clearRect(0, 0, S, S);
  const T = (b.rotulos ?? []).map((r, i) => rot(r.em, i * 1.5)); // início de cada etapa
  const etapaAtual = (() => { let e = 0; ETAPAS.forEach((_, i) => { const ti = T[i] ?? i * 1.5; if (t >= ti) e = i; }); return e; })();
  const febre = etapaAtual === 2 ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
  sil.forEach((p, i) => { const tr = Math.sin(i * 12.9 + t * 1.2) * 0.8; g.fillStyle = `rgba(${195 + febre * 47 | 0},${200 - febre * 37 | 0},${211 - febre * 153 | 0},0.7)`; g.fillRect(500 + p.x + tr - 1, 480 + p.y * 0.95 - 1, 2.1, 2.1); });
  if (etapaAtual >= 3) {
    const e = ETAPAS[etapaAtual]; const ti = T[etapaAtual] ?? 0; const k = Math.min(1, (t - ti) / 0.8);
    les.forEach((l, i) => {
      const a = Math.min(1, (t - (T[3] ?? 4)) / 0.6 - i * 0.02);
      if (a <= 0) return; const r = e.r * (0.5 + k * 0.5) * (0.7 + (i % 5) * 0.12);
      g.fillStyle = `rgba(${e.c[0]},${e.c[1]},${e.c[2]},${Math.min(1, a)})`; g.beginPath(); g.arc(500 + l.x, 480 + l.y, r, 0, 7); g.fill();
      if (etapaAtual === 5) { g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 1.5; g.beginPath(); g.arc(500 + l.x - r * 0.3, 480 + l.y - r * 0.3, r * 0.4, 0, 7); g.stroke(); }
    });
  }
  // régua de tempo
  const px = (i: number) => 80 + (i / (ETAPAS.length - 1)) * 840;
  g.strokeStyle = "rgba(245,246,250,0.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(80, 930); g.lineTo(920, 930); g.stroke();
  ETAPAS.forEach((e, i) => { if (t < (T[i] ?? i * 1.5)) return; g.fillStyle = i === etapaAtual ? "#EE4310" : "#F5F6FA"; g.beginPath(); g.arc(px(i), 930, i === etapaAtual ? 11 : 6, 0, 7); g.fill(); });
  const e = ETAPAS[etapaAtual]; const lab = (b.rotulos ?? [])[etapaAtual];
  g.textAlign = "center"; g.fillStyle = "#EE4310"; g.font = `800 56px ${COND}`; g.fillText((lab?.t ?? e.d).toUpperCase(), 500, 1000 - 0);
};

export const Virus: React.FC<{ b: BlocoV; c: CtxV }> = ({ b, c }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const modo = b.modo ?? "particulas";
  const dados = useMemo(() => {
    if (modo === "particulas") return gerarVirus();
    const R = SEG(3);
    if (modo === "contagio") return { A: pessoa(R, 520), ob: Array.from({ length: 260 }, () => ({ x: (R() - 0.5) * 120, y: (R() - 0.5) * 60 })) };
    const sil = silhueta(R); const les: { x: number; y: number }[] = [];
    const R2 = SEG(11); for (let i = 0; i < 44; i++) { const s = sil[Math.floor(R2() * sil.length)]; if (s.y > -230 && s.y < 120) les.push({ x: s.x * 0.92, y: s.y * 0.95 }); }
    return { sil, les };
  }, [modo]);
  const t = tsec(c);
  const bb: BlocoV = { ...b, rotulos: (b.rotulos ?? []).map((r) => (typeof r.em === "number" ? { ...r, em: r.em - c.ini / FPS } : r)) };
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const g = cv.getContext("2d"); if (!g) return;
    if (modo === "particulas") desenharVirus(g, dados as P[], t, bb);
    else if (modo === "contagio") desenharContagio(g, t, bb, dados as { A: { x: number; y: number }[]; ob: { x: number; y: number }[] });
    else { const d = dados as { sil: { x: number; y: number }[]; les: { x: number; y: number }[] }; desenharCorpo(g, t, bb, d.sil, d.les); }
  });
  const kick = b.kicker ?? "ESQUEMA · MODELO ILUSTRATIVO, FORMA APROXIMADA";
  const ap = interpolate(c.f, [c.ini, c.ini + 8], [0, 1], clamp);
  return (
    <div style={{ width: S, height: S, position: "relative", opacity: ap }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -60, height: S + 120, background: "radial-gradient(ellipse at 50% 46%, rgba(10,12,28,0.0) 20%, rgba(2,3,12,0.55) 75%)", pointerEvents: "none" }} />
      <canvas ref={ref} width={S} height={S} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", left: 10, top: -30, fontFamily: MONO, fontSize: 25, color: "#C9CCD3", display: "flex", alignItems: "center", gap: 12, textShadow: "0 2px 8px #000" }}>
        <span style={{ width: 16, height: 16, borderRadius: 9, background: b.cor === "verde" ? "#4CD07A" : "#F2A33A", display: "inline-block" }} />{kick}
      </div>
      {b.aviso && <div style={{ position: "absolute", left: 10, top: 8, fontFamily: MONO, fontSize: 21, color: "#F2A33A", textShadow: "0 2px 8px #000" }}>{b.aviso}</div>}
    </div>
  );
};
