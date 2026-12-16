// Doodles refinados, parte 26 (15/12/2026: série Agentes → link na bio · 3, rotina). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const robo = (x: number, y: number, cor: string): P[] => [
	...c("grafite", rr(x - 40, y, 80, 70, 8), rr(x - 30, y - 56, 60, 48, 10), lin([x, y - 56], [x, y - 74]), lin([x - 40, y + 20], [x - 62, y + 56]), lin([x + 40, y + 20], [x + 62, y + 56])),
	...c(cor, circ(x, y - 78, 6), circ(x - 12, y - 34, 6), circ(x + 12, y - 34, 6), lin([x - 14, y - 16], [x + 14, y - 16])),
];

// dia que sumiu: relógio de parede e lista de tarefas riscadas sem o que importava
const dia_sumiu: P[] = [
	...c("grafite", circ(110, 110, 70), lin([110, 110], [110, 62]), lin([110, 110], [146, 126]), circ(110, 110, 3)),
	...c("azul", ...[0, 1, 2, 3].map((k) => lin([110 + 62 * Math.sin(k * PI / 2), 110 - 62 * Math.cos(k * PI / 2)], [110 + 54 * Math.sin(k * PI / 2), 110 - 54 * Math.cos(k * PI / 2)]))),
	...c("grafite", rr(210, 50, 160, 220, 8), lin([226, 90], [350, 90])),
	...[0, 1, 2].flatMap((k) => c("grafite", rr(228, 110 + k * 44, 18, 18, 3), lin([258, 120 + k * 44], [340, 120 + k * 44]))),
	...c("cinza", lin([232, 116], [244, 126]), lin([244, 116], [232, 126]), lin([232, 160], [244, 170]), lin([244, 160], [232, 170])),
	...c("vermelho", rr(228, 198, 18, 18, 3), lin([258, 208], [320, 208]), lin([252, 190], [340, 230]), lin([340, 190], [252, 230])),
	...c("grafite", circ(90, 320, 24), lin([90, 344], [90, 384]), lin([90, 356], [66, 372]), lin([90, 356], [114, 372])),
	...c("laranja", lin([130, 300], [150, 292]), lin([136, 322], [160, 322]), lin([130, 344], [150, 352])),
	...c("cinza", hach(210, 370, 160, 10, 8)),
];
// cozinhar com o telefone tocando: panela no fogo, celular vibrando, pessoa puxada
const panela_telefone: P[] = [
	...c("grafite", rr(50, 230, 130, 70, 8), lin([180, 244], [220, 238]), lin([40, 300], [190, 300]), lin([70, 300], [70, 330]), lin([160, 300], [160, 330])),
	...c("laranja", ...[0, 1, 2].map((k) => suave([[84 + k * 36, 330 + 20], [78 + k * 36, 346], [90 + k * 36, 362]], 5))),
	...c("azul", suave([[80, 210], [70, 188], [86, 168], [76, 148]], 6), suave([[120, 210], [110, 186], [126, 166], [116, 144]], 6)),
	...c("grafite", rr(270, 90, 90, 160, 12), lin([300, 102], [330, 102]), circ(315, 232, 5)),
	...c("verde", rr(280, 130, 70, 28, 6), rr(280, 168, 70, 28, 6)),
	...c("vermelho", lin([250, 100], [236, 90]), lin([250, 130], [232, 130]), lin([250, 160], [236, 170]), lin([380, 100], [394, 90]), lin([380, 130], [398, 130]), lin([380, 160], [394, 170])),
	...c("grafite", circ(230, 80, 0.1), circ(130, 150, 0.1)),
	...c("cinza", hach(30, 372, 340, 10, 8)),
];
// assistente: robô com três tarefas feitas (e-mail, agenda, relatório) e visto
const assistente_pauta: P[] = [
	...robo(86, 200, "azul"),
	...c("grafite", rr(190, 50, 56, 40, 4), lin([190, 54], [218, 76], [246, 54])),
	...c("azul", rr(260, 50, 56, 56, 4), lin([260, 68], [316, 68]), ...[0, 1, 2].map((k) => circ(276 + k * 16, 86, 2))),
	...c("laranja", lin([330, 100], [330, 52]), lin([330, 100], [372, 100]), lin([340, 90], [340, 76]), lin([354, 90], [354, 64]), lin([368, 90], [368, 82])),
	...c("verde", lin([204, 110], [214, 120], [232, 98]), lin([274, 126], [284, 136], [302, 114]), lin([340, 126], [350, 136], [368, 114])),
	...c("grafite", lin([150, 200], [200, 210], [240, 190]), lin([240, 190], [228, 178]), lin([240, 190], [226, 204])),
	...c("grafite", rr(260, 260, 110, 80, 6), lin([276, 282], [350, 282]), lin([276, 302], [330, 302]), lin([276, 322], [340, 322])),
	...c("cinza", hach(30, 372, 340, 10, 8)),
];
// interrupções a cada 2 min: pessoa no computador cercada por pings (e-mail, chat, reunião)
const pings_2min: P[] = [
	...c("grafite", rr(120, 200, 160, 100, 6), lin([200, 300], [200, 330]), lin([150, 330], [250, 330]), circ(200, 150, 26), lin([200, 176], [200, 200])),
	...c("vermelho", ...[0, 1, 2, 3, 4].map((k) => circ(50 + (k % 2) * 300, 70 + k * 60, 16 + (k % 3) * 3)), lin([46, 66], [54, 66]), lin([346, 126], [354, 126])),
	...c("azul", rr(46, 40, 50, 34, 4), lin([46, 44], [71, 60], [96, 44])),
	...c("verde", suave([[300, 180], [340, 180], [340, 214], [322, 214], [316, 228], [312, 214], [300, 214], [300, 180]], 5)),
	...c("laranja", circ(60, 270, 26), lin([60, 270], [60, 252]), lin([60, 270], [74, 278]), lin([40, 232], [32, 224]), lin([80, 232], [88, 224])),
	...c("cinza", lin([100, 120], [116, 140]), lin([110, 200], [126, 190]), lin([290, 120], [276, 140]), hach(30, 372, 340, 10, 8)),
];
// estagiário atrapalhado: robô com duas reuniões no mesmo horário e bilhete de piada
const estagiario_trapalhao: P[] = [
	...robo(86, 210, "vermelho"),
	...c("laranja", lin([40, 100], [70, 70], [100, 100]), lin([52, 84], [88, 84])),
	...c("azul", rr(190, 60, 80, 70, 4), lin([190, 84], [270, 84]), rr(206, 100, 20, 16, 2)),
	...c("vermelho", rr(210, 80, 80, 70, 4), lin([210, 104], [290, 104]), rr(226, 120, 20, 16, 2)),
	...c("grafite", rr(250, 230, 120, 80, 4), lin([266, 256], [350, 256]), lin([266, 276], [330, 276])),
	...c("vermelho", circ(330, 296, 5), lin([318, 288], [322, 284]), lin([338, 288], [342, 284]), suave([[318, 300], [330, 308], [342, 300]], 5)),
	...c("grafite", lin([150, 220], [210, 250], [250, 270])),
	...c("cinza", hach(30, 372, 340, 10, 8)),
];
// catálogo de agentes prontos: prateleira com robôs em fileira, um aberto para adaptar
const catalogo_prontos: P[] = [
	...c("grafite", lin([30, 180], [370, 180]), lin([30, 330], [370, 330]), lin([30, 180], [30, 330]), lin([370, 180], [370, 330]), lin([30, 255], [370, 255])),
	...[0, 1, 2, 3].flatMap((k) => {
		const x = 80 + k * 80, cor = ["azul", "verde", "laranja", "azul"][k];
		return [...c("grafite", rr(x - 22, 205, 44, 34, 6)), ...c(cor, circ(x - 8, 220, 4), circ(x + 8, 220, 4)), ...c("grafite", rr(x - 22, 280, 44, 34, 6)), ...c(cor, circ(x - 8, 295, 4), circ(x + 8, 295, 4))];
	}),
	...c("verde", lin([60, 80], [90, 110], [140, 50]), circ(100, 80, 40)),
	...c("vermelho", lin([250, 100], [250, 150]), lin([234, 134], [250, 152], [266, 134]), lin([300, 70], [350, 70]), lin([300, 90], [340, 90]), pt(330, 112)),
	...c("cinza", hach(30, 352, 340, 10, 8)),
];
export const FINOS_26 = { dia_sumiu, panela_telefone, assistente_pauta, pings_2min, estagiario_trapalhao, catalogo_prontos };
