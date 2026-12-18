// Estilo COLAGEM (ref. 102 papel-vintage-colagem-codigo, BIBLIOTECA/LEIA.md).
// Papel creme + aquarela verde-água + sol ocre + colinas de papel rasgado; gravuras P&B recortadas que se movem
// como fantoches; caixas de seleção coral com alças + etiquetas de código pretas cujos valores contam;
// palavra gigante serifada coral; faixa rasgada "passo N"; nota datilografada; legenda serifada branca, 1–4 palavras.
// Fundo estático: quem se mexe são as peças. Cortes secos entre planos (sem fade).
// Tudo vem do roteiro.json (montar.py com 00-Sistema/01-Bin/colagem.py). Determinístico.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FORMATO } from "../dna";
import { bordaRasgada } from "../componentes/motion/PapelColagem";

const FPS = FORMATO.fps;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const C = { papel: "#EBE0D1", tinta: "#211E19", coral: "#CE765D", coralE: "#A9533F", ocre: "#BF9A4A", agua: "#A9CFC4", sepia: "#6C5B43", etq: "#191C14", kraft: "#D6BE8F", faixa: "#EADFC2" };
export const F = { leg: "'EB Garamond', serif", palavra: "'IM Fell DW Pica', 'Playfair Display', serif", mono: "'JetBrains Mono', monospace", maq: "'Special Elite', monospace", pop: "'Anton', 'Archivo Black', sans-serif", leg2: "'Archivo Black', 'Inter', sans-serif" };
const TX = (s: string) => staticFile(`texturas/colagem/${s}`);

export type Palavra = { word: string; start: number; end: number };
export type It = { tipo: string; t: number; ate?: number; x: number; y: number; [k: string]: any };
export type Plano = { t: number; papel?: number; cor?: string; cam?: { z?: number[]; x?: number[]; y?: number[]; r?: number[] }; vira?: boolean; itens: It[] };
export type RoteiroC = {
	base: string; cenas: { duracao: number }[]; planos: Plano[]; narracao?: string; palavras?: Palavra[]; destaques?: string[];
	fundo?: "papel" | "quadro" | "cor"; trilha?: string; volumeTrilha?: number; sons?: { t: number; arq: string; vol?: number }[];
};

const eo = Easing.out(Easing.cubic), eio = Easing.inOut(Easing.sin);
const back = (s = 1.8) => Easing.out(Easing.back(s));
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");

// valores que contam: "x {-202→-34}" → interpola em degraus de 2 quadros (~12 Hz) com ease-out (medido na ref.)
const contar = (s: string, p: number) => s.replace(/\{(-?[\d.,]+)→(-?[\d.,]+)\}/g, (_, a: string, b: string) => {
	const dec = (b.split(/[.,]/)[1] ?? "").length, A = parseFloat(a.replace(",", ".")), B = parseFloat(b.replace(",", "."));
	const v = A + (B - A) * p;
	return (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("pt-BR")).replace(".", dec ? "," : ".");
});

// ---------- movimento das peças (entrada + vida) ----------
type Pose = { dx: number; dy: number; r: number; s: number; op: number; sy: number };
const pose = (b: It, T: number, fim: number): Pose => {
	const a = T - b.t, de = b.de ?? 0.42;
	const p = interpolate(a, [0, de], [0, 1], cl);
	let dx = 0, dy = 0, r = 0, s = 1, op = 1, sy = 1;
	switch (b.entra ?? "pousa") {
		case "pousa": { const q = back(1.6)(p); dy = (1 - q) * -90; s = 1 + (1 - q) * 0.1; op = Math.min(1, p * 4); break; }
		case "sobe": { const q = eo(p); dy = (1 - q) * 900; break; }
		case "desce": { const q = back(1.2)(p); dy = (1 - q) * -900; break; }
		case "esq": { const q = eo(p); dx = (1 - q) * -1100; r = (1 - q) * -8; break; }
		case "dir": { const q = eo(p); dx = (1 - q) * 1100; r = (1 - q) * 8; break; }
		case "cresce": { s = back(2)(p); op = Math.min(1, p * 5); break; }
		case "desdobra": { sy = back(1.4)(p); break; }
		case "corte": break;
	}
	const v = Math.max(0, a);
	// deriva constante (px/s, graus/s) — a peça nunca fica parada
	dx += (b.vx ?? 0) * v; dy += (b.vy ?? 0) * v; r += (b.vr ?? 0) * v; s *= 1 + (b.vz ?? 0) * v;
	const f = b.freq ?? 1, amp = b.amp ?? 1;
	switch (b.mov) {
		case "fantoche": r += Math.sin(v * f * 2 * Math.PI) * 5 * amp; dy += Math.abs(Math.sin(v * f * 2 * Math.PI)) * -10 * amp; break;
		case "anda": dy += -Math.abs(Math.sin(v * f * Math.PI * 2.2)) * 14 * amp; r += Math.sin(v * f * Math.PI * 2.2) * 2.2 * amp; break;
		case "flutua": dy += Math.sin(v * f * 2.2) * 12 * amp; r += Math.sin(v * f * 1.6) * 1.5 * amp; break;
		case "pulsa": s *= 1 + Math.sin(v * f * 6) * 0.025 * amp; break;
		case "treme": dx += (rnd(Math.floor(v * 20) + 3) - 0.5) * 8 * amp; dy += (rnd(Math.floor(v * 20) + 9) - 0.5) * 8 * amp; break;
		case "balanca": r += Math.sin(v * f * 2.6) * 3 * amp; break;
	}
	// saída (ate): sai acelerando
	const ate = b.ate ?? fim;
	if (b.sai && T > ate - 0.3) { const q = Easing.in(Easing.cubic)(interpolate(T, [ate - 0.3, ate], [0, 1], cl)); if (b.sai === "cima") dy -= q * 1200; else if (b.sai === "esq") dx -= q * 1300; else if (b.sai === "dir") dx += q * 1300; else if (b.sai === "baixo") dy += q * 1200; else op *= 1 - q; }
	return { dx, dy, r, s, op, sy };
};

const sombra = "drop-shadow(5px 9px 7px rgba(45,32,20,.38))";
const MONO = "grayscale(1) contrast(1.28) brightness(1.04) sepia(.14)";

// ---------- etiqueta de código (preta, mono, 1–2 linhas, valores contando) ----------
const Etiqueta: React.FC<{ linhas: string[]; p: number; tam?: number; vis: number }> = ({ linhas, p, tam = 24, vis }) => (
	<div style={{ background: C.etq, color: "#EDE6D6", fontFamily: F.mono, fontSize: tam, lineHeight: 1.22, padding: `${tam * 0.3}px ${tam * 0.45}px`, borderRadius: 3, whiteSpace: "pre", boxShadow: "2px 4px 6px rgba(0,0,0,.25)", opacity: vis }}>
		{linhas.map((l, i) => <div key={i} style={{ color: i ? "#F3EEE2" : "#C9C2B0", fontWeight: i ? 700 : 500 }}>{contar(l, p)}</div>)}
	</div>
);

// ---------- item ----------
const Item: React.FC<{ b: It; T: number; base: string; fim: number; irmaos: It[] }> = ({ b, T, base, fim, irmaos }) => {
	if (T < b.t - 0.001 || (b.ate != null && !b.sai && T > b.ate)) return null;
	const P = pose(b, T, fim);
	const a = T - b.t;
	const pc = Easing.out(Easing.quad)(interpolate(Math.floor(a * 12) / 12, [b.cd ?? 0.15, (b.cd ?? 0.15) + (b.cdur ?? 0.6)], [0, 1], cl)); // contagem em degraus de 12 Hz
	const wrap = (ch: React.ReactNode, w?: number, piv = "50% 50%") => (
		<div style={{ position: "absolute", left: b.x, top: b.y, width: 0, height: 0, opacity: P.op, zIndex: b.z }}>
			<div style={{ position: "absolute", left: 0, top: 0, transform: `translate(-50%,-50%) translate(${P.dx}px,${P.dy}px) rotate(${(b.rot ?? 0) + P.r}deg) scale(${P.s * (b.esp ? -1 : 1)},${P.s * P.sy})`, transformOrigin: piv, width: w }}>{ch}</div>
		</div>
	);
	switch (b.tipo) {
		case "img": {
			const src = staticFile(`${base}/assets/fotos/${b.src}`);
			const filtro = [b.mono ? MONO : "", b.cor ? `hue-rotate(${b.cor}deg) saturate(${b.sat ?? 1.1})` : "", b.moldura ? "" : sombra].filter(Boolean).join(" ") || undefined;
			let el = <Img src={src} style={{ width: b.w, display: "block", filter: filtro }} />;
			if (b.rasg != null) el = <div style={{ filter: sombra }}><div style={{ clipPath: bordaRasgada(b.rasg, 1.4, 30), background: "#F1E9DA", padding: 10 }}><Img src={src} style={{ width: b.w, display: "block", filter: b.mono ? MONO : undefined }} /></div></div>;
			if (b.moldura === "polaroid") el = <div style={{ background: "#F4EFE3", padding: "16px 16px 64px", boxShadow: "6px 12px 16px rgba(45,32,20,.4)", position: "relative" }}><Img src={src} style={{ width: b.w, display: "block", filter: b.mono ? MONO : undefined }} />{b.leg && <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontFamily: F.maq, fontSize: 28, color: C.tinta }}>{b.leg}</div>}</div>;
			return wrap(el, undefined, b.piv ?? "50% 50%");
		}
		case "sol": return wrap(<Img src={TX("sol.png")} style={{ width: b.w ?? 560, display: "block" }} />);
		case "colina": return wrap(<Img src={TX(`colina_${b.n ?? 0}.png`)} style={{ width: b.w ?? 1500, display: "block" }} />);
		case "folhas": {
			const n = b.n ?? 8, W = b.w ?? 1080, H = b.h ?? 1400;
			return <div style={{ position: "absolute", left: b.x - W / 2, top: b.y - H / 2, width: W, height: H, pointerEvents: "none" }}>{Array.from({ length: n }, (_, i) => {
				const sd = (b.seed ?? 1) * 31 + i, v = a * (0.5 + rnd(sd) * 0.6);
				const x = rnd(sd + 1) * W + Math.sin(v * 2 + i) * 60 + (b.vento ?? 70) * v, y = (rnd(sd + 2) * H + v * (b.queda ?? 140)) % (H + 100) - 50;
				return <Img key={i} src={TX(`folha_${i % 6}.png`)} style={{ position: "absolute", left: x, top: y, width: 34 + rnd(sd + 3) * 40, transform: `rotate(${v * (rnd(sd + 4) * 300 - 150) + rnd(sd) * 360}deg) scaleX(${Math.cos(v * 3 + i)})`, filter: "drop-shadow(2px 4px 3px rgba(40,30,20,.3))", opacity: Math.min(1, a * 3) }} />;
			})}</div>;
		}
		case "caixa": {
			// caixa de seleção coral com 4 alças; desenha em 0,3 s; segue a peça `seguir` (índice no plano)
			const alvo = b.seguir != null ? irmaos[b.seguir] : null;
			const pa = alvo ? pose(alvo, T, fim) : { dx: 0, dy: 0 };
			const w = b.w, h = b.h, pr = eo(interpolate(a, [0, 0.3], [0, 1], cl)), per = 2 * (w + h);
			const lado = b.lado ?? "tl";
			const lp: React.CSSProperties = { position: "absolute", ...(lado.includes("t") ? { bottom: h + 8 } : { top: h + 8 }), ...(lado.includes("l") ? { left: -2 } : { right: -2 }), ...(lado === "dentro" ? { top: 10, left: 10, bottom: undefined } : {}) };
			return (
				<div style={{ position: "absolute", left: b.x - w / 2 + pa.dx, top: b.y - h / 2 + pa.dy, width: w, height: h, zIndex: b.z ?? 50 }}>
					<svg width={w + 20} height={h + 20} style={{ position: "absolute", left: -10, top: -10, overflow: "visible" }}>
						<rect x={10} y={10} width={w} height={h} fill="none" stroke={C.coral} strokeWidth={3} strokeDasharray={per} strokeDashoffset={per * (1 - pr)} />
						{pr > 0.95 && [[10, 10], [10 + w, 10], [10, 10 + h], [10 + w, 10 + h]].map(([x, y], i) => <rect key={i} x={x - 6} y={y - 6} width={12} height={12} fill="#F4EDE0" stroke={C.coral} strokeWidth={2.5} />)}
						{b.piv && pr > 0.95 && <><line x1={10 + w / 2} y1={10 + h / 2} x2={10 + w / 2 + b.piv[0]} y2={10 + h / 2 + b.piv[1]} stroke={C.coral} strokeWidth={2} strokeDasharray="7 6" /><rect x={4 + w / 2 + b.piv[0]} y={4 + h / 2 + b.piv[1]} width={12} height={12} fill={C.coral} transform={`rotate(45 ${10 + w / 2 + b.piv[0]} ${10 + h / 2 + b.piv[1]})`} /></>}
					</svg>
					{b.linhas && <div style={lp}><Etiqueta linhas={b.linhas} p={pc} tam={b.tam} vis={interpolate(a, [0.12, 0.2], [0, 1], cl)} /></div>}
				</div>
			);
		}
		case "etq": return wrap(<Etiqueta linhas={b.linhas} p={pc} tam={b.tam ?? 26} vis={1} />);
		case "palavra": {
			// carimbo: entra grande e bate (0,18 s), letras coral com borda creme de recorte
			const q = interpolate(a, [0, 0.2], [0, 1], cl), s = 1.45 - 0.45 * Easing.out(Easing.exp)(q) + (q >= 1 ? Math.exp(-(a - 0.2) * 14) * Math.sin((a - 0.2) * 40) * 0.025 : 0);
			const txt = contar(b.txt, pc);
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, width: 0, height: 0, opacity: Math.min(1, q * 3) * P.op, zIndex: b.z ?? 60 }}>
					<div style={{ position: "absolute", transform: `translate(-50%,-50%) translate(${P.dx}px,${P.dy}px) rotate(${b.rot ?? -2}deg) scale(${s})`, fontFamily: b.fonte === "pop" ? F.pop : F.palavra, fontWeight: 400, fontSize: b.tam ?? 200, color: b.cor ?? C.coral, whiteSpace: "nowrap", letterSpacing: 4, lineHeight: 1, WebkitTextStroke: "7px #F4EDE0", paintOrder: "stroke fill", filter: "drop-shadow(3px 7px 6px rgba(60,30,20,.4))" }}>{txt}</div>
				</div>
			);
		}
		case "faixa": {
			// faixa de papel rasgado no topo com selo "passo N" (entra descendo)
			return wrap(
				<div style={{ position: "relative", filter: "drop-shadow(3px 6px 5px rgba(45,32,20,.35))" }}>
					<div style={{ position: "relative", clipPath: bordaRasgada(b.seed ?? 4, 1.2, 40), background: `linear-gradient(180deg,#EFE6CF,${C.faixa})`, padding: b.passo ? "40px 60px 22px" : "26px 60px 22px", fontFamily: F.leg, fontWeight: 500, fontSize: b.tam ?? 50, color: C.tinta, whiteSpace: "nowrap", textAlign: "center", width: b.w ?? 820, boxSizing: "border-box" }}>
						{b.passo && <div style={{ position: "absolute", left: 34, top: 12, background: "#D9B75C", fontFamily: F.maq, fontSize: 22, lineHeight: 1.2, padding: "2px 10px", transform: "rotate(-3deg)", color: C.tinta }}>{b.passo}</div>}
						{b.txt}
					</div>
				</div>, undefined, "50% 0%");
		}
		case "nota": {
			const n = Math.floor(Math.max(0, a - 0.25) * (b.cps ?? 26)), txt = b.txt.slice(0, n), cur = Math.floor(a * 2.5) % 2 === 0 || n < b.txt.length;
			return wrap(
				<div style={{ width: b.w ?? 620, minHeight: b.h, background: "#F1EAD9", padding: "26px 30px", fontFamily: F.maq, fontSize: b.tam ?? 34, lineHeight: 1.35, color: C.tinta, boxShadow: "4px 9px 12px rgba(45,32,20,.35)", clipPath: bordaRasgada((b.seed ?? 2) + 9, 0.8, 30), whiteSpace: "pre-wrap" }}>
					{txt}<span style={{ opacity: cur ? 1 : 0, background: C.tinta, display: "inline-block", width: 3, height: "1em", verticalAlign: "-0.15em", marginLeft: 2 }} />
				</div>);
		}
		case "tag": {
			// etiqueta de papel kraft pendurada por barbante; balança em pivô (fantoche)
			const fio = b.fio ?? 300;
			return wrap(
				<div style={{ position: "relative", width: b.w ?? 560 }}>
					<div style={{ position: "absolute", left: "50%", top: -fio, width: 2, height: fio + 30, background: "#5A4C3A" }} />
					<div style={{ background: `radial-gradient(circle at 50% 26px, transparent 13px, #4b3c2a 14px, #4b3c2a 17px, ${C.kraft} 18px)`, clipPath: "polygon(16% 0,84% 0,100% 16%,100% 100%,0 100%,0 16%)", padding: "62px 30px 34px", textAlign: "center", boxShadow: "inset 0 0 40px rgba(110,80,40,.25)", filter: "drop-shadow(4px 8px 7px rgba(45,32,20,.4))" }}>
						{b.sup && <div style={{ fontFamily: F.maq, fontSize: 30, color: C.tinta }}>{b.sup}</div>}
						<div style={{ fontFamily: F.palavra, fontSize: b.tam ?? 96, color: C.tinta, lineHeight: 1.02, margin: "6px 0 12px" }}>{b.txt}</div>
						{b.sub && <div style={{ borderTop: `2px solid ${C.tinta}`, paddingTop: 10, fontFamily: F.maq, fontSize: 24, color: C.tinta }}>{b.sub}</div>}
					</div>
				</div>, undefined, "50% -40%");
		}
		case "barra": {
			const n = b.n ?? 10, p = interpolate(Math.floor(a * 12) / 12, [0.2, 0.2 + (b.dur ?? 1.4)], [b.de0 ?? 0, b.ate0 ?? n], cl), k = Math.floor(p);
			return wrap(
				<div style={{ background: C.etq, padding: "10px 14px", borderRadius: 3, fontFamily: F.mono, color: "#EDE6D6", fontSize: 24 }}>
					<div style={{ color: "#C9C2B0", marginBottom: 6 }}>{b.lab}</div>
					<div style={{ display: "flex", gap: 6, alignItems: "center" }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: 18, height: 22, background: i < k ? "#EDE6D6" : "transparent", border: "2px solid #EDE6D6" }} />)}<span style={{ marginLeft: 10, fontWeight: 700 }}>{b.fmt ? contar(b.fmt, p / n) : `${k}/${n}`}</span></div>
				</div>);
		}
		case "linha": {
			// conector tracejado coral com losangos nas pontas; desenha em `d` s
			const pts: number[][] = b.pts, pr = eo(interpolate(a, [0, b.d ?? 0.4], [0, 1], cl));
			let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
			const fimP = pts[pts.length - 1];
			return (
				<svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: b.z ?? 40 }} width={1} height={1}>
					<defs><mask id={`m${b.t}${pts[0][0]}`}><path d={`M${pts.map((p) => p.join(" ")).join(" L")}`} stroke="#fff" strokeWidth={10} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - pr)} /></mask></defs>
					<path d={`M${pts.map((p) => p.join(" ")).join(" L")}`} stroke={b.cor ?? C.coral} strokeWidth={b.lw ?? 3} fill="none" strokeDasharray="10 8" mask={`url(#m${b.t}${pts[0][0]})`} />
					{[pts[0], ...(pr > 0.97 ? [fimP] : [])].map((p, i) => <rect key={i} x={p[0] - 7} y={p[1] - 7} width={14} height={14} fill={b.cor ?? C.coral} transform={`rotate(45 ${p[0]} ${p[1]})`} />)}
				</svg>
			);
		}
		case "xis": {
			const w = b.w ?? 200, p1 = eo(interpolate(a, [0, 0.16], [0, 1], cl)), p2 = eo(interpolate(a, [0.14, 0.3], [0, 1], cl)), L = w * 1.42;
			return <svg style={{ position: "absolute", left: b.x - w / 2, top: b.y - w / 2, overflow: "visible", zIndex: 70 }} width={w} height={w}>
				<path d={`M0 0 L${w} ${w}`} stroke={C.coral} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p1)} />
				<path d={`M${w} 0 L0 ${w}`} stroke={C.coral} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p2)} />
			</svg>;
		}
		case "folha": {
			// PAPEL POP (ref. cartaz Vox, 18/12/2026): folha rasgada com título gigante condensado em tinta preta; *palavra* = cor de destaque
			const W = b.w ?? 940, tam = b.tam ?? 230, linhas = String(b.txt).split("\n");
			const ac = (l: string) => l.split("*").map((p, i) => (i % 2 ? <span key={i} style={{ color: b.ac ?? "#D9421C" }}>{p}</span> : p));
			return wrap(
				<div style={{ position: "relative", filter: "drop-shadow(9px 16px 11px rgba(50,10,0,.42))" }}>
					<div style={{ clipPath: bordaRasgada(b.seed ?? 3, 1.7, 36), background: b.papel ?? "#F3EBD8", width: W, padding: `${tam * 0.26}px ${tam * 0.14}px ${tam * 0.3}px`, boxSizing: "border-box", textAlign: "center", backgroundImage: "radial-gradient(rgba(60,40,10,.07) 1px, transparent 1.5px)", backgroundSize: "8px 8px" }}>
						{linhas.map((l, i) => <div key={i} style={{ fontFamily: F.pop, fontSize: tam, lineHeight: 0.98, color: b.cor ?? "#17140F", textTransform: "uppercase", letterSpacing: 3, whiteSpace: "nowrap" }}>{ac(l)}</div>)}
						{b.sub && <div style={{ marginTop: tam * 0.12, fontFamily: F.maq, fontSize: b.tsub ?? 40, color: "#3A3126" }}>{b.sub}</div>}
					</div>
				</div>);
		}
		case "confete": {
			const n = b.n ?? 22, cores: string[] = b.cores ?? ["#F3EBD8", "#F2B632", "#17140F", "#F3EBD8", "#E98A2B"];
			return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, pointerEvents: "none", zIndex: b.z ?? 0 }}>{Array.from({ length: n }, (_, i) => {
				const sd = (b.seed ?? 1) * 17 + i, v = a * (0.6 + rnd(sd) * 0.7), w = 40 + rnd(sd + 3) * 80, y = -160 + rnd(sd + 2) * (b.alt ?? 500) + v * (b.queda ?? 520);
				if (y > 2000) return null;
				const x = rnd(sd + 1) * 1080 + Math.sin(v * 3 + i) * 60;
				return <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: w * (0.35 + rnd(sd + 5) * 0.5), background: cores[i % cores.length], clipPath: bordaRasgada(sd, 2.4, 14), transform: `rotate(${v * (rnd(sd + 4) * 400 - 200) + rnd(sd) * 360}deg) scaleX(${0.5 + Math.abs(Math.cos(v * 2.5 + i)) * 0.5})`, filter: "drop-shadow(4px 7px 5px rgba(40,10,0,.35))", opacity: Math.min(1, a * 5) }} />;
			})}</div>;
		}
		case "gif": {
			// meme da biblioteca dentro de uma polaroid levemente sépia (combina com o papel)
			const w = b.w, h = (w * b.gh) / b.gw, q = Math.floor(Math.max(0, a) * b.fps) % b.n, lin = Math.ceil(b.n / b.cols);
			return wrap(
				<div style={{ background: "#F4EFE3", padding: `${w * 0.04}px ${w * 0.04}px ${b.leg ? w * 0.17 : w * 0.04}px`, boxShadow: "6px 12px 16px rgba(45,32,20,.4)", position: "relative" }}>
					<div style={{ position: "relative", width: w, height: h, overflow: "hidden", filter: "sepia(.3) contrast(1.05)" }}>
						<Img src={staticFile(`${base}/assets/memes/${b.src}.webp`)} style={{ position: "absolute", width: w * b.cols, height: h * lin, left: -(q % b.cols) * w, top: -Math.floor(q / b.cols) * h, maxWidth: "none" }} />
					</div>
					{b.leg && <div style={{ position: "absolute", left: 0, right: 0, bottom: w * 0.035, textAlign: "center", fontFamily: F.maq, fontSize: b.tleg ?? w * 0.075, color: C.tinta }}>{b.leg}</div>}
				</div>);
		}
		case "cta": {
			const clique = a > 1.1;
			return wrap(
				<div style={{ display: "flex", alignItems: "center", gap: 30, background: C.faixa, padding: "30px 40px", clipPath: bordaRasgada(11, 0.8, 40), boxShadow: "inset 0 0 50px rgba(110,80,40,.2)" }}>
					<Img src={staticFile(`${base}/assets/avatar.png`)} style={{ width: 150, height: 150, borderRadius: 150, objectFit: "cover", filter: MONO, border: "5px solid #F4EFE3" }} />
					<div>
						<div style={{ fontFamily: F.palavra, fontSize: 70, color: C.tinta, lineHeight: 1 }}>Well Machado</div>
						<div style={{ fontFamily: F.mono, fontSize: 30, color: C.sepia, marginTop: 6 }}>@well.free</div>
					</div>
					<div style={{ fontFamily: F.maq, fontSize: 38, color: "#fff", background: clique ? "#4E7A4A" : C.coral, padding: "18px 26px", transform: `scale(${clique ? 1 + 0.12 * Math.exp(-(a - 1.1) * 12) : 1}) rotate(-2deg)`, whiteSpace: "nowrap" }}>{clique ? "seguindo ✓" : "seguir"}</div>
				</div>);
		}
	}
	return null;
};

// ---------- legenda: serifa branca, 1–4 palavras, centro y≈80 % ----------
const Legenda: React.FC<{ r: RoteiroC; T: number }> = ({ r, T }) => {
	const pop = r.fundo === "cor";
	const grupos = React.useMemo(() => {
		const g: { ini: number; fim: number; ps: Palavra[] }[] = [];
		let a: Palavra[] = [];
		const fecha = () => { if (a.length) g.push({ ini: a[0].start, fim: a[a.length - 1].end + 0.35, ps: a }); a = []; };
		(r.palavras ?? []).forEach((w) => {
			if (a.length && ([...a, w].map((x) => x.word).join(" ").length > 20 || a.length >= 4)) fecha();
			a.push(w);
			if (/[.?!:,;]$/.test(w.word)) fecha();
		});
		fecha();
		g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? 1e9)));
		return g;
	}, [r.palavras]);
	const dest = React.useMemo(() => new Set((r.destaques ?? []).map(norm)), [r.destaques]);
	const g = grupos.find((x) => T >= x.ini - 0.04 && T < x.fim);
	if (!g) return null;
	const op = interpolate(T, [g.ini - 0.04, g.ini + 0.04], [0, 1], cl);
	return (
		<div style={pop ? { position: "absolute", left: 50, right: 50, top: 1530, textAlign: "center", opacity: op, fontFamily: F.leg2, fontSize: 66, color: "#FFFFFF", WebkitTextStroke: "11px #6E1511", paintOrder: "stroke fill", lineHeight: 1.12, filter: "drop-shadow(0 4px 5px rgba(40,5,0,.45))" } : { position: "absolute", left: 40, right: 40, top: 1500, textAlign: "center", opacity: op, fontFamily: F.leg, fontWeight: 500, fontSize: 70, color: "#FFFDF7", textShadow: "0 2px 3px rgba(30,20,10,.75), 0 0 18px rgba(30,20,10,.55)", lineHeight: 1.1 }}>
			{g.ps.map((w, k) => <span key={k} style={{ opacity: T < w.start - 0.05 ? 0 : 1, fontStyle: !pop && dest.has(norm(w.word)) ? "italic" : "normal", color: dest.has(norm(w.word)) ? (pop ? "#FFD23F" : "#FFE6B8") : undefined }}>{w.word}{k < g.ps.length - 1 ? " " : ""}</span>)}
		</div>
	);
};

// PAPEL POP: cor chapada forte por plano + retícula de pontos embaixo + manchas escuras de papel (ref. cartaz Vox)
const FundoCor: React.FC<{ cor: string; seed: number }> = ({ cor, seed }) => (
	<div style={{ position: "absolute", left: -110, top: -190, width: 1300, height: 2300, background: cor, overflow: "hidden" }}>
		{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: rnd(seed * 3 + i) * 1100, top: rnd(seed * 5 + i + 9) * 2000, width: 90 + rnd(seed + i) * 130, height: 50 + rnd(seed + i + 4) * 80, background: "rgba(40,6,0,.22)", borderRadius: "50%", filter: "blur(9px)", transform: `rotate(${rnd(seed + i) * 90}deg)` }} />)}
		<div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(30,4,0,.16) 1.6px, transparent 2.1px)", backgroundSize: "11px 11px", WebkitMaskImage: "linear-gradient(to bottom, transparent 35%, #000 100%)", maskImage: "linear-gradient(to bottom, transparent 35%, #000 100%)" }} />
	</div>
);

const PlanoV: React.FC<{ p: Plano; T: number; fim: number; base: string; fundo?: string }> = ({ p, T, fim, base, fundo }) => {
	const Q = fundo === "quadro"; // fundo = quadro branco filmado da ref. 87 (assets/fotos/quadro_N.jpg, colagem.py fundo_quadro())
	const k = interpolate(T, [p.t, fim], [0, 1], { ...cl, easing: eio });
	const v = (a?: number[], d = 0) => (a ? a[0] + (a[1] - a[0]) * k : d);
	const z = v(p.cam?.z, 1), x = v(p.cam?.x), y = v(p.cam?.y), r = v(p.cam?.r);
	return (
		<AbsoluteFill style={{ overflow: "hidden", background: C.papel }}>
			<div style={{ position: "absolute", inset: 0, transform: `translate(540px,960px) rotate(${r + (p.vira ? 180 : 0)}deg) scale(${z}) translate(${-540 - x}px,${-960 - y}px)` }}>
				{fundo === "cor" ? <FundoCor cor={p.cor ?? "#E8472B"} seed={p.t} /> : <Img src={Q ? staticFile(`${base}/assets/fotos/quadro_${p.papel ?? 0}.jpg`) : TX(`papel_${p.papel ?? 0}.jpg`)} style={{ position: "absolute", left: -110, top: -190, width: 1300, height: 2300, maxWidth: "none" }} />}
				{p.itens.map((b, i) => <Item key={i} b={b} T={T} base={base} fim={fim} irmaos={p.itens} />)}
			</div>
		</AbsoluteFill>
	);
};

export const VideoColagem: React.FC<RoteiroC> = (r) => {
	const T = useCurrentFrame() / FPS;
	const dur = useVideoConfig().durationInFrames;
	const total = dur / FPS;
	const i = Math.max(0, r.planos.findIndex((p, k) => T >= p.t && T < (r.planos[k + 1]?.t ?? 1e9)));
	const p = r.planos[i];
	return (
		<AbsoluteFill style={{ background: C.papel }}>
			{p && <PlanoV p={p} T={T} fim={r.planos[i + 1]?.t ?? total} base={r.base} fundo={r.fundo} />}
			{/* faixa escura suave atrás da legenda (ref.: banda cinza translúcida) + vinheta de papel velho */}
			<AbsoluteFill style={{ background: r.fundo === "cor" ? "radial-gradient(ellipse at 50% 45%, transparent 62%, rgba(60,8,0,.28) 125%)" : r.fundo === "quadro" ? "linear-gradient(180deg, transparent 70%, rgba(30,30,34,.38) 77%, rgba(30,30,34,.46) 84%, transparent 93%)" : "linear-gradient(180deg, transparent 72%, rgba(40,30,20,.20) 78%, rgba(40,30,20,.26) 84%, transparent 92%)" }} />
			<AbsoluteFill style={{ background: r.fundo === "cor" ? "none" : r.fundo === "quadro" ? "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(40,40,45,.16) 125%)" : "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(70,50,30,.22) 120%)" }} />
			<Legenda r={r} T={T} />
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(f) => (r.volumeTrilha ?? 0.06) * interpolate(f, [0, 20, dur - 24, dur], [0.6, 1, 1, 0], cl)} />}
			{(r.sons ?? []).map((s, k) => <Sequence key={k} from={Math.round(s.t * FPS)} durationInFrames={45}><Audio src={staticFile(`sfx/${s.arq}`)} volume={s.vol ?? 0.1} /></Sequence>)}
		</AbsoluteFill>
	);
};

export const calcularMetadadosColagem: CalculateMetadataFunction<RoteiroC> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
