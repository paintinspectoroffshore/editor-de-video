// Carrossel ANIMADO no DNA do padrão 01 (quadro branco filmado, ímãs, azul/vermelho/grafite)
// fundido com a ref. 57 (diagrama que se monta: cartões pousando, setas desenhadas, ponto correndo, cartões acendendo).
// 1 página = 1 vídeo 1080×1350. v2 (01/12/2026): layouts automáticos (sem coordenadas), ícones de linha (lucide),
// perfil + barra de progresso no topo, notas a marcador no lugar de balões infantis. Doc: skill `carrossel-animado`.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import * as Lucide from "lucide-react";

const FPS = 30;
const MARCADOR = "'LXGW Marker Gothic', sans-serif";
const INTER = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const COR: Record<string, string> = { grafite: "#2c2d31", azul: "#1f4fc4", vermelho: "#d9321f", cinza: "#8f8d88", verde: "#1f8a5b" };
const cor = (c?: string) => COR[c ?? "azul"] ?? c ?? COR.azul;

type No = {
	id?: string; x?: number; y?: number; w?: number; h?: number; t?: number; rot?: number; cor?: string;
	txt: string; sub?: string; ico?: string; num?: string; img?: string; fala?: string; tag?: string;
};
type Aresta = { de: string; para: string; t?: number; dur?: number; curva?: number; txt?: string; cor?: string; ponto?: boolean };
type Pagina = {
	dur: number; kicker: string; titulo: string; sub?: string; fonte?: string;
	layout?: "estrela" | "loop" | "cobra" | "grade" | "livre"; cols?: number; area?: [number, number]; inicio?: number; passo?: number; ligar?: boolean;
	nos: No[]; arestas?: Aresta[];
	circuito?: boolean | { arestas?: number[]; t?: number; passo?: number; voltas?: number; contador?: { x: number; y: number; txt: string } };
	notas?: { x: number; y: number; txt: string; t: number; para?: [number, number]; tam?: number; rot?: number; cor?: string }[];
	gifs?: { src: string; x: number; y: number; w: number; t: number; rot?: number; leg?: string; gw: number; gh: number; n: number; cols: number; fps: number }[];
	fotos?: { src: string; x: number; y: number; w: number; t: number; rot?: number; leg?: string }[];
	carimbos?: { x: number; y: number; txt: string; t: number; rot?: number; tam?: number }[];
	legendas?: { t: number; txt: string }[];
	seguir?: number;
};
export type RoteiroCarAnim = { base: string; pagina: number; total?: number; paginas: Pagina[] };

export const calcularMetadadosCarAnim: CalculateMetadataFunction<RoteiroCarAnim> = ({ props }) => ({
	durationInFrames: Math.round((props.paginas[props.pagina]?.dur ?? 8) * FPS), fps: FPS, width: 1080, height: 1350,
});

const lim = (v: number) => Math.max(0, Math.min(1, v));
const prog = (T: number, t: number, d = 0.45) => Easing.out(Easing.cubic)(lim((T - t) / d));
const pouso = (T: number, t: number) => {
	const p = lim((T - t) / 0.5);
	return { op: lim((T - t) / 0.12), s: interpolate(Easing.out(Easing.back(1.8))(p), [0, 1], [1.18, 1]), y: (1 - Easing.out(Easing.cubic)(p)) * -50 };
};
const partes = (s: string) => s.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p.startsWith("*") ? { k: true, s: p.slice(1, -1) } : { k: false, s: p }));

// ---------- layouts: posição, tamanho, tempo e setas automáticos ----------
type NoP = Required<Pick<No, "x" | "y" | "w" | "h" | "t">> & No & { id: string };
const montar = (pg: Pagina) => {
	const [y0, y1] = pg.area ?? [390, 1060];
	const L = pg.layout ?? "livre", n = pg.nos.length, ini = pg.inicio ?? 0.7, passo = pg.passo ?? 0.8;
	const cy = (y0 + y1) / 2;
	const nos: NoP[] = pg.nos.map((no, i) => {
		let x = no.x ?? 540, y = no.y ?? cy, w = no.w ?? 290, h = no.h ?? 200;
		if (L === "estrela") {
			if (i === 0) { w = no.w ?? 320; h = no.h ?? 230; }
			else {
				// satélites em volta do centro, encostados nas bordas (x ±345, y até a borda da área)
				const k = n - 1, ang = (j: number) => (-90 + (360 * (j - 0.5)) / k) * (Math.PI / 180), a = ang(i);
				const js = Array.from({ length: k }, (_, j) => ang(j + 1)), mc = Math.max(...js.map((v) => Math.abs(Math.cos(v)))), ms = Math.max(...js.map((v) => Math.abs(Math.sin(v))));
				x = no.x ?? 540 + (Math.cos(a) * 345) / mc; y = no.y ?? cy + (Math.sin(a) * ((y1 - y0) / 2 - h / 2 - 8)) / ms;
			}
		} else if (L === "loop") {
			const a = (-90 + (360 * i) / n) * (Math.PI / 180);
			x = no.x ?? 540 + Math.cos(a) * 330; y = no.y ?? cy + Math.sin(a) * ((y1 - y0) / 2 - 105);
		} else if (L === "cobra" || L === "grade") {
			const cols = pg.cols ?? 3, lin = Math.ceil(n / cols), r = Math.floor(i / cols);
			let c = i % cols;
			if (L === "cobra" && r % 2 === 1) c = cols - 1 - c;
			const cw = 960 / cols, rh = (y1 - y0) / lin;
			w = no.w ?? Math.min(cw - 50, 440); h = no.h ?? Math.min(rh - 50, 210);
			x = no.x ?? 60 + cw * (c + 0.5); y = no.y ?? y0 + rh * (r + 0.5);
		}
		return { ...no, id: no.id ?? `n${i}`, x, y, w, h, t: no.t ?? ini + i * passo };
	});
	let arestas: Aresta[] = pg.arestas ?? [];
	const ligar = pg.ligar ?? (L !== "grade" && L !== "livre");
	if (!pg.arestas && ligar) {
		if (L === "estrela") arestas = nos.slice(1).map((b) => ({ de: b.id, para: nos[0].id, curva: 30 }));
		else arestas = nos.slice(0, L === "loop" ? n : n - 1).map((a, i) => ({ de: a.id, para: nos[(i + 1) % n].id, curva: L === "loop" ? -90 : 0 }));
	}
	const porId = Object.fromEntries(nos.map((b) => [b.id, b]));
	arestas = arestas.map((a) => ({ ...a, t: a.t ?? (L === "estrela" ? (porId[a.de]?.t ?? 0) + 0.25 : Math.max(porId[a.de]?.t ?? 0, porId[a.para]?.t ?? 0) - 0.3) }));
	let C = pg.circuito === true ? {} : pg.circuito || null;
	if (C) {
		const ult = Math.max(...nos.map((b) => b.t), ...arestas.map((a) => a.t ?? 0));
		C = { arestas: C.arestas ?? arestas.map((_, i) => i), t: C.t ?? ult + 0.6, passo: C.passo ?? 0.6, voltas: C.voltas, contador: C.contador };
	}
	const legendas = [...nos.filter((b) => b.fala).map((b) => ({ t: b.t, txt: b.fala! })), ...(pg.legendas ?? [])].sort((a, b) => a.t - b.t);
	return { nos, porId, arestas, C: C as { arestas: number[]; t: number; passo: number; voltas?: number; contador?: { x: number; y: number; txt: string } } | null, legendas };
};

// ---------- peças ----------
const Ima: React.FC<{ c?: string; s?: number; style?: React.CSSProperties }> = ({ c = "#33353b", s = 26, style }) => (
	<div style={{ position: "absolute", width: s, height: s, borderRadius: s, background: `radial-gradient(circle at 34% 28%, #ffffffaa 0%, ${c} 40%, ${c} 62%, #00000066 130%)`, boxShadow: `${s * 0.12}px ${s * 0.2}px ${s * 0.2}px #2a241e77`, ...style }} />
);
const papel: React.CSSProperties = { background: "linear-gradient(170deg,#ffffff,#f4f3ef)", boxShadow: "0 1px 0 #fff inset, 0 18px 30px -12px #2a241e55, 0 3px 6px #2a241e22" };

const Icone: React.FC<{ nome?: string; c: string; s?: number }> = ({ nome, c, s = 40 }) => {
	const I = nome ? (Lucide as unknown as Record<string, React.FC<{ size: number; color: string; strokeWidth: number }>>)[nome] : null;
	return I ? <I size={s} color={c} strokeWidth={2} /> : null;
};

const Titulo: React.FC<{ txt: string; T: number }> = ({ txt, T }) => {
	const tam = Math.min(88, 1000 / (txt.replace(/\*/g, "").length * 0.5));
	return (
		<div style={{ position: "absolute", left: 0, right: 0, top: 186, textAlign: "center", fontFamily: MARCADOR, fontSize: tam, lineHeight: 1.08, whiteSpace: "nowrap", color: COR.grafite, opacity: prog(T, 0.05, 0.3) }}>
			{partes(txt).map((p, i) => p.k ? (
				<span key={i} style={{ position: "relative", color: COR.azul, display: "inline-block" }}>
					{p.s}
					<svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{ position: "absolute", left: "-3%", bottom: -12, width: "106%", height: 20, overflow: "visible" }}>
						<path d="M2 8 C 25 3, 55 2, 98 6" pathLength={1} fill="none" stroke={COR.azul} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - prog(T, 0.4, 0.5)} style={{ strokeWidth: 7 }} />
					</svg>
				</span>
			) : <span key={i}>{p.s}</span>)}
		</div>
	);
};

const Cartao: React.FC<{ n: NoP; T: number; aceso: number; arq: (s: string) => string; idx: number }> = ({ n, T, aceso, arq, idx }) => {
	if (T < n.t) return null;
	const P = pouso(T, n.t), c = cor(n.cor), { w, h } = n, horiz = w >= 400 && !n.img;
	const glow = aceso > 0 ? `, 0 0 0 ${8 * aceso}px ${c}2a, 0 0 46px ${c}${Math.round(aceso * 80 + 10).toString(16).padStart(2, "0")}` : "";
	return (
		<div style={{ position: "absolute", left: n.x - w / 2, top: n.y - h / 2, width: w, height: h, opacity: P.op, transform: `translateY(${P.y}px) rotate(${n.rot ?? 0}deg) scale(${P.s * (1 + 0.05 * aceso)})` }}>
			<div style={{ ...papel, boxShadow: `${papel.boxShadow}${glow}`, position: "absolute", inset: 0, borderRadius: 16, border: "1.5px solid #2c2d3118", overflow: "hidden", display: "flex", flexDirection: horiz ? "row" : "column", alignItems: "center", justifyContent: horiz ? "flex-start" : "center", gap: horiz ? 22 : 8, boxSizing: "border-box", padding: horiz ? "16px 26px" : "14px 16px" }}>
				<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 6, background: c }} />
				<div style={{ position: "absolute", right: 14, top: 14, fontFamily: MONO, fontWeight: 700, fontSize: 16, color: "#9a9893", letterSpacing: 2 }}>{n.tag ?? String(idx + 1).padStart(2, "0")}</div>
				{n.img ? <Img src={arq(`fotos/${n.img}`)} style={{ height: h * 0.5, maxWidth: w * 0.8, objectFit: "contain" }} />
					: n.num ? null
					: n.ico && <div style={{ flexShrink: 0, width: 74, height: 74, borderRadius: 18, background: `${c}14`, border: `1.5px solid ${c}33`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icone nome={n.ico} c={c} s={40} /></div>}
				<div style={{ display: "flex", flexDirection: "column", alignItems: horiz ? "flex-start" : "center", gap: 4, minWidth: 0 }}>
					{n.num && <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{n.ico && <Icone nome={n.ico} c={c} s={44} />}<span style={{ fontFamily: INTER, fontWeight: 900, fontSize: 64, color: c, letterSpacing: -2, lineHeight: 1 }}>{n.num}</span></div>}
					<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: n.num ? 28 : 34, color: COR.grafite, letterSpacing: -0.5, lineHeight: 1.08, textAlign: horiz ? "left" : "center" }}>{n.txt}</div>
					{n.sub && <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 21, color: "#66676c", textAlign: horiz ? "left" : "center", lineHeight: 1.28, whiteSpace: "pre-line" }}>{n.sub}</div>}
				</div>
			</div>
			<Ima c={n.cor === "vermelho" ? COR.vermelho : n.cor === "grafite" ? "#33353b" : COR.azul} style={{ left: "50%", marginLeft: -13, top: -10 }} />
		</div>
	);
};

const geo = (a: NoP, b: NoP, curva = 0) => {
	const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
	const cx = (a.x + b.x) / 2 - (dy / L) * curva, cy = (a.y + b.y) / 2 + (dx / L) * curva;
	const corta = (n: NoP, px: number, py: number) => {
		const vx = px - n.x, vy = py - n.y, hw = n.w / 2 + 16, hh = n.h / 2 + 16;
		const k = Math.min(hw / Math.abs(vx || 1e-6), hh / Math.abs(vy || 1e-6));
		return [n.x + vx * k, n.y + vy * k];
	};
	const [x0, y0] = corta(a, cx, cy), [x1, y1] = corta(b, cx, cy);
	const pt = (u: number) => [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1];
	return { d: `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`, pt, ang: Math.atan2(y1 - cy, x1 - cx), x0, y0, x1, y1, mx: pt(0.5) };
};

const Legenda: React.FC<{ ls: { t: number; txt: string }[]; T: number }> = ({ ls, T }) => {
	let i = -1;
	ls.forEach((l, k) => { if (T >= l.t) i = k; });
	if (i < 0) return null;
	const l = ls[i], p = prog(T, l.t, 0.25);
	return (
		<div style={{ position: "absolute", left: 0, right: 0, top: 1112, display: "flex", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}>
			<div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(252,252,250,.95)", borderRadius: 14, padding: "15px 30px 15px 20px", boxShadow: "0 14px 30px -10px #1a171455, inset 0 0 0 1.5px #2c2d3114", whiteSpace: "nowrap" }}>
				<div style={{ width: 8, height: 40, borderRadius: 4, background: COR.azul }} />
				<div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 42, letterSpacing: -1, color: "#1f2024" }}>
					{partes(l.txt).map((s, k) => <span key={k} style={{ color: s.k ? COR.azul : undefined }}>{s.s}</span>)}
				</div>
			</div>
		</div>
	);
};

export const CarrosselQuadro: React.FC<RoteiroCarAnim> = (r) => {
	const f = useCurrentFrame(), T = f / FPS;
	const pg = r.paginas[r.pagina], total = r.total ?? r.paginas.length;
	const { nos, porId, arestas, C, legendas } = montar(pg);
	const arq = (s: string) => staticFile(`${r.base}/assets/${s}`);

	// circuito: ponto vermelho percorre as setas; o cartão de chegada acende
	const nC = C?.arestas.length ?? 0, kC = C && T >= C.t ? (T - C.t) / C.passo : -1, fimC = C?.voltas ? C.voltas * nC : Infinity;
	const acesos: Record<string, number> = {};
	let rastro: number[][] = [], volta = 0;
	if (C && kC >= 0 && kC < fimC) {
		rastro = [0, 0.08, 0.16, 0.24].map((d) => {
			const k = Math.max(0, kC - d), e = arestas[C.arestas[Math.floor(k) % nC]];
			return geo(porId[e.de], porId[e.para], e.curva).pt(Easing.inOut(Easing.quad)(k % 1));
		});
	}
	if (C && kC >= 0) volta = Math.floor(Math.min(kC, fimC - 1e-3) / nC) + 1;
	if (C && kC >= 0) for (let j = Math.max(0, Math.floor(kC) - 1); j <= Math.floor(kC); j++) {
		if (j >= fimC) continue;
		const id = arestas[C.arestas[j % nC]].para, dt = (kC - (j + 1)) * C.passo;
		if (dt >= 0 && dt < 0.5) acesos[id] = Math.max(acesos[id] ?? 0, 1 - dt / 0.5);
	}

	const sons = [
		...nos.map((n) => ({ t: n.t, s: "pop.wav", v: 0.3 })),
		...arestas.map((a) => ({ t: a.t ?? 0, s: "click.wav", v: 0.15 })),
		...(pg.carimbos ?? []).map((c) => ({ t: c.t, s: "carimbo.wav", v: 0.45 })),
		...(pg.seguir ? [{ t: pg.seguir, s: "click.wav", v: 0.5 }] : []),
	];

	return (
		<AbsoluteFill style={{ background: "linear-gradient(120deg,#d4d4d2,#9a9a98 40%,#c9c9c7 70%,#858583)" }}>
			<div style={{ position: "absolute", left: 22, top: 22, right: 22, bottom: 22, borderRadius: 8, overflow: "hidden", boxShadow: "inset 0 0 0 2px #00000022" }}>
				<Img src={arq("fotos/quadro.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
				{/* pontilhado técnico bem leve (papel de diagrama) */}
				<div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#1f4fc41a 1.6px, transparent 1.8px)", backgroundSize: "36px 36px", backgroundPosition: "18px 18px" }} />
				<div style={{ position: "absolute", inset: 0, background: "linear-gradient(#3a322a30,transparent 6%), linear-gradient(90deg,#3a322a26,transparent 5%)" }} />
			</div>

			{/* topo: perfil + barra de progresso das páginas */}
			<div style={{ position: "absolute", left: 60, right: 60, top: 52, display: "flex", alignItems: "center", gap: 16 }}>
				<Img src={arq("avatar.png")} style={{ width: 56, height: 56, borderRadius: 56, objectFit: "cover", boxShadow: "0 0 0 3px #fff, 0 4px 10px #0003" }} />
				<div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
					<span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: COR.grafite }}>Well Machado</span>
					<span style={{ fontFamily: INTER, fontWeight: 600, fontSize: 20, color: "#77766f" }}>@well.free</span>
				</div>
				{pg.seguir !== undefined && (() => {
					const ok = T >= pg.seguir;
					return <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, color: "#fff", background: ok ? COR.grafite : COR.azul, borderRadius: 10, padding: "8px 16px", transform: `scale(${ok ? 1 + 0.15 * Math.exp(-(T - pg.seguir) * 10) : 1})` }}>{ok ? "seguindo ✓" : "seguir"}</div>;
				})()}
				<div style={{ flex: 1, display: "flex", gap: 8, marginLeft: 18 }}>
					{Array.from({ length: total }, (_, i) => (
						<div key={i} style={{ flex: 1, height: 7, borderRadius: 4, background: "#2c2d3118", overflow: "hidden" }}>
							<div style={{ height: "100%", width: `${i < r.pagina ? 100 : i === r.pagina ? lim(T / pg.dur) * 100 : 0}%`, background: i === r.pagina ? COR.vermelho : COR.azul }} />
						</div>
					))}
				</div>
				<div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: COR.grafite }}>{r.pagina + 1}/{total}</div>
			</div>

			<div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 7, color: COR.azul, opacity: prog(T, 0, 0.3) }}>{pg.kicker}</div>
			<Titulo txt={pg.titulo} T={T} />
			{pg.sub && <div style={{ position: "absolute", left: 60, right: 60, top: 300, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 32, color: "#5a5b60", opacity: prog(T, 0.3, 0.4) }}>{partes(pg.sub).map((s, k) => <span key={k} style={{ color: s.k ? COR.vermelho : undefined, fontWeight: s.k ? 800 : undefined }}>{s.s}</span>)}</div>}

			<svg width={1080} height={1350} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
				<defs><filter id="brilho"><feGaussianBlur stdDeviation="6" /></filter></defs>
				{arestas.map((a, i) => {
					const A = porId[a.de], B = porId[a.para];
					if (!A || !B) return null;
					const g = geo(A, B, a.curva), p = prog(T, a.t ?? 0, a.dur ?? 0.45), c = cor(a.cor);
					if (p <= 0) return null;
					const ah = 18, ang = g.ang;
					const tip = `M${g.x1} ${g.y1} L${g.x1 - ah * Math.cos(ang - 0.42)} ${g.y1 - ah * Math.sin(ang - 0.42)} L${g.x1 - ah * 0.6 * Math.cos(ang)} ${g.y1 - ah * 0.6 * Math.sin(ang)} L${g.x1 - ah * Math.cos(ang + 0.42)} ${g.y1 - ah * Math.sin(ang + 0.42)} Z`;
					const pv = a.ponto && T > (a.t ?? 0) + 0.5 ? g.pt(((T - (a.t ?? 0) - 0.5) / 1.1) % 1) : null;
					return (
						<g key={i}>
							<path d={g.d} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
							<path d={g.d} pathLength={1} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - p} />
							<circle cx={g.x0} cy={g.y0} r={6} fill="#fff" stroke={c} strokeWidth={3} />
							{p > 0.92 && <path d={tip} fill={c} />}
							{pv && <circle cx={pv[0]} cy={pv[1]} r={8} fill={COR.vermelho} stroke="#fff" strokeWidth={2.5} />}
						</g>
					);
				})}
				{rastro.map((pt, i) => <circle key={i} cx={pt[0]} cy={pt[1]} r={[13, 9, 6, 4][i]} fill={COR.vermelho} opacity={[1, 0.45, 0.25, 0.12][i]} stroke={i ? undefined : "#fff"} strokeWidth={3} />)}
				{rastro[0] && <circle cx={rastro[0][0]} cy={rastro[0][1]} r={20} fill={COR.vermelho} opacity={0.35} filter="url(#brilho)" />}
				{(pg.notas ?? []).map((nt, i) => {
					if (!nt.para || T < nt.t) return null;
					const p = prog(T, nt.t + 0.2, 0.4), c = cor(nt.cor ?? "vermelho"), [x2, y2] = nt.para;
					const mx = (nt.x + x2) / 2 + (y2 - nt.y) * 0.25, my = (nt.y + y2) / 2 - (x2 - nt.x) * 0.25, ang = Math.atan2(y2 - my, x2 - mx);
					return (
						<g key={i}>
							<path d={`M${nt.x} ${nt.y} Q${mx} ${my} ${x2} ${y2}`} pathLength={1} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - p} />
							{p > 0.9 && <path d={`M${x2 - 16 * Math.cos(ang - 0.5)} ${y2 - 16 * Math.sin(ang - 0.5)} L${x2} ${y2} L${x2 - 16 * Math.cos(ang + 0.5)} ${y2 - 16 * Math.sin(ang + 0.5)}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" />}
						</g>
					);
				})}
			</svg>
			{arestas.map((a, i) => {
				if (!a.txt || !porId[a.de] || !porId[a.para]) return null;
				const m = geo(porId[a.de], porId[a.para], a.curva).mx, p = prog(T, (a.t ?? 0) + 0.3, 0.3);
				return <div key={i} style={{ position: "absolute", left: m[0], top: m[1], transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * p})`, opacity: p, fontFamily: MONO, fontWeight: 700, fontSize: 19, color: cor(a.cor), background: "#fff", border: `1.5px solid ${cor(a.cor)}55`, borderRadius: 8, padding: "4px 10px", whiteSpace: "nowrap", boxShadow: "0 4px 10px #2a241e22" }}>{a.txt}</div>;
			})}

			{nos.map((n, i) => <Cartao key={n.id} n={n} T={T} aceso={acesos[n.id] ?? 0} arq={arq} idx={i} />)}

			{C?.contador && volta > 0 && (
				<div style={{ position: "absolute", left: C.contador.x, top: C.contador.y, transform: "translate(-50%,-50%) rotate(-3deg)", fontFamily: MARCADOR, fontSize: 46, color: COR.vermelho, whiteSpace: "nowrap" }}>{C.contador.txt} {volta}</div>
			)}

			{[...(pg.gifs ?? []).map((g) => ({ ...g, gif: true as const })), ...(pg.fotos ?? []).map((g) => ({ ...g, gif: false as const, gw: 1, gh: 1, n: 1, cols: 1, fps: 1 }))].map((g, i) => {
				if (T < g.t) return null;
				const P = pouso(T, g.t), w = g.w;
				let corpo: React.ReactNode;
				if (g.gif) {
					const h = (w * g.gh) / g.gw, q = Math.floor((T - g.t) * g.fps) % g.n, lin = Math.ceil(g.n / g.cols);
					corpo = <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: 4 }}><Img src={arq(`memes/${g.src}.webp`)} style={{ position: "absolute", width: w * g.cols, height: h * lin, left: -(q % g.cols) * w, top: -Math.floor(q / g.cols) * h, maxWidth: "none" }} /></div>;
				} else corpo = <Img src={arq(`fotos/${g.src}`)} style={{ width: w, display: "block", borderRadius: 4 }} />;
				return (
					<div key={i} style={{ position: "absolute", left: g.x, top: g.y, transform: `translate(-50%,-50%) translateY(${P.y}px) rotate(${g.rot ?? 0}deg) scale(${P.s})`, opacity: P.op, ...papel, padding: 12, paddingBottom: g.leg ? 8 : 12, borderRadius: 6 }}>
						{corpo}
						{g.leg && <div style={{ fontFamily: MARCADOR, fontSize: 28, color: COR.grafite, textAlign: "center", marginTop: 6, whiteSpace: "nowrap" }}>{g.leg}</div>}
						<Ima style={{ left: "50%", marginLeft: -13, top: -10 }} />
					</div>
				);
			})}

			{(pg.notas ?? []).map((nt, i) => {
				if (T < nt.t) return null;
				const p = prog(T, nt.t, 0.35);
				return <div key={i} style={{ position: "absolute", left: nt.x, top: nt.y, transform: `translate(-50%,-100%) rotate(${nt.rot ?? -3}deg)`, opacity: p, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, fontFamily: MARCADOR, fontSize: nt.tam ?? 36, lineHeight: 1.1, color: cor(nt.cor ?? "vermelho"), whiteSpace: "pre", textAlign: "center", paddingBottom: 8 }}>{nt.txt}</div>;
			})}

			{(pg.carimbos ?? []).map((c, i) => {
				if (T < c.t) return null;
				const p = lim((T - c.t) / 0.18), tam = c.tam ?? 60;
				return (
					<div key={i} style={{ position: "absolute", left: c.x, top: c.y, transform: `translate(-50%,-50%) rotate(${c.rot ?? -8}deg) scale(${interpolate(p, [0, 1], [2, 1])})`, opacity: p * 0.92 }}>
						<div style={{ border: `${Math.max(6, tam * 0.1)}px double ${COR.vermelho}`, borderRadius: 8, padding: `${tam * 0.04}px ${tam * 0.24}px`, fontFamily: INTER, fontWeight: 900, fontSize: tam, lineHeight: 1.08, color: COR.vermelho, letterSpacing: 3, whiteSpace: "nowrap", background: "#f6f4ee88" }}>{c.txt}</div>
					</div>
				);
			})}

			<Legenda ls={legendas} T={T} />

			{/* base: fonte dos dados + ARRASTA */}
			<div style={{ position: "absolute", left: 60, right: 60, top: 1262, display: "flex", alignItems: "center", gap: 16 }}>
				{pg.fonte && <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 18, color: "#8a8983", whiteSpace: "nowrap" }}>fonte: {pg.fonte}</div>}
				<div style={{ flex: 1 }} />
				<div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: r.pagina < total - 1 ? COR.azul : COR.vermelho, transform: `translateX(${r.pagina < total - 1 ? Math.sin(T * 5) * 6 : 0}px)` }}>
					{r.pagina < total - 1 ? "ARRASTA →" : "SALVA ESSE ★"}
				</div>
			</div>

			<AbsoluteFill style={{ background: `linear-gradient(112deg, transparent ${18 + T * 1.5}%, #ffffff2a ${30 + T * 1.5}%, #ffffff0e ${37 + T * 1.5}%, transparent ${44 + T * 1.5}%)`, pointerEvents: "none" }} />
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 42% 38%, transparent 58%, #2a241e3a 118%)", pointerEvents: "none" }} />

			{sons.filter((s) => s.t >= 0).map((s, i) => (
				<Sequence key={i} from={Math.round(s.t * FPS)} layout="none"><Audio src={staticFile(`sfx/${s.s}`)} volume={s.v} /></Sequence>
			))}
		</AbsoluteFill>
	);
};
