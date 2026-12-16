// Doodles refinados, parte 17 (14/12/2026: vídeo Monty Hall / Série 5 · 1). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, prenche, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const porta = (x: number, y: number, w: number, h: number, cor: string): P[] => [
	...c("grafite", rr(x - 8, y - 8, w + 16, h + 8, 4)),
	...c(cor, rr(x, y, w, h, 4), rr(x + 12, y + 16, w - 24, h * 0.33, 4), rr(x + 12, y + h * 0.52, w - 24, h * 0.38, 4)),
	...c("laranja", circ(x + w - 16, y + h * 0.5, 7)),
];
// algarismos em traço
const um = (x: number, y: number): P => lin([x - 10, y + 8], [x, y], [x, y + 34]);
const dois = (x: number, y: number): P => suave([[x - 11, y + 8], [x, y - 1], [x + 11, y + 8], [x - 10, y + 33], [x + 12, y + 33]], 6);
const tres = (x: number, y: number): P => suave([[x - 10, y + 2], [x + 8, y + 1], [x - 2, y + 15], [x + 11, y + 23], [x, y + 35], [x - 11, y + 30]], 6);

const tres_portas: P[] = [
	...porta(28, 120, 92, 220, "vermelho"), ...porta(154, 120, 92, 220, "azul"), ...porta(280, 120, 92, 220, "verde"),
	...c("grafite", um(74, 62), dois(200, 62), tres(326, 62), lin([10, 342], [392, 342])),
	...c("cinza", hach(30, 348, 340, 14, 8)),
];
// porta aberta com um bode espiando
const porta_bode: P[] = [
	...c("grafite", rr(120, 40, 210, 310, 6), lin([96, 352], [360, 352])),
	...c("vermelho", lin([120, 40], [52, 80], [52, 380], [120, 350], [120, 40]), lin([64, 100], [108, 74], [108, 190], [64, 206], [64, 100])),
	...c("laranja", circ(68, 236, 7)),
	...c("grafite", suave([[190, 180], [206, 150], [246, 150], [262, 180], [250, 240], [228, 262], [206, 244], [190, 180]], 8), pt(208, 188), pt(244, 188), prenche(208, 188, 6, 8, 3), prenche(244, 188, 6, 8, 3), circ(218, 236, 4), circ(238, 236, 4)),
	...c("grafite", suave([[204, 154], [176, 118], [188, 90], [206, 108]], 8), suave([[248, 154], [276, 118], [264, 90], [246, 108]], 8)),
	...c("azul", suave([[190, 180], [150, 188], [158, 208], [194, 204]], 8), suave([[262, 180], [302, 188], [294, 208], [258, 204]], 8)),
	...c("cinza", suave([[220, 260], [228, 300], [240, 262]], 6), suave([[170, 350], [180, 290], [208, 264]], 8), suave([[288, 350], [276, 290], [250, 260]], 8)),
];
// bolo de três fatias: 2/3 verdes, 1/3 vermelha
const fatias_terco: P[] = [
	...c("grafite", circ(200, 200, 150), lin([200, 200], [200, 50]), lin([200, 200], [329.9, 275]), lin([200, 200], [70.1, 275])),
	...c("vermelho", ...[0, 1, 2, 3, 4].map((k) => lin([214 + k * 14, 76 + k * 22], [306 + k * 8, 130 + k * 22]))),
	...c("verde", ...[0, 1, 2, 3, 4, 5, 6].map((k) => lin([66 + k * 6, 160 + k * 17], [178 + k * 4, 96 + k * 26]))),
	...c("verde", ...[0, 1, 2].map((k) => lin([120 + k * 44, 292 + k * 8], [186 + k * 44, 262 + k * 12]))),
];
// cem portinhas: a sua (azul) e a que sobrou (verde)
const cem_portas: P[] = [
	...Array.from({ length: 100 }, (_, i) => {
		const x = 26 + (i % 10) * 36, y = 14 + Math.floor(i / 10) * 37;
		const cor = i === 0 ? "azul" : i === 67 ? "verde" : "cinza";
		return [...c(cor, rr(x, y, 24, 31, 2)), ...(i === 0 || i === 67 ? c(cor, hach(x + 2, y + 3, 20, 26, 6)) : c("grafite", pt(x + 18, y + 17)))];
	}).flat(),
];
// caixa de correio entupida de cartas
const caixa_cartas: P[] = [
	...c("azul", suave([[70, 150], [80, 96], [140, 84], [210, 96], [220, 150]], 8), lin([70, 150], [70, 270], [220, 270], [220, 150]), lin([220, 100], [320, 100], [340, 130], [340, 270], [220, 270])),
	...c("grafite", lin([150, 270], [150, 380]), lin([180, 270], [180, 380]), rr(96, 160, 98, 16, 6)),
	...c("vermelho", lin([300, 100], [300, 44], [350, 44], [350, 74], [300, 74])),
	...c("laranja", lin([24, 196], [92, 172], [106, 216], [38, 240], [24, 196]), lin([24, 196], [70, 212], [92, 172])),
	...c("grafite", lin([250, 300], [330, 318], [318, 366], [238, 348], [250, 300]), lin([250, 300], [282, 336], [330, 318]), lin([40, 300], [110, 288], [118, 334], [48, 346], [40, 300]), lin([40, 300], [80, 322], [110, 288])),
	...c("vermelho", lin([132, 40], [204, 30], [210, 70], [138, 80], [132, 40]), lin([132, 40], [172, 58], [204, 30])),
];
// capelo de doutor com um xis em cima
const doutor_errado: P[] = [
	...c("grafite", lin([200, 70], [368, 138], [200, 206], [32, 138], [200, 70]), suave([[104, 170], [108, 250], [200, 278], [292, 250], [296, 170]], 8), lin([340, 150], [340, 250]), circ(340, 262, 12)),
	...c("laranja", ...[-10, 0, 10].map((d) => lin([340, 272], [340 + d * 1.6, 312]))),
	...c("vermelho", lin([96, 290], [186, 380]), lin([186, 290], [96, 380]), suave([[232, 340], [262, 306], [296, 320], [286, 352], [262, 362], [262, 380]], 8), pt(262, 394)),
];
// duas portas com setas trocando de lugar
const troca_portas: P[] = [
	...porta(44, 150, 110, 200, "azul"), ...porta(246, 150, 110, 200, "verde"),
	...c("vermelho", suave([[98, 122], [150, 52], [250, 52], [302, 122]], 10), lin([272, 106], [303, 124], [312, 90])),
	...c("grafite", um(98, 210), dois(300, 210), lin([20, 352], [382, 352])),
];
// teste em casa: três copos e uma bolinha
const tres_copos: P[] = [
	...[40, 152, 264].flatMap((x, i) => c(i === 1 ? "vermelho" : "azul", lin([x + 16, 120 - (i === 1 ? 70 : 0)], [x + 80, 120 - (i === 1 ? 70 : 0)], [x + 96, 270 - (i === 1 ? 70 : 0)], [x, 270 - (i === 1 ? 70 : 0)], [x + 16, 120 - (i === 1 ? 70 : 0)]), arco(x + 48, 270 - (i === 1 ? 70 : 0), 48, 12, 0, PI, 20))),
	...c("laranja", circ(200, 262, 22), prenche(200, 262, 18, 18, 5)),
	...c("grafite", lin([16, 292], [384, 292]), suave([[60, 330], [130, 362], [270, 362], [340, 330]], 8), lin([318, 326], [342, 328], [338, 352])),
	...c("cinza", hach(30, 298, 340, 14, 8)),
];
// balança de ficar x trocar
const balanca_chance: P[] = [
	...c("grafite", lin([200, 70], [200, 340]), lin([130, 344], [270, 344]), circ(200, 66, 10), lin([60, 140], [340, 76])),
	...c("cinza", lin([60, 140], [28, 222]), lin([60, 140], [96, 222]), lin([340, 76], [304, 158]), lin([340, 76], [376, 158])),
	...c("vermelho", suave([[22, 222], [60, 252], [102, 222]], 8), lin([22, 222], [102, 222]), circ(62, 204, 16)),
	...c("verde", suave([[298, 158], [340, 188], [382, 158]], 8), lin([298, 158], [382, 158]), circ(324, 140, 16), circ(356, 140, 16)),
];
// informação nova: porta com lupa revelando o vazio
const porta_dica: P[] = [
	...porta(46, 90, 150, 260, "laranja"),
	...c("azul", circ(264, 196, 76), circ(264, 196, 64), lin([316, 252], [372, 326]), lin([306, 262], [360, 336]), lin([316, 252], [306, 262])),
	...c("vermelho", suave([[238, 172], [256, 152], [286, 158], [290, 184], [266, 200], [264, 214]], 8), pt(264, 234)),
	...c("grafite", lin([20, 352], [380, 352])),
];

export const FINOS_17 = { tres_portas, porta_bode, fatias_terco, cem_portas, caixa_cartas, doutor_errado, troca_portas, tres_copos, balanca_chance, porta_dica };
