// Doodles refinados, parte 20 (15/12/2026: vídeo harness de um agente). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, c, nuvem } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(14, Math.round(r / 2)));
const bot = (x: number, y: number): P[] => [rr(x - 32, y - 26, 64, 52, 12), circ(x - 12, y - 4, 7), circ(x + 12, y - 4, 7), lin([x - 12, y + 13], [x + 12, y + 13]), lin([x, y - 26], [x, y - 42]), circ(x, y - 46, 4)];
const seta = (cx: number, cy: number, r: number, a: number): P[] => {
	const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);
	return [lin([x - tx * 26 + nx * 18, y - ty * 26 + ny * 18], [x, y], [x - tx * 26 - nx * 18, y - ty * 26 - ny * 18])];
};

// gênio numa sala sem porta: robô pensando, parede lisa
const genio_sem_porta: P[] = [
	...c("grafite", rr(40, 130, 320, 250, 10), lin([40, 340], [360, 340])),
	...c("azul", ...bot(200, 280), lin([168, 300], [168, 336]), lin([232, 300], [232, 336])),
	...c("cinza", hach(44, 342, 312, 34)),
	...c("vermelho", suave([[170, 80], [170, 56], [200, 40], [230, 56], [224, 82], [200, 96], [200, 108]], 8), circ(200, 124, 3)),
	...c("laranja", circ(150, 160, 5), circ(260, 168, 5)),
];
// cabeça de cavalo com arreio e rédea
const cavalo_arreio: P[] = [
	...c("grafite", suave([[250, 80], [196, 112], [152, 190], [112, 262], [92, 302], [100, 334], [136, 346], [164, 318], [212, 290], [252, 256], [272, 330], [262, 392]], 10), lin([250, 80], [262, 24], [284, 70]), lin([250, 80], [304, 150], [330, 260], [316, 340]), circ(205, 150, 7), arco(110, 304, 6, 10, 0, 2 * PI, 8)),
	...c("cinza", lin([270, 90], [296, 130]), lin([284, 100], [312, 150]), lin([298, 114], [324, 176]), lin([312, 134], [336, 206])),
	...c("vermelho", lin([212, 98], [262, 90]), lin([214, 100], [190, 226], [172, 300]), lin([124, 260], [152, 304]), lin([124, 260], [146, 252])),
	...c("azul", suave([[120, 330], [180, 380], [250, 372], [330, 392]], 10)),
	...c("laranja", circ(120, 330, 6)),
];
// prancheta com lista de regras e lápis
const prancheta_regras: P[] = [
	...c("grafite", rr(80, 50, 220, 330, 14), rr(150, 28, 80, 44, 8)),
	...c("verde", lin([110, 130], [122, 144], [142, 114]), lin([110, 200], [122, 214], [142, 184]), lin([110, 270], [122, 284], [142, 254])),
	...c("azul", lin([160, 132], [270, 128]), lin([160, 202], [270, 198]), lin([160, 272], [240, 268])),
	...c("vermelho", lin([110, 330], [136, 350]), lin([136, 330], [110, 350]), lin([160, 340], [264, 336])),
	...c("laranja", lin([330, 100], [370, 60], [392, 82], [352, 122], [330, 100]), lin([330, 100], [322, 134], [352, 122])),
];
// garra segurando e-mail e planilha, caderninho de memória
const garra_ferramentas: P[] = [
	...c("azul", rr(24, 34, 140, 94, 6), lin([24, 34], [94, 90], [164, 34]), lin([24, 128], [76, 78]), lin([164, 128], [112, 78])),
	...c("verde", rr(236, 34, 140, 104, 4), lin([236, 68], [376, 68]), lin([236, 103], [376, 103]), lin([283, 34], [283, 138]), lin([330, 34], [330, 138])),
	...c("grafite", lin([200, 390], [200, 276]), rr(158, 238, 84, 42, 8), lin([170, 238], [158, 190], [182, 164]), lin([230, 238], [242, 190], [218, 164]), circ(200, 259, 6)),
	...c("cinza", lin([100, 90], [166, 190]), lin([300, 138], [234, 190])),
	...c("vermelho", rr(36, 296, 100, 90, 6), lin([62, 296], [62, 386]), lin([80, 322], [120, 322]), lin([80, 346], [120, 346])),
	...c("laranja", rr(290, 300, 76, 70, 4), lin([300, 326], [356, 326]), lin([300, 346], [340, 346])),
];
// ciclo pensa-age-confere com placa de pare no meio
const oct = (cx: number, cy: number, r: number): P => {
	const p: P = []; for (let k = 0; k <= 8; k++) { const a = (PI / 8) + (k * PI) / 4; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p;
};
const loop_freio: P[] = [
	...c("azul", arco(200, 200, 150, 150, -0.35 * PI, 0.6 * PI, 30), ...seta(200, 200, 150, 0.6 * PI)),
	...c("verde", arco(200, 200, 150, 150, 0.75 * PI, 1.55 * PI, 30), ...seta(200, 200, 150, 1.55 * PI)),
	...c("vermelho", oct(200, 200, 62), lin([160, 200], [240, 200])),
	...c("cinza", hach(172, 224, 56, 20)),
];

export const FINOS_20 = { genio_sem_porta, cavalo_arreio, prancheta_regras, garra_ferramentas, loop_freio };
