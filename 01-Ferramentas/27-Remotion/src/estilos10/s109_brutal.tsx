// 109 · NEO-BRUTALISMO (tokens de ekmas/neobrutalism-components, MIT, escalados 2,5× para 1080 px): borda preta grossa, sombra dura
// sem blur, cores chapadas que trocam por cena, Archivo Black + Space Grotesk, cartões que caem secos e "afundam" na própria sombra
// quando a palavra de destaque é dita. Sem gradiente, sem blur, sem fonte fina.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont as af } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as sg } from "@remotion/google-fonts/SpaceGrotesk";
import { CenaProps, Estilo, FPS, W, avatar, cl, ehDestaque, foto, mola, nome, perfil, sem } from "./base";

const { fontFamily: ARC } = af("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: SG } = sg("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });
const FUNDOS = ["#88AAEE", "#FFF503", "#FF6B8A", "#00FF75", "#DD7DFF", "#38DBFF", "#FFB443"];
const B = 7, S = 16, RAIO = 14;

// cartão que "afunda": aperta = 0..1
const Caixa: React.FC<{ cor: string; aperta?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ cor, aperta = 0, style, children }) => (
	<div style={{ background: cor, border: `${B}px solid #000`, borderRadius: RAIO, boxShadow: `${S * (1 - aperta)}px ${S * (1 - aperta)}px 0 #000`, transform: `translate(${S * aperta}px, ${S * aperta}px)`, ...style }}>{children}</div>
);
const Selo: React.FC<{ txt: string; cor: string; rot: number; x: number; y: number; k: number }> = ({ txt, cor, rot, x, y, k }) => (
	<div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${k})`, background: cor, border: `${B}px solid #000`, borderRadius: 999, padding: "14px 34px", fontFamily: ARC, fontSize: 44, boxShadow: `8px 8px 0 #000`, textTransform: "uppercase" }}>{txt}</div>
);

const Palavras: React.FC<{ p: CenaProps; tam: number; cor: string }> = ({ p, tam, cor }) => (
	<div style={{ display: "flex", flexWrap: "wrap", gap: `${tam * 0.12}px ${tam * 0.2}px`, fontFamily: ARC, fontSize: tam, lineHeight: 1.05, textTransform: "uppercase", color: "#000" }}>
		{p.fala.palavras.map((w, i) => {
			const lf = (p.agora - w.start) * FPS;
			const k = interpolate(lf, [-1, 3], [0, 1], cl);
			const d = ehDestaque(w.word, p.fala);
			return d
				? <span key={i} style={{ background: cor === "#FFF503" ? "#FF5D5D" : "#FFF503", border: `${B}px solid #000`, padding: "0 16px", borderRadius: 10, boxShadow: `${8 * k}px ${8 * k}px 0 #000`, transform: `rotate(${-2 * k}deg) scale(${0.6 + 0.4 * k})`, opacity: k > 0 ? 1 : 0 }}>{sem(w.word)}</span>
				: <span key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>{sem(w.word)}</span>;
		})}
	</div>
);

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r, k } = p;
	const durF = dur * FPS;
	const cor = FUNDOS[k % FUNDOS.length], cor2 = FUNDOS[(k + 3) % FUNDOS.length];
	const cai = mola(f, 0, { damping: 18, stiffness: 260, mass: 0.5 });
	// aperta o cartão no instante da 1ª palavra de destaque
	const dTempo = fala.palavras.find((w) => ehDestaque(w.word, fala))?.start;
	const ap = dTempo != null ? interpolate((p.agora - dTempo) * FPS, [0, 3, 8], [0, 1, 0], cl) : 0;
	const entra = interpolate(f, [0, 5], [1, 0], cl); // corte seco com "pancada": fundo entra de lado
	const tam = fala.texto.length > 60 ? 74 : fala.texto.length > 35 ? 96 : 128;
	let corpo: React.ReactNode;
	if (fala.tipo === "cta") {
		const aperta = interpolate(f, [26, 30, 36], [0, 1, 0.6], cl);
		corpo = <div style={{ position: "absolute", left: 90, right: 90, top: 420, transform: `translateY(${(1 - cai) * -900}px)` }}>
			<Caixa cor="#fff" style={{ padding: 50, textAlign: "center" }}>
				<Img src={avatar(r)} style={{ width: 360, height: 360, borderRadius: "50%", border: `${B}px solid #000`, objectFit: "cover" }} />
				<div style={{ fontFamily: ARC, fontSize: 92, marginTop: 24 }}>{nome(r).toUpperCase()}</div>
				<div style={{ fontFamily: SG, fontWeight: 700, fontSize: 50 }}>{perfil(r)}</div>
				<Caixa cor="#FFF503" aperta={aperta} style={{ marginTop: 40, padding: "24px 0", fontFamily: ARC, fontSize: 70 }}>SEGUIR ➜</Caixa>
			</Caixa>
		</div>;
	} else if (fala.tipo === "numero" && fala.num) {
		corpo = <div style={{ position: "absolute", left: 80, right: 80, top: 340, display: "flex", flexDirection: "column", gap: 50 }}>
			{[[fala.num, fala.rotulo, "#fff", 0], [fala.num2, fala.rotulo2, "#FFF503", 10]].filter(([v]) => v).map(([v, rt, c, at], j) => {
				const m = mola(f, Number(at), { damping: 16, stiffness: 240 });
				return <Caixa key={j} cor={String(c)} aperta={j === 1 ? ap : 0} style={{ padding: "30px 46px", transform: `translateX(${(1 - m) * (j ? 1200 : -1200)}px) rotate(${j ? 2 : -2}deg)` }}>
					<div style={{ fontFamily: ARC, fontSize: 230, lineHeight: 1 }}>{v}</div><div style={{ fontFamily: SG, fontWeight: 700, fontSize: 46 }}>{rt}</div></Caixa>;
			})}
			<Palavras p={p} tam={58} cor={cor} />
		</div>;
	} else if (fala.tipo === "compara") {
		corpo = <div style={{ position: "absolute", left: 70, right: 70, top: 330 }}>
			<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
				{[[fala.rotulo ?? "A", fala.a, fala.foto, "#fff", 0], [fala.rotulo2 ?? "B", fala.b, fala.fotoB, "#FFF503", 8]].map(([rt, v, ft, c, at], j) => {
					const m = mola(f, Number(at), { damping: 16, stiffness: 240 });
					return <Caixa key={j} cor={String(c)} aperta={j ? ap : 0} style={{ padding: 26, transform: `translateY(${(1 - m) * -1400}px) rotate(${j ? 2 : -2}deg)` }}>
						{ft && <Img src={foto(r, String(ft))} style={{ width: "100%", height: 300, objectFit: "contain" }} />}
						<div style={{ fontFamily: SG, fontWeight: 700, fontSize: 32, textTransform: "uppercase" }}>{rt}</div>
						<div style={{ fontFamily: ARC, fontSize: 58, lineHeight: 1.05 }}>{v}</div></Caixa>;
				})}
			</div>
			<Selo txt="vs" cor="#FF5D5D" rot={-8} x={W / 2 - 150} y={200} k={mola(f, 14)} />
			<div style={{ marginTop: 70 }}><Palavras p={p} tam={62} cor={cor} /></div>
		</div>;
	} else {
		const temFoto = !!fala.foto;
		corpo = <>
			{temFoto && <div style={{ position: "absolute", left: 120, right: 120, top: 260, transform: `translateY(${(1 - cai) * -1300}px) rotate(-2deg)` }}>
				<Caixa cor={cor2} aperta={ap} style={{ height: 620, display: "grid", placeItems: "center", overflow: "hidden" }}>
					<Img src={foto(r, fala.foto!)} style={{ width: "88%", height: "88%", objectFit: "contain" }} /></Caixa>
				{fala.destaque?.[0] && <Selo txt={fala.destaque[0]} cor="#fff" rot={6} x={560} y={560} k={mola(f, 10)} />}
			</div>}
			{fala.tipo === "pergunta" && <><Selo txt="e você?" cor="#FFF503" rot={-6} x={90} y={330} k={mola(f, 4)} />
				<div style={{ position: "absolute", left: 300, top: 900, transform: `scale(${mola(f, 8)}) rotate(8deg)` }}><Caixa cor="#fff" aperta={ap} style={{ width: 480, height: 480, display: "grid", placeItems: "center", fontFamily: ARC, fontSize: 380 }}>?</Caixa></div></>}
			<div style={{ position: "absolute", left: 90, right: 90, top: temFoto ? 1000 : 560 }}><Palavras p={p} tam={temFoto ? Math.min(tam, 100) : tam} cor={cor} /></div>
		</>;
	}
	return <AbsoluteFill style={{ background: cor, transform: `translateX(${entra * W}px)` }}>
		<AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,.18) 2.5px, transparent 3px)", backgroundSize: "44px 44px" }} />
		{corpo}
		{fala.fonte && fala.tipo !== "cta" && <div style={{ position: "absolute", left: 90, bottom: 150 }}><Caixa cor="#fff" style={{ padding: "10px 22px", fontFamily: SG, fontWeight: 700, fontSize: 28, boxShadow: "6px 6px 0 #000", borderWidth: 4 }}>FONTE: {fala.fonte}</Caixa></div>}
	</AbsoluteFill>;
};

export const S109: Estilo = { nome: "Neo-brutalismo", cor: "#000", Cena, sobra: 5 };
