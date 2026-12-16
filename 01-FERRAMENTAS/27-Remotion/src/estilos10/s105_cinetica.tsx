// 105 · TIPOGRAFIA CINÉTICA (keynote): preto puro, Inter Tight 800, cada palavra sobe por uma máscara no instante em que é dita;
// destaque em degradê; números gigantes que contam; câmera respira 1 → 1,04. Nada de fundo enfeitado: o texto é a imagem.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/InterTight";
import { CenaProps, Estilo, FPS, W, avatar, cl, ease, ehDestaque, foto, mola, nome, perfil, sem, tamPara } from "./base";

const { fontFamily: IT } = loadFont("normal", { weights: ["500", "800", "900"], subsets: ["latin", "latin-ext"] });
const DEG = "linear-gradient(92deg, #7D7AFF 0%, #BF5AF2 45%, #FF375F 100%)";
const grad: React.CSSProperties = { backgroundImage: DEG, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

const Palavras: React.FC<{ p: CenaProps; tam: number; alinha?: "left" | "center" }> = ({ p, tam, alinha = "left" }) => (
	<div style={{ display: "flex", flexWrap: "wrap", justifyContent: alinha === "center" ? "center" : "flex-start", gap: `${tam * 0.06}px ${tam * 0.24}px`, fontFamily: IT, fontWeight: 800, fontSize: tam, lineHeight: 1.02, letterSpacing: "-0.045em", color: "#fff" }}>
		{p.fala.palavras.map((w, i) => {
			const lf = (p.agora - w.start) * FPS;
			const k = interpolate(lf, [-1, 7], [0, 1], { ...cl, easing: ease });
			return <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: tam * 0.08, marginBottom: -tam * 0.08 }}>
				<span style={{ display: "inline-block", transform: `translateY(${(1 - k) * 105}%)`, ...(ehDestaque(w.word, p.fala) ? grad : {}) }}>{sem(w.word)}</span>
			</span>;
		})}
	</div>
);

const Numero: React.FC<{ v: string; f: number; tam: number }> = ({ v, f, tam }) => {
	const n = Number(v.replace(/\D/g, ""));
	const k = interpolate(f, [0, 22], [0, 1], { ...cl, easing: ease });
	const txt = Number.isFinite(n) && n > 0 && /^\d+$/.test(v) ? String(Math.round(n * (0.9 + 0.1 * k))).padStart(v.length, "0") : v;
	return <div style={{ fontFamily: IT, fontWeight: 900, fontSize: tam, letterSpacing: "-0.06em", lineHeight: 0.9, ...grad, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>{txt}</div>;
};

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r } = p;
	const durF = dur * FPS;
	const zoom = interpolate(f, [0, durF], [1, 1.04]);
	const sai = interpolate(f, [durF - 5, durF], [1, 0], cl);
	const tam = tamPara(fala.texto, 170, 92, 2.3);
	let corpo: React.ReactNode;
	if (fala.tipo === "numero" && fala.num) {
		const troca = fala.num2 ? interpolate(f, [durF * 0.5, durF * 0.5 + 8], [0, 1], { ...cl, easing: ease }) : 0;
		corpo = <div style={{ position: "absolute", left: 90, right: 90, top: 560 }}>
			<div style={{ position: "relative", height: 400 }}>
				<div style={{ position: "absolute", opacity: 1 - troca, transform: `translateY(${-troca * 80}px)` }}><Numero v={fala.num} f={f} tam={340} /><Rot t={fala.rotulo} /></div>
				{fala.num2 && <div style={{ position: "absolute", opacity: troca, transform: `translateY(${(1 - troca) * 80}px)` }}><Numero v={fala.num2} f={f - durF * 0.5} tam={340} /><Rot t={fala.rotulo2} /></div>}
			</div>
			<div style={{ marginTop: 180 }}><Palavras p={p} tam={64} /></div>
		</div>;
	} else if (fala.tipo === "compara") {
		const lin = interpolate(f, [4, 18], [0, 1], { ...cl, easing: ease });
		corpo = <div style={{ position: "absolute", left: 90, right: 90, top: 420 }}>
			<div style={{ fontFamily: IT, fontWeight: 500, fontSize: 52, color: "#8E8E93" }}>{fala.rotulo ?? "antes"}</div>
			<div style={{ fontFamily: IT, fontWeight: 800, fontSize: 130, color: "#fff", letterSpacing: "-0.05em", lineHeight: 1 }}>{fala.a}</div>
			<div style={{ height: 4, background: DEG, width: `${lin * 100}%`, margin: "60px 0" }} />
			<div style={{ fontFamily: IT, fontWeight: 500, fontSize: 52, color: "#8E8E93", opacity: lin }}>{fala.rotulo2 ?? "depois"}</div>
			<div style={{ fontFamily: IT, fontWeight: 900, fontSize: 130, letterSpacing: "-0.05em", lineHeight: 1, ...grad, opacity: interpolate(f, [12, 22], [0, 1], cl) }}>{fala.b}</div>
			<div style={{ marginTop: 110 }}><Palavras p={p} tam={58} /></div>
		</div>;
	} else if (fala.tipo === "cta") {
		const a = mola(f, 2);
		corpo = <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
			<Img src={avatar(r)} style={{ width: 300, height: 300, borderRadius: "50%", objectFit: "cover", transform: `scale(${a})` }} />
			<div style={{ fontFamily: IT, fontWeight: 800, fontSize: 104, color: "#fff", letterSpacing: "-0.04em" }}>{nome(r)}</div>
			<div style={{ fontFamily: IT, fontWeight: 500, fontSize: 50, color: "#8E8E93" }}>{perfil(r)}</div>
			<div style={{ marginTop: 30, padding: "26px 90px", borderRadius: 999, background: DEG, color: "#fff", fontFamily: IT, fontWeight: 800, fontSize: 56, transform: `scale(${mola(f, 14)})` }}>Seguir</div>
		</AbsoluteFill>;
	} else {
		const temFoto = !!fala.foto;
		const fk = mola(f, 0, { damping: 20 });
		corpo = <>
			{temFoto && <Img src={foto(r, fala.foto!)} style={{ position: "absolute", left: W / 2 - 300, top: 220, width: 600, height: 600, objectFit: "contain", opacity: fk, transform: `scale(${0.85 + 0.15 * fk})`, filter: `blur(${(1 - fk) * 14}px) drop-shadow(0 30px 60px rgba(0,0,0,.6))` }} />}
			{fala.tipo === "pergunta" && <div style={{ position: "absolute", right: -40, top: 240, fontFamily: IT, fontWeight: 900, fontSize: 1300, color: "#fff", opacity: 0.06, lineHeight: 1 }}>?</div>}
			<div style={{ position: "absolute", left: 90, right: 90, top: temFoto ? 900 : 0, bottom: temFoto ? undefined : 0, display: "flex", alignItems: "center" }}><Palavras p={p} tam={temFoto ? Math.min(tam, 130) : tam} /></div>
		</>;
	}
	return <AbsoluteFill style={{ transform: `scale(${zoom})`, opacity: sai }}>
		{corpo}
		{fala.fonte && <div style={{ position: "absolute", left: 90, bottom: 150, fontFamily: IT, fontWeight: 500, fontSize: 30, color: "#636366" }}>Fonte: {fala.fonte}</div>}
	</AbsoluteFill>;
};
const Rot: React.FC<{ t?: string }> = ({ t }) => t ? <div style={{ fontFamily: IT, fontWeight: 500, fontSize: 54, color: "#8E8E93", marginTop: 10 }}>{t}</div> : null;

export const S105: Estilo = { nome: "Tipografia cinética", cor: "#000000", Cena };
