// Doodles refinados, parte 28 (16/12/2026: vídeo "efeito-ikea", o museu de obras tortas feitas em casa). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, pt, rot } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const moeda = (x: number, y: number, r: number): P[] => [...c("laranja", circ(x, y, r), circ(x, y, r * .66)), ...c("grafite", lin([x - r * .2, y - r * .3], [x - r * .2, y + r * .3]))];

// estante torta no pedestal de museu, cordão de isolamento e plaquinha da obra
const estante_museu: P[] = [
	...c("grafite", rr(70, 306, 260, 66, 4), lin([70, 306], [330, 306])),
	...c("cinza", hach(74, 332, 252, 38, 8)),
	...c("grafite", ...[
		lin([110, 60], [110, 300]), lin([290, 60], [290, 300]),
		lin([110, 60], [290, 60]), lin([110, 134], [200, 148], [290, 134]), lin([110, 214], [290, 214]), lin([110, 300], [290, 300]),
	].map((p) => rot(p, -9, 200, 300))),
	...c("azul", ...[rr(124, 80, 26, 52, 2), rr(154, 90, 20, 42, 2), rr(180, 72, 28, 60, 2)].map((p) => rot(p, -9, 200, 300))),
	...c("vermelho", ...[rr(128, 164, 44, 48, 4)].map((p) => rot(p, -9, 200, 300))),
	...c("verde", ...[rr(220, 168, 46, 46, 23)].map((p) => rot(p, -9, 200, 300))),
	...c("grafite", lin([20, 238], [20, 382]), lin([380, 238], [380, 382]), circ(20, 228, 10), circ(380, 228, 10), lin([4, 382], [36, 382]), lin([364, 382], [396, 382])),
	...c("vermelho", suave([[24, 240], [110, 290], [200, 306], [290, 290], [376, 240]], 10)),
	...c("azul", rr(140, 326, 120, 34, 3), lin([154, 338], [246, 338]), lin([154, 349], [212, 349])),
	...c("laranja", lin([320, 40], [320, 70]), lin([305, 55], [335, 55]), lin([70, 60], [70, 84]), lin([58, 72], [82, 72])),
];

// parafuso que sobrou, com cara de inocente: assobiando
const parafuso_inocente: P[] = [
	...c("grafite", arco(200, 100, 80, 32), arco(200, 108, 80, 32, 0, PI), lin([120, 100], [120, 108]), lin([280, 100], [280, 108])),
	...c("grafite", circ(172, 98, 8), circ(228, 98, 8)),
	...c("azul", circ(174, 100, 3), circ(230, 100, 3), lin([160, 84], [184, 80]), lin([216, 80], [240, 84])),
	...c("vermelho", circ(200, 122, 6), circ(150, 112, 9), circ(250, 112, 9)),
	...c("grafite", lin([158, 136], [188, 340]), lin([242, 136], [212, 340]), lin([188, 340], [200, 376], [212, 340])),
	...c("cinza", ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => lin([164 + k * 3.2, 164 + k * 24], [236 - k * 3.2, 150 + k * 24 + 18]))),
	...c("azul", circ(268, 130, 6), lin([274, 130], [274, 88]), lin([274, 88], [296, 98]), circ(300, 146, 5), lin([306, 146], [306, 110])),
];

// sapo de origami amassado, torto, olhos desiguais
const sapo_amassado: P[] = [
	...c("grafite", lin([110, 262], [150, 176], [200, 152], [256, 172], [292, 258], [240, 304], [160, 296], [110, 262])),
	...c("verde", lin([150, 176], [176, 262], [160, 296]), lin([256, 172], [226, 262], [240, 304]), lin([176, 262], [226, 262]), lin([200, 152], [204, 220])),
	...c("cinza", lin([126, 240], [150, 232]), lin([262, 214], [282, 232]), lin([188, 288], [212, 270]), hach(120, 300, 170, 14, 7)),
	...c("grafite", circ(168, 160, 14), circ(240, 156, 8), circ(170, 162, 5), circ(240, 158, 3)),
	...c("grafite", lin([110, 262], [66, 330], [130, 316]), lin([292, 258], [338, 322], [270, 312]), lin([150, 176], [112, 180], [128, 214]), lin([256, 172], [292, 168], [282, 210])),
	...c("vermelho", lin([196, 224], [208, 232], [198, 242], [212, 252])),
	...c("azul", lin([288, 100], [300, 112]), lin([306, 96], [296, 118]), circ(100, 120, 4)),
];

// guardanapo usado, amassado, com mancha
const guardanapo_usado: P[] = [
	...c("grafite", suave([[86, 240], [100, 180], [150, 150], [210, 160], [270, 150], [318, 200], [310, 270], [250, 322], [180, 318], [120, 300], [86, 240]], 8)),
	...c("cinza", lin([120, 200], [170, 230], [150, 280]), lin([240, 190], [220, 240], [280, 270]), lin([170, 230], [220, 240]), hach(110, 300, 190, 20, 7)),
	...c("laranja", circ(250, 200, 18), circ(250, 200, 8), circ(136, 262, 11)),
	...c("azul", lin([196, 188], [204, 176]), lin([180, 176], [190, 190])),
	...c("vermelho", lin([60, 120], [90, 150]), lin([84, 112], [66, 156])),
];

// plaquinha de preço pequena, sem graça (5 centavos)
const placa_cinco: P[] = [
	...c("grafite", rr(110, 170, 180, 110, 8), circ(132, 192, 6), suave([[132, 186], [150, 120], [200, 96]], 8)),
	...c("cinza", hach(116, 262, 168, 14, 7)),
	...c("azul", lin([200, 96], [236, 112]), lin([236, 112], [226, 96])),
	...moeda(310, 340, 28),
	...c("grafite", lin([60, 380], [340, 380])),
];

// plaquinha de preço enorme, com estouro de promoção e pilha de moedas (23 centavos)
const placa_vinte_tres: P[] = [
	...c("grafite", rr(60, 90, 280, 190, 12), circ(96, 118, 8), suave([[96, 110], [120, 50], [200, 24]], 8)),
	...c("cinza", hach(66, 262, 268, 12, 7)),
	...c("vermelho", ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => lin([200 + 150 * Math.cos(k * PI / 5 + .3), 185 + 110 * Math.sin(k * PI / 5 + .3)], [200 + 186 * Math.cos(k * PI / 5 + .3), 185 + 136 * Math.sin(k * PI / 5 + .3)]))),
	...moeda(120, 350, 30), ...moeda(176, 350, 30), ...moeda(148, 316, 30), ...moeda(290, 350, 30), ...moeda(290, 318, 30), ...moeda(290, 286, 30),
	...c("grafite", lin([40, 382], [360, 382])),
];

// coruja pai babando com o sapinho torto no colo
const coruja_pai: P[] = [
	...c("grafite", arco(200, 240, 100, 124, 0, 2 * PI, 36), lin([128, 112], [140, 160]), lin([272, 112], [260, 160]), lin([128, 112], [158, 140]), lin([272, 112], [242, 140])),
	...c("cinza", hach(150, 250, 100, 100, 8)),
	...c("grafite", circ(160, 176, 34), circ(240, 176, 34)),
	...c("vermelho", circ(160, 178, 12), circ(240, 178, 12), circ(160, 178, 5), circ(240, 178, 5)),
	...c("laranja", lin([186, 208], [214, 208], [200, 240], [186, 208]), lin([160, 360], [150, 388]), lin([180, 360], [180, 388]), lin([220, 360], [220, 388]), lin([240, 360], [250, 388])),
	...c("azul", suave([[206, 236], [212, 270], [206, 292]], 6), circ(206, 298, 5)),
	...c("verde", lin([160, 310], [178, 280], [200, 276], [224, 282], [244, 312], [214, 328], [180, 326], [160, 310]), circ(180, 288, 6), circ(220, 288, 6)),
	...c("grafite", suave([[96, 230], [80, 290], [130, 330], [166, 318]], 8), suave([[304, 230], [320, 290], [270, 330], [234, 318]], 8)),
	...c("vermelho", lin([310, 70], [322, 56], [334, 70], [310, 96], [286, 70], [298, 56], [310, 70])),
	...c("grafite", lin([100, 392], [300, 392])),
];

// pessoa suada abraçando a própria estante torta; suor vira coração, etiqueta de preço
const abraco_estante: P[] = [
	...c("grafite", circ(110, 100, 34), lin([110, 134], [112, 250]), lin([112, 250], [90, 372]), lin([112, 250], [140, 372])),
	...c("verde", suave([[96, 94], [110, 106], [126, 94]], 6)),
	...c("grafite", lin([96, 88], [100, 86]), lin([120, 88], [124, 86])),
	...c("azul", circ(70, 70, 5), lin([70, 58], [68, 48]), circ(56, 108, 5), lin([56, 96], [54, 86]), circ(150, 66, 5)),
	...c("vermelho", lin([160, 40], [172, 26], [184, 40], [160, 66], [136, 40], [148, 26], [160, 40])),
	...c("grafite", ...[
		lin([210, 100], [210, 340]), lin([330, 100], [330, 340]),
		lin([210, 100], [330, 100]), lin([210, 170], [270, 182], [330, 170]), lin([210, 250], [330, 250]), lin([210, 340], [330, 340]),
	].map((p) => rot(p, 7, 270, 340))),
	...c("grafite", suave([[116, 160], [170, 190], [230, 200], [270, 210]], 8), suave([[112, 190], [170, 230], [220, 250], [262, 260]], 8)),
	...c("laranja", rr(340, 220, 52, 66, 6), circ(352, 232, 4), suave([[352, 228], [366, 200], [380, 190]], 6)),
	...c("cinza", hach(210, 356, 170, 16, 8)),
];

const parafuso_pe = (x: number, y: number): P[] => [...c("grafite", circ(x, y, 9), lin([x - 6, y - 2], [x + 6, y + 2]), lin([x, y + 9], [x + 4, y + 40])), ...c("cinza", lin([x + 1, y + 16], [x + 5, y + 14]), lin([x + 2, y + 24], [x + 6, y + 22]))];
// caixa montada pela metade: abas abertas, falta um lado, parafusos soltos e chave sextavada
const caixa_metade: P[] = [
	...c("grafite", lin([90, 190], [260, 190], [260, 330], [90, 330], [90, 190]), lin([90, 190], [136, 150], [296, 150], [260, 190]), lin([260, 330], [296, 290], [296, 150])),
	...c("laranja", lin([90, 190], [66, 140], [112, 128], [136, 150]), lin([260, 190], [290, 120], [310, 130], [296, 150])),
	...c("cinza", hach(92, 300, 166, 28, 8), lin([136, 150], [136, 190])),
	...c("vermelho", lin([96, 214], [250, 214]), lin([150, 214], [150, 300]), lin([150, 300], [250, 300])),
	...parafuso_pe(110, 346), ...parafuso_pe(214, 352), ...parafuso_pe(330, 330),
	...c("azul", lin([300, 350], [364, 350], [364, 384])),
	...c("verde", lin([310, 80], [310, 110]), lin([296, 96], [324, 96])),
];

export const FINOS_28 = { estante_museu, parafuso_inocente, sapo_amassado, guardanapo_usado, placa_cinco, placa_vinte_tres, coruja_pai, abraco_estante, caixa_metade };
