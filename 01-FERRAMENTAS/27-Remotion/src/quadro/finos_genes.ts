// Doodles sob medida do vídeo "Anthropic e a edição de genes" (14/12/2026). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
// dupla hélice vertical de x central, de y0 a y1
const helice = (cx: number, y0: number, y1: number, amp: number, voltas: number, a = "azul", b = "vermelho"): P[] => {
	const n = 60, A: P = [], B: P = [];
	for (let i = 0; i <= n; i++) {
		const y = y0 + ((y1 - y0) * i) / n, s = Math.sin((i / n) * voltas * 2 * PI) * amp;
		A.push([cx + s, y]); B.push([cx - s, y]);
	}
	const degraus: P[] = [];
	for (let i = 3; i < n; i += 5) if (Math.abs(A[i][0] - B[i][0]) > 14) degraus.push(lin(A[i], B[i]));
	return [...c("grafite", ...degraus), ...c(a, A), ...c(b, B)];
};

// livro aberto com a hélice saindo de dentro (o DNA como livro de receitas)
const livro_genes: P[] = [
	...c("grafite", suave([[200, 300], [130, 268], [28, 282]], 8), lin([28, 282], [28, 356]), suave([[28, 356], [130, 342], [200, 376], [270, 342], [372, 356]], 8), lin([372, 356], [372, 282]), suave([[372, 282], [270, 268], [200, 300]], 8), lin([200, 300], [200, 376])),
	...c("cinza", lin([50, 302], [176, 312]), lin([50, 322], [176, 332]), lin([224, 312], [350, 302]), lin([224, 332], [350, 322])),
	...helice(200, 24, 282, 62, 2),
];
// página de letras com uma errada circulada
const letra_trocada: P[] = [
	...c("grafite", rr(40, 40, 320, 320, 14)),
	...c("cinza", ...[90, 140, 250, 300].flatMap((y) => [lin([74, y], [140, y]), lin([160, y], [228, y]), lin([250, y], [326, y])])),
	...c("grafite", lin([78, 214], [96, 172], [114, 214]), lin([86, 198], [106, 198]), lin([270, 172], [306, 172]), lin([288, 172], [288, 214])),
	...c("vermelho", lin([178, 174], [220, 214]), lin([220, 174], [178, 214]), circ(199, 194, 44)),
];
// tesoura cortando a hélice
const tesoura_genes: P[] = [
	...helice(110, 20, 380, 56, 2.5, "azul", "verde"),
	...c("grafite", lin([120, 196], [268, 232], [126, 222]), lin([122, 172], [268, 232]), lin([118, 248], [268, 232]), circ(268, 232, 9)),
	...c("vermelho", circ(330, 190, 34), circ(330, 190, 20), circ(336, 286, 34), circ(336, 286, 20), lin([274, 224], [304, 204]), lin([276, 242], [306, 266])),
	...c("laranja", lin([96, 176], [62, 162]), lin([98, 212], [58, 212]), lin([96, 250], [64, 266])),
];
// bactéria com um vírus (fago) pousado em cima
const fago_bacteria: P[] = [
	...c("verde", rr(40, 252, 320, 108, 54), suave([[96, 300], [140, 280], [180, 316], [228, 286], [268, 318], [310, 298]], 8)),
	...c("verde", lin([40, 306], [8, 292]), lin([360, 306], [394, 286]), lin([350, 340], [388, 362])),
	...c("vermelho", lin([200, 28], [252, 58], [252, 118], [200, 148], [148, 118], [148, 58], [200, 28]), lin([148, 58], [200, 88], [252, 58]), lin([200, 88], [200, 148])),
	...c("grafite", rr(188, 150, 24, 62, 4), ...[166, 182, 196].map((y) => lin([188, y], [212, y])), lin([190, 214], [152, 230], [128, 256]), lin([210, 214], [248, 230], [272, 256]), lin([196, 214], [180, 236], [174, 254]), lin([204, 214], [220, 236], [226, 254])),
];
// montanha de genomas com lupa achando um deles
const pilha_genomas: P[] = [
	...[0, 1, 2, 3, 4].flatMap((i) => c("cinza", rr(40 + i * 14, 330 - i * 34, 210 - i * 22, 30, 5))),
	...c("grafite", ...[0, 1, 2, 3, 4].flatMap((i) => [lin([58 + i * 14, 345 - i * 34], [120 + i * 8, 345 - i * 34]), lin([140 + i * 8, 345 - i * 34], [190, 345 - i * 34])]), lin([14, 364], [386, 364])),
	...c("azul", circ(290, 130, 78), circ(290, 130, 64), lin([344, 188], [388, 250]), lin([330, 200], [374, 262]), lin([388, 250], [374, 262])),
	...helice(290, 82, 178, 26, 1.5, "verde", "vermelho"),
];
// tubo de ensaio com interrogação (ainda não se sabe)
const tubo_duvida: P[] = [
	...c("grafite", lin([126, 50], [216, 50]), lin([140, 50], [140, 320]), lin([202, 50], [202, 320]), arco(171, 320, 31, 34, 0, PI, 20)),
	...c("azul", suave([[140, 210], [156, 200], [172, 212], [188, 200], [202, 210]], 8), circ(160, 250, 8), circ(184, 290, 11), circ(170, 326, 6)),
	...c("vermelho", suave([[250, 128], [266, 86], [318, 82], [344, 116], [330, 156], [298, 178], [296, 222]], 10), circ(296, 262, 9)),
	...c("cinza", hach(88, 372, 170, 12, 8)),
];
// prancheta: três revisores ainda sem marcar
const revisao_pendente: P[] = [
	...c("grafite", rr(70, 52, 260, 324, 16), rr(148, 30, 104, 44, 10)),
	...[120, 200, 280].flatMap((y) => [...c("grafite", rr(100, y, 46, 46, 6), circ(196, y + 12, 13), suave([[172, y + 46], [180, y + 30], [196, y + 27], [212, y + 30], [220, y + 46]], 6)), ...c("cinza", lin([234, y + 14], [304, y + 14]), lin([234, y + 34], [286, y + 34]))]),
	...c("vermelho", suave([[114, 134], [130, 128], [128, 142], [122, 148], [122, 154]], 6), pt(122, 162), suave([[114, 214], [130, 208], [128, 222], [122, 228], [122, 234]], 6), pt(122, 242)),
];
// remédio que ainda não existe: comprimido tracejado e riscado
const remedio_ainda_nao: P[] = [
	...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap((i) => c("azul", arco(200, 200, 150, 80, (i * PI) / 6, (i * PI) / 6 + 0.34, 8))),
	...c("grafite", lin([200, 124], [200, 276])),
	...c("vermelho", lin([70, 330], [330, 70]), lin([82, 340], [342, 80])),
];
// gene sendo editado: hélice com um lápis trocando um degrau
const lapis_gene: P[] = [
	...helice(130, 20, 380, 66, 2.5),
	...c("laranja", lin([190, 214], [318, 92], [354, 128], [226, 250], [190, 214]), lin([208, 232], [336, 110])),
	...c("grafite", lin([190, 214], [166, 274], [226, 250]), lin([318, 92], [342, 70], [376, 104], [354, 128])),
	...c("vermelho", lin([166, 274], [178, 244]), circ(130, 284, 22)),
];

// poltrona de entrevista com microfone e luz de estúdio
const poltrona_entrevista: P[] = [
	...c("vermelho", rr(96, 120, 168, 150, 40), rr(62, 208, 44, 108, 18), rr(254, 208, 44, 108, 18), rr(100, 262, 160, 54, 14)),
	...c("grafite", lin([86, 316], [72, 372]), lin([274, 316], [288, 372]), lin([130, 316], [128, 340]), lin([30, 374], [386, 374])),
	...c("azul", rr(326, 150, 34, 58, 17), arco(343, 190, 30, 34, 0, PI, 16), lin([343, 224], [343, 372])),
	...c("laranja", lin([36, 60], [110, 44], [96, 92], [36, 60]), lin([116, 74], [150, 96]), lin([108, 102], [132, 130])),
	...c("grafite", lin([52, 72], [30, 374])),
];

// tartaruga de óculos carregando papéis (ciência anda devagar)
const tartaruga_ciencia: P[] = [
	...c("verde", arco(186, 248, 122, 112, PI, 2 * PI, 30), lin([64, 248], [312, 248]), suave([[64, 248], [186, 280], [312, 248]], 8)),
	...c("verde", lin([150, 148], [128, 196], [150, 244]), lin([222, 148], [246, 196], [224, 244]), lin([128, 196], [246, 196]), lin([128, 196], [74, 222]), lin([246, 196], [300, 222])),
	...c("laranja", suave([[308, 228], [330, 186], [368, 182], [386, 210], [368, 236], [316, 250]], 8), suave([[96, 270], [88, 314], [126, 316], [132, 278]], 6), suave([[238, 278], [246, 316], [284, 314], [276, 270]], 6), lin([64, 248], [34, 262], [68, 262])),
	...c("azul", circ(340, 206, 13), circ(372, 208, 11), lin([353, 206], [361, 207])),
	...c("grafite", pt(342, 206), pt(372, 208), suave([[344, 232], [360, 234], [372, 228]], 5), rr(146, 90, 84, 52, 4), lin([160, 106], [214, 106]), lin([160, 122], [200, 122]), lin([20, 330], [380, 330])),
	...c("cinza", lin([14, 286], [50, 286]), lin([8, 306], [56, 306])),
];

export const FINOS_GENES = { tartaruga_ciencia, poltrona_entrevista, livro_genes, letra_trocada, tesoura_genes, fago_bacteria, pilha_genomas, tubo_duvida, revisao_pendente, remedio_ainda_nao, lapis_gene };
