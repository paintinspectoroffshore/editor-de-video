// Estilo "Oscilloscope Math" (Lemo-Opuscar nº 76, CC BY 4.0 - gramática visual, redesenhado do zero).
// Demo X-GO: "o sinal da instalação". Instalar na mão = sinal cheio de ruído e picos de erro; STOP + mergulho
// no botão (knob zoom) mede um pico (cursor âmbar); RUN com o instalador X-GO: o ruído k vai a 0 e sobra a
// senoide limpa; cursores medem o período; a tela desliga (CRT) e o feixe escreve "INSTALADO". 9:16, 11,5 s, sem voz.
// Função pura do tempo (sem Math.random/Date.now). Toda leitura da tela vem dos mesmos números que desenham a onda.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSerif } from "@remotion/google-fonts/STIXTwoText";

const { fontFamily: MONO } = loadMono("normal", { weights: ["400", "700"], subsets: ["latin", "latin-ext"] });
const { fontFamily: SERIF } = loadSerif("italic", { weights: ["400", "600"], subsets: ["latin", "latin-ext"] });

export const DURACAO_OSCILLOSCOPE = 345; // 11,5 s a 30 fps
// Gestos (s) para os SFX (o mix em ffmpeg usa os mesmos tempos)
export const GESTOS_OSCILLOSCOPE = {
  liga: 0.0, sinal: 0.4, stop: 3.4, mergulho: [3.6, 4.6], cursor1: 4.7, run: 5.4, limpa: [5.6, 7.0],
  cursor2: 7.3, desliga: 8.8, ponto: 9.4, titulo: 9.6, rodape: 10.4,
};
const G = GESTOS_OSCILLOSCOPE;

// ---------- paleta (STYLE §3: uma família de fósforo; âmbar = 2º canal de medida) ----------
const TELA = "#010402", AMB = "#0B2412", FEIXE = "#4DFF88", TXT = "#8DFFB0", QUENTE = "#E6FFEC", AMBAR = "#FFB547";

const W = 1080, H = 1920;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const io = Easing.inOut(Easing.cubic);
const outC = Easing.out(Easing.cubic);
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- tela do instrumento ----------
const DIV = 120;               // px por divisão no zoom 1
const CX = 540, CY = 960;      // centro da retícula
const NX = 8, NY = 10;         // divisões
const GX0 = CX - NX / 2 * DIV, GX1 = CX + NX / 2 * DIV, GY0 = CY - NY / 2 * DIV, GY1 = CY + NY / 2 * DIV;
const MS_DIV = 0.5;            // TIME/DIV no zoom 1 (ms)
const V_DIV = 1.0;             // V/DIV no zoom 1
const VEL = 1.6;               // rolagem do sinal (div/s)
const PER = 2;                 // período limpo = 2 div = 1 ms → 1 kHz

// ---------- o sinal (mundo: x em div, y em V) ----------
const ESP = 1.7; // espaço entre picos de erro (div)
const pico = (u: number) => {
  let s = 0;
  const j0 = Math.floor(u / ESP);
  for (let j = j0 - 1; j <= j0 + 1; j++) {
    const c = j * ESP + 0.5 * hash(j * 3.1);
    const a = (hash(j * 7.7) > 0.5 ? 1 : -1) * (1.6 + 1.2 * hash(j * 1.9));
    s += a * Math.exp(-Math.pow((u - c) / 0.045, 2));
  }
  return s;
};
const ruido = (u: number, ts: number) =>
  0.75 * Math.sin(2 * Math.PI * (u * 0.73 + 0.2)) +
  0.45 * Math.sin(2 * Math.PI * (u * 3.1 - ts * 0.9) + 0.4) +
  0.28 * Math.sin(2 * Math.PI * (u * 7.3 + ts * 1.7)) +
  0.16 * Math.sin(2 * Math.PI * (u * 13.7 - ts * 2.3) + 1.1) +
  pico(u);
const limpo = (u: number) => 2.4 * Math.sin(2 * Math.PI * u / PER);
const sinal = (x: number, ts: number, k: number) => { const u = x + VEL * ts; return (1 - 0.35 * k) * limpo(u) + k * ruido(u, ts); };

// ---------- tempo do sinal (STOP congela) e ruído k ----------
const tSinal = (t: number) => (t < G.stop ? t : t < G.run ? G.stop : t - (G.run - G.stop));
const kDe = (t: number) => 1 - io(prog(t, G.limpa[0], G.limpa[1]));

// pico mais forte entre x=0,3 e 2,5 div na tela congelada (alvo do mergulho)
const alvo = (() => {
  const ts = G.stop; let best = { x: 1, y: sinal(1, ts, 1), a: 0 };
  for (let j = -5; j < 40; j++) {
    const c = j * ESP + 0.5 * hash(j * 3.1);
    const x = c - VEL * ts;
    if (x < -1.5 || x > 2.5) continue;
    const a = (hash(j * 7.7) > 0.5 ? 1 : -1) * (1.6 + 1.2 * hash(j * 1.9));
    if (Math.abs(a) > best.a) best = { x, y: sinal(x, ts, 1), a: Math.abs(a) };
  }
  const yb = best.y - pico(best.x + VEL * ts); // o mesmo sinal sem o termo de pico
  return { ...best, yb, ym: (best.y + yb) / 2 };
})();
const Z_MAX = Math.min(8, 7.6 / Math.max(0.5, Math.abs(alvo.y - alvo.yb))); // o pico inteiro cabe em ~7,6 div

// ---------- câmera (centro no mundo + zoom logarítmico) ----------
const camera = (t: number) => {
  const zMax = Z_MAX;
  const pIn = io(prog(t, G.mergulho[0], G.mergulho[1]));
  const pOut = io(prog(t, G.run, G.run + 0.8));
  const p = pIn * (1 - pOut);
  const z = Math.exp(Math.log(zMax) * p);
  // o alvo fica parado na tela enquanto o zoom cresce (voo até o ponto)
  const f = (1 - 1 / z) / (1 - 1 / zMax || 1);
  return { cx: alvo.x * f, cy: alvo.ym * f, z };
};

// ---------- texto escrito pelo feixe (contorno → preenchimento → clarão) ----------
const Feixe: React.FC<{ x: number; y: number; txt: string; size: number; fam: string; p: number; anchor?: "start" | "middle"; cor?: string; italic?: boolean; peso?: number }> =
  ({ x, y, txt, size, fam, p, anchor = "start", cor = TXT, italic, peso = 400 }) => {
    if (p <= 0) return null;
    const L = size * 4;
    const tr = clamp(p / 0.6), fi = prog(p, 0.45, 0.85), fl = Math.max(0, 1 - Math.abs(p - 0.85) / 0.15);
    const st: React.CSSProperties = { fontFamily: fam, fontSize: size, fontStyle: italic ? "italic" : "normal", fontWeight: peso };
    return (
      <g>
        <text x={x} y={y} textAnchor={anchor} style={st} fill="none" stroke={QUENTE} strokeWidth={1.6}
          strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - tr)} opacity={1 - fi * 0.8}>{txt}</text>
        <text x={x} y={y} textAnchor={anchor} style={st} fill={fl > 0.05 ? QUENTE : cor} opacity={fi}>{txt}</text>
      </g>
    );
  };

export const Oscilloscope: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ts = tSinal(t);
  const k = kDe(t);
  const cam = camera(t);
  const rodando = !(t >= G.stop && t < G.run);

  // liga (ponto → linha → retícula) e desliga (tela → linha → ponto)
  const ligaP = prog(t, 0, 0.45);
  const offV = io(prog(t, G.desliga, G.desliga + 0.45));         // achata na vertical
  const offH = io(prog(t, G.desliga + 0.45, G.ponto + 0.15));     // encolhe na horizontal
  const sy = t < 1 ? Math.max(0.003, outC(prog(t, 0.12, 0.45))) : Math.max(0.003, 1 - offV);
  const sx = t < 1 ? Math.max(0.004, outC(prog(t, 0, 0.14))) : Math.max(0.004, 1 - offH);
  const ligada = t < G.ponto + 0.2;
  const pontoFim = Math.max(0, 1 - prog(t, G.ponto + 0.1, G.ponto + 0.9));

  // mundo → tela
  const z = cam.z;
  const X = (x: number) => CX + (x - cam.cx) * DIV * z;
  const Y = (y: number) => CY - (y - cam.cy) * DIV * z / V_DIV;
  const xMin = cam.cx - NX / 2 / z, xMax = cam.cx + NX / 2 / z;

  // traço amostrado na resolução da tela (+ fantasmas de pós-brilho)
  const traco = (tsx: number) => {
    const n = 540, pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = xMin + (xMax - xMin) * i / n;
      const yy = clamp(Y(sinal(x, tsx, k)), GY0 - 40, GY1 + 40);
      pts.push(`${(CX + (x - cam.cx) * DIV * z).toFixed(1)},${yy.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const ativo = t >= G.sinal;
  const tracoAtual = ativo ? traco(ts) : "";
  const fantasmas = ativo && rodando ? [1, 2, 3].map((g) => ({ d: traco(ts - g * 0.012), o: Math.pow(1 - g / 4, 2) * 0.35 })) : [];
  const surge = outC(prog(t, G.sinal, G.sinal + 0.35)); // o feixe varre da esquerda

  // ---------- leituras (calculadas do que está desenhado) ----------
  let amp = 0, sobe = 0;
  {
    const n = 800; let prev = sinal(xMin, ts, k);
    for (let i = 1; i <= n; i++) {
      const x = xMin + (xMax - xMin) * i / n; const v = sinal(x, ts, k);
      amp = Math.max(amp, Math.abs(v)); if (prev < 0 && v >= 0) sobe++; prev = v;
    }
  }
  const janelaMs = (xMax - xMin) * MS_DIV;
  const freq = sobe / janelaMs; // kHz
  const timeDiv = MS_DIV / z, vDiv = V_DIV / z;
  const estavel = k < 0.02;
  const pisca = Math.floor(t * 4) % 2 === 0;

  // ---------- retícula (pontilhada, refina em níveis de 5 no zoom) ----------
  const ret: React.ReactNode[] = [];
  const nivel = (passo: number, op: number, key: string, dot: number) => {
    if (op <= 0.01) return;
    const x0 = Math.ceil(xMin / passo) * passo;
    for (let x = x0, i = 0; x <= xMax + 1e-6 && i < 200; x += passo, i++) {
      const px = X(x); if (px < GX0 - 1 || px > GX1 + 1) continue;
      ret.push(<line key={`${key}v${i}`} x1={px} y1={GY0} x2={px} y2={GY1} stroke={TXT} strokeWidth={1.1} strokeDasharray={`1.4 ${dot}`} opacity={op} />);
    }
    const yMin = cam.cy - NY / 2 / z, yMax = cam.cy + NY / 2 / z;
    const y0 = Math.ceil(yMin / passo) * passo;
    for (let y = y0, i = 0; y <= yMax + 1e-6 && i < 200; y += passo, i++) {
      const py = Y(y); if (py < GY0 - 1 || py > GY1 + 1) continue;
      ret.push(<line key={`${key}h${i}`} x1={GX0} y1={py} x2={GX1} y2={py} stroke={TXT} strokeWidth={1.1} strokeDasharray={`1.4 ${dot}`} opacity={op} />);
    }
  };
  const lz = Math.log(z) / Math.log(5);
  nivel(1, 0.32, "a", 11);
  nivel(0.2, 0.26 * clamp(lz * 1.4 - 0.2), "b", 9);
  // eixo central fixo com marcas de 0,2 div
  const eixo: React.ReactNode[] = [];
  for (let i = -NX * 5; i <= NX * 5; i++) {
    const px = CX + i * DIV / 5;
    eixo.push(<line key={`ex${i}`} x1={px} y1={CY - 7} x2={px} y2={CY + 7} stroke={TXT} strokeWidth={1.2} opacity={0.4} />);
  }
  for (let i = -NY * 5; i <= NY * 5; i++) {
    const py = CY + i * DIV / 5;
    eixo.push(<line key={`ey${i}`} x1={CX - 7} y1={py} x2={CX + 7} y2={py} stroke={TXT} strokeWidth={1.2} opacity={0.4} />);
  }

  // ---------- medida 1: pico de erro (âmbar, no mergulho) ----------
  const m1 = prog(t, G.cursor1, G.cursor1 + 0.35) * (1 - prog(t, G.run, G.run + 0.3));
  // base = o mesmo sinal sem o termo de pico (ΔV medido = altura real do erro)
  const yBase = alvo.yb;
  const picoTopo = Y(alvo.y), base = Y(yBase);
  const deltaV = Math.abs(alvo.y - yBase);

  // ---------- medida 2: período da senoide limpa (âmbar, quadro travado) ----------
  const m2 = prog(t, G.cursor2, G.cursor2 + 0.4) * (1 - offV);
  // cruzamentos de subida de limpo(): u = n*PER → x = n*PER - VEL*ts
  const n0 = Math.ceil((xMin + 1 + VEL * ts) / PER);
  const xa = n0 * PER - VEL * ts, xb = xa + PER;
  const dT = (xb - xa) * MS_DIV;

  // ---------- legendas (fixas no vidro) ----------
  const subs = [
    { a: 0.5, b: 3.4, l1: "Instalar na mão: o sinal nunca fica limpo.", l2: "dependências · PATH · versões" },
    { a: 3.5, b: 5.3, l1: "Olhe de perto: cada pico é um erro.", l2: `STOP · zoom ×${Z_MAX.toFixed(1)}` },
    { a: 5.45, b: 7.2, l1: "Com o instalador X-GO, o ruído some.", l2: "k → 0" },
    { a: 7.25, b: 8.85, l1: "Um clique. Sinal estável.", l2: "período medido" },
  ];
  const sub = subs.find((s) => t >= s.a && t < s.b);

  // ---------- fórmula (topo esquerdo) e leituras (topo direito) ----------
  const kFlash = t > G.limpa[0] && t < G.limpa[1] + 0.2 ? 1 : 0;
  const hud = 1 - offV;
  const leit = [
    ["k", k.toFixed(2)],
    ["FREQ", estavel ? `${freq.toFixed(2)} kHz` : `${freq.toFixed(1)} kHz?`],
    ["AMPL", `${amp.toFixed(1)} V`],
    ["t", `${ts.toFixed(3)} s`],
  ];

  // pós-brilho do ponto que escreve (extremo direito do traço no início)
  const ponta = ativo ? { x: lerp(GX0, GX1, surge), y: Y(sinal(xMin + (xMax - xMin) * surge, ts, k)) } : null;

  const vid = (children: React.ReactNode, key: string) => <g key={key}>{children}</g>;
  const ondaCor = FEIXE;
  const onda = (
    <g clipPath="url(#tela)">
      {fantasmas.map((f, i) => <polyline key={`fg${i}`} points={f.d} fill="none" stroke={ondaCor} strokeWidth={2.2} opacity={f.o * surge} />)}
      {ativo && <polyline points={tracoAtual} fill="none" stroke={ondaCor} strokeWidth={2.6} strokeLinejoin="round" />}
    </g>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TELA }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="amb" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor={AMB} stopOpacity={0.9} /><stop offset="1" stopColor={TELA} stopOpacity={0} /></radialGradient>
          <radialGradient id="vin" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></radialGradient>
          <radialGradient id="dot"><stop offset="0" stopColor={QUENTE} stopOpacity={1} /><stop offset="0.35" stopColor={FEIXE} stopOpacity={0.6} /><stop offset="1" stopColor={FEIXE} stopOpacity={0} /></radialGradient>
          <clipPath id="tela"><rect x={GX0} y={GY0 - 30} width={GX1 - GX0} height={GY1 - GY0 + 60} /></clipPath>
          <clipPath id="varre"><rect x={GX0 - 10} y={0} width={(GX1 - GX0) * surge + 10} height={H} /></clipPath>
          <filter id="bl1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={14} /></filter>
          <filter id="bl2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={4} /></filter>
          <filter id="bl0"><feGaussianBlur stdDeviation={0.6} /></filter>
        </defs>
        <rect x={0} y={0} width={W} height={H} fill="url(#amb)" opacity={ligada ? 0.8 * ligaP : 0} />

        {/* mundo atrás do vidro: retícula + onda (escala do liga/desliga do CRT) */}
        {ligada && (
          <g transform={`translate(${CX} ${CY}) scale(${sx} ${sy}) translate(${-CX} ${-CY})`}>
            <g opacity={prog(t, 0.2, 0.55)}>{ret}{eixo}</g>
            <rect x={GX0} y={GY0} width={GX1 - GX0} height={GY1 - GY0} fill="none" stroke={TXT} strokeWidth={1.4} opacity={0.35 * prog(t, 0.2, 0.55)} />
            {/* linha do liga */}
            {t < 0.6 && <line x1={GX0} y1={CY} x2={GX1} y2={CY} stroke={QUENTE} strokeWidth={3} opacity={1 - prog(t, 0.35, 0.6)} />}
            <g clipPath="url(#varre)">
              <g filter="url(#bl1)" opacity={0.85} style={{ mixBlendMode: "screen" }}>{vid(onda, "o1")}</g>
              <g filter="url(#bl2)" opacity={0.7} style={{ mixBlendMode: "screen" }}>{vid(onda, "o2")}</g>
              <g filter="url(#bl0)">{vid(onda, "o3")}</g>
            </g>
            {ponta && surge < 1 && <circle cx={ponta.x} cy={ponta.y} r={26} fill="url(#dot)" />}

            {/* medida 1: pico de erro */}
            {m1 > 0 && (
              <g opacity={m1} style={{ fontFamily: MONO }} clipPath="url(#tela)">
                <line x1={GX0} y1={picoTopo} x2={GX1} y2={picoTopo} stroke={AMBAR} strokeWidth={1.6} strokeDasharray="10 7" />
                <line x1={GX0} y1={base} x2={GX1} y2={base} stroke={AMBAR} strokeWidth={1.6} strokeDasharray="10 7" />
                <line x1={X(alvo.x) - 90} y1={picoTopo} x2={X(alvo.x) - 90} y2={base} stroke={AMBAR} strokeWidth={2} />
                <circle cx={X(alvo.x)} cy={picoTopo} r={14} fill="none" stroke={AMBAR} strokeWidth={2.2} />
                <text x={GX0 + 30} y={GY1 - 90} fill={AMBAR} fontSize={36} fontWeight={700}>{`ΔV = ${deltaV.toFixed(2)} V`}</text>
                <text x={GX0 + 30} y={GY1 - 44} fill={AMBAR} fontSize={30}>ERRO · dependência ausente</text>
              </g>
            )}

            {/* medida 2: período */}
            {m2 > 0 && (
              <g opacity={m2} style={{ fontFamily: MONO }}>
                <line x1={X(xa)} y1={GY0} x2={X(xa)} y2={GY1} stroke={AMBAR} strokeWidth={1.6} strokeDasharray="10 7" />
                <line x1={X(xb)} y1={GY0} x2={X(xb)} y2={GY1} stroke={AMBAR} strokeWidth={1.6} strokeDasharray="10 7" />
                <line x1={X(xa)} y1={CY + 380} x2={X(xb)} y2={CY + 380} stroke={AMBAR} strokeWidth={2} />
                <path d={`M${X(xa) + 16} ${CY + 370}L${X(xa)} ${CY + 380}L${X(xa) + 16} ${CY + 390}M${X(xb) - 16} ${CY + 370}L${X(xb)} ${CY + 380}L${X(xb) - 16} ${CY + 390}`} stroke={AMBAR} strokeWidth={2} fill="none" />
                <text x={(X(xa) + X(xb)) / 2} y={CY + 430} textAnchor="middle" fill={AMBAR} fontSize={30}>{`ΔT = ${dT.toFixed(2)} ms`}</text>
                <text x={(X(xa) + X(xb)) / 2} y={CY + 470} textAnchor="middle" fill={AMBAR} fontSize={30}>{`1/ΔT = ${(1 / dT).toFixed(2)} kHz`}</text>
              </g>
            )}
          </g>
        )}
        {!ligada && pontoFim > 0 && <circle cx={CX} cy={CY} r={40 * pontoFim + 6} fill="url(#dot)" opacity={pontoFim} />}

        {/* HUD no vidro */}
        <g opacity={hud * prog(t, 0.15, 0.5)} style={{ fontFamily: MONO }}>
          <text x={60} y={120} fill={TXT} fontSize={38} style={{ fontFamily: SERIF, fontStyle: "italic" }}>
            <tspan>s(t) = sen(ωt) + </tspan>
            <tspan fill={kFlash ? QUENTE : TXT} fontWeight={600}>{`${k.toFixed(2)}`}</tspan>
            <tspan>·ruído(t)</tspan>
          </text>
          <text x={60} y={170} fill={TXT} fontSize={26} opacity={0.75}>{estavel ? "fonte: instalador X-GO" : "fonte: instalação manual"}</text>
          {leit.map(([a, b], i) => (
            <text key={a} x={1020} y={100 + i * 38} textAnchor="end" fill={TXT} fontSize={28}>
              <tspan>{a.padEnd(5, " ")}</tspan><tspan>= {b}</tspan>
            </text>
          ))}
          <text x={1020} y={100 + 4 * 38 + 12} textAnchor="end" fill={TXT} fontSize={24} opacity={0.8}>
            {`${timeDiv < 0.1 ? (timeDiv * 1000).toFixed(0) + " µs" : timeDiv.toFixed(2) + " ms"}/div   ${vDiv.toFixed(2)} V/div   `}
            <tspan fill={rodando ? TXT : AMBAR} fontWeight={700}>{rodando ? "RUN" : "STOP"}</tspan>
          </text>
          {/* status */}
          {t >= 0.5 && (
            <g>
              <rect x={60} y={232} width={estavel ? 250 : 170} height={56} rx={6} fill="none" stroke={estavel ? FEIXE : AMBAR} strokeWidth={2} opacity={estavel ? 1 : pisca ? 1 : 0.35} />
              <text x={80} y={271} fill={estavel ? QUENTE : AMBAR} fontSize={32} fontWeight={700} opacity={estavel ? 1 : pisca ? 1 : 0.35}>{estavel ? "● ESTÁVEL" : "▲ ERRO"}</text>
            </g>
          )}
        </g>

        {/* título do RUN: escrito pelo feixe */}
        <g opacity={hud}>
          <Feixe x={540} y={340} txt="instalador X-GO" size={56} fam={SERIF} italic peso={600} anchor="middle" p={prog(t, G.run, G.run + 0.9)} />
        </g>

        {/* legenda no vidro */}
        {sub && hud > 0 && (
          <g opacity={hud * Math.min(prog(t, sub.a, sub.a + 0.15), 1 - prog(t, sub.b - 0.15, sub.b))}>
            <rect x={40} y={1600} width={1000} height={150} rx={8} fill="#000" opacity={0.55} />
            <rect x={60} y={1622} width={3} height={106} fill={TXT} opacity={0.8} />
            <text x={86} y={1672} fill={TXT} fontSize={40} style={{ fontFamily: SERIF }}>{sub.l1}</text>
            <text x={86} y={1718} fill={TXT} fontSize={26} opacity={0.7} style={{ fontFamily: MONO }}>{sub.l2}</text>
          </g>
        )}

        {/* fecho: o feixe escreve INSTALADO */}
        {t >= G.titulo && (
          <g>
            <g filter="url(#bl2)" opacity={0.6} style={{ mixBlendMode: "screen" }}>
              <Feixe x={540} y={990} txt="INSTALADO" size={150} fam={SERIF} peso={600} anchor="middle" p={prog(t, G.titulo, G.titulo + 1.0)} cor={FEIXE} />
            </g>
            <Feixe x={540} y={990} txt="INSTALADO" size={150} fam={SERIF} peso={600} anchor="middle" p={prog(t, G.titulo, G.titulo + 1.0)} cor={FEIXE} />
            <text x={540} y={1060} textAnchor="middle" fill={AMBAR} fontSize={28} style={{ fontFamily: MONO }} opacity={prog(t, G.titulo + 0.9, G.titulo + 1.3)}>
              {`ruído k = 0.00 · ${(1 / dT).toFixed(2)} kHz`}
            </text>
          </g>
        )}
        <text x={540} y={1840} textAnchor="middle" fill={TXT} fontSize={28} opacity={0.55 * prog(t, G.rodape, G.rodape + 0.5)} style={{ fontFamily: MONO }}>
          xgoos.com.br · @well.free
        </text>

        <rect x={0} y={0} width={W} height={H} fill="url(#vin)" />
      </svg>
    </AbsoluteFill>
  );
};
