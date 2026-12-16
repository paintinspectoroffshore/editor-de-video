// 112 · RISOGRAFIA: papel creme, só DUAS tintas por cena (azul #0078BF + rosa fluor #FF48B0; alterna com teal/laranja),
// sobreimpressão por multiply, registro desalinhado 3–6 px que vibra, meio-tom nas fotos, grão de papel pesado,
// animação em "dois" (12 qps, stop-motion). Sem degradê suave: tudo chapado, como impresso.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont as af } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as sm } from "@remotion/google-fonts/SpaceMono";
import { CenaProps, Estilo, FPS, Grao, GlobalProps, W, avatar, cl, ehDestaque, foto, nome, perfil, rnd, sem } from "./base";

const { fontFamily: ARC } = af("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: MONO } = sm("normal", { weights: ["400", "700"], subsets: ["latin", "latin-ext"] });
const PAPEL = "#F2EDE4";
const PARES: [string, string][] = [["#0078BF", "#FF48B0"], ["#00838A", "#FF6C2F"], ["#0078BF", "#FFE800"]];

// mesma camada impressa 2x: tinta A no lugar, tinta B deslocada (registro)
const Dupla: React.FC<{ a: string; b: string; f: number; desl?: number; children: (cor: string) => React.ReactNode; style?: React.CSSProperties }> = ({ a, b, f, desl = 5, children, style }) => {
	const s = Math.floor(f / 2);
	const dx = desl + (rnd(s) - 0.5) * 3, dy = -desl * 0.6 + (rnd(s + 9) - 0.5) * 3;
	return <div style={{ position: "relative", ...style }}>
		<div style={{ mixBlendMode: "multiply" }}>{children(a)}</div>
		<div style={{ position: "absolute", inset: 0, transform: `translate(${dx}px, ${dy}px)`, mixBlendMode: "multiply", opacity: 0.85 }}>{children(b)}</div>
	</div>;
};

const FotoRiso: React.FC<{ src: string; cor: string; w: number; h: number }> = ({ src, cor, w, h }) => (
	<div style={{ width: w, height: h, position: "relative" }}>
		<div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center", background: cor }}>
			<Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "grayscale(1) contrast(1.6) brightness(1.15)", mixBlendMode: "screen" }} />
			<div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, ${PAPEL} 1.6px, transparent 2.2px)`, backgroundSize: "9px 9px", opacity: 0.5 }} />
		</div>
	</div>
);

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f: fr, dur, r, k } = p;
	const f = fr - (fr % 2); // em dois
	const durF = dur * FPS;
	const [A, B] = PARES[k % PARES.length];
	const kin = interpolate(f, [0, 8], [0, 1], cl);
	const tam = fala.texto.length > 60 ? 82 : fala.texto.length > 35 ? 104 : 140;
	const agora = (p.agora - (fr % 2) / FPS);
	const texto = (cor: string, tm: number) => <div style={{ fontFamily: ARC, fontSize: tm, lineHeight: 1, textTransform: "uppercase", color: cor, letterSpacing: "-0.01em" }}>
		{fala.palavras.map((w, i) => { const on = w.start <= agora + 0.03; const d = ehDestaque(w.word, fala);
			return <span key={i} style={{ opacity: on ? 1 : 0, fontSize: d ? tm * 1.25 : undefined, textDecoration: d ? `underline ${tm * 0.1}px` : undefined, textUnderlineOffset: tm * 0.12 }}>{sem(w.word)} </span>; })}
	</div>;
	let corpo: React.ReactNode;
	if (fala.tipo === "cta") {
		corpo = <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
			<div style={{ position: "absolute", width: 760, height: 760, borderRadius: "50%", background: B, mixBlendMode: "multiply", top: 300, transform: `scale(${kin})` }} />
			<div style={{ position: "absolute", top: 420 }}><FotoRiso src={avatar(r)} cor={A} w={520} h={520} /></div>
			<Dupla a={A} b={B} f={f} style={{ position: "absolute", top: 1080, textAlign: "center" }}>{(c) => <div style={{ fontFamily: ARC, fontSize: 96, color: c, lineHeight: 1, whiteSpace: "nowrap" }}>{nome(r).toUpperCase()}</div>}</Dupla>
			<div style={{ position: "absolute", top: 1230, fontFamily: MONO, fontWeight: 700, fontSize: 52, color: A, border: `5px solid ${A}`, padding: "12px 34px" }}>SIGA {perfil(r).toUpperCase()}</div>
		</AbsoluteFill>;
	} else if (fala.tipo === "numero" && fala.num) {
		corpo = <div style={{ position: "absolute", left: 70, right: 70, top: 280 }}>
			<Dupla a={A} b={B} f={f} desl={8}>{(c) => <div style={{ fontFamily: ARC, fontSize: 330, lineHeight: 0.9, color: c }}>{fala.num}</div>}</Dupla>
			<div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: A, margin: "10px 0 40px" }}>↳ {fala.rotulo}</div>
			{fala.num2 && f > durF * 0.35 && <><Dupla a={B} b={A} f={f} desl={8}>{(c) => <div style={{ fontFamily: ARC, fontSize: 330, lineHeight: 0.9, color: c }}>{fala.num2}</div>}</Dupla>
				<div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: A, marginTop: 10 }}>↳ {fala.rotulo2}</div></>}
			<div style={{ marginTop: 50 }}>{texto(A, 54)}</div>
		</div>;
	} else if (fala.tipo === "compara") {
		corpo = <div style={{ position: "absolute", left: 60, right: 60, top: 260 }}>
			<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
				{fala.foto && <FotoRiso src={foto(r, fala.foto)} cor={A} w={440} h={440} />}
				<div style={{ fontFamily: ARC, fontSize: 140, color: B, mixBlendMode: "multiply" }}>=</div>
				{fala.fotoB && <FotoRiso src={foto(r, fala.fotoB)} cor={B} w={440} h={440} />}
			</div>
			<div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 40, color: A, margin: "20px 0 60px" }}><span>{fala.a}</span><span>{fala.b}</span></div>
			<Dupla a={A} b={B} f={f}>{(c) => texto(c, 84)}</Dupla>
		</div>;
	} else {
		const temFoto = !!fala.foto;
		corpo = <>
			<div style={{ position: "absolute", width: 820, height: 820, borderRadius: "50%", background: B, mixBlendMode: "multiply", left: W / 2 - 410 + (k % 2 ? 140 : -140), top: temFoto ? 200 : 360, transform: `scale(${kin})`, opacity: 0.9 }} />
			{temFoto && <div style={{ position: "absolute", left: W / 2 - 330, top: 240, transform: `rotate(${(k % 2 ? 1 : -1) * 4}deg)` }}><FotoRiso src={foto(r, fala.foto!)} cor={A} w={660} h={660} /></div>}
			{fala.tipo === "pergunta" && <Dupla a={B} b={A} f={f} style={{ position: "absolute", right: 60, top: 160 }}>{(c) => <div style={{ fontFamily: ARC, fontSize: 700, color: c, lineHeight: 1 }}>?</div>}</Dupla>}
			<Dupla a={A} b={B} f={f} style={{ position: "absolute", left: 70, right: 70, top: temFoto ? 1000 : 640 }}>{(c) => texto(c, temFoto ? Math.min(tam, 110) : tam)}</Dupla>
		</>;
	}
	return <AbsoluteFill style={{ background: PAPEL }}>
		{corpo}
		<div style={{ position: "absolute", left: 70, right: 70, bottom: 140, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 26, color: A }}>
			<span>{fala.fonte ? `fonte: ${fala.fonte}` : `nº ${String(k + 1).padStart(2, "0")} · impresso em 2 cores`}</span><span>{perfil(r)}</span></div>
	</AbsoluteFill>;
};

const Topo: React.FC<GlobalProps> = ({ f }) => <><Grao f={Math.floor(f / 2)} op={0.22} blend="multiply" freq={1.1} /><Grao f={Math.floor(f / 2) + 2} op={0.1} blend="screen" freq={0.5} /></>;

export const S112: Estilo = { nome: "Risografia", cor: PAPEL, Cena, Topo };
