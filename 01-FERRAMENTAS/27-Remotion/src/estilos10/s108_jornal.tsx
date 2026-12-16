// 108 · JORNAL IMPRESSO: papel #F5F3F0 com grão, tinta #1A1A1A, cabeçalho gótico + data + fio duplo, manchete Playfair 900
// revelada por máscara, foto em meio-tom com legenda, vermelho editorial só no destaque; abertura com jornal girando (clássico).
// Sem gradiente, sem sombra, sem canto arredondado (kit newspaper-print). Hierarquia por escala.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont as pf } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as lf } from "@remotion/google-fonts/LibreFranklin";
import { loadFont as uf } from "@remotion/google-fonts/UnifrakturMaguntia";
import { CenaProps, Estilo, FPS, Grao, GlobalProps, W, avatar, cl, ease, ehDestaque, foto, nome, perfil, sem } from "./base";

const { fontFamily: PLAY } = pf("normal", { weights: ["700", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: FRANK } = lf("normal", { weights: ["400", "600", "800"], subsets: ["latin", "latin-ext"] });
const { fontFamily: GOT } = uf("normal", { weights: ["400"], subsets: ["latin"] });
const PAPEL = "#F5F3F0", TINTA = "#1A1A1A", REGUA = "#CFCAC2", VERM = "#C41E2A";
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

const Cabecalho: React.FC<{ r: CenaProps["r"]; k: number; total: number }> = ({ r, k, total }) => {
	const d = new Date(2026, 11, 11);
	return <div style={{ position: "absolute", left: 70, right: 70, top: 90, color: TINTA }}>
		<div style={{ display: "flex", justifyContent: "space-between", fontFamily: FRANK, fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", textTransform: "uppercase" }}>
			<span>Edição {String(k + 1).padStart(2, "0")} de {String(total).padStart(2, "0")}</span><span>R$ 0,00 · {perfil(r)}</span></div>
		<div style={{ fontFamily: GOT, fontSize: 118, textAlign: "center", lineHeight: 1.1, margin: "10px 0 6px" }}>O Diário do Well</div>
		<div style={{ borderTop: `4px solid ${TINTA}`, borderBottom: `1.5px solid ${TINTA}`, height: 6 }} />
		<div style={{ display: "flex", justifyContent: "space-between", fontFamily: FRANK, fontSize: 24, padding: "10px 0", borderBottom: `1.5px solid ${TINTA}`, textTransform: "uppercase", letterSpacing: "0.08em" }}>
			<span>Quinta-feira, {d.getDate()} de {MESES[d.getMonth()]} de {d.getFullYear()}</span><span>{(r.tema ?? "Ciência").slice(0, 22)}</span></div>
	</div>;
};

const MeioTom: React.FC<{ src: string; w: number; h: number; k: number }> = ({ src, w, h, k }) => (
	<div style={{ position: "relative", width: w, height: h, background: "#E9E5DE", overflow: "hidden", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` }}>
		<Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "grayscale(1) contrast(1.35) brightness(1.05)" }} />
		<div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, rgba(26,26,26,.55) 1.2px, transparent 1.7px)`, backgroundSize: "7px 7px", mixBlendMode: "multiply", opacity: 0.55 }} />
	</div>
);

const Manchete: React.FC<{ p: CenaProps; tam: number }> = ({ p, tam }) => (
	<div style={{ fontFamily: PLAY, fontWeight: 900, fontSize: tam, lineHeight: 1.02, color: TINTA, letterSpacing: "-0.015em" }}>
		{p.fala.palavras.map((w, i) => {
			const k = interpolate((p.agora - w.start) * FPS, [-2, 6], [0, 1], { ...cl, easing: ease });
			const d = ehDestaque(w.word, p.fala);
			return <span key={i} style={{ display: "inline-block", marginRight: tam * 0.22, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, color: d ? VERM : undefined, fontStyle: d ? "italic" : undefined }}>{sem(w.word)}</span>;
		})}
	</div>
);

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r, k, total } = p;
	const durF = dur * FPS;
	const kf = interpolate(f, [2, 16], [0, 1], { ...cl, easing: ease });
	// abertura: jornal girando e parando (só na 1ª fala)
	const gira = k === 0 ? interpolate(f, [0, 16], [1, 0], { ...cl, easing: ease }) : 0;
	const push = interpolate(f, [0, durF], [1, 1.035]);
	const sai = interpolate(f, [durF - 4, durF], [1, 0], cl);
	const tam = fala.texto.length > 70 ? 76 : fala.texto.length > 40 ? 96 : 124;
	let corpo: React.ReactNode;
	if (fala.tipo === "cta") {
		corpo = <div style={{ position: "absolute", left: 70, right: 70, top: 460, textAlign: "center", color: TINTA }}>
			<div style={{ fontFamily: FRANK, fontWeight: 800, fontSize: 30, letterSpacing: "0.2em" }}>COLUNISTA</div>
			<Img src={avatar(r)} style={{ width: 420, height: 420, objectFit: "cover", margin: "30px auto", display: "block", filter: "grayscale(1) contrast(1.3)" }} />
			<div style={{ fontFamily: PLAY, fontWeight: 900, fontSize: 104 }}>{nome(r)}</div>
			<div style={{ fontFamily: PLAY, fontStyle: "italic", fontSize: 50, margin: "16px 0 40px" }}>“Todo dia tem algo novo por aqui.”</div>
			<div style={{ display: "inline-block", border: `3px solid ${TINTA}`, padding: "18px 50px", fontFamily: FRANK, fontWeight: 800, fontSize: 44, letterSpacing: "0.1em", background: kf > 0.5 ? TINTA : "transparent", color: kf > 0.5 ? PAPEL : TINTA }}>ASSINE: SIGA {perfil(r).toUpperCase()}</div>
		</div>;
	} else {
		const temFoto = !!fala.foto && fala.tipo !== "numero" && fala.tipo !== "compara";
		corpo = <div style={{ position: "absolute", left: 70, right: 70, top: 420, color: TINTA }}>
			<div style={{ fontFamily: FRANK, fontWeight: 800, fontSize: 28, color: VERM, letterSpacing: "0.16em", marginBottom: 18 }}>{fala.tipo === "pergunta" ? "OPINIÃO" : fala.tipo === "numero" ? "HISTÓRIA" : k === 0 ? "EXCLUSIVO" : "CIÊNCIA"}</div>
			<Manchete p={p} tam={tam} />
			<div style={{ borderTop: `1.5px solid ${REGUA}`, margin: "34px 0 28px" }} />
			{temFoto && <><MeioTom src={foto(r, fala.foto!)} w={W - 140} h={640} k={kf} />
				<div style={{ fontFamily: FRANK, fontSize: 26, marginTop: 12, color: "#555" }}>Foto: arquivo · {fala.fonte ?? "reprodução"}</div></>}
			{fala.tipo === "pergunta" && <div style={{ fontFamily: PLAY, fontWeight: 900, fontSize: 620, lineHeight: 0.9, color: VERM, opacity: kf, textAlign: "center" }}>?</div>}
			{fala.tipo === "numero" && fala.num && <div style={{ display: "flex", gap: 0, borderTop: `4px solid ${TINTA}`, borderBottom: `1.5px solid ${TINTA}`, opacity: kf }}>
				{[[fala.num, fala.rotulo], [fala.num2, fala.rotulo2]].filter(([v]) => v).map(([v, rt], j) => (
					<div key={j} style={{ flex: 1, padding: "26px 20px", borderLeft: j ? `1.5px solid ${TINTA}` : undefined }}>
						<div style={{ fontFamily: PLAY, fontWeight: 900, fontSize: 190, lineHeight: 1 }}>{v}</div>
						<div style={{ fontFamily: FRANK, fontSize: 34, marginTop: 8 }}>{rt}</div></div>))}
			</div>}
			{fala.tipo === "compara" && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: `4px solid ${TINTA}`, opacity: kf }}>
				{[[fala.rotulo ?? "Antes", fala.a, fala.foto], [fala.rotulo2 ?? "Depois", fala.b, fala.fotoB]].map(([rt, v, ft], j) => (
					<div key={j} style={{ padding: "22px 18px", borderLeft: j ? `1.5px solid ${TINTA}` : undefined }}>
						{ft && <MeioTom src={foto(r, ft)} w={430} h={330} k={kf} />}
						<div style={{ fontFamily: FRANK, fontWeight: 800, fontSize: 26, letterSpacing: "0.14em", marginTop: 14 }}>{String(rt).toUpperCase()}</div>
						<div style={{ fontFamily: PLAY, fontWeight: 900, fontSize: 62, color: j ? VERM : TINTA }}>{v}</div></div>))}
			</div>}
		</div>;
	}
	return <AbsoluteFill style={{ background: PAPEL, opacity: sai, transform: `scale(${push * (1 - gira * 0.85)}) rotate(${gira * 720}deg)` }}>
		<Cabecalho r={r} k={k} total={total} />
		{corpo}
		{fala.fonte && fala.tipo !== "cta" && <div style={{ position: "absolute", left: 70, right: 70, bottom: 150, borderTop: `1.5px solid ${TINTA}`, paddingTop: 12, fontFamily: FRANK, fontSize: 26, color: "#444" }}>Fonte: {fala.fonte}</div>}
	</AbsoluteFill>;
};

const Topo: React.FC<GlobalProps> = ({ f }) => <Grao f={Math.floor(f / 3)} op={0.14} blend="multiply" freq={0.9} />;

export const S108: Estilo = { nome: "Jornal impresso", cor: "#2A2724", Cena, Topo };
