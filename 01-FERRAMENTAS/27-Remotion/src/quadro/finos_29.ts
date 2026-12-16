// Doodles refinados, parte 29 (16/12/2026: vídeo "quarto-entropia", a fuga de uma meia pelo quarto). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, rot } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const pontilhada = (pts: P, passo = 14): P[] => {
	const s = suave(pts, 14), out: P[] = []; let acc = 0, on = true, cur: P = [];
	for (let i = 0; i < s.length - 1; i++) {
		const d = Math.hypot(s[i + 1][0] - s[i][0], s[i + 1][1] - s[i][1]); acc += d;
		if (on) cur.push(s[i]);
		if (acc >= passo) { acc = 0; if (on && cur.length > 1) out.push(cur); cur = []; on = !on; }
	}
	return out;
};
// meia de lado (bota): perna, calcanhar e ponta; faixa e listras
const meia = (x: number, y: number, k = 1): P[] => [
	...c("grafite", lin([x, y], [x + 46 * k, y], [x + 46 * k, y + 80 * k], [x + 100 * k, y + 108 * k], [x + 96 * k, y + 142 * k], [x + 30 * k, y + 142 * k], [x, y + 90 * k], [x, y])),
	...c("vermelho", lin([x, y + 14 * k], [x + 46 * k, y + 14 * k]), lin([x, y + 28 * k], [x + 46 * k, y + 28 * k])),
	...c("cinza", hach(x + 4 * k, y + 108 * k, 76 * k, 30 * k, 7)),
];

// o quarto em caos: cama desfeita, roupas no ar, torre de livros caindo, pilha no chão
const quarto_caos: P[] = [
	...c("grafite", lin([20, 330], [380, 330]), rr(30, 214, 190, 70, 6), lin([30, 284], [30, 330]), lin([220, 284], [220, 330]), lin([30, 214], [30, 160]), lin([30, 160], [60, 160])),
	...c("cinza", hach(36, 250, 178, 30, 8)),
	...c("azul", suave([[46, 214], [90, 190], [140, 222], [190, 196], [214, 214]], 8), lin([60, 236], [200, 236])),
	...c("grafite", lin([250, 330], [250, 262], [330, 262], [330, 330]), lin([258, 262], [258, 330]), ...[0, 1, 2, 3, 4].map((i) => lin([256 + i * 3, 330 - (i + 1) * 14], [326 - i * 4, 330 - (i + 1) * 14 + (i % 2 ? 5 : 0)]))),
	...c("laranja", ...[rot(rr(262, 240, 60, 18, 2), -9, 292, 250), rot(rr(268, 220, 50, 18, 2), 11, 292, 230), rot(rr(274, 200, 40, 18, 2), -16, 292, 210)]),
	...c("vermelho", ...[rot(rr(150, 90, 56, 40, 6), 24, 178, 110), rot(rr(250, 60, 50, 46, 6), -18, 275, 83)], lin([160, 130], [150, 160]), lin([270, 105], [280, 140])),
	...c("verde", ...meia(310, 130, .5).slice(0, 2)),
	...c("azul", rot(rr(80, 80, 64, 44, 4), -30, 112, 102), lin([112, 96], [124, 112])),
	...c("grafite", circ(340, 340, 6), lin([336, 350], [344, 360]), lin([20, 384], [380, 384])),
];

// gaveta aberta com uma meia dobrada no seu lugar certo, com cantinho marcado
const gaveta_certa: P[] = [
	...c("grafite", lin([60, 190], [340, 190], [370, 250], [30, 250], [60, 190]), rr(30, 250, 340, 100, 6), rr(150, 284, 100, 22, 8)),
	...c("cinza", hach(34, 316, 332, 30, 8)),
	...c("vermelho", lin([120, 214], [250, 214]), lin([110, 232], [260, 232]), lin([120, 214], [110, 232]), lin([250, 214], [260, 232])),
	...c("azul", lin([138, 214], [138, 232]), lin([160, 214], [160, 232])),
	...c("verde", lin([66, 130], [108, 150]), lin([66, 130], [78, 156]), lin([108, 150], [118, 120]), lin([306, 130], [290, 160]), lin([306, 130], [330, 118]), lin([330, 118], [320, 150])),
	...c("laranja", circ(200, 120, 28), lin([200, 82], [200, 66]), lin([172, 92], [160, 78]), lin([228, 92], [240, 78])),
	...c("grafite", lin([190, 116], [190, 124]), lin([210, 116], [210, 124]), arco(200, 126, 10, 6, .1, PI - .1, 8)),
];

// a meia fugindo da gaveta pelo quarto, com rota de fuga pontilhada e pernas de fuga
const meia_fuga: P[] = [
	...c("grafite", lin([20, 300], [140, 300], [160, 340], [20, 340], [20, 300]), rr(20, 340, 140, 30, 4)),
	...c("cinza", hach(24, 346, 132, 20, 7)),
	...c("vermelho", ...pontilhada([[110, 296], [150, 200], [220, 150], [200, 90], [260, 60], [330, 100]])),
	...c("vermelho", lin([326, 98], [350, 96], [338, 76]), lin([350, 96], [336, 118])),
	...c("grafite", rot(lin([258, 140], [304, 140], [304, 220], [358, 248], [354, 282], [288, 282], [258, 230], [258, 140]), 18, 300, 200)),
	...c("vermelho", rot(lin([258, 154], [300, 154]), 18, 300, 200), rot(lin([258, 168], [300, 168]), 18, 300, 200)),
	...c("azul", lin([270, 210], [250, 232]), lin([306, 218], [296, 244]), lin([240, 180], [214, 184]), lin([236, 196], [206, 204])),
	...c("laranja", lin([250, 270], [226, 300]), lin([280, 262], [286, 304]), lin([330, 150], [364, 150]), lin([328, 168], [358, 180])),
	...c("verde", circ(80, 220, 8), lin([80, 228], [80, 260]), lin([80, 240], [66, 252]), lin([80, 240], [94, 252])),
];

// placa com 1 seta verde (dar certo) e um leque de setas vermelhas (dar errado)
const placa_jeitos: P[] = [
	...c("grafite", lin([200, 392], [200, 140]), rr(130, 120, 140, 34, 4), lin([200, 392], [150, 392]), lin([200, 392], [250, 392])),
	...c("verde", lin([200, 120], [200, 36]), lin([200, 36], [176, 66]), lin([200, 36], [224, 66]), circ(200, 20, 8)),
	...[-80, -62, -46, -30, -14, 14, 30, 46, 62, 80].flatMap((a, i) => c(i % 3 === 0 ? "laranja" : "vermelho", rot(lin([200, 140], [200, 66]), a, 200, 150), rot(lin([200, 66], [184, 88]), a, 200, 150), rot(lin([200, 66], [216, 88]), a, 200, 150))),
	...c("azul", lin([140, 136], [260, 136])),
];

// caixinha de baralho aberta com cartas voando em todas as direções
const carta = (x: number, y: number, ang: number, cor: string): P[] => [
	...c("grafite", rot(rr(x, y, 52, 74, 5), ang, x + 26, y + 37)),
	...c(cor, rot(circ(x + 26, y + 26, 8), ang, x + 26, y + 37), rot(lin([x + 12, y + 56], [x + 40, y + 56]), ang, x + 26, y + 37)),
];
const cartas_caixinha: P[] = [
	...c("grafite", rr(150, 290, 110, 90, 6), lin([150, 318], [260, 318])),
	...c("cinza", hach(154, 330, 102, 46, 8)),
	...c("azul", lin([176, 304], [236, 304])),
	...carta(160, 190, -12, "vermelho"), ...carta(40, 190, -30, "azul"), ...carta(260, 170, 24, "vermelho"), ...carta(310, 250, 44, "azul"),
	...carta(30, 80, -50, "vermelho"), ...carta(130, 60, 10, "azul"), ...carta(230, 50, -22, "vermelho"), ...carta(320, 110, 38, "verde"),
	...c("laranja", lin([210, 190], [212, 168]), lin([100, 230], [76, 214]), lin([290, 230], [310, 210])),
];

// omelete na frigideira tentando voltar para dentro da casca de ovo (seta torta e cara de esforço)
const omelete_volta: P[] = [
	...c("grafite", suave([[40, 300], [90, 250], [190, 236], [290, 252], [350, 300], [300, 340], [180, 350], [80, 340], [40, 300]], 10), lin([350, 300], [392, 286])),
	...c("laranja", suave([[70, 296], [120, 268], [200, 260], [280, 272], [320, 298], [270, 322], [180, 328], [100, 320], [70, 296]], 8)),
	...c("cinza", hach(54, 330, 240, 14, 7)),
	...c("grafite", circ(150, 292, 6), circ(220, 288, 6), lin([166, 312], [186, 308], [204, 314])),
	...c("azul", lin([138, 276], [160, 270]), lin([208, 272], [232, 276]), lin([120, 236], [108, 212]), lin([320, 240], [338, 218])),
	...c("grafite", suave([[130, 100], [100, 60], [130, 26], [186, 14], [250, 28], [274, 62], [250, 100]], 8), lin([130, 100], [152, 90], [166, 104], [190, 86], [212, 102], [232, 88], [250, 100])),
	...c("vermelho", lin([196, 100], [196, 130]), lin([196, 130], [180, 118]), lin([196, 130], [212, 118]), lin([260, 244], [310, 170], [260, 110])),
	...c("verde", lin([270, 120], [300, 100]), lin([280, 150], [320, 136])),
];

// placa de mão única apontando para amanhã; ontem riscado; relógio é proibido, aqui só a seta e o poste
const placa_mao_unica: P[] = [
	...c("grafite", lin([200, 392], [200, 190]), lin([160, 392], [240, 392]), rr(40, 110, 320, 90, 10), lin([46, 116], [354, 116]), lin([46, 194], [354, 194])),
	...c("azul", lin([130, 155], [334, 155]), lin([334, 155], [298, 124]), lin([334, 155], [298, 186])),
	...c("cinza", hach(52, 200, 296, 8, 6)),
	...c("vermelho", lin([56, 130], [96, 180]), lin([96, 130], [56, 180])),
	...c("verde", lin([40, 40], [80, 60]), lin([80, 60], [40, 80]), lin([100, 40], [140, 60]), lin([140, 60], [100, 80]), lin([160, 40], [200, 60]), lin([200, 60], [160, 80])),
	...c("laranja", lin([320, 40], [360, 60]), lin([360, 60], [320, 80]), lin([350, 14], [380, 30])),
];

// mãe de braços cruzados na porta, pé batendo no chão (sem rosto de ninguém real)
const mae_porta: P[] = [
	...c("grafite", lin([40, 392], [40, 40], [240, 40], [240, 392]), lin([60, 392], [60, 60], [220, 60], [220, 392])),
	...c("cinza", hach(62, 64, 154, 40, 8)),
	...c("grafite", circ(150, 120, 34), suave([[116, 100], [128, 74], [150, 66], [174, 74], [186, 100]], 6), lin([150, 154], [150, 170]),
		suave([[104, 176], [92, 280], [104, 370]], 8), suave([[196, 176], [208, 280], [196, 370]], 8), lin([104, 370], [196, 370]), lin([104, 176], [196, 176])),
	...c("vermelho", lin([112, 214], [188, 240]), lin([188, 214], [112, 240]), lin([112, 214], [112, 244]), lin([188, 214], [188, 244])),
	...c("grafite", lin([134, 120], [146, 118]), lin([156, 118], [168, 120]), lin([138, 140], [162, 140])),
	...c("azul", lin([124, 110], [146, 106]), lin([156, 106], [178, 110]), lin([262, 300], [282, 310]), lin([268, 330], [294, 330]), lin([262, 358], [284, 350])),
	...c("laranja", lin([128, 372], [128, 386]), lin([172, 372], [172, 386]), lin([262, 40], [276, 20]), lin([290, 46], [312, 30])),
];

export const FINOS_29 = { quarto_caos, gaveta_certa, meia_fuga, placa_jeitos, cartas_caixinha, omelete_volta, placa_mao_unica, mae_porta };
