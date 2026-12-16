// Composição "Estilos10": escolhe a direção de arte por r.estilo ("105"…"114") e toca as falas no tempo da voz.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Estilo, FPS, RoteiroE, cl } from "./base";
import { S105 } from "./s105_cinetica";
import { S106 } from "./s106_blueprint";
import { S107 } from "./s107_terminal";
import { S108 } from "./s108_jornal";
import { S109 } from "./s109_brutal";
import { S110 } from "./s110_saas";
import { S111 } from "./s111_dados";
import { S112 } from "./s112_riso";
import { S113 } from "./s113_metro";
import { S114 } from "./s114_chat";

export const ESTILOS10: Record<string, Estilo> = { "105": S105, "106": S106, "107": S107, "108": S108, "109": S109, "110": S110, "111": S111, "112": S112, "113": S113, "114": S114 };

const CenaLocal: React.FC<{ E: Estilo; r: RoteiroE; k: number; de: number; durF: number }> = ({ E, r, k, de, durF }) => {
	const f = useCurrentFrame();
	const C = E.Cena!;
	return <C fala={r.falas[k]} r={r} f={f} t={f / FPS} dur={durF / FPS} agora={(de + f) / FPS} k={k} total={r.falas.length} />;
};

export const VideoEstilos: React.FC<RoteiroE> = (r) => {
	const E = ESTILOS10[r.estilo] ?? S105;
	const frame = useCurrentFrame();
	const total = Math.round(r.duracao * FPS);
	const g = { r, f: frame, agora: frame / FPS };
	return (
		<AbsoluteFill style={{ background: E.cor, overflow: "hidden" }}>
			{E.Fundo && <E.Fundo {...g} />}
			{E.Cena && r.falas.map((fala, k) => {
				const de = Math.round(fala.t0 * FPS);
				const ate = k < r.falas.length - 1 ? Math.round(r.falas[k + 1].t0 * FPS) : total;
				const durF = Math.max(1, ate - de);
				const sobra = k < r.falas.length - 1 ? E.sobra ?? 0 : 0;
				return <Sequence key={k} from={de} durationInFrames={durF + sobra} layout="none"><AbsoluteFill><CenaLocal E={E} r={r} k={k} de={de} durF={durF} /></AbsoluteFill></Sequence>;
			})}
			{E.Global && <E.Global {...g} />}
			{E.Topo && <E.Topo {...g} />}
			{r.narracao && <Audio src={staticFile(r.narracao)} />}
			{r.trilha && <Audio src={staticFile(r.trilha)} loop volume={(fr) => (r.volumeTrilha ?? 0.06) * interpolate(fr, [0, 12, total - 24, total], [0.6, 1, 1, 0], cl)} />}
		</AbsoluteFill>
	);
};

export const calcularMetadadosEstilos10: CalculateMetadataFunction<RoteiroE> = ({ props }) => ({
	durationInFrames: Math.max(1, Math.round(props.duracao * FPS)),
});
