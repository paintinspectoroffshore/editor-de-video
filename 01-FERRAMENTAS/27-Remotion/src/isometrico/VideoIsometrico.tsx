// Estilo ISOMÉTRICO EDITORIAL (ref. 103 editorial-isometrico-selecao, BIBLIOTECA/LEIA.md).
// Documentário de negócios: planos que alternam ESCURO (quase preto quente, treliça de galpão no topo, piso em grade)
// e CREME (papel milimetrado claro com margens de prancheta). Legenda fixa no topo (y≈18 %), palavra a palavra:
// palavra comum cinza, palavra-chave em negrito, e uma palavra por frase com CAIXA DE SELEÇÃO AZUL (alças redondas).
// Peças: ilustração isométrica (SVG gerado: fábrica de telhado serrilhado com painéis amarelos, prédio, servidor,
// caixa, escada, moedas), foto impressa com borda branca e sombra, silhueta que vira foto, números que contam,
// citação com marca-texto, crachá de nome, nota com fita, cartão de notícia escuro, linha do tempo, rede com rotas
// amarelas que brilham, grade que enche, etiqueta com ponto amarelo e fio-guia, celular com mensagem (fim).
// Câmera: 1 movimento lento por plano (empurra/recua), troca por corte seco ou desfoque-zoom. Tudo vem do roteiro.json
// (montar.py com 00-Sistema/01-Bin/isometrico.py). Determinístico.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FORMATO } from "../dna";
import { Cena3D } from "./Cena3D";

const FPS = FORMATO.fps;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// paleta medida na ref. 103 (BIBLIOTECA/LEIA.md §6)
export const C = {
	escuro: "#0E0A06", escuroMeio: "#1B140D", trelica: "rgba(214,170,110,.13)", creme: "#FCFBF4", grade: "rgba(30,30,20,.045)",
	amarelo: "#E2B33A", amareloE: "#C8A141", laranja: "#E99000", azul: "#3F70CB", azulC: "#5B8DEF", branco: "#FFFAF6",
	cinzaE: "#6C6765", cinzaC: "#9A9A9E", preto: "#0B0B0D", papel: "#FDF9EB", marca: "rgba(226,190,90,.45)", noticia: "#0C1014",
};
export const F = { sans: "'Inter', sans-serif", mono: "'JetBrains Mono', monospace" };

export type Palavra = { word: string; start: number; end: number };
export type It = { tipo: string; t: number; ate?: number; x: number; y: number; [k: string]: any };
export type Plano = { t: number; fundo?: "escuro" | "creme"; cam?: { z?: number[]; x?: number[]; y?: number[] }; entra?: "corte" | "desfoque" | "chicote"; recua?: number; itens: It[] };
export type RoteiroI = {
	base: string; cenas: { duracao: number }[]; planos: Plano[]; narracao?: string; palavras?: Palavra[]; destaques?: string[]; selecao?: string[];
	trilha?: string; volumeTrilha?: number; sons?: { t: number; arq: string; vol?: number }[];
	// visual="quadro": fundo do PADRÃO 01 (quadro branco filmado, assets/fotos/quadro.jpg), legenda-cartão embaixo,
	// câmera que DESLIZA pelo quadro entre os planos (sem corte, sem chicote), peças entram/saem suaves, nada treme,
	// objetos 3D com contorno de caneta para contrastar com o branco. Mesmo montar.py, mesmo áudio.
	visual?: "quadro" | "quadro103"; // quadro103 (11/12/2026): fundo de quadro filmado + câmera contínua, MAS identidade 103 (fonte, legenda topo com caixa azul)
};
let QUADRO = false;
let Q103 = false; // quadro103: tipografia e legenda da ref. 103 sobre o quadro
const MARCADOR = "'LXGW Marker Gothic', 'Patrick Hand', sans-serif";
const AZUL01 = "#1f4fc4";

const eo = Easing.out(Easing.cubic), eio = Easing.inOut(Easing.sin), eo5 = Easing.out(Easing.poly(5)), eio3 = Easing.inOut(Easing.cubic);
const back = (s = 1.6) => Easing.out(Easing.back(s));
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// número que conta: "2.100+" "R$ 1,4 bi" "3x" → conta só a parte numérica, mantém prefixo/sufixo e casas decimais
const contar = (s: string, p: number) => s.replace(/(\d[\d.]*)(,\d+)?/, (_, int: string, dec?: string) => {
	const casas = dec ? dec.length - 1 : 0;
	const alvo = parseFloat(int.replace(/\./g, "") + (dec ? "." + dec.slice(1) : ""));
	const v = alvo * p;
	const [i, d] = v.toFixed(casas).split(".");
	return Number(i).toLocaleString("pt-BR") + (d ? "," + d : "");
});

// ---------------- fundos ----------------
const FundoEscuro: React.FC = () => {
	// treliça de galpão (triângulos) em 2 fileiras no topo + piso em perspectiva embaixo + brilho quente no centro
	const tri: string[] = [];
	for (const [y0, y1, passo] of [[40, 230, 150], [230, 370, 120]] as const)
		for (let x = -150; x < 1250; x += passo) tri.push(`M${x},${y1} L${x + passo / 2},${y0} L${x + passo},${y1}`);
	const piso: string[] = [];
	for (let i = -12; i <= 12; i++) piso.push(`M540,1250 L${540 + i * 260},2050`);
	for (let k = 0; k < 7; k++) { const y = 1380 + Math.pow(k / 6, 1.8) * 640; piso.push(`M-200,${y} L1280,${y}`); }
	return (
		<AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 45% at 50% 52%, ${C.escuroMeio} 0%, ${C.escuro} 70%)` }}>
			<svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
				<path d={tri.join(" ")} stroke={C.trelica} strokeWidth={2} fill="none" />
				{[40, 230, 370].map((y) => <line key={y} x1={-200} x2={1280} y1={y} y2={y} stroke={C.trelica} strokeWidth={2.4} />)}
				<path d={piso.join(" ")} stroke="rgba(214,170,110,.07)" strokeWidth={1.6} fill="none" />
			</svg>
		</AbsoluteFill>
	);
};

const FundoCreme: React.FC = () => (
	<AbsoluteFill style={{ background: C.creme }}>
		<svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
			<defs>
				<pattern id="gr" width={54} height={54} patternUnits="userSpaceOnUse"><path d="M54 0 L0 0 0 54" fill="none" stroke={C.grade} strokeWidth={1.5} /></pattern>
			</defs>
			<rect width={1080} height={1920} fill="url(#gr)" />
			{/* margens de prancheta: 2 linhas verticais + marcas de corte nos cantos */}
			{[46, 1034].map((x) => <line key={x} x1={x} x2={x} y1={0} y2={1920} stroke="rgba(30,30,20,.09)" strokeWidth={2} />)}
			{[[46, 120], [1034, 120], [46, 1800], [1034, 1800]].map(([x, y], k) => (
				<path key={k} d={`M${x - 22},${y} L${x + 22},${y} M${x},${y - 22} L${x},${y + 22}`} stroke="rgba(30,30,20,.16)" strokeWidth={2} />))}
		</svg>
		<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 65%, rgba(120,110,80,.07) 120%)" }} />
	</AbsoluteFill>
);

// ---------------- isométrico (SVG gerado) ----------------
// projeção: x → (cos30, sin30), y → (-cos30, sin30), z → (0,-1). Faces: topo claro, esquerda média, direita escura.
const K = Math.cos(Math.PI / 6);
const P = (x: number, y: number, z: number) => [(x - y) * K, (x + y) * 0.5 - z] as const;
const pts = (a: (readonly [number, number])[]) => a.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
type Tema = { topo: string; esq: string; dir: string; linha: string; acento: string };
const TEMAS: Record<string, Tema> = {
	branco: { topo: "#FFFFFF", esq: "#ECEAE4", dir: "#C9C6BE", linha: "#2A2622", acento: C.amarelo },
	escuro: { topo: "#3A3A3E", esq: "#26262A", dir: "#18181B", linha: "#0A0A0B", acento: C.amarelo },
	amarelo: { topo: "#F2CB5A", esq: "#E2B33A", dir: "#B98E23", linha: "#4A3A10", acento: "#FFF3C4" },
	azul: { topo: "#8FB2F5", esq: "#5B8DEF", dir: "#3F70CB", linha: "#132A55", acento: "#FFFFFF" },
};
// caixa isométrica com origem no canto de trás; retorna polígonos na ordem de pintura
const Bloco: React.FC<{ x: number; y: number; z?: number; a: number; b: number; h: number; t: Tema; lw?: number }> = ({ x, y, z = 0, a, b, h, t, lw = 2 }) => {
	const topo = [P(x, y, z + h), P(x + a, y, z + h), P(x + a, y + b, z + h), P(x, y + b, z + h)];
	const esq = [P(x, y + b, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x, y + b, z + h)];
	const dir = [P(x + a, y, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x + a, y, z + h)];
	return (<g stroke={t.linha} strokeWidth={lw} strokeLinejoin="round">
		<polygon points={pts(esq)} fill={t.esq} /><polygon points={pts(dir)} fill={t.dir} /><polygon points={pts(topo)} fill={t.topo} />
	</g>);
};
// janelas (grade amarela) numa face: face "esq" (plano y=y+b) ou "dir" (plano x=x+a)
const Janelas: React.FC<{ face: "esq" | "dir"; x: number; y: number; z: number; comp: number; alt: number; n: number; lin?: number; cor: string; lw?: number; fixo: number; acesas?: number }> = ({ face, x, y, z, comp, alt, n, lin = 1, cor, lw = 1.4, fixo, acesas = 1 }) => {
	const out: React.ReactNode[] = [];
	const cw = comp / n, ch = alt / lin;
	for (let i = 0; i < n; i++) for (let j = 0; j < lin; j++) {
		const u0 = i * cw + cw * 0.18, u1 = (i + 1) * cw - cw * 0.18, v0 = z + j * ch + ch * 0.2, v1 = z + (j + 1) * ch - ch * 0.2;
		const q = face === "esq" ? [P(x + u0, fixo, v0), P(x + u1, fixo, v0), P(x + u1, fixo, v1), P(x + u0, fixo, v1)]
			: [P(fixo, y + u0, v0), P(fixo, y + u1, v0), P(fixo, y + u1, v1), P(fixo, y + u0, v1)];
		const on = rnd(i * 7 + j * 13 + x) < acesas;
		out.push(<polygon key={`${i}-${j}`} points={pts(q)} fill={on ? cor : "#3A3630"} stroke="#2A2622" strokeWidth={lw} />);
	}
	return <>{out}</>;
};

const Iso: React.FC<{ b: It; a: number }> = ({ b, a }) => {
	const t = TEMAS[b.cor ?? "branco"], n = b.n ?? 6, s = 10; // s = unidade
	const cresce = (k: number, de = 0.5) => interpolate(a, [k, k + de], [0, 1], { ...cl, easing: back(1.3) });
	const g: React.ReactNode[] = [];
	let vb = [-400, -420, 800, 640];
	switch (b.forma ?? "fabrica") {
		case "fabrica": {
			// galpão de telhado serrilhado: n dentes; cada dente = água inclinada escura + faixa de painéis amarelos
			const L = n * 9 * s, W = 22 * s, H = 9 * s, d = L / n;
			const k = cresce(0);
			g.push(<Bloco key="base" x={-L / 2} y={-W / 2} a={L} b={W} h={H * k} t={t} />);
			if (k > 0.05) {
				g.push(<Janelas key="jd" face="esq" x={-L / 2} y={0} z={H * 0.25 * k} comp={L} alt={H * 0.5 * k} n={n * 2} cor={t.acento} fixo={W / 2} />);
				g.push(<Janelas key="jr" face="dir" x={0} y={-W / 2} z={H * 0.25 * k} comp={W} alt={H * 0.5 * k} n={3} cor={t.acento} fixo={L / 2} />);
			}
			for (let i = 0; i < n; i++) {
				const ki = cresce(0.25 + i * 0.06, 0.35); if (ki <= 0) continue;
				const x0 = -L / 2 + i * d, top = H + 7 * s * ki;
				const agua = [P(x0, -W / 2, H), P(x0, W / 2, H), P(x0 + d, W / 2, top), P(x0 + d, -W / 2, top)];
				const vidro = [P(x0 + d, -W / 2, top), P(x0 + d, W / 2, top), P(x0 + d, W / 2, H), P(x0 + d, -W / 2, H)];
				const lado = [P(x0, W / 2, H), P(x0 + d, W / 2, H), P(x0 + d, W / 2, top)];
				g.push(<g key={`d${i}`} stroke="#2A2622" strokeWidth={2} strokeLinejoin="round">
					<polygon points={pts(vidro)} fill={t.dir} />
					<polygon points={pts(agua)} fill="#26262A" />
					{/* painéis amarelos na água (faixa central) */}
					{Array.from({ length: 4 }, (_, j) => {
						const y0 = -W / 2 + (j + 0.15) * (W / 4), y1 = y0 + W / 4 * 0.7, f0 = 0.22, f1 = 0.78;
						const q = [P(x0 + d * f0, y0, H + (top - H) * f0), P(x0 + d * f0, y1, H + (top - H) * f0), P(x0 + d * f1, y1, H + (top - H) * f1), P(x0 + d * f1, y0, H + (top - H) * f1)];
						return <polygon key={j} points={pts(q)} fill={t.acento} strokeWidth={1.2} />;
					})}
					<polygon points={pts(lado)} fill={t.esq} />
				</g>);
			}
			// porta de doca escura na frente
			if (k > 0.6) g.push(<polygon key="porta" points={pts([P(-L * 0.08, W / 2, 0), P(L * 0.08, W / 2, 0), P(L * 0.08, W / 2, H * 0.62), P(-L * 0.08, W / 2, H * 0.62)])} fill="#1E1E22" stroke="#2A2622" strokeWidth={2} />);
			const R = (L + W) * K / 2 + 40; vb = [-R, -H - 9 * s - 90, 2 * R, (L + W) * 0.5 + H + 9 * s + 150];
			break;
		}
		case "predio": {
			// torre de escritório: andares com faixas de janelas
			const A = 16 * s, B = 16 * s, H = (b.andares ?? 8) * 6 * s, k = cresce(0, 0.7);
			g.push(<Bloco key="t" x={-A / 2} y={-B / 2} a={A} b={B} h={H * k} t={t} />);
			if (k > 0.1) {
				g.push(<Janelas key="je" face="esq" x={-A / 2} y={0} z={0} comp={A} alt={H * k} n={4} lin={Math.max(1, Math.round((b.andares ?? 8) * k))} cor={t.acento} fixo={B / 2} acesas={0.7} />);
				g.push(<Janelas key="jd" face="dir" x={0} y={-B / 2} z={0} comp={B} alt={H * k} n={4} lin={Math.max(1, Math.round((b.andares ?? 8) * k))} cor={t.acento} fixo={A / 2} acesas={0.55} />);
			}
			vb = [-(A + B) * K / 2 - 30, -H - 60, (A + B) * K + 60, H + (A + B) * 0.5 + 100];
			break;
		}
		case "servidor": {
			// rack: n gavetas empilhadas, LEDs amarelos acendendo em sequência
			const A = 14 * s, B = 20 * s, hh = 3.2 * s;
			for (let i = 0; i < n; i++) {
				const ki = cresce(i * 0.07, 0.3); if (ki <= 0) continue;
				g.push(<Bloco key={`r${i}`} x={-A / 2} y={-B / 2} z={i * hh} a={A} b={B} h={hh * ki} t={t} />);
				const led = rnd(i * 3.1 + Math.floor(a * 6)) > 0.35;
				const p = P(-A / 2 + A * 0.2, B / 2, i * hh + hh * 0.5);
				g.push(<circle key={`l${i}`} cx={p[0]} cy={p[1]} r={6} fill={led ? t.acento : "#555"} />);
				const p2 = P(-A / 2 + A * 0.4, B / 2, i * hh + hh * 0.5), p3 = P(A / 2 - A * 0.1, B / 2, i * hh + hh * 0.5);
				g.push(<line key={`f${i}`} x1={p2[0]} y1={p2[1]} x2={p3[0]} y2={p3[1]} stroke={t.linha} strokeWidth={3} strokeLinecap="round" opacity={0.5} />);
			}
			const H = n * hh; vb = [-(A + B) * K / 2 - 30, -H - 60, (A + B) * K + 60, H + (A + B) * 0.5 + 100];
			break;
		}
		case "escada": {
			// degraus subindo (mentalidade, progresso): n degraus nascem em sequência
			const A = 14 * s, B = 26 * s, hh = 5 * s;
			for (let i = 0; i < n; i++) {
				const ki = cresce(i * 0.12, 0.35); if (ki <= 0) continue;
				g.push(<Bloco key={`e${i}`} x={-n * A / 2 + i * A} y={-B / 2} a={A} b={B} h={(i + 1) * hh * ki} t={i === n - 1 ? TEMAS.amarelo : t} />);
			}
			const L = n * A, H = n * hh; vb = [-(L + B) * K / 2 - 40, -H - 80 - L * 0.25, (L + B) * K + 80, H + (L + B) * 0.5 + 120];
			break;
		}
		case "moedas": {
			// pilhas de moedas/notas (dinheiro): n pilhas de alturas diferentes
			const r = 7 * s, hh = 1.3 * s;
			for (let i = 0; i < n; i++) {
				const alt = Math.round(4 + rnd(i + 2) * 10), cx = (i - (n - 1) / 2) * 2.4 * r, cy = (i % 2) * r * 0.8;
				const ki = cresce(i * 0.08, 0.4);
				for (let j = 0; j < Math.round(alt * ki); j++) {
					const c = P(cx, cy, j * hh);
					g.push(<g key={`m${i}-${j}`}>
						<ellipse cx={c[0]} cy={c[1]} rx={r * K * 1.15} ry={r * 0.58} fill={t.dir} stroke={t.linha} strokeWidth={1.6} />
						<ellipse cx={c[0]} cy={c[1] - hh} rx={r * K * 1.15} ry={r * 0.58} fill={j === Math.round(alt * ki) - 1 ? t.topo : t.esq} stroke={t.linha} strokeWidth={1.6} />
					</g>);
				}
			}
			vb = [-n * 1.3 * r - 60, -24 * hh - 80, n * 2.6 * r + 120, 24 * hh + 200];
			break;
		}
		default: { // "caixa": cubo simples (bloco genérico, ex.: produto, dado, pacote)
			const A = (b.a ?? 16) * s, B = (b.b ?? 16) * s, H = (b.h ?? 14) * s, k = cresce(0);
			g.push(<Bloco key="c" x={-A / 2} y={-B / 2} a={A} b={B} h={H * k} t={t} />);
			vb = [-(A + B) * K / 2 - 30, -H - 40, (A + B) * K + 60, H + (A + B) * 0.5 + 80];
		}
	}
	const sombra = <ellipse cx={0} cy={vb[1] + vb[3] - 70} rx={vb[2] * 0.42} ry={36} fill={b.sombra === "clara" ? "rgba(255,240,200,.10)" : "rgba(0,0,0,.22)"} filter="blur(14px)" />;
	const h = (b.w * vb[3]) / vb[2];
	return (
		<svg width={b.w} height={h} viewBox={vb.join(" ")} style={{ overflow: "visible", display: "block" }}>
			<defs><filter id="blur14"><feGaussianBlur stdDeviation={14} /></filter></defs>
			{React.cloneElement(sombra, { filter: "url(#blur14)" })}
			{g}
		</svg>
	);
};

// silhueta genérica de pessoa (cabeça + ombros), em path relativo 0..100
const SILHUETA = "M50 14c11 0 19 9 19 21 0 9-4 16-9 20l-1 6c14 3 26 10 31 22v17H10V83c5-12 17-19 31-22l-1-6c-5-4-9-11-9-20 0-12 8-21 19-21z";

// ---------------- peças ----------------
type Pose = { dx: number; dy: number; s: number; op: number; blur: number; r: number };
const pose = (b: It, a: number): Pose => {
	if (QUADRO) {
		// chegada suave (0,7 s, ease in-out): sobe 40 px, cresce de 0,96 e aparece. "corte" = continua do plano anterior.
		const q = b.entra === "corte" ? 1 : eio3(interpolate(a, [0, 0.7], [0, 1], cl));
		return { dx: 0, dy: (1 - q) * 40, s: (0.96 + 0.04 * q) * (b.esc ?? 1), op: q, blur: 0, r: b.giro ?? 0 };
	}
	const de = b.de ?? 0.55, p = interpolate(a, [0, de], [0, 1], cl);
	let dx = 0, dy = 0, s = 1, op = 1, blur = 0, r = 0;
	switch (b.entra ?? "pousa") {
		case "pousa": { const q = eo(p); s = 1.16 - 0.16 * q; dy = (1 - q) * 120; op = Math.min(1, p * 3); break; }
		case "sobe": { const q = eo5(p); dy = (1 - q) * 520; blur = (1 - q) * 14; break; }
		case "desce": { const q = eo5(p); dy = (1 - q) * -520; blur = (1 - q) * 14; break; }
		case "esq": { const q = eo5(p); dx = (1 - q) * -900; blur = (1 - q) * 14; break; }
		case "dir": { const q = eo5(p); dx = (1 - q) * 900; blur = (1 - q) * 14; break; }
		case "cresce": { s = back(1.5)(p); op = Math.min(1, p * 4); break; }
		case "foco": { const q = eo(p); blur = (1 - q) * 22; s = 1.12 - 0.12 * q; op = Math.min(1, p * 2.5); break; }
		case "corte": break;
	}
	const v = Math.max(0, a);
	dx += (b.vx ?? 0) * v; dy += (b.vy ?? 0) * v; s *= (1 + (b.vz ?? 0.014) * v) * (b.esc ?? 1); r = (b.giro ?? 0) + (b.vr ?? 0) * v;
	// treme (medido T03: silhueta gira ±3° em degraus de 2 quadros, ~7 Hz, antes de virar foto)
	if (b.mov === "treme" && (b.vira === undefined || v + b.t < b.vira)) r += (rnd(Math.floor(v * 15)) - 0.5) * 6 * (b.amp ?? 1);
	// respira: flutua devagar (peças isoladas no escuro)
	if (b.mov === "flutua") dy += Math.sin(v * 1.6) * 8 * (b.amp ?? 1);
	return { dx, dy, s, op, blur, r };
};

const Foto: React.FC<{ src: string; w: number; h?: number; borda?: number; base: string; filtro?: string; t0?: number }> = ({ src, w, h, borda, base, filtro, t0 = 0 }) => {
	const bd = borda ?? Math.max(8, Math.round(w * 0.022));
	return (
		<div style={{ background: "#FFFFFF", padding: bd, boxShadow: "0 18px 34px rgba(0,0,0,.34), 0 3px 6px rgba(0,0,0,.18)" }}>
			{src.endsWith(".mp4")
				// vídeo real dentro da foto impressa (a ref. usa B-roll: braço robótico, equipe); começa quando a peça entra
				? <div style={{ width: w, height: h ?? Math.round(w * 0.75), overflow: "hidden", position: "relative" }}><Sequence from={Math.round(t0 * FPS)} layout="none"><OffthreadVideo muted src={staticFile(`${base}/assets/stock/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: filtro }} /></Sequence></div>
				: <Img src={staticFile(`${base}/assets/fotos/${src}`)} style={{ display: "block", width: w, height: h ?? "auto", objectFit: "cover", filter: filtro }} />}
		</div>
	);
};

const Item: React.FC<{ b: It; T: number; base: string; fundo: string }> = ({ b, T, base, fundo }) => {
	const a = T - b.t;
	if (a < 0 || (b.ate !== undefined && T > b.ate + 0.3)) return null;
	const u = b.ate !== undefined ? interpolate(T, [b.ate, b.ate + 0.28], [0, 1], { ...cl, easing: Easing.in(Easing.cubic) }) : 0;
	const sai = 1 - u * u;
	const ps = pose(b, a);
	if (u > 0 && QUADRO) { ps.dy -= u * 30; } else if (u > 0) { const para = b.saiPara ?? "cai"; if (para === "cai") ps.dy += u * 520; else if (para === "sobe") ps.dy -= u * 520; ps.blur += u * 16; }
	const escuro = !QUADRO && fundo === "escuro", tinta = escuro ? C.branco : QUADRO ? "#1f2024" : C.preto, cinza = escuro ? C.cinzaE : C.cinzaC;
	const wrap = (el: React.ReactNode, ox = 0.5, oy = 0.5) => (
		<div style={{ position: "absolute", left: b.x + ps.dx, top: b.y + ps.dy, transform: `translate(${-ox * 100}%,${-oy * 100}%) scale(${ps.s}) rotate(${ps.r}deg)`, opacity: ps.op * sai, filter: ps.blur > 0.3 ? `blur(${ps.blur}px)` : undefined, zIndex: b.z ?? 0 }}>{el}</div>);
	const fonte = b.fonte ? <div style={{ fontFamily: F.sans, fontSize: 24, color: cinza, marginTop: 14, textAlign: "left", opacity: 0.9 }}>{b.fonte}</div> : null;
	switch (b.tipo) {
		case "foto": {
			// foto impressa (borda branca + sombra). vira = instante em que a SILHUETA vira a foto (desfoque cruzado)
			const k = b.vira !== undefined ? interpolate(T, [b.vira, b.vira + 0.45], [0, 1], cl) : 1;
			const h = b.h ?? b.w;
			return wrap(<div>
				<div style={{ position: "relative", width: b.w + 2 * Math.max(8, Math.round(b.w * 0.022)) }}>
					{k < 1 && <div style={{ background: "#FFFFFF", padding: Math.max(8, Math.round(b.w * 0.022)), boxShadow: "0 18px 34px rgba(0,0,0,.34)", opacity: 1 - k * 0.999, filter: k > 0 ? `blur(${k * 16}px)` : undefined }}>
						<svg width={b.w} height={h} viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" style={{ display: "block", background: escuro ? "#FFFFFF" : "#F1F0EC" }}>
							<path d={SILHUETA} fill={escuro ? "#0B0B0D" : "#FFFFFF"} stroke={escuro ? "none" : "rgba(0,0,0,.18)"} strokeWidth={0.8} style={{ filter: escuro ? undefined : "drop-shadow(0 1px 1.5px rgba(0,0,0,.25))" }} />
						</svg>
					</div>}
					{k > 0 && b.src && <div style={{ position: k < 1 ? "absolute" : "relative", inset: 0, opacity: k, filter: k < 1 ? `blur(${(1 - k) * 16}px)` : undefined }}>
						<Foto src={b.src} w={b.w} h={b.h} base={base} filtro={b.filtro} t0={b.vira ?? b.t} />
					</div>}
				</div>
				{fonte}
			</div>);
		}
		case "iso": {
			// 3D de verdade (Cena3D + receitas3d): qualquer objeto. svg=True volta ao desenho SVG antigo.
			if (b.svg) return wrap(<Iso b={b} a={a} />);
			const args = { ...(b.args ?? {}), ...(b.n ? { n: b.n } : {}) };
			return wrap(<Cena3D glb={b.glb} preset={b.forma} args={args} receita={b.receita} modelo={b.modelo} corModelo={b.corModelo} base={base} w={b.w} h={b.h ?? Math.round(b.w * 0.8)} a={a} de={b.monta ?? 0.9} az={b.az} el={b.el} vaz={QUADRO ? 0 : b.vaz} flutua={QUADRO ? 0 : b.flutua} zoom={b.zoom} escuro={escuro} contorno={b.contorno ?? (QUADRO && !Q103)} alta={b.alta} />);
		}
		case "num": {
			// números lado a lado: traço fino em cima, número negrito grande, rótulo cinza pequeno; contam ao entrar
			const its: { v: string; lab: string }[] = b.itens;
			return wrap(<div style={{ display: "flex", gap: b.gap ?? 56, alignItems: "flex-start" }}>
				{its.map((n, i) => {
					const ai = a - i * (b.passo ?? 0.45), p = interpolate(ai, [0, b.conta ?? 0.9], [0, 1], { ...cl, easing: eo });
					if (ai < 0) return <div key={i} style={{ width: b.larg ?? 260 }} />;
					return (<div key={i} style={{ textAlign: "center", width: b.larg ?? 260, opacity: Math.min(1, ai * 5) }}>
						<div style={{ width: 90, height: 3, background: cinza, margin: "0 auto 14px", opacity: 0.6 }} />
						<div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: b.tam ?? 92, color: tinta, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{contar(n.v, p)}</div>
						<div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: (b.tam ?? 92) * 0.3, color: cinza, marginTop: 6 }}>{n.lab}</div>
					</div>);
				})}
			</div>);
		}
		case "cit": {
			// citação em papel creme: **marca-texto** amarelo, __sublinhado__; fonte embaixo
			const partes = String(b.txt).split(/(\*\*[^*]+\*\*|__[^_]+__)/g);
			const tot = b.txt.length, cps = b.cps ?? 0;
			return wrap(<div style={{ width: b.w ?? 860 }}>
				<div style={{ background: C.papel, padding: "26px 32px", boxShadow: "0 14px 30px rgba(0,0,0,.35)", fontFamily: F.sans, fontWeight: 500, fontSize: b.tam ?? 36, lineHeight: 1.38, color: "#1A1A1A" }}>
					{partes.map((s, k) => {
						if (s.startsWith("**")) { const pm = interpolate(a, [0.4 + k * 0.12, 0.8 + k * 0.12], [0, 100], cl); return <span key={k} style={{ backgroundImage: `linear-gradient(${C.marca}, ${C.marca})`, backgroundSize: `${pm}% 100%`, backgroundRepeat: "no-repeat", padding: "0 3px" }}>{s.slice(2, -2)}</span>; }
						if (s.startsWith("__")) return <span key={k} style={{ textDecoration: "underline", textDecorationThickness: 2, textUnderlineOffset: 6 }}>{s.slice(2, -2)}</span>;
						return <span key={k}>{s}</span>;
					})}
				</div>
				{fonte}
			</div>);
			void tot; void cps;
		}
		case "nome": {
			// crachá: foto quadrada com borda branca + nome em negrito com traço fino embaixo
			return wrap(<div style={{ display: "flex", alignItems: "center", gap: 30 }}>
				{b.src ? <Foto src={b.src} w={b.tf ?? 130} h={b.tf ?? 130} borda={6} base={base} /> : null}
				<div>
					<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: b.tam ?? 44, color: tinta }}>{b.txt}</div>
					<div style={{ height: 2, background: cinza, width: interpolate(a, [0.2, 0.6], [0, 100], cl) + "%", marginTop: 8, opacity: 0.7 }} />
					{b.sub && <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: (b.tam ?? 44) * 0.6, color: cinza, marginTop: 8 }}>{b.sub}</div>}
				</div>
			</div>, 0, 0.5);
		}
		case "nota": {
			// papel de recado com fita: cabeçalho mono em caixa alta + texto + número mono grande
			return wrap(<div style={{ position: "relative", width: b.w ?? 400, background: C.papel, padding: "40px 32px 30px", boxShadow: "0 16px 28px rgba(0,0,0,.4)", transform: `rotate(${b.giro2 ?? -1.5}deg)` }}>
				<div style={{ position: "absolute", top: -16, left: "50%", width: 120, height: 34, marginLeft: -60, background: "rgba(220,210,180,.8)", transform: "rotate(-2deg)" }} />
				<div style={{ fontFamily: F.mono, fontSize: 28, letterSpacing: "0.18em", color: "#555", borderBottom: "2px solid #bbb", paddingBottom: 10, marginBottom: 14 }}>{b.cab}</div>
				{b.txt && <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: b.tt ?? 40, color: "#222" }}>{b.txt}</div>}
				{b.num && <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: "#111", margin: "6px 0" }}>{contar(b.num, interpolate(a, [0.2, 1.1], [0, 1], { ...cl, easing: eo }))}</div>}
				{b.rod && <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: b.tt ?? 40, color: "#222", marginTop: 8 }}>{b.rod}</div>}
			</div>);
		}
		case "noticia": {
			// cartão de comunicado escuro (fonte de notícia): marca no topo, título branco, data sublinhada em amarelo
			return wrap(<div style={{ width: b.w ?? 760 }}>
				{b.marca && <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: "0.14em", color: escuro ? "#ddd" : "#333", marginBottom: 22 }}>{b.marca}</div>}
				<div style={{ background: C.noticia, padding: "26px 34px 30px", boxShadow: "0 22px 40px rgba(0,0,0,.45)", transform: `rotate(${b.giro2 ?? -2}deg)` }}>
					<div style={{ fontFamily: F.mono, fontSize: 20, letterSpacing: "0.12em", color: "#cfcfcf", marginBottom: 14 }}>{b.cab ?? "COMUNICADO À IMPRENSA"}</div>
					<div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: b.tam ?? 46, lineHeight: 1.22, color: "#F4F4F4" }}>{b.tit}</div>
					{b.data && <div style={{ display: "inline-block", fontFamily: F.sans, fontWeight: 500, fontSize: 26, color: "#EDEDED", marginTop: 26, borderBottom: `3px solid ${C.amarelo}`, paddingBottom: 3 }}>{b.data}</div>}
				</div>
			</div>);
		}
		case "linha": {
			// linha do tempo: eixo fino com marcas, quadrado laranja que anda até o ano, ano em negrito em cima
			const anos: (string | number)[] = b.anos, w = b.w ?? 820, n = anos.length;
			const de = b.de_i ?? 0, ate = b.ate_i ?? n - 1;
			const pos = interpolate(a, [0.2, 0.2 + (b.anda ?? 0.9)], [de, ate], { ...cl, easing: eio });
			const ix = Math.round(pos), x = (pos / Math.max(1, n - 1)) * w;
			return wrap(<div style={{ position: "relative", width: w, height: 140 }}>
				<div style={{ position: "absolute", left: 0, right: 0, top: 96, height: 3, background: tinta, opacity: 0.85, width: interpolate(a, [0, 0.4], [0, 100], cl) + "%" }} />
				{anos.map((_, i) => <div key={i} style={{ position: "absolute", left: (i / Math.max(1, n - 1)) * w - 1.5, top: 84, width: 3, height: 26, background: tinta, opacity: a > i * 0.04 ? 0.85 : 0 }} />)}
				<div style={{ position: "absolute", left: x - 13, top: 84, width: 26, height: 26, background: C.laranja, border: "2px solid #8A5200" }} />
				<div style={{ position: "absolute", left: x, top: 0, transform: "translateX(-50%)", fontFamily: F.sans, fontWeight: 800, fontSize: 64, color: tinta }}>{anos[ix]}</div>
			</div>);
		}
		case "rede": {
			// rede de pontos ligados por rotas amarelas que se desenham e brilham (mapa genérico); nós = mini-fábricas
			const nos: { x: number; y: number; lab?: string }[] = b.nos, ligas: number[][] = b.ligas ?? nos.slice(1).map((_, i) => [i, i + 1]);
			return (<div style={{ position: "absolute", left: 0, top: 0, opacity: sai }}>
				<svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
					<defs><filter id="brilho"><feGaussianBlur stdDeviation={7} /></filter></defs>
					{ligas.map(([i, j], k) => {
						const A = nos[i], B = nos[j], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - Math.abs(A.x - B.x) * 0.18;
						const d = `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`, p = interpolate(a, [0.3 + k * 0.18, 0.9 + k * 0.18], [0, 1], { ...cl, easing: eio });
						const L = Math.hypot(B.x - A.x, B.y - A.y) * 1.15;
						return <g key={k}>
							<path d={d} stroke={QUADRO && !Q103 ? AZUL01 : C.amarelo} strokeWidth={QUADRO && !Q103 ? 0 : 10} fill="none" opacity={0.55} filter="url(#brilho)" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
							<path d={d} stroke={QUADRO && !Q103 ? AZUL01 : "#E39A00"} strokeWidth={QUADRO && !Q103 ? 3.5 : 4} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} strokeLinecap="round" />
						</g>;
					})}
				</svg>
				{nos.map((n, i) => {
					const ai = a - i * 0.12; if (ai < 0 || n.lab === "-") return null;
					return <div key={i} style={{ position: "absolute", left: n.x, top: n.y, transform: `translate(-50%,-70%) scale(${back(1.8)(interpolate(ai, [0, 0.35], [0, 1], cl))})` }}>
						<Cena3D preset={b.formaNo ?? "fabrica"} args={{ n: 4 }} base={base} w={b.wno ?? 150} h={Math.round((b.wno ?? 150) * 0.8)} a={ai + 2} de={0.001} escuro={escuro} />
						{n.lab && <div style={{ position: "absolute", left: "50%", top: -64, transform: "translateX(-50%)", whiteSpace: "nowrap", background: "rgba(0,0,0,.72)", border: "3px solid #fff", color: "#fff", fontFamily: F.sans, fontWeight: 600, fontSize: 26, padding: "8px 14px" }}>{n.lab}</div>}
					</div>;
				})}
			</div>);
		}
		case "grade": {
			// grade de células que enche (1 célula = X): conta visual de quantidade
			const n = b.n ?? 100, cols = b.cols ?? 10, cel = b.cel ?? 54, ch = interpolate(a, [0.2, 0.2 + (b.enche ?? 1.6)], [0, b.cheias ?? n], { ...cl, easing: eio });
			return wrap(<div>
				<div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cel}px)`, gap: 6, padding: 10, background: escuro ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.03)" }}>
					{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: cel, height: cel, background: i < ch ? (b.cor ?? C.amarelo) : "transparent", border: `2px solid ${escuro ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.18)"}`, transform: `scale(${i < ch ? 1 : 0.92})` }} />)}
				</div>
				{b.leg && <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 26, color: tinta, marginTop: 12 }}>{b.leg}</div>}
			</div>);
		}
		case "etq": {
			// etiqueta: ponto amarelo + rótulo negrito; com guia=[x2,y2] desenha fio fino até a peça
			const p = interpolate(a, [0, 0.35], [0, 1], { ...cl, easing: eo });
			return (<div style={{ position: "absolute", left: 0, top: 0, opacity: sai }}>
				{b.guia && <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
					<line x1={b.x} y1={b.y} x2={b.x + (b.guia[0] - b.x) * p} y2={b.y + (b.guia[1] - b.y) * p} stroke={tinta} strokeWidth={2} opacity={0.75} />
				</svg>}
				<div style={{ position: "absolute", left: b.x, top: b.y, transform: `translate(${b.lado === "dir" ? "-100%" : "0"},-50%)`, display: "flex", alignItems: "center", gap: 12, opacity: Math.min(1, a * 5), whiteSpace: "nowrap" }}>
					{b.ponto !== false && <div style={{ width: 24, height: 24, background: C.amarelo, border: "2px solid #7A5A10" }} />}
					<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: b.tam ?? 34, color: tinta, textShadow: escuro ? "0 2px 6px rgba(0,0,0,.6)" : undefined }}>{b.txt}</div>
				</div>
			</div>);
		}
		case "fio": {
			// FIO QUE CHEGA E VIRA SETA (padrão 01, 09/12/2026) no traço da 103: sai de um ponto PRETO fixo, a cabeça é um ponto
			// VERMELHO que puxa a linha fina até o destino; ao chegar, fecha com ponta de seta aberta. pts: 2 (reta), 3 (curva) ou 4 pontos.
			const P: number[][] = b.pts, N = 48, cur: number[][] = [];
			for (let i = 0; i <= N; i++) {
				const t = i / N, u2 = 1 - t;
				if (P.length === 2) cur.push([P[0][0] + (P[1][0] - P[0][0]) * t, P[0][1] + (P[1][1] - P[0][1]) * t]);
				else if (P.length === 3) cur.push([u2 * u2 * P[0][0] + 2 * u2 * t * P[1][0] + t * t * P[2][0], u2 * u2 * P[0][1] + 2 * u2 * t * P[1][1] + t * t * P[2][1]]);
				else cur.push([0, 1].map((k) => u2 ** 3 * P[0][k] + 3 * u2 * u2 * t * P[1][k] + 3 * u2 * t * t * P[2][k] + t ** 3 * P[3][k]));
			}
			const L: number[] = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(cur[i][0] - cur[i - 1][0], cur[i][1] - cur[i - 1][1]));
			const pr = eio3(interpolate(a, [0, b.d ?? 1.2], [0, 1], cl)), alvo = pr * L[N];
			const pts: number[][] = [cur[0]];
			for (let i = 1; i <= N; i++) { if (L[i] <= alvo) pts.push(cur[i]); else { const f = (alvo - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); pts.push([cur[i - 1][0] + (cur[i][0] - cur[i - 1][0]) * f, cur[i - 1][1] + (cur[i][1] - cur[i - 1][1]) * f]); break; } }
			const cab = pts[pts.length - 1], tin = b.cor ?? "#1f2024";
			const ang = Math.atan2(cur[N][1] - cur[N - 3][1], cur[N][0] - cur[N - 3][0]), pa = interpolate(a, [(b.d ?? 1.2) * 0.92, (b.d ?? 1.2) + 0.18], [0, 1], cl), A = 30 * pa;
			const ponta = (s2: number) => `${cur[N][0]},${cur[N][1]} ${cur[N][0] - Math.cos(ang + s2 * 0.5) * A},${cur[N][1] - Math.sin(ang + s2 * 0.5) * A}`;
			return (<svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: sai, zIndex: b.z ?? -1 }}>
				<polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={tin} strokeWidth={b.lw ?? 3.5} strokeLinecap="round" strokeLinejoin="round" />
				{pa > 0 && <><polyline points={ponta(1)} fill="none" stroke={tin} strokeWidth={b.lw ?? 3.5} strokeLinecap="round" /><polyline points={ponta(-1)} fill="none" stroke={tin} strokeWidth={b.lw ?? 3.5} strokeLinecap="round" /></>}
				<circle cx={cur[0][0]} cy={cur[0][1]} r={9} fill="#16171a" />
				{pr < 0.999 && <circle cx={cab[0]} cy={cab[1]} r={11} fill="#d9321f" stroke="#fff" strokeWidth={2} />}
			</svg>);
		}
		case "caixa": {
			// caixa de seleção azul (alças redondas) em volta de uma região: desenha da esquerda para a direita
			return (<div style={{ position: "absolute", left: b.x - b.w / 2, top: b.y - b.h / 2, opacity: sai }}><Selecao w={b.w} h={b.h} a={a} esp={4} alca={14} /></div>);
		}
		case "marca": {
			// palavra-logotipo: caixa alta, espaçada, branca/preta, entra com foco
			return wrap(<div style={{ fontFamily: QUADRO && !Q103 ? MARCADOR : F.sans, fontWeight: QUADRO && !Q103 ? 400 : 700, fontSize: (b.tam ?? 110) * (QUADRO && !Q103 ? 1.05 : 1), letterSpacing: QUADRO && !Q103 ? "0.02em" : "0.12em", color: tinta, whiteSpace: "nowrap" }}>{b.txt}</div>);
		}
		case "gif": {
			const w = b.w, h = (w * b.gh) / b.gw, q = Math.floor(Math.max(0, a) * b.fps) % b.n, lin = Math.ceil(b.n / b.cols), bd = Math.max(8, Math.round(w * 0.022));
			return wrap(<div>
				<div style={{ background: "#fff", padding: bd, boxShadow: "0 18px 34px rgba(0,0,0,.34)" }}>
					<div style={{ position: "relative", width: w, height: h, overflow: "hidden" }}>
						<Img src={staticFile(`${base}/assets/memes/${b.src}.webp`)} style={{ position: "absolute", width: w * b.cols, height: h * lin, left: -(q % b.cols) * w, top: -Math.floor(q / b.cols) * h, maxWidth: "none" }} />
					</div>
				</div>
				{b.leg && <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 30, color: tinta, marginTop: 12, textAlign: "center" }}>{b.leg}</div>}
			</div>);
		}
		case "chat": {
			// celular com conversa (fecho "manda pra quem..."): moldura escura, balão cinza que digita, anexo opcional
			const k = Math.floor(interpolate(a, [0.3, 0.3 + String(b.txt).length / 28], [0, String(b.txt).length], cl));
			return wrap(<div style={{ width: 640, height: b.alt ?? 720, borderRadius: 70, background: "#050505", border: "4px solid #2c2c2e", boxShadow: "0 30px 60px rgba(0,0,0,.6)", padding: "70px 34px", position: "relative" }}>
				<div style={{ fontFamily: F.sans, fontSize: 22, color: "#8e8e93", textAlign: "center", marginBottom: 26 }}>{b.hora ?? "Hoje 18:03"}</div>
				<div style={{ maxWidth: 470, background: "#26262A", color: "#F2F2F7", fontFamily: F.sans, fontSize: 40, lineHeight: 1.28, padding: "20px 28px", borderRadius: 32 }}>{String(b.txt).slice(0, Math.max(1, k))}</div>
				{b.src && a > 0.4 + String(b.txt).length / 28 && <div style={{ marginTop: 30, marginLeft: "auto", width: 360, borderRadius: 26, overflow: "hidden", transform: `scale(${back(1.5)(interpolate(a - 0.4 - String(b.txt).length / 28, [0, 0.3], [0, 1], cl))})` }}>
					<Img src={staticFile(`${base}/assets/fotos/${b.src}`)} style={{ width: 360, display: "block" }} />
				</div>}
				<div style={{ position: "absolute", left: 34, right: 34, bottom: 46, height: 62, borderRadius: 31, border: "2px solid #3a3a3c", fontFamily: F.sans, fontSize: 26, color: "#6e6e73", padding: "14px 28px" }}>Mensagem</div>
			</div>);
		}
		case "cta": {
			// fecho fixo do @well.free no DNA da ref.: crachá + botão seguir com caixa de seleção azul
			const clique = a > 1.1;
			return wrap(<div style={{ display: "flex", alignItems: "center", gap: 34, background: escuro ? "rgba(255,255,255,.05)" : "#fff", padding: "34px 42px", boxShadow: "0 20px 40px rgba(0,0,0,.35)", border: escuro ? "2px solid rgba(255,255,255,.12)" : "2px solid rgba(0,0,0,.08)" }}>
				<Foto src="../avatar.png" w={150} h={150} borda={6} base={base} />
				<div>
					<div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 54, color: tinta, lineHeight: 1, whiteSpace: "nowrap" }}>Well Machado</div>
					<div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 32, color: cinza, marginTop: 10 }}>@well.free</div>
				</div>
				<div style={{ position: "relative" }}>
					<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: "#fff", background: clique ? "#2E7D4F" : C.azul, padding: "18px 28px", borderRadius: 14, transform: `scale(${clique ? 1 + 0.1 * Math.exp(-(a - 1.1) * 12) : 1})`, whiteSpace: "nowrap" }}>{clique ? "seguindo ✓" : "seguir"}</div>
					{!clique && a > 0.4 && <div style={{ position: "absolute", left: -10, top: -10, right: -10, bottom: -10 }}><Selecao a={a - 0.4} esp={4} alca={13} /></div>}
				</div>
			</div>);
		}
	}
	return null;
};

// ---------------- caixa de seleção azul (assinatura do estilo) ----------------
// medido: retângulo azul #3F70CB, traço ~3 px, alça redonda no canto sup. esq. e inf. dir. (miolo azul, anel branco).
// Desenha em ~0,25 s: alça sup. esq. aparece, linhas de cima e de baixo crescem para a direita, lado direito fecha, alça inf. dir.
const Selecao: React.FC<{ w?: number; h?: number; a: number; esp?: number; alca?: number }> = ({ w, h, a, esp = 3, alca = 11 }) => {
	const p = interpolate(a, [0, 0.26], [0, 1], { ...cl, easing: eo });
	const a1 = back(2)(interpolate(a, [0, 0.12], [0, 1], cl)), a2 = back(2)(interpolate(a, [0.2, 0.32], [0, 1], cl));
	const Al: React.FC<{ fim?: boolean; s: number }> = ({ fim, s }) => (
		<div style={{ position: "absolute", ...(fim ? { right: -alca, bottom: -alca } : { left: -alca, top: -alca }), width: 2 * alca, height: 2 * alca, borderRadius: alca, background: C.azulC, border: `${Math.max(2, alca * 0.28)}px solid #fff`, transform: `scale(${s})`, boxSizing: "border-box", boxShadow: "0 1px 3px rgba(0,0,0,.35)" }} />);
	return (
		<div style={{ position: "relative", width: w ?? "100%", height: h ?? "100%", pointerEvents: "none" }}>
			<div style={{ position: "absolute", left: 0, top: 0, width: `${p * 100}%`, height: esp, background: C.azul }} />
			<div style={{ position: "absolute", left: 0, bottom: 0, width: `${p * 100}%`, height: esp, background: C.azul }} />
			<div style={{ position: "absolute", left: 0, top: 0, width: esp, height: "100%", background: C.azul, opacity: p > 0 ? 1 : 0 }} />
			<div style={{ position: "absolute", right: 0, top: 0, width: esp, height: "100%", background: C.azul, opacity: p >= 0.98 ? 1 : 0 }} />
			<Al s={a1} />
			<Al fim s={a2} />
		</div>
	);
};

// ---------------- legenda (topo, palavra a palavra) ----------------
// medido: centro y≈18 % (345 px em 1920), Inter, ~70 px, até 2 linhas de ~20 caracteres. Palavra comum cinza peso 500;
// palavra-chave (destaques, números, nomes próprios, fim de frase) negrito branco/preto; 1 por frase com caixa azul.
const PARADAS = new Set("a o as os e de da do das dos em no na nos nas um uma uns umas que se por para pra com sem ao aos à às é foi ser são era mas ou nem como mais menos muito já só não sim isso esse essa este esta isto ele ela eles elas seu sua seus suas lhe me te nos vos meu minha the to of and in on is was for at by it its his her he she they".split(" "));
const Legenda01: React.FC<{ r: RoteiroI; T: number }> = ({ r, T }) => {
	const grupos = React.useMemo(() => {
		const g: { ini: number; fim: number; ps: Palavra[] }[] = [];
		let a: Palavra[] = [];
		const fecha = () => { if (a.length) g.push({ ini: a[0].start, fim: a[a.length - 1].end + 0.5, ps: a }); a = []; };
		(r.palavras ?? []).forEach((w) => { if (a.length && [...a, w].map((x) => x.word).join(" ").length > 27) fecha(); a.push(w); if (/[.?!:]$/.test(w.word)) fecha(); });
		fecha(); g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? 1e9))); return g;
	}, [r.palavras]);
	const dest = React.useMemo(() => new Set([...(r.destaques ?? []), ...(r.selecao ?? [])].map(norm)), [r.destaques, r.selecao]);
	const g = grupos.find((x) => T >= x.ini - 0.03 && T < x.fim - 0.03);
	if (!g) return null;
	return (
		<div style={{ position: "absolute", left: 0, width: 1080, top: 1560, display: "flex", justifyContent: "center" }}>
			<div style={{ display: "flex", alignItems: "center", gap: 24, background: "rgba(250,250,248,.92)", borderRadius: 16, padding: "20px 36px 20px 28px", boxShadow: "0 12px 34px #1a171444, inset 0 0 0 2px #ffffffcc", whiteSpace: "nowrap" }}>
				<div style={{ width: 10, height: 56, borderRadius: 6, background: AZUL01 }} />
				<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 52, letterSpacing: -1 }}>
					{g.ps.map((w, k) => <span key={k} style={{ color: T < w.start - 0.03 ? "#a3a19b" : dest.has(norm(w.word)) ? AZUL01 : "#1f2024" }}>{w.word}{k < g.ps.length - 1 ? " " : ""}</span>)}
				</div>
			</div>
		</div>
	);
};

const Legenda: React.FC<{ r: RoteiroI; T: number; escuro: boolean }> = ({ r, T, escuro }) => {
	const grupos = React.useMemo(() => {
		const g: { ini: number; fim: number; ps: Palavra[] }[] = [];
		let a: Palavra[] = [];
		const fecha = () => { if (a.length) g.push({ ini: a[0].start, fim: a[a.length - 1].end + 0.5, ps: a }); a = []; };
		(r.palavras ?? []).forEach((w) => {
			if (a.length && ([...a, w].map((x) => x.word).join(" ").length > 34 || a.length >= 6)) fecha();
			a.push(w);
			if (/[.?!:;]$/.test(w.word) || (/,$/.test(w.word) && a.length >= 2)) fecha();
		});
		fecha();
		g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? 1e9)));
		return g;
	}, [r.palavras]);
	const dest = React.useMemo(() => new Set((r.destaques ?? []).map(norm)), [r.destaques]);
	const sel = React.useMemo(() => new Set((r.selecao ?? []).map(norm)), [r.selecao]);
	const g = grupos.find((x) => T >= x.ini - 0.04 && T < x.fim);
	if (!g) return null;
	// medido (T03, 13,3–13,7 s): a palavra FALADA AGORA fica em negrito claro; as já ditas voltam a cinza peso 500.
	// Fica em negrito para sempre: palavra da caixa, destaques, números e a última palavra de conteúdo da frase depois de dita.
	const fixa = (w: string, k: number) => { const n = norm(w); return dest.has(n) || sel.has(n) || /\d/.test(w) || (k === g.ps.length - 1 && !PARADAS.has(n)); };
	const atual = g.ps.findIndex((w, k) => T >= w.start - 0.05 && T < (g.ps[k + 1]?.start ?? w.end + 0.25) - 0.05);
	const forte = (w: string, k: number) => k === atual || fixa(w, k);
	void PARADAS;
	// palavra da caixa: 1ª da lista `selecao` no grupo; senão o número; senão nenhuma (nem todo grupo tem caixa: ~1 em 2 na ref.)
	let kSel = g.ps.findIndex((w) => sel.has(norm(w.word)));
	if (kSel < 0) kSel = g.ps.findIndex((w) => /\d/.test(w.word));
	// quebra em 2 linhas equilibradas
	const txt = g.ps.map((w) => w.word);
	let corte = txt.length;
	if (txt.join(" ").length > 18 && txt.length > 1) {
		let melhor = 1e9;
		for (let i = 1; i < txt.length; i++) { const d = Math.abs(txt.slice(0, i).join(" ").length - txt.slice(i).join(" ").length); if (d < melhor) { melhor = d; corte = i; } }
	}
	const linhas = [g.ps.slice(0, corte), g.ps.slice(corte)].filter((l) => l.length);
	const cor1 = escuro ? C.branco : C.preto, cor0 = escuro ? C.cinzaE : C.cinzaC;
	let idx = 0;
	return (
		<div style={{ position: "absolute", left: 60, right: 60, top: 345, transform: "translateY(-50%)", textAlign: "center", fontFamily: F.sans, fontSize: 70, lineHeight: 1.16, letterSpacing: "-0.01em" }}>
			{linhas.map((l, li) => (
				<div key={li} style={{ whiteSpace: "nowrap" }}>
					{l.map((w) => {
						const k = idx++, on = T >= w.start - 0.05, f = forte(w.word, k);
						const ap = interpolate(T, [w.start - 0.05, w.start + 0.08], [0, 1], cl);
						const caixa = k === kSel && on;
						return (
							<span key={k} style={{ position: "relative", display: "inline-block", margin: "0 0.13em", opacity: on ? ap : 0, transform: `translateY(${(1 - ap) * 10}px)`, fontWeight: f ? 700 : 500, color: f ? cor1 : cor0, padding: caixa ? "0 8px" : undefined }}>
								{w.word}
								{caixa && <div style={{ position: "absolute", left: 0, top: 6, right: 0, bottom: 2 }}><Selecao a={T - w.start} /></div>}
							</span>
						);
					})}
				</div>
			))}
		</div>
	);
};

// ---------------- plano + câmera ----------------
const PlanoV: React.FC<{ p: Plano; T: number; fim: number; base: string; cai?: number; dxq?: number }> = ({ p, T, fim, base, cai = 0, dxq = 0 }) => {
	const k = interpolate(T, [p.t, fim], [0, 1], { ...cl, easing: eio });
	const v = (a?: number[], d = 0) => (a ? a[0] + (a[1] - a[0]) * k : d);
	const z = v(p.cam?.z, 1), x = v(p.cam?.x), y = v(p.cam?.y);
	const fundo = p.fundo ?? "escuro";
	// entrada do plano: desfoque-zoom (0,35 s) ou subida
	// desfoque-zoom (0,35 s) ou chicote vertical (medido T05: 3 quadros de borrão de movimento, de baixo para cima)
	const e = interpolate(T, [p.t, p.t + 0.35], [0, 1], { ...cl, easing: eo }), ec = interpolate(T, [p.t, p.t + 0.35], [0, 1], { ...cl, easing: eo5 });
	const ch = p.entra === "chicote";
	// recua (medido 57,5→58,0 s): câmera começa colada no objeto e recua em 0,6 s, ease-out forte
	const rc = p.recua ? (QUADRO ? p.recua * 0.35 * (1 - eio3(interpolate(T, [p.t, p.t + 1.2], [0, 1], cl))) : p.recua * (1 - eo5(interpolate(T, [p.t, p.t + 0.6], [0, 1], cl)))) : 0;
	const ez = !QUADRO && p.entra === "desfoque" ? 1.18 - 0.18 * e : 1, eb = QUADRO ? 0 : p.entra === "desfoque" ? (1 - e) * 18 : ch ? (1 - ec) * 10 : 0, ey = QUADRO ? 0 : ch ? (1 - ec) * 80 : 0;
	return (
		<AbsoluteFill style={{ overflow: "hidden" }}>
			<div style={{ position: "absolute", inset: 0, transform: `scale(${1 + (z - 1) * 0.35})`, filter: eb > 0.3 ? `blur(${eb * 0.6}px)` : undefined }}>
				{QUADRO ? null : fundo === "creme" ? <FundoCreme /> : <FundoEscuro />}
			</div>
			<div style={{ position: "absolute", inset: 0, transform: `translateX(${dxq}px) translateY(${ey + cai * 640 + (QUADRO ? -170 : 0)}px) translate(540px,960px) scale(${z * ez * (1 + rc)}) translate(${-540 - x}px,${-960 - y}px)`, filter: eb + cai * 18 > 0.3 ? `blur(${eb + cai * 18}px)` : undefined }}>
				{p.itens.map((b, i) => <Item key={i} b={b} T={T} base={base} fundo={fundo} />)}
			</div>
		</AbsoluteFill>
	);
};

export const VideoIsometrico: React.FC<RoteiroI> = (r) => {
	const T = useCurrentFrame() / FPS;
	const dur = useVideoConfig().durationInFrames;
	const total = dur / FPS;
	const i = Math.max(0, r.planos.findIndex((p, k) => T >= p.t && T < (r.planos[k + 1]?.t ?? 1e9)));
	const p = r.planos[i], ant = r.planos[i - 1];
	QUADRO = r.visual === "quadro" || r.visual === "quadro103"; Q103 = r.visual === "quadro103";
	if (QUADRO) {
		// câmera desliza 1080 px pelo quadro entre planos: começa 0,35 s antes do plano novo e termina 0,55 s depois (0,9 s, in-out)
		const PRE = 0.35, POS = 0.55, prox = r.planos[i + 1];
		const emTroca = (q?: Plano) => q && T >= q.t - PRE && T < q.t + POS;
		const [a0, a1] = emTroca(prox) ? [p, prox!] : emTroca(p) && ant ? [ant, p] : [null, null];
		const u = a1 ? eio3(interpolate(T, [a1.t - PRE, a1.t + POS], [0, 1], cl)) : 0;
		const ia = a0 ? r.planos.indexOf(a0) : i, cam = (ia + u) * 1080;
		const f = (cam / 1080) % 2, bx = -90 * (f < 1 ? f : 2 - f);   // o quadro (fundo) anda menos: paralaxe
		const fimDe = (q: Plano) => r.planos[r.planos.indexOf(q) + 1]?.t ?? total;
		return (
			<AbsoluteFill style={{ background: "#e9e8e4", overflow: "hidden" }}>
				<Img src={staticFile(`${r.base}/assets/fotos/quadro.jpg`)} style={{ position: "absolute", left: -120 + bx, top: -60, width: 1320, height: 2040, objectFit: "cover", maxWidth: "none" }} />
				{a0 && a1 ? <>
					<PlanoV p={a0} T={Math.min(T, a1.t - 0.001)} fim={fimDe(a0)} base={r.base} dxq={-u * 1080} />
					<PlanoV p={a1} T={T} fim={fimDe(a1)} base={r.base} dxq={(1 - u) * 1080} />
				</> : p && <PlanoV p={p} T={T} fim={fimDe(p)} base={r.base} />}
				{Q103 ? <Legenda r={r} T={T} escuro={false} /> : <Legenda01 r={r} T={T} />}
				{r.narracao && <Audio src={staticFile(r.narracao)} />}
				{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(fr) => (r.volumeTrilha ?? 0.03) * interpolate(fr, [0, 20, dur - 24, dur], [0.6, 1, 1, 0], cl)} />}
				{(r.sons ?? []).filter((s) => s.arq !== "whoosh.wav").map((s, k) => <Sequence key={k} from={Math.round(s.t * FPS)} durationInFrames={45}><Audio src={staticFile(`sfx/${s.arq}`)} volume={s.vol ?? 0.1} /></Sequence>)}
			</AbsoluteFill>
		);
	}
	// desfoque-zoom: o plano anterior continua por 0,3 s crescendo e desfocando por cima da entrada do novo
	const dS = p?.entra === "chicote" ? 0.32 : 0.3;
	const saindo = p && ant && (p.entra === "desfoque" || p.entra === "chicote") && T < p.t + dS;
	return (
		<AbsoluteFill style={{ background: C.escuro }}>
			{p && <PlanoV p={p} T={T} fim={r.planos[i + 1]?.t ?? total} base={r.base} />}
			{saindo && <AbsoluteFill style={{ opacity: p.entra === "chicote" ? interpolate(T, [p.t + 0.08, p.t + dS], [1, 0], cl) : interpolate(T, [p.t, p.t + dS], [1, 0], cl), transform: p.entra === "chicote" ? undefined : `scale(${interpolate(T, [p.t, p.t + dS], [1, 1.25], cl)})`, filter: p.entra === "chicote" ? undefined : `blur(${interpolate(T, [p.t, p.t + dS], [0, 22], cl)}px)` }}>
				<PlanoV p={ant} T={p.t - 0.001} fim={p.t} base={r.base} cai={p.entra === "chicote" ? interpolate(T, [p.t, p.t + 0.22], [0, 1], { ...cl, easing: Easing.in(Easing.cubic) }) : 0} />
			</AbsoluteFill>}
			<Legenda r={r} T={T} escuro={(p?.fundo ?? "escuro") === "escuro"} />
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(f) => (r.volumeTrilha ?? 0.03) * interpolate(f, [0, 20, dur - 24, dur], [0.6, 1, 1, 0], cl)} />}
			{(r.sons ?? []).map((s, k) => <Sequence key={k} from={Math.round(s.t * FPS)} durationInFrames={45}><Audio src={staticFile(`sfx/${s.arq}`)} volume={s.vol ?? 0.1} /></Sequence>)}
		</AbsoluteFill>
	);
};

export const calcularMetadadosIsometrico: CalculateMetadataFunction<RoteiroI> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
