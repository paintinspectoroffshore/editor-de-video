// Estilo Mostruário: vitrine que troca de linguagem visual a cada fala (13 estilos num vídeo só). Tempo absoluto + âncoras por palavra.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { cl, Ctx, EstLeg, fazCtx, FPS, Legenda, mix, Palavra, prog, pulo, sai, useT } from "./base";
import { MesaFinal, MesaPizzarias } from "./Mesa";
import { Controle } from "./Controle";
import { Cinema, Particulas, PopArt, Sketch, Tipo } from "./cenasA";
import { Colagem, Doc, Metro, Mural, Neon, Pixel, Planta } from "./cenasB";

export type RoteiroM = { base: string; cenas: { duracao: number; blocos: any[] }[]; narracao?: string; palavras?: Palavra[]; trilha?: string; volumeTrilha?: number };

const PAPEL: React.CSSProperties = { background: "#fbfaf5", borderRadius: 18, padding: "16px 32px", boxShadow: "0 14px 34px #1a1c2c44" };
const L: Record<string, EstLeg> = {
	mesa: { fonte: "Inter", peso: 800, tam: 58, cor: "#1a1c2c", fraca: "#a9acbd", alta: "#2b55e6", caixa: PAPEL },
	cine: { fonte: "Montserrat", peso: 900, tam: 72, cor: "#fff", fraca: "#ffffff99", alta: "#ffd23f", sombra: "0 4px 20px #000", caps: true, max: 18 },
	roxo: { fonte: "Montserrat", peso: 900, tam: 64, cor: "#fdf9fc", fraca: "#b09cb8", alta: "#fff", sombra: "0 3px 12px #0008" },
	sk: { fonte: "'Patrick Hand'", peso: 400, tam: 70, cor: "#1b1a1d", fraca: "#b3aea2", caixa: { background: "#faf7eeee", padding: "4px 30px", borderBottom: "8px solid #ffc72e" }, y: 1625 },
	hq: { fonte: "Bangers", peso: 400, tam: 76, cor: "#14101c", fraca: "#9a8f6a", alta: "#e0402f", caixa: { background: "#fffdf4", border: "7px solid #14101c", padding: "14px 30px", boxShadow: "9px 10px 0 #14101c" }, y: 1430 },
	part: { fonte: "Inter", peso: 600, tam: 54, cor: "#eaf2ff", fraca: "#64708f", sombra: "0 0 24px #4a7bff", y: 1480 },
	tipo: { fonte: "Inter", peso: 800, tam: 52, cor: "#fff", caixa: { background: "#111", padding: "14px 28px" }, y: 1470 },
	metro: { fonte: "Inter", peso: 800, tam: 56, cor: "#fff", fraca: "#8d93a3", alta: "#ffe9a8", caixa: { background: "#0e1014ee", padding: "16px 30px", borderRadius: 14, borderLeft: "14px solid #e2231a" }, y: 1490 },
	mural: { fonte: "Inter", peso: 800, tam: 60, cor: "#fff", fraca: "#8c84a3", alta: "#ffd23f", sombra: "0 4px 24px #000" },
	planta: { fonte: "'JetBrains Mono'", peso: 700, tam: 48, cor: "#fff", fraca: "#8fb0e8", caixa: { background: "#0d3474", border: "3px solid #eaf2ff", padding: "14px 26px" }, y: 1580 },
	neon: { fonte: "Inter", peso: 800, tam: 56, cor: "#fff", fraca: "#6b6068", sombra: "0 0 22px #ff3d9a", y: 1490 },
	col: { fonte: "'Special Elite'", peso: 400, tam: 60, cor: "#111", fraca: "#9c937f", caixa: { background: "#fffdf4", padding: "18px 30px 10px", boxShadow: "6px 10px 8px #0006", transform: "rotate(-1.2deg)" }, y: 1440 },
	doc: { fonte: "Fraunces", italico: true, peso: 600, tam: 64, cor: "#f6efe2", fraca: "#6b6457", sombra: "0 3px 14px #000", y: 1400 },
};
// faixas: [cena inicial, cena final, componente, estilo de legenda, nome do estilo, número]
const FX: { a: number; b: number; C: React.FC<{ x: Ctx }>; l?: string; n: string; claro?: boolean }[] = [
	{ a: 0, b: 2, C: MesaPizzarias, l: "mesa", n: "Voo sobre a mesa 3D", claro: true },
	{ a: 3, b: 3, C: Controle, l: "roxo", n: "Objeto 3D gamer" },
	{ a: 4, b: 4, C: Sketch, l: "sk", n: "Anotação desenhada", claro: true },
	{ a: 5, b: 5, C: PopArt, l: "hq", n: "Quadrinho pop-art", claro: true },
	{ a: 6, b: 6, C: Particulas, l: "part", n: "Partículas" },
	{ a: 7, b: 7, C: Tipo, l: "tipo", n: "Tipografia relâmpago" },
	{ a: 8, b: 9, C: Metro, l: "metro", n: "Mapa de metrô" },
	{ a: 10, b: 10, C: Pixel, n: "Jogo pixel" },
	{ a: 11, b: 11, C: Mural, l: "mural", n: "" },
	{ a: 12, b: 12, C: Planta, l: "planta", n: "Planta técnica" },
	{ a: 13, b: 13, C: Neon, l: "neon", n: "Letreiro neon" },
	{ a: 14, b: 14, C: Colagem, l: "col", n: "Colagem de papel", claro: true },
	{ a: 15, b: 15, C: Doc, l: "doc", n: "Documentário" },
	{ a: 16, b: 17, C: MesaFinal, l: "mesa", n: "", claro: true },
];
const NUM: Record<string, number> = {}; { let k = 0; for (const f of FX) if (f.n) { NUM[f.n] = ++k; if (k === 1) k++; } } // o nº 2 é o cinema, dentro da faixa 1

const Selo: React.FC<{ n: number; nome: string; t: number }> = ({ n, nome, t }) => {
	const T = useT(), u = prog(T, t + 0.12, 0.35, pulo);
	return <div style={{ position: "absolute", left: 60, top: 140, transform: `translateX(${mix(-700, 0, u)}px)`, display: "flex", alignItems: "center", background: "#0d0d12", borderRadius: 40, padding: "8px 26px 8px 8px", gap: 16, boxShadow: "0 8px 22px #0006", zIndex: 60 }}><div style={{ background: "#ffd23f", color: "#0d0d12", borderRadius: 30, padding: "6px 18px", fontFamily: "Inter", fontWeight: 900, fontSize: 28 }}>ESTILO {String(n).padStart(2, "0")}</div><div style={{ color: "#fff", fontFamily: "Inter", fontWeight: 700, fontSize: 30 }}>{nome}</div></div>;
};

export const VideoMostruario: React.FC<RoteiroM> = (r) => {
	const T = useT(), { durationInFrames: dur } = useVideoConfig();
	const x = useMemo(() => fazCtx(r.cenas.map((c) => c.duracao), r.palavras ?? [], r.base), [r]);
	const p = x.p;
	if (!r.palavras) return null;
	const ci = p(1, "mostrando", -0.1), cf = x.fim[1], naCine = T >= ci - 0.02 && T < cf + 0.02;
	const fk = FX.findIndex((f) => T < x.fim[f.b]), f = FX[fk < 0 ? FX.length - 1 : fk], ini = x.ini[f.a];
	let cena = x.fim.findIndex((v) => T < v); if (cena < 0) cena = x.fim.length - 1;
	const z = f.a ? mix(1.1, 1, prog(T, ini, 0.3, sai)) : 1, fl = f.a ? 0.45 * (1 - prog(T, ini, 0.16)) : 0;
	const pz = p(17, "pode", -0.05);
	const sons = useMemo(() => {
		const s: [number, string, number][] = [];
		FX.slice(1).forEach((g) => s.push([x.ini[g.a] - 0.12, "whoosh.wav", 0.16]));
		const S = (t: number, a: string, v = 0.14) => s.push([t, a, v]);
		S(0, "impacto.mp3", 0.12); S(p(0, "faz", -0.3), "whoosh.wav", 0.1); S(p(0, "mas", -0.2), "whoosh.wav", 0.1); S(p(1, "outra"), "pop.wav"); S(p(1, "aparece"), "notificacao.mp3", 0.1); S(ci - 0.35, "whoosh-cine.mp3", 0.14);
		["derretendo", "massa", "clientes"].forEach((w) => S(p(1, w, -0.2), "whoosh.wav", 0.07)); S(x.ini[2], "whoosh.wav", 0.12);
		for (let k = 0; k < 10; k++) S(p(2, "receber") + 0.24 + k * 0.12, "tick.wav", 0.13); S(p(2, "pedidos"), "moedas.mp3", 0.1);
		S(x.ini[3] + 0.4, "click.wav", 0.2); S(p(3, "desejo"), "click.wav", 0.25); S(p(3, "desejo", 0.05), "impacto.mp3", 0.12);
		["restaurantes", "padarias", "imobiliarias", "mercados"].forEach((w) => S(p(4, w, -0.1), "pop.wav", 0.14)); S(p(4, "qualquer"), "carimbo.wav", 0.14);
		S(p(5, "atender"), "pop.wav"); S(p(5, "concorrentes", -0.3), "impacto.mp3", 0.14); S(p(5, "conquistando"), "notificacao.mp3", 0.13); S(p(5, "novos"), "moeda-game.mp3", 0.12); S(p(5, "clientes", 0, 1), "moeda-game.mp3", 0.12); S(p(5, "pela"), "moedas.mp3", 0.1);
		["videos", "inteligencia", "criatividade", "estrategias", "valorizar"].forEach((w) => S(p(6, w, -0.3), "whoosh-cine.mp3", 0.08));
		["sem", "contratar", "ou", "investir"].forEach((w) => S(p(7, w, -0.06), "impacto.mp3", 0.12)); S(p(7, "produtora", 0.12), "carimbo.wav", 0.18); S(p(7, "fortuna", 0.14), "carimbo.wav", 0.18);
		["mensagem", "negocio", "quantos", "resultado"].forEach((w) => S(p(8, w, -0.1), "tick.wav", 0.2)); ["proposta", "valores", "prazo"].forEach((w) => S(p(9, w, -0.1), "tick.wav", 0.2));
		S(p(10, "valores"), "moeda-game.mp3", 0.14); S(p(10, "extremamente"), "moedas.mp3", 0.14); S(p(11, "apresento"), "whoosh-cine.mp3", 0.12); S(p(11, "referencia", -0.2), "pop.wav", 0.18); S(p(11, "podemos"), "notificacao.mp3", 0.1);
		["criacao", "roteiro", "edicao", "producao"].forEach((w) => S(p(12, w, -0.2), "click.wav", 0.18)); ["prontos", "instagram", "whatsapp", "tiktok", "campanhas"].forEach((w) => S(p(13, w, -0.1), "click.wav", 0.22));
		["produtos", "servicos"].forEach((w) => S(p(14, w, -0.2), "carimbo.wav", 0.1)); ["despertam", "valorizam", "ajudam"].forEach((w) => S(p(14, w, -0.15), "whoosh.wav", 0.12)); ["desejo", "marca", "clientes"].forEach((w) => S(p(14, w, -0.15), "carimbo.wav", 0.12));
		S(p(15, "existe", -0.1), "impacto-trailer.mp3", 0.14); S(p(16, "fale", -0.3), "pop.wav"); S(p(16, "fale", 0.35), "notificacao.mp3", 0.1); S(p(16, "solicite", 0.45), "click.wav", 0.28);
		for (let k = 0; k < 8; k++) S(x.ini[17] + 0.25 + k * 0.1, "tick.wav", 0.14); S(pz, "impacto-trailer.mp3", 0.16);
		return s.filter((q) => q[0] >= 0);
	}, [x]);
	const C = f.C, est = naCine ? L.cine : f.l ? L[f.l] : undefined;
	return (
		<AbsoluteFill style={{ background: "#000" }}>
			<AbsoluteFill style={{ transform: `scale(${z})` }}><C key={f.a} x={x} /></AbsoluteFill>
			{naCine && <Cinema x={x} />}
			{f.l === "mesa" && !naCine && <AbsoluteFill style={{ background: "linear-gradient(transparent 70%,#3a28142e 92%)" }} />}
			{est && !(f.a === 16 && T > pz + 0.7) && <Legenda x={x} cena={cena} e={f.a === 16 && cena === 17 ? { ...est, y: 1560, tam: 50 } : est} de={f.a === 0 && cena === 1 && naCine ? ci - 0.02 : -1} ate={f.a === 0 && cena === 1 && !naCine ? ci - 0.02 : 1e9} />}
			{naCine ? <Selo key="c" n={2} nome="Cinema real" t={ci} /> : f.n ? <Selo key={f.a + (T > cf && f.a === 0 ? "b" : "")} n={NUM[f.n]} nome={f.n} t={f.a === 0 && T > cf ? cf : f.a ? ini : 0.2} /> : null}
			{f.a === 16 && T > pz && <div style={{ position: "absolute", left: 0, right: 0, top: 150, margin: "0 90px", padding: "26px 0 30px", background: "#fbfaf5", borderRadius: 30, boxShadow: "0 18px 50px #1a1c2c55", textAlign: "center", fontFamily: "Inter", fontWeight: 900, lineHeight: 1.02, color: "#1a1c2c", transform: `scale(${prog(T, pz, 0.4, pulo)})` }}><div style={{ fontSize: 76 }}>O PRÓXIMO PODE SER</div><div style={{ fontSize: 178, color: "#2b55e6" }}>O SEU</div></div>}
			{f.a === 16 && T > pz + 0.75 && <div style={{ position: "absolute", left: 0, right: 0, top: 1545, display: "flex", justifyContent: "center", transform: `scale(${prog(T, pz + 0.75, 0.4, pulo) * (1 + 0.025 * Math.sin(T * 7))})` }}><div style={{ background: "#1fae6a", color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 64, padding: "30px 60px", borderRadius: 80, boxShadow: "0 16px 40px #0b5e4588" }}>CLIQUE NO LINK ↓</div></div>}
			{f.a > 0 && <AbsoluteFill style={{ background: "#fff", opacity: fl }} />}
			
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(v) => (r.volumeTrilha ?? 0.06) * interpolate(v, [0, 10, dur - 30, dur], [0.6, 1, 1, 0], cl)} />}
			{sons.map(([t, a, v], k) => <Sequence key={k} from={Math.round(t * FPS)} durationInFrames={60} layout="none"><Audio src={staticFile(`sfx/${a}`)} volume={v} /></Sequence>)}
		</AbsoluteFill>
	);
};
export const calcularMetadadosM: CalculateMetadataFunction<RoteiroM> = ({ props }) => ({ durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)) });
