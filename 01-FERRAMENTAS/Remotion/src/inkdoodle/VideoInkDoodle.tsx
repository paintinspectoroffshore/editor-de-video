// Estilo Ink Doodle: boneco de palito em nanquim sobre papel, linha "fervendo" (boil) e animação em 2s.
// Modelo de 5 s: anda vidrado no celular -> tropeça na pedra -> cara no chão -> celular cai na cabeça -> "tô bem".
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";

export const DURACAO_INK = 150;

const TINTA = "#16130f";
const PAPEL = "#f3ecdc";
const ACENTO = "#d8342b";
const TELA = "#9fe3f2";
const CHAO = 1390;
const LW = 13;

// comprimentos do rig
const L = { coxa: 118, canela: 118, tronco: 175, pescoco: 22, cabeca: 58, braco: 92, antebraco: 88 };

type P = { x: number; y: number };
const rad = (g: number) => (g * Math.PI) / 180;
// ângulo medido a partir de "para baixo"; positivo = para frente (direita)
const seg = (a: P, ang: number, len: number): P => ({ x: a.x + Math.sin(rad(ang)) * len, y: a.y + Math.cos(rad(ang)) * len });
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, b: number, v0: number, v1: number, e = Easing.inOut(Easing.cubic)) =>
	interpolate(f, [a, b], [v0, v1], { ...cl, easing: e });

// linha levemente curva (traço de mão)
const curva = (a: P, b: P, flex = 6) => {
	const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
	const dx = b.x - a.x, dy = b.y - a.y, n = Math.hypot(dx, dy) || 1;
	return `M${a.x},${a.y} Q${mx - (dy / n) * flex},${my + (dx / n) * flex} ${b.x},${b.y}`;
};

// tempos
const T_TROPECA = 74;
const T_IMPACTO = 100;
const T_SOLTA = 80;
const T_BONK = 116;
const T_PHONE_CHAO = 126;

type Pose = {
	hip: P; rot: number; tronco: number; cabeca: number;
	coxaA: number; canelaA: number; coxaB: number; canelaB: number;
	bracoF: number; antF: number; bracoT: number; antT: number;
	squash: number;
};

function pose(f: number): Pose {
	const fase = (f / 16) * Math.PI * 2;
	if (f < T_TROPECA) {
		// andar saltitante, vidrado no celular
		const s = Math.sin(fase);
		const coxaA = 30 * s, coxaB = -30 * s;
		const canelaA = coxaA - Math.max(0, 55 * Math.sin(fase + 1.3));
		const canelaB = coxaB - Math.max(0, 55 * Math.sin(fase + 1.3 + Math.PI));
		const x = -120 + f * 6.4;
		// pé mais baixo encosta no chão
		const pA = Math.cos(rad(coxaA)) * L.coxa + Math.cos(rad(canelaA)) * L.canela;
		const pB = Math.cos(rad(coxaB)) * L.coxa + Math.cos(rad(canelaB)) * L.canela;
		const risada = f > 30 && f < 60 ? Math.sin(f * 1.6) * 3 : 0;
		return {
			hip: { x, y: CHAO - Math.max(pA, pB) - 6 - Math.abs(Math.sin(fase)) * 6 },
			rot: 0, tronco: 8 + Math.sin(fase * 2) * 2 + risada, cabeca: 22 + risada * 2,
			coxaA, canelaA, coxaB, canelaB,
			bracoF: 28, antF: 150 + Math.sin(fase * 2) * 4, bracoT: -18 * s, antT: -18 * s + 25,
			squash: 1,
		};
	}
	// tropeço + queda (gira em torno do quadril, gravidade = easeIn)
	const hip0 = { x: -120 + T_TROPECA * 6.4, y: CHAO - 226 };
	const q = interpolate(f, [T_TROPECA, T_IMPACTO], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
	const travou = ease(f, T_TROPECA, T_TROPECA + 6, 0, 1, Easing.out(Easing.back(2)));
	let rot = q * 92;
	let hip = { x: hip0.x + q * 110 + travou * 10, y: hip0.y + q * (226 - 64) - Math.sin(q * Math.PI) * 50 };
	// pernas: a de trás chuta pra cima, a da frente fica presa
	let coxaA = interpolate(q, [0, 1], [18, -8]), canelaA = interpolate(q, [0, 1], [0, -20]);
	let coxaB = interpolate(q, [0, 0.6, 1], [-25, -70, -15]), canelaB = interpolate(q, [0, 0.6, 1], [-40, -110, -30]);
	// braços em moinho
	const giro = (f - T_TROPECA) * 34;
	let bracoF = interpolate(q, [0, 1], [60, 150]) + Math.sin(rad(giro)) * 60 * (1 - q);
	let antF = bracoF + 30 + Math.sin(rad(giro * 1.3)) * 50 * (1 - q);
	let bracoT = -40 - giro * (1 - q) * 0.8;
	let antT = bracoT - 20;
	let cabeca = interpolate(q, [0, 1], [-10, -25]);
	let tronco = interpolate(q, [0, 1], [6, 0]);
	let squash = 1;
	if (f >= T_IMPACTO) {
		const d = f - T_IMPACTO;
		rot = 90 + Math.sin(d * 0.9) * 2.5 * Math.exp(-d * 0.18);
		squash = 1 - 0.16 * Math.exp(-d * 0.35) * Math.cos(d * 0.8);
		hip = { x: hip0.x + 110 + 10, y: CHAO - 64 };
		coxaA = -8; canelaA = -14;
		// perna de trás "desaba" e treme
		const treme = f > 104 && f < 114 ? Math.sin(f * 2.5) * 8 : 0;
		coxaB = ease(f, T_IMPACTO, T_IMPACTO + 8, -15, 5) + treme; canelaB = ease(f, T_IMPACTO, T_IMPACTO + 8, -30, -4) + treme;
		bracoF = 170; antF = 178; // braço esticado à frente (no chão)
		bracoT = ease(f, T_IMPACTO, T_IMPACTO + 6, -60, -10); antT = bracoT;
		cabeca = ease(f, T_IMPACTO, T_IMPACTO + 4, -25, 8);
		tronco = 0;
		// bonk do celular: cabeça afunda
		if (f >= T_BONK) cabeca = 8 + Math.exp(-(f - T_BONK) * 0.4) * 18;
		// final: levanta a cabeça e o braço com o celular
		if (f >= 128) {
			cabeca = ease(f, 128, 138, 8, -34, Easing.out(Easing.back(1.6)));
			bracoF = ease(f, 128, 140, 170, 205, Easing.out(Easing.back(1.4)));
			antF = ease(f, 128, 140, 178, 250, Easing.out(Easing.back(1.4)));
			const balanco = f > 140 ? Math.sin(f * 0.5) * 3 : 0;
			cabeca += balanco;
			coxaB = 5 + (f > 136 ? -30 * Math.max(0, Math.sin((f - 136) * 0.45)) : 0); // pezinho balançando
			canelaB = -4 + (f > 136 ? -70 * Math.max(0, Math.sin((f - 136) * 0.45)) : 0);
		}
	}
	return { hip, rot, tronco, cabeca, coxaA, canelaA, coxaB, canelaB, bracoF, antF, bracoT, antT, squash };
}

// ---------- rosto ----------
const Rosto: React.FC<{ f: number }> = ({ f }) => {
	const ink = { stroke: TINTA, strokeWidth: 8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
	const piscar = (f > 20 && f < 24) || (f > 56 && f < 60);
	if (f < T_TROPECA) {
		// olhos no celular, sorriso bobo
		return (
			<g>
				{piscar ? <><path d="M10,-6 l14,0" {...ink} /><path d="M34,-4 l12,0" {...ink} /></>
					: <><circle cx={18} cy={-4} r={6} fill={TINTA} /><circle cx={40} cy={-2} r={6} fill={TINTA} /></>}
				<path d={f > 30 && f < 60 ? "M14,18 Q30,40 46,16 Z" : "M16,20 Q30,32 44,18"} {...ink} fill={f > 30 && f < 60 ? TINTA : "none"} />
				<path d="M48,8 q8,4 6,12" {...ink} strokeWidth={5} />
			</g>
		);
	}
	if (f < T_IMPACTO) {
		// susto: olhos arregalados, boca em O
		return (
			<g>
				<circle cx={18} cy={-10} r={13} {...ink} /><circle cx={18} cy={-10} r={4} fill={TINTA} />
				<circle cx={46} cy={-8} r={13} {...ink} /><circle cx={46} cy={-8} r={4} fill={TINTA} />
				<path d="M6,-30 l18,4 M36,-28 l18,-2" {...ink} strokeWidth={6} />
				<ellipse cx={34} cy={26} rx={10} ry={14} {...ink} />
			</g>
		);
	}
	if (f < 132) {
		// tonto: espirais
		const g = (f * 25) % 360;
		const esp = "M0,0 m0,-2 a2,2 0 1,1 -0.1,0 m0,-5 a7,7 0 1,0 0.1,0";
		return (
			<g>
				<g transform={`translate(18,-6) rotate(${g})`}><path d={esp} {...ink} strokeWidth={5} /><circle r={11} {...ink} strokeWidth={5} /></g>
				<g transform={`translate(44,-4) rotate(${-g})`}><path d={esp} {...ink} strokeWidth={5} /><circle r={11} {...ink} strokeWidth={5} /></g>
				<path d="M18,26 q8,-8 14,0 t14,0" {...ink} strokeWidth={6} />
			</g>
		);
	}
	// final: feliz de novo, olhos ^^
	return (
		<g>
			<path d="M8,-2 l9,-10 l9,10" {...ink} /><path d="M34,0 l9,-10 l9,10" {...ink} />
			<path d="M14,16 Q30,38 46,14 Z" {...ink} fill={TINTA} />
			<path d="M-2,10 l8,2 M54,12 l8,0" {...ink} strokeWidth={4} stroke={ACENTO} />
		</g>
	);
};

// ---------- celular ----------
const Celular: React.FC<{ quebrado?: boolean; brilho?: number }> = ({ quebrado, brilho = 1 }) => (
	<g>
		<rect x={-22} y={-38} width={44} height={76} rx={9} fill={PAPEL} stroke={TINTA} strokeWidth={8} />
		<rect x={-13} y={-28} width={26} height={52} rx={3} fill={TELA} opacity={0.85 * brilho} />
		{quebrado && <path d="M-12,-22 l10,14 l-6,8 l14,10 M-2,-8 l12,-6" stroke={TINTA} strokeWidth={3} fill="none" />}
	</g>
);

// ---------- boneco ----------
const Boneco: React.FC<{ f: number; p: Pose; segurando: boolean }> = ({ f, p, segurando }) => {
	const o = { x: 0, y: 0 };
	const pescoco = seg(o, 180 + p.tronco, L.tronco);
	const cabecaC = seg(pescoco, 180 + p.tronco + p.cabeca * 0.4, L.pescoco + L.cabeca);
	const ombro = seg(o, 180 + p.tronco, L.tronco - 18);
	const kA = seg(o, p.coxaA, L.coxa), fA = seg(kA, p.canelaA, L.canela);
	const kB = seg(o, p.coxaB, L.coxa), fB = seg(kB, p.canelaB, L.canela);
	const cotF = seg(ombro, p.bracoF, L.braco), maoF = seg(cotF, p.antF, L.antebraco);
	const cotT = seg(ombro, p.bracoT, L.braco), maoT = seg(cotT, p.antT, L.antebraco);
	const s = { stroke: TINTA, strokeWidth: LW, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
	const membro = (a: P, b: P, c: P, flex = 5) => <path d={`${curva(a, b, flex)} ${curva(b, c, flex).replace(/^M[^Q]+/, "")}`} {...s} />;
	const pe = (pt: P, _ang: number) => <path d={`M${pt.x - 4},${pt.y} l26,2`} {...s} />;
	return (
		<g transform={`translate(${p.hip.x},${p.hip.y}) rotate(${p.rot}) scale(${2 - p.squash},${p.squash})`}>
			{membro(ombro, cotT, maoT)}
			{membro(o, kB, fB)}{pe(fB, p.canelaB)}
			<path d={curva(o, pescoco, 8)} {...s} />
			{membro(o, kA, fA)}{pe(fA, p.canelaA)}
			<g transform={`translate(${cabecaC.x},${cabecaC.y}) rotate(${p.tronco + p.cabeca})`}>
				<path d={`M0,${-L.cabeca} C${L.cabeca * 0.6},${-L.cabeca * 1.05} ${L.cabeca * 1.08},${-L.cabeca * 0.5} ${L.cabeca},0 S${L.cabeca * 0.5},${L.cabeca} 0,${L.cabeca} S${-L.cabeca},${L.cabeca * 0.5} ${-L.cabeca},0 S${-L.cabeca * 0.55},${-L.cabeca * 0.98} ${4},${-L.cabeca}`}
					{...s} fill={PAPEL} />
				{/* topete rebelde */}
				<path d={`M-6,${-L.cabeca} q-4,-26 14,-30 M6,${-L.cabeca} q10,-18 26,-14`} {...s} strokeWidth={9} />
				<Rosto f={f} />
			</g>
			{membro(ombro, cotF, maoF)}
			{segurando && (
				<g transform={`translate(${maoF.x},${maoF.y}) rotate(${-p.antF + 180 + (f >= T_IMPACTO ? 0 : 20)})`}>
					<Celular quebrado={f >= T_BONK} />
				</g>
			)}
		</g>
	);
};

// ---------- extras desenhados ----------
const Texto: React.FC<{ x: number; y: number; t: string; size?: number; rot?: number; cor?: string; esc?: number }> = ({ x, y, t, size = 90, rot = 0, cor = TINTA, esc = 1 }) => (
	<text x={x} y={y} transform={`rotate(${rot} ${x} ${y}) translate(${x * (1 - esc)},${y * (1 - esc)}) scale(${esc})`}
		fontFamily="Caveat" fontWeight={700} fontSize={size} fill={cor} textAnchor="middle" stroke={PAPEL} strokeWidth={10} paintOrder="stroke">{t}</text>
);

const Estrela: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => {
	const pts = Array.from({ length: 10 }, (_, i) => { const a = rad(i * 36 + rot); const rr = i % 2 ? r * 0.45 : r; return `${x + Math.sin(a) * rr},${y - Math.cos(a) * rr}`; });
	return <polygon points={pts.join(" ")} fill={PAPEL} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />;
};

const pop = (f: number, a: number) => interpolate(f, [a, a + 4, a + 7], [0, 1.25, 1], cl);

export const VideoInkDoodle: React.FC = () => {
	const frame = useCurrentFrame();
	const f = Math.floor(frame / 2) * 2; // animação em 2s (12/15 fps de desenho)
	const semente = Math.floor(frame / 3); // traço fervendo
	const p = pose(f);
	const s = { stroke: TINTA, strokeWidth: LW, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

	// tremor de câmera no impacto e no bonk
	const tremor = (t0: number, amp: number) => (f >= t0 && f < t0 + 10 ? Math.sin(f * 7.3) * amp * (1 - (f - t0) / 10) : 0);
	const shx = tremor(T_IMPACTO, 26) + tremor(T_BONK, 12);
	const shy = tremor(T_IMPACTO, 18) * 0.7 + tremor(T_BONK, 8);
	// zoom leve que acompanha a queda
	const zoom = interpolate(f, [0, T_TROPECA, T_IMPACTO, 150], [1, 1.04, 1.12, 1.18], cl);

	// celular voando (solto no tropeço, cai na cabeça, quica e para no chão)
	const lying = { hip: { x: -120 + T_TROPECA * 6.4 + 120, y: CHAO - 64 } };
	const cabecaChao = { x: lying.hip.x + L.tronco + L.pescoco + L.cabeca, y: CHAO - 34 - 40 };
	const solto = f >= T_SOLTA && f < 128;
	let cel = { x: 0, y: 0, r: 0 };
	if (solto) {
		if (f < T_BONK) {
			const u = (f - T_SOLTA) / (T_BONK - T_SOLTA);
			const x0 = -120 + T_TROPECA * 6.4 + 150, y0 = CHAO - 470;
			cel = { x: x0 + (cabecaChao.x - x0) * u, y: y0 + (cabecaChao.y - 70 - y0) * u - 520 * 4 * u * (1 - u) * 0.6, r: u * 900 };
		} else {
			const u = Math.min(1, (f - T_BONK) / (T_PHONE_CHAO - T_BONK));
			cel = { x: cabecaChao.x - 10 + u * 120, y: cabecaChao.y - 70 + (60 + 18) * u - 120 * 4 * u * (1 - u), r: 900 + u * 270 };
		}
	}
	const segurando = f < T_SOLTA || f >= 128;

	// pedra
	const pedraX = -120 + T_TROPECA * 6.4 + 70;

	return (
		<AbsoluteFill style={{ backgroundColor: PAPEL }}>
			<svg width={1080} height={1920} viewBox="0 0 1080 1920">
				<defs>
					<filter id="boil" x="-10%" y="-10%" width="120%" height="120%">
						<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={semente} result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
					</filter>
					<filter id="grao">
						<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} seed={2} />
						<feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0 0 0 0.18 0" />
					</filter>
					<radialGradient id="vinheta" cx="50%" cy="48%" r="70%">
						<stop offset="60%" stopColor="#000" stopOpacity={0} />
						<stop offset="100%" stopColor="#3a2a12" stopOpacity={0.14} />
					</radialGradient>
				</defs>
				<rect width={1080} height={1920} filter="url(#grao)" />
				{/* pautas leves de caderno */}
				{Array.from({ length: 24 }, (_, i) => <line key={i} x1={0} x2={1080} y1={120 + i * 76} y2={120 + i * 76} stroke="#9bb7d4" strokeWidth={2} opacity={0.35} />)}
				<line x1={110} x2={110} y1={0} y2={1920} stroke={ACENTO} strokeWidth={2} opacity={0.35} />

				<g transform={`translate(${540 + shx},${1250 + shy}) scale(${zoom}) translate(-540,-1250)`} filter="url(#boil)">
					{/* chão rabiscado */}
					<path d={`M-40,${CHAO} q140,-8 280,2 t300,-3 t320,4 t300,-2`} {...s} strokeWidth={10} />
					<path d={`M60,${CHAO + 30} l40,0 M330,${CHAO + 24} l70,0 M700,${CHAO + 34} l50,0 M900,${CHAO + 22} l60,0`} {...s} strokeWidth={6} />

					{/* pedra culpada */}
					<path d={`M${pedraX - 34},${CHAO} q-2,-34 22,-40 q30,-6 44,14 q8,14 2,26`} {...s} fill={PAPEL} strokeWidth={10} />
					<path d={`M${pedraX - 6},${CHAO - 26} l10,6`} {...s} strokeWidth={5} />

					{/* sombra rabiscada */}
					<ellipse cx={p.hip.x + (f >= T_IMPACTO ? 150 : 10)} cy={CHAO + 8} rx={f >= T_IMPACTO ? 260 : 90} ry={12} fill={TINTA} opacity={0.15} />

					{/* linhas de "vidrado" saindo do celular */}
					{f < T_TROPECA && [0, 1, 2].map((i) => {
						const pp = pose(f);
						const cx = pp.hip.x + 120, cy = pp.hip.y - 230;
						const k = ((f + i * 6) % 18) / 18;
						return <path key={i} d={`M${cx + k * 30},${cy - 40 - k * 60} q8,-10 0,-20`} {...s} strokeWidth={5} opacity={1 - k} stroke={ACENTO} />;
					})}
					{f >= 30 && f < 62 && <Texto x={p.hip.x + 30} y={p.hip.y - 450} t="hehe" size={78} rot={-8} esc={pop(f, 30)} />}
					{f >= 44 && f < 70 && <Texto x={p.hip.x + 200} y={p.hip.y - 380} t="♥" size={70} cor={ACENTO} esc={pop(f, 44)} />}

					{/* linhas de movimento do andar */}
					{f < T_TROPECA && f > 6 && [0, 1, 2].map((i) => <path key={i} d={`M${p.hip.x - 120 - i * 24},${p.hip.y - 160 + i * 70} l-60,0`} {...s} strokeWidth={6} opacity={0.6} />)}

					{/* susto "!" */}
					{f >= T_TROPECA + 2 && f < T_IMPACTO && <Texto x={p.hip.x + 60} y={p.hip.y - 470 + (f - T_TROPECA) * 6} t="!" size={170} cor={ACENTO} rot={10} esc={pop(f, T_TROPECA + 2)} />}

					{/* linhas de queda */}
					{f > T_TROPECA + 6 && f < T_IMPACTO && [0, 1, 2, 3].map((i) => <path key={i} d={`M${p.hip.x - 60 + i * 50},${p.hip.y - 330 + i * 30} q-30,-40 -20,-90`} {...s} strokeWidth={5} opacity={0.55} />)}

					<Boneco f={f} p={p} segurando={segurando} />

					{/* impacto: estrela de choque + poeira + POF */}
					{f >= T_IMPACTO && f < T_IMPACTO + 14 && (() => {
						const k = (f - T_IMPACTO) / 14;
						const cx = cabecaChao.x + 10, cy = CHAO - 20;
						return <g opacity={1 - k}>
							{Array.from({ length: 9 }, (_, i) => { const a = rad((i - 4) * 20); const r1 = 90 + k * 60, r2 = 150 + k * 140; return <path key={i} d={`M${cx + Math.sin(a) * r1},${cy - Math.cos(a) * r1} L${cx + Math.sin(a) * r2},${cy - Math.cos(a) * r2}`} {...s} strokeWidth={8} />; })}
							{[-1, 1].map((d) => [0, 1, 2].map((i) => <circle key={`${d}${i}`} cx={cx + d * (60 + k * 160 + i * 40)} cy={CHAO - 20 - i * 18 - k * 30} r={22 - i * 5} {...s} strokeWidth={6} fill={PAPEL} />))}
						</g>;
					})()}
					{f >= T_IMPACTO && f < T_IMPACTO + 22 && <Texto x={cabecaChao.x - 60} y={CHAO - 260} t="POF!" size={190} rot={-10} esc={pop(f, T_IMPACTO)} />}

					{/* celular voando */}
					{solto && <g transform={`translate(${cel.x},${cel.y}) rotate(${cel.r})`}><Celular quebrado={f >= T_BONK} /></g>}
					{solto && f < T_BONK && f > T_SOLTA + 2 && <path d={`M${cel.x - 20},${cel.y + 50} q-20,30 -60,40`} {...s} strokeWidth={5} opacity={0.6} />}

					{/* bonk */}
					{f >= T_BONK && f < T_BONK + 16 && <Texto x={cabecaChao.x + 120} y={cabecaChao.y - 190} t="tóinc" size={110} rot={12} cor={ACENTO} esc={pop(f, T_BONK)} />}
					{f >= T_BONK && f < 134 && [0, 1, 2].map((i) => {
						const a = rad(f * 14 + i * 120);
						return <Estrela key={i} x={cabecaChao.x + Math.cos(a) * 80} y={cabecaChao.y - 70 + Math.sin(a) * 22} r={20} rot={f * 10} />;
					})}

					{/* final: "tô bem" + joinha da tela */}
					{f >= 136 && <Texto x={540} y={CHAO - 430} t="tô bem 👍" size={130} rot={-4} esc={pop(f, 136)} />}
					{f >= 140 && <Texto x={cabecaChao.x + 200} y={CHAO - 270} t="♥" size={80} cor={ACENTO} esc={pop(f, 140)} />}
				</g>
				<rect width={1080} height={1920} fill="url(#vinheta)" />
			</svg>
		</AbsoluteFill>
	);
};
