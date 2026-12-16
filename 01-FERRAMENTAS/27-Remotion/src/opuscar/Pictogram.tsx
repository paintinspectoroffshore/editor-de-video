// Estilo "Pictogram Motion" (Lemo-Opuscar nº 39, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "os passos do instalador em ícones". 9:16, 10 s, sem voz. Batida 120 BPM (0,5 s): todo corte e ação cai na batida.
// Função pura do tempo (sem Math.random/Date.now): a grade usa hash inteiro determinístico.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadDMMono } from "@remotion/google-fonts/DMMono";
import "../fontes";

loadInterTight("normal", { weights: ["900"], subsets: ["latin", "latin-ext"] });
loadDMMono("normal", { weights: ["400", "500"], subsets: ["latin", "latin-ext"] });

export const DURACAO_PICTOGRAM = 300; // 10 s a 30 fps
// Tempos (s) para a trilha: cortes e ações na batida
export const CORTES_PICTOGRAM = [1.5, 3.5, 5.5, 7.5];
const RECUO = 8.5; // pico: câmera recua para a parede de ícones
const RECUO_FIM = 9.1;

const W = 1080, C = 180; // grade quadrada: célula = 1/6 da largura
const TITLE = "'Inter Tight', Inter, sans-serif";
const MONO = "'DM Mono', 'JetBrains Mono', monospace";
const HEAVY = "Inter, system-ui, sans-serif";
const INK = "#14110F", CREAM = "#F4EEDF";

type Hue = [string, string, string, string, string]; // escuro → claro
const BRASA: Hue = ["#5A1E08", "#8A320F", "#C2501A", "#E8803F", "#F6B98A"];
const PINHO: Hue = ["#062E2A", "#0D4A43", "#136B60", "#3F9A8C", "#8CCFC2"];
const COBALTO: Hue = ["#0B1A3A", "#14295C", "#1F3F8A", "#4A6DBE", "#9CB5E6"];
const AMEIXA: Hue = ["#2A1033", "#431A52", "#642A78", "#9157A6", "#C9A3D6"];
const OURO: Hue = ["#6B4A05", "#9C6E0A", "#D49B17", "#EFC24A", "#F8E2A0"];
const NEUTRO: Hue = ["#0E0C0B", "#1A1715", "#26221F", "#3A3430", "#5A524B"];
const GOLD = "#EFC24A";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const outX = Easing.out(Easing.exp);
const ioX = Easing.inOut(Easing.exp);
const backO = Easing.out(Easing.back(2.2));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const decay = (t: number, at: number, tau: number) => (t >= at ? Math.exp(-(t - at) / tau) : 0);

const hash = (a: number, b: number, s: number) => {
  let h = (Math.imul(a + 101, 374761393) ^ Math.imul(b + 977, 668265263) ^ Math.imul(s + 31, 362437)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, p: number) => {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, "0")).join("");
};

// ---------- padrão da grade (discos, meios-discos, motivos; linhas que deslizam) ----------
const Motivo: React.FC<{ kind: number; a: string; b: string }> = ({ kind, a, b }) => {
  const h = C / 2;
  if (kind === 0) return <circle cx={h} cy={h} r={h} fill={a} />;
  if (kind === 1) return (<><circle cx={h} cy={h} r={h} fill={a} /><circle cx={h} cy={h} r={C * 0.22} fill={b} /></>);
  if (kind === 2) return <path d={`M0 ${C} A${h} ${h} 0 0 1 ${C} ${C} Z`} fill={a} />;
  if (kind === 3) return <path d={`M0 0 L${C} 0 A${C} ${C} 0 0 1 0 ${C} Z`} fill={a} />;
  if (kind === 4)
    return (
      <g fill="none" stroke={a} strokeWidth={C * 0.09}>
        {[0.25, 0.55, 0.85].map((k) => <path key={k} d={`M${C * k} 0 A${C * k} ${C * k} 0 0 1 0 ${C * k}`} />)}
      </g>
    );
  if (kind === 5)
    return (
      <g>
        <circle cx={h} cy={h} r={C * 0.17} fill={a} />
        {Array.from({ length: 12 }).map((_, i) => {
          const an = (i / 12) * Math.PI * 2;
          return <line key={i} x1={h + Math.cos(an) * C * 0.25} y1={h + Math.sin(an) * C * 0.25} x2={h + Math.cos(an) * C * 0.4} y2={h + Math.sin(an) * C * 0.4} stroke={a} strokeWidth={C * 0.045} strokeLinecap="round" />;
        })}
      </g>
    );
  if (kind === 6)
    return (<g fill={a}>{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={C * (0.125 + 0.25 * (i % 4))} cy={C * (0.125 + 0.25 * Math.floor(i / 4))} r={C * 0.055} />)}</g>);
  if (kind === 7)
    return (<g fill={a}>{Array.from({ length: 8 }).map((_, i) => { const x = (i * 2 + (Math.floor(i / 2) % 2)) % 4; const y = Math.floor(i / 2); return <rect key={i} x={x * C / 4} y={y * C / 4} width={C / 4} height={C / 4} />; })}</g>);
  if (kind === 8)
    return (<g fill={a}>{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={C * (0.06 + i * 0.2)} y={0} width={C * 0.08} height={C} />)}</g>);
  if (kind === 9) return (<><path d={`M0 0 A${h} ${h} 0 0 0 ${C} 0 Z`} fill={a} /><path d={`M0 ${C} A${h} ${h} 0 0 1 ${C} ${C} Z`} fill={b} /></>);
  return null;
};

const Pattern: React.FC<{ hue: Hue; base: number; alto: boolean; t: number; seed: number; jump?: boolean; entra?: number }> = ({ hue, base, alto, t, seed, jump, entra }) => {
  const bg = hue[base];
  const lo = hue[Math.max(0, base - 1)], hi = hue[Math.min(4, base + 1)];
  const tones = alto ? hue.filter((_, i) => i !== base) : [mix(bg, lo, 0.62), mix(bg, hi, 0.42), mix(bg, lo, 0.32)];
  const rows = Array.from({ length: 11 }, (_, r) => r);
  return (
    <svg width={W} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <rect width={W} height={1920} fill={bg} />
      {rows.map((r) => {
        const dir = r % 2 ? 1 : -1;
        let off = dir * t * 14;
        if (jump) off += dir * (C / 4) * (Math.floor(t / 0.5) + outX(prog(t % 0.5, 0, 0.12)));
        if (entra !== undefined) off += dir * W * 0.7 * (1 - outX(prog(t, entra + r * 0.012, entra + r * 0.012 + 0.34)));
        return (
          <g key={r} transform={`translate(${off} ${r * C})`}>
            <rect x={-6 * C} y={0} width={18 * C} height={C} fill={bg} />
            {Array.from({ length: 16 }, (_, i) => i - 5).map((c) => {
              const h1 = hash(c, r, seed);
              if (h1 > 0.86) return null;
              const kind = Math.floor(hash(c, r, seed + 7) * 10);
              const rot = Math.floor(hash(c, r, seed + 13) * 4) * 90;
              const ti = Math.floor(hash(c, r, seed + 19) * tones.length);
              return (
                <g key={c} transform={`translate(${c * C} 0) rotate(${rot} ${C / 2} ${C / 2})`}>
                  <Motivo kind={kind} a={tones[ti]} b={tones[(ti + 1) % tones.length]} />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

// ---------- texto: máscara que sobe ----------
const Sobe: React.FC<{ lt: number; at: number; h: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ lt, at, h, children, style }) => (
  <div style={{ overflow: "hidden", height: h, ...style }}>
    <div style={{ transform: `translateY(${(1 - outX(prog(lt, at, at + 0.38))) * 110}%)` }}>{children}</div>
  </div>
);
const digita = (txt: string, lt: number, at: number) => txt.slice(0, Math.max(0, Math.floor((lt - at) * 48)));

const Ticks: React.FC<{ atual: number; fg: string; lt: number }> = ({ atual, fg, lt }) => (
  <div style={{ position: "absolute", left: 60, top: 1790, display: "flex", alignItems: "flex-end", gap: 12 }}>
    {[1, 2, 3, 4].map((i) => {
      const cur = i === atual;
      const hgt = cur ? lerp(10, 36, outX(prog(lt, 0.05, 0.35))) : 10;
      return <div key={i} style={{ width: 66, height: hgt, background: fg, opacity: cur ? 1 : i < atual ? 0.45 : 0.18, borderRadius: 5 }} />;
    })}
    <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 4, color: fg, marginLeft: 16, opacity: 0.85 }}>{String(atual).padStart(2, "0")} / 04</span>
  </div>
);

const Hud: React.FC<{ fg: string; esq: [string, string]; dir: [string, string] }> = ({ fg, esq, dir }) => (
  <>
    <div style={{ position: "absolute", left: 60, top: 56, fontFamily: MONO, fontSize: 24, letterSpacing: 4, lineHeight: 1.55, color: fg, opacity: 0.85 }}>
      {esq[0]}<br />{esq[1]}
    </div>
    <div style={{ position: "absolute", right: 60, top: 56, fontFamily: MONO, fontSize: 24, letterSpacing: 4, lineHeight: 1.55, color: fg, opacity: 0.85, textAlign: "right" }}>
      {dir[0]}<br />{dir[1]}
    </div>
  </>
);

// ---------- pictogramas (barras de ponta redonda, discos, cápsulas) ----------
type Pal = { fg: string; acc: string; tom: string };

const Achar: React.FC<{ lt: number; P: Pal }> = ({ lt, P }) => {
  const m = ioX(prog(lt, 0.45, 1.0));
  const mx = lerp(-330, 70, m), my = lerp(330, 0, m);
  const hit = lt >= 1.0;
  const pulse = 1 + 0.16 * decay(lt, 1.0, 0.09);
  const linhas: [number, number][] = [[-105, 250], [-35, 200], [35, 230], [100, 150]];
  return (
    <g>
      <rect x={-200} y={-230} width={400} height={380} rx={48} fill={P.fg} />
      {[0, 1, 2].map((i) => <circle key={i} cx={-140 + i * 44} cy={-180} r={13} fill={P.tom} />)}
      {linhas.map(([y, w], i) => (
        <line key={y} x1={-135} y1={y} x2={-135 + w} y2={y} stroke={i === 1 && hit ? P.acc : P.tom} strokeWidth={i === 1 && hit ? 38 : 30} strokeLinecap="round" />
      ))}
      <g transform={`translate(${mx} ${my}) scale(${pulse})`}>
        <circle r={104} fill="none" stroke={P.acc} strokeWidth={44} />
        <line x1={78} y1={78} x2={178} y2={178} stroke={P.acc} strokeWidth={54} strokeLinecap="round" />
      </g>
    </g>
  );
};

const Baixar: React.FC<{ lt: number; P: Pal }> = ({ lt, P }) => {
  const dy = lerp(-250, 0, Easing.in(Easing.cubic)(prog(lt, 0.45, 1.0)));
  const k = decay(lt, 1.0, 0.12);
  const pac = backO(prog(lt, 1.0, 1.3));
  return (
    <g>
      <g transform={`translate(0 ${16 * k})`}>
        <polyline points="-200,60 -200,205 200,205 200,60" fill="none" stroke={P.fg} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {pac > 0 && (
        <g transform={`translate(0 140) scale(${pac})`}>
          <rect x={-80} y={-45} width={160} height={90} rx={45} fill={P.acc} />
          <circle cx={-30} cy={0} r={14} fill={P.tom} />
          <line x1={8} y1={0} x2={44} y2={0} stroke={P.tom} strokeWidth={22} strokeLinecap="round" />
        </g>
      )}
      <g transform={`translate(0 ${dy})`}>
        <line x1={0} y1={-260} x2={0} y2={40} stroke={P.acc} strokeWidth={52} strokeLinecap="round" />
        <polyline points="-115,-75 0,40 115,-75" fill="none" stroke={P.acc} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
};

const Cliques: React.FC<{ lt: number; P: Pal }> = ({ lt, P }) => {
  const cl = [0.5, 1.0];
  const fl = cl.reduce((s, c) => s + decay(lt, c, 0.16), 0);
  const n = cl.filter((c) => lt >= c).length;
  const pop = n ? outX(prog(lt, cl[n - 1], cl[n - 1] + 0.18)) : 0;
  return (
    <g>
      {cl.map((c) => {
        const p = outX(prog(lt, c, c + 0.55));
        return lt >= c && p < 1 ? <circle key={c} cx={-70} cy={-130} r={60 + 270 * p} fill="none" stroke={P.acc} strokeWidth={18 * (1 - p) + 2} opacity={1 - p} /> : null;
      })}
      <g transform={`translate(0 ${14 * Math.min(1, fl)})`}>
        <path d="M -140 -50 V -70 A 140 140 0 0 1 0 -210 V -50 Z" fill={P.acc} opacity={Math.min(1, fl)} />
        <rect x={-140} y={-210} width={280} height={440} rx={140} fill="none" stroke={P.fg} strokeWidth={42} />
        <line x1={0} y1={-205} x2={0} y2={-50} stroke={P.fg} strokeWidth={34} strokeLinecap="round" />
        <line x1={-135} y1={-50} x2={135} y2={-50} stroke={P.fg} strokeWidth={34} strokeLinecap="round" />
      </g>
      {n > 0 && (
        <g transform={`translate(190 -230) scale(${pop})`}>
          <circle r={70} fill={P.acc} />
          <text y={30} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={92} fill={INK}>{n}</text>
        </g>
      )}
    </g>
  );
};

const Pronto: React.FC<{ lt: number; P: Pal }> = ({ lt, P }) => {
  const d = ioX(prog(lt, 0.15, 0.5));
  const pop = 1 + 0.07 * decay(lt, 0.5, 0.1);
  const raio = outX(prog(lt, 0.5, 0.9));
  return (
    <g>
      {raio > 0 && Array.from({ length: 10 }).map((_, i) => {
        const an = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r1 = 300 + 30 * raio, r2 = r1 + 70 * (1 - raio * 0.4);
        return <line key={i} x1={Math.cos(an) * r1} y1={Math.sin(an) * r1 - 40} x2={Math.cos(an) * r2} y2={Math.sin(an) * r2 - 40} stroke={P.acc} strokeWidth={26} strokeLinecap="round" opacity={1 - 0.3 * raio} />;
      })}
      <g transform={`scale(${pop})`}>
        <rect x={-250} y={-210} width={500} height={340} rx={40} fill={P.fg} />
        <polyline points="-115,-45 -35,35 120,-120" fill="none" stroke={P.acc} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={340} strokeDashoffset={340 * (1 - d)} />
        <line x1={0} y1={130} x2={0} y2={200} stroke={P.fg} strokeWidth={44} />
        <line x1={-110} y1={215} x2={110} y2={215} stroke={P.fg} strokeWidth={44} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------- cartões ----------
type Card = {
  k: number; t0: number; hue: Hue; bg: number; disc: number; fg: string; acc: string; seed: number;
  titulo: string; linha: string; tag: string; cap: string;
  Picto: React.FC<{ lt: number; P: Pal }>;
};
const CARDS: Card[] = [
  { k: 1, t0: 1.5, hue: PINHO, bg: 1, disc: 2, fg: CREAM, acc: GOLD, seed: 11, titulo: "ACHAR", linha: "o app no GitHub", tag: "ÍCONE · LUPA + REPOSITÓRIO", cap: "GITHUB", Picto: Achar },
  { k: 2, t0: 3.5, hue: COBALTO, bg: 1, disc: 2, fg: CREAM, acc: GOLD, seed: 23, titulo: "BAIXAR", linha: "o instalador X-GO", tag: "ÍCONE · SETA + BANDEJA", cap: "DOWNLOAD", Picto: Baixar },
  { k: 3, t0: 5.5, hue: AMEIXA, bg: 1, disc: 2, fg: CREAM, acc: GOLD, seed: 37, titulo: "2 CLIQUES", linha: "e ele instala sozinho", tag: "ÍCONE · MOUSE", cap: "INSTALAR", Picto: Cliques },
  { k: 4, t0: 7.5, hue: OURO, bg: 3, disc: 4, fg: INK, acc: BRASA[2], seed: 41, titulo: "PRONTO", linha: "app aberto no seu PC", tag: "ÍCONE · MONITOR + ✓", cap: "FIM", Picto: Pronto },
];

const Palco: React.FC<{ card: Card; lt: number; uid: string }> = ({ card, lt, uid }) => {
  const P: Pal = { fg: card.fg, acc: card.acc, tom: card.hue[card.bg] };
  const sx = -520 + lt * 260;
  const gid = `sw${uid}`;
  return (
    <svg width={W} height={6 * C} viewBox={`0 0 ${W} ${6 * C}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={sx - 170} y1={-300} x2={sx + 170} y2={300}>
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.5" stopColor="#fff" stopOpacity={0.13} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <g transform={`translate(540 520)`}>
        <circle r={400} fill={card.hue[card.disc]} />
        <circle r={400} fill={`url(#${gid})`} />
        <card.Picto lt={lt} P={P} />
      </g>
    </svg>
  );
};

// palco chega em faixas horizontais que entram de lados alternados
const PalcoFaixas: React.FC<{ card: Card; lt: number; uid: string }> = ({ card, lt, uid }) => {
  const N = 6;
  const off = (i: number) => (i % 2 ? 1 : -1) * W * (1 - outX(prog(lt, 0.04 + i * 0.045, 0.04 + i * 0.045 + 0.4)));
  if (lt > 0.04 + (N - 1) * 0.045 + 0.4)
    return <div style={{ position: "absolute", left: 0, top: C, width: W, height: 6 * C }}><Palco card={card} lt={lt} uid={uid} /></div>;
  return (
    <>
      {Array.from({ length: N }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: C + i * C, width: W, height: C, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: off(i), top: -i * C, width: W, height: 6 * C }}>
            <Palco card={card} lt={lt} uid={`${uid}b${i}`} />
          </div>
        </div>
      ))}
    </>
  );
};

const Cartao: React.FC<{ card: Card; lt: number; uid: string }> = ({ card, lt, uid }) => {
  const fs = Math.min(240, 930 / (card.titulo.length * 0.62));
  const titleTop = 1318;
  const lineTop = titleTop + fs * 0.96 + 12;
  const fg = card.fg;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pattern hue={card.hue} base={card.bg} alto={false} t={card.t0 + lt} seed={card.seed} />
      <PalcoFaixas card={card} lt={lt} uid={uid} />
      <Hud fg={fg} esq={["X-GO STORE · INSTALADOR", digita(`CAP.0${card.k} · ${card.cap}`, lt, 0.05)]} dir={["GITHUB → SEU PC", "♩ 120"]} />
      <div style={{ position: "absolute", left: 66, top: titleTop - 52, fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: fg, opacity: 0.9 }}>
        {digita(`PASSO 0${card.k} / 04`, lt, 0.1)}
      </div>
      <Sobe lt={lt} at={0.12} h={fs * 0.96} style={{ position: "absolute", left: 56, top: titleTop }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: fs, lineHeight: 0.96, letterSpacing: "-0.035em", color: fg, whiteSpace: "nowrap" }}>{card.titulo}</div>
      </Sobe>
      <Sobe lt={lt} at={0.2} h={84} style={{ position: "absolute", left: 62, top: lineTop }}>
        <div style={{ fontFamily: HEAVY, fontWeight: 800, fontSize: 64, lineHeight: 1.25, color: fg, whiteSpace: "nowrap" }}>{card.linha}</div>
      </Sobe>
      <Sobe lt={lt} at={0.28} h={56} style={{ position: "absolute", left: 64, top: lineTop + 104 }}>
        <span style={{ display: "inline-block", fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 4, padding: "10px 18px", background: fg, color: card.hue[card.bg] }}>{card.tag}</span>
      </Sobe>
      <Ticks atual={card.k} fg={fg} lt={lt} />
    </AbsoluteFill>
  );
};

// ---------- abertura (cartão de capítulo, contraste total) ----------
const Abertura: React.FC<{ t: number }> = ({ t }) => {
  const band = 0.3 + 0.7 * outX(prog(t, 0, 0.24));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pattern hue={BRASA} base={1} alto t={t} seed={5} jump entra={-0.06} />
      <div style={{ position: "absolute", left: 0, top: 4 * C, width: W * band, height: 3 * C, background: BRASA[0] }} />
      <div style={{ position: "absolute", left: 66, top: 4 * C + 46, fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: BRASA[4] }}>{digita("X-GO STORE · GUIA EM ÍCONES", t, -0.3)}</div>
      <Sobe lt={t} at={-0.1} h={166} style={{ position: "absolute", left: 56, top: 4 * C + 96 }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 172, lineHeight: 0.96, letterSpacing: "-0.035em", color: CREAM }}>DO GITHUB</div>
      </Sobe>
      <Sobe lt={t} at={-0.03} h={166} style={{ position: "absolute", left: 56, top: 4 * C + 262 }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 172, lineHeight: 0.96, letterSpacing: "-0.035em", color: CREAM }}>AO SEU PC</div>
      </Sobe>
      <Sobe lt={t} at={0.08} h={80} style={{ position: "absolute", left: 62, top: 4 * C + 436 }}>
        <div style={{ fontFamily: HEAVY, fontWeight: 800, fontSize: 58, color: GOLD }}>em 4 ícones, sem terminal</div>
      </Sobe>
      <Hud fg={CREAM} esq={["X-GO STORE · INSTALADOR", "CAP.00 · ABERTURA"]} dir={["GITHUB → SEU PC", "♩ 120"]} />
      <Ticks atual={0} fg={CREAM} lt={t} />
    </AbsoluteFill>
  );
};

// ---------- pico: recua até a parede com os 4 ícones ----------
const Parede: React.FC<{ t: number }> = ({ t }) => {
  const p = ioX(prog(t, RECUO, RECUO_FIM));
  const s = lerp(1, 0.4, p), tx = lerp(-1080, 108, p), ty = lerp(-1920, 92, p);
  const fade = (a: number) => outX(prog(t, a, a + 0.4));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pattern hue={NEUTRO} base={1} alto={false} t={t} seed={59} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 2160, height: 3840, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
        {CARDS.map((c, i) => (
          <div key={c.k} style={{ position: "absolute", left: (i % 2) * 1080, top: Math.floor(i / 2) * 1920, width: 1080, height: 1920, overflow: "hidden", outline: `${10 * p}px solid ${INK}`, outlineOffset: -1 }}>
            <Cartao card={c} lt={c.k === 4 ? t - c.t0 : 1.9} uid={`w${c.k}`} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 1676, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 62, letterSpacing: "-0.02em", color: CREAM, opacity: fade(RECUO_FIM - 0.05), transform: `translateY(${16 * (1 - fade(RECUO_FIM - 0.05))}px)` }}>
        INSTALADOR EM 4 ÍCONES
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 1776, textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: 5, color: CREAM, opacity: 0.75 * fade(RECUO_FIM + 0.15) }}>
        xgoos.com.br · @well.free
      </div>
    </AbsoluteFill>
  );
};

// ---------- transição: linhas da grade varrem de lados alternados ----------
const clipLinhas = (t: number, T: number) => {
  let d = "";
  for (let r = 0; r < 11; r++) {
    const p = ioX(prog(t, T - 0.12 + r * 0.01, T + 0.1 + r * 0.01));
    const w = W * p, y = r * C;
    if (w <= 0.5) continue;
    d += r % 2 ? `M${W - w} ${y} H${W} V${y + C} H${W - w} Z ` : `M0 ${y} H${w} V${y + C} H0 Z `;
  }
  return d;
};

const Cena: React.FC<{ i: number; t: number }> = ({ i, t }) => (i === 0 ? <Abertura t={t} /> : <Cartao card={CARDS[i - 1]} lt={t - CARDS[i - 1].t0} uid={`c${i}`} />);

export const Pictogram: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  if (t >= RECUO) return <AbsoluteFill style={{ background: INK }}><Parede t={t} /></AbsoluteFill>;
  let cur = 0;
  CORTES_PICTOGRAM.forEach((T, k) => { if (t >= T + 0.21) cur = k + 1; });
  const prox = CORTES_PICTOGRAM.findIndex((T) => t >= T - 0.12 && t < T + 0.21);
  const clip = prox >= 0 ? clipLinhas(t, CORTES_PICTOGRAM[prox]) : "";
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Cena i={prox >= 0 ? prox : cur} t={t} />
      {prox >= 0 && clip && (
        <AbsoluteFill style={{ clipPath: `path('${clip}')` }}>
          <Cena i={prox + 1} t={t} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
