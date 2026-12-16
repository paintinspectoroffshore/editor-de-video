// Doodles refinados, parte 24 (15/12/2026: série Agentes → link na bio · 1, cobrança). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, prenche, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const cifrao = (x: number, y: number, s = 1): P[] => [
	suave([[x + 12 * s, y - 10 * s], [x + 2 * s, y - 18 * s], [x - 10 * s, y - 8 * s], [x, y], [x + 12 * s, y + 10 * s], [x + 2 * s, y + 20 * s], [x - 12 * s, y + 10 * s]], 8),
	lin([x, y - 24 * s], [x, y + 26 * s]),
];
const robo = (x: number, y: number, cor: string): P[] => [
	...c("grafite", rr(x - 40, y, 80, 70, 8), rr(x - 30, y - 56, 60, 48, 10), lin([x, y - 56], [x, y - 74]), lin([x - 40, y + 20], [x - 62, y + 56]), lin([x + 40, y + 20], [x + 62, y + 56])),
	...c(cor, circ(x, y - 78, 6), circ(x - 12, y - 34, 6), circ(x + 12, y - 34, 6), lin([x - 14, y - 16], [x + 14, y - 16])),
];

// boleto esquecido: papel com código de barras, relógio e calendário riscado
const boleto_esquecido: P[] = [
	...c("grafite", rr(30, 90, 250, 150, 8), lin([30, 130], [280, 130]), lin([50, 150], [150, 150]), lin([50, 170], [120, 170])),
	...c("cinza", ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => lin([50 + k * 10 + (k % 3), 196], [50 + k * 10 + (k % 3), 228])), hach(34, 244, 240, 14, 8)),
	...c("azul", ...cifrao(230, 175, 0.9)),
	...c("vermelho", circ(320, 120, 48), lin([320, 120], [320, 88]), lin([320, 120], [344, 134]), lin([262, 262], [380, 330]), lin([380, 262], [262, 330])),
	...c("laranja", rr(262, 262, 118, 68, 6), lin([262, 282], [380, 282])),
];
// cobrador de bairro: figura com sino e caderneta, calendário mensal
const cobrador_mes: P[] = [
	...c("grafite", circ(110, 90, 30), lin([110, 120], [110, 230]), lin([110, 150], [60, 200]), lin([110, 150], [158, 190]), lin([110, 230], [76, 320]), lin([110, 230], [146, 320]), lin([84, 70], [136, 70], [128, 52], [92, 52], [84, 70])),
	...c("vermelho", lin([158, 190], [176, 168], [210, 168], [220, 196], [158, 196]), pt(190, 214), lin([190, 168], [190, 154]), circ(190, 150, 5)),
	...c("azul", rr(236, 70, 140, 130, 8), lin([236, 106], [376, 106]), ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((k) => circ(262 + k * 34, 130 + r * 24, 5)))),
	...c("verde", lin([300, 218], [318, 238], [354, 204])),
	...c("cinza", hach(60, 328, 160, 14, 8)),
];
// agente de cobrança: robô que olha a lista, manda mensagem e confere o pago
const agente_cobra: P[] = [
	...robo(86, 178, "azul"),
	...c("grafite", rr(176, 70, 100, 130, 6), lin([192, 98], [260, 98]), lin([192, 124], [260, 124]), lin([192, 150], [260, 150]), lin([192, 176], [240, 176])),
	...c("vermelho", lin([176, 98], [148, 118])),
	...c("verde", lin([188, 94], [196, 102], [208, 90]), lin([188, 120], [196, 128], [208, 116])),
	...c("azul", suave([[300, 70], [384, 70], [384, 130], [330, 130], [310, 152], [312, 130], [300, 130], [300, 70]], 6), lin([314, 92], [370, 92]), lin([314, 110], [352, 110])),
	...c("verde", circ(330, 250, 32), lin([314, 250], [326, 264], [348, 236])),
	...c("cinza", lin([280, 140], [300, 150]), lin([300, 190], [320, 214]), hach(30, 350, 340, 14, 8)),
];
// dez lojinhas: nove no vermelho, uma no verde
const lojinhas_vermelho: P[] = [
	...Array.from({ length: 10 }, (_, i) => {
		const x = 30 + (i % 5) * 72, y = 70 + Math.floor(i / 5) * 140, cor = i === 7 ? "verde" : "vermelho";
		return [
			...c("grafite", rr(x, y + 30, 56, 64, 4)),
			...c(cor, lin([x - 6, y + 30], [x + 4, y + 8], [x + 52, y + 8], [x + 62, y + 30], [x - 6, y + 30]), rr(x + 20, y + 58, 16, 36, 2), ...(i === 7 ? [] : [lin([x + 8, y + 18], [x + 46, y + 24])])),
		];
	}).flat(),
	...c("azul", ...cifrao(200, 24, 0.5)),
	...c("cinza", hach(30, 352, 340, 12, 8)),
];
// robô cobrando quem já pagou: megafone x recibo com visto
const cobra_quem_pagou: P[] = [
	...robo(86, 190, "vermelho"),
	...c("laranja", lin([150, 200], [196, 176], [196, 236], [150, 220], [150, 200]), lin([196, 176], [212, 160]), lin([196, 236], [212, 252])),
	...c("vermelho", suave([[226, 166], [246, 196], [226, 226]], 6), suave([[244, 150], [276, 196], [244, 242]], 6)),
	...c("grafite", rr(284, 90, 100, 150, 6), lin([298, 116], [366, 116]), lin([298, 140], [350, 140]), lin([298, 164], [340, 164])),
	...c("verde", circ(334, 206, 18), lin([326, 206], [332, 214], [344, 198])),
	...c("cinza", hach(30, 352, 340, 12, 8)),
];
// estante cheia de agentes prontos
const estante_agentes: P[] = [
	...c("grafite", lin([30, 60], [30, 350]), lin([370, 60], [370, 350]), lin([20, 60], [380, 60]), lin([20, 160], [380, 160]), lin([20, 260], [380, 260]), lin([20, 350], [380, 350])),
	...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((k) => {
		const x = 60 + k * 78, y = 76 + r * 100, cor = ["azul", "vermelho", "verde", "laranja"][(k + r) % 4];
		return [...c("grafite", rr(x, y + 18, 50, 50, 6), lin([x + 25, y + 18], [x + 25, y + 6])), ...c(cor, circ(x + 14, y + 38, 4), circ(x + 36, y + 38, 4), lin([x + 14, y + 54], [x + 36, y + 54]), circ(x + 25, y + 4, 3))];
	}).flat()),
	...c("cinza", hach(24, 354, 352, 12, 8)),
];

export const FINOS_24 = { boleto_esquecido, cobrador_mes, agente_cobra, lojinhas_vermelho, cobra_quem_pagou, estante_agentes };
