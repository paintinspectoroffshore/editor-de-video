// Estilos 02, 04, 05, 06, 07: cinema real, sketchnote, HQ pop-art, partículas, tipografia relâmpago.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Ctx, FPS, hz, mix, prog, pulo, sai, useT } from "./base";

// ---------- 02 cinema real ----------
export const Cinema: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p;
	const c: [string, number][] = [["queijo", p(1, "mostrando", -0.1)], ["queijo2", p(1, "derretendo", -0.15)], ["forno", p(1, "massa", -0.1)], ["forno2", p(1, "forno", -0.3)], ["clientes", p(1, "clientes", -0.25)], ["clientes2", p(1, "satisfeitos", -0.05)]];
	const fim = x.fim[1] + 0.05;
	return (
		<AbsoluteFill style={{ background: "#000" }}>
			{c.map(([n, t], k) => {
				const f = c[k + 1]?.[1] ?? fim; if (T < t - 0.04 || T >= f) return null;
				const u = (T - t) / (f - t), so = prog(T, t, 0.22, sai);
				return (
					<AbsoluteFill key={n} style={{ transform: `scale(${mix(1.16, 1.04, so) + u * 0.06}) translateX(${(k % 2 ? 1 : -1) * u * 14}px)`, filter: "contrast(1.12) saturate(1.3) sepia(.08)" }}>
						<Sequence from={Math.round((t - 0.12) * FPS)} layout="none"><OffthreadVideo muted src={staticFile(`${x.base}/assets/clipes/${n}.mp4`)} style={{ width: 1080, height: 1920, objectFit: "cover" }} /></Sequence>
						<AbsoluteFill style={{ background: "#fff", opacity: 0.55 * (1 - prog(T, t, 0.14)) }} />
					</AbsoluteFill>
				);
			})}
			<AbsoluteFill style={{ background: "linear-gradient(#000a 0,transparent 22%,transparent 60%,#000c 92%)" }} />
			<div style={{ position: "absolute", left: 60, right: 60, top: 1700, height: 4, background: "#ffffff44" }}><div style={{ width: `${((T - c[0][1]) / (fim - c[0][1])) * 100}%`, height: 4, background: "#fff" }} /></div>
		</AbsoluteFill>
	);
};

// ---------- 04 sketchnote ----------
const NK = "#1b1a1d", AM = "#ffc72e", CZ = "#b9b6ae";
const Tr: React.FC<{ d: string; u: number; w?: number; c?: string; f?: string }> = ({ d, u, w = 7, c = NK, f = "none" }) => <path d={d} pathLength={1} fill={u >= 1 ? f : "none"} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - u} style={{ opacity: u > 0 ? 1 : 0 }} />;
// marcador: hachura larga revelada por um traço em zigue-zague dentro do recorte
const Mar: React.FC<{ id: string; d: string; u: number; c?: string; b: [number, number, number, number] }> = ({ id, d, u, c = AM, b }) => {
	const [x0, y0, w, h] = b; let z = ""; const n = Math.ceil((w + h) / 26);
	for (let k = 0; k <= n; k++) { const s = k * 26; z += `${k ? "L" : "M"}${x0 + s} ${y0 - 8} L${x0 + s - h * 0.9} ${y0 + h + 8} `; }
	return <g style={{ mixBlendMode: "multiply" }}><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={z} pathLength={1} fill="none" stroke={c} strokeWidth={34} strokeLinejoin="round" opacity={0.92} strokeDasharray="1 1" strokeDashoffset={1 - u} style={{ opacity: u > 0 ? 1 : 0 }} /></g></g>;
};
const caixa = (x: number, y: number, w: number, h: number, r = 26) => `M${x + r} ${y + 2} L${x + w - r} ${y - 3} Q${x + w} ${y} ${x + w + 2} ${y + r} L${x + w - 3} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h + 3} L${x + r} ${y + h - 2} Q${x} ${y + h} ${x - 2} ${y + h - r} L${x + 3} ${y + r} Q${x} ${y} ${x + r + 14} ${y - 2}`;
export const Sketch: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), i = x.ini[4], p = x.p, fer = Math.floor(T * 12) % 3;
	const t = [p(4, "restaurantes", -0.2), p(4, "padarias", -0.2), p(4, "imobiliarias", -0.2), p(4, "mercados", -0.15)], q = p(4, "qualquer", -0.1), pr = p(4, "praticamente");
	const cx = [60, 560, 60, 560], cy = [520, 520, 960, 960], nome = ["RESTAURANTES", "PADARIAS", "IMOBILIÁRIAS", "MERCADOS"];
	const ic = (k: number, s: number) => {
		const u = (d: number, dur = 0.32) => prog(T, s + d, dur, sai);
		if (k === 0) return <><Mar id="m0" d="M90 205 Q92 70 220 66 Q348 70 350 205Z" b={[90, 60, 260, 150]} u={u(0.35, 0.35)} /><Tr d="M80 205 Q86 62 220 60 Q354 62 360 205 Z" u={u(0)} /><Tr d="M50 212 L392 208" u={u(0.15)} w={10} /><Tr d="M70 232 Q220 262 372 230" u={u(0.22)} /><Tr d="M203 58 Q200 32 220 30 Q242 32 238 58" u={u(0.25)} /><Tr d="M128 180 Q132 120 180 102" u={u(0.4)} w={5} /><Tr d="M120 20 q-14 -18 2 -32 q14 -16 0 -32 M320 20 q-14 -18 2 -32 q14 -16 0 -32" u={u(0.45)} w={5} c="#6b6862" /></>;
		if (k === 1) return <><Mar id="m1" d="M62 190 Q40 80 130 66 Q220 30 310 66 Q402 80 380 190 Q370 232 220 232 Q72 232 62 190Z" b={[40, 40, 350, 200]} u={u(0.35, 0.35)} /><Tr d="M62 190 Q38 80 130 66 Q220 30 312 66 Q404 82 380 190 Q370 234 220 234 Q70 234 60 188" u={u(0, 0.4)} /><Tr d="M122 78 Q150 120 124 164" u={u(0.25)} /><Tr d="M206 60 Q238 108 208 160" u={u(0.32)} /><Tr d="M290 66 Q324 112 294 164" u={u(0.39)} /><Tr d="M100 210 l10 2 M180 216 l12 0 M262 214 l12 -1" u={u(0.5)} w={5} /></>;
		if (k === 2) return <><Mar id="m2" d="M50 132 L222 12 L392 132Z" b={[50, 10, 345, 125]} u={u(0.35, 0.35)} /><Tr d="M44 134 L222 8 L398 134" u={u(0)} w={10} /><Tr d="M84 112 L86 240 L360 238 L358 110" u={u(0.12, 0.4)} /><Tr d="M186 238 L188 160 L254 160 L254 238" u={u(0.3)} /><Tr d="M112 150 h48 v46 h-48 z M136 150 v46 M112 172 h48 M284 150 h48 v46 h-48 z M308 150 v46 M284 172 h48" u={u(0.35, 0.5)} w={5} /><Tr d="M306 66 L306 26 L340 26 L340 90" u={u(0.3)} /><Tr d="M240 200 l1 6" u={u(0.55)} w={9} /></>;
		return <><Mar id="m3" d="M100 78 L380 78 L344 178 L128 178Z" b={[98, 76, 284, 104]} u={u(0.35, 0.35)} /><Tr d="M40 34 L84 36 L128 180 L346 178 L384 76 L98 78" u={u(0, 0.45)} w={8} /><Tr d="M160 80 L172 178 M222 80 L224 178 M286 78 L276 178 M110 126 L364 122" u={u(0.25, 0.4)} w={5} /><Tr d="M128 180 L118 212 L350 210" u={u(0.3)} /><Tr d="M150 236 a18 18 0 1 0 .1 0 M320 236 a18 18 0 1 0 .1 0" u={u(0.42)} w={8} /><Tr d="M180 74 Q186 24 226 34 Q262 20 270 74" u={u(0.45)} /></>;
	};
	const esc = (d: number, n: string, s: number) => { const k = Math.round(prog(T, d, 0.35, (v) => v) * n.length); return <text x={220} y={s} textAnchor="middle" fontFamily="'Permanent Marker'" fontSize={43} fill={NK}>{n.slice(0, k)}</text>; };
	// câmera segue a caneta
	const al: [number, number, number, number][] = [[i, 540, 420, 1.3], [t[0], 330, 640, 1.36], [t[1], 750, 640, 1.36], [t[2], 330, 1060, 1.36], [t[3], 750, 1060, 1.36], [pr, 540, 800, 1], [pr + 5, 540, 800, 1.04]];
	let c = al[0].slice(1); for (const a of al.slice(1)) { const u = prog(T, a[0] - 0.1, 0.5); c = c.map((v, k) => mix(v, a[k + 1], u)); }
	const tit = "VALE PRA TODO NEGÓCIO", tk = Math.round(prog(T, i + 0.1, 0.75, (v) => v) * tit.length);
	return (
		<AbsoluteFill style={{ background: "#faf7ee", overflow: "hidden" }}>
			<div style={{ position: "absolute", left: 540, top: 800, transformOrigin: "0 0", transform: `scale(${c[2]}) translate(${-c[0]}px,${-c[1]}px)` }}>
				<div style={{ position: "absolute", left: -900, top: -900, width: 2900, height: 3700, backgroundImage: "radial-gradient(#d8d2c3 2.2px,transparent 2.4px)", backgroundSize: "38px 38px" }} />
				<svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
					<filter id="trem" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={fer + 2} /><feDisplacementMap in="SourceGraphic" scale={7} /></filter>
					<g filter="url(#trem)">
						<Tr d="M70 300 L140 270 L140 372 L30 372 L66 336 Z M1010 300 L940 270 L940 372 L1050 372 L1014 336 Z" u={prog(T, i, 0.4)} f={CZ} />
						<Tr d={caixa(118, 240, 844, 130, 12)} u={prog(T, i, 0.5)} w={9} f="#faf7ee" />
						<Mar id="mt" d="M540 262 H950 V352 H540Z" b={[540, 258, 410, 98]} u={prog(T, i + 0.6, 0.4)} />
						<text x={540} y={330} textAnchor="middle" fontFamily="'Permanent Marker'" fontSize={64} fill={NK}>{tit.slice(0, tk)}</text>
						{t.map((s, k) => { const u = prog(T, s - 0.12, 0.4); return (
							<g key={k} transform={`translate(${cx[k]},${cy[k]})`}>
								{u > 0 && <path d={caixa(12, 14, 440, 400)} fill={CZ} opacity={u * 0.75} />}
								<Tr d={caixa(0, 0, 440, 400)} u={u} w={8} f="#faf7ee" />
								<g transform={k === 3 ? "translate(6,44)" : "translate(0,72)"}>{ic(k, s)}</g>{esc(s + 0.15, nome[k], 382)}
								<g style={{ opacity: u }}><circle cx={6} cy={4} r={34} fill={AM} stroke={NK} strokeWidth={6} /><text x={6} y={20} textAnchor="middle" fontFamily="'Permanent Marker'" fontSize={46} fill={NK}>{k + 1}</text></g>
							</g>); })}
						<Tr d="M500 1376 L500 1400 L462 1400 L540 1452 L618 1400 L580 1400 L580 1376 Z" u={prog(T, pr, 0.3)} f={AM} />
						<Tr d={caixa(120, 1466, 840, 118, 20)} u={prog(T, q - 0.1, 0.35)} w={9} f="#fff" />
						<Mar id="mq" d="M400 1484 H930 V1568 H400Z" b={[400, 1480, 530, 92]} u={prog(T, q + 0.3, 0.35)} />
						{T > q - 0.1 && <text x={540} y={1550} textAnchor="middle" fontFamily="'Permanent Marker'" fontSize={66} fill={NK}>{"E O SEU TAMBÉM!".slice(0, Math.round(prog(T, q, 0.5, (v) => v) * 15))}</text>}
					</g>
				</svg>
			</div>
		</AbsoluteFill>
	);
};

// ---------- 05 HQ pop-art ----------
const q2 = (n: number) => String(n).padStart(2, "0");
const Estouro: React.FC<{ x: number; y: number; r: number; c: string; txt: string; tam: number; u: number; rot?: number; cor?: string }> = ({ x, y, r, c, txt, tam, u, rot = -8, cor = "#fff" }) => {
	if (u <= 0) return null; let d = "";
	for (let k = 0; k < 28; k++) { const A = (k * Math.PI) / 14, R = k % 2 ? r * 0.72 : r * (0.95 + hz(k + r) * 0.22); d += `${k ? "L" : "M"}${Math.cos(A) * R * 1.25} ${Math.sin(A) * R * 0.85}`; }
	return <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${u})` }}><svg style={{ position: "absolute", overflow: "visible" }} width={1} height={1}><path d={d} transform="translate(12,14)" fill="#14101c" /><path d={d + "Z"} fill={c} stroke="#14101c" strokeWidth={9} strokeLinejoin="round" /></svg><div style={{ position: "absolute", transform: "translate(-50%,-50%)", whiteSpace: "nowrap", fontFamily: "Bangers", fontSize: tam, color: cor, WebkitTextStroke: "10px #14101c", paintOrder: "stroke fill", lineHeight: 0.95, textAlign: "center" }}>{txt}</div></div>;
};
const Balao: React.FC<{ x: number; y: number; txt: string; u: number; esq?: boolean }> = ({ x, y, txt, u, esq }) => u <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `scale(${u})`, transformOrigin: esq ? "20% 130%" : "80% 130%", background: "#fffdf4", border: "8px solid #14101c", borderRadius: "48%", padding: "30px 48px", fontFamily: "Bangers", fontSize: 64, lineHeight: 1, color: "#14101c", textAlign: "center", whiteSpace: "pre", boxShadow: "10px 12px 0 #14101c" }}>{txt}<svg style={{ position: "absolute", left: esq ? 70 : "auto", right: esq ? "auto" : 70, bottom: -64, overflow: "visible" }} width={80} height={70}><path d={esq ? "M10 0 L0 66 L66 4" : "M70 0 L80 66 L14 4"} fill="#fffdf4" stroke="#14101c" strokeWidth={8} strokeLinejoin="round" /></svg></div>;
export const PopArt: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), i = x.ini[5], p = x.p, cc = p(5, "concorrentes", -0.35), cq = p(5, "conquistando", -0.1), nv = p(5, "novos", -0.1), pe = p(5, "pela");
	const a = prog(T, i, 0.3, pulo), b = prog(T, cc, 0.35, pulo), f = Math.floor((T - i) * 8) % 19 + 1, zA = 1.06 + (T - i) * 0.03, zB = 1.04 + Math.max(0, T - cc) * 0.035;
	const tre = T > cc && T < cc + 0.3 ? Math.sin(T * 90) * 8 : 0;
	return (
		<AbsoluteFill style={{ background: "#ffd21e", overflow: "hidden", transform: `translateX(${tre}px)` }}>
			<AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 45%,#ffd21e 0 7deg,#ffb300 7deg 14deg)", transform: `rotate(${T * 5}deg) scale(1.9)` }} />
			<AbsoluteFill style={{ backgroundImage: "radial-gradient(#e0402f55 5px,transparent 5.6px)", backgroundSize: "24px 24px" }} />
			<div style={{ position: "absolute", left: 46, top: 210, width: 988, height: mix(1120, 570, b), clipPath: `polygon(0 0,100% 0,100% ${mix(100, 86, b)}%,0 100%)`, transform: `scale(${a}) rotate(${-1 * b}deg)`, background: "#14101c" }}>
				<div style={{ position: "absolute", inset: 10, overflow: "hidden", clipPath: `polygon(0 0,100% 0,100% ${mix(100, 86, b)}%,0 100%)` }}><Img src={staticFile(`${x.base}/assets/seq/hqa${q2(f)}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zA})` }} /></div>
			</div>
			{b > 0 && <div style={{ position: "absolute", left: 46, top: 730, width: 988, height: 640, clipPath: "polygon(0 13%,100% 0,100% 100%,0 100%)", transform: `translateY(${(1 - b) * 900}px)`, background: "#14101c" }}><div style={{ position: "absolute", inset: 10, overflow: "hidden", clipPath: "polygon(0 13%,100% 0,100% 100%,0 100%)" }}><Img src={staticFile(`${x.base}/assets/seq/hqb${q2(f)}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zB})` }} /></div></div>}
			<div style={{ position: "absolute", left: 76, top: 238, padding: "10px 26px", background: "#fff3c4", border: "6px solid #14101c", fontFamily: "Bangers", fontSize: 48, transform: `scale(${a}) rotate(-2deg)` }}>ENQUANTO ISSO, NA COZINHA...</div>
			<Balao x={500} y={mix(470, 360, b)} txt={"SAI MAIS\nUMA!"} u={prog(T, i + 0.5, 0.25, pulo)} esq />
			<Estouro x={250} y={mix(950, 620, b)} r={150} c="#e0402f" txt="CORRE!" tam={92} u={prog(T, p(5, "atender"), 0.25, pulo) * (1 - b)} />
			{T > cc + 0.3 && <div style={{ position: "absolute", left: 560, top: 796, padding: "8px 24px", background: "#fff3c4", border: "6px solid #14101c", fontFamily: "Bangers", fontSize: 46, transform: "rotate(2deg)" }}>...O CONCORRENTE</div>}
			<Estouro x={185} y={950} r={100} c="#1e6bff" txt="PLIM!" tam={74} u={prog(T, cq, 0.25, pulo)} rot={-14} />
			<Estouro x={890} y={1000} r={112} c="#e0402f" txt={"+1 CLIENTE"} tam={56} u={prog(T, nv, 0.25, pulo)} rot={10} />
			<Estouro x={200} y={1240} r={125} c="#13a05a" txt={"+1 CLIENTE"} tam={62} u={prog(T, p(5, "clientes", -0.05, 1), 0.25, pulo)} rot={-7} />
			<Estouro x={880} y={1250} r={125} c="#8a2be2" txt={"+10!"} tam={96} u={prog(T, pe, 0.25, pulo)} rot={6} />
		</AbsoluteFill>
	);
};

// ---------- 06 partículas ----------
const N = 9000;
const pts = (des: (c: CanvasRenderingContext2D) => void) => {
	const c = document.createElement("canvas"); c.width = 540; c.height = 700; const g = c.getContext("2d")!; g.fillStyle = g.strokeStyle = "#fff"; g.lineCap = g.lineJoin = "round"; g.textAlign = "center"; des(g);
	const d = g.getImageData(0, 0, 540, 700).data, l: number[] = []; for (let y = 0; y < 700; y += 2) for (let k = 0; k < 540; k += 2) if (d[(y * 540 + k) * 4 + 3] > 120) l.push(k * 2, y * 2 + 180);
	return Float32Array.from({ length: N * 2 }, (_, n) => { const k = Math.floor(hz((n >> 1) + 3) * (l.length / 2)); return (l[k * 2 + (n & 1)] ?? 540) + (hz(n * 1.7) - 0.5) * 5; });
};
export const Particulas: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), ref = useRef<HTMLCanvasElement>(null), p = x.p, i = x.ini[6];
	const F = useMemo(() => {
		const A = pts((g) => { g.lineWidth = 24; g.beginPath(); g.roundRect(60, 150, 420, 300, 60); g.stroke(); g.beginPath(); g.moveTo(220, 225); g.lineTo(350, 300); g.lineTo(220, 375); g.closePath(); g.fill(); });
		const L = pts((g) => { g.lineWidth = 20; g.beginPath(); g.moveTo(70, 270); g.lineTo(100, 130); g.lineTo(440, 130); g.lineTo(470, 270); g.stroke(); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(120 + k * 100, 270, 50, 0, Math.PI); g.fill(); } g.strokeRect(95, 330, 350, 210); g.fillRect(300, 390, 90, 150); g.strokeRect(140, 385, 110, 90); });
		const IA = pts((g) => { g.font = "900 270px Inter"; g.fillText("IA", 270, 400); g.lineWidth = 13; g.strokeRect(70, 130, 400, 350); for (let k = 0; k < 5; k++) { const q = 120 + k * 75; for (const [a, b, c, d] of [[q, 130, q, 80], [q, 480, q, 530], [70, q + 35, 20, q + 35], [470, q + 35, 520, q + 35]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } } });
		const LA = pts((g) => { g.lineWidth = 18; g.beginPath(); g.arc(270, 270, 150, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(330, 460); g.lineTo(210, 460); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(225, 300); g.lineTo(250, 250); g.lineTo(290, 300); g.lineTo(315, 250); g.stroke(); for (const y of [490, 520, 550]) { g.beginPath(); g.moveTo(215, y); g.lineTo(325, y); g.stroke(); } for (let k = 0; k < 7; k++) { const a = Math.PI + (k * Math.PI) / 6; g.beginPath(); g.moveTo(270 + Math.cos(a) * 190, 270 + Math.sin(a) * 190); g.lineTo(270 + Math.cos(a) * 235, 270 + Math.sin(a) * 235); g.stroke(); } });
		const AL = pts((g) => { g.lineWidth = 22; for (const r of [60, 130, 200]) { g.beginPath(); g.arc(250, 330, r, 0, 7); g.stroke(); } g.beginPath(); g.arc(250, 330, 22, 0, 7); g.fill(); g.lineWidth = 16; g.beginPath(); g.moveTo(250, 330); g.lineTo(460, 120); g.stroke(); g.beginPath(); g.moveTo(430, 150); g.lineTo(430, 90); g.lineTo(490, 40); g.lineTo(490, 92); g.lineTo(530, 96); g.lineTo(485, 150); g.closePath(); g.fill(); });
		const DI = pts((g) => { g.lineWidth = 16; g.beginPath(); g.moveTo(120, 180); g.lineTo(420, 180); g.lineTo(510, 290); g.lineTo(270, 570); g.lineTo(30, 290); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(30, 290); g.lineTo(510, 290); g.moveTo(120, 180); g.lineTo(190, 290); g.lineTo(270, 570); g.lineTo(350, 290); g.lineTo(420, 180); g.moveTo(190, 290); g.lineTo(270, 180); g.lineTo(350, 290); g.stroke(); });
		const G = Float32Array.from({ length: N * 2 }, (_, n) => { const k = n >> 1, r = 40 + Math.pow(hz(k), 0.6) * 620, a = (k % 3) * 2.094 + r * 0.008 + (hz(k + 7) - 0.5) * 0.9; return n & 1 ? 800 + Math.sin(a) * r * 0.75 : 540 + Math.cos(a) * r; });
		return [G, A, L, IA, LA, AL, DI];
	}, []);
	const ts = [i - 2, p(6, "videos", -0.35), p(6, "negocio", -0.5), p(6, "inteligencia", -0.3), p(6, "criatividade", -0.3), p(6, "estrategias", -0.3), p(6, "valorizar", -0.3)];
	const rot: [string, string, number, number][] = [["SOB MEDIDA", "#7de3ff", ts[2], ts[3]], ["INTELIGÊNCIA ARTIFICIAL", "#7de3ff", ts[3], ts[4]], ["CRIATIVIDADE", "#ffd36b", ts[4], ts[5]], ["ESTRATÉGIA", "#ff8fb1", ts[5], ts[6]], ["MAIS VALOR", "#b5a0ff", ts[6], 1e9]];
	useLayoutEffect(() => {
		const c = ref.current?.getContext("2d"); if (!c) return;
		c.globalCompositeOperation = "source-over"; c.fillStyle = "#05060f"; c.fillRect(0, 0, 1080, 1920); c.globalCompositeOperation = "lighter";
		let k = 0; while (k < ts.length - 1 && T >= ts[k + 1]) k++;
		const P = F[Math.max(0, k - 1)], Q = F[k], cor = [[120, 170, 255], [90, 210, 255], [90, 240, 200], [80, 220, 255], [255, 205, 90], [255, 120, 160], [175, 150, 255]], ca = cor[Math.max(0, k - 1)], cb = cor[k];
		const ga = T * 0.22, cs = Math.cos(ga), sn = Math.sin(ga), resp = 1 + Math.sin(T * 2.2) * 0.012;
		for (let n = 0; n < N; n++) {
			const at = hz(n + 91) * 0.28, u = k === 0 ? 1 : prog(T, ts[k] + at, 0.6, Easing.inOut(Easing.cubic)), g = (A: Float32Array, f: number) => { let X = A[n * 2], Y = A[n * 2 + 1]; if (f === 0) { const a = X - 540, b = (Y - 800) / 0.75; X = 540 + a * cs - b * sn; Y = 800 + (a * sn + b * cs) * 0.75; } return [X, Y]; };
			const [ax, ay] = g(P, Math.max(0, k - 1)), [bx, by] = g(Q, k), ar = Math.sin(u * Math.PI), th = hz(n) * 6.28 + u * 3;
			const X = 540 + (mix(ax, bx, u) + Math.cos(th) * ar * (90 + hz(n + 5) * 190) - 540) * resp, Y = mix(ay, by, u) + Math.sin(th) * ar * (90 + hz(n + 6) * 190) + Math.sin(T * 3 + n) * 1.6;
			const br = 0.45 + 0.55 * Math.abs(Math.sin(T * 2 + hz(n + 2) * 9)), s = 2.6 + hz(n + 4) * 3, R = mix(ca[0], cb[0], u), Gc = mix(ca[1], cb[1], u), B = mix(ca[2], cb[2], u), q = hz(n + 8) < 0.16;
			c.fillStyle = q ? `rgba(255,255,255,${0.9 * br})` : `rgba(${R | 0},${Gc | 0},${B | 0},${0.8 * br})`; c.fillRect(X - s / 2, Y - s / 2, s, s);
		}
		for (let n = 0; n < 220; n++) { c.fillStyle = `rgba(150,180,255,${0.15 + 0.4 * Math.abs(Math.sin(T + n))})`; c.fillRect(hz(n + 500) * 1080, ((hz(n + 900) * 1920 - T * 22 * (0.4 + hz(n))) % 1920 + 1920) % 1920, 2.4, 2.4); }
	}, [T]);
	return (
		<AbsoluteFill style={{ background: "#05060f" }}>
			<canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", transform: `scale(${1.02 + (T - i) * 0.006})` }} />
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%,#3a6bff3a,transparent 55%)" }} />
			{rot.map(([s, c, a, b]) => T >= a + 0.25 && T < b + 0.1 ? <div key={s} style={{ position: "absolute", left: 40, right: 40, top: 1340, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: s.length > 16 ? 62 : 84, letterSpacing: mix(26, 5, prog(T, a + 0.25, 0.5, sai)), color: c, opacity: prog(T, a + 0.25, 0.3) * (1 - prog(T, b - 0.05, 0.15)), textShadow: `0 0 30px ${c}` }}>{s}</div> : null)}
		</AbsoluteFill>
	);
};

// ---------- 07 tipografia relâmpago ----------
export const Tipo: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p;
	const l: { w: string; t: number; bg: string; c: string; s: number; m?: string; risca?: number }[] = [
		{ w: "TUDO\nISSO", t: x.ini[7] - 0.05, bg: "#f3efe6", c: "#111", s: 400 }, { w: "SEM", t: p(7, "sem", -0.06), bg: "#e5261f", c: "#fff", s: 560 },
		{ w: "GRANDE\nPRODU\nTORA", t: p(7, "contratar", -0.06), bg: "#111", c: "#f3efe6", s: 310, risca: p(7, "produtora", 0.1) }, { w: "OU", t: p(7, "ou", -0.06), bg: "#f3efe6", c: "#e5261f", s: 640 },
		{ w: "UMA\nFOR\nTUNA", t: p(7, "investir", -0.06), bg: "#ffd21e", c: "#111", s: 340, risca: p(7, "fortuna", 0.12) },
	];
	let k = 0; while (k < l.length - 1 && T >= l[k + 1].t) k++;
	const o = l[k], u = prog(T, o.t, 0.2, sai), v = T - o.t, ls = o.w.split("\n");
	return (
		<AbsoluteFill style={{ background: o.bg, overflow: "hidden" }}>
			{[0, 1, 2, 3].map((n) => <div key={n} style={{ position: "absolute", left: n * 270 + 30, top: 0, width: 2, height: 1920, background: o.c, opacity: 0.1 }} />)}
			<div style={{ position: "absolute", left: 50, top: 250, width: 190, height: 190, borderRadius: k % 2 ? "50%" : 0, background: o.c === "#e5261f" ? "#111" : "#e5261f", opacity: k === 1 ? 0 : 1, transform: `translateX(${mix(-400, 0, u) + v * 90}px) rotate(${v * 120}deg)` }} />
			<div style={{ position: "absolute", left: 0, right: 0, top: 820, transform: `translateY(-50%) scale(${mix(1.5, 1, u) + v * 0.035}) rotate(${k === 3 ? -6 : 0}deg)`, textAlign: "center", fontFamily: "Anton", fontSize: o.s, lineHeight: 1.06, color: o.c }}>
				{ls.map((s, n) => <div key={n} style={{ transform: `translateX(${mix((n % 2 ? 1 : -1) * 700, 0, prog(T, o.t + n * 0.05, 0.22, sai))}px)`, position: "relative" }}>{s}</div>)}
			</div>
			{o.risca && <svg width={1080} height={1920} style={{ position: "absolute" }}><path d="M40 1240 L1040 420" pathLength={1} stroke={o.bg === "#111" ? "#e5261f" : "#e5261f"} strokeWidth={62} strokeDasharray="1 1" strokeDashoffset={1 - prog(T, o.risca, 0.16, sai)} style={{ opacity: T > o.risca ? 1 : 0 }} /><path d="M40 420 L1040 1240" pathLength={1} stroke="#e5261f" strokeWidth={62} strokeDasharray="1 1" strokeDashoffset={1 - prog(T, o.risca + 0.14, 0.16, sai)} style={{ opacity: T > o.risca + 0.14 ? 1 : 0 }} /></svg>}
			<AbsoluteFill style={{ background: "#fff", opacity: 0.5 * (1 - prog(T, o.t, 0.1)) }} />
		</AbsoluteFill>
	);
};
