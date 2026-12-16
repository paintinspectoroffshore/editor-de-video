// 107 · TERMINAL CRT: fósforo verde em preto, VT323, prompt "well@xgo:~$", cada palavra digitada no tempo da voz,
// histórico rola para cima (o terminal guarda tudo), scanlines + brilho + curvatura + cintilação; destaque = vídeo invertido.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/VT323";
import { Estilo, FPS, atual, GlobalProps, H, W, avatar, cl, ehDestaque, foto, nome, perfil, rnd, sem } from "./base";

const { fontFamily: VT } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const VERDE = "#39FF7A", VERDE_E = "#1E9E4A", FUNDO = "#030A05";
const brilho = `0 0 6px ${VERDE}, 0 0 18px rgba(57,255,122,.45)`;
const PROMPT = "well@xgo:~$ ";
const LH = 84, TAM = 78, LARG = 25; // caracteres por linha no corpo 78

// quebra em linhas de LARG caracteres (aprox.) mantendo palavras
function linhas(pal: { word: string; start: number }[]) {
	const out: { word: string; start: number }[][] = [[]]; let n = PROMPT.length;
	for (const w of pal) { const l = sem(w.word).length + 1; if (n + l > LARG && out[out.length - 1].length) { out.push([]); n = 0; } out[out.length - 1].push(w); n += l; }
	return out;
}

const Global: React.FC<GlobalProps> = ({ r, f, agora }) => {
	const blocos: React.ReactNode[] = []; let y = 0;
	const fala = atual(r.falas, agora);
	for (const fl of r.falas) {
		if (fl.t0 > agora + 0.001) break;
		const ativa = fl === fala;
		if (fl.tipo === "cta") continue;
		const ls = linhas(fl.palavras);
		ls.forEach((ln, li) => {
			blocos.push(<div key={`${fl.i}-${li}`} style={{ position: "absolute", top: y, left: 0, whiteSpace: "pre", opacity: ativa ? 1 : 0.55 }}>
				{li === 0 && <span style={{ color: VERDE_E }}>{PROMPT}</span>}
				{ln.map((w, j) => {
					const lf = (agora - w.start) * FPS; if (lf < 0) return null;
					const n = Math.ceil(interpolate(lf, [0, 4], [0, sem(w.word).length], cl));
					const d = ehDestaque(w.word, fl);
					return <span key={j}><span style={d ? { background: VERDE, color: FUNDO, textShadow: "none", padding: "0 6px" } : undefined}>{sem(w.word).slice(0, n)}</span> </span>;
				})}
			</div>);
			y += LH;
		});
		if (fl.tipo === "numero" && fl.num) {
			const k = interpolate((agora - fl.t0) * FPS, [6, 40], [0, 1], cl); const cheio = Math.round(k * 8);
			blocos.push(<div key={`${fl.i}-n`} style={{ position: "absolute", top: y, whiteSpace: "pre", opacity: ativa ? 1 : 0.55 }}>{`[${"#".repeat(cheio)}${"·".repeat(8 - cheio)}] ${fl.num}${fl.num2 ? " → " + (k > 0.98 ? fl.num2 : "....") : ""}`}</div>);
			y += LH;
			if (fl.rotulo) { blocos.push(<div key={`${fl.i}-r`} style={{ position: "absolute", top: y, color: VERDE_E, whiteSpace: "pre" }}>{`  # ${fl.rotulo}${fl.rotulo2 ? " · " + fl.rotulo2 : ""}`}</div>); y += LH; }
		}
		if (fl.tipo === "compara") {
			blocos.push(<div key={`${fl.i}-c`} style={{ position: "absolute", top: y, whiteSpace: "pre", opacity: ativa ? 1 : 0.55 }}>{`  diff: - ${fl.a ?? ""}`}</div>); y += LH;
			blocos.push(<div key={`${fl.i}-c2`} style={{ position: "absolute", top: y, whiteSpace: "pre", background: ativa ? "rgba(57,255,122,.12)" : undefined, opacity: ativa ? 1 : 0.55 }}>{`        + ${fl.b ?? ""}`}</div>); y += LH;
		}
		if (fl.fonte) { blocos.push(<div key={`${fl.i}-f`} style={{ position: "absolute", top: y, color: VERDE_E, whiteSpace: "pre" }}>{`  // fonte: ${fl.fonte}`}</div>); y += LH; }
		y += LH * 0.5;
	}
	const area = H - 520;
	const ultimo = fala.palavras.filter((w) => w.start <= agora).length;
	const cursor = Math.floor(f / 9) % 2 === 0;
	const ft = fala.foto && fala.tipo !== "cta" ? fala.foto : null;
	const kf = interpolate((agora - fala.t0) * FPS, [2, 10], [0, 1], cl);
	const cta = fala.tipo === "cta";
	return <AbsoluteFill style={{ fontFamily: VT, fontSize: TAM, color: VERDE, textShadow: brilho }}>
		<div style={{ position: "absolute", left: 70, top: 80, right: 70, display: "flex", justifyContent: "space-between", color: VERDE_E, fontSize: 44 }}>
			<span>XGO-TERM v2.6 · tty1</span><span>{perfil(r)}</span>
		</div>
		{!cta && <div style={{ position: "absolute", left: 70, right: 60, top: 190 + (ft ? 560 : 0), height: area - (ft ? 560 : 0), overflow: "hidden" }}>
			<div style={{ position: "relative", transform: `translateY(${-Math.max(0, y - (area - (ft ? 560 : 0)))}px)` }}>{blocos}
				{ultimo === fala.palavras.length && <div style={{ position: "absolute", top: y - LH * 0.5, left: 0, opacity: cursor ? 1 : 0, whiteSpace: "pre" }}><span style={{ color: VERDE_E }}>{PROMPT}</span>█</div>}</div>
		</div>}
		{ft && <div style={{ position: "absolute", left: 70, top: 190, width: W - 140, height: 520, border: `3px solid ${VERDE}`, boxShadow: brilho, opacity: kf }}>
			<div style={{ position: "absolute", top: -2, left: 20, background: FUNDO, padding: "0 12px", fontSize: 40, transform: "translateY(-50%)" }}>[ {ft} ]</div>
			<Img src={foto(r, ft)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "grayscale(1) sepia(1) hue-rotate(75deg) saturate(5) contrast(1.6) brightness(.9)", clipPath: `inset(0 0 ${(1 - kf) * 100}% 0)` }} />
		</div>}
		{cta && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
			<Img src={avatar(r)} style={{ width: 380, height: 380, objectFit: "cover", filter: "grayscale(1) sepia(1) hue-rotate(75deg) saturate(5) contrast(1.5)", border: `4px solid ${VERDE}`, boxShadow: brilho }} />
			<div style={{ fontSize: 110 }}>{nome(r)}</div>
			<div style={{ fontSize: 72, whiteSpace: "pre" }}>{`> seguir ${perfil(r)} [S/n] `}<span style={{ background: cursor ? VERDE : "transparent", color: FUNDO }}>S</span></div>
		</AbsoluteFill>}
	</AbsoluteFill>;
};

const Topo: React.FC<GlobalProps> = ({ f }) => {
	const flick = 0.94 + rnd(f) * 0.06;
	return <>
		<AbsoluteFill style={{ pointerEvents: "none", background: "repeating-linear-gradient(0deg, rgba(0,0,0,.32) 0px, rgba(0,0,0,.32) 2px, transparent 2px, transparent 5px)", opacity: flick }} />
		<AbsoluteFill style={{ pointerEvents: "none", top: ((f * 9) % (H + 300)) - 300, height: 260, background: "linear-gradient(180deg, transparent, rgba(57,255,122,.05), transparent)" }} />
		<AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 60%, rgba(0,0,0,.85) 100%)" }} />
		<AbsoluteFill style={{ pointerEvents: "none", boxShadow: "inset 0 0 160px rgba(57,255,122,.10)", borderRadius: 60 }} />
	</>;
};

export const S107: Estilo = { nome: "Terminal CRT", cor: FUNDO, Global, Topo };
