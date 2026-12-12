// Doodles refinados, parte 10 (12/12/2026, falsos-profetas-deepfake): cacho_uva (o fruto) e videochamada (grade de rostos,
// um deles máscara). Mesmo traço fino multicolorido do padrão 01 (caixa 400×400).
import { P, PI, arco, lin, suave, rr, hach, prenche, c, pt } from "./finos_base";

const uvas: [number, number][] = [
	[170, 150], [214, 146], [256, 156], [148, 192], [192, 190], [236, 192], [276, 200],
	[170, 232], [214, 232], [256, 240], [190, 272], [234, 276], [212, 314],
];

const cacho_uva: P[] = [
	...c("grafite", ...uvas.map(([x, y]) => arco(x, y, 22, 22, 0, 2 * PI, 22)),
		suave([[212, 128], [208, 96], [214, 62]], 6)),
	...c("verde", suave([[214, 90], [250, 64], [300, 60], [330, 84], [300, 104], [262, 108], [214, 90]], 10),
		suave([[224, 88], [270, 80], [312, 82]], 6), suave([[214, 62], [196, 44], [172, 52], [180, 70]], 6)),
	...c("azul", ...uvas.slice(0, 7).map(([x, y]) => suave([[x - 10, y - 8], [x - 4, y - 13], [x + 4, y - 12]], 4))),
	...c("vermelho", ...[[170, 232], [234, 276], [256, 156]].map(([x, y]) => prenche(x + 5, y + 5, 11, 11, 4))),
	...c("cinza", hach(276, 220, 26, 80, 6), hach(150, 300, 40, 26, 6)),
	...c("laranja", pt(110, 120), pt(320, 150), pt(100, 260), pt(330, 300)),
];

const rosto = (x: number, y: number): P[] => [arco(x, y - 12, 16, 18, 0, 2 * PI, 20), suave([[x - 30, y + 38], [x - 18, y + 14], [x, y + 8], [x + 18, y + 14], [x + 30, y + 38]], 6)];

const videochamada: P[] = [
	...c("grafite", rr(50, 70, 300, 210, 12), lin([200, 70], [200, 280]), lin([50, 175], [350, 175]),
		lin([30, 296], [370, 296]), suave([[30, 296], [40, 316], [360, 316], [370, 296]], 6),
		...rosto(125, 122), ...rosto(275, 122), ...rosto(125, 228)),
	...c("vermelho", suave([[255, 206], [275, 196], [295, 206], [298, 230], [275, 252], [252, 230], [255, 206]], 8),
		lin([265, 216], [271, 216]), lin([280, 216], [286, 216]), lin([300, 196], [330, 166])),
	...c("azul", arco(200, 340, 18, 18, 0, 2 * PI, 18), lin([192, 340], [208, 340]), rr(160, 334, 14, 12, 3), rr(226, 334, 14, 12, 3)),
	...c("cinza", hach(330, 80, 14, 190, 6), hach(60, 300, 280, 10, 8)),
	...c("laranja", pt(66, 86), pt(216, 86), pt(66, 190)),
];

export const FINOS_10: Record<string, P[]> = { cacho_uva, videochamada };
