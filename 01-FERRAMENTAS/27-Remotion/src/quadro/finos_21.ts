// Doodles refinados, parte 21 (15/12/2026: vídeo framework explicado). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(14, Math.round(r / 2)));

// preguiçoso na rede com notebook na barriga
const rede_preguica: P[] = [
	...c("grafite", lin([40, 110], [40, 390]), lin([360, 110], [360, 390]), suave([[40, 190], [120, 290], [280, 290], [360, 190]], 10)),
	...c("laranja", circ(120, 248, 24), lin([144, 258], [300, 270]), lin([300, 270], [330, 250])),
	...c("azul", rr(190, 226, 76, 40, 4), lin([180, 268], [276, 268])),
	...c("vermelho", lin([290, 120], [326, 120], [290, 156], [326, 156]), lin([336, 70], [362, 70], [336, 96], [362, 96])),
	...c("cinza", hach(130, 296, 150, 14)),
];
// fabricando o próprio tijolo: forma, suor e pilha
const tijolo_do_zero: P[] = [
	...c("grafite", circ(100, 110, 44), lin([100, 154], [100, 280]), lin([100, 190], [160, 250]), lin([100, 190], [60, 240]), lin([100, 280], [70, 380]), lin([100, 280], [140, 380]), circ(86, 100, 4), circ(114, 100, 4), arco(100, 124, 16, 10, 0.1 * PI, 0.9 * PI, 8)),
	...c("vermelho", rr(160, 240, 110, 56, 4), lin([160, 266], [270, 266]), rr(286, 330, 100, 50, 3), rr(286, 280, 100, 50, 3), lin([286, 355], [386, 355])),
	...c("azul", lin([150, 60], [142, 84]), lin([62, 66], [56, 88]), lin([156, 120], [172, 130])),
	...c("cinza", hach(290, 284, 92, 44)),
];
// casa já de pé, só falta pintar
const casa_pronta: P[] = [
	...c("grafite", lin([40, 200], [200, 70], [360, 200]), rr(70, 200, 260, 180, 3), lin([300, 120], [300, 70], [336, 70], [336, 150])),
	...c("vermelho", rr(170, 270, 64, 110, 4), circ(222, 328, 4)),
	...c("azul", rr(96, 236, 54, 54, 4), lin([123, 236], [123, 290]), lin([96, 263], [150, 263]), rr(262, 236, 40, 40, 4)),
	...c("laranja", rr(260, 14, 100, 30, 6), lin([310, 44], [310, 70], [270, 80])),
	...c("cinza", hach(74, 330, 90, 48)),
];
// login: formulário + peça de quebra-cabeça encaixando
const login_encaixe: P[] = [
	...c("grafite", rr(30, 50, 230, 300, 14), circ(145, 110, 24), lin([120, 160], [170, 160])),
	...c("azul", rr(60, 190, 170, 34, 6), rr(60, 240, 170, 34, 6), lin([74, 207], [110, 207]), lin([74, 257], [96, 257])),
	...c("verde", rr(80, 292, 130, 38, 10)),
	...c("vermelho", rr(310, 130, 70, 64, 6), arco(345, 130, 14, 14, PI, 2 * PI, 8), circ(345, 166, 5)),
	...c("laranja", suave([[290, 264], [330, 264], [334, 250], [350, 250], [354, 264], [388, 264], [388, 320], [290, 320], [290, 264]], 4), lin([260, 292], [284, 292]), lin([276, 282], [286, 292], [276, 302])),
];
// planta baixa: parede pintável, banheiro fixo
const planta_banheiro: P[] = [
	...c("grafite", rr(40, 40, 320, 320, 4), lin([200, 40], [200, 210]), lin([40, 210], [360, 210]), lin([270, 210], [270, 360])),
	...c("vermelho", circ(315, 270, 18), rr(296, 296, 38, 42, 8), lin([282, 224], [348, 224])),
	...c("azul", lin([60, 70], [190, 70]), lin([60, 110], [190, 106]), lin([60, 150], [190, 154])),
	...c("cinza", hach(44, 44, 152, 160)),
	...c("laranja", lin([110, 280], [150, 240], [160, 252], [120, 292], [110, 280]), lin([88, 310], [110, 290])),
];

export const FINOS_21 = { rede_preguica, tijolo_do_zero, casa_pronta, login_encaixe, planta_banheiro };
