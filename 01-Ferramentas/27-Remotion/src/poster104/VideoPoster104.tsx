// Estilo 104 · pôster suíço, círculo vermelho, recorte P&B (BIBLIOTECA: 02-Referencias/02-Catalogo/09-Poster-Editorial/104_poster-suico-circulo-vermelho-recorte/BIBLIOTECA/LEIA.md)
// Planos de 1,3–1,8 s alternando PÔSTER CLARO (papel cinza + vermelho único) e TELA PRETA; texto palavra a palavra (fina pequena + negrito grande);
// trocas: corte seco, empurrão lateral (← 5 quadros) ou zoom-soco no texto antes do corte. Câmera sempre derivando.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/InterTight";

const { fontFamily: INTER } = loadFont("normal", { weights: ["300", "400", "500", "800"], subsets: ["latin", "latin-ext"] });
const FPS = 30, W = 1080, H = 1920;
const VERM = "#C10111", VERM_S = "#9B000C", TINTA = "#111111", PRETO = "#030303", CINZA_G = "#4A4A4A", LIMA = "#C8F000";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
// RITMO SUAVE (pedido do dono 11/12/2026: "movimento mais suave e lento, transições muito rápidas").
// Para voltar ao ritmo seco da referência: entra .27, pan 280, soco .17, empurrao .17, frase .12, palavra .05.
const SUAVE = { entra: 0.6, pan: 110, soco: 0.4, empurrao: 0.45, frase: 0.4, palavra: 0.25 };
const PB = "grayscale(1) contrast(1.28) brightness(1.02)";

type Palavra = { word: string; start: number; end: number };
export type Peca = { tipo: string; x?: number; y?: number; w?: number; h?: number; t?: number; src?: string; txt?: string; cor?: string; vel?: number; rot?: number;
	entra?: "baixo" | "direita" | "esquerda" | "fade" | "nada"; blend?: string; filtro?: string; estica?: number; gira?: number; borrado?: number; linhas?: string[]; tam?: number; z?: number; op?: number };
export type Plano = { t: number; fundo: "claro" | "preto"; entra?: "corte" | "empurrao"; sai?: "soco"; cam?: { z?: [number, number]; x?: [number, number]; y?: [number, number]; r?: [number, number] };
	pecas: Peca[]; texto?: { y: number; frases: number[][]; x?: number; alinha?: "center" | "left"; tam?: number; fonte?: string } };
export type RoteiroP = { base: string; cenas: { duracao: number }[]; planos: Plano[]; narracao?: string; palavras?: Palavra[]; trilha?: string; volumeTrilha?: number; sons?: { t: number; arq: string; vol?: number }[] };

// ---------- ruído determinístico ----------
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- fundo ----------
const Fundo: React.FC<{ tipo: "claro" | "preto" }> = ({ tipo }) => tipo === "claro"
	? <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 55% at 50% 40%, #DCD9D9 0%, #B9B4B4 48%, #7E7878 100%)" }} />
	: <AbsoluteFill style={{ background: PRETO }} />;

const Grao: React.FC<{ f: number; forte?: number }> = ({ f, forte = 0.09 }) => (
	<AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: forte }}>
		<svg width={W} height={H}><filter id={`g${f % 3}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 3} /></filter>
			<rect width={W} height={H} filter={`url(#g${f % 3})`} /></svg>
	</AbsoluteFill>
);

// ---------- peças ----------
const Abs: React.FC<{ x: number; y: number; w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, children, style }) => (
	<div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: "translate(-50%,-50%)", ...style }}>{children}</div>
);

const QR: React.FC<{ s: number; seed: number }> = ({ s, seed }) => {
	const n = 21, c = s / n, q: React.ReactNode[] = [];
	const olho = (i: number, j: number) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => i >= a && i < a + 7 && j >= b && j < b + 7);
	for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
		let on = rnd(seed + i * 31 + j * 7) > 0.52;
		if (olho(i, j)) { const a = i < 7 ? i : i - (n - 7), b = j < 7 ? j : j - (n - 7); on = a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4); }
		if (on) q.push(<rect key={`${i}-${j}`} x={i * c} y={j * c} width={c + 0.3} height={c + 0.3} />);
	}
	return <svg width={s} height={s} fill={TINTA}>{q}</svg>;
};

const Barras: React.FC<{ w: number; h: number; seed: number }> = ({ w, h, seed }) => {
	const b: React.ReactNode[] = []; let x = 0, i = 0;
	while (x < w) { const bw = 1 + Math.floor(rnd(seed + i) * 4); if (i % 2 === 0) b.push(<rect key={i} x={x} y={0} width={bw} height={h} />); x += bw + (i % 2 ? 1 + Math.floor(rnd(seed + i * 3) * 3) : 0); i++; }
	return <svg width={w} height={h + 14} fill={TINTA}>{b}<text x={0} y={h + 12} fontSize={10} fontFamily={INTER}>0 2 1 9 · 0 4 1 0</text></svg>;
};

// funil do espaço-tempo (grade que afunda)
const Grade: React.FC<{ w: number; k: number; cor: string }> = ({ w, k, cor }) => {
	const h = w * 0.9, cx = w / 2, cy = h * 0.32, linhas: React.ReactNode[] = [];
	const fundo = (r: number) => (h * 0.62 * k) / (1 + (r / (w * 0.09)) ** 2);
	const pt = (u: number, v: number) => { const X = (u - 0.5) * w * 1.1, Z = (v - 0.5) * w * 1.1, r = Math.hypot(X, Z); return [cx + X, cy + Z * 0.32 + fundo(r)]; };
	for (let i = 0; i <= 16; i++) {
		const a: string[] = [], b: string[] = [];
		for (let j = 0; j <= 48; j++) { const [x1, y1] = pt(i / 16, j / 48); a.push(`${x1.toFixed(1)},${y1.toFixed(1)}`); const [x2, y2] = pt(j / 48, i / 16); b.push(`${x2.toFixed(1)},${y2.toFixed(1)}`); }
		linhas.push(<polyline key={`a${i}`} points={a.join(" ")} />, <polyline key={`b${i}`} points={b.join(" ")} />);
	}
	return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" stroke={cor} strokeWidth={1.6}>{linhas}
		<ellipse cx={cx} cy={cy + h * 0.62 * k * 0.98} rx={w * 0.05} ry={w * 0.018} fill={PRETO} stroke="none" /></svg>;
};

const Asterisco: React.FC<{ s: number; T: number }> = ({ s, T }) => (
	<svg width={s} height={s} viewBox="-50 -50 100 100" style={{ transform: `rotate(${T * 40}deg)` }}>
		{[0, 45, 90, 135].map((a) => <rect key={a} x={-9} y={-46} width={18} height={92} rx={9} fill="#fff" transform={`rotate(${a})`} />)}
	</svg>
);

const Globo: React.FC<{ s: number }> = ({ s }) => (
	<svg width={s} height={s} viewBox="-50 -50 100 100" fill="none" stroke="#fff" strokeWidth={3}>
		<circle r={44} />{[-30, -10, 10, 30].map((y) => <ellipse key={y} cy={0} rx={44} ry={Math.abs(y) + 4} transform={`translate(0 ${y * 0.6}) scale(1 ${0.35})`} />)}
		{[-25, 0, 25].map((x) => <ellipse key={x} rx={Math.abs(x) + 6} ry={44} transform={`translate(${x * 0.2} 0)`} />)}
	</svg>
);

const Peca_: React.FC<{ p: Peca; T: number; escuro: boolean; base: string; f: number }> = ({ p, T, escuro, base, f }) => {
	const t0 = p.t ?? 0, x = p.x ?? 540, y = p.y ?? 960, w = p.w ?? 600, op = p.op ?? 1;
	const a = interpolate(T, [t0, t0 + SUAVE.entra], [0, 1], { ...cl, easing: easeOut });
	if (T < t0) return null;
	const ent = p.entra ?? "fade";
	const dy = ent === "baixo" ? (1 - a) * 520 : 0, dx = ent === "direita" ? (1 - a) * 700 : ent === "esquerda" ? -(1 - a) * 700 : 0;
	const opa = (ent === "fade" ? a : ent === "nada" ? 1 : Math.min(1, a * 3)) * op;
	const tr = `translate(${dx}px, ${dy}px) rotate(${p.rot ?? 0}deg)`;
	const tinta = escuro ? "#fff" : TINTA;
	switch (p.tipo) {
		case "circulo": { const s = interpolate(T, [t0, t0 + SUAVE.entra], [0.9, 1], { ...cl, easing: easeOut }) * interpolate(T, [t0 + SUAVE.entra, t0 + 3], [1, 1.04], cl); return <Abs x={x} y={y}><div style={{ width: w, height: w, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, ${p.cor ?? VERM} 0%, ${p.cor ?? VERM} 55%, ${VERM_S} 100%)`, transform: `scale(${s}) ${tr}`, opacity: opa }} /></Abs>; }
		case "pontilhado": { const g = T * (p.vel ?? 6); return <Abs x={x} y={y}><svg width={w} height={w} style={{ opacity: opa, transform: `rotate(${g}deg)` }}><circle cx={w / 2} cy={w / 2} r={w / 2 - 4} fill="none" stroke={VERM} strokeWidth={3} strokeDasharray="2 11" strokeLinecap="round" /></svg></Abs>; }
		case "bolinha": return <Abs x={x} y={y}><div style={{ width: w, height: w, borderRadius: "50%", background: p.cor ?? VERM, opacity: opa, transform: tr }} /></Abs>;
		case "retangulo": { const hh = p.h ?? w * 1.3; return <Abs x={x} y={y}><div style={{ position: "relative", width: w, height: hh, opacity: opa, transform: tr }}>
			<div style={{ position: "absolute", left: -38, top: -38, width: w + 76, height: hh + 76, border: `2px solid ${VERM}` }} />
			<div style={{ position: "absolute", inset: 0, background: VERM }} /></div></Abs>; }
		case "arcos": return <AbsoluteFill style={{ opacity: 0.55 * opa }}><svg width={W} height={H} fill="none" stroke={escuro ? "#555" : "#8a8484"} strokeWidth={1.6}>
			<circle cx={540} cy={330} r={520} /><circle cx={540} cy={1650} r={560} /><line x1={0} y1={p.y ?? 1350} x2={W} y2={p.y ?? 1350} /></svg></AbsoluteFill>;
		case "figura": {
			const est = p.estica ? interpolate(T, [t0, t0 + (p.vel ?? 1.2)], [1, p.estica], { ...cl, easing: Easing.inOut(Easing.quad) }) : 1;
			const deriva = interpolate(T, [t0, t0 + 3], [0, -50], { ...cl, easing: Easing.inOut(Easing.sin) }), sc = interpolate(T, [t0, t0 + 3], [1, 1.05], { ...cl, easing: Easing.inOut(Easing.sin) }), px = interpolate(T, [t0, t0 + 2], [0, (p.vel ?? 0) ? 0 : -30], cl);
			return <Abs x={x} y={y} style={{ zIndex: p.z ?? 0, mixBlendMode: (p.blend as "screen") ?? undefined }}><Img src={staticFile(`${base}/assets/fotos/${p.src}`)} style={{ display: "block", width: w, height: p.h, objectFit: p.h ? "cover" : undefined, filter: p.filtro ?? PB, opacity: opa,
				transform: `${tr} translate(${px}px, ${deriva}px) scale(${sc}) scaleY(${est}) scaleX(${1 / Math.sqrt(est)}) rotate(${(p.gira ?? 0) * T}deg)`, transformOrigin: "50% 100%" }} /></Abs>;
		}
		case "silhueta": return <Abs x={x} y={y}><Img src={staticFile(`${base}/assets/fotos/${p.src}`)} style={{ display: "block", width: w, filter: "brightness(0)", opacity: opa, transform: tr }} /></Abs>;
		case "card": { const hh = p.h ?? w * 0.8; return <Abs x={x} y={y}><div style={{ width: w, height: hh, background: "#000", overflow: "hidden", opacity: opa, transform: `${tr} translateY(${(1 - a) * -40}px)` }}>
			<Img src={staticFile(`${base}/assets/fotos/${p.src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: p.filtro }} /></div></Abs>; }
		case "gigante": { const v = p.vel ?? 160, dx2 = -(T - t0) * v; const linhas = p.linhas ?? [p.txt ?? ""];
			return <div style={{ position: "absolute", left: (p.x ?? 0) + dx2, top: y, opacity: opa, filter: p.borrado ? `blur(${p.borrado}px)` : undefined, whiteSpace: "nowrap", zIndex: p.z ?? 0 }}>
				{linhas.map((l, i) => <div key={i} style={{ fontFamily: INTER, fontWeight: 800, fontSize: p.tam ?? 400, lineHeight: 0.78, letterSpacing: "-0.06em", color: p.cor ?? (escuro ? CINZA_G : TINTA), marginLeft: i * -(p.tam ?? 400) * 0.35 }}>{l}</div>)}
			</div>; }
		case "qr": return <Abs x={x} y={y}><div style={{ opacity: opa }}><QR s={w} seed={x + y} /></div></Abs>;
		case "barras": return <Abs x={x} y={y}><div style={{ opacity: opa }}><Barras w={w} h={p.h ?? 56} seed={y} /></div></Abs>;
		case "x": return <Abs x={x} y={y}><svg width={w} height={w} viewBox="-50 -50 100 100" style={{ opacity: opa, transform: `rotate(${(p.rot ?? 20) + T * 8}deg)` }} fill="none" stroke={VERM} strokeWidth={3}>
			<path d="M-36,-20 L-20,-36 L0,-16 L20,-36 L36,-20 L16,0 L36,20 L20,36 L0,16 L-20,36 L-36,20 L-16,0 Z" /></svg></Abs>;
		case "selo": return <Abs x={x} y={y}><div style={{ display: "flex", alignItems: "center", gap: 10, opacity: opa }}>
			<div style={{ width: 46, height: 34, border: `4px solid ${tinta}`, borderRadius: "0 18px 18px 0", position: "relative" }}><div style={{ position: "absolute", left: 6, top: 2, width: 18, height: 22, borderRadius: "0 12px 12px 0", background: tinta }} /></div>
			<div style={{ border: `4px solid ${tinta}`, padding: "2px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: "0.02em", color: tinta }}>{p.txt}</div>
			<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: tinta, marginLeft: 6 }}>•••</div></div></Abs>;
		case "hud": return <Abs x={x} y={y}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: opa }}>
			<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.04em" }}>{p.txt ?? "DESCUBRA"}</div>
			<div style={{ display: "flex", gap: 10, alignItems: "center" }}><Globo s={70} /><div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
				<div style={{ width: 90, height: 16, background: LIMA }} /><div style={{ fontFamily: INTER, fontSize: 14, color: "#fff", lineHeight: 1.1 }}>{(p.linhas ?? ["O", "INFINITO"]).map((l, i) => <div key={i}>{l}</div>)}</div></div></div></div></Abs>;
		case "cantos": return <AbsoluteFill style={{ opacity: 0.85 * opa }}><svg width={W} height={H} fill="none" stroke="#fff" strokeWidth={3}>
			<path d="M840,120 L1000,120 L1000,560" /><path d="M80,1240 L80,1700 L240,1700" /></svg></AbsoluteFill>;
		case "linhas": return <AbsoluteFill style={{ opacity: 0.7 * opa }}><svg width={W} height={H} fill="none" stroke={escuro ? "#777" : "#555"} strokeWidth={1.5}>
			<line x1={70} y1={150} x2={70} y2={1760} /><line x1={1000} y1={110} x2={1000} y2={560} /><line x1={720} y1={95} x2={1060} y2={95} /><line x1={0} y1={1820} x2={W} y2={1820} /></svg></AbsoluteFill>;
		case "pedestal": return <Abs x={x} y={y}><div style={{ width: w, height: p.h ?? 900, opacity: opa, transform: tr, background: "linear-gradient(180deg,#1a1a1a 0%,#000 12%)", boxShadow: "0 -6px 0 #9d9898 inset" }}>
			<div style={{ height: 26, background: "linear-gradient(180deg,#b8b3b3,#7d7878)", transform: "perspective(400px) rotateX(55deg)", transformOrigin: "50% 100%", marginTop: -26 }} /></div></Abs>;
		case "disco": return <Abs x={x} y={y}><div style={{ width: w, height: w, borderRadius: "50%", background: "#000", opacity: opa, boxShadow: escuro ? `0 0 ${w * 0.08}px ${w * 0.03}px rgba(255,255,255,.75), 0 0 ${w * 0.3}px rgba(255,255,255,.25)` : `0 0 0 ${w * 0.015}px #000` }} /></Abs>;
		case "orbita": { const ang = (T - t0) * (p.vel ?? 60); return <Abs x={x} y={y}><div style={{ position: "relative", width: w, height: w * 0.36, opacity: opa }}>
			<svg width={w} height={w * 0.36} style={{ position: "absolute" }}><ellipse cx={w / 2} cy={w * 0.18} rx={w / 2 - 2} ry={w * 0.18 - 2} fill="none" stroke={tinta} strokeWidth={1.6} strokeDasharray="6 8" /></svg>
			<Img src={staticFile(`${base}/assets/fotos/${p.src}`)} style={{ position: "absolute", width: p.tam ?? 110, left: w / 2 + Math.cos((ang * Math.PI) / 180) * (w / 2 - 2) - (p.tam ?? 110) / 2, top: w * 0.18 + Math.sin((ang * Math.PI) / 180) * (w * 0.18 - 2) - (p.tam ?? 110) / 2, filter: PB }} /></div></Abs>; }
		case "grade": { const k = interpolate(T, [t0, t0 + 0.9], [0.05, 1], { ...cl, easing: easeOut }); return <Abs x={x} y={y}><div style={{ opacity: opa }}><Grade w={w} k={k} cor={tinta} /></div></Abs>; }
		case "asterisco": return <Abs x={x} y={y}><Asterisco s={w} T={T} /></Abs>;
		case "fonte": return <div style={{ position: "absolute", left: x, top: y, fontFamily: INTER, fontSize: 22, fontWeight: 500, color: escuro ? "#9a9a9a" : "#4d4848", opacity: opa, letterSpacing: "0.01em" }}>{p.txt}</div>;
		case "micro": {
			const linhas = p.linhas ?? [];
			return <div style={{ position: "absolute", left: x, top: y, fontFamily: INTER, fontSize: p.tam ?? 17, lineHeight: 1.25, color: escuro ? "#bdbdbd" : "#2a2626", opacity: opa, textAlign: (p.cor as "left") ?? "left", whiteSpace: "pre" }}>
				{linhas.map((l, i) => l.startsWith("**") ? <div key={i} style={{ fontWeight: 800, fontSize: (p.tam ?? 17) * 2.1, lineHeight: 1.15, letterSpacing: "0.02em" }}>{l.slice(2)}</div> : <div key={i}>{l}</div>)}</div>;
		}
		case "numero": return <Abs x={x} y={y}><div style={{ width: w, height: w, borderRadius: "50%", border: `2px solid ${tinta}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 500, fontSize: w * 0.45, color: tinta, opacity: opa }}>{p.txt}</div></Abs>;
		case "pilula": return <Abs x={x} y={y}><div style={{ width: w, height: w * 0.34, borderRadius: 999, background: escuro ? "#d9d9d9" : TINTA, opacity: opa }} /></Abs>;
		case "botao": return <Abs x={x} y={y}><div style={{ position: "relative", width: w, height: w * 1.3, opacity: opa }}><div style={{ position: "absolute", top: 0, width: w, height: w, borderRadius: "50%", background: "#8d8d8d" }} />
			<div style={{ position: "absolute", top: w * 0.3, width: w, height: w, borderRadius: "50%", background: "#e8e8e8" }} /></div></Abs>;
		case "avatar": return <Abs x={x} y={y}><Img src={staticFile(`${base}/assets/${p.src ?? "avatar.png"}`)} style={{ width: w, height: w, borderRadius: "50%", objectFit: "cover", filter: PB, opacity: opa, transform: tr }} /></Abs>;
		case "marca": return <Abs x={x} y={y}><div style={{ fontFamily: INTER, fontWeight: p.rot ? 800 : 400, fontSize: p.tam ?? 64, letterSpacing: "-0.03em", color: p.cor ?? tinta, opacity: opa, whiteSpace: "nowrap" }}>{p.txt}</div></Abs>;
		default: return null;
	}
};

// ---------- texto cinético ----------
const limpa = (s: string) => s.toLowerCase().replace(/[.,:;!]+$/g, "");
const Texto: React.FC<{ pl: Plano; ws: Palavra[]; t: number; escuro: boolean; soco: number }> = ({ pl, ws, t, escuro, soco }) => {
	if (!pl.texto) return null;
	const tx = pl.texto, tam = tx.tam ?? 118; let k = 0;
	const blocos = tx.frases.map((fr) => { const linhas = fr.map((n) => { const l = ws.slice(k, k + n); k += n; return l; }); return linhas; });
	const ini = blocos.map((b) => b.flat()[0]?.start ?? 1e9);
	let atual = -1; ini.forEach((s, i) => { if (t >= s - 0.12) atual = i; });
	if (atual < 0) return null;
	const b = blocos[atual], cor = escuro ? "#fff" : TINTA;
	const sobe = interpolate(t, [ini[atual] - 0.12, ini[atual] + SUAVE.frase], [22, 0], { ...cl, easing: easeOut });
	const sc = 1 + soco * 1.6, rot = soco * 4;
	return <div style={{ position: "absolute", zIndex: 5, left: 0, right: 0, top: tx.y, display: "flex", flexDirection: "column", alignItems: tx.alinha === "left" ? "flex-start" : "center", paddingLeft: tx.x ?? 0,
		transform: `translateY(${sobe - (t - ini[atual]) * 14}px) scale(${sc}) rotate(${rot}deg)`, transformOrigin: "50% 40%", filter: soco > 0.05 ? `blur(${soco * 6}px)` : undefined }}>
		{b.map((l, i) => {
			const forte = i === b.length - 1 && b.length > 1, fs = forte ? tam : tam * 0.46;
			return <div key={i} style={{ fontFamily: INTER, fontWeight: forte ? 800 : 400, fontSize: fs, lineHeight: 0.86, letterSpacing: forte ? "-0.055em" : "-0.04em", color: cor, whiteSpace: "nowrap", marginTop: i ? -fs * 0.06 : 0 }}>
				{l.filter((w) => t >= w.start - 0.08).map((w, j, v) => { const a = interpolate(t, [w.start - 0.1, w.start + SUAVE.palavra], [0, 1], { ...cl, easing: easeOut }); return <span key={j} style={{ opacity: 0.35 + 0.65 * a }}>{limpa(w.word)}{j < v.length - 1 ? " " : ""}</span>; })}
			</div>;
		})}
	</div>;
};

// ---------- plano ----------
const PlanoV: React.FC<{ pl: Plano; fim: number; t: number; ws: Palavra[]; base: string; f: number }> = ({ pl, fim, t, ws, base, f }) => {
	const T = t - pl.t, d = fim - pl.t, u = Easing.inOut(Easing.sin)(Math.min(1, Math.max(0, T / d))), c = pl.cam ?? {};
	// ref. medida: pan de 5–16 %/s em todo plano (C01 →5 %/s, C02 tilt 16 %/s, C03 push-in 11 %/s, C04 ←16,5 %/s); direção alterna por plano
	const lado = Math.round(pl.t * 7) % 2 ? 1 : -1, pan = SUAVE.pan * d;
	const z = interpolate(u, [0, 1], c.z ?? [1.03, 1.1]), x = interpolate(u, [0, 1], c.x ?? [0.35 * pan * -lado, 0.65 * pan * lado]), y = interpolate(u, [0, 1], c.y ?? [30, -60]), r = interpolate(u, [0, 1], c.r ?? [0, 0]);
	const soco = pl.sai === "soco" ? interpolate(t, [fim - SUAVE.soco, fim], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) }) : 0;
	const escuro = pl.fundo === "preto";
	return <AbsoluteFill style={{ overflow: "hidden" }}>
		<Fundo tipo={pl.fundo} />
		<AbsoluteFill style={{ transform: `translate(${x}px,${y}px) scale(${z * (1 + soco * 0.15)}) rotate(${r}deg)` }}>
			{pl.pecas.map((p, i) => <Peca_ key={i} p={p} T={T} escuro={escuro} base={base} f={f} />)}
		</AbsoluteFill>
		{/* texto em paralaxe: anda 30 % da câmera, nunca sai da tela (ref.: o texto fica inteiro no quadro) */}
		<AbsoluteFill style={{ transform: `translate(${x * 0.3}px,${y * 0.3}px) scale(${1 + (z - 1) * 0.4})`, zIndex: 5 }}>
			<Texto pl={pl} ws={ws} t={t} escuro={escuro} soco={soco} />
		</AbsoluteFill>
		<Grao f={f} forte={escuro ? 0.05 : 0.1} />
	</AbsoluteFill>;
};

export const VideoPoster104: React.FC<RoteiroP> = (r) => {
	const f = useCurrentFrame(), t = f / FPS, dur = r.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0);
	const P = r.planos ?? [], total = dur / FPS;
	const fimDe = (i: number) => (i + 1 < P.length ? P[i + 1].t : total);
	const palavrasDe = (i: number) => (r.palavras ?? []).filter((w) => w.start >= P[i].t - 0.06 && w.start < fimDe(i) - 0.06);
	let i = 0; P.forEach((p, k) => { if (t >= p.t) i = k; });
	const pl = P[i], tr = SUAVE.empurrao;
	let cena: React.ReactNode = null;
	if (pl) {
		const emp = pl.entra === "empurrao" && i > 0 && t < pl.t + tr;
		if (emp) {
			const u = interpolate(t, [pl.t, pl.t + tr], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) }), bl = Math.sin(u * Math.PI) * 6;
			cena = <>
				<AbsoluteFill style={{ transform: `translateX(${-u * W}px)`, filter: `blur(${bl}px)` }}><PlanoV pl={P[i - 1]} fim={pl.t} t={Math.min(t, pl.t - 0.001)} ws={palavrasDe(i - 1)} base={r.base} f={f} /></AbsoluteFill>
				<AbsoluteFill style={{ transform: `translateX(${(1 - u) * W}px)`, filter: `blur(${bl}px)` }}><PlanoV pl={pl} fim={fimDe(i)} t={t} ws={palavrasDe(i)} base={r.base} f={f} /></AbsoluteFill>
			</>;
		} else cena = <PlanoV pl={pl} fim={fimDe(i)} t={t} ws={palavrasDe(i)} base={r.base} f={f} />;
	}
	return <AbsoluteFill style={{ background: PRETO }}>
		{cena}
		{r.narracao && <Audio src={staticFile(r.narracao)} />}
		{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(fr) => (r.volumeTrilha ?? 0.05) * interpolate(fr, [0, 12, dur - 24, dur], [0.8, 1, 1, 0], cl)} />}
		{(r.sons ?? []).map((s, k) => <SomEm key={k} t={s.t} arq={s.arq} vol={s.vol} />)}
	</AbsoluteFill>;
};

const SomEm: React.FC<{ t: number; arq: string; vol?: number }> = ({ t, arq, vol }) => (
	<Sequence from={Math.round(t * FPS)} layout="none"><Audio src={staticFile(`sfx/${arq}`)} volume={vol ?? 0.25} /></Sequence>
);

export const calcularMetadadosPoster104: CalculateMetadataFunction<RoteiroP> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
