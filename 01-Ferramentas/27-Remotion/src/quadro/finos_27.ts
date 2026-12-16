// Doodles refinados, parte 27 (16/12/2026: vídeo "ninguém queria ir", paradoxo de Abilene). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
// rosto: boca "plana" (velório), "sorriso" ou "careta"
const rosto = (x: number, y: number, r: number, boca: string, cor = "grafite"): P[] => [
	...c(cor, circ(x, y, r)),
	...c("grafite", pt(x - r * .35, y - r * .15), pt(x + r * .35, y - r * .15)),
	...c(boca === "plana" ? "azul" : boca === "careta" ? "vermelho" : "verde",
		boca === "plana" ? lin([x - r * .4, y + r * .45], [x + r * .4, y + r * .45])
			: boca === "careta" ? suave([[x - r * .4, y + r * .6], [x, y + r * .3], [x + r * .4, y + r * .6]], 6)
				: suave([[x - r * .4, y + r * .3], [x, y + r * .6], [x + r * .4, y + r * .3]], 6)),
];

// alpendre: cadeira de balanço, mesa com dominós, sol de calorão
const alpendre_domino: P[] = [
	...c("laranja", circ(330, 70, 34), ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => lin([330 + 44 * Math.cos(k * PI / 4), 70 + 44 * Math.sin(k * PI / 4)], [330 + 62 * Math.cos(k * PI / 4), 70 + 62 * Math.sin(k * PI / 4)]))),
	...c("grafite", lin([20, 150], [380, 150]), lin([40, 150], [40, 372]), lin([360, 150], [360, 372]), lin([20, 372], [380, 372])),
	...c("grafite", rr(110, 270, 180, 16, 4), lin([130, 286], [124, 368]), lin([270, 286], [276, 368])),
	...c("grafite", rr(130, 236, 56, 30, 3), lin([158, 236], [158, 266]), rr(206, 236, 56, 30, 3), lin([234, 236], [234, 266])),
	...c("vermelho", pt(144, 250), pt(172, 250), pt(220, 244), pt(220, 258), pt(248, 244), pt(248, 258)),
	...c("azul", suave([[64, 372], [70, 330], [86, 300]], 6), suave([[86, 300], [96, 286], [118, 296]], 6), lin([64, 372], [120, 372])),
	...c("cinza", hach(40, 150, 320, 12, 8)),
];

// carro lotado: quatro cabeças espremidas, poeira atrás
const carro_lotado: P[] = [
	...c("grafite", rr(50, 190, 300, 100, 20), suave([[96, 190], [130, 130], [270, 130], [310, 190]], 8), circ(110, 296, 30), circ(290, 296, 30)),
	...c("cinza", circ(110, 296, 12), circ(290, 296, 12), hach(60, 270, 40, 14, 6)),
	...rosto(142, 168, 20, "plana"), ...rosto(188, 164, 20, "plana"), ...rosto(234, 164, 20, "plana"), ...rosto(278, 170, 18, "plana"),
	...c("azul", suave([[150, 142], [146, 128]], 3), suave([[238, 138], [242, 124]], 3)),
	...c("laranja", suave([[14, 270], [26, 252], [8, 236], [24, 220]], 6), suave([[24, 300], [4, 290], [16, 276]], 6)),
	...c("vermelho", lin([340, 140], [370, 120]), lin([344, 160], [380, 150]), lin([338, 120], [358, 96])),
];


// estrada de poeira: faixa, cacto, sol, nuvem de pó
const estrada_poeira: P[] = [
	...c("grafite", lin([20, 200], [380, 200]), lin([190, 200], [80, 380]), lin([210, 200], [330, 380])),
	...c("laranja", lin([200, 220], [200, 240]), lin([200, 270], [200, 310]), lin([200, 340], [200, 380])),
	...c("verde", rr(30, 120, 22, 80, 10), lin([30, 160], [14, 160], [14, 130]), lin([52, 150], [68, 150], [68, 124])),
	...c("laranja", circ(320, 90, 36), lin([320, 34], [320, 20]), lin([368, 90], [384, 90]), lin([276, 90], [260, 90])),
	...c("cinza", suave([[120, 290], [110, 268], [140, 258], [160, 270], [186, 262], [196, 286]], 6), suave([[140, 330], [130, 312], [170, 306], [190, 322]], 6), suave([[210, 250], [226, 232], [256, 238], [262, 256]], 6)),
	...c("vermelho", lin([300, 160], [340, 160]), lin([340, 160], [330, 150]), lin([340, 160], [330, 170])),
];

// prato ruim: comida triste, mosca e cara de nojo
const prato_ruim: P[] = [
	...c("grafite", arco(200, 260, 150, 50), arco(200, 252, 110, 32)),
	...c("laranja", suave([[130, 246], [150, 214], [190, 208], [226, 220], [264, 244]], 8), lin([130, 246], [264, 244])),
	...c("verde", suave([[160, 238], [172, 224], [190, 238]], 5), suave([[200, 240], [214, 226], [232, 240]], 5)),
	...rosto(200, 120, 44, "careta", "grafite"),
	...c("vermelho", lin([164, 96], [188, 104]), lin([236, 96], [212, 104])),
	...c("azul", circ(310, 150, 5), lin([302, 142], [296, 130]), lin([318, 142], [324, 130]), suave([[300, 160], [270, 190], [286, 200]], 6)),
	...c("cinza", lin([60, 320], [340, 320]), hach(60, 320, 280, 10, 8)),
];

// reunião de segunda: mesa, cinco caras de velório, todos de polegar para cima
const reuniao_velorio: P[] = [
	...c("grafite", rr(40, 250, 320, 24, 6), lin([80, 274], [70, 372]), lin([320, 274], [330, 372])),
	...rosto(80, 160, 28, "plana"), ...rosto(160, 140, 28, "plana"), ...rosto(240, 140, 28, "plana"), ...rosto(320, 160, 28, "plana"),
	...c("grafite", lin([80, 188], [80, 250]), lin([160, 168], [160, 250]), lin([240, 168], [240, 250]), lin([320, 188], [320, 250])),
	...c("verde", ...[[80, 220], [160, 214], [240, 214], [320, 220]].flatMap(([x, y]) => [rr(x + 6, y - 6, 20, 24, 6), lin([x + 16, y - 6], [x + 16, y - 30]), lin([x + 16, y - 30], [x + 24, y - 30])])),
	...c("cinza", rr(150, 60, 100, 36, 4), lin([166, 74], [234, 74]), lin([166, 84], [214, 84])),
	...c("vermelho", lin([160, 36], [240, 36])),
];



// genro (só o corpo): sorriso falso de quem diz "claro!"; o balão e a nuvem entram separados, no tempo da fala
const genro_corpo: P[] = [
	...rosto(200, 276, 56, "sorriso"),
	...c("grafite", lin([200, 332], [200, 372]), lin([150, 372], [250, 372]), lin([150, 372], [136, 398]), lin([250, 372], [264, 398])),
	...c("azul", lin([200, 340], [190, 360], [200, 378], [210, 360], [200, 340])),
	...c("cinza", hach(100, 396, 200, 4, 8)),
];
// nuvem de pensamento "socorro": nuvem grande para caber o texto, rastro de bolinhas até a cabeça
const nuvem_socorro: P[] = [
	...c("vermelho", ...[[60, 80, 50], [110, 62, 44], [170, 66, 40], [40, 120, 36], [100, 108, 40], [150, 112, 34]].map(([x, y, r]) => circ(x, y, r))),
	...c("vermelho", circ(96, 176, 12), circ(122, 204, 8), circ(144, 224, 5)),
];
// balão de fala "claro!"
const balao_claro: P[] = [
	...c("azul", rr(30, 100, 340, 170, 50), lin([120, 272], [84, 336], [166, 272])),
];

// uma confissão: pessoa com balão de X (não queria ir)
const confessa = (extra: P[]): P[] => [
	...rosto(200, 256, 44, "careta"),
	...c("grafite", lin([200, 300], [200, 350]), lin([150, 330], [250, 330]), lin([150, 330], [134, 372]), lin([250, 330], [266, 372]), lin([200, 350], [172, 396]), lin([200, 350], [228, 396])),
	...c("vermelho", rr(90, 30, 220, 104, 30), lin([164, 56], [236, 108]), lin([236, 56], [164, 108]), lin([186, 134], [200, 196], [222, 134])),
	...extra,
];
const conf_sogra: P[] = confessa([...c("azul", circ(184, 252, 11), circ(216, 252, 11), lin([195, 252], [205, 252])), ...c("cinza", circ(252, 214, 16), circ(252, 214, 8))]);
const conf_genro: P[] = confessa([...c("azul", lin([200, 306], [192, 328], [200, 350], [208, 328], [200, 306]))]);
const conf_filha: P[] = confessa([...c("laranja", suave([[160, 230], [128, 244], [138, 286]], 6), suave([[240, 230], [272, 244], [262, 286]], 6))]);
// o sogro, que deu a ideia: sobra sozinho com a lâmpada acesa e cara de velório
const sogro_ideia: P[] = [
	...rosto(200, 276, 52, "plana"),
	...c("grafite", rr(150, 214, 100, 14, 4), lin([166, 214], [172, 186], [228, 186], [234, 214]), lin([200, 328], [200, 372]), lin([146, 350], [254, 350]), lin([146, 350], [128, 392]), lin([254, 350], [272, 392])),
	...c("laranja", circ(200, 96, 40), lin([186, 136], [214, 136]), lin([190, 146], [210, 146]), ...[0, 1, 2, 3, 4, 5].map((k) => lin([200 + 52 * Math.cos(k * PI / 3 - PI / 2), 96 + 52 * Math.sin(k * PI / 3 - PI / 2)], [200 + 70 * Math.cos(k * PI / 3 - PI / 2), 96 + 70 * Math.sin(k * PI / 3 - PI / 2)]))),
	...c("vermelho", lin([160, 396], [240, 396])),
];

// placa de estrada: Abilene, seta única
const placa_abilene: P[] = [
	...c("grafite", rr(70, 90, 260, 100, 10), lin([200, 190], [200, 372]), lin([160, 372], [240, 372])),
	...c("vermelho", lin([100, 140], [290, 140]), lin([262, 116], [292, 140], [262, 164])),
	...c("azul", lin([90, 108], [150, 108]), lin([90, 176], [130, 176])),
	...c("cinza", hach(70, 378, 260, 10, 8)),
	...c("laranja", suave([[300, 250], [330, 240], [350, 262]], 6), suave([[40, 270], [60, 256], [74, 276]], 6)),
];

export const FINOS_27 = { alpendre_domino, carro_lotado, genro_corpo, nuvem_socorro, balao_claro, estrada_poeira, prato_ruim, reuniao_velorio, conf_sogra, conf_genro, conf_filha, sogro_ideia, placa_abilene };
