// Doodles refinados, parte 18 (14/12/2026: vídeo GPS e o relógio de Einstein / Série 5 · 2). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(14, Math.round(r / 2)));
const ondas = (x: number, y: number, a0: number, a1: number, rs: number[]) => rs.map((r) => arco(x, y, r, r, a0, a1, 16));
const mostrador = (x: number, y: number, r: number): P[] => [circ(x, y, r), circ(x, y, r - 7), lin([x, y - r + 12], [x, y], [x + r * 0.45, y + r * 0.2])];
// algarismos em traço
const um = (x: number, y: number): P => lin([x - 9, y + 8], [x, y], [x, y + 32]);
const dois = (x: number, y: number): P => suave([[x - 10, y + 8], [x, y - 1], [x + 10, y + 8], [x - 9, y + 31], [x + 11, y + 31]], 6);
const tres = (x: number, y: number): P => suave([[x - 9, y + 2], [x + 8, y + 1], [x - 2, y + 14], [x + 10, y + 22], [x, y + 33], [x - 10, y + 28]], 6);
const quatro = (x: number, y: number): P => lin([x + 4, y + 32], [x + 4, y], [x - 12, y + 22], [x + 13, y + 22]);

// constelação: a Terra e os satélites em duas órbitas, cada um gritando a hora
const sat = (x: number, y: number): P[] => [
	...c("grafite", rr(x - 14, y - 12, 28, 24, 4), lin([x - 14, y], [x - 22, y]), lin([x + 14, y], [x + 22, y])),
	...c("azul", rr(x - 52, y - 11, 30, 22, 2), rr(x + 22, y - 11, 30, 22, 2), lin([x - 37, y - 11], [x - 37, y + 11]), lin([x + 37, y - 11], [x + 37, y + 11])),
];
const orbitas_gps: P[] = [
	...c("azul", circ(200, 215, 74), suave([[150, 180], [186, 196], [178, 224], [206, 250], [196, 282]], 8), suave([[228, 150], [222, 188], [256, 204], [270, 232]], 8)),
	...c("cinza", arco(200, 215, 165, 72, 0, 2 * PI, 60), arco(200, 215, 90, 172, 0, 2 * PI, 60)),
	...sat(66, 168), ...sat(200, 44), ...sat(336, 262),
	...c("vermelho", ...ondas(70, 176, 0.15 * PI, 0.55 * PI, [28, 44]), ...ondas(200, 54, 0.3 * PI, 0.7 * PI, [28, 44]), ...ondas(328, 254, 1.05 * PI, 1.45 * PI, [28, 44])),
];
// sinal descendo até o celular, com cronômetro marcando o atraso
const sinal_cronometro: P[] = [
	...sat(96, 52),
	...c("vermelho", ...ondas(96, 62, 0.12 * PI, 0.42 * PI, [46, 80, 114, 148, 182])),
	...c("grafite", rr(214, 214, 100, 170, 16), lin([246, 228], [282, 228]), circ(264, 366, 8)),
	...c("azul", suave([[232, 326], [252, 298], [266, 310], [294, 262]], 8), circ(294, 262, 6)),
	...c("laranja", ...mostrador(322, 106, 56), lin([322, 50], [322, 34]), lin([308, 34], [336, 34]), lin([362, 62], [374, 50])),
];
// quatro círculos que só se cruzam num ponto: onde você está
const quatro_circulos: P[] = [
	...c("vermelho", circ(140, 150, 112)), ...c("azul", circ(280, 160, 108)),
	...c("verde", circ(160, 278, 98)), ...c("laranja", circ(276, 276, 104)),
	...c("grafite", um(70, 60), dois(360, 56), tres(60, 340), quatro(368, 336)),
	...c("grafite", suave([[212, 222], [188, 190], [190, 162], [212, 148], [234, 162], [236, 190], [212, 222]], 10), circ(212, 176, 10)),
];
// velocímetro no talo + relógio atrasado
const velocimetro_lento: P[] = [
	...c("grafite", arco(150, 220, 130, 130, PI, 2 * PI, 40), lin([20, 220], [280, 220])),
	...[0, 1, 2, 3, 4, 5, 6].flatMap((k) => { const a = PI + (k / 6) * PI; return c("grafite", lin([150 + Math.cos(a) * 112, 220 + Math.sin(a) * 112], [150 + Math.cos(a) * 128, 220 + Math.sin(a) * 128])); }),
	...c("vermelho", lin([150, 220], [250, 176]), circ(150, 220, 12), arco(150, 220, 96, 96, 1.72 * PI, 1.96 * PI, 16)),
	...c("azul", ...mostrador(306, 312, 66), suave([[214, 300], [226, 340], [260, 372]], 8), lin([214, 300], [208, 320]), lin([214, 300], [232, 312])),
	...c("cinza", lin([14, 262], [110, 262]), lin([40, 286], [150, 286]), lin([20, 310], [96, 310])),
];
// poço da gravidade: fundo aperta a grade, o satélite fica na borda onde ela é rala
const poco_gravidade: P[] = [
	...c("cinza", arco(200, 120, 185, 46, 0, 2 * PI, 60), arco(200, 168, 132, 34, 0, 2 * PI, 48), arco(200, 222, 86, 24, 0, 2 * PI, 36), arco(200, 276, 52, 16, 0, 2 * PI, 28)),
	...c("grafite", suave([[15, 120], [92, 152], [140, 232], [158, 320], [200, 342], [242, 320], [260, 232], [308, 152], [385, 120]], 10), suave([[120, 82], [160, 180], [184, 300], [200, 342]], 8), suave([[282, 82], [240, 180], [216, 300], [200, 342]], 8)),
	...c("azul", circ(200, 316, 30), suave([[178, 302], [200, 316], [188, 338]], 6), suave([[212, 292], [214, 312], [229, 322]], 6)),
	...sat(346, 62),
	...c("verde", lin([346, 46], [346, 16]), lin([336, 28], [346, 14], [356, 28])),
];
// gangorra: +45 pesa muito mais que -7
const gangorra_tempo: P[] = [
	...c("grafite", lin([200, 268], [164, 340], [236, 340], [200, 268]), lin([30, 204], [370, 310]), lin([20, 346], [380, 346])),
	...c("azul", ...mostrador(316, 228, 62)),
	...c("vermelho", ...mostrador(62, 178, 30)),
	...c("verde", lin([316, 148], [316, 60]), lin([294, 84], [316, 58], [338, 84])),
	...c("vermelho", lin([62, 62], [62, 128]), lin([46, 108], [62, 130], [78, 108])),
	...c("cinza", hach(40, 352, 320, 14, 9)),
];
// régua esticada a perder de vista, com bandeira do erro
const regua_erro: P[] = [
	...c("grafite", rr(14, 250, 372, 46, 6), ...Array.from({ length: 24 }, (_, i) => lin([28 + i * 15, 250], [28 + i * 15, i % 4 === 0 ? 278 : 266]))),
	...c("azul", suave([[86, 244], [62, 214], [64, 186], [86, 170], [108, 186], [110, 214], [86, 244]], 10), circ(86, 200, 9)),
	...c("vermelho", suave([[312, 244], [288, 214], [290, 186], [312, 170], [334, 186], [336, 214], [312, 244]], 10), circ(312, 200, 9)),
	...c("laranja", suave([[92, 150], [150, 84], [250, 80], [308, 148]], 10), lin([290, 138], [310, 150], [316, 126])),
	...c("cinza", hach(20, 304, 360, 14, 9)),
];
// bancada de fábrica: chave de fenda ajustando o relógio antes do voo
const ajuste_fabrica: P[] = [
	...c("azul", ...mostrador(160, 190, 108), circ(160, 190, 122)),
	...c("laranja", rr(282, 40, 46, 104, 14), lin([294, 56], [294, 126]), lin([316, 56], [316, 126])),
	...c("grafite", lin([298, 144], [262, 196], [268, 200], [306, 146]), lin([262, 196], [246, 210], [252, 214], [268, 200])),
	...c("verde", arco(160, 190, 142, 142, 0.62 * PI, 1.02 * PI, 20), lin([16, 186], [18, 209], [38, 198])),
	...c("grafite", lin([14, 340], [386, 340]), lin([50, 340], [50, 388]), lin([350, 340], [350, 388])),
	...c("cinza", hach(70, 346, 260, 16, 8)),
];
// alfinete de mapa no lugar errado: o real, o marcado e a distância tracejada
const pino = (x: number, y: number, cor: string): P[] => c(cor, suave([[x, y], [x - 34, y - 48], [x - 30, y - 82], [x, y - 98], [x + 30, y - 82], [x + 34, y - 48], [x, y]], 10), circ(x, y - 64, 12));
const pino_errado: P[] = [
	...c("cinza", lin([20, 120], [380, 90]), lin([20, 260], [380, 300]), lin([110, 40], [90, 380]), lin([270, 30], [300, 380])),
	...pino(86, 286, "verde"), ...pino(318, 176, "vermelho"),
	...c("grafite", ...[0, 1, 2, 3, 4].map((k) => lin([112 + k * 38, 282 - k * 20], [134 + k * 38, 270 - k * 20]))),
	...c("azul", suave([[190, 130], [190, 108], [210, 98], [230, 112], [212, 132], [212, 148]], 8), circ(212, 168, 4)),
];

export const FINOS_18 = { orbitas_gps, sinal_cronometro, quatro_circulos, velocimetro_lento, poco_gravidade, gangorra_tempo, regua_erro, ajuste_fabrica, pino_errado };
