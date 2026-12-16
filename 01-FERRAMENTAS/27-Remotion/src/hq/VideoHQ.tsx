// Estilo HQ (refs 43 + 40): história em quadrinhos ilustrada em movimento. Cada cena é um quadro (imagem 9:16 em
// assets/hq/<src>.jpg) com câmera, camadas que flutuam/respiram, balões, onomatopeias, recortes de notícia
// TRADUZIDOS (cartão próprio, nunca imitação do site) e legenda branca palavra a palavra (palavra atual em negrito).
// Todo bloco aceita `em` e `ate` (segundos da cena; âncoras "@palavra" viram segundos no produzir.py).
import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 30;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TINTA = "#14110F";
const PAPEL = "#F4ECDC";
const AMARELO = "#FFD23F";
const CIANO = "#6FE7F0";
const F = {
  balao: "'Comic Neue', sans-serif",
  grito: "'Bangers', sans-serif",
  leg: "'Montserrat', sans-serif",
  jornal: "'Fraunces', serif",
  mono: "'JetBrains Mono', monospace",
  ui: "'Inter', sans-serif",
};

export type Palavra = { word: string; start: number; end: number };
export type BlocoHQ = { tipo: string; em?: number; ate?: number; [k: string]: any };
export type CenaHQ = { duracao: number; legendaY?: number; blocos: BlocoHQ[] };
export type RoteiroHQ = {
  base: string;
  cenas: CenaHQ[];
  narracao?: string;
  palavras?: Palavra[];
  destaques?: string[];
  trilha?: string;
  volumeTrilha?: number;
};

const mola = (f: number, de: number, rigidez = 220, amortece = 14) =>
  spring({ frame: f - de, fps: FPS, config: { stiffness: rigidez, damping: amortece, mass: 0.8 } });
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");

type P = { b: BlocoHQ; f: number; base: string; dur: number };

// ---------- quadro desenhado ----------
type Painel = { y0: number; y1: number; em?: number }; // faixa (% da altura) que entra deslizando em `em`
const Imagem: React.FC<P> = ({ b, f, base, dur }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  const fim = b.ate != null ? Math.round(b.ate * FPS) : dur;
  const p = interpolate(f, [ini, Math.max(ini + 1, fim)], [0, 1], clamp);
  const s = p * p * (3 - 2 * p); // suave
  const [z0, z1] = b.zoom ?? [1.05, 1.15];
  const [a, c] = b.foco ?? [[50, 50], [50, 50]];
  const soco = 1 + 0.05 * (1 - mola(f, ini, 160, 16));
  const z = (z0 + (z1 - z0) * (0.35 * p + 0.65 * s)) * soco;
  const fx = a[0] + (c[0] - a[0]) * s;
  const fy = a[1] + (c[1] - a[1]) * s;
  const t = f / FPS;
  const treme = b.tremor ? 1 : 0;
  const dx = Math.sin(t * 1.7) * 3 + treme * (random(`x${f}`) - 0.5) * 10;
  const dy = Math.cos(t * 1.3) * 3 + treme * (random(`y${f}`) - 0.5) * 10;
  const src = staticFile(`${base}/assets/hq/${b.src}.jpg`);
  const img: React.CSSProperties = { position: "absolute", width: "100%", height: "100%", objectFit: "cover" };
  const mascara = (x: number, y: number, rx: number, ry: number) =>
    `radial-gradient(ellipse ${rx * 10.8}px ${ry * 10.8}px at ${x}% ${y}%, #000 58%, transparent 100%)`;
  const op = b.em ? interpolate(f, [ini, ini + 7], [0, 1], clamp) : 1;
  if (f < ini || (b.ate != null && f > fim + 8)) return null;
  return (
    <AbsoluteFill style={{ opacity: op, background: PAPEL, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: `${fx}% ${fy}%` }}>
        {b.paineis ? (
          <>
            <AbsoluteFill style={{ background: TINTA }} />
            {(b.paineis as Painel[]).map(({ y0, y1, em }, i) => {
              const m = mola(f, Math.round((em ?? 0) * FPS), 190, 17);
              return (
                <Img key={i} src={src} style={{ ...img, clipPath: `inset(${y0}% 0 ${100 - y1}% 0)`, transform: `translateX(${(1 - m) * (i % 2 ? 1150 : -1150)}px)` }} />
              );
            })}
          </>
        ) : (
          <Img src={src} style={img} />
        )}
        {b.respira && (
          <Img src={src} style={{ ...img, maskImage: mascara(...(b.respira as [number, number, number, number])), WebkitMaskImage: mascara(...(b.respira as [number, number, number, number])), transform: `scale(${1 + 0.008 * (1 + Math.sin(t * 2.2))})`, transformOrigin: `${b.respira[0]}% ${b.respira[1] + 8}%` }} />
        )}
        {(b.flutua as [number, number, number, number][] | undefined)?.map(([x, y, r, amp], i) => {
          const visivel = b.paineis ? mola(f, Math.round((b.paineis[i]?.em ?? 0) * FPS), 190, 17) > 0.98 : true;
          if (!visivel) return null;
          const m = mascara(x, y, r, r);
          const o = Math.sin(t * 3.1 + i * 2);
          return (
            <Img key={`f${i}`} src={src} style={{ ...img, maskImage: m, WebkitMaskImage: m, transformOrigin: `${x}% ${y}%`, transform: `translate(${Math.cos(t * 1.9 + i) * amp * 0.35}px, ${o * amp * 0.75}px) scale(${1.03 + 0.025 * o})` }} />
          );
        })}
        {(b.orbes as [number, number, number][] | undefined)?.map(([x, y, r], i) => {
          const pulso = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7) + (random(`g${Math.floor(f / 3)}${i}`) - 0.5) * 0.25;
          const R = r * 10.8 * 1.5;
          const em = b.paineis?.[i]?.em ?? 0;
          if (f < em * FPS + 6) return null;
          return (
            <React.Fragment key={`o${i}`}>
              <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: R * 2, height: R * 2, marginLeft: -R, marginTop: -R, borderRadius: "50%", background: `radial-gradient(circle, rgba(111,231,240,0.55) 0%, rgba(111,231,240,0.18) 38%, transparent 68%)`, mixBlendMode: "screen", opacity: 0.35 + 0.45 * pulso, transform: `scale(${0.92 + 0.18 * pulso})` }} />
              {Array.from({ length: 7 }, (_, k) => {
                const fase = (t * (0.35 + random(`v${k}${i}`) * 0.4) + random(`p${k}${i}`)) % 1;
                const ang = random(`a${k}${i}`) * Math.PI * 2;
                return <div key={k} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: 9, height: 9, borderRadius: 9, background: "#DFFcFF", boxShadow: `0 0 14px 4px ${CIANO}`, opacity: Math.sin(fase * Math.PI), transform: `translate(${Math.cos(ang) * R * (0.5 + fase * 0.7)}px, ${Math.sin(ang) * R * 0.6 - fase * 120}px)` }} />;
              })}
            </React.Fragment>
          );
        })}
        {b.brilhos &&
          Array.from({ length: b.brilhos }, (_, k) => {
            const pisca = Math.max(0, Math.sin(t * (2 + random(`bv${k}`) * 4) + random(`bf${k}`) * 6));
            return <div key={`b${k}`} style={{ position: "absolute", left: `${5 + random(`bx${k}`) * 90}%`, top: `${38 + random(`by${k}`) * 45}%`, width: 8, height: 8, borderRadius: 8, background: "#E8FEFF", boxShadow: `0 0 18px 7px ${CIANO}`, opacity: pisca * 0.85 }} />;
          })}
      </AbsoluteFill>
      {b.velocidade && (
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          {Array.from({ length: 46 }, (_, k) => {
            const ang = (k / 46) * Math.PI * 2 + random(`va${k}${Math.floor(f / 2)}`) * 0.12;
            const r0 = 640 + random(`vr${k}${Math.floor(f / 2)}`) * 360;
            return <line key={k} x1={540 + Math.cos(ang) * r0} y1={960 + Math.sin(ang) * r0 * 1.5} x2={540 + Math.cos(ang) * 1900} y2={960 + Math.sin(ang) * 2850} stroke="#fff" strokeWidth={2 + random(`vw${k}`) * 5} opacity={0.5 * interpolate(f, [ini, ini + 30], [1, 0.35], clamp)} />;
          })}
        </svg>
      )}
      {b.escuro ? <AbsoluteFill style={{ background: "#06101A", opacity: b.escuro }} /> : null}
    </AbsoluteFill>
  );
};

// ---------- balão ----------
const Balao: React.FC<P> = ({ b, f }) => {
  const m = mola(f, Math.round((b.em ?? 0) * FPS), 300, 13);
  const largura = Math.min(860, Math.max(360, b.texto.length * 34 + 140));
  const linhas = Math.ceil((b.texto.length * 34) / (largura - 140));
  const alt = linhas * 70 + 90;
  const { x, y } = b;
  const balanco = Math.sin(f / 11) * 4;
  return (
    <AbsoluteFill style={{ transform: `translateY(${balanco}px) scale(${m})`, transformOrigin: `${b.rabo?.[0] ?? x}px ${b.rabo?.[1] ?? y}px` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        {b.rabo && !b.pensa && <polygon points={`${x - 55},${y} ${b.rabo[0]},${b.rabo[1]} ${x + 25},${y}`} fill="#fff" stroke={TINTA} strokeWidth={9} strokeLinejoin="round" />}
        {b.rabo && b.pensa &&
          [0.45, 0.68, 0.9].map((k, i) => (
            <circle key={i} cx={x + (b.rabo[0] - x) * k} cy={y + alt / 2 + (b.rabo[1] - y - alt / 2) * (k - 0.3)} r={26 - i * 7} fill="#fff" stroke={TINTA} strokeWidth={7} />
          ))}
      </svg>
      <div style={{ position: "absolute", left: Math.min(1050 - largura, Math.max(30, x - largura / 2)), top: y - alt / 2, width: largura, height: alt, background: "#fff", border: `8px solid ${TINTA}`, borderRadius: b.pensa ? "42px" : "50% / 50%", boxShadow: "10px 12px 0 rgba(0,0,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 52px", boxSizing: "border-box", fontFamily: F.balao, fontWeight: 700, fontSize: 63, lineHeight: 1.12, color: TINTA }}>
        {b.texto}
      </div>
    </AbsoluteFill>
  );
};

// caixa amarela de narrador
const caixa: React.CSSProperties = { background: AMARELO, border: `7px solid ${TINTA}`, boxShadow: "10px 10px 0 rgba(0,0,0,0.35)", color: TINTA, whiteSpace: "nowrap" };
const Etiqueta: React.FC<P> = ({ b, f }) => {
  const m = mola(f, Math.round((b.em ?? 0) * FPS), 320, 14);
  return <div style={{ position: "absolute", left: b.x, top: b.y, padding: "10px 30px", fontFamily: F.balao, fontWeight: 700, fontSize: 52, transform: `scale(${m}) rotate(-2deg)`, ...caixa }}>{b.texto}</div>;
};
const Relogio: React.FC<P> = ({ b, f }) => {
  const m = mola(f, 0, 200, 12);
  const pisca = Math.floor(f / 15) % 2 === 0;
  const [h, min] = String(b.texto).split(":");
  return (
    <div style={{ position: "absolute", left: b.x, top: b.y, transform: `translateX(-50%) scale(${0.7 + 0.3 * m}) rotate(-2deg)`, padding: "0 46px", fontFamily: F.grito, fontSize: 170, letterSpacing: 6, ...caixa }}>
      {h}<span style={{ opacity: pisca ? 1 : 0.15 }}>:</span>{min}
    </div>
  );
};

const Onomatopeia: React.FC<P> = ({ b, f }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  const m = mola(f, ini, 380, 11);
  return (
    <div style={{ position: "absolute", left: b.x, top: b.y, transform: `translate(-50%, -50%) scale(${interpolate(m, [0, 1], [2.4, 1])}) rotate(${-7 + Math.sin((f - ini) / 3) * 1.5}deg)`, opacity: Math.min(1, m * 2), fontFamily: F.grito, fontSize: b.tam ?? 190, color: AMARELO, WebkitTextStroke: `16px ${TINTA}`, paintOrder: "stroke fill", textShadow: "12px 14px 0 rgba(0,0,0,0.4)", whiteSpace: "nowrap", letterSpacing: 4 }}>
      {b.texto}
    </div>
  );
};

// ---------- recorte de notícia (tradução) ----------
const rasgo = (semente: string) => {
  const n = 18;
  const topo = Array.from({ length: n + 1 }, (_, i) => `${(i / n) * 100}% ${random(`t${semente}${i}`) * 12}px`);
  const baixo = Array.from({ length: n + 1 }, (_, i) => `${100 - (i / n) * 100}% calc(100% - ${random(`b${semente}${i}`) * 12}px)`);
  return `polygon(${[...topo, ...baixo].join(",")})`;
};
const Recorte: React.FC<P> = ({ b, f }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  const m = mola(f, ini, 170, 15);
  const marca = interpolate(f, [ini + 12, ini + 34], [0, 100], clamp);
  const [antes, depois] = b.marca ? String(b.titulo).split(b.marca) : [b.titulo, ""];
  const w = b.w ?? 940;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: b.y, width: w, transform: `translateY(${(1 - m) * -140}px) rotate(${(b.rot ?? -1.5) + (1 - m) * 9}deg) scale(${0.85 + 0.15 * m + 0.012 * Math.sin(f / 40)})`, opacity: Math.min(1, m * 1.6), filter: "drop-shadow(14px 18px 12px rgba(0,0,0,0.5))" }}>
      <div style={{ clipPath: rasgo(b.titulo), background: PAPEL, padding: "48px 46px 40px", backgroundImage: "radial-gradient(rgba(60,40,20,0.09) 1.2px, transparent 1.2px)", backgroundSize: "9px 9px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `4px double ${TINTA}`, paddingBottom: 12, marginBottom: 20, color: TINTA }}>
          <span style={{ fontFamily: F.jornal, fontWeight: 800, fontSize: 38 }}>{b.veiculo}</span>
          <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 27 }}>{b.data}</span>
        </div>
        <div style={{ fontFamily: F.jornal, fontWeight: 800, fontSize: b.tam ?? 54, lineHeight: 1.2, color: TINTA }}>
          {antes}
          {b.marca && (
            <span style={{ backgroundImage: `linear-gradient(${AMARELO}, ${AMARELO})`, backgroundRepeat: "no-repeat", backgroundSize: `${marca}% 88%`, backgroundPosition: "0 60%", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{b.marca}</span>
          )}
          {depois}
        </div>
        <div style={{ fontFamily: F.mono, fontSize: 23, color: "#5B5046", marginTop: 20 }}>Tradução livre do inglês · {b.link}</div>
      </div>
      <div style={{ position: "absolute", top: -22, left: w / 2 - 105, width: 210, height: 56, background: "rgba(235,220,170,0.75)", transform: "rotate(-4deg)" }} />
    </div>
  );
};

// ---------- dados ----------
const Numero: React.FC<P> = ({ b, f }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  const m = mola(f, ini, 300, 13);
  const texto = b.conta ? `${Math.round(interpolate(f, [ini, ini + 26], [0, b.conta], clamp))}%` : b.texto;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: b.y, textAlign: "center", transform: `scale(${0.5 + 0.5 * m})`, opacity: Math.min(1, m * 2) }}>
      <div style={{ fontFamily: F.grito, fontSize: texto.length > 5 ? 230 : 330, lineHeight: 1.02, color: AMARELO, WebkitTextStroke: `18px ${TINTA}`, paintOrder: "stroke fill", textShadow: "14px 16px 0 rgba(0,0,0,0.45)", letterSpacing: 5 }}>{texto}</div>
      <div style={{ display: "inline-block", maxWidth: 820, padding: "12px 34px", fontFamily: F.balao, fontWeight: 700, fontSize: 46, lineHeight: 1.2, ...caixa, whiteSpace: "normal" }}>{b.sub}</div>
    </div>
  );
};

const Grade: React.FC<P> = ({ b, f }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  return (
    <svg width={1080} height={760} style={{ position: "absolute", top: b.y }}>
      {Array.from({ length: 100 }, (_, i) => {
        const x = 150 + (i % 10) * 86;
        const y = 20 + Math.floor(i / 10) * 74;
        const aceso = i < b.n && f >= ini + i * 0.75;
        const m = aceso ? mola(f, ini + Math.round(i * 0.75), 400, 10) : 1;
        const entra = mola(f, Math.floor(i / 10), 200, 16);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${entra * (aceso ? 0.8 + 0.2 * m : 1)})`} fill={aceso ? CIANO : "#33424F"} stroke={TINTA} strokeWidth={3} style={aceso ? { filter: `drop-shadow(0 0 9px ${CIANO})` } : undefined}>
            <circle cx={0} cy={12} r={13} />
            <path d="M -22 62 Q -22 29 0 29 Q 22 29 22 62 Z" />
          </g>
        );
      })}
    </svg>
  );
};

const Cartao: React.FC<P> = ({ b, f }) => {
  const m = mola(f, Math.round((b.em ?? 0) * FPS), 200, 13);
  return (
    <div style={{ position: "absolute", left: 130, width: 820, top: b.y, transform: `rotate(${-2 + (1 - m) * -10}deg) scale(${m})`, filter: "drop-shadow(14px 18px 12px rgba(0,0,0,0.5))" }}>
      <div style={{ clipPath: rasgo(b.numero), background: PAPEL, padding: "40px 40px 46px", textAlign: "center", color: TINTA }}>
        <div style={{ fontFamily: F.grito, fontSize: 280, lineHeight: 1, color: "#B8322A" }}>{b.numero}</div>
        <div style={{ fontFamily: F.jornal, fontWeight: 800, fontSize: 66, lineHeight: 1.1 }}>{b.texto}</div>
        <div style={{ fontFamily: F.balao, fontWeight: 700, fontSize: 42, marginTop: 10 }}>{b.sub}</div>
        <div style={{ fontFamily: F.mono, fontSize: 26, color: "#5B5046", marginTop: 22, borderTop: `3px double ${TINTA}`, paddingTop: 14 }}>{b.fonte}</div>
      </div>
    </div>
  );
};

const Fonte: React.FC<P> = ({ b, f }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top: b.y, display: "flex", justifyContent: "center", opacity: interpolate(f, [(b.em ?? 0) * FPS, (b.em ?? 0) * FPS + 8], [0, 1], clamp) }}>
    <div style={{ background: PAPEL, border: `4px solid ${TINTA}`, padding: "8px 22px", fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: TINTA }}>{b.texto}</div>
  </div>
);

const Cta: React.FC<P> = ({ b, f, base }) => {
  const ini = Math.round((b.em ?? 0) * FPS);
  const m1 = mola(f, ini, 320, 12);
  const m2 = mola(f, ini + 10, 260, 14);
  const m3 = mola(f, ini + 20, 240, 14);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: b.y, display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
      <div style={{ fontFamily: F.grito, fontSize: 230, color: AMARELO, WebkitTextStroke: `16px ${TINTA}`, paintOrder: "stroke fill", textShadow: "12px 14px 0 rgba(0,0,0,0.45)", transform: `scale(${m1}) rotate(-4deg)` }}>{b.titulo}</div>
      <div style={{ width: 800, background: "#fff", border: `8px solid ${TINTA}`, borderRadius: 70, padding: "34px 40px", textAlign: "center", fontFamily: F.balao, fontWeight: 700, fontSize: 66, lineHeight: 1.18, color: TINTA, transform: `scale(${m2})`, boxShadow: "10px 12px 0 rgba(0,0,0,0.3)" }}>{b.pergunta}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, background: PAPEL, border: `6px solid ${TINTA}`, borderRadius: 90, padding: "14px 36px 14px 16px", transform: `translateY(${(1 - m3) * 80}px)`, opacity: m3, marginTop: 20 }}>
        <Img src={staticFile(`${base}/assets/avatar.png`)} style={{ width: 90, height: 90, borderRadius: 90, objectFit: "cover" }} />
        <span style={{ fontFamily: F.ui, fontWeight: 800, fontSize: 46, color: TINTA }}>{b.perfil}</span>
      </div>
    </div>
  );
};

const BLOCOS: Record<string, React.FC<P>> = { imagem: Imagem, balao: Balao, etiqueta: Etiqueta, relogio: Relogio, onomatopeia: Onomatopeia, recorte: Recorte, numero: Numero, grade: Grade, cartao: Cartao, fonte: Fonte, cta: Cta };

// ---------- cena com entrada de página de quadrinho ----------
const Cena: React.FC<{ cena: CenaHQ; i: number; base: string; dur: number }> = ({ cena, i, base, dur }) => {
  const f = useCurrentFrame();
  const m = i === 0 ? 1 : mola(f, 0, 210, 20);
  const lado = [[1, 0], [0, 1], [-1, 0], [0, -1]][i % 4];
  const borda = interpolate(m, [0.6, 1], [14, 0], clamp);
  return (
    <AbsoluteFill style={{ transform: `translate(${lado[0] * (1 - m) * 1080}px, ${lado[1] * (1 - m) * 1920}px) rotate(${(1 - m) * 6 * (i % 2 ? 1 : -1)}deg)`, boxShadow: m < 0.999 ? "0 0 60px rgba(0,0,0,0.7)" : undefined, outline: borda ? `${borda}px solid #fff` : undefined, overflow: "hidden" }}>
      {cena.blocos.map((b, k) => {
        const C = BLOCOS[b.tipo];
        if (!C) return null;
        if (b.tipo !== "imagem" && (f < Math.round((b.em ?? 0) * FPS) || (b.ate != null && f >= Math.round(b.ate * FPS)))) return null;
        return <C key={k} b={b} f={f} base={base} dur={dur} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- legenda: branca, centralizada, palavra atual em negrito ----------
type Grupo = { ini: number; fim: number; ps: Palavra[] };
const agrupar = (ps: Palavra[], janelas: { inicio: number; fim: number }[]) => {
  const g: Grupo[] = [];
  janelas.forEach((j) => {
    let atual: Palavra[] = [];
    const fecha = () => {
      if (atual.length) g.push({ ini: atual[0].start, fim: j.fim, ps: atual });
      atual = [];
    };
    ps.filter((w) => w.start >= j.inicio - 0.02 && w.start < j.fim - 0.02).forEach((w) => {
      if (atual.length && ([...atual, w].map((x) => x.word).join(" ").length > 20 || atual.length >= 4)) fecha();
      atual.push(w);
      if (/[.?!:,]$/.test(w.word)) fecha();
    });
    fecha();
  });
  g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? x.fim)));
  return g;
};

const Legenda: React.FC<{ r: RoteiroHQ; janelas: { inicio: number; fim: number; y: number }[] }> = ({ r, janelas }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const grupos = React.useMemo(() => agrupar(r.palavras ?? [], janelas), [r.palavras, janelas]);
  const dest = new Set((r.destaques ?? []).map(norm));
  const g = grupos.find((x) => t >= x.ini && t < x.fim);
  if (!g) return null;
  const j = janelas.find((x) => g.ini >= x.inicio - 0.02 && g.ini < x.fim - 0.02)!;
  const m = mola(f, Math.round(g.ini * FPS), 380, 18);
  return (
    <div style={{ position: "absolute", left: 50, width: 980, top: j.y * 1920, transform: `translateY(-50%) scale(${0.88 + 0.12 * m})`, textAlign: "center", fontFamily: F.leg, fontSize: 68, lineHeight: 1.15, color: "#fff" }}>
      <span style={{ display: "inline-block", padding: "4px 20px", background: "radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.28) 55%, transparent 75%)" }}>
        {g.ps.map((w, k) => {
          const ativa = t >= w.start && t < (g.ps[k + 1]?.start ?? g.fim);
          return (
            <React.Fragment key={k}>
              <span style={{ fontWeight: ativa ? 900 : 500, color: ativa && dest.has(norm(w.word)) ? CIANO : "#fff", WebkitTextStroke: "7px rgba(0,0,0,0.88)", paintOrder: "stroke fill", textShadow: "0 5px 16px rgba(0,0,0,0.7)" }}>{w.word}</span>{" "}
            </React.Fragment>
          );
        })}
      </span>
    </div>
  );
};

export const VideoHQ: React.FC<RoteiroHQ> = (r) => {
  const { durationInFrames } = useVideoConfig();
  let cursor = 0;
  const janelas = r.cenas.map((c) => {
    const frames = Math.max(1, Math.round(c.duracao * FPS));
    const j = { from: cursor, frames, inicio: cursor / FPS, fim: (cursor + frames) / FPS, y: c.legendaY ?? 0.775 };
    cursor += frames;
    return j;
  });
  return (
    <AbsoluteFill style={{ background: TINTA }}>
      {r.cenas.map((c, i) => (
        <Sequence key={i} from={janelas[i].from} durationInFrames={janelas[i].frames + (i < r.cenas.length - 1 ? 14 : 0)}>
          <Cena cena={c} i={i} base={r.base} dur={janelas[i].frames} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.5) 1.1px, transparent 1.4px)", backgroundSize: "7px 7px", opacity: 0.12, mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ boxShadow: "inset 0 0 190px rgba(0,0,0,0.45)" }} />
      <Legenda r={r} janelas={janelas} />
      {r.narracao && <Audio src={staticFile(r.narracao)} />}
      {r.trilha && (
        <Audio src={staticFile(r.trilha)} loop volume={(f) => (r.volumeTrilha ?? 0.07) * interpolate(f, [0, 6, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], clamp)} />
      )}
      {r.cenas.flatMap((c, i) =>
        c.blocos
          .filter((b) => b.tipo === "som")
          .map((b, k) => (
            <Sequence key={`s${i}-${k}`} from={janelas[i].from + Math.round((b.em ?? 0) * FPS)} durationInFrames={FPS * 2}>
              <Audio src={staticFile(`sfx/${b.arq}`)} volume={b.vol ?? (/impacto/.test(b.arq) ? 0.35 : 0.3)} />
            </Sequence>
          )),
      )}
    </AbsoluteFill>
  );
};

export const calcularMetadadosHQ: CalculateMetadataFunction<RoteiroHQ> = ({ props }) => ({
  durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
