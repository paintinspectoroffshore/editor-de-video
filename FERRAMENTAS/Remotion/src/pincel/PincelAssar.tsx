// Assa um desenho do estilo Pincel num PNG transparente com os pincéis reais do p5.brush (build standalone, WebGL2).
// Rodado por assar.mjs (renderStill): uma imagem por desenho/camada/semente. O vídeo só anima os PNGs (rápido).
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, CalculateMetadataFunction, continueRender, delayRender, cancelRender } from "remotion";
// @ts-ignore: o pacote não publica tipos para o build standalone
import * as brush from "p5.brush/standalone";
import { DESENHOS, Op } from "./desenhos";

export type PropsAssar = { nome: string; camada: "cor" | "linha"; semente: number };

const hex = (c: string) => c;

function pintar(op: Op, semente: number) {
	// leve tremor por semente: cada versão da linha é um redesenho à mão ("boil")
	const treme = (i: number, j: number) => (Math.sin((i + 1) * 12.9898 + j * 78.233 + semente * 37.7) * 43758.5453) % 1;
	const pts = op.p.map(([x, y], i) => (op.t === "traco" ? [x + treme(i, 1) * 2.6, y + treme(i, 2) * 2.6] : [x, y]));
	brush.noStroke();
	brush.noFill();
	brush.noHatch();
	brush.noWash();
	brush.noField();
	if (op.t === "traco") {
		brush.set(op.b ?? "charcoal", hex(op.c ?? "#17101f"), op.w ?? 3);
		// pressão: entra fino, engorda no meio, sai fino
		const n = pts.length - 1;
		brush.spline(pts.map(([x, y], i) => [x, y, 0.85 + 0.45 * Math.sin((i / Math.max(1, n)) * Math.PI)]), op.liso === false ? 0 : 0.25);
		return;
	}
	if (op.t === "tinta") brush.wash(op.c, op.a ?? 255);
	if (op.t === "agua") {
		brush.fill(op.c, op.a ?? 120);
		brush.fillBleed(op.sangra ?? 0.2, "out");
		brush.fillTexture(0.55, 0.45);
	}
	if (op.t === "hach") {
		brush.hatchStyle(op.b ?? "2B", op.c, op.w ?? 1.5);
		brush.hatch(op.d ?? 20, op.ang ?? 45, { rand: 0.15 });
	}
	brush.polygon(pts);
}

export const PincelAssar: React.FC<PropsAssar> = ({ nome, camada, semente }) => {
	const d = DESENHOS[nome] ?? DESENHOS.pessoa;
	const ref = useRef<HTMLCanvasElement>(null);
	const [alca] = useState(() => delayRender("p5.brush"));
	useLayoutEffect(() => {
		try {
			const cv = ref.current!;
			brush.load(cv);
			brush.angleMode(brush.DEGREES);
			brush.scaleBrushes(2.3);
			brush.seed(`${nome}-${camada}-${semente}`.length * 97 + semente * 1009 + nome.charCodeAt(0));
			brush.noiseSeed(semente * 31 + nome.length);
			brush.clear();
			brush.push();
			brush.translate(-d.w / 2, -d.h / 2);
			for (const op of d.ops) {
				if ((op.t === "traco") !== (camada === "linha")) continue;
				pintar(op, semente);
				if (op.t !== "traco") brush.render(); // seca entre manchas: cores não viram lama
			}
			brush.pop();
			brush.render();
			requestAnimationFrame(() => requestAnimationFrame(() => continueRender(alca)));
		} catch (e) {
			cancelRender(e as Error);
		}
	}, [alca, camada, d, nome, semente]);
	return (
		<AbsoluteFill>
			<canvas ref={ref} width={d.w} height={d.h} style={{ width: d.w, height: d.h }} />
		</AbsoluteFill>
	);
};

export const calcularMetadadosAssar: CalculateMetadataFunction<PropsAssar> = ({ props }) => {
	const d = DESENHOS[props.nome] ?? DESENHOS.pessoa;
	return { width: d.w, height: d.h, durationInFrames: 1 };
};
