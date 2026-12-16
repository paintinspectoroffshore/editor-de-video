// Doodles refinados, parte 22 (15/12/2026: vídeo empresa precisa de agente). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(14, Math.round(r / 2)));
const bot = (x: number, y: number, k = 1): P[] => [rr(x - 32 * k, y - 26 * k, 64 * k, 52 * k, 12 * k), circ(x - 12 * k, y - 4 * k, 7 * k), circ(x + 12 * k, y - 4 * k, 7 * k), lin([x - 12 * k, y + 13 * k], [x + 12 * k, y + 13 * k]), lin([x, y - 26 * k], [x, y - 42 * k]), circ(x, y - 46 * k, 4 * k)];

// humano dormindo na cama x robô de olho aceso
const dorme_vs_robo: P[] = [
	...c("grafite", rr(20, 250, 170, 60, 6), lin([20, 310], [20, 350]), lin([190, 310], [190, 350])),
	...c("laranja", circ(60, 232, 22), lin([82, 240], [180, 244])),
	...c("azul", rr(110, 214, 70, 32, 8), lin([40, 70], [76, 70], [40, 106], [76, 106]), lin([90, 30], [112, 30], [90, 52], [112, 52])),
	...c("verde", ...bot(300, 250, 1.2), lin([250, 300], [350, 300]), lin([260, 300], [260, 360]), lin([340, 300], [340, 360])),
	...c("vermelho", lin([360, 70], [372, 40], [384, 70])),
	...c("cinza", hach(24, 316, 160, 24)),
];
// agente executa: balão, planilha e check saindo do robô
const agente_executa: P[] = [
	...c("grafite", ...bot(200, 230, 1.4), lin([200, 290], [200, 340]), lin([130, 340], [270, 340])),
	...c("azul", suave([[20, 40], [20, 110], [100, 110], [120, 140], [124, 110], [150, 110], [150, 40], [20, 40]], 4), lin([40, 62], [130, 62]), lin([40, 86], [110, 86]), lin([148, 140], [180, 190])),
	...c("verde", rr(250, 34, 120, 96, 4), lin([250, 66], [370, 66]), lin([250, 98], [370, 98]), lin([290, 34], [290, 130]), lin([330, 34], [330, 130]), lin([250, 140], [222, 190])),
	...c("vermelho", lin([40, 300], [56, 318], [88, 270]), lin([44, 350], [150, 350])),
];
// dono acordado de madrugada: lua, rosto cansado, notificações
const dono_madrugada: P[] = [
	...c("laranja", arco(70, 70, 44, 44, 0.45 * PI, 1.55 * PI, 20), arco(88, 70, 30, 40, 0.5 * PI, 1.5 * PI, 20)),
	...c("grafite", circ(200, 220, 56), lin([200, 276], [200, 360]), lin([130, 380], [200, 340], [270, 380]), circ(180, 210, 5), circ(220, 210, 5), lin([180, 244], [220, 244])),
	...c("azul", lin([160, 192], [196, 196]), lin([204, 196], [240, 192]), arco(182, 226, 12, 5, 0, PI, 6), arco(218, 226, 12, 5, 0, PI, 6)),
	...c("vermelho", suave([[290, 70], [290, 130], [370, 130], [370, 70], [290, 70]], 4), circ(370, 70, 10), lin([304, 90], [356, 90]), lin([304, 110], [340, 110]), suave([[300, 160], [300, 200], [360, 200], [360, 160], [300, 160]], 4), circ(360, 160, 8)),
	...c("cinza", hach(120, 120, 20, 10)),
];
// prédio onde cada janela tem um robô
const predio_robos: P[] = [
	...c("grafite", rr(70, 40, 260, 340, 6), lin([40, 380], [360, 380]), rr(170, 320, 60, 60, 4)),
	...c("azul", ...bot(130, 110, 0.7), ...bot(270, 110, 0.7)),
	...c("verde", ...bot(130, 200, 0.7), ...bot(270, 200, 0.7)),
	...c("laranja", ...bot(130, 290, 0.7), ...bot(270, 290, 0.7)),
	...c("cinza", hach(74, 44, 24, 330)),
	...c("vermelho", lin([310, 20], [310, 40]), lin([300, 30], [320, 30])),
];
// grade de mini agentes: uma equipe inteira
const equipe_grade: P[] = [
	...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].flatMap((k) => c(["azul", "verde", "laranja", "vermelho"][(r + k) % 4], ...bot(60 + k * 93, 96 + r * 110, 0.62)))),
	...c("grafite", lin([20, 20], [380, 20], [380, 380], [20, 380], [20, 20])),
];
// servidor alugado riscado x notebook com instalador
const servidor_x_maquina: P[] = [
	...c("grafite", rr(20, 60, 130, 50, 6), rr(20, 120, 130, 50, 6), rr(20, 180, 130, 50, 6), circ(44, 85, 5), circ(44, 145, 5), circ(44, 205, 5), lin([90, 85], [130, 85]), lin([90, 145], [130, 145]), lin([90, 205], [130, 205])),
	...c("vermelho", lin([10, 40], [160, 250]), lin([160, 40], [10, 250])),
	...c("azul", rr(210, 150, 170, 110, 8), lin([190, 270], [400, 270]), lin([190, 270], [210, 290], [380, 290], [400, 270])),
	...c("verde", lin([295, 40], [295, 110]), lin([265, 84], [295, 114], [325, 84]), lin([268, 196], [286, 216], [326, 176])),
	...c("cinza", hach(214, 154, 40, 100)),
];

export const FINOS_22 = { dorme_vs_robo, agente_executa, dono_madrugada, predio_robos, equipe_grade, servidor_x_maquina };
