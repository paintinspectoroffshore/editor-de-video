// 113 · MAPA DE METRÔ (regras Vignelli/Beck): linha grossa só em 90° e 45°, cada fala = uma estação (ponto branco com contorno),
// o trem anda de estação em estação no tempo da voz e a câmera segue; trecho já percorrido em cor, o resto em cinza;
// baldeação (círculo duplo) na estação do número; placa de sinalização preta embaixo (bolinha da linha + texto branco).
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Estilo, FPS, GlobalProps, H, W, atual, avatar, cl, ease, ehDestaque, foto, mola, nome, perfil, sem } from "./base";

const { fontFamily: INT } = loadFont("normal", { weights: ["500", "700", "800"], subsets: ["latin", "latin-ext"] });
const VERM = "#EE352E", AZUL = "#0039A6", CINZA = "#D3D3CF", FUNDO = "#FAFAF7", AGUA = "#D6EAF2", LARG = 34;
const PASSO = 640, X0 = 260, X1 = 820, PARADA = 150;

const estacao = (i: number) => ({ x: i % 2 ? X1 : X0, y: 900 + i * PASSO });
// pontos do caminho: entra vertical na estação, sai vertical, liga a próxima em 45°
function caminho(n: number) {
	const pts: { x: number; y: number }[] = [];
	for (let i = 0; i < n; i++) { const e = estacao(i); pts.push({ x: e.x, y: e.y - PARADA }, { x: e.x, y: e.y + PARADA }); }
	return pts;
}
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(b.x - a.x, b.y - a.y);
function ponto(pts: { x: number; y: number }[], s: number) {
	for (let i = 1; i < pts.length; i++) { const d = dist(pts[i - 1], pts[i]); if (s <= d) { const k = s / d; return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k }; } s -= d; }
	return pts[pts.length - 1];
}
const comp = (pts: { x: number; y: number }[], ate: number) => { let s = 0; for (let i = 1; i <= ate; i++) s += dist(pts[i - 1], pts[i]); return s; };

const Global: React.FC<GlobalProps> = ({ r, f, agora }) => {
	const n = r.falas.length;
	const pts = caminho(n);
	const d = "M" + pts.map((p) => `${p.x} ${p.y}`).join(" L");
	const fala = atual(r.falas, agora);
	const i = fala.i;
	const lf = (agora - fala.t0) * FPS;
	// distância do centro de cada estação ao longo do caminho
	const sEst = (j: number) => comp(pts, 2 * j) + PARADA;
	const viagem = interpolate(lf, [0, 16], [0, 1], { ...cl, easing: ease });
	const s = i === 0 ? sEst(0) * Math.min(1, 0.6 + viagem * 0.4) : sEst(i - 1) + (sEst(i) - sEst(i - 1)) * viagem;
	const trem = ponto(pts, s);
	const total = comp(pts, pts.length - 1);
	const camX = W / 2 - trem.x * 0.9 - 40, camY = 760 - trem.y;
	const iNum = r.falas.findIndex((x) => x.tipo === "numero");
	const kf = mola(lf, 10, { damping: 18 });
	return <AbsoluteFill style={{ background: FUNDO }}>
		<div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${camX}px, ${camY}px)` }}>
			<svg width={W + 400} height={900 + n * PASSO + 800} style={{ overflow: "visible" }}>
				<path d={`M-600 ${1500} C 200 1300, 600 2200, 1700 1900 L1700 2600 C 600 2900, 200 2000, -600 2300 Z`} fill={AGUA} />
				<path d={`M-600 ${3900} C 300 3700, 800 4500, 1700 4200 L1700 4700 C 800 5000, 300 4300, -600 4500 Z`} fill={AGUA} />
				{iNum >= 0 && <path d={`M-400 ${estacao(iNum).y} H 1600`} stroke={AZUL} strokeWidth={LARG} />}
				<path d={d} fill="none" stroke={CINZA} strokeWidth={LARG} strokeLinejoin="round" strokeLinecap="round" />
				<path d={d} fill="none" stroke={VERM} strokeWidth={LARG} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${s} ${total}`} />
				{r.falas.map((fl, j) => { const e = estacao(j), vis = j <= i; const baldeacao = j === iNum;
					const rot = (fl.tipo === "cta" ? nome(r) : fl.rotulo ?? fl.destaque?.[0] ?? `estação ${j + 1}`).toString();
					const esq = e.x > W / 2;
					return <g key={j}>
						{baldeacao ? <><circle cx={e.x} cy={e.y} r={44} fill="#fff" stroke="#111" strokeWidth={9} /><circle cx={e.x} cy={e.y} r={20} fill="#fff" stroke="#111" strokeWidth={6} /></>
							: <circle cx={e.x} cy={e.y} r={30} fill="#fff" stroke="#111" strokeWidth={9} />}
						<text x={esq ? e.x - 70 : e.x + 70} y={e.y + 16} fontFamily={INT} fontWeight={700} fontSize={46} fill={vis ? "#111" : "#999"} textAnchor={esq ? "end" : "start"}>{rot.charAt(0).toUpperCase() + rot.slice(1)}</text>
					</g>; })}
				<circle cx={trem.x} cy={trem.y} r={26} fill="#111" /><circle cx={trem.x} cy={trem.y} r={12} fill="#FFD100" />
			</svg>
		</div>
		{/* foto de chamada ao lado da estação atual */}
		{fala.foto && fala.tipo !== "cta" && <div style={{ position: "absolute", left: fala.i % 2 ? W - 70 - 360 : 70, top: 250, width: 360, height: 360, borderRadius: "50%", background: "#fff", border: "8px solid #111", overflow: "hidden", transform: `scale(${kf})` }}>
			<Img src={foto(r, fala.foto)} style={{ width: "100%", height: "100%", objectFit: "contain" }} /></div>}
		{/* topo: linha e próxima estação */}
		<div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "110px 70px 26px", background: "#111", color: "#fff", fontFamily: INT, display: "flex", alignItems: "center", gap: 24 }}>
			<div style={{ width: 84, height: 84, borderRadius: "50%", background: VERM, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 50 }}>1</div>
			<div><div style={{ fontSize: 26, opacity: 0.7, fontWeight: 500 }}>Linha 1 · {r.tema ?? "X-GO"}</div><div style={{ fontWeight: 700, fontSize: 40 }}>Estação {i + 1} de {n}</div></div>
		</div>
		{/* placa de sinalização com a fala */}
		<div style={{ position: "absolute", left: 50, right: 50, bottom: 170, background: "#111", borderRadius: 10, padding: "34px 40px", color: "#fff", fontFamily: INT, boxShadow: "0 10px 0 #000" }}>
			<div style={{ height: 8, background: "#fff", opacity: 0.9, marginBottom: 26, width: 140 }} />
			{fala.tipo === "cta" ? <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
				<Img src={avatar(r)} style={{ width: 170, height: 170, borderRadius: "50%", objectFit: "cover", border: "6px solid #fff" }} />
				<div><div style={{ fontWeight: 800, fontSize: 64 }}>Terminal {nome(r)}</div><div style={{ fontSize: 40, color: "#FFD100", fontWeight: 700 }}>Siga {perfil(r)} → todo dia uma estação nova</div></div>
			</div> : <div style={{ fontWeight: 700, fontSize: fala.texto.length > 60 ? 54 : 66, lineHeight: 1.15 }}>
				{fala.palavras.map((w, j) => { const on = w.start <= agora + 0.03; const dd = ehDestaque(w.word, fala);
					return <span key={j} style={{ opacity: on ? 1 : 0.18, color: dd ? "#FFD100" : undefined }}>{sem(w.word)} </span>; })}
				{fala.tipo === "numero" && fala.num && <div style={{ marginTop: 20, fontSize: 92, fontWeight: 800 }}><span style={{ color: "#8FB3FF" }}>{fala.num}</span> → <span style={{ color: "#FFD100" }}>{fala.num2}</span></div>}
				{fala.tipo === "compara" && <div style={{ marginTop: 16, fontSize: 44, color: "#FFD100" }}>{fala.a} ⇄ {fala.b}</div>}
			</div>}
			{fala.fonte && <div style={{ marginTop: 18, fontSize: 24, opacity: 0.6, fontWeight: 500 }}>Fonte: {fala.fonte}</div>}
		</div>
		<span style={{ position: "absolute", top: H, left: 0 }} />
	</AbsoluteFill>;
};

export const S113: Estilo = { nome: "Mapa de metrô", cor: FUNDO, Global };
