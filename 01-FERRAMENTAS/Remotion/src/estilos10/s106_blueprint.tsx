// 106 · BLUEPRINT (planta técnica): azul cianotipo, malha fina + malha forte, traço branco que se desenha (stroke-dashoffset),
// linhas de cota com seta e medida, carimbo da folha no canto, texto em IBM Plex Mono MAIÚSCULO digitado; destaque = lápis amarelo.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/IBMPlexMono";
import { CenaProps, Estilo, FPS, GlobalProps, H, W, avatar, cl, ease, ehDestaque, foto, nome, perfil, sem } from "./base";

const { fontFamily: MONO } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin", "latin-ext"] });
const AZUL = "#0E4C92", AZUL_E = "#0A3A73", LINHA = "rgba(230,242,255,", AMAR = "#FFD23F";

const Fundo: React.FC<GlobalProps> = ({ f }) => {
	const dx = (f * 0.4) % 120;
	return <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 45%, ${AZUL} 0%, ${AZUL_E} 100%)` }}>
		<AbsoluteFill style={{ backgroundImage: `linear-gradient(${LINHA}.07) 1px, transparent 1px), linear-gradient(90deg, ${LINHA}.07) 1px, transparent 1px), linear-gradient(${LINHA}.17) 2px, transparent 2px), linear-gradient(90deg, ${LINHA}.17) 2px, transparent 2px)`,
			backgroundSize: "24px 24px, 24px 24px, 120px 120px, 120px 120px", backgroundPosition: `${-dx}px 0, ${-dx}px 0, ${-dx}px 0, ${-dx}px 0` }} />
	</AbsoluteFill>;
};

// linha que se desenha
const Traco: React.FC<{ d: string; k: number; cor?: string; w?: number; tracejado?: boolean }> = ({ d, k, cor = "#EAF4FF", w = 3, tracejado }) => (
	<path d={d} fill="none" stroke={cor} strokeWidth={w} pathLength={1} strokeDasharray={tracejado ? undefined : 1} strokeDashoffset={tracejado ? undefined : 1 - k} opacity={tracejado ? k : 1} style={tracejado ? { strokeDasharray: "10 8" } : undefined} />
);
const Cota: React.FC<{ x1: number; x2: number; y: number; txt: string; k: number }> = ({ x1, x2, y, txt, k }) => {
	const xm = x1 + (x2 - x1) * k;
	return <g stroke="#EAF4FF" strokeWidth={2} fill="#EAF4FF">
		<line x1={x1} y1={y - 22} x2={x1} y2={y + 22} /><line x1={x2} y1={y - 22} x2={x2} y2={y + 22} opacity={k} />
		<line x1={x1} y1={y} x2={xm} y2={y} />
		<path d={`M${x1} ${y} l18 -8 v16 z`} stroke="none" /><path d={`M${xm} ${y} l-18 -8 v16 z`} stroke="none" opacity={k} />
		<text x={(x1 + x2) / 2} y={y - 18} fontFamily={MONO} fontSize={30} textAnchor="middle" stroke="none" opacity={k}>{txt}</text>
	</g>;
};

const Texto: React.FC<{ p: CenaProps; tam: number }> = ({ p, tam }) => {
	const ultima = p.fala.palavras.filter((w) => w.start <= p.agora + 0.03).length - 1;
	return <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: tam, lineHeight: 1.18, color: "#F2F8FF", textTransform: "uppercase", letterSpacing: "0.01em" }}>
		{p.fala.palavras.map((w, i) => {
			const lf = (p.agora - w.start) * FPS;
			if (lf < 0) return null;
			const letras = Math.ceil(interpolate(lf, [0, 5], [0, sem(w.word).length], cl));
			const d = ehDestaque(w.word, p.fala);
			return <span key={i} style={{ color: d ? AMAR : undefined, borderBottom: d ? `5px solid ${AMAR}` : undefined }}>{sem(w.word).slice(0, letras)}{i === ultima && Math.floor(p.f / 8) % 2 === 0 ? "▌" : " "}</span>;
		})}
	</div>;
};

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r, k, total } = p;
	const durF = dur * FPS;
	const d = interpolate(f, [0, 20], [0, 1], { ...cl, easing: ease });
	const sai = interpolate(f, [durF - 4, durF], [1, 0], cl);
	const cam = interpolate(f, [0, durF], [1.02, 1]);
	const folha = `FOLHA ${String(k + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
	let desenho: React.ReactNode = null;
	if (fala.tipo === "cta") {
		desenho = <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
			<svg width={W} height={H} style={{ position: "absolute" }}><circle cx={540} cy={760} r={230} fill="none" stroke="#EAF4FF" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
				<Cota x1={310} x2={770} y={1040} txt="Ø 1 PESSOA · TODO DIA" k={d} /></svg>
			<Img src={avatar(r)} style={{ position: "absolute", top: 540, width: 440, height: 440, borderRadius: "50%", objectFit: "cover", filter: "grayscale(1) contrast(1.2)", mixBlendMode: "luminosity", opacity: d }} />
			<div style={{ position: "absolute", top: 1130, fontFamily: MONO, fontWeight: 700, fontSize: 86, color: "#F2F8FF" }}>{nome(r).toUpperCase()}</div>
			<div style={{ position: "absolute", top: 1250, fontFamily: MONO, fontSize: 52, color: AMAR, border: `3px solid ${AMAR}`, padding: "14px 40px" }}>SEGUIR {perfil(r)}</div>
		</AbsoluteFill>;
	} else if (fala.tipo === "numero" && fala.num) {
		desenho = <svg width={W} height={H} style={{ position: "absolute" }}>
			<Traco d="M120 760 H960" k={d} w={4} />
			{[0, 1].map((j) => { const x = j ? 840 : 240, v = j ? fala.num2 : fala.num, rt = j ? fala.rotulo2 : fala.rotulo, kk = interpolate(f, [8 + j * 14, 20 + j * 14], [0, 1], cl);
				return v ? <g key={j} opacity={kk}><line x1={x} y1={720} x2={x} y2={800} stroke="#EAF4FF" strokeWidth={4} /><circle cx={x} cy={760} r={16} fill={AMAR} />
					<text x={x} y={660} fontFamily={MONO} fontWeight={700} fontSize={150} fill="#F2F8FF" textAnchor="middle">{v}</text>
					<text x={x} y={870} fontFamily={MONO} fontSize={34} fill="#BFD8F5" textAnchor="middle">{(rt ?? "").toUpperCase()}</text></g> : null; })}
			{fala.num2 && <Cota x1={240} x2={840} y={960} txt={`Δ ${Number(fala.num2) - Number(fala.num)} ANOS`} k={interpolate(f, [30, 46], [0, 1], cl)} />}
		</svg>;
	} else if (fala.tipo === "compara") {
		desenho = <svg width={W} height={H} style={{ position: "absolute" }}>
			<Traco d="M140 330 H500 V800 H140 Z" k={d} /><Traco d="M580 330 H940 V800 H580 Z" k={interpolate(f, [8, 28], [0, 1], cl)} />
			<text x={320} y={600} fontFamily={MONO} fontWeight={700} fontSize={58} fill="#F2F8FF" textAnchor="middle">{(fala.a ?? "").toUpperCase()}</text>
			<text x={760} y={600} fontFamily={MONO} fontWeight={700} fontSize={58} fill={AMAR} textAnchor="middle" opacity={interpolate(f, [16, 26], [0, 1], cl)}>{(fala.b ?? "").toUpperCase()}</text>
			<text x={320} y={380} fontFamily={MONO} fontSize={28} fill="#BFD8F5" textAnchor="middle">{(fala.rotulo ?? "A").toUpperCase()}</text>
			<text x={760} y={380} fontFamily={MONO} fontSize={28} fill="#BFD8F5" textAnchor="middle">{(fala.rotulo2 ?? "B").toUpperCase()}</text>
			<Cota x1={140} x2={940} y={880} txt={(fala.b ?? "").toUpperCase()} k={interpolate(f, [20, 36], [0, 1], cl)} />
		</svg>;
	} else if (fala.foto) {
		desenho = <>
			<svg width={W} height={H} style={{ position: "absolute" }}>
				<Traco d="M190 250 H890 V900 H190 Z" k={d} tracejado /><Traco d="M540 220 V930 M160 575 H920" k={d} w={1.5} tracejado />
				<Cota x1={190} x2={890} y={980} txt={`${(fala.destaque?.[0] ?? "objeto").toUpperCase()} · ESC 1:1`} k={interpolate(f, [10, 26], [0, 1], cl)} />
			</svg>
			<Img src={foto(r, fala.foto)} style={{ position: "absolute", left: 240, top: 290, width: 600, height: 580, objectFit: "contain", filter: "grayscale(1) contrast(1.5) brightness(1.25)", mixBlendMode: "screen", opacity: d * 0.95 }} />
		</>;
	} else {
		desenho = <svg width={W} height={H} style={{ position: "absolute" }}>
			<Traco d="M540 300 m-230 0 a230 230 0 1 0 460 0 a230 230 0 1 0 -460 0" k={d} />
			<Traco d="M200 300 H880 M540 40 V560" k={d} w={1.5} tracejado />
			<text x={790} y={110} fontFamily={MONO} fontSize={30} fill="#BFD8F5">R = 230</text>
		</svg>;
	}
	const temTexto = fala.tipo !== "cta";
	return <AbsoluteFill style={{ opacity: sai, transform: `scale(${cam})` }}>
		{desenho}
		{temTexto && <div style={{ position: "absolute", left: 110, right: 110, top: fala.tipo === "frase" || fala.tipo === "titulo" || fala.tipo === "pergunta" ? 1090 : 1110 }}><Texto p={p} tam={fala.texto.length > 60 ? 58 : 76} /></div>}
		{fala.fonte && <div style={{ position: "absolute", left: 110, bottom: 330, fontFamily: MONO, fontSize: 28, color: "#BFD8F5" }}>REF.: {fala.fonte.toUpperCase()}</div>}
		<div style={{ position: "absolute", right: 70, bottom: 150, border: "2px solid #EAF4FF", fontFamily: MONO, color: "#EAF4FF", fontSize: 24, display: "grid", gridTemplateColumns: "auto auto" }}>
			<div style={{ padding: "8px 14px", borderRight: "2px solid #EAF4FF", borderBottom: "2px solid #EAF4FF" }}>PROJ.</div><div style={{ padding: "8px 14px", borderBottom: "2px solid #EAF4FF" }}>{(r.tema ?? "X-GO").toUpperCase().slice(0, 18)}</div>
			<div style={{ padding: "8px 14px", borderRight: "2px solid #EAF4FF" }}>{folha}</div><div style={{ padding: "8px 14px" }}>{perfil(r).toUpperCase()}</div>
		</div>
	</AbsoluteFill>;
};

export const S106: Estilo = { nome: "Blueprint técnico", cor: AZUL_E, Fundo, Cena };
