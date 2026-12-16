// Doodles refinados, parte 30 (16/12/2026: vídeo "agente-dois-chefes", o estagiário e o bilhete que muda de mão). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, prenche, c, pt, rot } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
// bilhete (nota autoadesiva) girado, com duas linhas de "letra"
const nota = (x: number, y: number, w: number, h: number, g = 0): P[] => [
	...c("laranja", rot(rr(x, y, w, h, 3), g, x + w / 2, y + h / 2), rot(lin([x + 6, y + h * .38], [x + w - 6, y + h * .38]), g, x + w / 2, y + h / 2), rot(lin([x + 6, y + h * .68], [x + w * .65, y + h * .68]), g, x + w / 2, y + h / 2)),
];
const inter = (x: number, y: number, s: number): P[] => c("vermelho", arco(x, y, s, s, PI * 1.05, PI * 2.4, 12), lin([x + s * .55, y + s * .8], [x, y + s * 1.7]), pt(x, y + s * 2.4));
const pessoa = (cx: number, cy: number, k = 1, escura = false): P[] => [
	...c("grafite", circ(cx, cy, 22 * k), arco(cx, cy + 66 * k, 42 * k, 38 * k, PI, 2 * PI, 16), lin([cx - 42 * k, cy + 66 * k], [cx + 42 * k, cy + 66 * k])),
	...(escura ? c("grafite", prenche(cx, cy, 22 * k, 22 * k, 3), prenche(cx, cy + 62 * k, 40 * k, 26 * k, 3)) : c("azul", lin([cx - 5 * k, cy + 30 * k], [cx, cy + 66 * k], [cx + 5 * k, cy + 30 * k]))),
	...(escura ? [] : c("grafite", pt(cx - 8 * k, cy - 3 * k), pt(cx + 8 * k, cy - 3 * k), suave([[cx - 8 * k, cy + 8 * k], [cx, cy + 12 * k], [cx + 8 * k, cy + 8 * k]], 5))),
];

// crachá do agente com DOIS chefes: o seu (rosto) e outro só silhueta com interrogação
const cracha_dois_chefes: P[] = [
	...c("grafite", lin([130, 6], [200, 70], [270, 6]), rr(200 - 14, 62, 28, 22, 4), rr(86, 84, 228, 300, 18), lin([164, 100], [236, 100])),
	...c("azul", lin([116, 134], [284, 134]), lin([116, 146], [220, 146])),
	...pessoa(152, 214, 1),
	...pessoa(250, 214, 1, true),
	...inter(250, 150, 9),
	...c("verde", lin([130, 296], [174, 296]), lin([124, 312], [182, 312])),
	...c("vermelho", lin([226, 296], [274, 296]), lin([220, 312], [280, 312])),
	...c("cinza", hach(92, 360, 216, 20, 8)),
	...c("laranja", lin([196, 340], [206, 358], [216, 340]), circ(206, 342, 6)),
];

// bilhete no chão com marca de sapato, pedindo para ser pisado
const bilhete_chao: P[] = [
	...nota(110, 150, 170, 130, -8),
	...c("cinza", lin([150, 220], [190, 212], [206, 240], [168, 252], [150, 220]), hach(214, 224, 40, 34, 7)),
	...c("grafite", lin([60, 330], [340, 330]), lin([300, 120], [330, 96]), lin([318, 140], [350, 126])),
	...c("azul", suave([[72, 210], [60, 180], [76, 160]], 6), lin([76, 160], [66, 160])),
];

// estagiário novo coberto de bilhetes na testa, nos braços e no corpo; obedece todos
const estagiario_bilhetes: P[] = [
	...c("grafite", circ(200, 98, 38), rr(148, 148, 104, 150, 16), lin([172, 298], [168, 376]), lin([228, 298], [232, 376]), lin([150, 376], [186, 376]), lin([214, 376], [250, 376])),
	...c("grafite", pt(186, 96), pt(214, 96), suave([[186, 118], [200, 126], [214, 118]], 6)),
	...c("grafite", suave([[150, 170], [100, 150], [80, 104]], 8), suave([[250, 170], [300, 150], [322, 108]], 8)),
	...c("azul", lin([190, 148], [200, 186], [210, 148]), lin([200, 186], [200, 230])),
	...nota(176, 52, 46, 34, -6), ...nota(150, 196, 48, 40, 8), ...nota(204, 232, 52, 42, -9), ...nota(160, 270, 40, 34, 6),
	...nota(60, 120, 52, 42, -14), ...nota(32, 170, 50, 40, 10), ...nota(296, 112, 54, 44, 12), ...nota(318, 162, 50, 38, -8),
	...nota(60, 300, 48, 38, 14), ...nota(300, 310, 52, 40, -12),
	...c("vermelho", lin([226, 38], [238, 24]), lin([240, 50], [256, 46]), lin([174, 38], [162, 24])),
	...c("cinza", hach(140, 384, 120, 12, 7)),
];

// comentário de fórum com a ordem escondida atrás de uma tarja preta; só o agente enxerga
const comentario_tarja: P[] = [
	...c("grafite", rr(30, 80, 340, 270, 14), circ(78, 126, 22)),
	...c("azul", lin([116, 118], [212, 118]), lin([116, 134], [172, 134])),
	...c("cinza", lin([50, 182], [350, 182]), lin([50, 202], [320, 202]), lin([50, 222], [338, 222])),
	...c("grafite", rr(50, 244, 300, 44, 4), hach(52, 246, 296, 40, 3)),
	...nota(262, 280, 70, 50, 6),
	...c("vermelho", lin([300, 268], [300, 286]), lin([310, 268], [310, 286])),
	...c("verde", arco(330, 40, 40, 22), circ(330, 40, 9), lin([290, 40], [270, 24]), lin([370, 40], [392, 24]), lin([330, 14], [330, 4])),
	...c("cinza", hach(40, 338, 320, 10, 8)),
];

// pedido inocente: balão "resume essa página" + página com tarja
const pedido_resumo: P[] = [
	...c("grafite", rr(40, 30, 230, 100, 24), lin([90, 130], [76, 168], [132, 130])),
	...c("azul", lin([70, 60], [240, 60]), lin([70, 84], [190, 84]), lin([70, 106], [150, 106])),
	...c("grafite", rr(170, 190, 190, 190, 8), lin([170, 190], [190, 170], [360, 170], [360, 190]), lin([360, 170], [340, 190])),
	...c("cinza", lin([190, 214], [340, 214]), lin([190, 232], [320, 232]), lin([190, 250], [336, 250])),
	...c("grafite", rr(190, 270, 150, 22, 3), hach(192, 272, 146, 18, 3)),
	...c("verde", lin([196, 322], [330, 322]), lin([196, 340], [290, 340])),
	...pessoa(92, 240, .8),
];

// o estagiário vira a cabeça para o chefe silhueta: crachá com o seu rosto riscado
const estagiario_troca: P[] = [
	...c("grafite", circ(130, 100, 34), rr(86, 150, 90, 130, 14), lin([108, 280], [104, 376]), lin([154, 280], [158, 376])),
	...c("grafite", pt(146, 94), pt(170, 94), suave([[130, 120], [146, 124], [160, 116]], 6)),
	...c("grafite", rr(98, 176, 64, 80, 8)),
	...pessoa(130, 206, .3),
	...c("vermelho", lin([98, 176], [162, 256]), lin([162, 176], [98, 256])),
	...pessoa(300, 130, 1.25, true),
	...c("laranja", rr(210, 66, 58, 44, 3), lin([220, 84], [258, 84]), lin([220, 98], [246, 98])),
	...c("vermelho", suave([[176, 100], [210, 70], [240, 74]], 8), lin([240, 74], [226, 62]), lin([240, 74], [230, 88])),
	...c("verde", lin([262, 258], [286, 280], [336, 236])),
	...c("cinza", hach(90, 384, 270, 10, 8)),
];

// envelope com cartão de código de acesso saindo, linhas de movimento
const envelope_codigo: P[] = [
	...c("grafite", rr(50, 160, 270, 190, 10), lin([50, 168], [185, 262], [320, 168])),
	...c("grafite", rr(96, 70, 180, 120, 8)),
	...c("azul", circ(130, 112, 7), circ(160, 112, 7), circ(190, 112, 7), circ(220, 112, 7), circ(250, 112, 7)),
	...c("verde", lin([110, 150], [262, 150]), circ(250, 150, 5)),
	...c("vermelho", lin([330, 100], [388, 100], [372, 86]), lin([388, 100], [372, 114]), lin([334, 130], [380, 130]), lin([334, 70], [372, 70])),
	...c("laranja", circ(84, 300, 14), lin([98, 300], [128, 300], [128, 312], [140, 312])),
	...c("cinza", hach(60, 338, 252, 10, 8)),
];

// estranho encapuzado de mão aberta, sorriso torto
const estranho_capuz: P[] = [
	...c("grafite", suave([[110, 220], [120, 120], [200, 50], [280, 120], [292, 220]], 10), lin([110, 220], [92, 380]), lin([292, 220], [310, 380]), lin([92, 380], [310, 380])),
	...c("grafite", prenche(200, 150, 54, 62, 3)),
	...c("laranja", circ(178, 138, 9), circ(224, 138, 9)),
	...c("vermelho", suave([[170, 186], [200, 204], [232, 180]], 8)),
	...c("grafite", suave([[292, 260], [340, 276], [372, 262]], 6), lin([372, 262], [388, 244]), lin([372, 262], [392, 266]), lin([372, 262], [388, 286])),
	...c("cinza", hach(120, 300, 160, 70, 9)),
	...c("azul", lin([150, 330], [250, 330])),
];

// seringa com um bilhete enrolado dentro: "injeção" de prompt
const seringa_bilhete: P[] = [
	...c("grafite", rr(100, 160, 210, 70, 12), lin([310, 178], [350, 178], [350, 212], [310, 212]), lin([350, 195], [388, 195]), lin([100, 178], [66, 178], [66, 212], [100, 212]), lin([50, 166], [50, 224]), lin([66, 195], [34, 195])),
	...c("cinza", lin([140, 160], [140, 168]), lin([180, 160], [180, 168]), lin([220, 160], [220, 168]), lin([260, 160], [260, 168])),
	...c("laranja", rr(150, 174, 110, 42, 21), suave([[170, 188], [200, 180], [240, 190]], 6), suave([[170, 204], [210, 210], [244, 200]], 6)),
	...c("vermelho", lin([388, 198], [394, 230]), circ(394, 244, 6), lin([330, 280], [350, 280], [340, 300], [330, 280])),
	...c("azul", suave([[96, 108], [140, 80], [196, 90]], 8), lin([196, 90], [182, 78]), lin([196, 90], [184, 104])),
	...c("cinza", hach(90, 262, 260, 12, 8)),
];

// frasco de "cura" só pela metade, com interrogação no rótulo
const frasco_cura: P[] = [
	...c("grafite", lin([150, 60], [150, 110], [90, 170], [90, 350], [110, 372], [290, 372], [310, 350], [310, 170], [250, 110], [250, 60]), rr(140, 36, 120, 26, 6)),
	...c("azul", lin([92, 262], [140, 252], [200, 266], [260, 252], [308, 262]), hach(94, 266, 214, 100, 9)),
	...c("grafite", rr(130, 180, 140, 66, 6)),
	...c("vermelho", lin([180, 200], [180, 226]), lin([168, 213], [192, 213])),
	...inter(232, 196, 7),
	...c("laranja", circ(130, 312, 9), circ(250, 330, 7), circ(190, 300, 6)),
	...c("cinza", lin([104, 190], [104, 330])),
];

// uma chave só, simples, com visto verde
const chave_so: P[] = [
	...c("grafite", circ(110, 200, 56), circ(110, 200, 22), lin([164, 190], [330, 190], [330, 214], [164, 214]), lin([280, 214], [280, 252], [300, 252], [300, 214]), lin([316, 214], [316, 244], [330, 244])),
	...c("cinza", hach(70, 258, 60, 20, 7), lin([180, 204], [270, 204])),
	...c("verde", lin([250, 70], [284, 104], [344, 40]), lin([252, 74], [284, 108], [346, 44])),
	...c("azul", circ(110, 200, 8), lin([60, 130], [76, 112])),
];

// carimbo na mão: cabo, base de borracha e marca vermelha
const carimbo_mao: P[] = [
	...c("grafite", rr(150, 40, 100, 70, 30), lin([176, 110], [176, 190]), lin([224, 110], [224, 190]), rr(120, 190, 160, 40, 6), lin([120, 244], [280, 244])),
	...c("cinza", hach(124, 232, 152, 8, 6)),
	...c("vermelho", rr(80, 290, 240, 70, 8), lin([102, 312], [298, 312]), lin([102, 338], [240, 338])),
	...c("azul", suave([[270, 140], [320, 120], [350, 146]], 6), suave([[270, 160], [330, 150], [356, 176]], 6)),
];

export const FINOS_30 = { cracha_dois_chefes, bilhete_chao, estagiario_bilhetes, comentario_tarja, pedido_resumo, estagiario_troca, envelope_codigo, estranho_capuz, seringa_bilhete, frasco_cura, chave_so, carimbo_mao };
