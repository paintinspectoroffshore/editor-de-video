// 111 · INFOGRÁFICO DE DADOS (jornalismo de dados): papel salmão #FFF1E5, tinta #33302E, título serifado (Fraunces) que é a frase dita,
// gráfico de verdade em toda cena (eixo, marcas, anotação com fio), cor só com significado (azul = fato, vermelho = destaque),
// barras com mola sem quique e linhas por stroke-dashoffset; pé com "Fonte:" e "Gráfico:". Sem número inventado.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { loadFont as fr } from "@remotion/google-fonts/Fraunces";
import { loadFont as ip } from "@remotion/google-fonts/IBMPlexSans";
import { CenaProps, Estilo, FPS, W, avatar, cl, ease, ehDestaque, foto, mola, nome, perfil, sem } from "./base";

const { fontFamily: SERIF } = fr("normal", { weights: ["600", "800"], subsets: ["latin", "latin-ext"] });
const { fontFamily: PLEX } = ip("normal", { weights: ["400", "600"], subsets: ["latin", "latin-ext"] });
const PAPEL = "#FFF1E5", TINTA = "#33302E", GRADE = "#E6D9CE", AZUL = "#0F5499", VERM = "#CC0000", CINZA = "#807973";

const Titulo: React.FC<{ p: CenaProps; tam: number }> = ({ p, tam }) => (
	<div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: tam, lineHeight: 1.08, color: TINTA, letterSpacing: "-0.01em" }}>
		{p.fala.palavras.map((w, i) => {
			const k = interpolate((p.agora - w.start) * FPS, [-1, 5], [0, 1], cl);
			const d = ehDestaque(w.word, p.fala);
			return <span key={i} style={{ opacity: 0.12 + 0.88 * k, color: d ? VERM : undefined, fontWeight: d ? 800 : undefined }}>{sem(w.word)} </span>;
		})}
	</div>
);

const Cena: React.FC<CenaProps> = (p) => {
	const { fala, f, dur, r, k: idx } = p;
	const durF = dur * FPS;
	const g = interpolate(f, [4, 26], [0, 1], { ...cl, easing: ease });
	const sai = interpolate(f, [durF - 4, durF], [1, 0], cl);
	const tam = fala.texto.length > 70 ? 60 : fala.texto.length > 40 ? 72 : 92;
	const CW = W - 160;
	let grafico: React.ReactNode = null;
	if (fala.tipo === "numero" && fala.num) {
		const a = Number(fala.num), b = Number(fala.num2 ?? fala.num);
		const ini = Math.floor((Math.min(a, b) - 20) / 10) * 10, fim = Math.ceil((Math.max(a, b) + 20) / 10) * 10;
		const X = (v: number) => ((v - ini) / (fim - ini)) * CW;
		const ticks: number[] = []; for (let v = ini; v <= fim; v += Math.max(10, Math.round((fim - ini) / 6 / 10) * 10)) ticks.push(v);
		const ka = mola(f, 6, { damping: 200 }), kb = mola(f, 16, { damping: 200 });
		grafico = <svg width={CW} height={520} style={{ overflow: "visible" }}>
			{ticks.map((v) => <g key={v}><line x1={X(v)} y1={60} x2={X(v)} y2={420} stroke={GRADE} strokeWidth={2} /><text x={X(v)} y={470} fontFamily={PLEX} fontSize={30} fill={CINZA} textAnchor="middle">{v}</text></g>)}
			<line x1={0} y1={420} x2={CW * g} y2={420} stroke={TINTA} strokeWidth={4} />
			<rect x={X(a) - 34} y={420 - 300 * ka} width={68} height={300 * ka} fill={AZUL} />
			<text x={X(a)} y={400 - 300 * ka} fontFamily={SERIF} fontWeight={800} fontSize={64} fill={AZUL} textAnchor="middle" opacity={ka}>{fala.num}</text>
			{fala.num2 && <><rect x={X(b) - 34} y={420 - 300 * kb} width={68} height={300 * kb} fill={VERM} />
				<text x={X(b)} y={400 - 300 * kb} fontFamily={SERIF} fontWeight={800} fontSize={64} fill={VERM} textAnchor="middle" opacity={kb}>{fala.num2}</text>
				<path d={`M${X(a)} 30 H${X(b)}`} stroke={TINTA} strokeWidth={2} strokeDasharray="8 8" opacity={interpolate(f, [26, 34], [0, 1], cl)} />
				<text x={(X(a) + X(b)) / 2} y={18} fontFamily={PLEX} fontWeight={600} fontSize={32} fill={TINTA} textAnchor="middle" opacity={interpolate(f, [26, 34], [0, 1], cl)}>{b - a} anos</text></>}
			<text x={X(a)} y={510} fontFamily={PLEX} fontSize={26} fill={AZUL} textAnchor="middle">{fala.rotulo}</text>
			{fala.num2 && <text x={X(b)} y={510} fontFamily={PLEX} fontSize={26} fill={VERM} textAnchor="middle">{fala.rotulo2}</text>}
		</svg>;
	} else if (fala.tipo === "compara") {
		grafico = <div>{[[fala.rotulo ?? "Antes", fala.a, AZUL, fala.foto, 4], [fala.rotulo2 ?? "Depois", fala.b, VERM, fala.fotoB, 12]].map(([rt, v, c, ft, at], j) => {
			const kk = mola(f, Number(at), { damping: 200 });
			return <div key={j} style={{ marginBottom: 46 }}>
				<div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: PLEX, fontSize: 32, color: TINTA }}>{ft && <Img src={foto(r, String(ft))} style={{ width: 70, height: 70, objectFit: "contain" }} />}<b style={{ fontWeight: 600 }}>{rt}</b> · {v}</div>
				<div style={{ height: 84, background: GRADE, marginTop: 12 }}><div style={{ height: "100%", width: `${kk * 100}%`, background: String(c) }} /></div>
			</div>;
		})}
			<div style={{ fontFamily: PLEX, fontWeight: 600, fontSize: 34, color: TINTA, opacity: interpolate(f, [24, 32], [0, 1], cl) }}>= {fala.b}</div></div>;
	} else if (fala.tipo === "pergunta") {
		grafico = <div style={{ display: "flex", gap: 60, alignItems: "flex-end", height: 460, borderBottom: `4px solid ${TINTA}` }}>
			{["Sim", "Não"].map((t, j) => { const h = 380 * (0.35 + 0.25 * Math.sin(f / 9 + j * 2)) * g;
				return <div key={t} style={{ flex: 1, textAlign: "center" }}><div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 90, color: j ? AZUL : VERM }}>?</div><div style={{ height: h, background: j ? AZUL : VERM }} /><div style={{ fontFamily: PLEX, fontSize: 36, marginTop: 10, transform: "translateY(60px)" }}>{t}</div></div>; })}
		</div>;
	} else if (fala.tipo === "cta") {
		grafico = <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
			<Img src={avatar(r)} style={{ width: 300, height: 300, borderRadius: "50%", objectFit: "cover", border: `6px solid ${AZUL}` }} />
			<div><div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 80, color: TINTA }}>{nome(r)}</div>
				<div style={{ fontFamily: PLEX, fontSize: 40, color: AZUL }}>{perfil(r)}</div>
				<div style={{ fontFamily: PLEX, fontWeight: 600, fontSize: 40, background: VERM, color: "#fff", padding: "14px 30px", marginTop: 26, display: "inline-block", transform: `scale(${mola(f, 12, { damping: 200 })})` }}>+ Seguir</div></div>
		</div>;
	} else if (fala.foto) {
		const kk = mola(f, 4, { damping: 200 });
		grafico = <div style={{ position: "relative" }}><Img src={foto(r, fala.foto)} style={{ position: "absolute", left: 60, top: 50, width: 540, height: 540, objectFit: "contain", opacity: kk, zIndex: 1 }} /><svg width={CW} height={640} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}>
			<circle cx={330} cy={320} r={290} fill="#F2DFCE" />
			<path d={`M520 200 L${520 + 180 * g} ${200 - 120 * g}`} stroke={TINTA} strokeWidth={3} /><circle cx={520} cy={200} r={9} fill={VERM} />
			<text x={720} y={70} fontFamily={PLEX} fontWeight={600} fontSize={36} fill={VERM} opacity={g}>{(fala.destaque?.[0] ?? "").toUpperCase()}</text>
			<text x={720} y={112} fontFamily={PLEX} fontSize={28} fill={CINZA} opacity={g}>anotação</text>
		</svg></div>;
	} else {
		grafico = <svg width={CW} height={400}><path d={`M0 360 C 200 360, 300 80, ${CW / 2} 80 S ${CW - 200} 360, ${CW} 360`} fill="none" stroke={AZUL} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
			<line x1={0} y1={362} x2={CW} y2={362} stroke={TINTA} strokeWidth={3} /></svg>;
	}
	return <AbsoluteFill style={{ background: PAPEL, opacity: sai }}>
		<div style={{ position: "absolute", left: 80, right: 80, top: 150 }}>
			<div style={{ width: 90, height: 12, background: TINTA, marginBottom: 26 }} />
			<div style={{ fontFamily: PLEX, fontWeight: 600, fontSize: 28, color: CINZA, letterSpacing: "0.1em", marginBottom: 14 }}>GRÁFICO {idx + 1} · {(r.tema ?? "dados").toUpperCase()}</div>
			{fala.tipo !== "cta" ? <Titulo p={p} tam={tam} /> : <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 84, color: TINTA }}>Um dado novo por dia.</div>}
		</div>
		<div style={{ position: "absolute", left: 80, right: 80, top: 820 }}>{grafico}</div>
		<div style={{ position: "absolute", left: 80, right: 80, bottom: 150, borderTop: `2px solid ${GRADE}`, paddingTop: 16, fontFamily: PLEX, fontSize: 26, color: CINZA, display: "flex", justifyContent: "space-between" }}>
			<span>{fala.fonte ? `Fonte: ${fala.fonte}` : " "}</span><span>Gráfico: {perfil(r)}</span></div>
	</AbsoluteFill>;
};

export const S111: Estilo = { nome: "Infográfico de dados", cor: PAPEL, Cena };
