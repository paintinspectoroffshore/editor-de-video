// 114 · CONVERSA DE CHAT (tema escuro do WhatsApp: fundo #0B141A, recebida #202C33, enviada #005C4B): o Well "manda mensagem",
// o texto entra na bolha no tempo da voz, fotos chegam como imagem, o número vira cartão, a pergunta vira enquete e o público
// reage (bolha verde à direita). Cabeçalho mostra "digitando…". Bolha entra com mola (damping 18) + escala 0,9 → 1.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Estilo, FPS, Fala, GlobalProps, H, W, atual, avatar, cl, ehDestaque, foto, mola, nome, perfil, sem } from "./base";

const { fontFamily: INT } = loadFont("normal", { weights: ["400", "500", "700"], subsets: ["latin", "latin-ext"] });
const FUNDO = "#0B141A", REC = "#202C33", ENV = "#005C4B", TXT = "#E9EDEF", SUB = "#8696A0", VERDE = "#25D366", AZUL_V = "#53BDEB";
const FS = 46, CH = 25, LH = 60, LBOLHA = 820;

type Msg = { t: number; lado: "rec" | "env"; h: number; render: (agora: number) => React.ReactNode };
const hora = (i: number) => `16:${String(4 + i).padStart(2, "0")}`;

function mensagens(r: GlobalProps["r"]): Msg[] {
	const out: Msg[] = [];
	r.falas.forEach((fl: Fala, i) => {
		if (fl.foto && fl.tipo !== "cta" && fl.tipo !== "compara") out.push({ t: fl.t0, lado: "rec", h: 560, render: () =>
			<div style={{ padding: 10 }}><Img src={foto(r, fl.foto!)} style={{ width: 560, height: 500, objectFit: "contain", background: "#111B21", borderRadius: 18, display: "block" }} /></div> });
		if (fl.tipo === "cta") {
			out.push({ t: fl.t0, lado: "rec", h: 430, render: (ag) => { const seg = ag > fl.t0 + 1.2;
				return <div style={{ padding: 24, width: 640 }}>
					<div style={{ display: "flex", alignItems: "center", gap: 26 }}><Img src={avatar(r)} style={{ width: 150, height: 150, borderRadius: "50%", objectFit: "cover" }} />
						<div><div style={{ fontWeight: 700, fontSize: 52, color: TXT }}>{nome(r)}</div><div style={{ fontSize: 36, color: SUB }}>{perfil(r)} · Instagram</div></div></div>
					<div style={{ borderTop: "2px solid #2A3942", marginTop: 26, paddingTop: 22, textAlign: "center", fontSize: 44, fontWeight: 700, color: seg ? SUB : VERDE }}>{seg ? "Seguindo ✓" : "Seguir"}</div>
				</div>; } });
			return;
		}
		const linhas = Math.ceil(fl.texto.length / CH);
		const extra = fl.tipo === "numero" ? 230 : fl.tipo === "compara" ? 180 : fl.tipo === "pergunta" ? 250 : 0;
		out.push({ t: fl.t0, lado: "rec", h: 50 + linhas * LH + extra + (fl.fonte ? 50 : 0), render: (ag) => <div style={{ padding: "18px 26px 14px", maxWidth: LBOLHA }}>
			<div style={{ fontSize: FS, lineHeight: `${LH}px`, color: TXT }}>{fl.palavras.map((w, j) => { const on = w.start <= ag + 0.03; const d = ehDestaque(w.word, fl);
				return <span key={j} style={{ opacity: on ? 1 : 0, fontWeight: d ? 700 : 400, color: d ? VERDE : undefined }}>{sem(w.word)}{/[.,!?]$/.test(w.word) ? w.word.slice(-1) : ""} </span>; })}</div>
			{fl.tipo === "numero" && fl.num && <div style={{ display: "flex", gap: 20, marginTop: 16 }}>{[[fl.num, fl.rotulo], [fl.num2, fl.rotulo2]].filter(([v]) => v).map(([v, rt], j) =>
				<div key={j} style={{ flex: 1, background: "#111B21", borderRadius: 18, padding: "18px 22px", opacity: interpolate(ag - fl.t0, [0.2 + j * 0.5, 0.5 + j * 0.5], [0, 1], cl) }}>
					<div style={{ fontWeight: 700, fontSize: 96, color: j ? VERDE : TXT, lineHeight: 1 }}>{v}</div><div style={{ fontSize: 30, color: SUB }}>{rt}</div></div>)}</div>}
			{fl.tipo === "compara" && <div style={{ background: "#111B21", borderRadius: 18, padding: "16px 22px", marginTop: 14, fontSize: 38, color: TXT }}>
				<div><span style={{ color: SUB }}>{fl.rotulo ?? "Antes"}:</span> {fl.a}</div><div style={{ color: VERDE, marginTop: 6 }}><span style={{ color: SUB }}>{fl.rotulo2 ?? "Depois"}:</span> {fl.b}</div></div>}
			{fl.tipo === "pergunta" && <div style={{ marginTop: 16 }}>{["Sim 🚀", "Não 😱"].map((o, j) => { const v = interpolate(ag - fl.t0, [0.6, 1.8], [0, j ? 0.62 : 0.38], cl);
				return <div key={j} style={{ marginBottom: 18, fontSize: 38, color: TXT }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>◯ {o}</span></div>
					<div style={{ height: 10, borderRadius: 5, background: "#111B21", marginTop: 8 }}><div style={{ height: "100%", width: `${v * 100}%`, background: VERDE, borderRadius: 5 }} /></div></div>; })}</div>}
			{fl.fonte && <div style={{ fontSize: 28, color: SUB, marginTop: 8 }}>🔗 fonte: {fl.fonte}</div>}
			<div style={{ textAlign: "right", fontSize: 26, color: SUB, marginTop: 4 }}>{hora(i)}</div>
		</div> });
		if (fl.reacao) out.push({ t: Math.max(fl.t0 + 0.6, fl.t1 - 0.35), lado: "env", h: 130, render: () => <div style={{ padding: "18px 26px 12px", fontSize: FS, color: TXT }}>{fl.reacao}
			<span style={{ fontSize: 26, color: SUB, marginLeft: 18 }}>{hora(i)} <span style={{ color: AZUL_V }}>✓✓</span></span></div> });
	});
	return out;
}

const Global: React.FC<GlobalProps> = ({ r, f, agora }) => {
	const msgs = mensagens(r).filter((m) => m.t <= agora + 0.001);
	const fala = atual(r.falas, agora);
	const GAP = 22, BASE = H - 250;
	let y = BASE; const pos: number[] = [];
	for (let i = msgs.length - 1; i >= 0; i--) { y -= msgs[i].h + GAP; pos[i] = y; }
	const falando = fala.palavras.some((w) => w.start <= agora && w.end + 0.15 >= agora) && fala.tipo !== "cta";
	return <AbsoluteFill style={{ background: FUNDO, fontFamily: INT }}>
		<AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.035) 2px, transparent 2.5px)", backgroundSize: "38px 38px" }} />
		{msgs.map((m, i) => {
			const lf = (agora - m.t) * FPS;
			const k = mola(lf, 0, { damping: 18 });
			const env = m.lado === "env";
			return <div key={i} style={{ position: "absolute", top: pos[i], [env ? "right" : "left"]: 40, maxWidth: LBOLHA + 60, background: env ? ENV : REC, borderRadius: env ? "26px 6px 26px 26px" : "6px 26px 26px 26px",
				transform: `scale(${0.9 + 0.1 * k})`, transformOrigin: env ? "top right" : "top left", opacity: k, boxShadow: "0 2px 2px rgba(0,0,0,.25)" }}>{m.render(agora)}</div>;
		})}
		{/* cabeçalho */}
		<div style={{ position: "absolute", left: 0, right: 0, top: 0, background: REC, padding: "100px 34px 24px", display: "flex", alignItems: "center", gap: 22 }}>
			<span style={{ fontSize: 56, color: TXT }}>‹</span>
			<Img src={avatar(r)} style={{ width: 96, height: 96, borderRadius: "50%", objectFit: "cover" }} />
			<div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 44, color: TXT }}>{nome(r)}</div>
				<div style={{ fontSize: 32, color: falando ? VERDE : SUB }}>{falando ? `digitando${".".repeat(1 + (Math.floor(f / 8) % 3))}` : "online"}</div></div>
			<span style={{ fontSize: 44, color: TXT, letterSpacing: 20 }}>📹 📞</span>
		</div>
		{/* barra de digitar */}
		<div style={{ position: "absolute", left: 24, right: 24, bottom: 120, display: "flex", gap: 18, alignItems: "center" }}>
			<div style={{ flex: 1, background: REC, borderRadius: 999, padding: "26px 36px", fontSize: 40, color: SUB }}>😊  Mensagem</div>
			<div style={{ width: 104, height: 104, borderRadius: "50%", background: "#00A884", display: "grid", placeItems: "center", fontSize: 46 }}>🎤</div>
		</div>
		<span style={{ position: "absolute", left: W }} />
	</AbsoluteFill>;
};

export const S114: Estilo = { nome: "Conversa de chat", cor: FUNDO, Global };
