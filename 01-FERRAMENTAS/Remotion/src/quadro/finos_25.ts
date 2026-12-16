// Doodles refinados, parte 25 (15/12/2026: série Agentes → link na bio · 2, WhatsApp). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const robo = (x: number, y: number, cor: string): P[] => [
	...c("grafite", rr(x - 40, y, 80, 70, 8), rr(x - 30, y - 56, 60, 48, 10), lin([x, y - 56], [x, y - 74]), lin([x - 40, y + 20], [x - 62, y + 56]), lin([x + 40, y + 20], [x + 62, y + 56])),
	...c(cor, circ(x, y - 78, 6), circ(x - 12, y - 34, 6), circ(x + 12, y - 34, 6), lin([x - 14, y - 16], [x + 14, y - 16])),
];
const balao = (x: number, y: number, w: number, h: number, cor: string, rabo = 1): P[] =>
	c(cor, suave([[x, y], [x + w, y], [x + w, y + h], [x + w * 0.5 + 14 * rabo, y + h], [x + w * 0.5, y + h + 22], [x + w * 0.5 - 8 * rabo, y + h], [x, y + h], [x, y]], 6));

// zap chamando no chuveiro: celular com balões de mensagem, relógio correndo
const zap_chuveiro: P[] = [
	...c("grafite", rr(30, 70, 120, 220, 14), lin([70, 82], [110, 82]), circ(90, 270, 6)),
	...balao(44, 110, 84, 36, "verde"), ...balao(44, 180, 84, 36, "verde"),
	...c("grafite", lin([56, 124], [110, 124]), lin([56, 194], [100, 194])),
	...c("vermelho", circ(122, 100, 12), lin([118, 100], [126, 100])),
	...c("azul", lin([220, 60], [380, 60]), lin([230, 60], [230, 90]), lin([270, 60], [270, 90]), lin([310, 60], [310, 90]), lin([350, 60], [350, 90]), circ(300, 150, 34), circ(300, 150, 2)),
	...c("azul", lin([280, 218], [320, 218], [320, 258], [280, 258], [280, 218])),
	...c("grafite", lin([300, 150], [300, 128]), lin([300, 150], [318, 160]), circ(250, 300, 30), lin([250, 330], [250, 380]), lin([250, 345], [220, 365]), lin([250, 345], [282, 365])),
	...c("cinza", ...[0, 1, 2, 3, 4, 5].map((k) => lin([212 + k * 26, 276 + (k % 2) * 6], [206 + k * 26, 296 + (k % 2) * 6])), hach(30, 380, 340, 10, 8)),
];
// balcão vazio: cliente dando meia volta rumo à loja do lado
const balcao_vazio: P[] = [
	...c("grafite", rr(40, 190, 170, 110, 6), lin([40, 230], [210, 230]), lin([30, 300], [220, 300]), lin([60, 300], [60, 360]), lin([190, 300], [190, 360]), rr(100, 150, 50, 40, 4)),
	...c("cinza", hach(36, 366, 190, 10, 8)),
	...c("azul", circ(298, 120, 26), lin([298, 146], [298, 250]), lin([298, 170], [270, 220]), lin([298, 170], [338, 214]), lin([298, 250], [276, 330]), lin([298, 250], [326, 330])),
	...c("vermelho", suave([[250, 90], [232, 96], [230, 120]], 5), lin([230, 120], [240, 112]), lin([230, 120], [224, 108])),
	...c("laranja", lin([340, 60], [380, 60], [380, 110], [340, 110], [340, 60]), lin([340, 80], [380, 80]), lin([352, 110], [352, 130])),
	...c("verde", lin([342, 150], [372, 150], [364, 140]), lin([372, 150], [364, 160])),
];
// agente no balcão: robô com sino, balão de resposta e agenda marcada
const agente_balcao: P[] = [
	...robo(90, 190, "azul"),
	...c("grafite", lin([30, 270], [30, 340], [150, 340], [150, 270])),
	...c("laranja", lin([150, 130], [170, 120], [190, 130], [186, 144], [154, 144], [150, 130]), pt(170, 156)),
	...balao(190, 40, 130, 56, "verde", -1),
	...c("grafite", lin([206, 60], [300, 60]), lin([206, 78], [270, 78])),
	...c("azul", rr(230, 200, 140, 130, 8), lin([230, 236], [370, 236]), ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((k) => circ(256 + k * 34, 262 + r * 22, 4)))),
	...c("verde", lin([320, 296], [332, 308], [354, 280]), circ(337, 295, 12)),
	...c("cinza", hach(30, 360, 340, 10, 8)),
];
// 12 em 100: oito lojas fechadas contra uma que respondeu rápido (fila de relógios)
const doze_de_cem: P[] = [
	...Array.from({ length: 8 }, (_, i) => {
		const x = 30 + (i % 4) * 90, y = 50 + Math.floor(i / 4) * 140, cor = i === 5 ? "verde" : "vermelho";
		return [
			...c("grafite", rr(x, y + 40, 62, 56, 4)),
			...c(cor, circ(x + 31, y + 14, 14), lin([x + 31, y + 14], [x + 31, y + 4]), lin([x + 31, y + 14], [x + (i === 5 ? 38 : 26), y + 18]), ...(i === 5 ? [lin([x + 14, y + 66], [x + 26, y + 80], [x + 48, y + 52])] : [lin([x + 12, y + 60], [x + 50, y + 84])])),
		];
	}).flat(),
	...c("azul", lin([30, 340], [370, 340]), lin([30, 332], [30, 348]), lin([370, 332], [370, 348]), lin([140, 332], [140, 348])),
	...c("cinza", hach(30, 360, 340, 10, 8)),
];
// agente solto prometendo desconto errado: robô com balão de 90% OFF e dono assustado
const desconto_solto: P[] = [
	...robo(86, 200, "vermelho"),
	...balao(150, 50, 150, 70, "vermelho", 1),
	...c("vermelho", lin([172, 90], [196, 66]), circ(178, 70, 5), circ(194, 88, 5), lin([212, 96], [212, 70]), lin([212, 70], [232, 70]), lin([212, 82], [228, 82]), lin([244, 70], [244, 96]), lin([244, 70], [280, 70])),
	...c("azul", circ(300, 250, 30), lin([300, 280], [300, 350]), lin([300, 300], [270, 270]), lin([300, 300], [332, 270]), lin([300, 350], [284, 392]), lin([300, 350], [320, 392])),
	...c("laranja", lin([348, 210], [360, 196]), lin([356, 226], [376, 218]), lin([348, 242], [372, 246])),
	...c("cinza", hach(30, 372, 200, 10, 8)),
];
// caixa aberta com cabecinhas de robô prontas pra pegar
const gaveta_robos: P[] = [
	...c("grafite", lin([50, 210], [90, 340], [310, 340], [350, 210]), lin([50, 210], [350, 210]), lin([50, 210], [26, 176]), lin([350, 210], [374, 176]), lin([26, 176], [90, 196]), lin([374, 176], [310, 196])),
	...[0, 1, 2].flatMap((k) => {
		const x = 110 + k * 90, y = 160 - (k === 1 ? 40 : 0), cor = ["azul", "verde", "laranja"][k];
		return [...c("grafite", rr(x - 30, y - 36, 60, 56, 10), lin([x, y - 36], [x, y - 52])), ...c(cor, circ(x, y - 56, 5), circ(x - 11, y - 14, 6), circ(x + 11, y - 14, 6), lin([x - 12, y + 6], [x + 12, y + 6]))];
	}),
	...c("vermelho", lin([200, 250], [200, 310]), lin([184, 296], [200, 312], [216, 296])),
	...c("cinza", hach(30, 352, 340, 10, 8)),
];
export const FINOS_25 = { zap_chuveiro, balcao_vazio, agente_balcao, doze_de_cem, desconto_solto, gaveta_robos };
