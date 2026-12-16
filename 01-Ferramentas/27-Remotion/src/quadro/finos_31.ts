// Doodles refinados, parte 31 (16/12/2026: vídeo "agente-no-espaco", a sonda de 1999 e os dois educados na porta). Caixa 400×400.
import { P, PI, arco, lin, suave, rr, hach, prenche, c, pt } from "./finos_base";

const circ = (x: number, y: number, r: number) => arco(x, y, r, r, 0, 2 * PI, Math.max(12, Math.round(r / 2)));
const estrelas = (...xy: number[][]): P[] => xy.map(([x, y]) => lin([x - 5, y], [x + 5, y])).concat(xy.map(([x, y]) => lin([x, y - 5], [x, y + 5])));

// sonda parada no espaço: painéis, antena, motor iônico aceso, balão "…"
const sonda_motor: P[] = [
	...c("grafite", rr(150, 90, 100, 100, 10), lin([150, 120], [250, 120]), lin([200, 90], [200, 60]), arco(200, 52, 30, 12, PI, 2 * PI, 14), lin([150, 140], [120, 140]), lin([250, 140], [280, 140])),
	...c("grafite", rr(20, 112, 100, 56, 4), lin([53, 112], [53, 168]), lin([86, 112], [86, 168]), rr(280, 112, 100, 56, 4), lin([313, 112], [313, 168]), lin([346, 112], [346, 168])),
	...c("cinza", hach(154, 160, 92, 26, 7)),
	...c("grafite", lin([180, 190], [172, 214], [228, 214], [220, 190])),
	...c("azul", lin([186, 214], [186, 330]), lin([200, 214], [200, 360]), lin([214, 214], [214, 330]), lin([176, 214], [160, 300]), lin([224, 214], [240, 300])),
	...c("laranja", lin([192, 222], [200, 300], [208, 222])),
	...c("cinza", ...estrelas([40, 50], [70, 250], [350, 260], [320, 330])),
];

// técnico de 1999 com cara de segunda-feira: pilha de disquetes, café frio, monitor de tubo
const disq = (x: number, y: number): P[] => [...c("grafite", rr(x, y, 70, 18, 3), lin([x + 40, y], [x + 40, y + 9], [x + 62, y + 9], [x + 62, y])), ...c("azul", lin([x + 8, y + 12], [x + 30, y + 12]))];
const tecnico_disquetes: P[] = [
	...c("grafite", circ(116, 96, 28), rr(66, 130, 100, 120, 14), lin([166, 160], [210, 220]), lin([66, 160], [40, 230])),
	...c("grafite", lin([100, 94], [112, 94]), lin([124, 94], [136, 94]), lin([104, 116], [128, 116])),
	...c("cinza", lin([100, 104], [112, 104]), lin([124, 104], [136, 104]), suave([[82, 84], [116, 62], [150, 84]], 6)),
	...c("grafite", rr(230, 100, 140, 110, 12), rr(242, 112, 116, 74, 4), lin([300, 210], [300, 236]), lin([262, 236], [338, 236])),
	...c("verde", lin([252, 130], [290, 130]), lin([252, 146], [320, 146]), lin([252, 162], [276, 162])),
	...c("grafite", lin([10, 262], [390, 262])),
	...disq(18, 214), ...disq(24, 192), ...disq(14, 170), ...disq(26, 148),
		...c("grafite", lin([268, 220], [274, 258], [316, 258], [322, 220], [268, 220]), arco(345, 238, 14, 14, -PI / 2, PI / 2, 8)),
	...c("azul", lin([276, 232], [314, 232]), lin([290, 214], [286, 204]), lin([304, 214], [308, 204])),
	...c("cinza", hach(120, 262, 120, 14, 7)),
];

// o plano que o agente monta sozinho: lista com passos ligados por setas
const passo = (y: number): P[] => [...c("grafite", rr(84, y, 24, 24, 4), lin([126, y + 8], [300, y + 8])), ...c("azul", lin([126, y + 20], [236, y + 20]))];
const plano_agente: P[] = [
	...c("grafite", rr(50, 30, 300, 340, 16), lin([84, 62], [230, 62])),
	...c("vermelho", lin([84, 74], [150, 74])),
	...passo(100), ...passo(170), ...passo(240), ...passo(310),
	...c("verde", lin([88, 112], [96, 122], [110, 102]), lin([88, 182], [96, 192], [110, 172]), lin([88, 252], [96, 262], [110, 242])),
	...c("vermelho", lin([96, 128], [96, 164]), lin([90, 156], [96, 166], [102, 156]), lin([96, 198], [96, 234]), lin([90, 226], [96, 236], [102, 226]), lin([96, 268], [96, 304]), lin([90, 296], [96, 306], [102, 296])),
	...c("laranja", lin([322, 40], [346, 20]), lin([340, 52], [366, 44])),
];

// o motor segue aceso e a chave de desligar está em "desliga", sem efeito
const motor_botao: P[] = [
	...c("grafite", lin([150, 30], [250, 30], [226, 96], [174, 96], [150, 30]), lin([164, 56], [236, 56])),
	...c("cinza", hach(166, 62, 68, 28, 7)),
	...c("azul", lin([186, 100], [182, 200]), lin([200, 100], [200, 215]), lin([214, 100], [218, 200]), lin([170, 98], [150, 170]), lin([230, 98], [250, 170])),
	...c("laranja", lin([190, 104], [200, 160], [210, 104]), lin([120, 60], [100, 40]), lin([280, 60], [300, 40]), lin([112, 30], [90, 26]), lin([288, 30], [310, 26])),
	...c("grafite", rr(100, 252, 200, 120, 12), rr(176, 270, 48, 56, 24), lin([200, 298], [200, 276])),
	...c("grafite", circ(200, 274, 7)),
	...c("vermelho", lin([140, 356], [260, 356]), lin([310, 150], [350, 190]), lin([350, 150], [310, 190])),
	...c("azul", lin([120, 276], [160, 276]), lin([240, 276], [280, 276])),
];

// dois educados na porta, um cedendo a vez ao outro, com teia de aranha crescendo
const senhor = (cx: number, dir: number): P[] => [
	...c("grafite", circ(cx, 150, 22), lin([cx - 34, 126], [cx + 34, 126]), rr(cx - 20, 82, 40, 44, 6), rr(cx - 28, 176, 56, 120, 12), lin([cx - 14, 296], [cx - 16, 366]), lin([cx + 14, 296], [cx + 16, 366])),
	...c("grafite", lin([cx + dir * 28, 196], [cx + dir * 62, 222]), lin([cx + dir * 62, 222], [cx + dir * 66, 214]), lin([cx + dir * 62, 222], [cx + dir * 70, 226])),
	...c("azul", lin([cx - 3, 176], [cx, 210], [cx + 3, 176])),
	...c("grafite", pt(cx + dir * 6, 146), pt(cx - dir * 8, 146), suave([[cx - 6, 162], [cx, 166], [cx + 6, 160]], 5)),
	...c("cinza", hach(cx - 22, 366, 44, 8, 6)),
];
const dois_educados_porta: P[] = [
	...c("grafite", rr(138, 50, 124, 316, 8), rr(150, 62, 100, 292, 4), circ(236, 214, 6)),
	...c("cinza", lin([200, 62], [200, 354]), hach(152, 340, 96, 12, 7)),
	...senhor(72, 1), ...senhor(328, -1),
	...c("grafite", lin([150, 62], [214, 112]), lin([150, 62], [150, 140]), lin([150, 62], [188, 148]), lin([150, 62], [172, 112])),
	...c("cinza", suave([[150, 98], [168, 102], [182, 90]], 5), suave([[150, 124], [176, 126], [198, 108]], 5)),
	...c("vermelho", lin([190, 148], [190, 176]), circ(190, 182, 5), lin([184, 178], [176, 170]), lin([196, 178], [204, 170])),
	...c("verde", lin([112, 90], [120, 76]), lin([288, 90], [280, 76])),
];

// pilha enorme de relatórios "teste OK" que encosta no teto, com uma pessoa miúda ao lado
const folha = (y: number, dx: number, ok = true): P[] => [...c("grafite", rr(110 + dx, y, 190, 26, 4)), ...(ok ? c("verde", lin([124 + dx, y + 12], [130 + dx, y + 19], [142 + dx, y + 6]), lin([160 + dx, y + 13], [260 + dx, y + 13])) : [])];
const pilha_testes_ok: P[] = [
	...folha(340, 0), ...folha(312, 8), ...folha(284, -6), ...folha(256, 6), ...folha(228, -8), ...folha(200, 4), ...folha(172, -4), ...folha(144, 8),
	...folha(116, -2), ...folha(88, 6), ...folha(60, -6),
	...c("verde", lin([198, 14], [214, 40], [250, 0]), lin([200, 18], [214, 44], [252, 4])),
	...c("grafite", lin([10, 368], [390, 368]), circ(52, 308, 12), rr(40, 322, 24, 34, 6), lin([46, 356], [44, 368]), lin([58, 356], [60, 368]), lin([40, 330], [30, 312])),
	...c("cinza", hach(100, 368, 200, 10, 8)),
	...c("laranja", lin([320, 120], [346, 106]), lin([326, 150], [356, 150]), lin([316, 176], [340, 194])),
	...c("azul", lin([300, 40], [330, 40]), lin([300, 54], [318, 54])),
];

// sonda com o mostrador completo: anel de objetivos 100% e visto verde
const sonda_saude: P[] = [
	...c("cinza", circ(200, 200, 150)),
	...c("verde", arco(200, 200, 150, 150, -PI / 2, PI * 1.5, 48), arco(200, 200, 142, 142, -PI / 2, PI * 1.5, 48)),
	...c("grafite", rr(170, 160, 60, 60, 6), lin([200, 160], [200, 142]), arco(200, 138, 18, 8, PI, 2 * PI, 10), rr(100, 176, 62, 28, 3), rr(238, 176, 62, 28, 3), lin([162, 190], [170, 190]), lin([230, 190], [238, 190])),
	...c("azul", lin([190, 222], [190, 262]), lin([200, 222], [200, 276]), lin([210, 222], [210, 262])),
	...c("verde", lin([158, 300], [190, 332], [250, 262]), lin([160, 304], [190, 336], [252, 266])),
	...c("laranja", lin([40, 60], [60, 40]), lin([350, 60], [370, 36])),
];

// botão vermelho gigante com a mão pairando e a plaquinha "humano fica aqui"
const botao_humano: P[] = [
	...c("grafite", rr(70, 290, 220, 70, 10), lin([70, 310], [290, 310]), arco(180, 290, 90, 20, PI, 2 * PI, 14), lin([90, 290], [90, 274]), lin([270, 290], [270, 274])),
	...c("vermelho", arco(180, 274, 76, 56, PI, 2 * PI, 16), lin([104, 274], [256, 274]), prenche(180, 262, 50, 14, 4)),
	...c("cinza", hach(74, 330, 212, 24, 8)),
	...c("grafite", suave([[154, 150], [150, 120], [162, 116], [166, 140]], 5), suave([[170, 138], [168, 100], [182, 98], [184, 136]], 5), suave([[188, 136], [190, 98], [204, 100], [204, 140]], 5), suave([[208, 140], [214, 112], [226, 116], [220, 160]], 5), suave([[150, 150], [140, 172], [160, 204], [210, 204], [226, 180], [220, 160]], 6), lin([160, 204], [160, 226]), lin([210, 204], [210, 226])),
	...c("azul", lin([176, 66], [176, 88]), lin([186, 60], [186, 84]), lin([196, 66], [196, 88])),
	...c("grafite", lin([336, 128], [336, 360]), rr(258, 24, 136, 104, 6)),
	...c("cinza", hach(326, 360, 30, 8, 6)),
];

export const FINOS_31 = { sonda_motor, tecnico_disquetes, plano_agente, motor_botao, dois_educados_porta, pilha_testes_ok, sonda_saude, botao_humano };
