// Estilos 08 a 13: mapa de metrô, pixel RPG, mural, planta técnica, neon, colagem de papel, documentário.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Ctx, FPS, hz, mix, prog, pulo, sai, useT } from "./base";

// ---------- 08 mapa de metrô ----------
type Est = { x: number; y: number; n: string; sub: string; t: number; c: string };
export const Metro: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p, i = x.ini[8];
	const V = "#e2231a", A = "#0072c6", Ve = "#00a651", L = "#ff8a00";
	const E: Est[] = [
		{ x: 300, y: 2700, n: "MENSAGEM", sub: "pelo link abaixo", t: p(8, "mensagem", -0.2), c: V }, { x: 300, y: 2100, n: "SEU NEGÓCIO", sub: "conte qual é", t: p(8, "negocio", -0.35), c: V },
		{ x: 720, y: 1640, n: "QUANTOS VÍDEOS", sub: "você escolhe", t: p(8, "quantos", -0.15), c: V }, { x: 720, y: 1080, n: "RESULTADO", sub: "onde quer chegar", t: p(8, "resultado", -0.2), c: V },
		{ x: 340, y: 660, n: "PROPOSTA", sub: "feita pra você", t: p(9, "proposta", -0.3), c: V }, { x: 340, y: 160, n: "VALORES", sub: "tudo claro", t: p(9, "valores", -0.3), c: V }, { x: 720, y: -260, n: "PRAZO", sub: "data combinada", t: p(9, "prazo", -0.25), c: V },
	];
	const tot = E.length;
	let k = 0; while (k < tot - 1 && T >= E[k + 1].t) k++;
	// posição do trem: viaja chegando em cada estação no tempo dela
	const at = (tt: number) => { let X = 300, Y = 3150; for (let n = 0; n < tot; n++) { const a = n ? E[n - 1] : { x: 300, y: 3150, t: i }, d = Math.min(0.75, Math.max(0.35, E[n].t - a.t)), u = prog(tt, E[n].t - d + 0.18, d, Easing.inOut(Easing.cubic)); if (u > 0) { const b = E[n], dx = b.x - a.x, dy = b.y - a.y, L2 = Math.abs(dx), v = Math.abs(dy) - L2; const s = u * (Math.max(0, v) + L2 * 1.41); if (s < v / 2) { X = a.x; Y = a.y - s; } else if (s < v / 2 + L2 * 1.41) { const q = (s - v / 2) / 1.41; X = a.x + Math.sign(dx) * q; Y = a.y - v / 2 - q; } else { X = b.x; Y = b.y + (Math.max(0, v) + L2 * 1.41 - s); } } } return [X, Y]; };
	const [tx, ty] = at(T), [t2x, t2y] = at(T - 0.07), ang = Math.hypot(tx - t2x, ty - t2y) > 1 ? (Math.atan2(tx - t2x, -(ty - t2y)) * 180) / Math.PI : 0;
	let d = "M300 3300"; E.forEach((e, n) => { const a = n ? E[n - 1] : { x: 300, y: 3150 }, v = (a.y - e.y - Math.abs(e.x - a.x)) / 2; d += ` L${a.x} ${a.y - v} L${e.x} ${e.y + v} L${e.x} ${e.y}`; });
	const cx = mix(540, tx, 0.35), zo = 1.06 + 0.02 * Math.sin(T);
	const troca = prog(T, E[k].t, 0.3, sai), nome = T < E[0].t ? "EMBARQUE" : E[k].n;
	return (
		<AbsoluteFill style={{ background: "#191b20", perspective: 1500, overflow: "hidden" }}>
			<div style={{ position: "absolute", left: 540, top: 1010, transformStyle: "preserve-3d", transform: `rotateX(38deg) rotateZ(${mix(-9, 7, prog(T, i, x.fim[9] - i, (v) => v))}deg) scale(${zo}) translate(${-cx}px,${-ty + 40}px)`, transformOrigin: "0 0" }}>
				<div style={{ position: "absolute", left: -900, top: -1400, width: 2900, height: 5400, background: "#f4f2ec", boxShadow: "0 0 0 24px #cfcbbf" }} />
				<svg width={1080} height={3400} style={{ position: "absolute", overflow: "visible" }}>
					<path d="M-900 2300 Q0 2200 260 1500 T900 600 T2000 -300" fill="none" stroke="#cfe3f5" strokeWidth={150} />
					{Array.from({ length: 24 }, (_, n) => <rect key={n} x={-850 + hz(n) * 2600} y={-1300 + hz(n + 4) * 5000} width={140 + hz(n + 7) * 160} height={110 + hz(n + 9) * 130} fill={n % 4 ? "#eae6dc" : "#dcebd5"} rx={10} />)}
					{[[A, "M-800 2500 L100 2500 L760 1840 L760 1640 L1900 1640"], [Ve, "M1900 2300 L900 2300 L300 2100 L-800 2100"], [L, "M-800 1200 L500 1200 L760 1080 L1300 700 L1900 700"], ["#7b3fa0", "M1900 60 L700 60 L340 160 L-100 600 L-800 600"], ["#00a7a7", "M-800 -200 L400 -200 L760 -260 L1900 -900"], ["#c9a227", "M1250 3300 L1250 1900 L1500 1500 L1500 -1300"]].map(([c, dd], n) => <path key={n} d={dd} fill="none" stroke={c} strokeWidth={26} strokeLinejoin="round" opacity={0.75} />)}
					<path d={d} fill="none" stroke={V} strokeWidth={46} strokeLinejoin="round" opacity={0.28} />
					<path d={d} fill="none" stroke={V} strokeWidth={46} strokeLinejoin="round" strokeDasharray="9000" strokeDashoffset={0} clipPath="url(#feito)" />
					<clipPath id="feito"><rect x={-900} y={ty} width={2900} height={5000} /></clipPath>
					{E.map((e, n) => { const u = prog(T, e.t, 0.3, pulo); return <g key={n} transform={`translate(${e.x},${e.y})`}>{u > 0 && T < e.t + 0.9 && <circle r={40 + prog(T, e.t, 0.9, sai) * 160} fill="none" stroke={V} strokeWidth={10} opacity={1 - prog(T, e.t, 0.9)} />}<circle r={46} fill="#fff" stroke="#15161a" strokeWidth={14} /><circle r={24 * u} fill={V} /></g>; })}
					<g transform={`translate(${tx},${ty}) rotate(${ang})`}><rect x={-36} y={-70} width={72} height={150} rx={24} fill="#0007" transform="translate(14,18)" /><rect x={-36} y={-70} width={72} height={150} rx={24} fill="#15161a" /><rect x={-28} y={-62} width={56} height={40} rx={14} fill="#9fd4ff" /><rect x={-26} y={-8} width={52} height={24} rx={6} fill="#ffe9a8" /><rect x={-26} y={28} width={52} height={24} rx={6} fill="#ffe9a8" /><rect x={-36} y={60} width={72} height={8} fill={V} /></g>
				</svg>
				{E.map((e, n) => { const u = prog(T, e.t - 0.05, 0.35, pulo), dir = e.x < 540; return <div key={n} style={{ position: "absolute", left: e.x + (dir ? 85 : -85), top: e.y - 70, opacity: u > 0 ? 1 - prog(T, E[n + 1]?.t ?? 1e9, 0.4) : 0, transform: `translateX(${dir ? 0 : -100}%) scale(${Math.max(0.01, u)})`, transformOrigin: dir ? "0 50%" : "100% 50%", background: "#fff", border: "7px solid #15161a", borderBottom: `16px solid ${V}`, padding: "12px 26px", boxShadow: "14px 22px 24px #0005", whiteSpace: "nowrap" }}><div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 48, color: "#15161a" }}>{e.n}</div><div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 32, color: "#666a75" }}>{e.sub}</div></div>; })}
			</div>
			<AbsoluteFill style={{ background: "linear-gradient(#191b20 4%,#191b20aa 16%,transparent 30%)" }} />
			<div style={{ position: "absolute", left: 60, right: 60, top: 250, background: "#0e1014", border: "5px solid #33363f", borderRadius: 20, padding: "22px 30px", boxShadow: "0 20px 50px #000a" }}>
				<div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: "#8d93a3", display: "flex", justifyContent: "space-between" }}><span>PRÓXIMA ESTAÇÃO</span><span>LINHA 1 · SEU VÍDEO</span></div>
				<div style={{ display: "flex", gap: 6, marginTop: 14 }}>{Array.from({ length: 14 }, (_, n) => { const ch = nome.padEnd(14)[n], pr = prog(T, E[k].t + n * 0.022, 0.18, (v) => v), gl = T < E[0].t ? ch : pr < 1 ? "ABCDEFGHIJKLMNOPQRSTUVXZ"[Math.floor(hz(n + Math.floor(T * 30)) * 24)] : ch; return <div key={n} style={{ flex: 1, height: 86, background: "linear-gradient(#2a2d35 49%,#0b0c0f 49% 51%,#23262d 51%)", borderRadius: 8, color: "#ffe9a8", fontFamily: "'JetBrains Mono'", fontWeight: 700, fontSize: 52, textAlign: "center", lineHeight: "86px" }}>{gl}</div>; })}</div>
			</div>
			{troca >= 0 && null}
		</AbsoluteFill>
	);
};

// ---------- 09 pixel RPG ----------
const PW = 135, PH = 240;
export const Pixel: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), ref = useRef<HTMLCanvasElement>(null), i = x.ini[10], p = x.p, ab = p(10, "valores", -0.1), ex = p(10, "extremamente", -0.05);
	useLayoutEffect(() => {
		const c = ref.current?.getContext("2d"); if (!c) return; const R = (X: number, Y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(X), Math.round(Y), w, h); };
		const t = Math.floor(T * 12) / 12, u = prog(t, ab, 0.4, (v) => v);
		R(0, 0, PW, PH, "#1b1d3a");
		for (let y = 0; y < 17; y++) for (let k = -1; k < 8; k++) { const X = k * 18 + (y % 2) * 9, h = hz(y * 9 + k); R(X, y * 9, 17, 8, h < 0.2 ? "#34376a" : h < 0.6 ? "#2a2d58" : "#262950"); R(X, y * 9 + 7, 17, 1, "#1b1d3a"); R(X, y * 9, 17, 1, "#3b3f78"); }
		// portal de luz
		for (let k = 0; k < 9; k++) { const a = ["#7a3b12", "#a35313", "#c97616", "#e69a23", "#f6bd3c", "#ffd86a", "#ffe99a", "#fff4c4", "#fffbe6"][k]; const w = 78 - k * 8, pu = Math.round(Math.sin(t * 5 + k) * 1); R(67 - w / 2 + pu, 26 + k * 4, w, 128 - k * 4, a); }
		for (const s of [20, 103]) { R(s, 18, 12, 136, "#4a4f8f"); R(s + 1, 18, 4, 136, "#6b72bd"); R(s - 3, 12, 18, 8, "#6b72bd"); R(s - 3, 148, 18, 8, "#6b72bd"); }
		R(14, 8, 107, 12, "#4a4f8f"); R(14, 8, 107, 3, "#8088d8");
		for (const s of [7, 125]) { R(s, 62, 4, 14, "#5a3416"); const f = Math.floor(t * 12 + s) % 3; R(s - 2, 54 - f, 8, 9 + f, "#ff7a1c"); R(s, 50 - f, 4, 11, "#ffb52e"); R(s + 1, 56, 2, 5, "#fff0a8"); }
		R(0, 154, PW, 90, "#3d3560"); for (let y = 0; y < 9; y++) for (let k = -1; k < 8; k++) R(k * 20 + (y % 2) * 10, 154 + y * 9, 19, 8, (y + k) % 2 ? "#4a4173" : "#453c6b");
		for (let y = 0; y < 18; y++) for (let k = 0; k < 40; k++) if (hz(y * 50 + k) < 0.5 - y * 0.02) R(27 + k * 2 + hz(k) * 2, 154 + y * 3, 1, 1, "#e6a53e");
		// baú
		const bx = 41, by = 122, al = Math.round(u * 14);
		R(bx - 2, by + 34, 57, 4, "#2a2348");
		if (u > 0) { for (let k = 0; k < 26; k++) { const L = ((t - ab) * 40 + k * 7) % 50; if (t > ab) R(bx + 4 + hz(k) * 44, by + 6 - L, 2, 2, hz(k + 2) < 0.5 ? "#fff2a0" : "#ffd23f"); } }
		R(bx, by + 12, 53, 24, "#7a431a"); R(bx + 2, by + 14, 49, 20, "#a35f26"); for (const s of [6, 24, 42]) R(bx + s, by + 12, 5, 24, "#f0b93a"); R(bx, by + 12, 53, 3, "#f0b93a"); R(bx, by + 33, 53, 3, "#c98f22");
		R(bx, by - 2 - al, 53, 14, "#8f5121"); R(bx + 2, by - al, 49, 10, "#b46c2c"); for (const s of [6, 24, 42]) R(bx + s, by - 2 - al, 5, 14, "#f0b93a"); R(bx, by - 2 - al, 53, 2, "#f6d26a");
		if (u > 0) { R(bx + 2, by + 12 - al, 49, al, "#fff2a0"); for (let k = 0; k < 9; k++) R(bx + 4 + k * 5, by + 9 + (k % 2) * 2, 5, 4, k % 2 ? "#ffd23f" : "#ffb52e"); } else R(bx + 23, by + 9, 7, 8, "#ffe27a");
		// moedas pulando
		for (let k = 0; k < 30; k++) { const s = t - ab - 0.15 - k * 0.055; if (s < 0 || s > 1.5) continue; const X = bx + 26 + (hz(k + 20) - 0.5) * 90 * s, Y = by + 8 - s * (95 + hz(k) * 55) + s * s * 110, w = [6, 4, 2, 4][Math.floor(s * 12 + k) % 4]; if (Y > 200) continue; R(X - w / 2, Y - 3, w, 7, "#c98f22"); R(X - w / 2, Y - 3, w, 6, "#ffd23f"); if (w > 3) R(X - 1, Y - 2, 1, 4, "#fff2a0"); }
		// faíscas na exclamação
		if (t > ex) for (let k = 0; k < 14; k++) { const A = k * 0.449, r = 22 + (((t - ex) * 60 + k * 5) % 46); R(67 + Math.cos(A) * r, 110 + Math.sin(A) * r, 3, 1, "#fff"); R(68 + Math.cos(A) * r, 109 + Math.sin(A) * r, 1, 3, "#fff"); }
	}, [T]);
	const s1 = "CONFIE EM MIM!", s2 = "OS VALORES SÃO EXTREMAMENTE INTERESSANTES!", n1 = Math.floor(prog(T, i + 0.05, 0.6, (v) => v) * s1.length), n2 = Math.floor(prog(T, ab, 1.5, (v) => v) * s2.length), seta = Math.floor(T * 4) % 2;
	return (
		<AbsoluteFill style={{ background: "#1b1d3a" }}>
			<canvas ref={ref} width={PW} height={PH} style={{ width: 1080, height: 1920, imageRendering: "pixelated", transform: `scale(${1 + prog(T, ab, 2.4) * 0.07})`, transformOrigin: "50% 60%" }} />
			<div style={{ position: "absolute", left: 130, right: 130, top: 250, background: "#1c4f9c", border: "10px solid #fff", outline: "10px solid #0c1230", padding: "34px 10px", textAlign: "center", fontFamily: "'Press Start TwoP'", fontSize: 50, color: "#ffd23f", textShadow: "5px 5px 0 #7a3b12", transform: `translateY(${mix(-400, 0, prog(T, i, 0.35, pulo))}px)` }}>MISSÃO:<br /><span style={{ fontSize: 34, color: "#fff", lineHeight: 1.9 }}>CABE NO BOLSO?</span></div>
			<div style={{ position: "absolute", left: 50, right: 50, top: 1370, minHeight: 330, background: "#10142e", border: "10px solid #fff", outline: "10px solid #0c1230", padding: 40, fontFamily: "'Press Start TwoP'", color: "#fff", transform: `scale(${prog(T, i, 0.2, pulo)})` }}>
				<div style={{ fontSize: 46, color: "#ffd23f", marginBottom: 34 }}>{s1.slice(0, n1)}</div>
				<div style={{ fontSize: 38, lineHeight: 1.75 }}>{s2.slice(0, n2)}</div>
				<div style={{ position: "absolute", right: 36, bottom: 26, fontSize: 40, opacity: seta }}>▼</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------- mural (transição de portfólio) ----------
export const Mural: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p, i = x.ini[11], se = p(11, "segmento", -0.15), re = p(11, "referencia", -0.25), po = p(11, "podemos", -0.1), ap = p(11, "apresento", -0.15);
	const u = prog(T, i, se - i, (v) => v), ab = prog(T, i, 0.8, sai), fo = prog(T, se, 0.6), r = prog(T, re, 0.4, pulo), fi = prog(T, po, 0.5);
	return (
		<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%,#2b2340,#0a0812 75%)", perspective: 1600, overflow: "hidden" }}>
			<div style={{ position: "absolute", left: 540, top: 830, transformStyle: "preserve-3d", transform: `translateZ(${mix(-1900, 120, ab) - fo * 520}px) rotateX(${mix(38, 16, ab)}deg) rotateY(${mix(-26, 20, u)}deg) rotateZ(${mix(-7, 4, u)}deg) translate(${mix(-560, -1040, u) + (fo * 240)}px,${mix(-900, -1950, u) + fo * 550}px)`, filter: r > 0 ? `brightness(${mix(1, 0.4, Math.min(1, r))})` : undefined }}>
				<div style={{ width: 1600, height: 2800, borderRadius: 24, overflow: "hidden", boxShadow: "0 60px 160px #000" }}>
					<Sequence from={Math.round((i - 0.12) * FPS)} layout="none"><OffthreadVideo muted src={staticFile(`${x.base}/assets/clipes/mural.mp4`)} style={{ width: 1600, height: 2800 }} /></Sequence>
				</div>
			</div>
			<AbsoluteFill style={{ background: "linear-gradient(#0a0812 3%,transparent 22%,transparent 60%,#0a0812ee 88%)" }} />
			{T >= ap && T < re && <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 78, color: "#fff", transform: `scale(${prog(T, ap, 0.3, pulo)})`, textShadow: "0 8px 40px #000" }}>ESCOLHA O <span style={{ color: "#ffd23f" }}>SEU ESTILO</span></div>}
			{r > 0 && <div style={{ position: "absolute", left: 240, top: 480, width: 600, height: 760, borderRadius: 44, border: "8px dashed #ffd23f", background: "#15111fdd", transform: `scale(${r}) rotate(${mix(-8, 0, r)}deg)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
				<svg width={230} height={230} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill="#ffd23f" /><path d={fi < 0.5 ? "M50 24 V76 M24 50 H76" : "M28 52 L44 68 L74 34"} stroke="#15111f" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
				<div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 70, lineHeight: 1.05, color: "#fff", textAlign: "center" }}>SUA<br />REFERÊNCIA</div>
				<div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 40, color: "#ffd23f" }}>{fi < 0.5 ? "ou a sua ideia" : "entra no vídeo"}</div>
			</div>}
		</AbsoluteFill>
	);
};

// ---------- 10 planta técnica ----------
const Li: React.FC<{ d: string; u: number; w?: number; o?: number; f?: string }> = ({ d, u, w = 4, o = 1, f }) => <path d={d} pathLength={1} fill={f && u >= 1 ? f : "none"} stroke="#eaf2ff" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - u} style={{ opacity: u > 0 ? o : 0 }} />;
export const Planta: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p, i = x.ini[12], t = [p(12, "criacao", -0.3), p(12, "roteiro", -0.25), p(12, "edicao", -0.25), p(12, "producao", -0.2)], nt = p(12, "caso");
	const U = (s: number, d = 0.5) => prog(T, s, d, sai), cv = [[i, 520, 1.16], [t[1] - 0.1, 800, 1.1], [t[2] - 0.1, 1010, 1.06], [t[3] - 0.1, 880, 0.98]].reduce((a, q) => { const u = prog(T, q[0], 0.55); return [mix(a[0], q[1], u), mix(a[1], q[2], u)]; }, [520, 1.16]), z = cv[1] + (T - i) * 0.004, dy = 800 - cv[0];
	const rot = (xx: number, y: number, s: string, t0: number, tam = 46, a: "start" | "middle" | "end" = "start") => <text x={xx} y={y} fontFamily="'JetBrains Mono'" fontWeight={700} fontSize={tam} fill="#fff" textAnchor={a}>{s.slice(0, Math.round(prog(T, t0, 0.35, (v) => v) * s.length))}</text>;
	const cota = (x1: number, y: number, x2: number, s: string, t0: number) => <><Li d={`M${x1} ${y} H${x2} M${x1} ${y - 14} V${y + 14} M${x2} ${y - 14} V${y + 14}`} u={U(t0)} w={2.5} o={0.8} />{rot((x1 + x2) / 2, y - 14, s, t0 + 0.1, 26, "middle")}</>;
	return (
		<AbsoluteFill style={{ background: "#12418f", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `scale(${z + 0.3}) translateY(${dy * 0.6}px)`, backgroundImage: "linear-gradient(#ffffff12 2px,transparent 2px),linear-gradient(90deg,#ffffff12 2px,transparent 2px),linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px)", backgroundSize: "180px 180px,180px 180px,36px 36px,36px 36px" }} />
			<AbsoluteFill style={{ background: "radial-gradient(circle at 40% 35%,#2f66c455,transparent 60%),linear-gradient(90deg,transparent 49.8%,#0003 50%,transparent 50.4%),radial-gradient(circle,transparent 55%,#04194488)" }} />
			<svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible", transformOrigin: "540px 800px", transform: `scale(${z}) translateY(${dy}px)`, filter: "drop-shadow(0 0 3px #cfe0ff88)" }}>
				<Li d="M50 215 H1030 V1690 H50 Z M62 227 H1018 V1678 H62 Z" u={U(i, 0.7)} w={3} />
				<g style={{ opacity: 0.5 * (1 - prog(T, t[1], 0.4)) }} fill="none" stroke="#eaf2ff" strokeWidth={4} strokeDasharray="14 9">{["SEU", "VÍDEO"].map((s, k) => <text key={s} x={540} y={1030 + k * 300} textAnchor="middle" fontFamily="Anton" fontSize={300} strokeDashoffset={-T * 40} style={{ opacity: prog(T, i + k * 0.15, 0.4) }}>{s}</text>)}</g>
				{/* 1 criação */}
				<g transform="translate(90,270)"><Li d="M190 40 a105 105 0 0 0 -62 190 q18 18 18 48 h88 q0 -30 18 -48 a105 105 0 0 0 -62 -190 Z" u={U(t[0])} /><Li d="M146 296 h88 M150 316 h80 M166 336 h48" u={U(t[0] + 0.2)} /><Li d="M158 190 l20 -40 l24 40 l22 -40" u={U(t[0] + 0.25)} w={3} /><Li d="M190 0 v-18 M60 60 l-16 -14 M320 60 l16 -14 M24 150 h-22 M356 150 h22" u={U(t[0] + 0.35)} />{rot(440, 130, "1 · CRIAÇÃO", t[0] + 0.1, 64)}{rot(440, 190, "conceito e ideia", t[0] + 0.3, 34)}{cota(440, 260, 860, "100% sob medida", t[0] + 0.35)}</g>
				{/* 2 roteiro */}
				<g transform="translate(90,640)"><Li d="M520 10 h270 l70 70 v230 h-340 Z M790 10 v70 h70" u={U(t[1])} />{[0, 1, 2, 3, 4].map((k) => <Li key={k} d={`M560 ${110 + k * 40} h${k % 2 ? 190 : 250}`} u={U(t[1] + 0.15 + k * 0.08, 0.25)} w={5} />)}{rot(0, 110, "2 · ROTEIRO", t[1] + 0.1, 64)}{rot(0, 175, "não tem? eu escrevo", nt, 38)}<Li d="M0 196 h430" u={U(nt + 0.25)} w={5} /><g transform={`translate(${560 + 240 * ((T * 1.4) % 1)},${270}) rotate(35)`} style={{ opacity: U(t[1] + 0.4) }}><path d="M0 0 l-12 -30 v-100 h24 v100 Z" fill="#12418f" stroke="#fff" strokeWidth={4} /></g></g>
				{/* 3 edição */}
				<g transform="translate(90,1010)"><Li d="M0 0 H900 V250 H0 Z M0 50 H900" u={U(t[2])} />{rot(20, 38, "3 · EDIÇÃO", t[2] + 0.1, 36)}{[[0, 60, 240], [0, 310, 180], [0, 500, 370], [1, 120, 330], [1, 470, 220], [2, 60, 780]].map(([l, a, w], k) => <Li key={k} d={`M${a} ${68 + l * 60} h${w} v46 h-${w} Z`} u={U(t[2] + 0.1 + k * 0.06, 0.3)} f={k % 2 ? "#ffffff30" : "#ffffff14"} w={3} />)}<Li d={`M70 ${211} ${Array.from({ length: 38 }, (_, k) => `L${70 + k * 20} ${211 + (k % 2 ? 1 : -1) * (4 + hz(k) * 16)}`).join(" ")}`} u={U(t[2] + 0.4)} w={3} /><g transform={`translate(${60 + ((T - t[2]) * 210) % 780},0)`} style={{ opacity: U(t[2] + 0.3) }}><path d="M-16 50 h32 l-16 20 Z" fill="#ffd23f" /><path d="M0 60 V250" stroke="#ffd23f" strokeWidth={5} /></g></g>
				{/* 4 produção */}
				<g transform="translate(90,1300)"><Li d="M40 70 H300 V250 H40 Z M300 130 L400 80 V240 L300 190" u={U(t[3], 0.35)} w={5} /><Li d="M100 70 a48 48 0 1 1 .1 0 M220 70 a38 38 0 1 1 .1 0" u={U(t[3] + 0.1, 0.35)} w={5} /><g style={{ opacity: U(t[3] + 0.2) }}><circle cx={80} cy={110} r={14} fill={Math.floor(T * 3) % 2 ? "#ff5a4f" : "#ff5a4f55"} /></g>{rot(450, 130, "4 · PRODUÇÃO", t[3] + 0.05, 58)}{rot(450, 190, "pronto pra postar", t[3] + 0.2, 36)}</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------- 11 neon ----------
const Tubo: React.FC<{ d: string; c: string; on: number; w?: number }> = ({ d, c, on, w = 11 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#4a4550" strokeWidth={w} opacity={0.65} />{on > 0 && <><path d={d} stroke={c} strokeWidth={w + 2} opacity={on} style={{ filter: `drop-shadow(0 0 10px ${c}) drop-shadow(0 0 34px ${c})` }} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={on * 0.92} /></>}</g>;
export const Neon: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p, i = x.ini[13];
	const S: { t: number; n: string; c: string; y: number; d: string; tam: number }[] = [
		{ t: p(13, "instagram", -0.12), n: "Instagram", c: "#ff3d9a", y: 470, tam: 150, d: "M30 10 H130 Q160 10 160 40 V140 Q160 170 130 170 H30 Q0 170 0 140 V40 Q0 10 30 10 M80 52 a38 38 0 1 1 -.1 0 M124 44 l1 1" },
		{ t: p(13, "whatsapp", -0.12), n: "WhatsApp", c: "#2dff8e", y: 720, tam: 150, d: "M80 4 a80 80 0 1 1 -38 150 l-46 16 l14 -46 A80 80 0 0 1 80 4 M54 56 q-14 60 64 72 l10 -22 l-28 -14 l-10 10 q-18 -8 -22 -26 l10 -10 l-10 -24 Z" },
		{ t: p(13, "tiktok", -0.12), n: "TikTok", c: "#39e6ff", y: 970, tam: 160, d: "M86 0 V122 a42 42 0 1 1 -42 -42 M86 0 q8 52 62 56" },
		{ t: p(13, "campanhas", -0.12), n: "Anúncios", c: "#ffb02e", y: 1220, tam: 160, d: "M0 66 H40 L130 16 V160 L40 112 H0 Z M36 112 l16 56 h30 l-14 -46 M152 60 q26 28 0 58" },
	];
	const pisca = (t: number) => { const u = T - t; return u < 0 ? 0 : u < 0.05 ? 0.9 : u < 0.1 ? 0.1 : u < 0.16 ? 0.8 : u < 0.2 ? 0.25 : 0.94 + 0.06 * Math.sin(T * 40 + t); };
	const pub = pisca(p(13, "prontos", -0.1)), luz = S.map((s) => pisca(s.t));
	return (
		<AbsoluteFill style={{ background: "#0a0709", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `scale(${1.1 - prog(T, i, x.fim[13] - i, (v) => v) * 0.08})` }}>
				<svg width={1080} height={1920} style={{ position: "absolute" }}>
					{Array.from({ length: 30 }, (_, r) => Array.from({ length: 9 }, (_, k) => { const h = hz(r * 13 + k); return <rect key={r + "-" + k} x={k * 150 - (r % 2) * 75} y={r * 64} width={142} height={56} rx={5} fill={`rgb(${38 + h * 16},${24 + h * 9},${26 + h * 9})`} />; }))}
				</svg>
				{S.map((s, k) => <div key={k} style={{ position: "absolute", left: 0, top: s.y - 380, width: 1080, height: 900, background: `radial-gradient(ellipse 60% 46% at 50% 50%,${s.c}66,transparent 70%)`, opacity: luz[k], mixBlendMode: "screen" }} />)}
				<div style={{ position: "absolute", left: 0, top: 80, width: 1080, height: 560, background: "radial-gradient(ellipse 50% 50% at 50% 50%,#fff2,transparent 70%)", opacity: pub }} />
				<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 44%,transparent 40%,#000c 95%)" }} />
				<svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
					<g transform="translate(190,262)"><Tubo d="M0 0 H700 V110 H0 Z" c="#ff4a3d" on={pub} w={9} /></g>
					{S.map((s, k) => <g key={k} transform={`translate(120,${s.y}) scale(1.05)`}><Tubo d={s.d} c={s.c} on={luz[k]} /></g>)}
					<path d="M190 320 Q90 400 104 520 M104 640 Q60 720 104 790 M104 890 Q60 960 108 1040 M108 1140 Q70 1220 112 1290" stroke="#050304" strokeWidth={7} fill="none" />
				</svg>
				<div style={{ position: "absolute", left: 190, width: 700, top: 278, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 54, letterSpacing: 3, whiteSpace: "nowrap", color: pub > 0.2 ? "#fff" : "#4a4550", textShadow: pub > 0.2 ? "0 0 12px #ff4a3d,0 0 40px #ff4a3d" : undefined }}>PRONTO PRA POSTAR</div>
				{S.map((s, k) => <div key={k} style={{ position: "absolute", left: 360, top: s.y - 24, fontFamily: "Yellowtail", fontSize: s.tam, lineHeight: 1.35, whiteSpace: "nowrap", color: luz[k] > 0.2 ? "#fff" : "#3a353e", opacity: luz[k] > 0.2 ? luz[k] : 1, textShadow: luz[k] > 0.2 ? `0 0 6px ${s.c},0 0 18px ${s.c},0 0 46px ${s.c},0 0 90px ${s.c}` : undefined, WebkitTextStroke: luz[k] > 0.2 ? `2px ${s.c}` : undefined }}>{s.n}</div>)}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------- 12 colagem de papel ----------
const rasgo = (n: number, seed: number) => { const a: string[] = []; for (let k = 0; k <= n; k++) a.push(`${(k / n) * 100}% ${hz(seed + k) * 2.4}%`); for (let k = 0; k <= n; k++) a.push(`${100 - hz(seed + 40 + k) * 1.6}% ${(k / n) * 100}%`); for (let k = n; k >= 0; k--) a.push(`${(k / n) * 100}% ${100 - hz(seed + 80 + k) * 2.4}%`); for (let k = n; k >= 0; k--) a.push(`${hz(seed + 120 + k) * 1.6}% ${(k / n) * 100}%`); return `polygon(${a.join(",")})`; };
export const Colagem: React.FC<{ x: Ctx }> = ({ x }) => {
	const T0 = useT(), T = Math.floor(T0 * 10) / 10, p = x.p, b = x.base, i = x.ini[14];
	const eu = p(14, "eu", -0.15), de = p(14, "despertam", -0.15), va = p(14, "valorizam", -0.15), aj = p(14, "ajudam", -0.15);
	const jit = (k: number) => ({ dx: (hz(Math.floor(T * 5) + k * 7) - 0.5) * 6, r: (hz(Math.floor(T * 5) + k * 11) - 0.5) * 1.8 });
	const Rec: React.FC<{ s: string; t: number; x: number; y: number; w: number; r?: number; k: number; de?: [number, number]; gira?: number }> = ({ s, t, x: X, y, w, r = 0, k, de: d = [0, 900], gira = 0 }) => { const u = prog(T, t, 0.4, pulo); if (T < t) return null; const j = jit(k); return <Img src={staticFile(`${b}/assets/fotos/${s}`)} style={{ position: "absolute", left: X - w / 2 + j.dx + (1 - u) * d[0], top: y + (1 - u) * d[1], width: w, transform: `translateY(-50%) rotate(${r + j.r + gira * (T - t)}deg)`, filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 14px 8px #0007)" }} />; };
	const Foto: React.FC<{ s: string; t: number; x: number; y: number; w: number; h: number; r: number; k: number }> = ({ s, t, x: X, y, w, h, r, k }) => { if (T < t) return null; const u = prog(T, t, 0.35, pulo), j = jit(k); return <div style={{ position: "absolute", left: X - w / 2 + j.dx, top: y - h / 2, width: w, height: h, transform: `scale(${mix(1.5, 1, u)}) rotate(${r + j.r}deg)`, filter: "drop-shadow(8px 12px 7px #0007)" }}><div style={{ position: "absolute", inset: 0, background: "#fff", clipPath: rasgo(14, k * 31) }}><Img src={staticFile(`${b}/assets/fotos/${s}`)} style={{ position: "absolute", left: 16, top: 16, width: w - 32, height: h - 32, objectFit: "cover" }} /></div></div>; };
	// letras recortadas de revista
	const CO = [["#e0402f", "#fff"], ["#ffd21e", "#111"], ["#111", "#fff"], ["#f4efe2", "#111"], ["#1d6fd1", "#fff"], ["#18a058", "#fff"]], FO = ["Anton", "'Archivo Black'", "'Special Elite'", "Bangers", "'Permanent Marker'"];
	const Pal: React.FC<{ s: string; t: number; y: number; tam?: number }> = ({ s, t, y, tam = 128 }) => <div style={{ position: "absolute", left: 20, right: 20, top: y, display: "flex", justifyContent: "center", gap: 6, flexWrap: "nowrap" }}>{[...s].map((ch, k) => { const u = T >= t + k * 0.05 ? 1 : 0, j = jit(k + 50), c = CO[Math.floor(hz(k * 3 + s.length) * 6)]; return ch === " " ? <span key={k} style={{ width: 26 }} /> : <span key={k} style={{ opacity: u, background: c[0], color: c[1], fontFamily: FO[Math.floor(hz(k * 5 + s.length) * 5)], fontSize: tam, lineHeight: 1, padding: "14px 14px 10px", transform: `rotate(${(hz(k + 9) - 0.5) * 14 + j.r}deg)`, boxShadow: "5px 8px 5px #0006", clipPath: rasgo(5, k * 17) }}>{ch}</span>; })}</div>;
	const A = T < eu, B = !A && T < de, C = T >= de && T < va, D = T >= va && T < aj, E = T >= aj;
	const fundo = A ? "#c9a777" : B ? "#e8dfc8" : C ? "#e0402f" : D ? "#1d6fd1" : "#ffd21e", corte = A ? i : B ? eu : C ? de : D ? va : aj, en = prog(T, corte, 0.3, sai);
	return (
		<AbsoluteFill style={{ background: "#2b241c", overflow: "hidden" }}>
			<AbsoluteFill style={{ background: A ? "#c9a777" : "#c9a777" }} />
			<div style={{ position: "absolute", left: -60, top: -60, width: 1200, height: 2040, background: fundo, clipPath: rasgo(22, Math.floor(corte * 10)), transform: `translateY(${(1 - en) * (A ? 0 : 2000)}px) rotate(${(1 - en) * 5}deg)` }}>
				{(C || D || E) && <div style={{ position: "absolute", left: 600, top: 860, width: 0, height: 0 }}>{Array.from({ length: 16 }, (_, k) => <div key={k} style={{ position: "absolute", left: 0, top: -70, width: 1500, height: 140, transformOrigin: "0 50%", transform: `rotate(${k * 22.5 + Math.floor(T * 5) * 2}deg)`, clipPath: "polygon(0 50%,100% 0,100% 100%)", background: "#ffffff30" }} />)}</div>}
				{B && <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(#0000 0 46px,#8aa4c855 46px 49px)" }} />}
			</div>
			<AbsoluteFill style={{ backgroundImage: `url(${staticFile("texturas/fibra.png")})`, opacity: 0.35, mixBlendMode: "multiply" }} />
			{A && <><Foto s="carrinho.jpg" t={i} x={560} y={1010} w={760} h={560} r={3} k={1} /><Rec s="pao.png" t={i + 0.25} x={300} y={660} w={470} r={-6} k={2} de={[-800, 0]} /><Rec s="croissant.png" t={i + 0.5} x={800} y={640} w={400} r={8} k={3} de={[800, 0]} /><Pal s="SEU NEGÓCIO" t={p(14, "negocio", -0.3)} y={300} tam={92} /></>}
			{B && <><Foto s="casa.jpg" t={eu} x={540} y={1060} w={860} h={560} r={-3} k={4} /><Rec s="cheeseburger.png" t={p(14, "produtos", -0.2)} x={330} y={720} w={560} r={-8} k={5} de={[-900, 0]} /><Rec s="pao.png" t={p(14, "servicos", -0.2)} x={800} y={690} w={400} r={10} k={6} de={[900, 0]} /><Pal s="EU CUIDO" t={eu + 0.1} y={270} tam={132} /></>}
			{C && <><Rec s="cheeseburger.png" t={de} x={540} y={850} w={900} r={-4} k={7} de={[0, 1200]} /><Pal s="DESEJO" t={p(14, "desejo", -0.25)} y={300} tam={190} /></>}
			{D && <><Rec s="pizza.png" t={va} x={540} y={860} w={860} k={8} de={[0, -1300]} gira={30} /><Pal s="SUA MARCA" t={p(14, "marca", -0.35)} y={290} tam={128} /></>}
			{E && <><Rec s="pizza.png" t={aj} x={240} y={760} w={480} k={9} de={[-700, 0]} gira={-25} /><Rec s="cheeseburger.png" t={aj + 0.15} x={790} y={720} w={480} r={7} k={10} de={[700, 0]} /><Rec s="croissant.png" t={aj + 0.3} x={330} y={1180} w={430} r={-9} k={11} /><Rec s="pao.png" t={aj + 0.45} x={790} y={1140} w={460} r={6} k={12} /><Pal s="NOVOS" t={p(14, "novos", -0.15)} y={270} tam={150} /><Pal s="CLIENTES" t={p(14, "clientes", -0.15)} y={890} tam={140} /></>}
		</AbsoluteFill>
	);
};

// ---------- 13 documentário ----------
export const Doc: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), p = x.p, i = x.ini[15], po = p(15, "poucas", -0.1), ex = p(15, "existe", -0.1), u = (T - i) / (x.fim[15] - i), lz = prog(T, i, 0.9, sai), ap = prog(T, ex, 0.5);
	const fx = 540 + Math.sin(T * 0.9) * 40 * (1 - ap);
	return (
		<AbsoluteFill style={{ background: "#040404", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `scale(${1.02 + u * 0.12})` }}>
				<div style={{ position: "absolute", left: 0, right: 0, top: 1120, height: 800, background: "radial-gradient(ellipse 70% 40% at 50% 10%,#3a2f22,#0a0806 70%)", opacity: lz }} />
				<div style={{ position: "absolute", left: 110, top: 1030, width: 860, height: 200, borderRadius: "50%", background: "#000", filter: "blur(38px)", opacity: 0.9 }} />
				<Img src={staticFile(`${x.base}/assets/fotos/pizza.png`)} style={{ position: "absolute", left: 150, top: 560, width: 780, transform: `perspective(1400px) rotateX(48deg) rotate(${T * 9}deg)`, filter: `brightness(${mix(0.03, 1.05, lz) * mix(1, 0.16, ap)}) contrast(1.1) saturate(${mix(1, 0.4, ap)}) drop-shadow(0 34px 20px #000)` }} />
				<div style={{ position: "absolute", left: fx - 520, top: -80, width: 1040, height: 1300, background: "linear-gradient(#fff3d255,#fff3d208 85%,transparent)", clipPath: "polygon(44% 0,56% 0,94% 100%,6% 100%)", filter: "blur(16px)", opacity: lz * (1 - ap * 0.85), mixBlendMode: "screen" }} />
				{Array.from({ length: 70 }, (_, k) => { const X = fx + (hz(k) - 0.5) * 760, Y = ((hz(k + 3) * 1200 + T * (10 + hz(k + 6) * 26)) % 1200) + 60, s = 1.5 + hz(k + 8) * 4; return <div key={k} style={{ position: "absolute", left: X + Math.sin(T + k) * 22, top: Y, width: s, height: s, borderRadius: 9, background: "#fff0cc", opacity: lz * (1 - ap * 0.8) * (0.15 + 0.5 * Math.abs(Math.sin(T * 1.3 + k))) }} />; })}
			</AbsoluteFill>
			{T > po && <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", opacity: prog(T, po, 0.35), fontFamily: "Fraunces", fontStyle: "italic", fontWeight: 600 }}><div style={{ fontSize: 190, lineHeight: 1, color: "#fff" }}>3</div><div style={{ fontSize: 50, color: "#b9ae9c" }}>visualizações</div></div>}
			<AbsoluteFill style={{ backgroundImage: `url(${staticFile("texturas/fibra.png")})`, backgroundPosition: `${hz(Math.floor(T * 15)) * 400}px ${hz(Math.floor(T * 15) + 2) * 400}px`, opacity: 0.12, mixBlendMode: "overlay" }} />
			<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%,transparent 35%,#000d 90%)" }} />
			<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 210, background: "#000" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250, background: "#000" }} />
		</AbsoluteFill>
	);
};
void Easing;
