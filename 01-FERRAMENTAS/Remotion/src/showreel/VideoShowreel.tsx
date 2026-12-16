// Showreel de estilos (02/12/2026): 8 linguagens fiéis às refs 08, 09, 23, 52, 59, 60, opuscar 44 (blueprint) e 70 (mesa), 1 por fala, + grade final numerada.
import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Img, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { cl, Ctx, fazCtx, FPS, mix, norm, Palavra, prog, pulo, sai, useT } from "../mostruario/base";

export type RoteiroS = { base: string; cenas: { duracao: number; blocos: any[] }[]; narracao?: string; palavras?: Palavra[]; trilha?: string; volumeTrilha?: number };
type SP = { x: Ctx; i: number };
const TC = createContext<number | null>(null);
const useTT = () => { const t = useT(); const o = useContext(TC); return o ?? t; };
const IMG = (x: Ctx, n: string) => staticFile(`${x.base}/assets/fotos/${n}.jpg`);
const MONO = "'JetBrains Mono'";
const abs = (l: number, t: number, w?: number, h?: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const pop = (L: number, t: number, d = 0.35) => prog(L, t, d, pulo);
const milhar = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// ---------- legenda karaokê por estilo ----------
type KS = { y: number; fonte?: string; tam: number; peso: number; cor: string; fut?: string; alta?: string; chave?: string[]; chaveEst?: React.CSSProperties; caixa?: React.CSSProperties; alinhar?: "center" | "left"; larg?: number; sombra?: string; caps?: boolean; esp?: number; italico?: boolean };
const Leg: React.FC<{ x: Ctx; i: number; e: KS }> = ({ x, i, e }) => {
	const T = useTT();
	const ws = x.pal.filter((w) => w.start >= x.ini[i] - 0.05 && w.start < x.fim[i] - 0.03);
	if (!ws.length || T < ws[0].start - 0.2) return null;
	const u = prog(T, ws[0].start - 0.2, 0.2, sai);
	return (
		<div style={{ position: "absolute", left: 70, right: 70, top: e.y, display: "flex", justifyContent: e.alinhar === "left" ? "flex-start" : "center", opacity: u, transform: `translateY(${(1 - u) * 16}px)`, zIndex: 40 }}>
			<div style={{ fontFamily: e.fonte ?? "Inter", fontSize: e.tam, fontWeight: e.peso, fontStyle: e.italico ? "italic" : undefined, lineHeight: 1.18, textAlign: e.alinhar ?? "center", maxWidth: e.larg ?? 940, textShadow: e.sombra, letterSpacing: e.esp, textTransform: e.caps ? "uppercase" : undefined, ...e.caixa }}>
				{ws.map((w, k) => {
					const on = T >= w.start - 0.04, ag = on && T < (ws[k + 1]?.start ?? w.end + 0.4) - 0.04, ch = e.chave?.includes(norm(w.word));
					return <React.Fragment key={k}><span style={{ color: ag && e.alta ? e.alta : on ? e.cor : e.fut ?? "transparent", ...(ch && on ? e.chaveEst : {}) }}>{w.word}</span>{k < ws.length - 1 ? " " : ""}</React.Fragment>;
				})}
			</div>
		</div>
	);
};

// ---------- sprite pixel (mascote próprio) ----------
const SPR = [
	"..kkkkkk..", ".kkkkkkkk.", ".kssssssk.", ".sesssses.", ".ssssssss.", "..ssddss..", "..rrrrrr..", ".rrrrrrrr.", "srrrrrrrrs", "s.rrrrrr.s", "..dddddd..",
];
const PERNAS = [["..dd..dd..", "..dd..dd..", ".bbb..bbb."], ["..dd.dd...", ".dd....dd.", "bbb....bbb"]];
const Pixel: React.FC<{ px: number; quadro: number; cores: Record<string, string>; voxel?: boolean }> = ({ px, quadro, cores, voxel }) => {
	const g = [...SPR, ...PERNAS[quadro % 2]];
	return (
		<div style={{ position: "relative", width: px * 10, height: px * g.length }}>
			{g.flatMap((l, y) => [...l].map((c, xx) => (c === "." ? null : <div key={`${y}-${xx}`} style={{ position: "absolute", left: xx * px, top: y * px, width: px + 0.5, height: px + 0.5, background: cores[c], boxShadow: voxel ? `inset ${-px * 0.18}px ${-px * 0.22}px 0 #0003, inset ${px * 0.12}px ${px * 0.12}px 0 #ffffff30` : undefined }} />)))}
		</div>
	);
};
const COR_MASCOTE = { k: "#2b1d14", s: "#e8b48a", e: "#1a1a1a", d: "#8a4b3a", r: "#C5725C", b: "#1b1515" };
const COR_ENTREGADOR = { k: "#2f6bff", s: "#f0c49a", e: "#1d1a2e", d: "#a35a3a", r: "#e8890c", b: "#20252b" };

// ---------- 01 · verde neon (ref 08) ----------
const Janela: React.FC<{ url: string; children: React.ReactNode; style: React.CSSProperties }> = ({ url, children, style }) => (
	<div style={{ position: "absolute", width: 640, height: 420, background: "#0d110d", border: "2px solid #2c3d2a", borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 70px #000c, 0 0 40px #4cff2a22", ...style }}>
		<div style={{ height: 44, background: "#161d15", display: "flex", alignItems: "center", gap: 9, padding: "0 16px" }}>
			{["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
			<div style={{ marginLeft: 14, flex: 1, height: 24, borderRadius: 12, background: "#0b0f0b", color: "#8fa58a", fontFamily: MONO, fontSize: 15, display: "flex", alignItems: "center", paddingLeft: 14 }}>{url}</div>
		</div>
		<div style={{ position: "relative", height: 376 }}>{children}</div>
	</div>
);
const Neon: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], z = mix(1.07, 1, prog(L, 0, 1.4, sai));
	const l1 = pop(L, 0.02, 0.3), l2 = pop(L, 0.22, 0.3), pl = pop(L, 0.45), w1 = prog(L, 0.55, 0.5, sai), w2 = prog(L, 0.75, 0.5, sai), fl = 0.5 + 0.5 * Math.sin(L * 9);
	return (
		<AbsoluteFill style={{ background: "#040704", overflow: "hidden" }}>
			<div style={{ ...abs(-900, -880, 2880, 2880), transform: `rotate(${L * 5}deg)`, background: "repeating-conic-gradient(from 0deg at 50% 50%, #57ff2c38 0deg 1.1deg, transparent 1.1deg 6deg)", WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 8%, #0008 30%, transparent 55%)" }} />
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 25% 100%, #3c8f1a99, transparent 50%), radial-gradient(ellipse at 50% 30%, #1f5a0e55, transparent 45%)" }} />
			<AbsoluteFill style={{ transform: `scale(${z})` }}>
				<div style={{ position: "absolute", left: 0, right: 0, top: 205, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 112, lineHeight: 0.96, letterSpacing: -3 }}>
					<div style={{ color: "#fff", transform: `scale(${l1})`, opacity: Math.min(1, l1 * 2) }}>SEU NEGÓCIO</div>
					<div style={{ color: "#8cff2e", textShadow: `0 0 ${24 + 16 * fl}px #6bff1f99`, transform: `scale(${l2})`, opacity: Math.min(1, l2 * 2) }}>MERECE ISSO</div>
				</div>
				<div style={{ position: "absolute", left: 0, right: 0, top: 465, display: "flex", justifyContent: "center", transform: `scale(${pl})` }}>
					<div style={{ background: "#102b08", border: "3px solid #8cff2e", borderRadius: 40, padding: "10px 30px", color: "#effff0", fontFamily: "Inter", fontWeight: 800, fontSize: 38, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 0 24px #6bff1f55" }}>
						<div style={{ width: 30, height: 22, border: "3px solid #8cff2e", borderRadius: 5 }} />Vídeo pro seu negócio
					</div>
				</div>
				<Janela url="aurora.com.br/colecao" style={{ left: 40, top: 600, transform: `translateY(${(1 - w1) * 900}px) rotate(-4deg) translateY(${Math.sin(L * 2) * 6}px)` }}>
					<Img src={IMG(x, "loja")} style={{ ...abs(0, 0, 400, 376), objectFit: "cover" }} />
					<div style={{ ...abs(0, 0, 400, 376), background: "linear-gradient(90deg,#000a,transparent 70%)" }} />
					<div style={{ ...abs(26, 190), color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 40, lineHeight: 1 }}>Coleção<br />Verão</div>
					<div style={{ ...abs(26, 296), background: "#8cff2e", color: "#0a1a05", fontFamily: "Inter", fontWeight: 800, fontSize: 22, padding: "8px 20px", borderRadius: 20 }}>Comprar agora</div>
					{["tenis", "cafe", "bolo"].map((n, k) => <div key={n} style={{ ...abs(414, 14 + k * 120, 210, 108), borderRadius: 12, overflow: "hidden", border: "1px solid #2c3d2a" }}><Img src={IMG(x, n)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>)}
				</Janela>
				<Janela url="painel.aurora.com.br" style={{ left: 400, top: 900, width: 620, transform: `translateY(${(1 - w2) * 900}px) rotate(3deg) translateY(${Math.sin(L * 2 + 1) * 6}px)` }}>
					<div style={{ ...abs(26, 20), color: "#8fa58a", fontFamily: MONO, fontSize: 18 }}>PEDIDOS HOJE</div>
					<div style={{ ...abs(26, 48), color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 64 }}>{milhar(mix(0, 128, prog(L, 0.8, 1, sai)))}</div>
					<div style={{ ...abs(26, 136), color: "#8cff2e", fontFamily: "Inter", fontWeight: 800, fontSize: 24 }}>▲ 32% na semana</div>
					{[40, 62, 48, 80, 70, 96, 120].map((h, k) => <div key={k} style={{ ...abs(300 + k * 42, 300 - h * prog(L, 0.9 + k * 0.05, 0.4, sai) * 1.8, 28, h * prog(L, 0.9 + k * 0.05, 0.4, sai) * 1.8), background: k === 6 ? "#8cff2e" : "#2f5a22", borderRadius: 6 }} />)}
				</Janela>
			</AbsoluteFill>
			<Leg x={x} i={i} e={{ y: 1375, tam: 66, peso: 900, cor: "#fff", alta: "#8cff2e", sombra: "0 4px 18px #000", esp: -1 }} />
		</AbsoluteFill>
	);
};

// ---------- 02 · sunburst sticker (ref 09) ----------
const Sunburst: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i];
	const ws = x.pal.filter((w) => w.start >= x.ini[i] - 0.05 && w.start < x.fim[i] - 0.03);
	const tw = (k: number) => (ws[k]?.start ?? x.ini[i] + k * 0.2) - x.ini[i];
	const LIN = [[0], [1, 2, 3], [4, 5], [6]];
	const card = pop(L, tw(4) - 0.1), foto = pop(L, 0.3), preco = pop(L, tw(6) + 0.05), cifra = pop(L, tw(6) + 0.18);
	return (
		<AbsoluteFill style={{ overflow: "hidden", background: "#e23a2a" }}>
			<div style={{ ...abs(-1260, -620, 3600, 3600), transform: `rotate(${L * 6}deg)`, background: "repeating-conic-gradient(from 0deg at 50% 50%, #ec4634 0deg 5deg, #d22f21 5deg 10deg)" }} />
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, transparent 40%, #8d150c66 100%)" }} />
			<div style={{ ...abs(80, 232), color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 34, letterSpacing: -1 }}>sem enrolação.</div>
			<div style={{ ...abs(752, 226), border: "2px solid #fff", color: "#fff", borderRadius: 30, padding: "4px 18px", fontFamily: MONO, fontWeight: 700, fontSize: 22 }}>● OFERTA HOJE</div>
			<div style={{ ...abs(80, 292, 940), fontFamily: "Inter", fontWeight: 900, fontSize: 122, lineHeight: 0.98, letterSpacing: -4, color: "#fff" }}>
				{LIN.map((l, a) => (
					<div key={a} style={{ display: "flex", gap: 26, alignItems: "center" }}>
						{l.map((k) => {
							const u = pop(L, tw(k) - 0.05, 0.25), w = ws[k]?.word ?? "";
							const caixa = k === 6;
							return <span key={k} style={{ display: "inline-block", transform: `scale(${u})`, transformOrigin: "left bottom", opacity: Math.min(1, u * 3), ...(caixa ? { background: "#ffd21f", color: "#1a1208", borderRadius: 14, padding: "0 16px", border: "5px solid #1a1208", boxShadow: "8px 8px 0 #1a1208" } : {}) }}>{caixa ? w.replace(/\.$/, "").toUpperCase() : w}</span>;
						})}
						{a === 3 && <div style={{ transform: `scale(${cifra}) rotate(12deg)`, background: "#ffd21f", border: "5px solid #1a1208", borderRadius: 14, padding: "4px 18px", fontSize: 54, color: "#1a1208", fontWeight: 900, boxShadow: "6px 6px 0 #1a1208", marginLeft: 8 }}>$$$</div>}
					</div>
				))}
			</div>
			<div style={{ ...abs(80, 810, 560, 132), transform: `scale(${card})`, transformOrigin: "left center", background: "#1b1d3c", border: "4px solid #ffd21f", borderRadius: 24, padding: "14px 26px", boxShadow: "0 16px 30px #6d0d0688" }}>
				<div style={{ color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 54, display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ color: "#ffd21f" }}>★</span>4,9<span style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.1 }}>2.300<br />avaliações</span></div>
				<div style={{ color: "#c9cbe6", fontFamily: MONO, fontSize: 20 }}>loja/tenis-nuvem-runner</div>
			</div>
			<div style={{ ...abs(150, 990, 600, 400), transform: `scale(${foto}) rotate(-5deg)`, background: "#fff", padding: 14, boxShadow: "0 24px 40px #5a0b0599", borderRadius: 8 }}>
				<Img src={IMG(x, "tenis")} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 4 }} />
			</div>
			<div style={{ ...abs(640, 1060, 330, 330), transform: `scale(${preco}) rotate(10deg)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
				<div style={{ position: "absolute", inset: 0, background: "#ffd21f", clipPath: "polygon(50% 0%,61% 12%,76% 6%,80% 22%,95% 24%,90% 39%,100% 50%,90% 61%,95% 76%,80% 78%,76% 94%,61% 88%,50% 100%,39% 88%,24% 94%,20% 78%,5% 76%,10% 61%,0% 50%,10% 39%,5% 24%,20% 22%,24% 6%,39% 12%)" }} />
				<div style={{ position: "relative", textAlign: "center", fontFamily: "Inter", fontWeight: 900, color: "#1a1208", lineHeight: 1 }}>
					<div style={{ fontSize: 30, textDecoration: "line-through", opacity: 0.7 }}>R$ 329</div><div style={{ fontSize: 76, letterSpacing: -3 }}>R$199</div><div style={{ fontSize: 30 }}>-40%</div>
				</div>
			</div>
			<div style={{ ...abs(80, 1440), fontFamily: "Inter", fontWeight: 900, fontSize: 110, lineHeight: 0.92, letterSpacing: -4, transform: `translateY(${(1 - prog(L, tw(6), 0.3, sai)) * 400}px)` }}>
				<span style={{ background: "#ffd21f", color: "#1a1208", padding: "0 18px", borderRadius: 12 }}>PREÇO</span><div style={{ color: "#ffd21f" }}>na cara</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------- 03 · demo de UI com cursor gigante (ref 23) ----------
const Icone: React.FC<{ k: number }> = ({ k }) => {
	const s = { fill: "none", stroke: "#222", strokeWidth: 3.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
	return (
		<svg width={64} height={64} viewBox="0 0 48 48">
			{k === 0 && <path {...s} d="M24 8c-9 0-16 6-16 14 0 4 2 8 6 10l-2 8 8-5c1 0 3 1 4 1 9 0 16-6 16-14S33 8 24 8z" />}
			{k === 1 && <g {...s}><circle cx={15} cy={15} r={6} /><circle cx={33} cy={15} r={6} /><circle cx={15} cy={33} r={6} /><rect x={27} y={27} width={12} height={12} rx={3} /></g>}
			{k === 2 && <g {...s}><rect x={8} y={11} width={32} height={29} rx={5} /><path d="M8 20h32M17 7v8M31 7v8" /><path d="M17 29l4 4 9-9" /></g>}
			{k === 3 && <g {...s}><circle cx={18} cy={17} r={6} /><path d="M7 38c1-7 6-11 11-11s10 4 11 11" /><circle cx={33} cy={19} r={5} /><path d="M31 29c5 0 9 3 10 9" /></g>}
			{k === 4 && <path {...s} d="M24 10v28M10 24h28" />}
		</svg>
	);
};
const Cursor: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const c1 = x.p(i, "mostro") - x.ini[i] + 0.05, c2 = Math.min(d - 0.35, x.p(i, "clique") - x.ini[i] + 0.05);
	const icx = 540, icy = 1135, slx = 690, sly = 745;
	const m1 = prog(L, 0.05, c1 - 0.15, sai), m2 = prog(L, c1 + 0.25, c2 - c1 - 0.35, Easing2);
	const cx = mix(mix(1150, icx, m1), slx, m2), cy = mix(mix(1750, icy, m1), sly, m2);
	const aperta = (t: number) => 1 - 0.14 * Math.sin(Math.PI * prog(L, t - 0.06, 0.16, (q) => q));
	const sc = aperta(c1) * aperta(c2), tip = pop(L, c1 + 0.02, 0.3), ok = L > c2, toast = pop(L, c2 + 0.08, 0.35);
	const cam = mix(1.18, 1.3, prog(L, 0, d, sai));
	const anel = (t: number) => { const u = prog(L, t, 0.45, sai); return u > 0 && u < 1 ? 1 - u : 0; };
	return (
		<AbsoluteFill style={{ background: "#f4f4f4", backgroundImage: "radial-gradient(#cdcdcd 2.4px, transparent 2.8px)", backgroundSize: "44px 44px", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: "55% 40%" }}>
				<div style={{ ...abs(150, 420, 780, 500), background: "#fff", borderRadius: 30, boxShadow: "0 18px 50px #0000001a", border: "1px solid #e6e6e6", padding: "30px 36px" }}>
					<div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 38, color: "#111" }}>Agenda · Clínica Sorriso</div>
					<div style={{ fontFamily: MONO, fontSize: 20, color: "#8a8a8a", marginTop: 4 }}>QUARTA, 02 DEZ</div>
					{[["09:00", "Ana Paula", 0], ["10:30", "livre", 1], ["14:00", "Marcos", 0]].map(([h, n, liv], k) => {
						const marcado = liv && ok;
						return (
							<div key={k} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 22, height: 74, borderRadius: 18, padding: "0 22px", background: marcado ? "#e6f6ea" : liv ? "#f6f6f6" : "#fafafa", border: `2px ${liv && !marcado ? "dashed #c9c9c9" : "solid " + (marcado ? "#2fb35a" : "#eee")}` }}>
								<span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#555" }}>{h}</span>
								<span style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 30, color: marcado ? "#1e7a3c" : liv ? "#9a9a9a" : "#222" }}>{marcado ? "Você ✓ marcado" : n}</span>
							</div>
						);
					})}
				</div>
				<div style={{ ...abs(170, 1060, 740, 150), background: "#fff", borderRadius: 44, boxShadow: "0 12px 40px #00000014", border: "1px solid #e4e4e4", display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 30px" }}>
					{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ width: 96, height: 96, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", background: k === 2 && L > c1 - 0.05 ? "#ececec" : "transparent" }}><Icone k={k} /></div>)}
				</div>
				<div style={{ ...abs(icx - 190, 905, 380), display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${tip})`, transformOrigin: "50% 100%", opacity: L > c2 - 0.1 ? 1 - prog(L, c2 - 0.1, 0.15) : 1 }}>
					<div style={{ background: "#2b2b2b", color: "#fff", fontFamily: "Inter", fontWeight: 500, fontSize: 40, padding: "16px 30px", borderRadius: 18, whiteSpace: "nowrap" }}>Agendar consulta</div>
					<div style={{ width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: "16px solid #2b2b2b" }} />
				</div>
				{[[c1, icx, icy], [c2, slx, sly]].map(([t, ax, ay], k) => <div key={k} style={{ ...abs(ax - 90, ay - 90, 180, 180), borderRadius: 90, border: "6px solid #2b6bff", opacity: anel(t), transform: `scale(${0.4 + (1 - anel(t)) * 0.9})` }} />)}
				<div style={{ ...abs(cx - 18, cy - 10), transform: `scale(${sc})`, transformOrigin: "0 0", filter: "drop-shadow(10px 16px 18px #0005)" }}>
					<svg width={230} height={296} viewBox="-10 -10 200 260"><path d="M0 0 L0 205 L50 158 L88 240 L128 222 L90 142 L158 142 Z" fill="#0b0b0b" stroke="#fff" strokeWidth={10} strokeLinejoin="round" /></svg>
				</div>
			</AbsoluteFill>
			<div style={{ ...abs(0, 210, 1080), display: "flex", justifyContent: "center", transform: `translateY(${(1 - toast) * -60}px)`, opacity: toast }}>
				<div style={{ background: "#fff", borderRadius: 40, padding: "18px 36px", boxShadow: "0 14px 40px #0000002a", fontFamily: "Inter", fontWeight: 800, fontSize: 40, color: "#1e7a3c" }}>✓ Consulta marcada</div>
			</div>
			<Leg x={x} i={i} e={{ y: 1590, tam: 56, peso: 700, cor: "#111", alta: "#2b6bff", esp: -1 }} />
		</AbsoluteFill>
	);
};
const Easing2 = (q: number) => (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2);

// ---------- 04 · celular 3D no escuro quente (ref 52) ----------
const Cartao: React.FC<{ x: Ctx; foto: string; hora: string; t1: string; t2: string; style: React.CSSProperties }> = ({ x, foto, hora, t1, t2, style }) => (
	<div style={{ position: "absolute", width: 440, background: "#16121ccc", border: "2px solid #BA9759", borderRadius: 24, padding: 16, display: "flex", gap: 18, alignItems: "center", boxShadow: "0 20px 50px #000a, 0 0 30px #BA975922", ...style }}>
		<Img src={IMG(x, foto)} style={{ width: 92, height: 92, borderRadius: 16, objectFit: "cover" }} />
		<div style={{ fontFamily: "Inter", lineHeight: 1.2 }}>
			<div style={{ color: "#8A8F99", fontSize: 20, fontWeight: 600 }}>◷ {hora}</div>
			<div style={{ color: "#fff", fontSize: 30, fontWeight: 700 }}>{t1}</div>
			<div style={{ color: "#d9b878", fontSize: 26, fontWeight: 700 }}>{t2}</div>
		</div>
	</div>
);
const Celular: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const ry = mix(-20, -8, prog(L, 0, d, sai)), fone = prog(L, 0, 0.6, sai), c1 = prog(L, 0.35, 0.6, sai), c2 = prog(L, 0.8, 0.6, sai), ic = pop(L, 1.0);
	const luz = 0.75 + 0.25 * Math.sin(L * 3);
	return (
		<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #2a1d10 0%, #15101a 38%, #08060D 75%)", overflow: "hidden" }}>
			<div style={{ ...abs(140, 360, 800, 900), background: "radial-gradient(ellipse, #ff9e3a40, transparent 65%)", opacity: luz, filter: "blur(30px)" }} />
			<div style={{ ...abs(305, 300, 470, 960), transform: `perspective(1800px) translateY(${(1 - fone) * 160}px) rotateY(${ry}deg) rotateX(5deg)`, opacity: fone, background: "#0a0a0c", borderRadius: 74, border: "10px solid #1c1c21", boxShadow: "0 0 0 2px #3c3a40, 0 50px 120px #000, -20px 0 60px #BA975922", overflow: "hidden" }}>
				<div style={{ position: "absolute", inset: 0, borderRadius: 62, overflow: "hidden", background: "#111015" }}>
					<div style={{ ...abs(0, 0, 450, 44), display: "flex", justifyContent: "space-between", padding: "12px 36px", color: "#fff", fontFamily: "Inter", fontWeight: 700, fontSize: 20 }}><span>12:30</span><span>●●● ▮</span></div>
					<Img src={IMG(x, "hamburguer")} style={{ ...abs(0, 50, 450, 400), objectFit: "cover" }} />
					<div style={{ ...abs(30, 470), color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 42 }}>Burger da Vila</div>
					<div style={{ ...abs(30, 524), color: "#8A8F99", fontFamily: "Inter", fontWeight: 600, fontSize: 24 }}>★ 4,8 · 25 min · entrega grátis</div>
					<div style={{ ...abs(30, 576), color: "#d9b878", fontFamily: "Inter", fontWeight: 900, fontSize: 52 }}>R$ 34,90</div>
					<div style={{ ...abs(30, 668, 390, 84), background: "linear-gradient(90deg,#d79a45,#BA9759)", borderRadius: 42, color: "#1a1208", fontFamily: "Inter", fontWeight: 800, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>Pedir agora</div>
					<div style={{ ...abs(0, 800, 450, 140), borderTop: "1px solid #2a2830", display: "flex", justifyContent: "space-around", alignItems: "center", color: "#8A8F99", fontSize: 34 }}><span>⌂</span><span>⌕</span><span>♡</span><span>☰</span></div>
				</div>
			</div>
			<Cartao x={x} foto="pizza" hora="12:31" t1="Novo pedido" t2="R$ 89,90" style={{ left: 40, top: 250, transform: `translate(${(1 - c1) * -500}px, ${Math.sin(L * 2) * 8}px) rotate(-3deg)`, opacity: c1 }} />
			<Cartao x={x} foto="cafe" hora="12:48" t1="Entregue ✓" t2="18 minutos" style={{ left: 600, top: 1010, transform: `translate(${(1 - c2) * 500}px, ${Math.sin(L * 2 + 2) * 8}px) rotate(3deg) scale(0.86)`, opacity: c2, filter: "blur(1.5px)" }} />
			<div style={{ ...abs(840, 690, 84, 84), borderRadius: 42, border: "2px solid #d5d5d5", color: "#fff", fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", background: "#1a1720", transform: `scale(${ic})` }}>✓</div>
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, #000a 100%)" }} />
			<Leg x={x} i={i} e={{ y: 1350, tam: 54, peso: 600, cor: "#fff", fut: "transparent", chave: ["elegante"], chaveEst: { fontFamily: "'Instrument Serif'", fontStyle: "italic", fontWeight: 400, fontSize: "1.25em", color: "#d8e4ff", border: "2px solid #3f74ff", background: "#3f74ff1c", padding: "0 12px", display: "inline-block", lineHeight: 1.05 } }} />
		</AbsoluteFill>
	);
};

// ---------- 05 · creme + mascote pixel + número gigante (ref 59) ----------
const Creme: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const n = 12480 * prog(L, 0.15, Math.max(0.8, d - 0.6), sai), pl = pop(L, 0.05), num = pop(L, 0.12, 0.4);
	const CARDS: [string, string, string][] = [["cafe", "Café da casa", "R$ 9,90"], ["bolo", "Bolo de pote", "R$ 14"], ["hamburguer", "Comprar", "R$ 34,90"], ["pizza", "Pizza média", "R$ 49"], ["", "★ 4,9", "2.300 notas"], ["", "+38%", "este mês"]];
	const ande = Math.min(L, d) * 120;
	return (
		<AbsoluteFill style={{ background: "#F2EFE6", overflow: "hidden" }}>
			<Leg x={x} i={i} e={{ y: 225, tam: 52, peso: 700, cor: "#342828", fut: "#cfc8bd", chave: ["gigante"], chaveEst: { fontFamily: "'Instrument Serif'", fontStyle: "italic", fontWeight: 400, fontSize: "1.3em", color: "#C5725C" }, esp: -1 }} />
			<div style={{ ...abs(0, 385, 1080), display: "flex", justifyContent: "center", transform: `scale(${pl})` }}>
				<div style={{ background: "#1d1717", color: "#F2EFE6", borderRadius: 30, padding: "8px 24px", fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2 }}><span style={{ color: "#C5725C" }}>●</span> LOJA · DIA 30 · 09:12</div>
			</div>
			<div style={{ ...abs(0, 440, 1080), textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 196, letterSpacing: -8, color: "#342828", transform: `scale(${num})` }}>{milhar(n)}</div>
			<div style={{ ...abs(0, 676, 1080), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: 8, color: "#B2ABA1" }}>VENDAS · 30 DIAS</div>
			{CARDS.map(([f, a, b], k) => {
				const u = pop(L, 0.3 + k * 0.08, 0.4), col = k % 3, lin = Math.floor(k / 3);
				return (
					<div key={k} style={{ ...abs(150 + col * 270, 780 + lin * 330, 240, 300), background: "#fffdf8", borderRadius: 20, boxShadow: "0 18px 34px #34282826", overflow: "hidden", transform: `translateY(${(1 - u) * 120}px) scale(${u}) rotate(${(hzr(k) - 0.5) * 6}deg)` }}>
						{f ? <Img src={IMG(x, f)} style={{ width: 240, height: 190, objectFit: "cover" }} /> : <div style={{ height: 190, display: "flex", alignItems: "center", justifyContent: "center", background: k === 4 ? "#CA985E" : "#342828", color: "#F2EFE6", fontFamily: "Inter", fontWeight: 900, fontSize: 62, letterSpacing: -2 }}>{a}</div>}
						<div style={{ padding: "12px 16px", fontFamily: "Inter" }}>
							{a === "Comprar" ? <div style={{ background: "#C5725C", color: "#fff", borderRadius: 12, textAlign: "center", fontWeight: 800, fontSize: 26, padding: "8px 0" }}>Comprar</div> : <div style={{ fontWeight: 800, fontSize: 24, color: "#342828" }}>{f ? a : b}</div>}
							{f && <div style={{ fontFamily: MONO, fontSize: 20, color: "#B2ABA1", marginTop: 4 }}>{b}</div>}
						</div>
					</div>
				);
			})}
			<div style={{ ...abs(60 + ande, 1440 + Math.abs(Math.sin(L * 9)) * -10) }}><Pixel px={11} quadro={Math.floor(L * 7)} cores={COR_MASCOTE} /></div>
			<div style={{ ...abs(62 + ande, 1590, 110, 18), borderRadius: "50%", background: "#34282822" }} />
		</AbsoluteFill>
	);
};
const hzr = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- 06 · traço fino, celulares flutuando (ref 60) ----------
const Fone: React.FC<{ l: number; t: number; rot: number; rotulo: string }> = ({ l, t, rot, rotulo }) => (
	<>
		<div style={{ ...abs(l - 70, 1040, 140, 22), borderRadius: "50%", background: "#0000001f", filter: "blur(8px)" }} />
		<div style={{ ...abs(l - 62, t, 124, 228), background: "#111", borderRadius: 24, border: "4px solid #2a2a2a", transform: `rotate(${rot}deg)`, boxShadow: "0 0 0 1px #000" }}>
			<svg width={116} height={220} viewBox="0 0 116 220" style={{ position: "absolute", left: 0, top: 0 }}>
				<circle cx={58} cy={80} r={12} fill="#fff" /><path d="M22 150 L48 112 L66 136 L78 122 L96 150 Z" fill="none" stroke="#fff" strokeWidth={3} />
			</svg>
		</div>
		<div style={{ ...abs(l - 150, 1072, 300), textAlign: "center", fontFamily: MONO, fontSize: 26, color: "#333", letterSpacing: 2 }}>{rotulo}</div>
	</>
);
const Traco: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const cam = mix(1, 1.1, prog(L, 0, d + 0.4, sai)), b1 = Math.sin(L * 2.4) * 12, b2 = Math.sin(L * 2.4 + 1.5) * 12;
	const mola = prog(L, 0.25, 0.9, sai), esti = 0.85 + 0.15 * Math.sin(L * 5), pct = Math.round(mix(1, 100, prog(L, 0.3, d - 0.4, sai)));
	const arco = prog(L, 0.2, 0.8, sai), bola = prog(L, 0.6, 0.9, sai), ok = pop(L, 1.35);
	const N = 26, x0 = 330, x1 = 750, xs = Array.from({ length: N }, (_, k) => mix(x0, mix(x0, x1, esti), k / (N - 1)));
	const pt = (u: number) => { const a = 1 - u; return [a * a * 230 + 2 * a * u * 540 + u * u * 850, a * a * 760 + 2 * a * u * 430 + u * u * 760]; };
	const [bx, by] = pt(bola);
	return (
		<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, #ffffff 0%, #f6f6f6 55%, #e9e9e9 100%)", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `scale(${cam})` }}>
				<svg width={1080} height={1920} style={{ position: "absolute" }}>
					{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={540} cy={1060} rx={300 + k * 260} ry={60 + k * 50} fill="none" stroke="#d6d6d6" strokeWidth={1.2} />)}
					<g stroke="#9a9a9a" strokeWidth={1.6} fill="none" opacity={0.8}><path d="M150 760 L180 480 L210 760 M160 660 L200 660 M168 580 L192 580 M180 480 L120 520 M180 480 L240 520" /><path d="M0 760 Q 300 690 540 720 T 1080 700" stroke="#cfcfcf" /></g>
					<path d="M230 760 Q 540 430 850 760" fill="none" stroke="#9a9a9a" strokeWidth={3} strokeDasharray="2 14" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${arco * 1} 1` }} opacity={0.0} />
					{Array.from({ length: 40 }, (_, k) => { const u = k / 39; if (u > arco) return null; const [px, py] = pt(u); return <circle key={k} cx={px} cy={py} r={3} fill="#9a9a9a" />; })}
					{xs.map((cx, k) => (k / N < mola ? <ellipse key={k} cx={cx} cy={930} rx={9} ry={74} fill="none" stroke="#1a1a1a" strokeWidth={2.6} /> : null))}
					{mola > 0.2 && <line x1={x0} y1={930} x2={xs[N - 1]} y2={930} stroke="#1a1a1a" strokeWidth={1.2} />}
					{bola > 0 && bola < 1 && <circle cx={bx} cy={by} r={13} fill="url(#lj)" />}
					<defs><linearGradient id="lj" x1="0" x2="1"><stop offset="0" stopColor="#ff6a00" /><stop offset="1" stopColor="#ffc400" /></linearGradient></defs>
				</svg>
				{bola > 0 && bola < 1 && <div style={{ ...abs(bx - 70, by - 64, 140), textAlign: "center", fontFamily: MONO, fontSize: 24, color: "#444" }}>pedido</div>}
				<div style={{ ...abs(0, 560, 1080), textAlign: "center", fontFamily: MONO, fontSize: 40, color: "#222", letterSpacing: 2 }}>{pct} %</div>
				<Fone l={230} t={760 + b1 - 114} rot={-6} rotulo="Paciente" />
				<Fone l={850} t={760 + b2 - 114} rot={7} rotulo="Clínica" />
				<div style={{ ...abs(690, 560 + b2, 320), textAlign: "center", transform: `scale(${ok})` }}>
					<span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, background: "linear-gradient(90deg,#ff6a00,#ffc400)", WebkitBackgroundClip: "text", color: "transparent" }}>Agendado ✓</span>
				</div>
			</AbsoluteFill>
			<Leg x={x} i={i} e={{ y: 1380, tam: 54, peso: 500, cor: "#1e1e1e", esp: -1, chave: ["traco", "fino"], chaveEst: { fontWeight: 800, background: "linear-gradient(90deg,#ff6a00,#ffc400)", WebkitBackgroundClip: "text", color: "transparent" } }} />
		</AbsoluteFill>
	);
};

// ---------- 07 · planta técnica azul (opuscar 44 blueprint) ----------
const engrenagem = (cx: number, cy: number, r: number, n: number) => {
	let s = "";
	for (let k = 0; k < n * 2; k++) { const a0 = (k / (n * 2)) * Math.PI * 2, a1 = ((k + 1) / (n * 2)) * Math.PI * 2, rr = k % 2 ? r : r + r * 0.18; s += `${k ? "L" : "M"}${cx + rr * Math.cos(a0)} ${cy + rr * Math.sin(a0)} L${cx + rr * Math.cos(a1)} ${cy + rr * Math.sin(a1)} `; }
	return s + "Z";
};
const Planta: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const dr = (t: number, dd = 0.45) => prog(L, t, dd, sai);
	const passo = (q: number) => Math.floor(q) + Easing2(Math.min(1, (q % 1) * 3));
	const a1 = passo(L * 6) * 30, a2 = -passo(L * 6) * 40;
	const cam = prog(L, 0, d + 0.3, sai), carimbo = prog(L, d - 0.65, 0.16, (q) => q);
	const linha = (t: number, dd = 0.45): React.SVGProps<SVGPathElement> => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - dr(t, dd) });
	const PECAS = ["SITE DA LOJA", "APLICATIVO", "PAINEL", "PAGAMENTO", "ENTREGA"];
	return (
		<AbsoluteFill style={{ background: "#0D1116", overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `translate(${mix(20, -30, cam)}px, ${mix(40, -40, cam)}px) scale(${mix(1.12, 1.04, cam)}) rotate(-0.6deg)` }}>
				<AbsoluteFill style={{ background: "linear-gradient(160deg,#1c3d7c 0%,#2A58A6 50%,#18336B 100%)" }} />
				<AbsoluteFill style={{ backgroundImage: "linear-gradient(#e7f0f914 1px, transparent 1px), linear-gradient(90deg,#e7f0f914 1px, transparent 1px), linear-gradient(#e7f0f924 2px, transparent 2px), linear-gradient(90deg,#e7f0f924 2px, transparent 2px)", backgroundSize: "40px 40px,40px 40px,200px 200px,200px 200px" }} />
				<AbsoluteFill style={{ background: "linear-gradient(90deg, transparent 49.6%, #ffffff22 49.8%, #0b1d4433 50.2%, transparent 50.4%), linear-gradient(transparent 49.7%, #ffffff1c 49.85%, #0b1d4430 50.1%, transparent 50.3%), radial-gradient(ellipse at 50% 50%, transparent 55%, #0a1a3f99 100%)" }} />
				<svg width={1080} height={1920} style={{ position: "absolute" }} fill="none" stroke="#E7F0F9" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
					<text x={80} y={330} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontWeight={700} fontSize={36} opacity={dr(0.05)}>FIG. 3 — SISTEMA DE PEDIDOS</text>
					<path {...linha(0.1)} d="M80 350 H700" />
					<path {...linha(0.1, 0.5)} d="M110 470 h230 v400 h-230 Z M110 550 h230 M110 630 h230 M110 710 h230 M110 790 h230" />
					{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={140} cy={510 + k * 80} r={8} opacity={dr(0.4 + k * 0.05, 0.1)} />)}
					<path {...linha(0.25)} d="M110 910 v30 M340 910 v30 M110 925 H340" strokeWidth={2} />
					<text x={170} y={970} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontSize={24} opacity={dr(0.4)}>SERVIDOR</text>
					<path {...linha(0.35)} d="M340 670 H410" />
					<g transform={`rotate(${a1} 500 660)`} opacity={dr(0.3, 0.2)}><path d={engrenagem(500, 660, 80, 12)} /><circle cx={500} cy={660} r={22} /></g>
					<g transform={`rotate(${a2} 625 560)`} opacity={dr(0.38, 0.2)}><path d={engrenagem(625, 560, 56, 9)} /><circle cx={625} cy={560} r={16} /></g>
					<path {...linha(0.5)} d="M680 560 H760 M745 548 L760 560 L745 572" />
					<path {...linha(0.45, 0.5)} d="M790 410 h200 a24 24 0 0 1 24 24 v380 a24 24 0 0 1 -24 24 h-200 a24 24 0 0 1 -24 -24 v-380 a24 24 0 0 1 24 -24 Z M766 470 H1014 M766 760 H1014" />
					<path {...linha(0.6)} d="M840 520 h150 M840 560 h110 M840 620 h150 v90 h-150 Z" strokeWidth={2} />
					<path {...linha(0.75)} d="M1014 470 L1050 380" strokeWidth={2} />
					<text x={846} y={368} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontSize={24} opacity={dr(0.85)}>ADD 01 PEDIDO</text>
					<path {...linha(0.6, 0.6)} d="M500 760 V1000 H300 M300 990 v20" strokeDasharray="10 10" opacity={0.7} />
					<path {...linha(0.5)} d="M560 1020 h460 v300 h-460 Z M560 1070 h460 M620 1020 v300" strokeWidth={2} />
					<text x={580} y={1056} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontWeight={700} fontSize={24} opacity={dr(0.6)}>LISTA DE PEÇAS</text>
					{PECAS.map((p, k) => <text key={p} x={580} y={1110 + k * 46} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontSize={22} opacity={dr(0.65 + k * 0.1, 0.12)}>{k + 1}{"    "}{p}</text>)}
					<path {...linha(0.7)} d="M560 1340 h460 v170 h-460 Z M560 1400 h460 M790 1400 v110" strokeWidth={2} />
					<text x={580} y={1382} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontWeight={700} fontSize={26} opacity={dr(0.8)}>SEU NEGÓCIO · v1.0</text>
					<text x={580} y={1450} fill="#E7F0F9" stroke="none" fontFamily="Caveat" fontSize={34} opacity={dr(0.9)}>Well Machado</text>
					<text x={810} y={1450} fill="#E7F0F9" stroke="none" fontFamily="JetBrains Mono" fontSize={20} opacity={dr(0.9)}>FOLHA 1/1</text>
				</svg>
			</AbsoluteFill>
			{carimbo > 0 && <div style={{ ...abs(150, 1080), transform: `rotate(-12deg) scale(${mix(1.8, 1, carimbo)})`, opacity: Math.min(1, carimbo * 2) * 0.92, border: "7px solid #E7F0F9", borderRadius: 14, padding: "8px 26px", color: "#E7F0F9", fontFamily: MONO, fontWeight: 700, fontSize: 64, letterSpacing: 6 }}>APROVADO</div>}
			<Leg x={x} i={i} e={{ y: 1560, fonte: MONO, tam: 42, peso: 700, cor: "#E7F0F9", fut: "#e7f0f944", caixa: { background: "#10295acc", border: "2px solid #E7F0F9", padding: "10px 22px" } }} />
		</AbsoluteFill>
	);
};

// ---------- 08 · voo sobre a mesa de apps (opuscar 70 desktop-flythrough) ----------
const PAPEL = "#fdfdfc", INK = "#20252b", MUTE = "#7f8790", ACENTO = "#e8890c", AZUL = "#2f6bff";
const PARADAS: [number, number][] = [[430, 560], [1000, 740], [430, 1360], [980, 1330]];
const Mesa: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i], d = x.fim[i] - x.ini[i];
	const sl = Math.max(0.45, (d - 0.3) / 3), saltos = [0, 1, 2].map((k) => 0.2 + k * sl);
	let px = PARADAS[0][0], py = PARADAS[0][1], hz = 0, pousos = 0;
	saltos.forEach((t, k) => { const u = prog(L, t, 0.38, (q) => q); if (u > 0) { const e = Easing2(u); px = mix(PARADAS[k][0], PARADAS[k + 1][0], e); py = mix(PARADAS[k][1], PARADAS[k + 1][1], e); hz = Math.sin(Math.PI * u) * 180; if (u >= 1) pousos = k + 1; } });
	const cx = mix(700, px, 0.85), cy = mix(1000, py, 0.85), rz = mix(-14, 10, prog(L, 0, d, (q) => q)), el = mix(56, 48, prog(L, 0, d, sai));
	const pill = (k: number) => pop(L, k === 0 ? 0.1 : saltos[k - 1] + 0.38, 0.3);
	const ROT = ["1 · SITE", "2 · APP", "3 · AGENDA", "4 · ENTREGA"];
	const card = (l: number, t: number, w: number, h: number, ch: React.ReactNode, r = 0) => <div style={{ ...abs(l, t, w, h), background: PAPEL, borderRadius: 16, transform: `rotate(${r}deg)`, boxShadow: "36px 56px 40px #3a3f4a38, 0 2px 0 #d9dde2", overflow: "hidden" }}>{ch}</div>;
	const empe = (l: number, t: number, ch: React.ReactNode, s = 1) => <div style={{ position: "absolute", left: l, top: t, transformOrigin: "50% 100%", transform: `translate(-50%,-100%) rotateX(-90deg) rotateX(${90 - el}deg) rotateZ(0deg) scale(${s})`, transformStyle: "preserve-3d" }}>{ch}</div>;
	const dot = Math.min(1, prog(L, 0, d - 0.2, (q) => q) * 1.15);
	return (
		<AbsoluteFill style={{ background: "linear-gradient(115deg,#c9a074,#ddbb92 45%,#c69a6c)", overflow: "hidden" }}>
			<AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(100deg,#00000009 0 2px,transparent 2px 11px)" }} />
			<div style={{ ...abs(-160, -40, 1400, 2000), transformStyle: "preserve-3d", transform: `perspective(2100px) translateY(-60px) rotateX(${el}deg) rotateZ(${rz}deg) translate(${700 - cx}px, ${1000 - cy}px)`, transformOrigin: "50% 50%" }}>
				<div style={{ ...abs(40, 120, 1320, 1760), background: "#e5e9ed", backgroundImage: "radial-gradient(#c8cfd7 3px, transparent 3.5px)", backgroundSize: "36px 36px", borderRadius: 26, boxShadow: "30px 50px 60px #4a3a2a40" }} />
				<div style={{ ...abs(1150, 140, 150, 150), borderRadius: 75, background: "radial-gradient(circle,#5a3a22 52%,#f3efe9 54%,#f3efe9 66%,#d9d2c7 70%)", boxShadow: "40px 60px 30px #3a2a1a40" }} />
				<div style={{ ...abs(1080, 1000, 150, 150), background: "#ffd84a", transform: "rotate(8deg)", boxShadow: "20px 30px 20px #3a3f4a30" }} />
				{card(150, 360, 560, 400, <>
					<div style={{ height: 40, background: "#eef1f4", display: "flex", gap: 8, alignItems: "center", padding: "0 14px" }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 12, height: 12, borderRadius: 6, background: "#c8cfd7" }} />)}</div>
					<Img src={IMG(x, "loja")} style={{ ...abs(0, 40, 300, 360), objectFit: "cover" }} />
					<div style={{ ...abs(320, 70), fontFamily: "Inter", fontWeight: 900, fontSize: 44, color: INK, lineHeight: 1 }}>Aurora<br />Moda</div>
					<div style={{ ...abs(320, 190), fontFamily: MONO, fontSize: 18, color: MUTE }}>NOVA COLEÇÃO</div>
					<div style={{ ...abs(320, 300), background: AZUL, color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 24, padding: "10px 22px", borderRadius: 24 }}>Comprar</div>
				</>, -3)}
				{card(860, 470, 300, 560, <>
					<Img src={IMG(x, "hamburguer")} style={{ ...abs(0, 0, 300, 250), objectFit: "cover" }} />
					<div style={{ ...abs(20, 270), fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: INK }}>Burger da Vila</div>
					<div style={{ ...abs(20, 318), fontFamily: MONO, fontSize: 18, color: MUTE }}>R$ 34,90</div>
					<div style={{ ...abs(20, 460, 260, 64), background: ACENTO, borderRadius: 32, color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>Pedir</div>
				</>, 4)}
				{card(200, 1150, 460, 400, <>
					<div style={{ ...abs(24, 20), fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: INK }}>Agenda · Dez</div>
					{Array.from({ length: 21 }, (_, k) => <div key={k} style={{ ...abs(24 + (k % 7) * 60, 90 + Math.floor(k / 7) * 90, 50, 74), borderRadius: 10, background: k === 9 && pousos >= 2 ? AZUL : "#eef1f4", color: k === 9 && pousos >= 2 ? "#fff" : MUTE, fontFamily: MONO, fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>{k + 1}</div>)}
				</>, -2)}
				<svg width={1400} height={2000} style={{ position: "absolute", left: 0, top: 0 }}>
					<path d={`M${PARADAS[0][0]} ${PARADAS[0][1]} C 700 520, 900 560, ${PARADAS[1][0]} ${PARADAS[1][1]} S 520 1100, ${PARADAS[2][0]} ${PARADAS[2][1]} S 800 1420, ${PARADAS[3][0]} ${PARADAS[3][1]}`} fill="none" stroke={AZUL} strokeWidth={10} strokeLinecap="round" strokeDasharray="0.1 26" pathLength={1000} style={{ strokeDasharray: `0.1 26`, clipPath: "none" }} opacity={0.9} mask="url(#mr)" />
					<defs><mask id="mr"><rect x={0} y={0} width={1400} height={2000 * dot} fill="#fff" /></mask></defs>
				</svg>
				<div style={{ ...abs(px - 60 - hz * 0.1, py + 6, 120 + hz * 0.2, 30), borderRadius: "50%", background: `#2a2f3a${hz > 60 ? "22" : "40"}`, filter: "blur(4px)" }} />
				<div style={{ position: "absolute", left: px, top: py, transformStyle: "preserve-3d", transform: `translateZ(${hz}px)` }}>{empe(0, 0, <Pixel px={13} quadro={hz > 5 ? 1 : 0} cores={COR_ENTREGADOR} voxel />)}</div>
				{PARADAS.map(([l, t], k) => <div key={k} style={{ position: "absolute", left: l + 120, top: t - 40, transformStyle: "preserve-3d", transform: `translateZ(${60}px)` }}>{empe(0, 0, <div style={{ background: ACENTO, color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 30, padding: "8px 20px", borderRadius: 30, whiteSpace: "nowrap", transform: `scale(${pill(k)})` }}>{ROT[k]}</div>)}</div>)}
				{empe(1000, 1560, <div style={{ width: 560, background: PAPEL, borderRadius: 10, padding: "26px 34px", display: "flex", gap: 22, boxShadow: "0 20px 30px #3a3f4a30" }}><div style={{ width: 12, background: AZUL, borderRadius: 4 }} /><div><div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: INK, lineHeight: 1 }}>SUA EMPRESA</div><div style={{ fontFamily: MONO, fontSize: 22, color: AZUL, letterSpacing: 6, marginTop: 10 }}>DO PEDIDO À ENTREGA</div></div></div>)}
			</div>
			<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 60%, #5a3a1a33 100%)" }} />
			<Leg x={x} i={i} e={{ y: 1540, tam: 54, peso: 800, cor: INK, caixa: { background: "#fdfdfcee", borderRadius: 18, padding: "12px 30px", boxShadow: "0 10px 30px #3a2a1a30" } }} />
		</AbsoluteFill>
	);
};

// ---------- grade final ----------
const CENAS: React.FC<SP>[] = [Neon, Sunburst, Cursor, Celular, Creme, Traco, Planta, Mesa];
const NOMES = ["Neon de impacto", "Oferta explosiva", "Demo com cursor", "App elegante", "Números + mascote", "Traço fino", "Planta técnica", "Tour na mesa"];
const Final: React.FC<SP> = ({ x, i }) => {
	const T = useTT(), L = T - x.ini[i];
	const te = x.p(i, "escolhe") - x.ini[i], tn = x.p(i, "numero") - x.ini[i], tdm = x.p(i, "direct") - x.ini[i], tf = x.p(i, "faco") - x.ini[i];
	const s = 230 / 1080, foco = L > tn ? Math.floor((L - tn) * 7) % 8 : -1;
	return (
		<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1b1b26, #0b0b10 70%)", overflow: "hidden" }}>
			<div style={{ ...abs(0, 120, 1080), textAlign: "center", fontFamily: "Inter", fontWeight: 900, lineHeight: 0.92, letterSpacing: -3 }}>
				<div style={{ fontSize: 84, color: "#fff", transform: `scale(${pop(L, te - 0.05)})` }}>ESCOLHE O</div>
				<div style={{ fontSize: 170, color: "#ffd23f", transform: `scale(${pop(L, tn - 0.05)})`, textShadow: "0 0 40px #ffd23f55" }}>NÚMERO</div>
			</div>
			{CENAS.map((C, k) => {
				const col = k % 4, lin = Math.floor(k / 4), u = pop(L, 0.05 + k * 0.05, 0.4), on = foco === k;
				return (
					<div key={k} style={{ ...abs(50 + col * 250, 470 + lin * 450, 230, 409), borderRadius: 18, overflow: "hidden", border: `4px solid ${on ? "#ffd23f" : "#ffffff26"}`, transform: `scale(${u * (on ? 1.06 : 1)})`, boxShadow: on ? "0 0 40px #ffd23f88" : "0 14px 30px #0008", zIndex: on ? 2 : 1 }}>
						<div style={{ width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: "0 0" }}><TC.Provider value={x.ini[k] + 1.1 + ((L * 0.6) % 0.9)}><C x={x} i={k} /></TC.Provider></div>
						<div style={{ ...abs(10, 10, 58, 58), borderRadius: 29, background: "#ffd23f", color: "#111", fontFamily: "Inter", fontWeight: 900, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px #0006" }}>{k + 1}</div>
						<div style={{ ...abs(0, 355, 222), textAlign: "center" }}><span style={{ background: "#0d0d12dd", color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 20, padding: "4px 10px", borderRadius: 10 }}>{NOMES[k]}</span></div>
					</div>
				);
			})}
			<div style={{ ...abs(0, 1405, 1080), display: "flex", justifyContent: "center", transform: `scale(${pop(L, tdm - 0.15)})` }}>
				<div style={{ background: "#fff", borderRadius: 60, padding: "20px 40px", display: "flex", alignItems: "center", gap: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 46, color: "#111", boxShadow: "0 14px 40px #0008" }}>
					<svg width={48} height={48} viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" fill="none" stroke="#111" strokeWidth={2.4} strokeLinejoin="round" /></svg>Chama no direct · @well.free
				</div>
			</div>
			<div style={{ ...abs(0, 1545, 1080), textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: "#fff", letterSpacing: -2, transform: `scale(${pop(L, tf - 0.1)})` }}>e eu faço <span style={{ color: "#ffd23f" }}>o seu.</span></div>
		</AbsoluteFill>
	);
};

// ---------- montagem, transições e som ----------
const TODAS: React.FC<SP>[] = [...CENAS, Final];
type Tr = "whipL" | "zoom" | "whipU" | "circ" | "slap" | "zoomOut";
const TRANS: Tr[] = ["whipL", "whipL", "zoom", "whipU", "circ", "whipL", "slap", "zoomOut", "zoom"];
const Selo: React.FC<{ n: number; nome: string; t: number }> = ({ n, nome, t }) => {
	const T = useT(), u = prog(T, t + 0.08, 0.35, pulo);
	return <div style={{ position: "absolute", left: 50, top: 92, transform: `translateX(${mix(-700, 0, u)}px)`, display: "flex", alignItems: "center", background: "#0d0d12", borderRadius: 40, padding: "7px 24px 7px 7px", gap: 14, boxShadow: "0 8px 22px #0006", zIndex: 60 }}><div style={{ background: "#ffd23f", color: "#0d0d12", borderRadius: 30, padding: "5px 16px", fontFamily: "Inter", fontWeight: 900, fontSize: 26 }}>ESTILO {String(n).padStart(2, "0")}</div><div style={{ color: "#fff", fontFamily: "Inter", fontWeight: 700, fontSize: 28 }}>{nome}</div></div>;
};
export const VideoShowreel: React.FC<RoteiroS> = (r) => {
	const T = useT(), { durationInFrames: dur } = useVideoConfig();
	const x = useMemo(() => fazCtx(r.cenas.map((c) => c.duracao), r.palavras ?? [], r.base), [r]);
	const sons = useMemo(() => {
		const s: [number, string, number][] = [];
		const S = (t: number, a: string, v = 0.14) => s.push([t, a, v]);
		const p = x.p, ini = x.ini;
		for (let k = 1; k < TODAS.length; k++) S(ini[k] - 0.14, k === 7 ? "whoosh-cine.mp3" : "whoosh.wav", 0.16);
		S(0, "impacto.mp3", 0.14); S(0.25, "pop.wav", 0.12); S(0.48, "pop.wav", 0.12); S(0.6, "whoosh.wav", 0.08);
		["promocao", "cor", "forte", "preco", "cara"].forEach((w) => S(p(1, w, -0.05), "pop.wav", 0.12)); S(p(1, "cara", 0.1), "carimbo.wav", 0.16); S(p(1, "cara", 0.2), "moedas.mp3", 0.1);
		S(p(2, "mostro", 0.05), "click.wav", 0.28); S(p(2, "clique", 0.05), "click.wav", 0.28); S(p(2, "clique", 0.15), "notificacao.mp3", 0.1);
		S(ini[3] + 0.4, "notificacao.mp3", 0.12); S(ini[3] + 0.85, "pop.wav", 0.1);
		for (let k = 0; k < 9; k++) S(ini[4] + 0.2 + k * 0.11, "tick.wav", 0.13); S(ini[4] + 1.3, "moeda-game.mp3", 0.12);
		S(ini[5] + 0.3, "tick.wav", 0.14); S(ini[5] + 1.35, "pop.wav", 0.12);
		S(x.fim[6] - 0.65, "carimbo.wav", 0.22);
		const sl = Math.max(0.45, (x.fim[7] - ini[7] - 0.3) / 3); [0, 1, 2].forEach((k) => { S(ini[7] + 0.2 + k * sl, "tick.wav", 0.14); S(ini[7] + 0.58 + k * sl, "pop.wav", 0.12); });
		for (let k = 0; k < 8; k++) S(ini[8] + 0.05 + k * 0.05, "tick.wav", 0.1); S(p(8, "numero", -0.05), "impacto-trailer.mp3", 0.15); S(p(8, "direct", -0.1), "notificacao.mp3", 0.12); S(p(8, "faco", -0.05), "pop.wav", 0.14);
		return s.filter((q) => q[0] >= 0);
	}, [x]);
	if (!r.palavras) return null;
	let k = x.fim.findIndex((v) => T < v); if (k < 0) k = x.fim.length - 1;
	const C = TODAS[k], D = 0.3, u = k > 0 ? prog(T, x.ini[k], D, sai) : 1, tr = TRANS[k], bl = Math.sin(Math.PI * u) * 16;
	let ent: React.CSSProperties = {}, sai_: React.CSSProperties = {}, flash = 0;
	if (u < 1) {
		if (tr === "whipL") { ent = { transform: `translateX(${(1 - u) * 1080}px)`, filter: `blur(${bl}px)` }; sai_ = { transform: `translateX(${-u * 1080}px)`, filter: `blur(${bl}px)` }; }
		if (tr === "whipU") { ent = { transform: `translateY(${(1 - u) * 1920}px)`, filter: `blur(${bl}px)` }; sai_ = { transform: `translateY(${-u * 1920}px)`, filter: `blur(${bl}px)` }; }
		if (tr === "zoom") { ent = { transform: `scale(${mix(1.5, 1, u)})`, opacity: u }; sai_ = { transform: `scale(${1 + u * 1.6})` }; flash = Math.sin(Math.PI * u) * 0.7; }
		if (tr === "circ") { ent = { clipPath: `circle(${u * 120}% at 50% 45%)` }; }
		if (tr === "slap") { ent = { transform: `translateY(${(1 - u) * 1920}px) rotate(${(1 - u) * 9}deg)`, boxShadow: "0 -30px 60px #0008" }; }
		if (tr === "zoomOut") { ent = { transform: `scale(${mix(2.3, 1, u)})`, filter: `blur(${bl * 0.7}px)`, opacity: Math.min(1, u * 2) }; flash = Math.sin(Math.PI * u) * 0.35; }
	}
	const P = k > 0 && u < 1 ? TODAS[k - 1] : null;
	return (
		<AbsoluteFill style={{ background: "#000" }}>
			{P && <AbsoluteFill style={sai_}><P x={x} i={k - 1} /></AbsoluteFill>}
			<AbsoluteFill style={ent}><C x={x} i={k} /></AbsoluteFill>
			{flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
			{k < 8 && <Selo key={k} n={k + 1} nome={NOMES[k]} t={x.ini[k]} />}
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(v) => (r.volumeTrilha ?? 0.06) * interpolate(v, [0, 10, dur - 30, dur], [0.7, 1, 1, 0], cl)} />}
			{sons.map(([t, a, v], q) => <Sequence key={q} from={Math.round(t * FPS)} durationInFrames={60} layout="none"><Audio src={staticFile(`sfx/${a}`)} volume={v} /></Sequence>)}
		</AbsoluteFill>
	);
};
export const calcularMetadadosShowreel: CalculateMetadataFunction<RoteiroS> = ({ props }) => ({ durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)) });
