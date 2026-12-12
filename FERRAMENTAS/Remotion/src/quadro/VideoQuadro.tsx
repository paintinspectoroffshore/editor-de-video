// Estilo Quadro (opuscar 87 "Briefing Board"): um único quadro branco de engenharia filmado. Fotos reais recortadas pousam
// com peso, etiquetas magnéticas, cotas azuis, carimbos e letra de marcador; a câmera viaja e só no fim revela a parede toda.
// Tudo em coordenadas do quadro (px) e tempo absoluto do vídeo (s). Itens em `itens` (t = entra, ate = apagado, vira fantasma).
import React from "react";
declare const process: { env: Record<string, string | undefined> };
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, Freeze, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Video as MediaVideo } from "@remotion/media";
import { DESENHOS } from "../pincel/desenhos";
import { TRACOS } from "./tracos";
import { Cena3D } from "../isometrico/Cena3D";
import { bordaRasgada, FitaAdesiva, Reticula, MancheteResgate } from "../componentes/motion/PapelColagem";
import { MarcaTexto } from "../componentes/motion/MarcaTexto";

const FPS = 30;
// decodificador: "media" (WebCodecs) ou "off" (ffmpeg); escolhido por process.env.REMOTION_DECOD
const Clip: React.FC<{ src: string; trimBefore: number; style: React.CSSProperties; pos?: string }> = ({ src, trimBefore, style, pos }) =>
	process.env.REMOTION_DECOD === "media" ? <MediaVideo muted src={src} trimBefore={trimBefore} style={{ ...style, objectFit: "cover", objectPosition: pos }} />
		: <OffthreadVideo muted src={src} trimBefore={trimBefore} style={{ ...style, objectFit: "cover", objectPosition: pos }} />;
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const MARCADOR = "'LXGW Marker Gothic', sans-serif";
const INTER = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const COR: Record<string, string> = { grafite: "#2c2d31", azul: "#1f4fc4", vermelho: "#d9321f", cinza: "#8f8d88", verde: "#1f8a4c", laranja: "#e0780f" };
// fundo em vídeo (r.fundos): sem quadro branco, tinta clara com contorno escuro
const CLARA: Record<string, string> = { grafite: "#ffffff", azul: "#62d8ff", vermelho: "#ffd23f", cinza: "#d9dde2", verde: "#7dffb0", laranja: "#ffb454" };
let ESC = false;
// MESA (ref. opuscar 70 "desktop-flythrough" na íntegra, 06/12/2026): esteira de papel pontilhada, cartões com espessura e sombra longa,
// anel de impacto no pouso, personagem pixel (voxel) que salta de parada em parada, pílulas de passo em pé, placa de título no fim.
let MESA = false, INCL = 0, ROTZ = 0;
const ACENTO = "#1f4fc4";
// moedinha (personagem da mesa): k contorno, y ouro, w brilho, e olho, s reflexo do olho, r boca, l perna
const MOEDA = [
	".....kkkk.....",
	"...kkyyyykk...",
	"..kywwyyyyyk..",
	".kywyyyyyyyyk.",
	".kwyyyyyyyyyk.",
	"kyyyeeyyyeeyyk",
	"kyyyesyyyesyyk",
	"kyyyeeyyyeeyyk",
	"kyyyyyyyyyyyyk",
	"kyyyyrrrryyyyk",
	".kyyyyrryyyyk.",
	".kyyyyyyyyyyk.",
	"..kyyyyyyyyk..",
	"...kkyyyykk...",
	".....kkkk.....",
	"....l....l....",
	"...ll....ll...",
];
const COR_MOEDA: Record<string, string> = { k: "#8a5a10", y: "#f2c230", w: "#fff2b0", e: "#1d1a2e", s: "#ffffff", r: "#7a3a10", l: "#2c2d31" };
const Voxel: React.FC<{ px: number; pisca: boolean; aperta: boolean }> = ({ px, pisca, aperta }) => (
	<div style={{ position: "relative", width: MOEDA[0].length * px, height: MOEDA.length * px, filter: `drop-shadow(0 ${px * 0.5}px 0 #6b440c)` }}>
		{MOEDA.flatMap((l, y) => [...l].map((ch, x) => {
			if (ch === ".") return null;
			let c = ch;
			if ((pisca || aperta) && (ch === "e" || ch === "s")) c = y === 6 ? "e" : "y"; // olho fechado = traço
			return <div key={`${y}-${x}`} style={{ position: "absolute", left: x * px, top: y * px, width: px + 0.6, height: px + 0.6, background: COR_MOEDA[c], boxShadow: `inset ${-px * 0.18}px ${-px * 0.22}px 0 #0003, inset ${px * 0.12}px ${px * 0.12}px 0 #ffffff38` }} />;
		}))}
	</div>
);
const back = Easing.out(Easing.back(2.2));
const cor =(c?: string) => (ESC ? CLARA : COR)[c ?? "grafite"] ?? c!;
const escuro: React.CSSProperties = { filter: "drop-shadow(0 0 3px #000) drop-shadow(0 5px 12px #000c)" };

export type Palavra = { word: string; start: number; end: number };
export type Item = { tipo: string; t: number; ate?: number; x: number; y: number; [k: string]: any };
export type Cam = { t: number; d?: number; x: number; y: number; z: number; r?: number; e?: string; i?: number }; // i = inclinação 3D em graus (fusão 01 + ref. 70 "mesa vista de cima", 06/12/2026) // e="lin": velocidade constante (câmera seguindo a caneta)
export type Fundo = { t: number; src: string; ini?: number; escuro?: number };
export type RoteiroQ = {
	fundos?: Fundo[];
	base: string; cenas: { duracao: number; blocos: any[] }[]; narracao?: string; palavras?: Palavra[]; destaques?: string[]; cta?: number; trilha?: string; volumeTrilha?: number; sfx?: string;
	quadro: { w: number; h: number }; camera: Cam[]; lento?: number; itens: Item[]; sons?: { t: number; arq: string; vol?: number }[];
};
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
const prog = (T: number, t: number, d: number, e = Easing.inOut(Easing.quad)) => interpolate(T, [t, t + d], [0, 1], { ...cl, easing: e });

// ---------- câmera ----------
const ease = Easing.bezier(0.55, 0, 0.12, 1);
const camera = (cs: Cam[], T: number) => {
	let a = { x: cs[0].x, y: cs[0].y, lz: Math.log(cs[0].z), r: cs[0].r ?? 0, i: cs[0].i ?? 0 };
	let ap = Math.min(1, T / 6);
	for (const c of cs.slice(1)) {
		if (T < c.t) break;
		const u = interpolate(T, [c.t, c.t + (c.d ?? 0.9)], [0, 1], { ...cl, easing: c.e === "lin" ? Easing.linear : ease });
		a = { x: a.x + (c.x - a.x) * u, y: a.y + (c.y - a.y) * u, lz: a.lz + (Math.log(c.z) - a.lz) * u, r: a.r + ((c.r ?? 0) - a.r) * u, i: a.i + ((c.i ?? 0) - a.i) * u };
		ap = ap * (1 - u) + Math.min(1, Math.max(0, T - c.t) / 6) * u; // contínuo entre movimentos
	}
	return { x: a.x + Math.sin(T * 0.9) * 4 + Math.sin(T * 1.7) * 2, y: a.y + Math.cos(T * 0.75) * 4, z: Math.exp(a.lz) * (1 + 0.045 * ap), r: a.r + Math.sin(T * 0.5) * 0.18, i: a.i };
};

// ---------- tinta ----------
const trem = (id: string, pts: number[][], k = 2.2) => {
	const out: number[][] = [];
	for (let i = 0; i < pts.length - 1; i++) {
		const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
		const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 60));
		for (let j = 0; j < n; j++) out.push([x1 + ((x2 - x1) * j) / n + (random(`${id}${i}${j}x`) - 0.5) * k, y1 + ((y2 - y1) * j) / n + (random(`${id}${i}${j}y`) - 0.5) * k]);
	}
	out.push(pts[pts.length - 1]);
	return out;
};
const CACHE = new Map<string, { p: number[][]; d: string; L: number }>();
const tracado = (id: string, pts: number[][]) => {
	const k = id + pts[0][0] + "," + pts[0][1] + "," + pts.length + "," + pts[pts.length - 1].join();
	let c = CACHE.get(k);
	if (!c) {
		const p = trem(id, pts);
		c = { p, d: dPath(p), L: p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0) };
		CACHE.set(k, c);
	}
	return c;
};
const dPath = (p: number[][]) => "M" + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L");
const Linha: React.FC<{ pts: number[][]; c?: string; w?: number; u: number; dash?: boolean; id: string; seta?: boolean; setaIni?: boolean }> = ({ pts, c, w = 7, u, dash, id, seta, setaIni }) => {
	if (u <= 0) return null;
	const { p, d: dp, L } = tracado(id, pts);
	const tinta = cor(c);
	const mid = `m${id}`;
	let alvo = u * L, ponta = p[0];
	for (let i = 1; i < p.length; i++) {
		const g = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
		if (alvo <= g) { ponta = [p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * alvo) / (g || 1), p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * alvo) / (g || 1)]; break; }
		alvo -= g; ponta = p[i];
	}
	const cabeca = (a: number[], b: number[], k: number) => {
		const g = Math.atan2(b[1] - a[1], b[0] - a[0]); const s = 14 + w * 2.6;
		return <path key={k} d={`M${b[0] - s * Math.cos(g - 0.42)} ${b[1] - s * Math.sin(g - 0.42)}L${b[0]} ${b[1]}L${b[0] - s * Math.cos(g + 0.42)} ${b[1] - s * Math.sin(g + 0.42)}`} fill="none" stroke={tinta} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
	};
	const n = p.length;
	return (
		<g opacity={0.93}>
			{dash ? (
				<>
					<mask id={mid} maskUnits="userSpaceOnUse" x={-9999} y={-9999} width={19998} height={19998}><path d={dp} fill="none" stroke="#fff" strokeWidth={w * 4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} /></mask>
					<path d={dp} fill="none" stroke={tinta} strokeWidth={w} strokeDasharray={`${w * 3.4} ${w * 2.6}`} mask={u < 1 ? `url(#${mid})` : undefined} />
				</>
			) : (
				<>
					<path d={dp} fill="none" stroke={tinta} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...(u < 1 ? { pathLength: 1, strokeDasharray: "1 1.2", strokeDashoffset: 1 - u } : {})} />
					<path d={dp} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={w * 0.4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - u} />
				</>
			)}
			{u < 1 && <circle cx={ponta[0]} cy={ponta[1]} r={w * 0.62} fill={tinta} />}
			{seta && u > 0.97 && cabeca(p[Math.max(0, n - 3)], p[n - 1], 1)}
			{setaIni && u > 0.05 && cabeca(p[Math.min(n - 1, 2)], p[0], 2)}
		</g>
	);
};
const Escrita: React.FC<{ txt: string; tam: number; c?: string; T: number; t: number; vel?: number; centro?: boolean; id: string }> = ({ txt, tam, c, T, t, vel = 30, centro, id }) => {
	let k = 0;
	const caixa: React.CSSProperties = { fontFamily: MARCADOR, fontSize: tam, lineHeight: 1.12, color: cor(c), whiteSpace: "pre", textAlign: centro ? "center" : "left", transform: centro ? "translateX(-50%)" : undefined, width: "max-content", opacity: 0.94 };
	// câmera longe (revelação, z < 0,42) e texto já escrito: sem 1 span girado por letra (invisível nesse zoom; render 2,5x mais lento)
	if (ZOOM < 0.42 && (T - t) * vel > Array.from(txt).length + 2)
		return <div style={caixa}>{txt.split("\n").map((l, li) => <div key={li}>{l.split(/(\*[^*]+\*)/).filter(Boolean).map((parte, pi) => parte[0] === "*" ? <span key={pi} style={{ color: cor("vermelho") }}>{parte.slice(1, -1)}</span> : <span key={pi}>{parte}</span>)}</div>)}</div>;
	return (
		<div style={caixa}>
			{txt.split("\n").map((l, li) => (
				<div key={li}>
					{l.split(/(\*[^*]+\*)/).filter(Boolean).map((parte, pi) => {
						const red = parte[0] === "*";
						return Array.from(red ? parte.slice(1, -1) : parte).map((ch, i) => {
							const u = interpolate((T - t) * vel - k, [0, 1.6], [0, 1], cl);
							const r = (random(`${id}${k}`) - 0.5) * 3.4, dy = (random(`${id}y${k}`) - 0.5) * tam * 0.035;
							k++;
							return <span key={`${pi}${i}`} style={{ display: "inline-block", color: red ? cor("vermelho") : undefined, transform: `translateY(${dy}px) rotate(${r}deg)`, clipPath: u >= 1 ? undefined : `inset(-20% ${(1 - u) * 100}% -20% -10%)`, opacity: u > 0 ? 1 : 0, WebkitTextStroke: `${tam * 0.012}px currentColor` }}>{ch === " " ? " " : ch}</span>;
						});
					})}
				</div>
			))}
		</div>
	);
};

// ---------- peso: descida, batida e assentamento ----------
let ZOOM = 1; // zoom da câmera no quadro atual (simplifica o que não se vê de longe)
let LENTO = 1; // roteiro.lento (fio contínuo = 1.2): entradas um pouco mais calmas
const pouso = (T: number, t: number) => {
	const s = (T - t) / LENTO;
	if (s < 0) return { h: 1, op: 0, k: 0 };
	const q = s < 0.26 ? 1 - Math.pow(s / 0.26, 2) : Math.abs(Math.sin((s - 0.26) * 13)) * 0.13 * Math.exp(-(s - 0.26) * 9);
	return { h: q, op: Math.min(1, s / 0.07), k: s > 0.26 ? Math.exp(-(s - 0.26) * 7) * Math.sin((s - 0.26) * 26) : 0 };
};
const Ima: React.FC<{ c?: string; s?: number; style?: React.CSSProperties }> = ({ c = "#33353b", s = 40, style }) => (
	<div style={{ position: "absolute", flexShrink: 0, width: s, height: s, borderRadius: s, background: `radial-gradient(circle at 34% 28%, #ffffff99 0%, ${c} 38%, ${c} 62%, #00000066 130%)`, boxShadow: `${s * 0.14}px ${s * 0.22}px ${s * 0.22}px #2a241e88, inset 0 0 0 ${s * 0.04}px #00000033`, ...style }} />
);
const papel: React.CSSProperties = { background: "linear-gradient(160deg,#fbfaf6,#efede6)", boxShadow: "8px 14px 18px #3a322a55, 2px 3px 4px #3a322a55" };

const ItemV: React.FC<{ b: Item; T: number; base: string; id: string }> = ({ b, T, base, id }) => {
	const arq = (s: string) => staticFile(`${base}/assets/fotos/${s}`);
	const apag = b.ate != null ? prog(T, b.ate, 0.35) : 0;
	const op = 1 - apag * (ESC ? 1 : 0.92);
	const fantasma: React.CSSProperties = apag > 0 ? { opacity: op, filter: `blur(${apag * 5}px)` } : {};
	const P = pouso(T, b.t);
	const solto = (rot: number): React.CSSProperties => ({ opacity: P.op * op, transform: `translate(-50%,-50%) translateY(${-P.h * 70}px) rotate(${rot + P.h * 7 + P.k * 0.9}deg) scale(${1 + P.h * 0.42})`, transformOrigin: "50% 50%" });
	const u = prog(T, b.t, (b.d ?? 0.5) * LENTO);
	const svg = (n: React.ReactNode) => <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...fantasma }} width={1} height={1}>{n}</svg>;
	// 12/12/2026 (dono): círculo AO REDOR do número, nunca por cima. Mede o texto na fonte real (canvas measureText):
	// largura e altura visível dos algarismos → elipse centrada no número, com folga. Uso: q.num(..., circ=True).
	const circulo = (txt: string, tam: number, lh: number, centro: boolean) => {
		const ctx: CanvasRenderingContext2D = (globalThis as any).__mede ?? ((globalThis as any).__mede = document.createElement("canvas").getContext("2d"));
		ctx.font = `${tam}px ${MARCADOR}`;
		const linhas = txt.split("\n"), ms = linhas.map((l) => ctx.measureText(l)), m0 = ms[0];
		const larg = Math.max(...ms.map((m) => m.width)) + tam * 0.03;
		const fa = m0.fontBoundingBoxAscent || tam * 0.9, fd = m0.fontBoundingBoxDescent || tam * 0.25;
		const asc = Math.max(...ms.map((m) => m.actualBoundingBoxAscent)), desc = Math.max(...ms.map((m) => m.actualBoundingBoxDescent));
		const L = tam * lh, base0 = b.y + (L - (fa + fd)) / 2 + fa, nL = linhas.length;
		const cy = (base0 - asc + base0 + (nL - 1) * L + desc) / 2, alt = asc + desc + (nL - 1) * L;
		const cx = centro ? b.x : b.x + larg / 2;
		const rx = Math.max(larg / 2 + tam * 0.34, (alt / 2 + tam * 0.3) * 1.3), ry = alt / 2 + tam * 0.3;
		const t0 = typeof b.circ === "number" ? b.circ : b.t + (b.d ?? 0.8) * 0.6;
		const pts = Array.from({ length: 34 }, (_, i) => { const a = -2.2 + (i / 33) * 6.75; const k = 1 + (i / 33 - 0.5) * 0.07; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
		return svg(<Linha id={id + "circ"} pts={pts} c={b.circCor ?? "vermelho"} w={b.circLw ?? 6} u={prog(T, t0, 0.8)} />);
	};
	// em pé, de frente para a lente (desfaz a rotação e a inclinação da câmera); pés no ponto (x, y)
	const empe = (z: number, ch: React.ReactNode, k: React.CSSProperties = {}) => (
		<div style={{ position: "absolute", left: 0, top: 0, transformStyle: "preserve-3d", transform: `translateZ(${z}px) rotateZ(${-ROTZ}deg) rotateX(${-INCL}deg)`, transformOrigin: "0 0", ...k }}>{ch}</div>
	);
	switch (b.tipo) {
		case "mascote": {
			// pts: [[t, x, y], ...] paradas (a 1ª = surge como adesivo e "pula" para brinquedo); aperta: [t] (esmagado); grande: [t, escala]
			const pts: number[][] = b.pts, HOP = 0.42 * (b.vel ?? 1);
			const t0 = pts[0][0], ent = interpolate(T, [t0, t0 + 0.4], [0, 1], { ...cl, easing: back });
			let x = pts[0][1], y = pts[0][2], hz = 0, sq = 1, pousou = t0 + 0.4;
			for (let k = 1; k < pts.length; k++) {
				const [tk, xk, yk] = pts[k], [, xa, ya] = pts[k - 1];
				if (T < tk) { if (T > tk - 0.1) sq = 0.86; break; } // antecipação
				const u = Math.min(1, (T - tk) / HOP), dist = Math.hypot(xk - xa, yk - ya);
				if (u < 1) { const e = Easing.inOut(Easing.sin)(u); x = xa + (xk - xa) * e; y = ya + (yk - ya) * e; hz = Math.sin(Math.PI * u) * Math.min(520, 130 + dist * 0.22); sq = 1.14; }
				else { x = xk; y = yk; pousou = tk + HOP; }
			}
			const s = T - pousou;
			if (hz === 0 && s >= 0 && s < 0.22) sq = 1 - 0.3 * Math.sin((Math.PI * s) / 0.22); // pouso amassa
			if (hz === 0 && s >= 0.22) hz = Math.abs(Math.sin(T * Math.PI * 2)) * 9; // espera quicando na batida (120 bpm)
			let ap = false;
			for (const ta of b.aperta ?? []) { const d = T - ta; if (d >= 0 && d < 0.7) { sq = Math.min(sq, d < 0.08 ? 1 - d / 0.08 * 0.55 : 0.45 + 0.55 * (1 - Math.exp(-(d - 0.08) * 7) * Math.cos((d - 0.08) * 18))); ap = d < 0.5; } }
			const g = b.grande ? interpolate(T, [b.grande[0], b.grande[0] + 0.5], [1, b.grande[1]], { ...cl, easing: back }) : 1;
			const px = (b.px ?? 16) * g, W0 = MOEDA[0].length * px, H0 = MOEDA.length * px, pisca = (T % 2.3) < 0.13;
			return (
				<div style={{ position: "absolute", left: x, top: y, transformStyle: "preserve-3d" }}>
					<div style={{ position: "absolute", left: -W0 * 0.45 + hz * 0.35, top: -W0 * 0.14 + hz * 0.55, width: W0 * 0.9 * (1 - hz / 1400), height: W0 * 0.3, borderRadius: "50%", background: `rgba(42,36,30,${0.32 * ent * (1 - Math.min(0.7, hz / 700))})`, filter: "blur(6px)" }} />
					{empe(hz, <div style={{ position: "absolute", left: -W0 / 2, top: -H0, width: W0, height: H0, transformOrigin: "50% 100%", transform: `scale(${ent * (2 - sq)}, ${ent * sq})` }}><Voxel px={px} pisca={pisca} aperta={ap} /></div>)}
				</div>
			);
		}
		case "pilula": {
			// pílula de passo em pé (ref. 70): número + uma palavra, cor de destaque; some encolhendo em `ate`
			const e = interpolate(T, [b.t, b.t + 0.35], [0, 1], { ...cl, easing: back }) * (b.ate != null ? 1 - prog(T, b.ate, 0.25) : 1);
			if (e <= 0.001) return null;
			const tam = b.tam ?? 58;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, transformStyle: "preserve-3d" }}>
					{empe(40 + Math.sin(T * 3.1) * 4, <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(-50%,-100%) scale(${e})`, transformOrigin: "50% 100%", display: "flex", alignItems: "center", gap: tam * 0.3, background: ACENTO, color: "#fff", borderRadius: tam, padding: `${tam * 0.16}px ${tam * 0.5}px ${tam * 0.16}px ${tam * 0.16}px`, fontFamily: MARCADOR, fontSize: tam, lineHeight: 1.1, whiteSpace: "nowrap", boxShadow: "0 8px 0 #163a96" }}>
						<span style={{ background: "#fff", color: ACENTO, borderRadius: tam, width: tam * 1.15, height: tam * 1.15, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 900, fontSize: tam * 0.72 }}>{b.n}</span>{b.txt}
					</div>)}
				</div>
			);
		}
		case "placa": {
			// placa de título que cai na mesa no fim (ref. 70): papel com barra azul, letra de marcador, *vermelho*
			const tam = b.tam ?? 150, s = T - b.t, z = s < 0.25 ? 1.7 - 0.7 * Math.pow(s / 0.25, 2) : 1 + Math.exp(-(s - 0.25) * 12) * Math.sin((s - 0.25) * 40) * 0.03;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, transform: `translate(-50%,-50%) rotate(${b.rot ?? -1.5}deg) scale(${z})`, opacity: Math.min(1, s / 0.1) }}>
					<div style={{ display: "flex", gap: tam * 0.3, alignItems: "stretch", background: "linear-gradient(160deg,#ffffff,#f1f1ee)", borderRadius: 26, padding: `${tam * 0.3}px ${tam * 0.5}px`, boxShadow: `0 12px 0 #cfd2d6, 0 14px 0 #b3b7bc, ${80 + (z - 1) * 300}px ${120 + (z - 1) * 400}px 80px #2a241e44` }}>
						<div style={{ width: tam * 0.12, borderRadius: 8, background: ACENTO }} />
						<div style={{ fontFamily: MARCADOR, fontSize: tam, lineHeight: 1.1, color: COR.grafite, whiteSpace: "pre" }}>{String(b.txt).split(/(\*[^*]+\*)/).filter(Boolean).map((p, i) => p[0] === "*" ? <span key={i} style={{ color: COR.vermelho }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}</div>
					</div>
				</div>
			);
		}
		case "foto": {
			// recorte real: sombra = silhueta borrada (luz da janela, cima-esquerda). prop = largura/altura, px = largura real do PNG
			const w = b.w, h = w / b.prop, ap = 60 / b.px, sl = MESA && !b.card ? 2.6 : 1, pad = w * 0.07; // mesa: sol baixo atrás-esquerda = sombra longa
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), width: w, height: h }}>
					{MESA && b.card && <div style={{ position: "absolute", left: -pad, top: -pad, width: w + 2 * pad, height: h + 2 * pad, borderRadius: 22, background: "linear-gradient(160deg,#ffffff,#f1f1ee)", boxShadow: `0 10px 0 #cfd2d6, 0 12px 0 #b3b7bc, ${60 + P.h * 80}px ${90 + P.h * 130}px 60px #2a241e3a` }} />}
					<Img src={arq(b.src + "_s.png")} style={{ position: "absolute", left: -w * ap + 16 * sl + P.h * 70, top: -w * ap + 22 * sl + P.h * 120, width: w * (1 + 2 * ap), height: h + 2 * w * ap, opacity: 1 - P.h * 0.5, maxWidth: "none", transform: b.esp ? "scaleX(-1)" : undefined }} />
					<Img src={arq(b.src + ".png")} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, maxWidth: "none", transform: b.esp ? "scaleX(-1)" : undefined }} />
					{b.bug != null && T >= b.bug && T < b.bug + (b.bugDur ?? 0.7) && [0, 1, 2, 3, 4].map((k) => {
						const q = Math.floor(T * 15), y0 = random(`${id}g${q}${k}`) * 88, dx = (random(`${id}x${q}${k}`) - 0.5) * w * 0.34;
						return <Img key={k} src={arq(b.src + ".png")} style={{ position: "absolute", left: dx, top: 0, width: w, height: h, maxWidth: "none", clipPath: `inset(${y0}% 0 ${Math.max(0, 88 - y0)}% 0)`, filter: `hue-rotate(${k * 75}deg) saturate(2.4)` }} />;
					})}
				</div>
			);
		}
		case "impresso": {
			const w = b.w;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), ...papel, padding: w * 0.032 }}>
					<div style={{ position: "relative", width: w, height: w / b.prop, overflow: "hidden" }}>
						<Img src={arq(b.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
						{/* meme: texto de impacto em cima e embaixo */}
						{[b.topo, b.base].map((m: string | undefined, k: number) => m && <div key={k} style={{ position: "absolute", left: 0, right: 0, [k ? "bottom" : "top"]: w * 0.02, textAlign: "center", fontFamily: "'Anton', sans-serif", fontSize: b.tm ?? w * 0.12, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", WebkitTextStroke: `${w * 0.016}px #000`, paintOrder: "stroke fill", whiteSpace: "pre" }}>{m}</div>)}
					</div>
					{b.leg && <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: b.tl ?? 30, color: "#2c2d31", marginTop: 12 }}>{b.leg}</div>}
					<Ima c={b.ima ?? "#33353b"} style={{ left: "50%", marginLeft: -20, top: -14 }} />
				</div>
			);
		}
		case "fio": {
			// rede neural: traço de caneta curvo, da borda de um item à borda do outro, com nó em cada ponta.
			// viva = cópia vermelha por cima do véu (revelação); pulso = impulso curto correndo pelo traço
			const L = Math.hypot(b.x2 - b.x, b.y2 - b.y), nx = -(b.y2 - b.y) / (L || 1), ny = (b.x2 - b.x) / (L || 1);
			const sg = random(`f${b.seed}`) > 0.5 ? 1 : -1, o = Math.min(L * (b.viva ? 0.05 : 0.12), b.viva ? 60 : 140) * sg;
			const d = `M${b.x},${b.y} C${b.x + (b.x2 - b.x) * 0.3 + nx * o},${b.y + (b.y2 - b.y) * 0.3 + ny * o} ${b.x + (b.x2 - b.x) * 0.7 + nx * o},${b.y + (b.y2 - b.y) * 0.7 + ny * o} ${b.x2},${b.y2}`;
			const viva = !!b.viva, c = viva ? "#c8291c" : "#3b3c41", lw = viva ? (b.hub ? 9 : 4) : b.hub ? 3.6 : 2.6, rn = viva ? (b.hub ? 16 : 9) : b.hub ? 9 : 7;
			const fase = b.pulso != null && T > b.pulso ? ((T - b.pulso) * 0.7 + random(`p${b.seed}`)) % 1 : -1;
			return svg(<g opacity={viva ? (b.hub ? 1 : 0.7) : 0.62}>
				<path d={d} fill="none" stroke={c} strokeWidth={lw} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} style={viva ? { filter: "drop-shadow(0 0 5px #ff5a3c66)" } : undefined} />
				{fase >= 0 && <path d={d} fill="none" stroke="#ffd2c4" strokeWidth={lw * 1.6} strokeLinecap="round" pathLength={1} strokeDasharray="0.07 0.93" strokeDashoffset={-fase} style={{ filter: "drop-shadow(0 0 8px #ff5a3c)" }} />}
				<circle cx={b.x} cy={b.y} r={rn} fill={c} stroke="#f4f2ec" strokeWidth={rn * 0.35} />
				{u > 0.96 && <circle cx={b.x2} cy={b.y2} r={rn} fill={c} stroke="#f4f2ec" strokeWidth={rn * 0.35} />}
			</g>);
		}
		case "trilho": {
			// mapa mental "fio contínuo": caneta grossa que contorna os itens (rota do quadro.py), curva Catmull-Rom.
			// acende = hora em que o vermelho passa por este trecho na revelação; extra = ligação tracejada entre referências
			const p: number[][] = b.pts;
			let d = `M${p[0][0]},${p[0][1]}`;
			for (let i = 0; i < p.length - 1; i++) {
				const a = p[Math.max(0, i - 1)], q = p[i], r = p[i + 1], s2 = p[Math.min(p.length - 1, i + 2)];
				d += ` C${q[0] + (r[0] - a[0]) / 6},${q[1] + (r[1] - a[1]) / 6} ${r[0] - (s2[0] - q[0]) / 6},${r[1] - (s2[1] - q[1]) / 6} ${r[0]},${r[1]}`;
			}
			const e = b.lin ? Easing.linear : Easing.inOut(Easing.cubic), uu = prog(T, b.t, b.d ?? 0.5, e), lw = b.extra ? Math.max(3, (b.lw ?? 10) * 0.6) : (b.lw ?? 10); // lw: espessura vinda do quadro.py (Quadro(fio=6))
			const ac = b.acende != null ? prog(T, b.acende, b.da ?? 0.3, Easing.linear) : 0;
			const fim = p[p.length - 1], rn = (b.extra ? 8 : 12) * Math.min(1, (b.lw ?? 10) / 10 + 0.25);
			if (b.extra) return svg(<g opacity={prog(T, b.t, 0.4)}>
				<path d={d} fill="none" stroke="#c8291c" strokeWidth={lw} strokeLinecap="round" strokeDasharray="18 16" style={{ filter: "drop-shadow(0 0 6px #ff5a3c88)" }} />
				<circle cx={p[0][0]} cy={p[0][1]} r={rn} fill="#c8291c" /><circle cx={fim[0]} cy={fim[1]} r={rn} fill="#c8291c" />
			</g>);
			// 06/12/2026: ponta de caneta corre na frente do traço (o olho segue) e seta no fim mostra a direção da história
			const seg = p.slice(1).map((r, i) => Math.hypot(r[0] - p[i][0], r[1] - p[i][1])), tot = seg.reduce((a, v) => a + v, 0) || 1;
			let alvo = uu * tot, k = 0;
			while (k < seg.length - 1 && alvo > seg[k]) { alvo -= seg[k]; k++; }
			const f = seg[k] ? Math.min(1, alvo / seg[k]) : 1, px = p[k][0] + (p[k + 1][0] - p[k][0]) * f, py = p[k][1] + (p[k + 1][1] - p[k][1]) * f;
			const pen = p[Math.max(0, p.length - 4)], ang = Math.atan2(fim[1] - pen[1], fim[0] - pen[0]), sa = b.fina ? 34 : lw * 2.6 + 10;
			const ponta = (cx: number, cy: number) => `M${cx - Math.cos(ang - 0.5) * sa},${cy - Math.sin(ang - 0.5) * sa} L${cx},${cy} L${cx - Math.cos(ang + 0.5) * sa},${cy - Math.sin(ang + 0.5) * sa}`;
			const cor = ac > 0.98 ? "#d2301f" : "#26272c";
			// 09/12/2026 (vídeo blockchain): seta FINA de caneta liga tema → tema (foto, meme, título forte); ponta de seta aberta e nítida
			if (b.fina && b.chega) {
				// 09/12/2026 (teste boas-ideias): linha fina de caneta viaja da bolinha vermelha ao objeto (velocidade constante);
				// ao CHEGAR, desenha a ponta de seta aberta com dois traços curvos, um depois do outro.
				const ul = prog(T, b.t, b.d ?? 1.2, Easing.linear), uh = prog(T, b.t + (b.d ?? 1.2), 0.32, Easing.out(Easing.cubic)), lf = lw;
				const ca = Math.cos(ang), sa2 = Math.sin(ang), hs = Math.max(18, Math.min(40, tot * 0.45)), curto = tot < 110; // trecho curto: ponta menor, sem bolinhas
				const asa = (sg: number) => { const a2 = ang + sg * 0.52, ex = fim[0] - Math.cos(a2) * hs, ey = fim[1] - Math.sin(a2) * hs, mx = fim[0] - Math.cos(a2) * hs * 0.5 - sg * sa2 * -6, my = fim[1] - Math.sin(a2) * hs * 0.5 + sg * ca * -6; return `M${fim[0]},${fim[1]} Q${mx},${my} ${ex},${ey}`; };
				return svg(<g>
					<path d={d} fill="none" stroke="#2a241e1c" strokeWidth={lf + 2} strokeLinecap="round" transform="translate(2,4)" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ul} />
					<path d={d} fill="none" stroke="#2b2c31" strokeWidth={lf} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ul} />
					{!curto && <circle cx={p[0][0]} cy={p[0][1]} r={Math.max(6, lf * 1.6)} fill="#2b2c31" />}
					{!curto && ul > 0.01 && (() => { let al = ul * tot, kk = 0; while (kk < seg.length - 1 && al > seg[kk]) { al -= seg[kk]; kk++; } const ff = seg[kk] ? Math.min(1, al / seg[kk]) : 1; return <circle cx={p[kk][0] + (p[kk + 1][0] - p[kk][0]) * ff} cy={p[kk][1] + (p[kk + 1][1] - p[kk][1]) * ff} r={8 * (1 - uh)} fill="#d2301f" stroke="#f4f2ec" strokeWidth={2 * (1 - uh)} />; })()}
					{uh > 0 && [1, -1].map((sgn) => <path key={sgn} d={asa(sgn)} fill="none" stroke="#2b2c31" strokeWidth={lf + 0.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uh} />)}
				</g>);
			}
			if (b.fina) {
				const cf = ac > 0.98 ? "#d2301f" : "#2b2c31";
				return svg(<g>
					<path d={d} fill="none" stroke="#2a241e22" strokeWidth={lw + 2} strokeLinecap="round" transform="translate(3,5)" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} />
					<path d={d} fill="none" stroke="#2b2c31" strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} />
					{ac > 0 && <path d={d} fill="none" stroke="#d2301f" strokeWidth={lw * 1.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ac} style={{ filter: "drop-shadow(0 0 6px #ff5a3c)" }} />}
					<circle cx={p[0][0]} cy={p[0][1]} r={lw * 2.2} fill={ac > 0 ? "#d2301f" : "#2b2c31"} />
					{uu > 0.02 && uu < 0.97 && <circle cx={px} cy={py} r={lw * 2 + 3} fill="#d2301f" stroke="#f4f2ec" strokeWidth={2} />}
					{uu > 0.97 && <path d={ponta(fim[0], fim[1])} fill="none" stroke={cf} strokeWidth={lw * 1.3} strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(uu, [0.97, 1], [0, 1], cl)} />}
				</g>);
			}
			if (b.fino) return svg(<g opacity={0.8}>
				<path d={d} fill="none" stroke="#3b3c41" strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} />
				<circle cx={p[0][0]} cy={p[0][1]} r={lw * 1.8} fill="#3b3c41" />
				{uu > 0.97 && <circle cx={fim[0]} cy={fim[1]} r={lw * 1.8 * interpolate(uu, [0.97, 1], [0.3, 1], cl)} fill="#3b3c41" />}
			</g>);
			if (b.pont) { // fusão 01 + ref. 70: fio pontilhado azul que se desenha (máscara) e acende em vermelho na revelação
				const gap = lw * 3.4, mk = `${id}pm`;
				return svg(<g>
					<defs><mask id={mk} maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={12000} height={12000}><path d={d} fill="none" stroke="#fff" strokeWidth={lw * 5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} /></mask></defs>
					<g mask={`url(#${mk})`}>
						<path d={d} fill="none" stroke="#2a241e2a" strokeWidth={lw * 1.1} strokeLinecap="round" strokeDasharray={`0 ${gap}`} transform="translate(3,6)" />
						<path d={d} fill="none" stroke="#2f5fd0" strokeWidth={lw} strokeLinecap="round" strokeDasharray={`0 ${gap}`} />
					</g>
					{ac > 0 && <><defs><mask id={`${mk}r`} maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={12000} height={12000}><path d={d} fill="none" stroke="#fff" strokeWidth={lw * 5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ac} /></mask></defs>
						<path d={d} mask={`url(#${mk}r)`} fill="none" stroke="#d2301f" strokeWidth={lw * 1.35} strokeLinecap="round" strokeDasharray={`0 ${gap}`} style={{ filter: "drop-shadow(0 0 8px #ff5a3c)" }} /></>}
					<circle cx={p[0][0]} cy={p[0][1]} r={lw * 1.6} fill={ac > 0 ? "#d2301f" : "#2f5fd0"} stroke="#f4f2ec" strokeWidth={3} />
					{uu > 0.97 && <circle cx={fim[0]} cy={fim[1]} r={lw * 1.6} fill={ac > 0 ? "#d2301f" : "#2f5fd0"} stroke="#f4f2ec" strokeWidth={3} />}
				</g>);
			}
			return svg(<g>
				<path d={d} fill="none" stroke="#2a241e30" strokeWidth={lw + 4} strokeLinecap="round" strokeLinejoin="round" transform="translate(4,7)" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} />
				<path d={d} fill="none" stroke="#26272c" strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - uu} />
				{ac > 0 && <path d={d} fill="none" stroke="#d2301f" strokeWidth={lw * 1.7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ac} style={{ filter: "drop-shadow(0 0 10px #ff5a3c)" }} />}
				<circle cx={p[0][0]} cy={p[0][1]} r={rn * 0.8} fill={ac > 0 ? "#d2301f" : "#26272c"} stroke="#f4f2ec" strokeWidth={4} />
				{uu > 0.02 && uu < 0.97 && <circle cx={px} cy={py} r={lw * 1.3 + 4} fill="#d2301f" stroke="#f4f2ec" strokeWidth={3} style={{ filter: "drop-shadow(0 0 6px #ff5a3c99)" }} />}
				{uu > 0.97 && <path d={ponta(fim[0], fim[1])} fill="none" stroke={cor} strokeWidth={lw * 1.15} strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(uu, [0.97, 1], [0, 1], cl)} />}
			</g>);
		}
		case "veu":
			return <div style={{ position: "absolute", left: b.x - b.w / 2, top: b.y - b.h / 2, width: b.w, height: b.h, background: "#f5f3ed", opacity: 0.66 * prog(T, b.t, 0.6) }} />;
		case "cerebro": {
			// cérebro visto de cima (2 hemisférios + fissura), em curvas limpas; abraça o quadro inteiro e a rede fica dentro
			const mp = (dd: string, esp = false) => dd.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, a, c) => `${(b.x - b.w / 2 + (esp ? 1 - +a : +a) * b.w).toFixed(0)} ${(b.y - b.h / 2 + +c * b.h).toFixed(0)}`);
			const hemi = "M0.50 0.045 C0.47 0.02 0.40 0.00 0.30 0.01 C0.14 0.03 0.04 0.14 0.03 0.34 C0.01 0.52 0.03 0.72 0.13 0.86 C0.23 0.99 0.40 1.01 0.47 0.97 L0.50 0.94 L0.53 0.97 C0.60 1.01 0.77 0.99 0.87 0.86 C0.97 0.72 0.99 0.52 0.97 0.34 C0.96 0.14 0.86 0.03 0.70 0.01 C0.60 0.00 0.53 0.02 0.50 0.045 Z";
			const fissura = "M0.50 0.045 C0.49 0.30 0.51 0.60 0.50 0.94";
			const giros = ["M0.09 0.22 C0.13 0.25 0.16 0.20 0.21 0.23", "M0.06 0.43 C0.10 0.41 0.13 0.47 0.18 0.44", "M0.06 0.63 C0.10 0.61 0.13 0.67 0.18 0.64", "M0.13 0.83 C0.16 0.80 0.19 0.85 0.23 0.82"];
			const d1 = b.d ?? 1.6, tinta = "#b3261b", brilho = { filter: "drop-shadow(0 0 10px #ff5a3c88)" };
			const t1 = (k: number, dur: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - prog(T, b.t + k, dur) });
			return svg(<g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke={tinta}>
				<path d={mp(hemi)} strokeWidth={22} style={brilho} {...t1(0, d1)} />
				<path d={mp(fissura)} strokeWidth={10} strokeOpacity={0.5} strokeDasharray="0.02 0.015" pathLength={1} opacity={prog(T, b.t + d1 * 0.6, 0.5)} />
				{[false, true].flatMap((e) => giros.map((g, i) => <path key={`${e}${i}`} d={mp(g, e)} strokeWidth={13} strokeOpacity={0.85} {...t1(d1 * 0.55 + i * 0.06, 0.45)} />))}
			</g>);
		}
		case "recorte": {
			// papercraft (vox-director): papel de borda rasgada + fita + retícula opcional, pousa com o mesmo peso do quadro
			const w = b.w;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), width: w, filter: "drop-shadow(8px 14px 10px #3a322a77)" }}>
					<div style={{ background: b.papel ?? "#f6f1e4", padding: w * 0.035, clipPath: bordaRasgada(b.seed ?? 1, 1.3) }}>
						<div style={{ position: "relative", width: "100%", aspectRatio: String(b.prop), overflow: "hidden" }}>
							<Img src={arq(b.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
							{b.ret && <Reticula opacidade={0.14} />}
						</div>
						{b.leg && <div style={{ fontFamily: MARCADOR, fontSize: b.tl ?? 40, color: "#2c2d31", marginTop: 10, textAlign: "center" }}>{b.leg}</div>}
					</div>
					{b.fita !== false && <FitaAdesiva largura={Math.min(220, w * 0.36)} giro={(random(`${id}f`) - 0.5) * 24} style={{ left: "50%", top: -16, marginLeft: -Math.min(110, w * 0.18) }} />}
				</div>
			);
		}
		case "resgate":
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, transform: "translate(-50%,-50%)", width: "max-content", ...fantasma }}>
					<MancheteResgate texto={b.txt} tamanho={b.tam ?? 110} inicio={Math.round(b.t * FPS)} intervalo={Math.max(1, Math.round((b.passo ?? 0.05) * FPS))} seed={b.seed ?? 5} />
				</div>
			);
		case "clipe": {
			// vídeo recortado em card (assets/clipes): entra em t, começa em `ini`, dura até `fim`
			const ar = b.ar ?? 9 / 16, cw = Math.max(b.w, (b.w / b.prop) * ar), ch = cw / ar; // recorte manual: o decodificador WebCodecs ignora objectPosition
			const corte: React.CSSProperties = { position: "absolute", width: cw, height: ch, maxWidth: "none", left: (b.w - cw) / 2, top: ((b.w / b.prop - ch) * (b.py ?? 50)) / 100 };
			const w = b.w, h = w / b.prop, de = Math.round(b.t * FPS), n = Math.max(1, Math.round((b.fim - b.t) * FPS));
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), ...papel, padding: w * 0.022, boxShadow: "0 22px 50px #000b, 0 4px 10px #0008" }}>
					<div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "#0b0f14" }}>
						<Sequence from={de} layout="none"><Freeze frame={n - 1} active={T * FPS >= de + n - 1}><Clip src={staticFile(`${base}/assets/clipes/${b.src}.mp4`)} trimBefore={Math.round((b.ini ?? 0) * FPS)} style={corte} /></Freeze></Sequence>
					</div>
					{b.leg && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: b.tl ?? 34, color: "#2c2d31", marginTop: 12 }}>{b.leg}</div>}
				</div>
			);
		}
		case "obj3d": {
			// objeto 3D de verdade no quadro (isometrico/Cena3D + receitas3d): contorno de caneta, monta peça a peça, sem tremer
			// 12/12/2026 (dono): objeto não pode sair cortado. Tela 1,6x maior com zoom ÷1,6 = mesmo tamanho na tela, com folga
			// para montagem, sombra e pontas; a sombra cai no quadro (fundo transparente) e dá profundidade.
			const M = 1.6, w = Math.round(b.w * M), h = Math.round((b.h ?? Math.round(b.w * 0.8)) * M);
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, width: w, height: h, transform: `translate(-50%,-50%)${b.rot ? ` rotate(${b.rot}deg)` : ""}`, opacity: interpolate(T, [b.t, b.t + 0.2], [0, 1], cl) * op, filter: `drop-shadow(0 ${b.w * 0.03}px ${b.w * 0.035}px #2a221a38)${apag > 0 ? ` blur(${apag * 5}px)` : ""}` }}>
					<Cena3D glb={b.glb} preset={b.src} args={b.args ?? {}} receita={b.receita} modelo={b.modelo} base={base} w={w} h={h} a={T - b.t} de={(b.monta ?? 1.0) * LENTO} az={b.az} el={b.el ?? 32} zoom={(b.zoom ?? 1.35) / M} contorno={b.contorno !== false} />
				</div>
			);
		}
		case "traco": {
			// objeto à caneta fina (tracos.ts): um traço depois do outro, em `d` segundos
			const tr = TRACOS[b.src];
			if (!tr) return null;
			const k = b.w / 400, d = b.d ?? 1.1;
			return svg(<g transform={b.rot ? `rotate(${b.rot} ${b.x} ${b.y})` : undefined}>{tr.map((p, i) => <Linha key={i} id={`${id}t${i}`} pts={p.map(([x, y]) => [b.x + (x - 200) * k, b.y + (y - 200) * k])} c={(p as any).cor ?? b.cor ?? "grafite"} w={b.lw ?? 4} u={prog(T, b.t + (i / tr.length) * d * 0.7, d * 0.35)} dash={b.dash} />)}</g>);
		}
		case "fala": {
			// bloco "Fala real": trecho real de entrevista/podcast tocando dentro do cartaz (som em VideoQuadro, trilha abaixa)
			const m: string = b.moldura ?? "tv", w = b.w, ar = b.ar ?? 16 / 9;
			const h = m === "celular" ? (w * 16) / 9 : m === "polaroid" ? w * 0.86 : m === "quadrado" ? w : (w * 9) / 16;
			const cw = Math.max(w, h * ar), ch = cw / ar;
			const corte: React.CSSProperties = { position: "absolute", width: cw, height: ch, maxWidth: "none", left: ((w - cw) * (b.px ?? 50)) / 100, top: ((h - ch) * (b.py ?? 50)) / 100 };
			const de = Math.round(b.t * FPS), n = Math.max(1, Math.round((b.fim - b.t) * FPS)), fim = T * FPS >= de + n - 1;
			const leg = (b.leg ?? []).find((s: any) => T >= s.t && T < s.ate);
			const tl = b.tl ?? Math.max(30, w * (m === "celular" ? 0.072 : 0.048));
			const tela = (raio: number) => (
				<div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "#0b0f14", borderRadius: raio }}>
					<Sequence from={de} layout="none"><Freeze frame={n - 1} active={fim}><Clip src={staticFile(`${base}/assets/clipes/${b.src}.mp4`)} trimBefore={Math.round((b.ini ?? 0) * FPS)} style={corte} /></Freeze></Sequence>
					{m === "tv" && <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg,#0000 0 3px,#0000000d 3px 5px), radial-gradient(ellipse at 50% 45%,#0000 55%,#0007 120%)" }} />}
					{fim && <div style={{ position: "absolute", inset: 0, background: "#0005", display: "flex", alignItems: "center", justifyContent: "center", fontSize: w * 0.12, color: "#fff" }}>❚❚</div>}
					{leg && <div style={{ position: "absolute", left: w * 0.05, right: w * 0.05, bottom: m === "celular" ? h * 0.2 : h * 0.06, textAlign: "center" }}>
						<span style={{ fontFamily: INTER, fontWeight: 800, fontSize: tl, lineHeight: 1.22, color: "#fff", background: "#000000b8", padding: `${tl * 0.14}px ${tl * 0.32}px`, borderRadius: tl * 0.22, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{leg.txt}</span>
					</div>}
					{m !== "polaroid" && <div style={{ position: "absolute", left: 0, bottom: 0, height: Math.max(5, w * 0.007), width: `${prog(T, b.t, b.fim - b.t, Easing.linear) * 100}%`, background: "#e0262b" }} />}
					{m === "celular" && <div style={{ position: "absolute", left: w * 0.06, top: h * 0.07, display: "flex", alignItems: "center", gap: w * 0.03, fontFamily: INTER, color: "#fff", textShadow: "0 2px 8px #000c" }}>
						<div style={{ width: w * 0.11, height: w * 0.11, borderRadius: w, border: `${w * 0.008}px solid #fff`, background: "#ffffff33" }} />
						<div><div style={{ fontWeight: 800, fontSize: w * 0.055 }}>{b.nome}</div><div style={{ fontWeight: 500, fontSize: w * 0.04, opacity: 0.85 }}>{b.cargo}</div></div>
					</div>}
				</div>
			);
			const nome = (escuro: boolean) => b.nome && m !== "celular" && (
				<div style={{ position: "absolute", left: m === "polaroid" ? undefined : -w * 0.02, top: -w * 0.1, display: m === "polaroid" ? "none" : "block", background: escuro ? "#1f2024" : "#fff", color: escuro ? "#fff" : "#1f2024", fontFamily: INTER, padding: `${w * 0.012}px ${w * 0.03}px`, borderRadius: 10, boxShadow: "4px 8px 14px #0005", transform: "rotate(-2deg)", whiteSpace: "nowrap" }}>
					<span style={{ fontWeight: 900, fontSize: w * 0.042, letterSpacing: 1 }}>{String(b.nome).toUpperCase()}</span>
					{b.cargo && <span style={{ fontWeight: 600, fontSize: w * 0.032, opacity: 0.8 }}>{"  ·  " + b.cargo}</span>}
				</div>
			);
			const fonte = b.fonte && <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: b.tf ?? 30, color: ESC ? "#fff" : "#55575d", marginTop: 16, textAlign: m === "celular" ? "center" : "left" }}>{b.fonte}</div>;
			const caixa: React.CSSProperties = { position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? (m === "polaroid" ? -2.5 : 0)) };
			if (m === "tv") return (
				<div style={caixa}>
					<div style={{ position: "relative", padding: w * 0.045, paddingBottom: w * 0.075, borderRadius: w * 0.045, background: "linear-gradient(160deg,#3a3b40,#16171a 70%)", boxShadow: "0 30px 60px #000b, inset 0 2px 0 #ffffff22" }}>
						{tela(w * 0.02)}
						<div style={{ position: "absolute", right: w * 0.05, bottom: w * 0.025, display: "flex", gap: w * 0.015 }}>{[0, 1].map((k) => <div key={k} style={{ width: w * 0.025, height: w * 0.025, borderRadius: w, background: k ? "#e0262b" : "#55565b" }} />)}</div>
						{nome(false)}
					</div>
					{fonte}
				</div>
			);
			if (m === "celular") return (
				<div style={caixa}>
					<div style={{ position: "relative", padding: w * 0.04, borderRadius: w * 0.14, background: "linear-gradient(150deg,#2b2c31,#0d0e10)", boxShadow: "0 30px 60px #000b, inset 0 0 0 3px #ffffff1a" }}>
						{tela(w * 0.1)}
						<div style={{ position: "absolute", left: "50%", top: w * 0.065, width: w * 0.26, height: w * 0.06, marginLeft: -w * 0.13, borderRadius: w, background: "#000" }} />
					</div>
					{fonte}
				</div>
			);
			if (m === "polaroid") return (
				<div style={caixa}>
					<div style={{ position: "relative", ...papel, background: "#fbfaf6", padding: w * 0.05, paddingBottom: w * 0.2 }}>
						{tela(0)}
						<div style={{ position: "absolute", left: w * 0.05, bottom: w * 0.035, fontFamily: MARCADOR, fontSize: w * 0.085, color: "#1f2024" }}>{b.nome}{b.cargo ? <span style={{ fontSize: w * 0.05, color: COR.azul }}>{"  " + b.cargo}</span> : null}</div>
						{[[-0.04, -14], [0.82, 12]].map(([x, r], k) => <div key={k} style={{ position: "absolute", left: w * x, top: -w * 0.03, width: w * 0.28, height: w * 0.075, background: "#efe3b8b0", transform: `rotate(${r}deg)`, boxShadow: "0 2px 4px #0002" }} />)}
					</div>
					{fonte}
				</div>
			);
			return (
				<div style={caixa}>
					<div style={{ position: "relative", ...papel, padding: w * 0.022 }}>
						{tela(0)}
						<Ima c={b.ima ?? "#d9321f"} style={{ left: "50%", marginLeft: -20, top: -14 }} />
						{nome(true)}
					</div>
					{fonte}
				</div>
			);
		}
		case "gif": {
			// meme da biblioteca (assets/memes): sprite com todos os quadros numa imagem; transparente = recorte, senão vira foto presa por ímã
			const w = b.w, h = (w * b.gh) / b.gw, q = Math.floor(Math.max(0, T - b.t) * b.fps) % b.n;
			const lin = Math.ceil(b.n / b.cols);
			const quadro = (
				<div style={{ position: "relative", width: w, height: h, overflow: "hidden" }}>
					<Img src={staticFile(`${base}/assets/memes/${b.src}.webp`)} style={{ position: "absolute", width: w * b.cols, height: h * lin, left: -(q % b.cols) * w, top: -Math.floor(q / b.cols) * h, maxWidth: "none" }} />
					{[b.topo, b.base].map((m: string | undefined, k: number) => m && <div key={k} style={{ position: "absolute", left: 0, right: 0, [k ? "bottom" : "top"]: w * 0.02, textAlign: "center", fontFamily: "'Anton', sans-serif", fontSize: b.tm ?? w * 0.12, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", WebkitTextStroke: `${w * 0.016}px #000`, paintOrder: "stroke fill", whiteSpace: "pre" }}>{m}</div>)}
				</div>
			);
			return b.alfa
				? <div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0) }}>{quadro}</div>
				: <div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), ...papel, padding: w * 0.032 }}>{quadro}<Ima c={b.ima ?? "#33353b"} style={{ left: "50%", marginLeft: -20, top: -14 }} /></div>;
		}
		case "etiqueta": {
			const tam = b.tam ?? 50;
			const bal = T > b.t + 0.26 ? Math.sin((T - b.t) * 11) * 5 * Math.exp(-(T - b.t - 0.26) * 3.4) : 0;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto((b.rot ?? 0) + bal), display: "flex", alignItems: "center", gap: tam * 0.32, padding: `${tam * 0.2}px ${tam * 0.5}px ${tam * 0.2}px ${tam * 0.3}px`, background: "linear-gradient(#f4f3ef,#dfddd6)", borderRadius: 6, boxShadow: "6px 10px 12px #3a322a66, inset 0 2px 0 #fff, inset 0 -2px 0 #00000018", whiteSpace: "nowrap" }}>
					<Ima c={b.ima ?? "#33353b"} s={tam * 0.66} style={{ position: "relative" }} />
					<span style={{ fontFamily: INTER, fontWeight: 800, fontSize: tam, color: "#26272b", letterSpacing: -0.5 }}>{b.txt}</span>
					{b.risca != null && T > b.risca && <svg style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 100 100" preserveAspectRatio="none"><path d={`M${4} 60L${4 + 93 * prog(T, b.risca, 0.2)} ${60 - 18 * prog(T, b.risca, 0.2)}`} stroke={COR.vermelho} strokeWidth={10} vectorEffect="non-scaling-stroke" strokeLinecap="round" fill="none" /></svg>}
				</div>
			);
		}
		case "texto":
			return <>{<div style={{ ...(ESC ? escuro : {}), position: "absolute", left: b.x, top: b.y, transform: b.rot ? `rotate(${b.rot}deg)` : undefined, ...fantasma }}><Escrita id={id} txt={b.txt} tam={b.tam ?? 90} c={b.cor} T={T} t={b.t} vel={b.vel} centro={b.centro} /></div>}{b.circ != null && circulo(String(b.txt).replace(/\*/g, ""), b.tam ?? 90, 1.12, b.centro !== false)}</>;
		case "numero": {
			const v = interpolate(T, [b.t, b.t + (b.d ?? 0.8)], [b.de ?? 0, b.valor], { ...cl, easing: Easing.out(Easing.cubic) });
			const n = v.toLocaleString("pt-BR", { minimumFractionDigits: b.casas ?? 0, maximumFractionDigits: b.casas ?? 0, useGrouping: !b.semSep });
			return <><div style={{ ...(ESC ? escuro : {}), position: "absolute", left: b.x, top: b.y, transform: "translateX(-50%)", fontFamily: MARCADOR, fontSize: b.tam ?? 150, lineHeight: 1, color: cor(b.cor ?? "azul"), whiteSpace: "nowrap", WebkitTextStroke: `${(b.tam ?? 150) * 0.014}px currentColor`, opacity: prog(T, b.t, 0.1) * op }}>{`${b.pre ?? ""}${n}${b.suf ?? ""}`}</div>{b.circ != null && circulo(`${b.pre ?? ""}${b.valor.toLocaleString("pt-BR", { minimumFractionDigits: b.casas ?? 0, maximumFractionDigits: b.casas ?? 0, useGrouping: !b.semSep })}${b.suf ?? ""}`, b.tam ?? 150, 1, true)}</>;
		}
		case "barras": {
			// comparação de números à caneta (ideia do motion/BarrasCrescem): contorno, hachura e valor contando; cada barra cresce no seu t
			const tam = b.tam ?? 46, alt = tam * 1.15, passo = tam * 2.85, x0 = b.x - b.w / 2;
			const fmt = (v: number) => `${b.pre ?? ""}${v.toLocaleString("pt-BR", { minimumFractionDigits: b.casas ?? 0, maximumFractionDigits: b.casas ?? 0 })}${b.suf ?? ""}`;
			const dados: { r: string; v: number; c: string; t: number }[] = b.dados;
			const max = Math.max(...dados.map((d) => d.v));
			const livre = b.w - Math.max(...dados.map((d) => fmt(d.v).length)) * tam * 0.72 - 30; // sobra para o valor na ponta
			const letra = { fontFamily: MARCADOR, strokeWidth: tam * 0.014 };
			return svg(<>
				{dados.map((d, i) => {
					if (T < d.t) return null;
					const g = prog(T, d.t, (b.d ?? 0.7) * LENTO, Easing.out(Easing.cubic));
					const y = b.y + i * passo, yb = y + tam * 1.25, L = Math.max(10, (livre * d.v) / max), l = Math.max(10, L * g), tinta = cor(d.c);
					const cid = `${id}b${i}`;
					return (
						<g key={i}>
							<text x={x0} y={y + tam * 0.9} fontSize={tam} fill={cor("grafite")} stroke={cor("grafite")} opacity={prog(T, d.t, 0.15)} {...letra}>{d.r}</text>
							<clipPath id={cid}><rect x={x0 - 12} y={yb - 12} width={l + 12} height={alt + 24} /></clipPath>
							<g clipPath={`url(#${cid})`}>
								<rect x={x0} y={yb} width={L} height={alt} fill={tinta} opacity={0.2} />
								{Array.from({ length: Math.ceil((L + alt) / 24) }, (_, k) => <path key={k} d={`M${x0 + k * 24 - alt} ${yb + alt - 3}L${x0 + k * 24 - 4} ${yb + 3}`} stroke={tinta} strokeWidth={4} opacity={0.55} strokeLinecap="round" clipPath={`url(#${cid}r)`} />)}
								<Linha id={cid + "t"} pts={[[x0, yb], [x0 + L, yb]]} c={d.c} w={6} u={1} />
								<Linha id={cid + "u"} pts={[[x0, yb + alt], [x0 + L, yb + alt]]} c={d.c} w={6} u={1} />
							</g>
							<clipPath id={`${cid}r`}><rect x={x0} y={yb} width={L} height={alt} /></clipPath>
							<path d={`M${x0 + l} ${yb - 2}L${x0 + l - 2} ${yb + alt + 3}`} stroke={tinta} strokeWidth={7} strokeLinecap="round" />
							<path d={`M${x0 - 2} ${yb - 12}L${x0 + 1} ${yb + alt + 12}`} stroke={cor("grafite")} strokeWidth={7} strokeLinecap="round" />
							<text x={x0 + l + 24} y={yb + alt * 0.86} fontSize={tam * 1.2} fill={tinta} stroke={tinta} {...letra}>{fmt(d.v * g)}</text>
						</g>
					);
				})}
			</>);
		}
		case "marca": {
			// palavra grifada / circulada / sublinhada à mão (motion/MarcaTexto); `em` = instante do traço
			const tinta = cor(b.cor ?? "vermelho"), modo = b.modo ?? "marca";
			return (
				<div style={{ ...(ESC ? escuro : {}), position: "absolute", left: b.x, top: b.y, transform: `translateX(-50%) rotate(${b.rot ?? 0}deg)`, width: "max-content", ...fantasma, opacity: prog(T, b.t, 0.15) * op }}>
					<MarcaTexto antes={b.antes} destaque={b.destaque} depois={b.depois} modo={modo} inicio={Math.round((b.em ?? b.t + 0.25) * FPS)} tamanho={b.tam ?? 90} cor={cor("grafite")} corMarca={modo === "marca" ? `${tinta}59` : tinta} fonte={MARCADOR} maiuscula={false} />
				</div>
			);
		}
		case "linha":
			return svg(<Linha id={id} pts={b.pts} c={b.cor} w={b.lw} u={u} dash={b.dash} seta={b.seta} setaIni={b.setaIni} />);
		case "cota": {
			// cota de engenharia: duas linhas de chamada e a seta dupla medindo
			const [x2, y2] = [b.x2, b.y2], vert = Math.abs(x2 - b.x) < Math.abs(y2 - b.y), e = b.ext ?? 46;
			const ext = (x: number, y: number) => (vert ? [[x - e, y], [x + e, y]] : [[x, y - e], [x, y + e]]);
			return svg(<>
				<Linha id={id + "a"} pts={ext(b.x, b.y)} c={b.cor ?? "azul"} w={4} u={prog(T, b.t, 0.15)} />
				<Linha id={id + "b"} pts={ext(x2, y2)} c={b.cor ?? "azul"} w={4} u={prog(T, b.t + (b.d ?? 0.5) * 0.8, 0.15)} />
				<Linha id={id + "c"} pts={[[b.x, b.y], [x2, y2]]} c={b.cor ?? "azul"} w={b.lw ?? 6} u={prog(T, b.t + 0.1, b.d ?? 0.5)} seta setaIni />
			</>);
		}
		case "elipse": {
			const pts = Array.from({ length: 34 }, (_, i) => { const a = -2.2 + (i / 33) * 6.75; const k = 1 + (i / 33 - 0.5) * 0.07; return [b.x + Math.cos(a) * b.rx * k, b.y + Math.sin(a) * b.ry * k]; });
			return svg(<Linha id={id} pts={pts} c={b.cor ?? "vermelho"} w={b.lw ?? 8} u={u} />);
		}
		case "xis": {
			const s = b.s ?? 120;
			return svg(<><Linha id={id + "1"} pts={[[b.x - s, b.y - s], [b.x + s, b.y + s]]} c="vermelho" w={b.lw ?? 15} u={prog(T, b.t, 0.14)} /><Linha id={id + "2"} pts={[[b.x + s, b.y - s], [b.x - s, b.y + s]]} c="vermelho" w={b.lw ?? 15} u={prog(T, b.t + 0.13, 0.14)} /></>);
		}
		case "caixa": {
			const { w, h } = b;
			const n = Math.ceil((w + h) / 26);
			return svg(<>
				{b.hach && Array.from({ length: n }, (_, i) => {
					const s = i * 26, x1 = Math.min(s, w), y1 = s - x1, y2 = Math.min(s, h), x2 = s - y2;
					return <Linha key={i} id={`${id}h${i}`} pts={[[b.x + x1, b.y + h - y1], [b.x + x2, b.y + h - y2]]} c={b.hach} w={3} u={prog(T, b.t + 0.3 + (i / n) * 0.5, 0.12)} />;
				})}
				<Linha id={id} pts={[[b.x, b.y + h], [b.x, b.y], [b.x + w, b.y], [b.x + w, b.y + h], [b.x, b.y + h]]} c={b.cor} w={b.lw ?? 6} u={u} dash={b.dash} />
			</>);
		}
		case "desenho": {
			const d = DESENHOS[b.src];
			if (!d) return null;
			const k = b.w / d.w, tr = d.ops.flatMap((o) => (o.t === "traco" ? [o.p] : []));
			return svg(<>{tr.map((p, i) => <Linha key={i} id={`${id}d${i}`} pts={p.map(([x, y]) => [b.x + (x - d.w / 2) * k, b.y + (y - d.h / 2) * k])} c={b.cor} w={b.lw ?? 6} u={prog(T, b.t + (i / tr.length) * (b.d ?? 0.7) * 0.6, (b.d ?? 0.7) * 0.5)} dash={b.dash} />)}</>);
		}
		case "carimbo": {
			const s = T - b.t;
			const z = s < 0.12 ? 2.1 - (s / 0.12) * 1.1 : 1 + Math.exp(-(s - 0.12) * 14) * Math.sin((s - 0.12) * 50) * 0.05;
			const c = ESC ? "#ffffff" : cor(b.cor ?? "vermelho"), tam = b.tam ?? 100;
			return <div style={{ position: "absolute", left: b.x, top: b.y, transform: `translate(-50%,-50%) rotate(${b.rot ?? -8}deg) scale(${z})`, opacity: Math.min(ESC ? 1 : 0.92, s / 0.08) }}>
				<div style={{ border: `${tam * 0.09}px solid ${c}`, borderRadius: 14, padding: `${tam * 0.06}px ${tam * 0.26}px`, fontFamily: INTER, fontWeight: 900, fontSize: tam, lineHeight: 1.08, color: c, letterSpacing: 2, whiteSpace: "nowrap", background: ESC ? "#d9321f" : "#f3f1ea66", boxShadow: ESC ? "0 14px 36px #000a" : undefined }}>{b.txt}</div>
			</div>;
		}
		case "cartao":
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), ...papel, width: b.w, padding: b.pad ?? 34, boxSizing: "border-box" }}>
					{b.titulo && <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: (b.tam ?? 34) * 1.25, color: cor(b.ct), marginBottom: 14, lineHeight: 1.1 }}>{b.titulo}</div>}
					{(b.linhas ?? []).map((l: string, i: number) => <div key={i} style={{ fontFamily: MONO, fontWeight: 500, fontSize: b.tam ?? 34, color: "#3b3c41", lineHeight: 1.38 }}>{l}</div>)}
					<Ima c={b.ima ?? "#33353b"} style={{ left: 18, top: -12 }} /><Ima c={b.ima ?? "#33353b"} style={{ right: 18, top: -12 }} />
				</div>
			);
		case "balao": {
			// balão de fala recortado (piada)
			const tam = b.tam ?? 50;
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? -2) }}>
					<div style={{ background: "#fff", border: "5px solid #26272b", borderRadius: tam * 0.7, padding: `${tam * 0.3}px ${tam * 0.6}px`, fontFamily: "'Bangers', sans-serif", fontSize: tam, lineHeight: 1.1, color: "#1f2024", whiteSpace: "pre", textAlign: "center", boxShadow: "6px 10px 14px #3a322a55" }}>{b.txt}</div>
					<svg width={60} height={50} style={{ position: "absolute", top: "calc(100% - 7px)", left: b.rabo ?? "30%" }}><path d="M4 0L14 44L48 0" fill="#fff" stroke="#26272b" strokeWidth={5} /></svg>
				</div>
			);
		}
		case "conversa": {
			// print de conversa de celular (formato meme, sem marca): msgs = [{de:"eu"|"ele", txt, t}], "ele" mostra "digitando" 0,45 s antes
			const w = b.w ?? 560, f = w / 560;
			const msgs: { de: string; txt: string; t: number }[] = b.msgs ?? [];
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0) }}>
					<div style={{ width: w, background: "#111418", borderRadius: 44 * f, padding: 14 * f, boxShadow: "10px 18px 26px #3a322a77, 2px 3px 5px #3a322a66" }}>
						<div style={{ background: "#ece5dd", borderRadius: 32 * f, overflow: "hidden", minHeight: b.h ?? (150 + 105 * msgs.length) * f }}>
							<div style={{ display: "flex", alignItems: "center", gap: 14 * f, background: "#1f6e5c", padding: `${18 * f}px ${22 * f}px` }}>
								<div style={{ width: 54 * f, height: 54 * f, borderRadius: 60, background: b.corFoto ?? "#9fb7c9", flexShrink: 0, fontFamily: INTER, fontWeight: 800, fontSize: 26 * f, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{(b.nome ?? "?")[0]}</div>
								<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30 * f, color: "#fff", whiteSpace: "nowrap" }}>{b.nome ?? "Contato"}</div>
							</div>
							<div style={{ display: "flex", flexDirection: "column", gap: 12 * f, padding: 20 * f }}>
								{msgs.flatMap((m, i) => {
									const eu = m.de === "eu", s = T - m.t;
									const digitando = !eu && s > -0.45 && s < 0;
									if (s < 0 && !digitando) return [];
									const k = digitando ? 1 : Math.min(1, s / 0.16), pulo = digitando ? 0 : Math.exp(-s * 9) * Math.sin(s * 30) * 0.06;
									return [<div key={i} style={{ alignSelf: eu ? "flex-end" : "flex-start", maxWidth: "82%", transform: `scale(${0.6 + 0.4 * k + pulo})`, transformOrigin: eu ? "100% 100%" : "0% 100%", opacity: k, background: eu ? "#d9fdd3" : "#ffffff", borderRadius: 22 * f, [eu ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 6 * f, padding: `${12 * f}px ${18 * f}px`, boxShadow: "0 2px 2px #00000022", fontFamily: INTER, fontWeight: 600, fontSize: (b.tam ?? 32) * f, lineHeight: 1.25, color: "#1b1d21", whiteSpace: "pre-wrap" }}>
										{digitando ? <span style={{ letterSpacing: 6 * f, color: "#8a8f96" }}>{"•••".slice(0, 1 + (Math.floor(T * 6) % 3))}</span> : m.txt}
									</div>];
								})}
							</div>
						</div>
					</div>
					<Ima c={b.ima ?? "#33353b"} style={{ left: "50%", marginLeft: -20, top: -14 }} />
				</div>
			);
		}
		case "ima":
			return <div style={{ position: "absolute", left: b.x, top: b.y, ...solto(0) }}><Ima c={b.cor ?? "#33353b"} s={b.s ?? 56} style={{ position: "relative" }} /></div>;
		case "regua":
			return (
				<div style={{ position: "absolute", left: b.x, top: b.y, ...solto(b.rot ?? 0), width: b.w, height: 74, background: "linear-gradient(#d9d9d6,#f2f2f0 30%,#b5b5b2)", borderRadius: 5, boxShadow: "6px 12px 14px #3a322a77", overflow: "hidden" }}>
					<svg width={b.w} height={74}>{Array.from({ length: Math.floor(b.w / 12) }, (_, i) => <rect key={i} x={10 + i * 12} y={0} width={2} height={i % 10 === 0 ? 34 : i % 5 === 0 ? 24 : 14} fill="#555" />)}</svg>
				</div>
			);
	}
	return null;
};

const CtaQ: React.FC<{ T: number; t: number; base: string; y?: number }> = ({ T, t, base, y = 1130 }) => { // y: altura do card (fusão 06/12/2026: acima do quadro)
	const P = pouso(T, t);
	const clique = T > t + 0.85;
	return (
		<div style={{ position: "absolute", left: 540, top: y, width: 900, padding: "34px 40px", ...papel, boxShadow: "14px 26px 40px #2a241e88", opacity: P.op, transform: `translate(-50%,-50%) translateY(${-P.h * 140}px) rotate(${-1.2 + P.h * 6}deg) scale(${1 + P.h * 0.5})`, display: "flex", alignItems: "center", gap: 28, boxSizing: "border-box" }}>
			<Ima c="#d9321f" s={54} style={{ left: "50%", marginLeft: -27, top: -24 }} />
			<Img src={staticFile(`${base}/assets/avatar.png`)} style={{ width: 130, height: 130, borderRadius: 130, objectFit: "cover" }} />
			<div style={{ flex: 1 }}>
				<div style={{ fontFamily: MARCADOR, fontSize: 66, color: COR.grafite, lineHeight: 1.1, whiteSpace: "nowrap" }}>Well Machado</div>
				<div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 30, color: "#6b6a66" }}>@well.free</div>
			</div>
			<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: "#fff", background: clique ? "#1fa855" : COR.azul, borderRadius: 14, padding: "20px 26px", whiteSpace: "nowrap", transform: `scale(${clique ? 1 + 0.12 * Math.exp(-(T - t - 0.85) * 12) : 1})` }}>{clique ? "seguindo ✓" : "seguir"}</div>
		</div>
	);
};

// ---------- legenda: faixa de acrílico fosco com tique azul, uma linha ----------
const Legenda: React.FC<{ r: RoteiroQ; T: number }> = ({ r, T }) => {
	const grupos = React.useMemo(() => {
		const g: { ini: number; fim: number; ps: Palavra[] }[] = [];
		let a: Palavra[] = [];
		const fecha = () => { if (a.length) g.push({ ini: a[0].start, fim: a[a.length - 1].end + 0.5, ps: a }); a = []; };
		(r.palavras ?? []).forEach((w) => {
			if (a.length && [...a, w].map((x) => x.word).join(" ").length > 27) fecha();
			a.push(w);
			if (/[.?!:]$/.test(w.word)) fecha();
		});
		fecha();
		g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? 1e9)));
		return g;
	}, [r.palavras]);
	const dest = React.useMemo(() => new Set((r.destaques ?? []).map(norm)), [r.destaques]);
	const g = grupos.find((x) => T >= x.ini - 0.03 && T < x.fim - 0.03);
	if (!g) return null;
	return (
		<div style={{ position: "absolute", left: 0, width: 1080, top: 1560, display: "flex", justifyContent: "center" }}>
			<div style={{ display: "flex", alignItems: "center", gap: 24, background: "rgba(250,250,248,.92)", borderRadius: 16, padding: "20px 36px 20px 28px", boxShadow: "0 12px 34px #1a171444, inset 0 0 0 2px #ffffffcc", whiteSpace: "nowrap" }}>
				<div style={{ width: 10, height: 56, borderRadius: 6, background: COR.azul }} />
				<div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 52, letterSpacing: -1 }}>
					{g.ps.map((w, k) => <span key={k} style={{ color: T < w.start - 0.03 ? "#a3a19b" : dest.has(norm(w.word)) ? COR.azul : "#1f2024" }}>{w.word}{k < g.ps.length - 1 ? " " : ""}</span>)}
				</div>
			</div>
		</div>
	);
};

export const VideoQuadro: React.FC<RoteiroQ> = (r) => {
	const T = useCurrentFrame() / FPS;
	const dur = useVideoConfig().durationInFrames;
	const { w: W, h: H } = r.quadro;
	LENTO = r.lento ?? 1;
	if (!r.camera.length) return null;
	const c = camera(r.camera, T);
	ZOOM = c.z;
	ESC = !!r.fundos;
	MESA = !!(r as any).mesa; INCL = c.i; ROTZ = c.r;
	const D3 = c.i > 0.05;
	const ANEL = ["foto", "gif", "numero", "placa", "carimbo"];
	const bat = r.itens.filter((b) => b.tipo === "carimbo").reduce((s, b) => (T > b.t + 0.1 && T < b.t + 0.6 ? s + Math.exp(-(T - b.t - 0.1) * 12) * Math.sin((T - b.t) * 80) * 7 : s), 0);
	const CY = 835;
	const ki = 1 + Math.min(1.2, c.i / 30); // inclinado: o fundo do plano mostra mais quadro
	const meia = { x: (540 / c.z) * ki + 560, y: (1085 / c.z) * ki + 520 };
	// itens "altos" ficam mais perto da lente: paralaxe pela altura
	const alt: Record<string, number> = { fala: 0.014, clipe: 0.014, foto: 0.022, gif: 0.02, balao: 0.03, impresso: 0.012, etiqueta: 0.03, cartao: 0.012, ima: 0.03, regua: 0.03 };
	const luz = Math.sin(T * 0.16) * 14;
	// fala real tocando: trilha cai para 30% (entra 0,3 s antes e volta 0,3 s depois)
	const falas = r.itens.filter((b) => b.tipo === "fala");
	const abaixa = (t: number) => falas.reduce((m, b) => Math.min(m, 1 - 0.7 * Math.min(interpolate(t, [b.t - 0.3, b.t], [0, 1], cl), interpolate(t, [b.fim, b.fim + 0.3], [1, 0], cl))), 1);
	return (
		<AbsoluteFill style={{ background: "linear-gradient(125deg,#a5a19a,#7c7871)" }}>
			{r.fundos?.map((f, i) => {
				const de = Math.round(f.t * FPS), fim = r.fundos![i + 1] ? Math.round(r.fundos![i + 1].t * FPS) + 6 : dur;
				if (T * FPS < de || T * FPS >= fim) return null;
				return (
					<AbsoluteFill key={i} style={{ opacity: i ? prog(T, f.t, 0.2) : 1, background: "#000" }}>
						<Sequence from={de} durationInFrames={fim - de} layout="none"><Clip src={staticFile(`${r.base}/assets/clipes/${f.src}.mp4`)} trimBefore={Math.round((f.ini ?? 0) * FPS)} style={{ width: "100%", height: "100%" }} /></Sequence>
						<AbsoluteFill style={{ background: `rgba(6,10,18,${f.escuro ?? 0.36})` }} />
					</AbsoluteFill>
				);
			})}
			<div style={c.i > 0.05 ? { position: "absolute", inset: 0, perspective: 2100, perspectiveOrigin: `540px ${CY - 250}px` } : { position: "absolute", inset: 0 }}>
			<div style={c.i > 0.05 ? { position: "absolute", inset: 0, transform: `rotateX(${c.i}deg)`, transformOrigin: `540px ${CY}px`, transformStyle: "preserve-3d" } : { position: "absolute", inset: 0 }}>
			<div style={{ position: "absolute", left: 540, top: CY, width: 0, height: 0, transform: `rotate(${c.r}deg) scale(${c.z}) translate(${-c.x}px,${-c.y + bat}px)`, transformOrigin: "0 0", ...(MESA && D3 ? { transformStyle: "preserve-3d" as const } : {}) }}>
				{MESA && <>
				{/* esteira de papel pontilhada com espessura (ref. 70) + manchas de luz da janela */}
				<div style={{ position: "absolute", left: -90, top: -90, width: W + 180, height: H + 180, borderRadius: 54, background: "#f5f5f2", backgroundImage: "radial-gradient(#cdd2d8 6px, transparent 6.6px)", backgroundSize: "72px 72px", backgroundPosition: "36px 36px", boxShadow: "0 24px 0 #c9ccd0, 0 28px 0 #a6aaaf, 90px 140px 130px #2a241e70" }} />
				<div style={{ position: "absolute", left: W * 0.08, top: H * 0.18, width: W * 0.7, height: H * 0.5, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, transform: "skewX(-18deg)", opacity: 0.35, filter: "blur(38px)" }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ background: "#fff3d6" }} />)}</div>
				</>}
				{!r.fundos && !MESA && <>
				<div style={{ position: "absolute", left: -56, top: -56, width: W + 112, height: H + 112, background: "linear-gradient(120deg,#d4d4d2,#9a9a98 40%,#c9c9c7 70%,#858583)", borderRadius: 22, boxShadow: c.z < 0.8 ? "40px 60px 90px #2a241ecc" : undefined }} />
				<Img src={staticFile(`${r.base}/assets/fotos/quadro.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, maxWidth: "none" }} />
				<div style={{ position: "absolute", left: 0, top: 0, width: W, height: 60, background: "linear-gradient(#3a322a44,transparent)" }} />
				<div style={{ position: "absolute", left: 0, top: 0, width: 50, height: H, background: "linear-gradient(90deg,#3a322a3a,transparent)" }} />
				</>}
				{r.itens.map((b, i) => {
					if (T < b.t - 0.02) return null;
					if (r.fundos && b.ate != null && T > b.ate + 0.35) return null;
					if (b.tipo === "cerebro" || b.tipo === "veu" || b.tipo === "mascote") { /* sempre visível */ } else if (b.tipo === "linha" || b.tipo === "cota" || b.tipo === "fio" || b.tipo === "trilho") {
						const q: number[][] = b.tipo === "linha" || b.tipo === "trilho" ? b.pts : [[b.x, b.y], [b.x2, b.y2]];
						const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
						if (Math.min(...xs) > c.x + meia.x || Math.max(...xs) < c.x - meia.x || Math.min(...ys) > c.y + meia.y || Math.max(...ys) < c.y - meia.y) return null;
					} else if ( (Math.abs(b.x - c.x) > meia.x + (b.w ?? 0) / 2 || Math.abs(b.y - c.y) > meia.y)) return null;
					const k = alt[b.tipo] ?? 0;
					const pe = MESA && D3 && (b.tipo === "mascote" || b.tipo === "pilula");
					// anel de impacto que se espalha no papel quando o item pousa (ref. 70)
					const tl = b.t + 0.26 * LENTO, sa = T - tl;
					const anel = MESA && b.t > 0.05 && ANEL.includes(b.tipo) && b.fio !== false && sa > 0 && sa < 0.9 ? (() => {
						const R = Math.max(160, (b.w ?? (b.tam ?? 200) * 1.6) * 0.62) * (0.35 + 0.85 * Easing.out(Easing.cubic)(sa / 0.9));
						const cy = b.tipo === "numero" ? b.y + (b.tam ?? 150) / 2 : b.y;
						return <div style={{ position: "absolute", left: b.x - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", border: `6px solid ${ACENTO}`, opacity: 0.5 * (1 - sa / 0.9) }} />;
					})() : null;
					return <React.Fragment key={i}>{anel}<div style={{ position: "absolute", ...(k ? { transform: `translate(${(b.x - c.x) * k}px,${(b.y - c.y) * k}px)` } : {}), ...(pe ? { transformStyle: "preserve-3d" as const } : {}) }}><ItemV b={b} T={T} base={r.base} id={`i${i}`} /></div></React.Fragment>;
				})}
				{!r.fundos && !MESA && <>
				{/* calha com canetas e apagador */}
				<div style={{ position: "absolute", left: -20, top: H + 30, width: W + 40, height: 90, background: "linear-gradient(#e2e2e0,#8f8f8d)", borderRadius: 12, boxShadow: "0 30px 40px #2a241e99" }} />
				{([["#1c1c1e", 900], ["#1f4fc4", 1260], ["#d9321f", 1620]] as [string, number][]).map(([cc, x]) => <div key={x} style={{ position: "absolute", left: x, top: H + 12, width: 290, height: 46, borderRadius: 14, background: "linear-gradient(#fff,#ddd 50%,#aaa)", boxShadow: "0 8px 10px #0006", overflow: "hidden" }}><div style={{ width: 100, height: 46, background: cc }} /></div>)}
				<div style={{ position: "absolute", left: 2200, top: H - 8, width: 300, height: 74, borderRadius: 10, background: "linear-gradient(#4b4d52 60%,#e8e6df 60%)", boxShadow: "0 8px 12px #0007" }} />
				</>}
			</div>
			</div>
			</div>
			{/* luz da janela deslizando + queda de luz */}
			{!r.fundos && <>
			<AbsoluteFill style={{ background: `linear-gradient(112deg, transparent ${18 + luz}%, #ffffff2e ${30 + luz}%, #ffffff10 ${37 + luz}%, transparent ${44 + luz}%)` }} />
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 42% 38%, transparent 52%, #2a241e44 112%)" }} />
			</>}
			{r.cta != null && T >= r.cta && <CtaQ T={T} t={r.cta} base={r.base} y={(r as any).ctaY} />}
			<Legenda r={r} T={T} />
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{falas.map((b, i) => <Sequence key={`fala${i}`} from={Math.round(b.t * FPS)} durationInFrames={Math.max(1, Math.round((b.fim - b.t) * FPS))}><Audio src={staticFile(`${r.base}/assets/clipes/${b.src}.mp4`)} trimBefore={Math.round((b.ini ?? 0) * FPS)} volume={b.vol ?? 1} /></Sequence>)}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(v) => (r.volumeTrilha ?? 0.06) * interpolate(v, [0, 20, dur - 24, dur], [0.6, 1, 1, 0], cl) * abaixa(v / FPS)} />}
			{r.sfx && <Audio src={staticFile(`${r.base}/${r.sfx}`)} />}
			{(r.sfx ? [] : r.sons ?? []).map((s, i) => <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={45}><Audio src={staticFile(`sfx/${s.arq}`)} volume={s.vol ?? 0.1} /></Sequence>)}
		</AbsoluteFill>
	);
};

export const calcularMetadadosQuadro: CalculateMetadataFunction<RoteiroQ> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
