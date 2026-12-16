// Estilo Relevo (ref. 79 + imagem enviada 29/11/2026): papel branco, curvas de nível em linha fina e uma nuvem
// de pontos que se levanta do relevo e se reorganiza nos desenhos do que é falado (pessoa, robôs, prédio, moeda...).
// A cada `forma` os mesmos pontos voam para a nova figura, com rastro fino, e o contorno se traça por cima.
// Geometria dos desenhos: os traços de src/pincel/desenhos.ts (só as linhas).
// Blocos (`em`/`ate` em segundos da cena ou "@palavra"): forma {itens:[{d x y w}]}, numero, texto, cta, som.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DESENHOS } from "../pincel/desenhos";

const FPS = 30;
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const INTER = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const SERIFA = "'Instrument Serif', serif";
const NPONTOS = 340;

export type Palavra = { word: string; start: number; end: number };
export type BlocoR = { tipo: string; em?: number; ate?: number; [k: string]: any };
export type CenaR = { duracao: number; negativo?: boolean; blocos: BlocoR[] };
export type RoteiroR = { base: string; cenas: CenaR[]; narracao?: string; palavras?: Palavra[]; destaques?: string[]; trilha?: string; volumeTrilha?: number };

const q = (s?: number) => Math.round((s ?? 0) * FPS);
const mola = (f: number, de: number, k = 160, d = 18) => spring({ frame: f - de, fps: FPS, config: { stiffness: k, damping: d, mass: 0.8 } });
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
const suave = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// ---------- geometria ----------
type P = [number, number];
type Item = { d: string; x?: number; y?: number; w?: number };
const tracosDe = (it: Item): P[][] => {
	const d = DESENHOS[it.d];
	if (!d) return [];
	const k = (it.w ?? 560) / d.w;
	const ox = (it.x ?? 540) - (d.w * k) / 2, oy = (it.y ?? 900) - (d.h * k) / 2;
	return d.ops.filter((o) => o.t === "traco").map((o) => o.p.map(([x, y]) => [ox + x * k, oy + y * k] as P));
};
const comprimento = (l: P[]) => l.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
/** distribui N pontos ao longo dos traços, proporcional ao tamanho de cada um */
const amostrar = (tracos: P[][], n: number): P[] => {
	const lens = tracos.map(comprimento);
	const total = lens.reduce((a, b) => a + b, 0) || 1;
	const out: P[] = [];
	tracos.forEach((l, ti) => {
		const m = Math.max(1, Math.round((lens[ti] / total) * n));
		for (let j = 0; j < m; j++) {
			let alvo = (j / m) * lens[ti], acc = 0;
			for (let i = 1; i < l.length; i++) {
				const seg = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
				if (acc + seg >= alvo) {
					const u = seg ? (alvo - acc) / seg : 0;
					out.push([l[i - 1][0] + (l[i][0] - l[i - 1][0]) * u, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * u]);
					break;
				}
				acc += seg;
			}
		}
	});
	while (out.length < n) out.push(out[out.length % Math.max(1, out.length)] ?? [540, 900]);
	return out.slice(0, n);
};

// ---------- relevo ----------
const altura = (x: number, z: number, t: number) =>
	Math.sin(x * 0.0042 + z * 0.9 + t * 0.35) * 60 + Math.sin(x * 0.011 - z * 1.7 + t * 0.5) * 22 + Math.cos(z * 0.6 + x * 0.002 - t * 0.2) * 90;
const LINHAS = 30;
const yRelevo = (x: number, i: number, t: number, s: number) => {
	const z = i / (LINHAS - 1);
	return 260 + Math.pow(z, 1.5) * 1300 - altura(x, (z + s) * 3, t) * (0.35 + z * 1.2) * 0.55;
};
/** pontos "deitados" nas curvas de nível: de onde a nuvem nasce em cada cena */
const pontosRelevo = (t: number, s: number): P[] =>
	Array.from({ length: NPONTOS }, (_, i) => {
		const x = random(`rx${i}`) * 1140 - 30;
		const li = 6 + Math.floor(random(`ry${i}`) * (LINHAS - 6));
		return [x, yRelevo(x, li, t, s)];
	});

const Relevo: React.FC<{ t: number; s: number; tinta: string; forca: number }> = ({ t, s, tinta, forca }) => (
	<svg width={1080} height={1920} style={{ position: "absolute" }}>
		{Array.from({ length: LINHAS }, (_, i) => {
			let d = "";
			for (let k = 0; k <= 36; k++) d += `${k ? "L" : "M"}${-60 + k * 34} ${yRelevo(-60 + k * 34, i, t, s).toFixed(1)}`;
			return <path key={i} d={d} fill="none" stroke={tinta} strokeWidth={i % 5 === 0 ? 1.6 : 0.9} opacity={(0.06 + (i / LINHAS) * 0.32) * forca} />;
		})}
	</svg>
);

// ---------- nuvem de pontos que vira desenho ----------
type Estado = { em: number; ate?: number; tracos: P[][]; pts: P[] };
const Nuvem: React.FC<{ estados: Estado[]; f: number; t0: number; s: number; tinta: string }> = ({ estados, f, t0, s, tinta }) => {
	const base = React.useMemo(() => pontosRelevo(t0, s), [t0, s]);
	let k = -1;
	estados.forEach((e, i) => { if (f >= q(e.em)) k = i; });
	const ultimo = estados[k];
	const sumiu = ultimo?.ate != null && f >= q(ultimo.ate);
	const de = k <= 0 ? base : estados[k - 1].pts;
	const para = k < 0 || sumiu ? base : ultimo.pts;
	const ini = sumiu ? q(ultimo.ate) : k < 0 ? 0 : q(ultimo.em);
	const t = (f - ini);
	const tt = f / FPS;
	const rastros: string[] = [];
	const pontos = para.map((p, i) => {
		const atraso = (i % 40) * 0.35 + random(`d${i}`) * 4;
		const u = k < 0 ? 0 : suave((t - atraso) / 16);
		const a = de[i];
		// arco: o ponto sobe um pouco no meio do voo
		const arco = Math.sin(u * Math.PI) * (40 + random(`a${i}`) * 90);
		const x = a[0] + (p[0] - a[0]) * u + Math.sin(tt * 1.3 + i) * 2.2;
		const y = a[1] + (p[1] - a[1]) * u - arco + Math.cos(tt * 1.1 + i * 1.7) * 2.2;
		if (u > 0.02 && u < 0.98 && i % 2 === 0) {
			const ub = Math.max(0, u - 0.18);
			rastros.push(`M${(a[0] + (p[0] - a[0]) * ub).toFixed(1)} ${(a[1] + (p[1] - a[1]) * ub - Math.sin(ub * Math.PI) * 60).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`);
		}
		return [x, y, u] as const;
	});
	const linha = k >= 0 && !sumiu ? interpolate(t, [10, 30], [0, 1], cl) : 0;
	const anterior = k > 0 ? interpolate(t, [0, 10], [1, 0], cl) : 0;
	const caminho = (l: P[]) => "M" + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L");
	return (
		<svg width={1080} height={1920} style={{ position: "absolute" }}>
			{anterior > 0 && estados[k - 1].tracos.map((l, i) => <path key={`a${i}`} d={caminho(l)} fill="none" stroke={tinta} strokeWidth={2} opacity={anterior * 0.8} strokeLinecap="round" />)}
			{linha > 0 && ultimo.tracos.map((l, i) => (
				<path key={`l${i}`} d={caminho(l)} fill="none" stroke={tinta} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - linha} opacity={0.9} />
			))}
			<path d={rastros.join("")} stroke={tinta} strokeWidth={1} opacity={0.35} fill="none" />
			{pontos.map(([x, y, u], i) => (
				<circle key={i} cx={x} cy={y} r={i % 11 === 0 ? 5.5 : 3} fill={tinta} opacity={k < 0 ? 0.55 : 0.5 + 0.5 * u} />
			))}
		</svg>
	);
};

// ---------- texto ----------
const Numero: React.FC<{ b: BlocoR; f: number; tinta: string }> = ({ b, f, tinta }) => {
	const ini = q(b.em);
	const m = mola(f, ini, 260, 20);
	const casas = b.casas ?? 0;
	const v = interpolate(f, [ini, ini + q(b.dur ?? 0.7)], [b.de ?? 0, b.valor], { ...cl, easing: (t) => 1 - (1 - t) ** 3 });
	const n = b.semSep ? String(Math.round(v)) : v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
	return (
		<div style={{ position: "absolute", left: (b.x ?? 540) - 500, width: 1000, top: b.y ?? 1240, textAlign: "center", transform: `translateY(${(1 - m) * 30}px)`, opacity: m, color: tinta }}>
			<div style={{ fontFamily: INTER, fontWeight: 800, fontSize: b.tam ?? 120, lineHeight: 1, letterSpacing: -3, fontVariantNumeric: "tabular-nums" }}>{`${b.prefixo ?? ""}${n}${b.sufixo ?? ""}`}</div>
			{b.rotulo && <div style={{ fontFamily: MONO, fontSize: 34, opacity: 0.65, marginTop: 6 }}>{b.rotulo}</div>}
			{b.fonte && <div style={{ fontFamily: MONO, fontSize: 22, opacity: 0.45, marginTop: 8 }}>fonte: {b.fonte}</div>}
		</div>
	);
};
const Texto: React.FC<{ b: BlocoR; f: number; tinta: string }> = ({ b, f, tinta }) => {
	const ini = q(b.em);
	return (
		<div style={{ position: "absolute", left: 60, width: 960, top: b.y ?? 230, textAlign: "center" }}>
			{(b.linhas as string[]).map((l, i) => {
				const m = mola(f, ini + i * 3, 240, 20);
				return <div key={i} style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: b.tam ?? 92, lineHeight: 1.05, color: tinta, opacity: m * (b.cinza && i === 0 ? 0.5 : 1), transform: `translateY(${(1 - m) * 24}px)` }}>{l}</div>;
			})}
		</div>
	);
};
const Cta: React.FC<{ b: BlocoR; f: number; base: string }> = ({ b, f, base }) => {
	const ini = q(b.em);
	const m = mola(f, ini, 220, 18);
	const clique = f > ini + 24;
	return (
		<div style={{ position: "absolute", left: 0, width: 1080, top: b.y ?? 1280, display: "flex", justifyContent: "center", opacity: m, transform: `translateY(${(1 - m) * 40}px)` }}>
			<div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff", border: "2px solid #111", borderRadius: 90, padding: "14px 18px" }}>
				<Img src={staticFile(`${base}/assets/avatar.png`)} style={{ width: 96, height: 96, borderRadius: 96, objectFit: "cover" }} />
				<span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 44, color: "#111" }}>@well.free</span>
				<span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#fff", background: "#111", borderRadius: 60, padding: "12px 28px" }}>{clique ? "seguindo ✓" : "seguir"}</span>
			</div>
		</div>
	);
};

const Cena: React.FC<{ cena: CenaR; base: string; i: number; t0: number; dur: number }> = ({ cena, base, i, t0, dur }) => {
	const f = useCurrentFrame();
	const neg = !!cena.negativo;
	const tinta = neg ? "#f4f4f4" : "#111";
	const estados = React.useMemo<Estado[]>(() => cena.blocos.filter((b) => b.tipo === "forma").map((b) => {
		const tracos = (b.itens as Item[]).flatMap(tracosDe);
		return { em: b.em ?? 0, ate: b.ate, tracos, pts: amostrar(tracos, NPONTOS) };
	}), [cena.blocos]);
	const tt = t0 + f / FPS;
	// câmera: dolly contínuo e leve giro (a ref. nunca para)
	const z = 1.02 + 0.07 * (f / Math.max(1, dur));
	const rot = (i % 2 ? 1 : -1) * (f / Math.max(1, dur) - 0.5) * 1.6;
	const entra = interpolate(f, [0, 6], [0, 1], cl);
	return (
		<AbsoluteFill style={{ background: neg ? "#050505" : "#fff", opacity: entra }}>
			<AbsoluteFill style={{ transform: `scale(${z}) rotate(${rot}deg)`, transformOrigin: "50% 48%" }}>
				<Relevo t={tt} s={i * 0.37} tinta={tinta} forca={neg ? 0.6 : 1} />
				<Nuvem estados={estados} f={f} t0={t0} s={i * 0.37} tinta={tinta} />
			</AbsoluteFill>
			{cena.blocos.map((b, k) => {
				if (f < q(b.em) || (b.ate != null && f >= q(b.ate))) return null;
				if (b.tipo === "numero") return <Numero key={k} b={b} f={f} tinta={tinta} />;
				if (b.tipo === "texto") return <Texto key={k} b={b} f={f} tinta={tinta} />;
				if (b.tipo === "cta") return <Cta key={k} b={b} f={f} base={base} />;
				return null;
			})}
		</AbsoluteFill>
	);
};

type Grupo = { ini: number; fim: number; ps: Palavra[] };
const Legenda: React.FC<{ r: RoteiroR; janelas: { inicio: number; fim: number; neg: boolean }[] }> = ({ r, janelas }) => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const grupos = React.useMemo(() => {
		const g: Grupo[] = [];
		janelas.forEach((j) => {
			let a: Palavra[] = [];
			const fecha = () => { if (a.length) g.push({ ini: a[0].start, fim: j.fim, ps: a }); a = []; };
			(r.palavras ?? []).filter((w) => w.start >= j.inicio - 0.02 && w.start < j.fim - 0.02).forEach((w) => {
				if (a.length && ([...a, w].map((x) => x.word).join(" ").length > 22 || a.length >= 4)) fecha();
				a.push(w);
				if (/[.?!:,]$/.test(w.word)) fecha();
			});
			fecha();
		});
		g.forEach((x, i) => (x.fim = Math.min(x.fim, g[i + 1]?.ini ?? x.fim)));
		return g;
	}, [r.palavras, janelas]);
	const dest = new Set((r.destaques ?? []).map(norm));
	const g = grupos.find((x) => t >= x.ini && t < x.fim);
	if (!g) return null;
	const neg = janelas.find((j) => t >= j.inicio && t < j.fim)?.neg;
	return (
		<div style={{ position: "absolute", left: 70, width: 940, top: 1600, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 54, lineHeight: 1.2, letterSpacing: -1 }}>
			{g.ps.map((w, k) => {
				const ativa = t >= w.start && t < (g.ps[k + 1]?.start ?? g.fim);
				return <span key={k} style={{ color: ativa ? (neg ? "#fff" : "#111") : neg ? "#777" : "#a6a6a6", textDecoration: ativa && dest.has(norm(w.word)) ? "underline" : undefined, textDecorationThickness: 5, textUnderlineOffset: 10 }}>{w.word} </span>;
			})}
		</div>
	);
};

export const VideoRelevo: React.FC<RoteiroR> = (r) => {
	const { durationInFrames } = useVideoConfig();
	let cursor = 0;
	const janelas = r.cenas.map((c) => {
		const frames = Math.max(1, Math.round(c.duracao * FPS));
		const j = { from: cursor, frames, inicio: cursor / FPS, fim: (cursor + frames) / FPS, neg: !!c.negativo };
		cursor += frames;
		return j;
	});
	return (
		<AbsoluteFill style={{ background: "#fff" }}>
			{r.cenas.map((c, i) => (
				<Sequence key={i} from={janelas[i].from} durationInFrames={janelas[i].frames}>
					<Cena cena={c} base={r.base} i={i} t0={janelas[i].inicio} dur={janelas[i].frames} />
				</Sequence>
			))}
			<Legenda r={r} janelas={janelas} />
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(v) => (r.volumeTrilha ?? 0.07) * interpolate(v, [0, 3, durationInFrames - 20, durationInFrames], [0.6, 1, 1, 0], cl)} />}
			{r.cenas.flatMap((c, i) => c.blocos.filter((b) => b.tipo === "som").map((b, k) => (
				<Sequence key={`s${i}-${k}`} from={janelas[i].from + q(b.em)} durationInFrames={FPS * 2}>
					<Audio src={staticFile(`sfx/${b.arq}`)} volume={b.vol ?? 0.18} />
				</Sequence>
			)))}
		</AbsoluteFill>
	);
};

export const calcularMetadadosRelevo: CalculateMetadataFunction<RoteiroR> = ({ props }) => ({
	durationInFrames: Math.max(1, props.cenas.reduce((s, c) => s + Math.max(1, Math.round(c.duracao * FPS)), 0)),
});
