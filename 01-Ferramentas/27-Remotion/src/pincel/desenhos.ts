// Biblioteca de desenhos do estilo Pincel (traços do p5.brush, MIT: https://github.com/acamposuribe/p5.brush).
// Cada desenho = lista de operações numa caixa w×h. A mesma geometria serve para assar os PNGs (PincelAssar)
// e para a máscara que "desenha" o traço na tela (VideoPincel).
export type Pt = [number, number];
export type Op =
	| { t: "tinta"; p: Pt[]; c: string; a?: number } // cor chapada
	| { t: "agua"; p: Pt[]; c: string; a?: number; sangra?: number } // aquarela
	| { t: "hach"; p: Pt[]; c: string; d?: number; ang?: number; w?: number; b?: string }
	| { t: "traco"; p: Pt[]; c?: string; w?: number; b?: string; liso?: boolean };
export type Desenho = { w: number; h: number; ops: Op[] };

export const COR = {
	tinta: "#17101f", branco: "#fffaf0", vermelho: "#ff2038", laranja: "#ff7a00", amarelo: "#ffc800",
	verde: "#00b862", ciano: "#00b4ee", azul: "#2540ff", roxo: "#8424e0", rosa: "#ff1f8f", cinza: "#8d869a",
};

// ---------- geometria ----------
const elipse = (cx: number, cy: number, rx: number, ry = rx, n = 36, de = -Math.PI / 2, arco = Math.PI * 2): Pt[] =>
	Array.from({ length: n + 1 }, (_, i) => {
		const a = de + (arco * i) / n;
		return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as Pt;
	});
/** densifica um polígono: o pincel precisa de pontos para tremer e a máscara para desenhar */
const poli = (pts: Pt[], fecha = true, passo = 40): Pt[] => {
	const ps = fecha ? [...pts, pts[0]] : pts;
	const out: Pt[] = [ps[0]];
	for (let i = 1; i < ps.length; i++) {
		const [a, b] = [ps[i - 1], ps[i]];
		const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / passo));
		for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
	}
	return out;
};
const ret = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const tr = (p: Pt[], c: string = COR.tinta, w = 3.2, b = "charcoal"): Op => ({ t: "traco", p, c, w, b });
const caixa = (pts: Pt[], cor: string, w = 3.2, a = 255): Op[] => [{ t: "tinta", p: pts, c: cor, a }, tr(poli(pts), COR.tinta, w)];
const bola = (cx: number, cy: number, r: number, cor: string, w = 3.2, ry = r): Op[] => [
	{ t: "tinta", p: elipse(cx, cy, r, ry), c: cor },
	tr(elipse(cx, cy, r, ry, 40, -2.2, Math.PI * 2.12), COR.tinta, w),
];

// ---------- figuras ----------
const boneco = (cx: number, top: number, s: number, cor: string): Op[] => {
	const p = (x: number, y: number): Pt => [cx + x * s, top + y * s];
	const tronco: Pt[] = [p(-190, 600), p(-175, 420), p(-120, 330), p(-40, 300), p(40, 300), p(120, 330), p(175, 420), p(190, 600)];
	return [
		{ t: "tinta", p: tronco, c: cor },
		{ t: "hach", p: tronco, c: COR.tinta, d: 26, ang: 50, w: 1 },
		tr(poli(tronco), COR.tinta, 3.6),
		...bola(cx, top + 165 * s, 120 * s, "#ffd2a8", 3.6),
		tr(elipse(cx, top + 150 * s, 125 * s, 118 * s, 20, Math.PI * 1.02, Math.PI * 0.96), COR.tinta, 7),
		tr(elipse(cx - 42 * s, top + 170 * s, 9 * s), COR.tinta, 4),
		tr(elipse(cx + 42 * s, top + 170 * s, 9 * s), COR.tinta, 4),
		tr(elipse(cx, top + 200 * s, 45 * s, 30 * s, 12, 0.35, 2.45), COR.tinta, 3),
	];
};

const robo = (cor: string): Desenho => ({
	w: 500, h: 500,
	ops: [
		{ t: "agua", p: elipse(250, 260, 215, 215, 20), c: cor, a: 90, sangra: 0.25 },
		tr(poli([[250, 140], [250, 75]], false), COR.tinta, 3),
		...bola(250, 62, 24, COR.amarelo),
		...caixa([[120, 150], [175, 130], [330, 132], [382, 152], [390, 330], [340, 372], [160, 370], [112, 328]], cor, 3.6),
		...caixa([[150, 190], [350, 188], [352, 300], [148, 302]], COR.tinta, 2),
		{ t: "tinta", p: elipse(205, 238, 24, 28), c: COR.branco },
		{ t: "tinta", p: elipse(298, 238, 24, 28), c: COR.branco },
		tr(elipse(250, 260, 42, 22, 12, 0.3, 2.5), COR.branco, 3, "marker"),
		...caixa(ret(78, 220, 36, 80), COR.amarelo, 2.4),
		...caixa(ret(386, 220, 36, 80), COR.amarelo, 2.4),
		tr(poli([[190, 400], [180, 450]], false), COR.tinta, 4),
		tr(poli([[310, 400], [322, 450]], false), COR.tinta, 4),
	],
});

const janelas: Op[] = [];
for (let l = 0; l < 4; l++) for (let c = 0; c < 3; c++) janelas.push(...caixa(ret(245 + c * 115, 215 + l * 115, 75, 70), (l + c) % 3 === 0 ? COR.amarelo : COR.ciano, 2));

const splash = (cor: string): Desenho => ({
	w: 900, h: 900,
	ops: [
		{ t: "agua", p: elipse(450, 450, 330, 300, 14), c: cor, a: 150, sangra: 0.38 },
		{ t: "agua", p: elipse(520, 400, 220, 240, 11), c: cor, a: 110, sangra: 0.45 },
		{ t: "agua", p: elipse(360, 530, 190, 170, 10), c: cor, a: 100, sangra: 0.3 },
	],
});

const pincelada = (cor: string): Desenho => ({
	w: 1000, h: 260,
	ops: [
		{ t: "tinta", p: [[40, 90], [300, 62], [640, 74], [955, 52], [935, 120], [970, 175], [700, 185], [380, 205], [55, 190], [75, 140]], c: cor },
		...[0, 1, 2, 3, 4, 5].map((i): Op => tr(poli([[20 + (i % 3) * 18, 68 + i * 27], [330, 52 + i * 28], [690, 70 + i * 24], [985 - (i % 2) * 40, 48 + i * 28]], false), cor, 9, "marker")),
	],
});

const raios: Op[] = Array.from({ length: 22 }, (_, i) => {
	const a = (i / 22) * Math.PI * 2;
	const r0 = 250 + (i % 3) * 35, r1 = 440 + ((i * 7) % 5) * 12;
	return tr(poli([[450 + Math.cos(a) * r0, 450 + Math.sin(a) * r0], [450 + Math.cos(a) * r1, 450 + Math.sin(a) * r1]], false), [COR.amarelo, COR.laranja, COR.rosa][i % 3], 9, "marker");
});

export const DESENHOS: Record<string, Desenho> = {
	pessoa: { w: 600, h: 680, ops: [{ t: "agua", p: elipse(300, 330, 255, 280, 14), c: COR.amarelo, a: 120, sangra: 0.3 }, ...boneco(300, 50, 1, COR.vermelho)] },
	equipe: { w: 900, h: 520, ops: [...boneco(180, 90, 0.6, COR.azul), ...boneco(720, 90, 0.6, COR.verde), ...boneco(450, 40, 0.72, COR.roxo)] },
	socio: {
		w: 600, h: 600,
		ops: [...boneco(180, 120, 0.72, COR.azul), ...boneco(420, 120, 0.72, COR.verde),
			...caixa([[215, 470], [300, 430], [385, 470], [350, 520], [250, 520]], "#ffd2a8", 3)],
	},
	dupla: { w: 800, h: 520, ops: [...boneco(240, 55, 0.74, COR.rosa), ...boneco(560, 55, 0.74, COR.ciano)] },
	escritorio: {
		w: 800, h: 800,
		ops: [
			{ t: "agua", p: elipse(400, 430, 340, 340, 16), c: COR.ciano, a: 90, sangra: 0.3 },
			...caixa(ret(200, 160, 400, 580), COR.laranja, 4), ...caixa(ret(160, 120, 480, 55), COR.vermelho, 3.6), ...janelas,
			...caixa(ret(350, 650, 100, 90), COR.tinta, 3), tr(poli([[60, 745], [750, 738]], false), COR.tinta, 6),
		],
	},
	xis: {
		w: 700, h: 700,
		ops: [
			{ t: "tinta", p: [[60, 130], [140, 55], [650, 560], [575, 645]], c: COR.vermelho },
			{ t: "tinta", p: [[560, 55], [645, 135], [135, 650], [55, 570]], c: COR.vermelho },
			tr(poli([[90, 90], [350, 345], [620, 615]], false), COR.vermelho, 22, "marker"),
			tr(poli([[615, 85], [360, 355], [85, 625]], false), COR.vermelho, 22, "marker"),
			tr(poli([[75, 115], [330, 380], [600, 625]], false), COR.tinta, 5), tr(poli([[600, 70], [340, 335], [80, 590]], false), COR.tinta, 5),
		],
	},
	roboA: robo(COR.ciano), roboB: robo(COR.rosa), roboC: robo(COR.verde), roboD: robo(COR.laranja), roboE: robo(COR.roxo),
	moeda: {
		w: 600, h: 600,
		ops: [
			...bola(300, 300, 255, COR.amarelo, 5),
			{ t: "hach", p: elipse(300, 300, 250), c: COR.laranja, d: 24, ang: 40, w: 2 },
			...bola(300, 300, 185, "#ffdd33", 3),
			tr(poli([[368, 218], [320, 192], [245, 205], [228, 255], [275, 290], [345, 310], [375, 360], [340, 400], [275, 410], [222, 380]], false, 20), COR.tinta, 4.5),
			tr(poli([[298, 150], [298, 450]], false), COR.tinta, 3.5),
		],
	},
	ficha: {
		w: 500, h: 500,
		ops: [
			...bola(250, 250, 215, COR.vermelho, 4),
			...[0, 1, 2, 3, 4, 5].flatMap((i) => {
				const a = (i / 6) * Math.PI * 2;
				const q = (r: number, d: number): Pt => [250 + Math.cos(a + d) * r, 250 + Math.sin(a + d) * r];
				return [{ t: "tinta", p: [q(150, -0.17), q(213, -0.15), q(213, 0.15), q(150, 0.17)], c: COR.branco } as Op];
			}),
			...bola(250, 250, 128, COR.branco, 3),
			tr(poli([[215, 215], [250, 190], [290, 215], [285, 250], [250, 270], [248, 300]], false, 18), COR.tinta, 7),
			tr(elipse(248, 335, 7), COR.tinta, 7),
		],
	},
	calendario: {
		w: 700, h: 700,
		ops: [
			...caixa(ret(70, 110, 560, 520), COR.branco, 4.5), ...caixa(ret(70, 110, 560, 135), COR.vermelho, 4),
			...[190, 350, 510].flatMap((x) => [tr(poli([[x, 60], [x, 160]], false), COR.tinta, 7)]),
			tr(poli([[75, 570], [200, 600], [330, 620]], false), COR.cinza, 2),
		],
	},
	circulo: { w: 900, h: 500, ops: [tr(elipse(450, 250, 400, 200, 60, -2.6, Math.PI * 2.25), COR.vermelho, 12, "marker"), tr(elipse(458, 244, 415, 188, 60, -2.2, Math.PI * 1.9), COR.vermelho, 4)] },
	seta: {
		w: 700, h: 700,
		ops: [
			{ t: "tinta", p: [[60, 560], [300, 380], [380, 450], [540, 230], [470, 190], [650, 70], [660, 300], [600, 270], [400, 560], [310, 485], [110, 640]], c: COR.verde },
			tr(poli([[60, 560], [300, 380], [380, 450], [540, 230], [470, 190], [650, 70], [660, 300], [600, 270], [400, 560], [310, 485], [110, 640]]), COR.tinta, 4.5),
		],
	},
	barraBaixa: { w: 360, h: 800, ops: [{ t: "tinta", p: ret(60, 400, 240, 370), c: COR.ciano }, { t: "hach", p: ret(60, 400, 240, 370), c: COR.azul, d: 26, ang: 45, w: 2.5 }, tr(poli(ret(60, 400, 240, 370)), COR.tinta, 4), tr(poli([[20, 772], [340, 768]], false), COR.tinta, 6)] },
	barraAlta: { w: 360, h: 800, ops: [{ t: "tinta", p: ret(60, 180, 240, 590), c: COR.rosa }, { t: "hach", p: ret(60, 180, 240, 590), c: COR.vermelho, d: 26, ang: 45, w: 2.5 }, tr(poli(ret(60, 180, 240, 590)), COR.tinta, 4), tr(poli([[20, 772], [340, 768]], false), COR.tinta, 6)] },
	foguete: {
		w: 600, h: 800,
		ops: [
			{ t: "agua", p: [[230, 600], [370, 600], [430, 770], [300, 700], [180, 780]], c: COR.laranja, a: 220, sangra: 0.35 },
			{ t: "tinta", p: [[255, 590], [345, 590], [300, 730]], c: COR.amarelo },
			...caixa([[200, 420], [90, 590], [220, 560]], COR.vermelho), ...caixa([[400, 420], [510, 590], [380, 560]], COR.vermelho),
			...caixa([[300, 40], [370, 130], [415, 270], [400, 480], [370, 590], [230, 590], [200, 480], [185, 270], [230, 130]], COR.branco, 4.5),
			...bola(300, 290, 65, COR.ciano, 4),
		],
	},
	frasco: {
		w: 500, h: 700,
		ops: [
			...caixa(ret(165, 60, 170, 90), COR.azul, 4),
			...caixa([[130, 190], [180, 150], [320, 150], [370, 190], [382, 620], [340, 655], [160, 655], [118, 620]], COR.verde, 4),
			...caixa(ret(135, 300, 230, 220), COR.branco, 3),
			{ t: "tinta", p: [[222, 340], [278, 340], [278, 382], [320, 382], [320, 438], [278, 438], [278, 480], [222, 480], [222, 438], [180, 438], [180, 382], [222, 382]], c: COR.vermelho },
		],
	},
	dinheiro: {
		w: 800, h: 640,
		// leque sem sobreposição: o traço fica numa camada só, notas empilhadas "vazariam" umas nas outras
		ops: ([[70, 40, -26, "#00d976"], [150, 240, 8, COR.verde], [60, 440, -14, "#00d976"]] as [number, number, number, string][]).flatMap(([x, y, d, cor]) => [
			...caixa([[x, y + 30], [x + 560, y + 30 + d], [x + 570, y + 160 + d], [x + 10, y + 160]], cor, 3.6),
			...bola(x + 285, y + 95 + d / 2, 46, COR.amarelo, 2.6),
			tr(poli([[x + 302, y + 76 + d / 2], [x + 268, y + 82 + d / 2], [x + 285, y + 97 + d / 2], [x + 302, y + 110 + d / 2], [x + 266, y + 116 + d / 2]], false, 12), COR.tinta, 2.4),
		]),
	},
	alerta: {
		w: 700, h: 640,
		ops: [
			...caixa([[350, 40], [670, 590], [30, 595]], COR.amarelo, 7),
			{ t: "tinta", p: [[312, 220], [390, 220], [372, 420], [330, 420]], c: COR.tinta },
			{ t: "tinta", p: elipse(350, 495, 44), c: COR.tinta },
		],
	},
	envelope: {
		w: 800, h: 560,
		ops: [
			...caixa(ret(60, 80, 680, 420), COR.branco, 4.5),
			tr(poli([[60, 85], [400, 340], [738, 82]], false), COR.tinta, 4),
			tr(poli([[62, 495], [300, 270]], false), COR.tinta, 3), tr(poli([[736, 495], [500, 268]], false), COR.tinta, 3),
			...bola(400, 335, 74, COR.vermelho, 4),
		],
	},
	medico: {
		w: 600, h: 700,
		ops: [
			...boneco(300, 70, 1, COR.branco),
			{ t: "tinta", p: ret(275, 480, 50, 110), c: COR.vermelho }, { t: "tinta", p: ret(245, 510, 110, 50), c: COR.vermelho },
			tr(poli([[210, 385], [215, 470], [265, 520]], false), COR.azul, 7, "marker"), ...bola(272, 530, 24, COR.ciano, 3),
			{ t: "hach", p: elipse(300, 235, 118), c: COR.roxo, d: 17, ang: -35, w: 2.5 },
		],
	},
	interrogacao: {
		w: 500, h: 700,
		ops: [
			tr(poli([[125, 210], [175, 105], [290, 80], [385, 145], [378, 255], [285, 330], [250, 400], [248, 480]], false, 22), COR.roxo, 34, "marker"),
			...bola(250, 600, 46, COR.roxo, 4),
			tr(poli([[135, 190], [190, 100], [300, 88], [392, 165], [365, 262], [270, 345], [262, 470]], false, 22), COR.tinta, 5),
		],
	},
	rede: {
		w: 900, h: 800,
		ops: [
			...([[150, 150], [750, 130], [110, 620], [780, 640], [450, 80]] as Pt[]).map((p) => tr(poli([[450 + ((p[0] - 450) * 140) / Math.hypot(p[0] - 450, p[1] - 420), 420 + ((p[1] - 420) * 140) / Math.hypot(p[0] - 450, p[1] - 420)], p], false), COR.tinta, 4)),
			...bola(450, 420, 135, COR.vermelho, 5), ...bola(150, 150, 85, COR.ciano), ...bola(750, 130, 85, COR.verde),
			...bola(110, 620, 85, COR.amarelo), ...bola(780, 640, 85, COR.roxo), ...bola(450, 90, 62, COR.laranja),
		],
	},
	timao: {
		w: 800, h: 800,
		ops: [
			...[0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => {
				const a = (i / 8) * Math.PI * 2;
				const q = (r: number): Pt => [400 + Math.cos(a) * r, 400 + Math.sin(a) * r];
				const lado = (r: number, s: number): Pt => [q(r)[0] - Math.sin(a) * s, q(r)[1] + Math.cos(a) * s];
				const raio = (r0: number, r1: number): Op[] => [{ t: "tinta", p: [lado(r0, -17), lado(r1, -17), lado(r1, 17), lado(r0, 17)], c: "#a85a14" }, tr(poli([lado(r0, -17), lado(r1, -17)], false), COR.tinta, 2.6), tr(poli([lado(r0, 17), lado(r1, 17)], false), COR.tinta, 2.6)];
				return [...raio(285, 345), ...raio(85, 215), ...bola(q(358)[0], q(358)[1], 30, COR.amarelo)];
			}),
			{ t: "tinta", p: [...elipse(400, 400, 283, 283, 60), ...elipse(400, 400, 217, 217, 60).reverse()], c: "#d97a1e" }, tr(elipse(400, 400, 285, 285, 60), COR.tinta, 4), tr(elipse(400, 400, 215, 215, 60), COR.tinta, 4),
			...bola(400, 400, 85, COR.vermelho, 5),
		],
	},
	balao: {
		w: 800, h: 620,
		ops: [
			...caixa([[80, 130], [160, 55], [640, 50], [725, 130], [730, 370], [650, 445], [350, 450], [180, 580], [220, 445], [150, 440], [75, 365]], COR.branco, 5),
		],
	},
	explosao: { w: 900, h: 900, ops: raios },
	sublinhado: { w: 900, h: 140, ops: [tr(poli([[30, 80], [260, 55], [560, 70], [870, 40]], false), COR.amarelo, 16, "marker"), tr(poli([[80, 112], [380, 90], [820, 92]], false), COR.rosa, 8, "marker")] },
	splashVermelho: splash(COR.vermelho), splashAmarelo: splash(COR.amarelo), splashAzul: splash(COR.azul), splashCiano: splash(COR.ciano),
	splashRosa: splash(COR.rosa), splashVerde: splash(COR.verde), splashRoxo: splash(COR.roxo), splashLaranja: splash(COR.laranja),
	faixaAmarela: pincelada(COR.amarelo), faixaVermelha: pincelada(COR.vermelho), faixaAzul: pincelada(COR.azul),
	faixaRosa: pincelada(COR.rosa), faixaPreta: pincelada(COR.tinta), faixaVerde: pincelada(COR.verde), faixaBranca: pincelada(COR.branco),
};
