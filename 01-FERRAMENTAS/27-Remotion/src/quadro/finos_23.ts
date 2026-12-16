// Doodles refinados, parte 23 (15/12/2026: vídeo agentes-estagiario). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(14, Math.round(r / 2)));
const bot = (x: number, y: number, k = 1): P[] => [rr(x - 32 * k, y - 26 * k, 64 * k, 52 * k, 12 * k), circ(x - 12 * k, y - 4 * k, 7 * k), circ(x + 12 * k, y - 4 * k, 7 * k), lin([x - 12 * k, y + 13 * k], [x + 12 * k, y + 13 * k]), lin([x, y - 26 * k], [x, y - 42 * k]), circ(x, y - 46 * k, 4 * k)];
const dentes = (x: number, y: number, r1: number, r2: number, n: number): P[] =>
	Array.from({ length: n }, (_, i) => { const a = (2 * PI * i) / n; return lin([x + Math.cos(a) * r1, y + Math.sin(a) * r1], [x + Math.cos(a) * r2, y + Math.sin(a) * r2]); });

// robô estagiário com crachá e xícara de café
const estagiario_robo: P[] = [
	...c("grafite", ...bot(140, 150, 1.6), rr(90, 220, 100, 110, 10), lin([110, 330], [110, 370]), lin([170, 330], [170, 370])),
	...c("azul", rr(112, 246, 56, 36, 3), lin([120, 258], [160, 258]), lin([120, 270], [150, 270])),
	...c("laranja", rr(270, 270, 70, 70, 8), arco(346, 304, 18, 18, -0.5 * PI, 0.5 * PI, 12), lin([262, 340], [348, 340])),
	...c("cinza", lin([290, 252], [296, 234], [290, 216]), lin([316, 252], [322, 234], [316, 216]), hach(274, 274, 14, 62)),
	...c("vermelho", lin([196, 250], [250, 300], [270, 300])),
];
// monitor antigo + chefe de gravata
const computador_chefe: P[] = [
	...c("grafite", rr(20, 80, 190, 150, 10), rr(36, 96, 158, 118, 4), lin([115, 230], [115, 270]), lin([70, 270], [160, 270]), rr(20, 310, 210, 40, 6)),
	...c("azul", lin([50, 122], [150, 122]), lin([50, 146], [120, 146]), lin([50, 170], [140, 170]), lin([36 + 20, 330], [200, 330])),
	...c("laranja", circ(310, 130, 30), lin([310, 160], [310, 290]), lin([310, 190], [260, 250]), lin([310, 190], [356, 240]), lin([310, 290], [280, 370]), lin([310, 290], [340, 370])),
	...c("vermelho", suave([[310, 164], [300, 190], [310, 250], [320, 190], [310, 164]], 4), lin([290, 90], [298, 66], [310, 86], [322, 66], [330, 90])),
	...c("cinza", hach(40, 100, 40, 110)),
];
// prancheta → engrenagem → check
const tarefa_passos: P[] = [
	...c("grafite", rr(16, 130, 100, 130, 6), rr(46, 118, 40, 20, 4), lin([32, 170], [100, 170]), lin([32, 196], [90, 196]), lin([32, 222], [100, 222])),
	...c("azul", lin([124, 196], [150, 196]), lin([140, 184], [152, 196], [140, 208])),
	...c("laranja", circ(210, 196, 34), circ(210, 196, 12), ...dentes(210, 196, 34, 50, 10)),
	...c("azul", lin([270, 196], [296, 196]), lin([286, 184], [298, 196], [286, 208])),
	...c("verde", rr(306, 150, 80, 92, 8), lin([322, 198], [342, 220], [376, 174])),
	...c("vermelho", lin([60, 70], [200, 70]), lin([188, 58], [202, 70], [188, 82]), lin([40, 320], [360, 320])),
	...c("cinza", hach(20, 134, 18, 120)),
];
// barras: pouco (5) x muito (40), seta subindo
const barras_5_40: P[] = [
	...c("grafite", lin([40, 30], [40, 350], [380, 350])),
	...c("azul", rr(80, 322, 80, 28, 3)),
	...c("verde", rr(250, 70, 90, 280, 3), lin([250, 110], [340, 110])),
	...c("cinza", hach(84, 326, 72, 20), hach(254, 120, 82, 224)),
	...c("vermelho", lin([180, 300], [220, 220], [220, 120]), lin([200, 136], [220, 112], [240, 136])),
];
// robô aluno na carteira com lousa de regras
const robo_aluno: P[] = [
	...c("grafite", ...bot(100, 230, 1.3), lin([100, 262], [100, 330]), lin([30, 330], [190, 330]), lin([40, 330], [40, 380]), lin([180, 330], [180, 380])),
	...c("azul", rr(200, 40, 190, 150, 6), lin([220, 70], [350, 70]), lin([220, 100], [320, 100]), lin([220, 130], [340, 130]), lin([220, 160], [300, 160])),
	...c("verde", lin([356, 94], [364, 106], [380, 86]), lin([326, 124], [334, 136], [350, 116])),
	...c("laranja", lin([196, 250], [300, 200]), circ(304, 198, 6)),
	...c("vermelho", rr(230, 280, 110, 60, 4), lin([285, 280], [285, 340])),
	...c("cinza", hach(204, 44, 20, 140)),
];
// caixa aberta com robôs espiando
const caixa_agentes: P[] = [
	...c("azul", ...bot(100, 170, 0.8)),
	...c("verde", ...bot(210, 130, 0.8)),
	...c("laranja", ...bot(310, 175, 0.8)),
	...c("grafite", rr(50, 230, 300, 130, 6), lin([50, 230], [20, 200]), lin([350, 230], [380, 200]), lin([20, 200], [100, 200]), lin([380, 200], [300, 200])),
	...c("vermelho", rr(150, 270, 100, 40, 4), lin([164, 290], [236, 290])),
	...c("cinza", hach(54, 234, 292, 22)),
];

export const FINOS_23 = { estagiario_robo, computador_chefe, tarefa_passos, barras_5_40, robo_aluno, caixa_agentes };
