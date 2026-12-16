// 110 · INTERFACE SaaS / VIDRO: fundo vivo (degradê #0F0C29→#302B63 + bolhas de cor à deriva), janelas de vidro
// (branco 14%, borda 25%, blur 40 px + saturate 160%, raio 44, realce inset), semáforo macOS, notificações que descem,
// cursor que anda e clica, painel de KPI com gráfico que se desenha. Vidro só sobre fundo vivo; texto sempre forte.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { CenaProps, Estilo, FPS, GlobalProps, W, avatar, cl, ease, ehDestaque, foto, mola, nome, perfil, sem } from "./base";

const { fontFamily: INT } = loadFont("normal", { weights: ["400", "500", "700", "800"], subsets: ["latin", "latin-ext"] });
const DEG = "linear-gradient(90deg, #A78BFA, #22D3EE)";
const vidro: React.CSSProperties = { background: "rgba(255,255,255,.14)", border: "2px solid rgba(255,255,255,.26)", borderRadius: 44, backdropFilter: "blur(40px) saturate(160%)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.45), 0 30px 80px rgba(0,0,0,.35)" };

const Fundo: React.FC<GlobalProps> = ({ f }) => {
	const b = (cx: number, cy: number, r: number, cor: string, v: number) => <div style={{ position: "absolute", left: cx + Math.sin(f / 60 * v) * 120 - r, top: cy + Math.cos(f / 75 * v) * 160 - r, width: r * 2, height: r * 2, borderRadius: "50%", background: cor, filter: "blur(120px)", opacity: 0.85 }} />;
	return <AbsoluteFill style={{ background: "linear-gradient(160deg, #0F0C29 0%, #302B63 55%, #24243E 100%)" }}>
		{b(200, 400, 360, "#7C3AED", 1)}{b(900, 1100, 420, "#0EA5E9", 0.8)}{b(300, 1600, 320, "#EC4899", 1.2)}
	</AbsoluteFill>;
};

const Janela: React.FC<{ titulo: string; k: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ titulo, k, style, children }) => (
	<div style={{ ...vidro, overflow: "hidden", opacity: k, transform: `translateY(${(1 - k) * 60}px) scale(${0.94 + 0.06 * k})`, ...style }}>
		<div style={{ display: "flex", alignItems: "center", gap: 14, padding: "22px 28px", borderBottom: "2px solid rgba(255,255,255,.12)" }}>
			{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <i key={c} style={{ width: 22, height: 22, borderRadius: "50%", background: c, display: "block" }} />)}
			<span style={{ marginLeft: 16, fontFamily: INT, fontWeight: 500, fontSize: 28, color: "rgba(255,255,255,.75)" }}>{titulo}</span>
		</div>
		<div style={{ padding: 40 }}>{children}</div>
	</div>
);

const Cursor: React.FC<{ x: number; y: number; clica: number }> = ({ x, y, clica }) => (
	<div style={{ position: "absolute", left: x, top: y, zIndex: 9 }}>
		<div style={{ position: "absolute", left: -40, top: -40, width: 80, height: 80, borderRadius: "50%", border: "4px solid rgba(255,255,255,.8)", opacity: clica * (1 - clica) * 4, transform: `scale(${0.4 + clica})` }} />
		<svg width={62} height={72} viewBox="0 0 31 36" style={{ transform: `scale(${1 - clica * 0.15 * (1 - clica) * 4})`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.4))" }}><path d="M2 2 L2 29 L9 22 L14 33 L19 31 L14 20 L24 20 Z" fill="#fff" stroke="#111" strokeWidth={2} strokeLinejoin="round" /></svg>
	</div>
);

const Texto: React.FC<{ p: CenaProps; tam: number }> = ({ p, tam }) => (
	<div style={{ fontFamily: INT, fontWeight: 800, fontSize: tam, lineHeight: 1.12, color: "#fff", letterSpacing: "-0.03em" }}>
		{p.fala.palavras.map((w, i) => {
			const k = interpolate((p.agora - w.start) * FPS, [-1, 5], [0, 1], { ...cl, easing: ease });
			const d = ehDestaque(w.word, p.fala);
			return <span key={i} style={{ display: "inline-block", marginRight: tam * 0.24, opacity: 0.15 + 0.85 * k, filter: `blur(${(1 - k) * 8}px)`, ...(d ? { background: DEG, color: "#0B0B1A", padding: "0 14px", borderRadius: 14 } : {}) }}>{sem(w.word)}</span>;
		})}
	</div>
);

const Notif: React.FC<{ txt: string; k: number; y: number }> = ({ txt, k, y }) => (
	<div style={{ ...vidro, borderRadius: 36, position: "absolute", left: 60, right: 60, top: y, padding: "24px 30px", display: "flex", gap: 22, alignItems: "center", transform: `translateY(${(1 - k) * -260}px)`, opacity: k }}>
		<div style={{ width: 84, height: 84, borderRadius: 22, background: DEG, display: "grid", placeItems: "center", fontFamily: INT, fontWeight: 800, fontSize: 40, color: "#0B0B1A" }}>X</div>
		<div style={{ fontFamily: INT, color: "#fff" }}><div style={{ fontSize: 26, opacity: 0.7 }}>X-GO · agora</div><div style={{ fontWeight: 700, fontSize: 36 }}>{txt}</div></div>
	</div>
);

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r } = p;
	const durF = dur * FPS;
	const k = mola(f, 0, { damping: 20 });
	const sai = interpolate(f, [durF - 4, durF + 4], [1, 0], cl);
	const tam = fala.texto.length > 60 ? 62 : fala.texto.length > 35 ? 78 : 100;
	let corpo: React.ReactNode;
	if (fala.tipo === "cta") {
		const cx = interpolate(f, [4, 26], [900, 560], { ...cl, easing: ease }), cy = interpolate(f, [4, 26], [1700, 1190], { ...cl, easing: ease });
		const clica = interpolate(f, [28, 36], [0, 1], cl), seguido = f > 32;
		corpo = <>
			<Janela titulo={`instagram.com/${perfil(r).replace("@", "")}`} k={k} style={{ position: "absolute", left: 80, right: 80, top: 420 }}>
				<div style={{ textAlign: "center" }}>
					<Img src={avatar(r)} style={{ width: 300, height: 300, borderRadius: "50%", objectFit: "cover", border: "6px solid rgba(255,255,255,.6)" }} />
					<div style={{ fontFamily: INT, fontWeight: 800, fontSize: 80, color: "#fff", marginTop: 20 }}>{nome(r)}</div>
					<div style={{ fontFamily: INT, fontSize: 42, color: "rgba(255,255,255,.7)" }}>{perfil(r)}</div>
					<div style={{ margin: "44px auto 0", width: 520, padding: "26px 0", borderRadius: 24, background: seguido ? "rgba(255,255,255,.18)" : DEG, color: seguido ? "#fff" : "#0B0B1A", fontFamily: INT, fontWeight: 800, fontSize: 50 }}>{seguido ? "Seguindo ✓" : "Seguir"}</div>
				</div>
			</Janela>
			<Cursor x={cx} y={cy} clica={clica} />
		</>;
	} else if (fala.tipo === "numero" && fala.num) {
		const g = interpolate(f, [6, 30], [0, 1], { ...cl, easing: ease });
		corpo = <Janela titulo="painel · linha do tempo" k={k} style={{ position: "absolute", left: 70, right: 70, top: 360 }}>
			<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
				{[[fala.num, fala.rotulo], [fala.num2, fala.rotulo2]].filter(([v]) => v).map(([v, rt], j) => (
					<div key={j} style={{ ...vidro, borderRadius: 30, padding: 30, opacity: interpolate(f, [4 + j * 10, 12 + j * 10], [0, 1], cl) }}>
						<div style={{ fontFamily: INT, fontSize: 28, color: "rgba(255,255,255,.7)" }}>{rt}</div>
						<div style={{ fontFamily: INT, fontWeight: 800, fontSize: 120, color: "#fff", letterSpacing: "-0.03em" }}>{v}</div><div style={{ height: 8, borderRadius: 4, background: DEG, width: "60%" }} /></div>))}
			</div>
			<svg width={W - 220} height={260} style={{ marginTop: 30 }}><path d="M0 230 C 160 220, 220 120, 380 140 S 620 40, 860 20" fill="none" stroke="url(#gs)" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
				<defs><linearGradient id="gs"><stop offset="0" stopColor="#A78BFA" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs></svg>
			<div style={{ marginTop: 20 }}><Texto p={p} tam={50} /></div>
		</Janela>;
	} else if (fala.tipo === "compara") {
		corpo = <div style={{ position: "absolute", left: 70, right: 70, top: 340, display: "flex", flexDirection: "column", gap: 34 }}>
			{[[fala.rotulo ?? "Antes", fala.a, fala.foto], [fala.rotulo2 ?? "Depois", fala.b, fala.fotoB]].map(([rt, v, ft], j) => {
				const kk = mola(f, j * 9, { damping: 20 }); const liga = interpolate(f, [16 + j * 9, 22 + j * 9], [0, 1], cl);
				return <div key={j} style={{ ...vidro, padding: "30px 36px", display: "flex", alignItems: "center", gap: 30, opacity: kk, transform: `translateX(${(1 - kk) * (j ? 200 : -200)}px)` }}>
					{ft && <Img src={foto(r, String(ft))} style={{ width: 170, height: 170, objectFit: "contain" }} />}
					<div style={{ flex: 1, fontFamily: INT, color: "#fff" }}><div style={{ fontSize: 30, opacity: 0.7 }}>{rt}</div><div style={{ fontWeight: 800, fontSize: 60 }}>{v}</div></div>
					<div style={{ width: 130, height: 72, borderRadius: 999, background: liga > 0.5 ? "#28C840" : "rgba(255,255,255,.2)", position: "relative" }}><i style={{ position: "absolute", top: 6, left: 6 + liga * 58, width: 60, height: 60, borderRadius: "50%", background: "#fff", display: "block" }} /></div>
				</div>;
			})}
			<div style={{ marginTop: 20 }}><Texto p={p} tam={56} /></div>
		</div>;
	} else {
		const temFoto = !!fala.foto;
		corpo = <>
			{(fala.tipo === "titulo" || fala.tipo === "pergunta") && <Notif txt={fala.tipo === "pergunta" ? "Enquete: responda nos comentários" : `${(fala.destaque?.[0] ?? "novidade").toUpperCase()} · leia agora`} k={mola(f, 2, { damping: 18 })} y={140} />}
			{temFoto && <Janela titulo={fala.foto!} k={k} style={{ position: "absolute", left: 110, right: 110, top: 360 }}><Img src={foto(r, fala.foto!)} style={{ width: "100%", height: 480, objectFit: "contain" }} /></Janela>}
			<Janela titulo="notas.md" k={mola(f, 4, { damping: 20 })} style={{ position: "absolute", left: 70, right: 70, top: temFoto ? 1040 : 620 }}><Texto p={p} tam={temFoto ? Math.min(tam, 78) : tam} /></Janela>
		</>;
	}
	return <AbsoluteFill style={{ opacity: sai }}>
		{corpo}
		{fala.fonte && fala.tipo !== "cta" && <div style={{ position: "absolute", left: 80, bottom: 150, fontFamily: INT, fontSize: 28, color: "rgba(255,255,255,.65)" }}>Fonte: {fala.fonte}</div>}
	</AbsoluteFill>;
};

export const S110: Estilo = { nome: "Interface SaaS (vidro)", cor: "#0F0C29", Fundo, Cena, sobra: 4 };
