// Estilo Pincel (traços do p5.brush, MIT): desenhos em aquarela, carvão e marcador que se desenham enquanto a voz
// fala, linha "fervendo" (3 redesenhos em rodízio), cores vivas por assunto, texto gigante sobre pinceladas,
// passagem de cena com pinceladas e legenda palavra a palavra. PNGs assados por assar.mjs em assets/pincel/.
// Blocos (todos com `em`/`ate` em segundos da cena ou "@palavra"): des, texto, numero, fonte, cta, som, treme.
import React from "react";
import {
	AbsoluteFill, Audio, CalculateMetadataFunction, Img, Sequence, interpolate, random, spring, staticFile,
	useCurrentFrame, useVideoConfig,
} from "remotion";
import { DESENHOS, COR } from "./desenhos";

const FPS = 30;
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const PAPEL = "#f7f0e1";
const ANTON = "'Anton', sans-serif";

export type Palavra = { word: string; start: number; end: number };
export type BlocoP = { tipo: string; em?: number; ate?: number; [k: string]: any };
export type CenaP = { duracao: number; fundo?: string; blocos: BlocoP[] };
export type RoteiroP = {
	base: string; cenas: CenaP[]; narracao?: string; palavras?: Palavra[]; destaques?: string[]; trilha?: string; volumeTrilha?: number;
};

const mola = (f: number, de: number, rigidez = 220, amortece = 13) =>
	spring({ frame: f - de, fps: FPS, config: { stiffness: rigidez, damping: amortece, mass: 0.7 } });
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
const q = (s: number | undefined) => Math.round((s ?? 0) * FPS);
const arq = (base: string, nome: string) => staticFile(`${base}/assets/pincel/${nome}.png`);

type P = { b: BlocoP; f: number; base: string; id: string };

// ---------- desenho: o traço é "pintado" seguindo o próprio caminho; a cor escorre logo atrás ----------
const Desenhado: React.FC<{ nome: string; base: string; largura: number; f: number; prog: number; id: string }> = ({ nome, base, largura, f, prog, id }) => {
	const d = DESENHOS[nome];
	const k = largura / d.w;
	const alt = d.h * k;
	const linhas = d.ops.filter((o) => o.t === "traco");
	const cores = d.ops.filter((o) => o.t !== "traco");
	const boil = Math.floor(f / 4) % 3;
	const pronto = prog >= 1;
	// sem traço (manchas e pinceladas): a cor entra varrendo da esquerda
	const corP = linhas.length ? interpolate(prog, [0.25, 1], [0, 1], cl) : prog;
	const total = linhas.length || 1;
	const mascara = (m: string, filhos: React.ReactNode) => (
		<svg width={0} height={0} style={{ position: "absolute" }}>
			<defs>
				<mask id={m} maskUnits="userSpaceOnUse" x={0} y={0} width={largura} height={alt}>
					{filhos}
				</mask>
			</defs>
		</svg>
	);
	const img: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: largura, height: alt };
	return (
		<div style={{ position: "relative", width: largura, height: alt }}>
			{!pronto && mascara(`c${id}`, linhas.length ? (
				// cada área de cor cresce do seu próprio centro, na ordem em que foi pintada
				cores.map((o, i) => {
					const xs = o.p.map((p) => p[0]), ys = o.p.map((p) => p[1]);
					const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
					const r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 0.75 + 40;
					const p = interpolate(corP, [(i / cores.length) * 0.6, (i / cores.length) * 0.6 + 0.4], [0, 1], cl);
					return <circle key={i} cx={cx * k} cy={cy * k} r={r * k * p} fill="#fff" />;
				})
			) : (
				<rect x={0} y={0} width={largura * corP * 1.05} height={alt} fill="#fff" />
			))}
			{!pronto && linhas.length > 0 && mascara(`l${id}`, linhas.map((o, i) => {
				const ini = (i / total) * 0.7;
				const p = interpolate(prog, [ini, ini + 0.3], [0, 1], cl);
				if (p <= 0) return null;
				return (
					<polyline key={i} points={o.p.map(([x, y]) => `${x * k},${y * k}`).join(" ")} fill="none" stroke="#fff" strokeWidth={70 * k} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
				);
			}))}
			{cores.length > 0 && <Img src={arq(base, `${nome}_cor`)} style={{ ...img, mask: pronto ? undefined : `url(#c${id})` }} />}
			{linhas.length > 0 && (
				<div style={{ ...img, mask: pronto ? undefined : `url(#l${id})` }}>
					{[0, 1, 2].map((v) => (
						<Img key={v} src={arq(base, `${nome}_linha${v}`)} style={{ ...img, opacity: v === boil ? 1 : 0 }} />
					))}
				</div>
			)}
		</div>
	);
};

const PINGOS = [COR.vermelho, COR.amarelo, COR.ciano, COR.rosa, COR.verde, COR.roxo, COR.laranja];
/** respingos de tinta que saltam quando um desenho entra */
const Respingos: React.FC<{ f: number; raio: number; id: string }> = ({ f, raio, id }) => {
	if (f > 16) return null;
	const p = interpolate(f, [0, 14], [0, 1], cl);
	const e = 1 - (1 - p) ** 3;
	return (
		<>
			{Array.from({ length: 16 }, (_, i) => {
				const a = random(`a${id}${i}`) * Math.PI * 2;
				const r = raio * (0.55 + e * (0.35 + random(`r${id}${i}`) * 0.6));
				const t = 10 + random(`t${id}${i}`) * 30;
				return <div key={i} style={{ position: "absolute", left: Math.cos(a) * r - t / 2, top: Math.sin(a) * r - t / 2, width: t, height: t * (0.7 + random(`h${id}${i}`) * 0.5), borderRadius: "48% 52% 45% 55%", background: PINGOS[(i + id.length) % PINGOS.length], transform: `scale(${1 - p * p})` }} />;
			})}
		</>
	);
};

const Des: React.FC<P> = ({ b, f, base, id }) => {
	const d = DESENHOS[b.d];
	if (!d) return null;
	const ini = q(b.em);
	const t = f - ini;
	const w = b.w ?? d.w;
	const alt = (d.h * w) / d.w;
	const entra = b.entra ?? "desenha";
	const dur = Math.max(2, q(b.dur ?? (entra === "desenha" ? 0.6 : 0.2)));
	const prog = interpolate(t, [0, dur], [0, 1], cl);
	const m = mola(f, ini);
	let tx = 0, ty = 0, s = 1, rot = b.rot ?? 0;
	if (entra === "pop") s = m;
	if (entra === "carimbo") { s = interpolate(mola(f, ini, 400, 14), [0, 1], [2.6, 1]); rot += interpolate(t, [0, 6], [-14, 0], cl); }
	if (entra === "cai") { ty = interpolate(mola(f, ini, 150, 11), [0, 1], [-900, 0]); rot += (1 - m) * 90; }
	if (entra === "sobe") ty = (1 - mola(f, ini, 130, 14)) * 420;
	if (entra === "lado") { tx = (1 - mola(f, ini, 170, 15)) * -950; rot += (1 - m) * -18; }
	if (entra === "desenha") s = 0.9 + 0.1 * m;
	const fl = b.flutua ?? 0;
	ty += Math.sin(f / 13 + w) * fl;
	rot += Math.sin(f / 19 + w) * (fl ? 2.5 : 0.8) + ((b.gira ?? 0) * t) / 6;
	s *= 1 + t * 0.00045; // nunca fica 100% parado
	const op = entra === "carimbo" ? Math.min(1, t / 2) : 1;
	return (
		<div style={{ position: "absolute", left: (b.x ?? 540) + tx, top: (b.y ?? 960) + ty, width: 0, height: 0 }}>
			<div style={{ position: "absolute", left: -w / 2, top: -alt / 2, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: `${w / 2}px ${alt / 2}px`, opacity: op }}>
				<Desenhado nome={b.d} base={base} largura={w} f={f} prog={entra === "desenha" || entra === "sobe" ? prog : 1} id={id} />
			</div>
			{(entra === "pop" || entra === "carimbo") && !String(b.d).startsWith("splash") && <Respingos f={t} raio={Math.min(w, alt) * 0.6} id={id} />}
		</div>
	);
};

// ---------- texto gigante sobre pincelada ----------
const larguraTexto = (s: string, tam: number) => s.length * tam * 0.5;
const Faixa: React.FC<{ nome: string; base: string; w: number; h: number; p: number }> = ({ nome, base, w, h, p }) => (
	<Img src={arq(base, `${nome}_cor`)} style={{ position: "absolute", left: "50%", top: "50%", width: w, height: h, transform: "translate(-50%, -50%)", clipPath: `inset(-10% ${(1 - p) * 100}% -10% 0)` }} />
);

const Linha: React.FC<{ texto: string; tam: number; cor: string; faixa?: string; base: string; f: number; ini: number; contorno?: number; i: number }> = ({ texto, tam, cor, faixa, base, f, ini, contorno, i }) => {
	const m = mola(f, ini, 340, 14);
	const escuro = cor === COR.tinta;
	const borda = contorno ?? (faixa ? 0 : 7);
	const fit = Math.min(tam, 940 / Math.max(1, texto.length * 0.5));
	return (
		<div style={{ position: "relative", display: "flex", justifyContent: "center", height: fit * 1.16 }}>
			{faixa && <Faixa nome={faixa} base={base} w={Math.min(1120, larguraTexto(texto, fit) + fit * 1.5)} h={fit * 1.55} p={interpolate(f, [ini - 1, ini + 7], [0, 1], cl)} />}
			<span style={{ position: "relative", fontFamily: ANTON, fontSize: fit, lineHeight: 1.16, color: cor, whiteSpace: "nowrap", letterSpacing: 2, WebkitTextStroke: borda ? `${borda * 2}px ${escuro ? COR.branco : COR.tinta}` : undefined, paintOrder: "stroke fill", textShadow: borda && !escuro ? `8px 10px 0 rgba(23,16,31,0.85)` : undefined, transform: `translateY(${(1 - m) * 40}px) scale(${interpolate(m, [0, 1], [1.7, 1])}) rotate(${(1 - m) * (i % 2 ? 5 : -5)}deg)`, opacity: Math.min(1, m * 2.2) }}>
				{texto}
			</span>
		</div>
	);
};

const Texto: React.FC<P> = ({ b, f, base }) => {
	const ini = q(b.em);
	const x = b.x ?? 540;
	return (
		<div style={{ position: "absolute", left: x - 540, top: b.y, width: 1080, transform: `translateY(-50%) rotate(${b.rot ?? 0}deg)` }}>
			{(b.linhas as string[]).map((l, i) => (
				<Linha key={i} i={i} texto={l} tam={b.tam ?? 120} cor={b.cor ?? COR.tinta} faixa={b.faixa} base={base} f={f} ini={ini + i * 4} contorno={b.contorno} />
			))}
		</div>
	);
};

const Numero: React.FC<P> = ({ b, f, base }) => {
	const ini = q(b.em);
	const casas = b.casas ?? 0;
	const v = interpolate(f, [ini, ini + q(b.dur ?? 0.6)], [b.de ?? 0, b.valor], { ...cl, easing: (t) => 1 - (1 - t) ** 3 });
	const n = b.semSep ? String(Math.round(v)) : v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
	return (
		<div style={{ position: "absolute", left: (b.x ?? 540) - 540, top: b.y, width: 1080, transform: `translateY(-50%) rotate(${b.rot ?? -2}deg)`, fontVariantNumeric: "tabular-nums" }}>
			<Linha i={0} texto={`${b.prefixo ?? ""}${n}${b.sufixo ?? ""}`} tam={b.tam ?? 170} cor={b.cor ?? COR.tinta} faixa={b.faixa} base={base} f={f} ini={ini} contorno={b.contorno} />
		</div>
	);
};

const Fonte: React.FC<P> = ({ b, f }) => (
	<div style={{ position: "absolute", left: 0, width: 1080, top: b.y ?? 118, display: "flex", justifyContent: "center", opacity: interpolate(f, [q(b.em), q(b.em) + 10], [0, 1], cl) }}>
		<div style={{ background: COR.branco, border: `3px solid ${COR.tinta}`, borderRadius: 40, padding: "6px 22px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 23, color: COR.tinta }}>{b.texto}</div>
	</div>
);

const Cta: React.FC<P> = ({ b, f, base }) => {
	const ini = q(b.em);
	const m = mola(f, ini, 260, 13);
	const clique = f > ini + 26;
	return (
		<div style={{ position: "absolute", left: 0, width: 1080, top: b.y, display: "flex", justifyContent: "center", transform: `translateY(${(1 - m) * 300}px) scale(${m})` }}>
			<div style={{ display: "flex", alignItems: "center", gap: 24, background: COR.branco, border: `7px solid ${COR.tinta}`, borderRadius: 100, padding: "16px 20px", boxShadow: `12px 14px 0 ${COR.roxo}` }}>
				<Img src={staticFile(`${base}/assets/avatar.png`)} style={{ width: 108, height: 108, borderRadius: 108, objectFit: "cover" }} />
				<span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 48, color: COR.tinta }}>@well.free</span>
				<span style={{ fontFamily: ANTON, fontSize: 46, color: COR.branco, background: clique ? COR.verde : COR.azul, borderRadius: 60, padding: "14px 34px", transform: `scale(${1 + 0.16 * Math.max(0, 1 - Math.abs(f - ini - 28) / 5)})` }}>{clique ? "SEGUINDO ✓" : "SEGUIR"}</span>
			</div>
		</div>
	);
};

const BLOCOS: Record<string, React.FC<P>> = { des: Des, texto: Texto, numero: Numero, fonte: Fonte, cta: Cta };

// ---------- cena ----------
const Cena: React.FC<{ cena: CenaP; i: number; base: string; dur: number }> = ({ cena, i, base, dur }) => {
	const f = useCurrentFrame();
	const fundo = !cena.fundo || cena.fundo === "creme" ? PAPEL : cena.fundo;
	let tx = 0, ty = 0, soco = 0;
	for (const b of cena.blocos) {
		if (b.tipo !== "treme") continue;
		const t = f - q(b.em);
		if (t >= 0 && t < 12) {
			const k = (1 - t / 12) ** 2;
			tx += (random(`x${i}${f}`) - 0.5) * 60 * k;
			ty += (random(`y${i}${f}`) - 0.5) * 60 * k;
			soco += 0.07 * k;
		}
	}
	// câmera: empurra devagar e dá um soco na entrada da cena
	const z = 1 + 0.055 * (f / Math.max(1, dur)) + 0.12 * (1 - mola(f, 0, 180, 18)) + soco;
	return (
		<AbsoluteFill style={{ background: fundo, overflow: "hidden" }}>
			<AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${z}) rotate(${(i % 2 ? 1 : -1) * 0.5 * (f / Math.max(1, dur) - 0.5)}deg)`, transformOrigin: "50% 45%" }}>
				{/* desenhos embaixo, letras sempre por cima */}
				{[...cena.blocos].sort((a, b) => Number(a.tipo !== "des") - Number(b.tipo !== "des")).map((b, k) => {
					const C = BLOCOS[b.tipo];
					if (!C) return null;
					const ini = q(b.em);
					const fim = b.ate != null ? q(b.ate) : null;
					if (f < ini || (fim != null && f >= fim + 4)) return null;
					const some = fim != null && f >= fim ? 1 - (f - fim + 1) / 5 : 1;
					return (
						<AbsoluteFill key={k} style={some < 1 ? { opacity: some, transform: `scale(${0.8 + 0.2 * some})` } : undefined}>
							<C b={b} f={f} base={base} id={`${i}_${k}`} />
						</AbsoluteFill>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------- passagem: três pinceladas gigantes atravessam a tela em cima do corte ----------
const TRIOS = [
	["faixaVermelha", "faixaAmarela", "faixaAzul"], ["faixaAzul", "faixaRosa", "faixaAmarela"],
	["faixaVerde", "faixaAmarela", "faixaPreta"], ["faixaRosa", "faixaVermelha", "faixaBranca"],
];
const Passagem: React.FC<{ i: number; base: string }> = ({ i, base }) => {
	const f = useCurrentFrame(); // 0..14, corte no quadro 7
	const dir = i % 2 ? 1 : -1;
	return (
		<AbsoluteFill style={{ transform: `rotate(${dir * -14}deg) scale(1.15)` }}>
			{TRIOS[i % TRIOS.length].map((n, k) => {
				const x = interpolate(f - k * 1.2, [0, 11.5], [-1, 1], cl);
				return <Img key={n} src={arq(base, `${n}_cor`)} style={{ position: "absolute", left: -460 + dir * x * 2150, top: -80 + k * 640, width: 2000, height: 900 }} />;
			})}
		</AbsoluteFill>
	);
};

// ---------- legenda ----------
type Grupo = { ini: number; fim: number; ps: Palavra[] };
const agrupar = (ps: Palavra[], janelas: { inicio: number; fim: number }[]) => {
	const g: Grupo[] = [];
	janelas.forEach((j) => {
		let atual: Palavra[] = [];
		const fecha = () => {
			if (atual.length) g.push({ ini: atual[0].start, fim: j.fim, ps: atual });
			atual = [];
		};
		ps.filter((w) => w.start >= j.inicio - 0.02 && w.start < j.fim - 0.02).forEach((w) => {
			if (atual.length && ([...atual, w].map((x) => x.word).join(" ").length > 16 || atual.length >= 3)) fecha();
			atual.push(w);
			if (/[.?!:,]$/.test(w.word)) fecha();
		});
		fecha();
	});
	g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? x.fim)));
	return g;
};
const Legenda: React.FC<{ r: RoteiroP; janelas: { inicio: number; fim: number }[] }> = ({ r, janelas }) => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const grupos = React.useMemo(() => agrupar(r.palavras ?? [], janelas), [r.palavras, janelas]);
	const dest = new Set((r.destaques ?? []).map(norm));
	const g = grupos.find((x) => t >= x.ini && t < x.fim);
	if (!g) return null;
	const m = mola(f, Math.round(g.ini * FPS), 420, 17);
	return (
		<div style={{ position: "absolute", left: 60, width: 960, top: 1515, transform: `translateY(-50%) scale(${0.85 + 0.15 * m})`, textAlign: "center", fontFamily: ANTON, fontSize: 94, lineHeight: 1.28, textTransform: "uppercase" }}>
			{g.ps.map((w, k) => {
				const ativa = t >= w.start && t < (g.ps[k + 1]?.start ?? g.fim);
				const forte = dest.has(norm(w.word));
				return (
					<span key={k} style={{ display: "inline-block", margin: "0 8px", padding: "0 12px", borderRadius: "14px 20px 12px 22px", background: ativa ? (forte ? COR.vermelho : COR.azul) : "transparent", color: ativa ? COR.branco : forte ? COR.amarelo : COR.branco, WebkitTextStroke: ativa ? undefined : `13px ${COR.tinta}`, paintOrder: "stroke fill", transform: ativa ? `rotate(${k % 2 ? 2 : -2}deg) scale(1.08)` : undefined }}>
						{w.word}
					</span>
				);
			})}
		</div>
	);
};

export const VideoPincel: React.FC<RoteiroP> = (r) => {
	const { durationInFrames } = useVideoConfig();
	const f = useCurrentFrame();
	let cursor = 0;
	const janelas = r.cenas.map((c) => {
		const frames = Math.max(1, Math.round(c.duracao * FPS));
		const j = { from: cursor, frames, inicio: cursor / FPS, fim: (cursor + frames) / FPS };
		cursor += frames;
		return j;
	});
	return (
		<AbsoluteFill style={{ background: PAPEL }}>
			{r.cenas.map((c, i) => (
				<Sequence key={i} from={janelas[i].from} durationInFrames={janelas[i].frames}>
					<Cena cena={c} i={i} base={r.base} dur={janelas[i].frames} />
				</Sequence>
			))}
			{r.cenas.slice(1).map((_, i) => (
				<Sequence key={`p${i}`} from={janelas[i + 1].from - 7} durationInFrames={15}>
					<Passagem i={i} base={r.base} />
				</Sequence>
			))}
			{/* grão de papel */}
			<Img src={staticFile("texturas/fibra.png")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.1, mixBlendMode: "multiply" }} />
			<div style={{ position: "absolute", top: 0, left: 0, height: 12, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${COR.vermelho}, ${COR.amarelo}, ${COR.verde}, ${COR.ciano}, ${COR.roxo})` }} />
			<Legenda r={r} janelas={janelas} />
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && (
				<Audio src={staticFile(r.trilha)} loop volume={(v) => (r.volumeTrilha ?? 0.08) * interpolate(v, [0, 3, durationInFrames - 20, durationInFrames], [0.6, 1, 1, 0], cl)} />
			)}
			{r.cenas.flatMap((c, i) =>
				c.blocos.filter((b) => b.tipo === "som").map((b, k) => (
					<Sequence key={`s${i}-${k}`} from={janelas[i].from + q(b.em)} durationInFrames={FPS * 2}>
						<Audio src={staticFile(`sfx/${b.arq}`)} volume={b.vol ?? 0.25} />
					</Sequence>
				)),
			)}
			{r.cenas.slice(1).map((_, i) => (
				<Sequence key={`w${i}`} from={janelas[i + 1].from - 6} durationInFrames={FPS}>
					<Audio src={staticFile("sfx/whoosh.wav")} volume={0.2} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};

export const calcularMetadadosPincel: CalculateMetadataFunction<RoteiroP> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
