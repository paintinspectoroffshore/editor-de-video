// Receitas 3D do estilo Isométrico (ref. 103). Cada receita devolve peças simples (ver Cena3D.tsx: caixa, cilindro, cone,
// esfera, toro, extrude, torno, tubo, placa). Unidade ≈ metro; y para cima; frente da câmera = +x/+z (az 35°, el 30°).
// anim: "sobe" (cresce do chão, padrão), "cai" (desce de cima e assenta), "cresce" (escala), "nada". ordem = quando entra.
// Objeto novo? Escreva uma receita aqui (ou passe `receita` direto pelo montar.py): pense em blocos + 1 cor de acento.
import type { Peca, Receita } from "./Cena3D";

type F = (a: Record<string, any>) => Receita;
const R = (pecas: Peca[], extra: Partial<Receita> = {}): Receita => ({ pecas, ...extra });
const circ = (n: number, r: number, f: (x: number, y: number, k: number) => number[]) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return f(Math.cos(a) * r, Math.sin(a) * r, k); });

// perfil de engrenagem (dentes trapezoidais)
export const engrenagemPts = (n = 12, re = 1, ri = 0.8) => {
	const pts: number[][] = [];
	for (let k = 0; k < n; k++) {
		const a0 = (k / n) * Math.PI * 2, d = (Math.PI * 2) / n;
		for (const [f, r] of [[0, ri], [0.15, re], [0.45, re], [0.6, ri]] as const) pts.push([Math.cos(a0 + f * d) * r, Math.sin(a0 + f * d) * r]);
	}
	return pts;
};


// ---- peças reaproveitáveis ----
// pessoa estilizada (altura ~1,8): pernas, tronco arredondado, braços, cabeça, cabelo. x/z = posição; k = ordem de entrada
export const pessoaPecas = (x = 0, z = 0, cor = "azul", k = 0, esc = 1, giro = 0): Peca[] => {
	const P = (a: number, b: number, c: number) => [x + a * esc, b * esc, z + c * esc];
	return [
		{ f: "cilindro", t: [0.085 * esc, 0.8 * esc], p: P(-0.11, 0.4, 0), m: "jeans", anim: "sobe", ordem: k },
		{ f: "cilindro", t: [0.085 * esc, 0.8 * esc], p: P(0.11, 0.4, 0), m: "jeans", anim: "sobe", ordem: k },
		{ f: "caixa", t: [0.5 * esc, 0.66 * esc, 0.28 * esc], p: P(0, 1.12, 0), r: [0, giro, 0], m: cor, raio: 0.12 * esc, anim: "sobe", ordem: k + 0.2 },
		{ f: "cilindro", t: [0.065 * esc, 0.6 * esc], p: P(-0.3, 1.12, 0), r: [0, giro, 8], m: cor, anim: "sobe", ordem: k + 0.3 },
		{ f: "cilindro", t: [0.065 * esc, 0.6 * esc], p: P(0.3, 1.12, 0), r: [0, giro, -8], m: cor, anim: "sobe", ordem: k + 0.3 },
		{ f: "esfera", t: [0.17 * esc], p: P(0, 1.63, 0), m: "pele", anim: "cai", ordem: k + 0.5 },
		{ f: "esfera", t: [0.175 * esc], p: P(0, 1.69, -0.03), esc: [1, 0.62, 1], m: "cabelo", anim: "cai", ordem: k + 0.6 },
	];
};
// pontos espalhados numa esfera (espinhos de vírus, nós): direções quase uniformes
const fibo = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
// rotação (graus, ordem YXZ) que leva o eixo y até a direção d
const apontar = ([dx, dy, dz]: number[]) => [0, (-Math.atan2(dz, dx) * 180) / Math.PI, (-Math.acos(Math.max(-1, Math.min(1, dy))) * 180) / Math.PI];

export const RECEITAS: Record<string, F> = {
	// galpão de telhado serrilhado (assinatura da ref.): paredes sobem, dentes do telhado descem um a um com painéis amarelos
	fabrica: ({ n = 6, prof = 3.2 }) => {
		const L = n * 1.1, H = 1.0, d = L / n, pecas: Peca[] = [
			{ f: "caixa", t: [L, H, prof], p: [0, H / 2, 0], m: "branco", ordem: 0 },
			// janelas em fita na fachada da frente e do lado, com caixilhos escuros
			{ f: "caixa", t: [L - 0.4, H * 0.26, 0.02], p: [0, H * 0.62, prof / 2 + 0.011], m: "luz", ordem: 1 },
			{ f: "caixa", t: [0.025, H * 0.26, 0.03], p: [-L / 2 + 0.2, H * 0.62, prof / 2 + 0.02], m: "grafite", rep: { n: Math.round((L - 0.4) / 0.16) + 1, d: [0.16, 0, 0] }, ordem: 1.2 },
			{ f: "caixa", t: [0.02, H * 0.26, prof - 0.6], p: [L / 2 + 0.011, H * 0.62, 0], m: "luz", ordem: 1 },
			{ f: "caixa", t: [0.03, H * 0.26, 0.025], p: [L / 2 + 0.02, H * 0.62, -prof / 2 + 0.3], m: "grafite", rep: { n: Math.round((prof - 0.6) / 0.16) + 1, d: [0, 0, 0.16] }, ordem: 1.2 },
			// portão de doca escuro + frades amarelos + rampa
			{ f: "caixa", t: [0.75, H * 0.5, 0.03], p: [-L * 0.2, H * 0.25, prof / 2 + 0.02], m: "grafite", ordem: 1 },
			{ f: "caixa", t: [0.75, 0.04, 0.03], p: [-L * 0.2, H * 0.4, prof / 2 + 0.04], m: "amarelo", ordem: 1.4 },
			{ f: "cilindro", t: [0.04, 0.22], p: [-L * 0.2 - 0.48, 0.11, prof / 2 + 0.22], m: "amarelo", rep: { n: 2, d: [0.96, 0, 0] }, anim: "cresce", ordem: 2 },
			{ f: "caixa", t: [0.6, 0.02, 0.6], p: [L * 0.22, 0.01, prof / 2 + 0.3], m: "cinza", ordem: 0.5 },
		];
		for (let i = 0; i < n; i++) {
			const x0 = -L / 2 + i * d + d / 2, k = 2.2 + i * 0.55;
			pecas.push({ f: "extrude", pts: [[-d / 2, 0], [d / 2, 0], [d / 2, 0.62]], prof, p: [x0, H, 0], m: "ardosia", anim: "cai", ordem: k });
			// face vertical envidraçada (amarela) + caixilhos
			pecas.push({ f: "caixa", t: [0.02, 0.5, prof - 0.12], p: [x0 + d / 2 + 0.012, H + 0.3, 0], m: "luz", anim: "cai", ordem: k + 0.1 });
			pecas.push({ f: "caixa", t: [0.03, 0.52, 0.025], p: [x0 + d / 2 + 0.02, H + 0.3, -prof / 2 + 0.12], m: "grafite", rep: { n: Math.round((prof - 0.24) / 0.2) + 1, d: [0, 0, 0.2] }, anim: "cai", ordem: k + 0.15 });
			pecas.push({ f: "caixa", t: [0.03, 0.025, prof - 0.12], p: [x0 + d / 2 + 0.02, H + 0.3, 0], m: "grafite", anim: "cai", ordem: k + 0.15 });
			// exaustor redondo na água
			pecas.push({ f: "cilindro", t: [0.08, 0.1, 0.1], p: [x0 - 0.05, H + 0.31, (i % 2 ? 0.6 : -0.5)], m: "metal", anim: "cai", ordem: k + 0.3 });
		}
		return R(pecas);
	},
	// caixa de papelão com fita e etiqueta
	caixa: ({ w = 1.2, h = 0.8, d = 0.9 }) => R([
		{ f: "caixa", t: [w, h, d], p: [0, h / 2, 0], m: "papelao", raio: 0.02 },
		{ f: "caixa", t: [w + 0.004, 0.02, 0.16], p: [0, h + 0.001, 0], m: "fita", anim: "cai", ordem: 1 },
		{ f: "placa", t: [0.36, 0.22], p: [w * 0.18, h * 0.62, d / 2 + 0.003], m: "branco", texto: "▮▮▮ ▮▮", tamTexto: 0.4, anim: "cresce", ordem: 2 },
	]),
	pilha_caixas: ({ n = 3 }) => R(Array.from({ length: n }, (_, i) => ({ f: "caixa" as const, t: [1.1, 0.7, 0.85], p: [(i % 2) * 0.15, 0.35 + i * 0.7, (i % 2) * -0.1], r: [0, i * 8, 0], m: "papelao", raio: 0.02, anim: "cai" as const, ordem: i }))),
	// pilha de cédulas com cinta amarela (dinheiro, investimento)
	dinheiro: ({ n = 6 }) => R(Array.from({ length: n }, (_, i) => [
		{ f: "caixa" as const, t: [1.56, 0.16, 0.68], p: [0, 0.08 + i * 0.17, 0], r: [0, (i % 3 - 1) * 2, 0], m: "dinheiro", raio: 0.01, anim: "cai" as const, ordem: i },
		{ f: "caixa" as const, t: [0.2, 0.165, 0.69], p: [0, 0.08 + i * 0.17, 0], r: [0, (i % 3 - 1) * 2, 0], m: "amarelo", anim: "cai" as const, ordem: i + 0.1 },
	]).flat()),
	moedas: ({ n = 4 }) => R(Array.from({ length: n }, (_, i) => Array.from({ length: 3 + ((i * 5) % 6) }, (_, j) => ({ f: "cilindro" as const, t: [0.32, 0.07], p: [(i - (n - 1) / 2) * 0.75, 0.035 + j * 0.075, (i % 2) * 0.3], m: "ouro", anim: "cai" as const, ordem: i + j * 0.25 }))).flat()),
	// rack de servidor: gavetas empilhadas com LEDs amarelos
	servidor: ({ n = 7 }) => R([
		...Array.from({ length: n }, (_, i) => ({ f: "caixa" as const, t: [1.0, 0.24, 1.3], p: [0, 0.13 + i * 0.26, 0], m: "branco", raio: 0.015, anim: "cai" as const, ordem: i })),
		...Array.from({ length: n }, (_, i) => ({ f: "caixa" as const, t: [0.5, 0.05, 0.02], p: [-0.12, 0.13 + i * 0.26, 0.66], m: "grafite", anim: "cresce" as const, ordem: n + i * 0.3 })),
		...Array.from({ length: n }, (_, i) => ({ f: "esfera" as const, t: [0.03], p: [0.36, 0.13 + i * 0.26, 0.66], m: "luz", anim: "cresce" as const, ordem: n + i * 0.3 })),
	]),
	predio: ({ andares = 8 }) => R([
		{ f: "caixa", t: [1.2, andares * 0.32, 1.2], p: [0, (andares * 0.32) / 2, 0], m: "branco" },
		{ f: "caixa", t: [1.0, 0.14, 0.02], p: [0, 0.2, 0.61], m: "luz", rep: { n: andares, d: [0, 0.32, 0] }, anim: "cresce", ordem: 2 },
		{ f: "caixa", t: [0.02, 0.14, 1.0], p: [0.61, 0.2, 0], m: "luz", rep: { n: andares, d: [0, 0.32, 0] }, anim: "cresce", ordem: 2 },
		{ f: "caixa", t: [0.5, 0.2, 0.5], p: [0, andares * 0.32 + 0.1, 0], m: "cinza", anim: "cai", ordem: 3 },
	]),
	casa: () => R([
		{ f: "caixa", t: [1.4, 0.9, 1.1], p: [0, 0.45, 0], m: "branco" },
		{ f: "extrude", pts: [[-0.78, 0], [0.78, 0], [0, 0.6]], prof: 1.25, p: [0, 0.9, 0], r: [0, 90, 0], m: "ardosia", anim: "cai", ordem: 1 },
		{ f: "caixa", t: [0.3, 0.5, 0.02], p: [-0.25, 0.25, 0.56], m: "madeira", ordem: 2 },
		{ f: "caixa", t: [0.3, 0.25, 0.02], p: [0.3, 0.55, 0.56], m: "luz", ordem: 2 },
	]),
	celular: () => R([
		{ f: "caixa", t: [0.75, 1.5, 0.08], p: [0, 0.75, 0], m: "preto", raio: 0.08 },
		{ f: "caixa", t: [0.68, 1.4, 0.01], p: [0, 0.75, 0.042], m: "tela", raio: 0.005, anim: "cresce", ordem: 1 },
	], { el: 18 }),
	notebook: () => R([
		{ f: "caixa", t: [1.6, 0.06, 1.1], p: [0, 0.03, 0], m: "metal", raio: 0.02 },
		{ f: "caixa", t: [1.4, 0.01, 0.5], p: [0, 0.065, 0.05], m: "grafite", ordem: 1 },
		{ f: "caixa", t: [1.6, 1.0, 0.04], p: [0, 0.5, -0.55], r: [-12, 0, 0], m: "metal", raio: 0.02, ordem: 2 },
		{ f: "caixa", t: [1.46, 0.86, 0.01], p: [0, 0.5, -0.525], r: [-12, 0, 0], m: "telaL", anim: "cresce", ordem: 3 },
	]),
	monitor: () => R([
		{ f: "cilindro", t: [0.3, 0.04], p: [0, 0.02, 0], m: "grafite" },
		{ f: "caixa", t: [0.08, 0.6, 0.08], p: [0, 0.32, -0.05], m: "grafite", ordem: 1 },
		{ f: "caixa", t: [1.8, 1.05, 0.06], p: [0, 1.05, 0], m: "preto", raio: 0.02, anim: "cai", ordem: 2 },
		{ f: "caixa", t: [1.7, 0.95, 0.01], p: [0, 1.05, 0.032], m: "telaL", anim: "cresce", ordem: 3 },
	]),
	// cérebro estilizado: 2 hemisférios de bolhas + tronco
	cerebro: ({ cor = "rosa" }) => R([
		...[-1, 1].flatMap((s) => circ(9, 0.42, (x, y, k) => [s * (0.33 + Math.abs(y) * 0.2), 0.85 + x * 0.55, y * 0.9, k]).map(([x, y, z, k]) => ({ f: "esfera" as const, t: [0.34], p: [x, y, z], esc: [0.9, 0.8, 1], m: cor, anim: "cresce" as const, ordem: k * 0.3 + (s > 0 ? 0.15 : 0) }))),
		{ f: "cilindro", t: [0.12, 0.08, 0.5], p: [0, 0.3, -0.1], r: [15, 0, 0], m: cor, ordem: 0 },
	]),
	engrenagem: ({ n = 12, cor = "amarelo" }) => R([
		{ f: "extrude", pts: engrenagemPts(n, 1, 0.82), furos: [circ(24, 0.28, (x, y) => [x, y])], prof: 0.3, bisel: 0.02, p: [0, 1.05, 0], m: cor, anim: "cresce" },
	], { el: 22 }),
	chave: () => R([
		{ f: "caixa", t: [1.8, 0.1, 0.22], p: [0, 0.05, 0], m: "aco", raio: 0.04 },
		{ f: "extrude", pts: [...circ(20, 0.32, (x, y) => [x, y])], furos: [[[0.05, -0.12], [0.4, -0.12], [0.4, 0.12], [0.05, 0.12]]], prof: 0.1, p: [1.0, 0.05, 0], r: [90, 0, 0], m: "aco", ordem: 1 },
		{ f: "torno", pts: [[0, 0], [0.22, 0], [0.22, 0.1], [0, 0.1]], p: [-1.0, 0, 0], m: "aco", ordem: 1 },
	], { el: 45 }),
	martelo: () => R([
		{ f: "cilindro", t: [0.06, 1.6], p: [0, 0.06, 0], r: [0, 0, 90], m: "madeira" },
		{ f: "caixa", t: [0.22, 0.24, 0.62], p: [0.8, 0.12, 0], m: "aco", raio: 0.02, anim: "cai", ordem: 1 },
	], { el: 40 }),
	lampada: () => R([
		{ f: "torno", pts: [[0, 0], [0.18, 0], [0.2, 0.05], [0.18, 0.1], [0.2, 0.15], [0.18, 0.2], [0.2, 0.25], [0.18, 0.3]], m: "aco" },
		{ f: "torno", pts: [[0.17, 0.3], [0.22, 0.5], [0.42, 0.8], [0.45, 1.0], [0.36, 1.2], [0.2, 1.28], [0, 1.3]], m: "luz", anim: "cresce", ordem: 1 },
	]),
	cadeado: ({ cor = "amarelo" }) => R([
		{ f: "caixa", t: [1.0, 0.8, 0.4], p: [0, 0.4, 0], m: cor, raio: 0.08 },
		{ f: "toro", t: [0.32, 0.07], arco: 180, p: [0, 0.8, 0], m: "aco", anim: "cai", ordem: 1 },
		{ f: "cilindro", t: [0.07, 0.2], p: [-0.32, 0.9, 0], m: "aco", anim: "cai", ordem: 1 },
		{ f: "cilindro", t: [0.07, 0.2], p: [0.32, 0.9, 0], m: "aco", anim: "cai", ordem: 1 },
		{ f: "cilindro", t: [0.08, 0.02], p: [0, 0.45, 0.21], r: [90, 0, 0], m: "grafite", ordem: 2 },
	]),
	documento: ({ linhas = 6 }) => R([
		{ f: "caixa", t: [1.0, 0.02, 1.35], p: [0, 0.01, 0], m: "branco" },
		{ f: "caixa", t: [0.6, 0.01, 0.08], p: [-0.12, 0.025, -0.5], m: "grafite", anim: "cresce", ordem: 1 },
		{ f: "caixa", t: [0.8, 0.01, 0.04], p: [0, 0.025, -0.3], m: "cinza", rep: { n: linhas, d: [0, 0, 0.12] }, anim: "cresce", ordem: 2 },
		{ f: "cilindro", t: [0.12, 0.01], p: [0.3, 0.03, 0.5], m: "amarelo", anim: "cresce", ordem: 3 },
	], { el: 55 }),
	drone: () => R([
		{ f: "caixa", t: [0.7, 0.2, 0.7], p: [0, 0.3, 0], m: "grafite", raio: 0.06 },
		...[[1, 1], [1, -1], [-1, 1], [-1, -1]].flatMap(([a, b], k) => [
			{ f: "caixa" as const, t: [0.75, 0.05, 0.08], p: [a * 0.38, 0.33, b * 0.38], r: [0, a * b > 0 ? -45 : 45, 0], m: "grafite", ordem: 1 },
			{ f: "cilindro" as const, t: [0.06, 0.12], p: [a * 0.7, 0.38, b * 0.7], m: "preto", ordem: 2 },
			{ f: "cilindro" as const, t: [0.3, 0.01], p: [a * 0.7, 0.45, b * 0.7], m: "vidro", anim: "cresce" as const, ordem: 3 + k * 0.2 },
		]),
		{ f: "caixa", t: [0.36, 0.16, 0.5], p: [0, 0.12, 0], m: "amarelo", raio: 0.02, anim: "cai", ordem: 4 },
	]),
	// picape "argila" (a ref. mostra a picape em argila branca antes de virar foto)
	picape: ({ cor = "argila" }) => R([
		{ f: "caixa", t: [3.2, 0.45, 1.3], p: [0, 0.55, 0], m: cor, raio: 0.12 },
		{ f: "caixa", t: [1.3, 0.5, 1.2], p: [0.3, 0.98, 0], m: cor, raio: 0.12, anim: "cai", ordem: 1 },
		{ f: "caixa", t: [1.22, 0.36, 1.22], p: [0.3, 1.0, 0], m: "vidro", raio: 0.05, ordem: 2 },
		{ f: "caixa", t: [1.2, 0.3, 1.25], p: [-0.95, 0.9, 0], m: cor, raio: 0.04, ordem: 1 },
		...[[1.05, 1], [1.05, -1], [-1.05, 1], [-1.05, -1]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.33, 0.24], p: [x, 0.33, z * 0.62], r: [90, 0, 0], m: "borracha", anim: "cresce" as const, ordem: 0.5 })),
	]),
	caminhao: () => R([
		{ f: "caixa", t: [2.6, 1.3, 1.2], p: [-0.5, 1.0, 0], m: "branco", raio: 0.04 },
		{ f: "caixa", t: [0.9, 0.95, 1.15], p: [1.3, 0.82, 0], m: "amarelo", raio: 0.08, ordem: 1 },
		{ f: "caixa", t: [0.02, 0.4, 0.9], p: [1.76, 1.0, 0], m: "vidro", ordem: 2 },
		...[[1.25, 1], [1.25, -1], [-1.2, 1], [-1.2, -1], [-0.4, 1], [-0.4, -1]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.3, 0.22], p: [x, 0.3, z * 0.58], r: [90, 0, 0], m: "borracha", anim: "cresce" as const, ordem: 0.5 })),
	]),
	// braço robótico industrial
	robo: ({ cor = "azul" }) => R([
		{ f: "cilindro", t: [0.5, 0.55, 0.3], p: [0, 0.15, 0], m: "grafite" },
		{ f: "cilindro", t: [0.3, 0.4], p: [0, 0.5, 0], m: cor, ordem: 1 },
		{ f: "caixa", t: [0.28, 1.3, 0.3], p: [0.15, 1.2, 0], r: [0, 0, -20], m: cor, raio: 0.1, ordem: 2 },
		{ f: "esfera", t: [0.2], p: [0.38, 1.82, 0], m: "branco", ordem: 3 },
		{ f: "caixa", t: [1.1, 0.22, 0.24], p: [0.85, 1.95, 0], r: [0, 0, 12], m: cor, raio: 0.08, ordem: 4 },
		{ f: "cilindro", t: [0.1, 0.3], p: [1.42, 1.98, 0], r: [0, 0, 90], m: "aco", ordem: 5 },
	]),
	escada: ({ n = 5, acento = "amarelo" }) => R(Array.from({ length: n }, (_, i) => ({ f: "caixa" as const, t: [0.6, 0.3 * (i + 1), 1.5], p: [i * 0.6, 0.15 * (i + 1), 0], m: i === n - 1 ? acento : "branco", ordem: i }))),
	globo: () => R([
		{ f: "cilindro", t: [0.35, 0.06], p: [0, 0.03, 0], m: "grafite" },
		{ f: "cilindro", t: [0.04, 0.25], p: [0, 0.18, 0], m: "grafite", ordem: 1 },
		{ f: "esfera", t: [0.8], p: [0, 1.1, 0], m: "azulC", anim: "cresce", ordem: 2 },
		{ f: "toro", t: [0.86, 0.025], arco: 200, p: [0, 1.1, 0], r: [0, 90, 23], m: "aco", ordem: 3 },
	]),
	relogio: () => R([
		{ f: "cilindro", t: [0.9, 0.18], p: [0, 0.9, 0], r: [90, 0, 0], m: "madeira" },
		{ f: "cilindro", t: [0.8, 0.02], p: [0, 0.9, 0.1], r: [90, 0, 0], m: "branco", ordem: 1 },
		{ f: "caixa", t: [0.05, 0.55, 0.02], p: [0, 1.12, 0.12], m: "preto", anim: "cresce", ordem: 2 },
		{ f: "caixa", t: [0.4, 0.05, 0.02], p: [0.18, 0.9, 0.13], m: "preto", anim: "cresce", ordem: 2 },
		{ f: "caixa", t: [0.06, 0.06, 0.02], p: [0, 1.58, 0.11], m: "preto", rep: { n: 1, d: [0, 0, 0] }, ordem: 3 },
	], { el: 12, az: 20 }),
	bateria: ({ carga = 0.7 }) => R([
		{ f: "caixa", t: [0.8, 1.5, 0.8], p: [0, 0.75, 0], m: "grafite", raio: 0.08 },
		{ f: "caixa", t: [0.3, 0.12, 0.3], p: [0, 1.56, 0], m: "aco", ordem: 1 },
		{ f: "caixa", t: [0.6, 1.3 * carga, 0.02], p: [0, 0.1 + 0.65 * carga, 0.41], m: "luz", ordem: 2 },
	]),
	chip: () => R([
		{ f: "caixa", t: [1.4, 0.12, 1.4], p: [0, 0.06, 0], m: "preto", raio: 0.02 },
		{ f: "caixa", t: [0.7, 0.03, 0.7], p: [0, 0.135, 0], m: "metal", anim: "cai", ordem: 1 },
		{ f: "caixa", t: [0.06, 0.03, 0.22], p: [-0.55, 0.02, 0.8], m: "ouro", rep: { n: 10, d: [0.122, 0, 0] }, ordem: 2 },
		{ f: "caixa", t: [0.22, 0.03, 0.06], p: [0.8, 0.02, -0.55], m: "ouro", rep: { n: 10, d: [0, 0, 0.122] }, ordem: 2 },
	], { el: 40 }),
	trofeu: () => R([
		{ f: "caixa", t: [0.8, 0.3, 0.8], p: [0, 0.15, 0], m: "grafite" },
		{ f: "torno", pts: [[0.08, 0], [0.08, 0.4], [0.25, 0.5], [0.45, 0.8], [0.5, 1.2], [0, 1.2]], p: [0, 0.3, 0], m: "ouro", anim: "cresce", ordem: 1 },
	]),
	foguete: () => R([
		{ f: "torno", pts: [[0, 0], [0.32, 0.05], [0.36, 1.4], [0.25, 1.9], [0, 2.2]], m: "branco" },
		{ f: "cilindro", t: [0.14, 0.03], p: [0, 1.35, 0.33], r: [80, 0, 0], m: "azul", ordem: 1 },
		...[0, 120, 240].map((a, k) => ({ f: "extrude" as const, pts: [[0, 0], [0.5, -0.1], [0.5, 0.2], [0, 0.7]], prof: 0.05, p: [0, 0.05, 0], r: [0, a, 0], m: "vermelho", anim: "cai" as const, ordem: 2 + k * 0.2 })),
	]),
	livros: ({ n = 4 }) => R(Array.from({ length: n }, (_, i) => ({ f: "caixa" as const, t: [1.3 - i * 0.05, 0.2, 0.9], p: [0, 0.1 + i * 0.205, 0], r: [0, (i % 2 ? 6 : -4), 0], m: ["azul", "vermelho", "amarelo", "verde", "grafite"][i % 5], raio: 0.02, anim: "cai" as const, ordem: i }))),
	maleta: () => R([
		{ f: "caixa", t: [1.4, 1.0, 0.4], p: [0, 0.5, 0], m: "grafite", raio: 0.06 },
		{ f: "toro", t: [0.18, 0.04], arco: 180, p: [0, 1.0, 0], m: "preto", ordem: 1 },
		{ f: "caixa", t: [0.1, 0.12, 0.02], p: [0.4, 0.85, 0.21], m: "ouro", rep: { n: 2, d: [-0.8, 0, 0] }, ordem: 2 },
	]),
	alvo: () => R([
		...[1, 0.75, 0.5, 0.25].map((r, k) => ({ f: "cilindro" as const, t: [r, 0.06 + k * 0.02], p: [0, 1.1, 0.02 * k], r: [90, 0, 0], m: k % 2 ? "branco" : "vermelho", anim: "cresce" as const, ordem: k })),
		{ f: "cilindro", t: [0.03, 0.9], p: [0.15, 1.15, 0.45], r: [70, 0, 0], m: "grafite", anim: "cai", ordem: 5 },
	], { el: 15 }),
	// marcador de mapa (pino) — para "rede"/lugares
	pino: ({ cor = "amarelo" }) => R([
		{ f: "torno", pts: [[0, 0], [0.05, 0.1], [0.25, 0.6], [0.32, 0.85], [0.25, 1.05], [0, 1.12]], m: cor, anim: "cai" },
		{ f: "esfera", t: [0.1], p: [0, 0.86, 0.22], m: "branco", ordem: 1 },
	]),
	// ---------- 11/12/2026: estudo das refs (fusão, chips, IA) + pedido do dono: qualquer objeto ----------
	pessoa: ({ cor = "azul" }) => R(pessoaPecas(0, 0, cor), { el: 18 }),
	multidao: ({ n = 7, cores = ["azul", "vermelho", "amarelo", "verde", "grafite"] }) => R(Array.from({ length: n }, (_, i) => pessoaPecas(((i % 4) - 1.5) * 0.75 + (Math.floor(i / 4) % 2) * 0.37, Math.floor(i / 4) * -0.8, cores[i % cores.length], i * 0.4)).flat(), { el: 22 }),
	carro: ({ cor = "vermelho" }) => R([
		{ f: "caixa", t: [2.6, 0.5, 1.2], p: [0, 0.55, 0], m: cor, raio: 0.16 },
		{ f: "caixa", t: [1.4, 0.5, 1.08], p: [-0.15, 1.0, 0], m: cor, raio: 0.2, anim: "cai", ordem: 1 },
		{ f: "caixa", t: [1.3, 0.34, 1.12], p: [-0.15, 1.02, 0], m: "vidro", raio: 0.1, anim: "cai", ordem: 1.2 },
		...[[0.85, 1], [0.85, -1], [-0.85, 1], [-0.85, -1]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.3, 0.22], p: [x, 0.32, z * 0.56], r: [90, 0, 0], m: "borracha", anim: "cresce" as const, ordem: 0.5 })),
		...[[0.85, 1], [0.85, -1], [-0.85, 1], [-0.85, -1]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.15, 0.24], p: [x, 0.32, z * 0.56], r: [90, 0, 0], m: "metal", anim: "cresce" as const, ordem: 0.7 })),
		{ f: "esfera", t: [0.08], p: [1.3, 0.62, 0.38], m: "luz", rep: { n: 2, d: [0, 0, -0.76] }, anim: "cresce", ordem: 2 },
	]),
	moto: ({ cor = "vermelho" }) => R([
		{ f: "toro", t: [0.34, 0.1], p: [-0.75, 0.44, 0], m: "borracha", anim: "cresce" },
		{ f: "toro", t: [0.34, 0.1], p: [0.75, 0.44, 0], m: "borracha", anim: "cresce" },
		{ f: "cilindro", t: [0.12, 0.12], p: [-0.75, 0.44, 0], r: [90, 0, 0], m: "metal", ordem: 0.3 },
		{ f: "cilindro", t: [0.12, 0.12], p: [0.75, 0.44, 0], r: [90, 0, 0], m: "metal", ordem: 0.3 },
		{ f: "tubo", pts: [[-0.75, 0.44, 0], [-0.25, 0.78, 0], [0.4, 0.82, 0], [0.62, 0.95, 0]], raio: 0.05, m: "grafite", ordem: 1 },
		{ f: "tubo", pts: [[0.75, 0.44, 0], [0.62, 0.95, 0], [0.55, 1.2, 0]], raio: 0.045, m: "aco", ordem: 1 },
		{ f: "caixa", t: [0.45, 0.34, 0.3], p: [0.0, 0.62, 0], m: "aco", raio: 0.05, ordem: 1.2 },
		{ f: "caixa", t: [0.6, 0.26, 0.34], p: [0.18, 0.98, 0], m: cor, raio: 0.12, anim: "cai", ordem: 2 },
		{ f: "caixa", t: [0.55, 0.1, 0.3], p: [-0.38, 0.98, 0], m: "preto", raio: 0.04, anim: "cai", ordem: 2.2 },
		{ f: "cilindro", t: [0.03, 0.7], p: [0.55, 1.2, 0], r: [90, 0, 0], m: "metal", anim: "cai", ordem: 2.5 },
		{ f: "esfera", t: [0.09], p: [0.72, 1.05, 0], m: "luz", anim: "cresce", ordem: 3 },
	], { el: 15 }),
	usina: () => R([
		...[-1.1, 0.4].map((x, k) => ({ f: "torno" as const, pts: [[0.85, 0], [0.62, 1.0], [0.52, 1.5], [0.6, 2.1]], p: [x, 0, -0.4], m: "branco", ordem: k * 0.5 })),
		...[-1.1, 0.4].flatMap((x, k) => [0, 1, 2].map((j) => ({ f: "esfera" as const, t: [0.26 + j * 0.1], p: [x + 0.1 + j * 0.32, 2.45 + j * 0.45, -0.4], m: "argila", anim: "cresce" as const, ordem: 2 + k * 0.3 + j * 0.3 }))),
		{ f: "caixa", t: [1.6, 0.8, 0.9], p: [1.6, 0.4, 0.6], m: "branco", ordem: 1 },
		{ f: "caixa", t: [1.4, 0.18, 0.02], p: [1.6, 0.5, 1.06], m: "luz", ordem: 1.5 },
		{ f: "cilindro", t: [0.12, 0.16, 2.2], p: [2.2, 1.1, 0.2], m: "grafite", ordem: 1.2 },
		{ f: "cilindro", t: [0.165, 0.12], p: [2.2, 1.9, 0.2], m: "vermelho", ordem: 1.6 },
	]),
	virus: ({ cor = "virus", n = 26 }) => R([
		{ f: "esfera", t: [0.75], p: [0, 1.1, 0], m: cor, anim: "cresce" },
		...fibo(n).flatMap((d, k) => [
			{ f: "cilindro" as const, t: [0.04, 0.32], p: [d[0] * 0.88, 1.1 + d[1] * 0.88, d[2] * 0.88], r: apontar(d), m: "argila", anim: "cresce" as const, ordem: 1 + k * 0.04 },
			{ f: "esfera" as const, t: [0.09], p: [d[0] * 1.05, 1.1 + d[1] * 1.05, d[2] * 1.05], m: "amarelo", anim: "cresce" as const, ordem: 1.2 + k * 0.04 },
		]),
	], { el: 20 }),
	bacteria: ({ cor = "bacteria" }) => R([
		{ f: "cilindro", t: [0.32, 1.2], p: [0, 0.8, 0], r: [0, 0, -70], m: cor, anim: "cresce" },
		{ f: "esfera", t: [0.32], p: [0.56, 1.0, 0], m: cor, anim: "cresce" },
		{ f: "esfera", t: [0.32], p: [-0.56, 0.6, 0], m: cor, anim: "cresce" },
		...[0, 1, 2].map((k) => ({ f: "tubo" as const, pts: [[-0.8, 0.55, (k - 1) * 0.15], [-1.1, 0.7, (k - 1) * 0.3], [-1.4, 0.45, (k - 1) * 0.4], [-1.7, 0.6, (k - 1) * 0.5]], raio: 0.025, m: "verde", ordem: 1 + k * 0.2 })),
	]),
	pilula: ({ a = "vermelho", b = "branco" }) => R([
		{ f: "cilindro", t: [0.3, 0.55], p: [-0.24, 0.5, 0], r: [0, 0, -70], m: a, anim: "cai" },
		{ f: "esfera", t: [0.3], p: [-0.5, 0.4, 0], m: a, anim: "cai" },
		{ f: "cilindro", t: [0.3, 0.55], p: [0.27, 0.69, 0], r: [0, 0, -70], m: b, anim: "cai", ordem: 0.5 },
		{ f: "esfera", t: [0.3], p: [0.52, 0.78, 0], m: b, anim: "cai", ordem: 0.5 },
	], { el: 25 }),
	// mente: cabeça em raio-x com o cérebro aceso dentro
	cabeca: ({ cor = "rosa" }) => R([
		{ f: "cilindro", t: [0.28, 0.34, 0.6], p: [0, 0.3, 0], m: "argila" },
		{ f: "esfera", t: [0.82], p: [0, 1.25, 0.05], esc: [0.86, 1, 0.98], m: "raiox", ordem: 1, sombra: false },
		...circ(8, 0.26, (x, y, k) => [x * 1.1, 1.42 + y * 0.6, 0.05, k]).map(([x, y, z, k]) => ({ f: "esfera" as const, t: [0.24], p: [x, y, z], esc: [0.9, 0.8, 1.1], m: cor, anim: "cresce" as const, ordem: 1.5 + k * 0.15 })),
		{ f: "esfera", t: [0.06], p: [0.62, 1.18, 0.4], m: "neonA", anim: "cresce", ordem: 3 },
	], { el: 12 }),
	// IA: cabeça de robô com visor e olhos acesos
	ia: ({ olho = "neonA" }) => R([
		{ f: "cilindro", t: [0.2, 0.3], p: [0, 0.15, 0], m: "grafite" },
		{ f: "caixa", t: [1.3, 1.0, 1.0], p: [0, 0.8, 0], m: "branco", raio: 0.24, anim: "cai", ordem: 1 },
		{ f: "caixa", t: [1.06, 0.38, 0.06], p: [0, 0.86, 0.5], m: "tela", raio: 0.1, anim: "cresce", ordem: 2 },
		{ f: "esfera", t: [0.08], p: [-0.24, 0.86, 0.55], m: olho, anim: "cresce", ordem: 3 },
		{ f: "esfera", t: [0.08], p: [0.24, 0.86, 0.55], m: olho, anim: "cresce", ordem: 3 },
		{ f: "cilindro", t: [0.17, 0.12], p: [-0.7, 0.85, 0], r: [0, 0, 90], m: "grafite", ordem: 2 },
		{ f: "cilindro", t: [0.17, 0.12], p: [0.7, 0.85, 0], r: [0, 0, 90], m: "grafite", ordem: 2 },
		{ f: "cilindro", t: [0.025, 0.35], p: [0, 1.45, 0], m: "aco", anim: "sobe", ordem: 2.5 },
		{ f: "esfera", t: [0.07], p: [0, 1.65, 0], m: olho, anim: "cresce", ordem: 3 },
	], { el: 14 }),
	pc: () => R([
		{ f: "cilindro", t: [0.28, 0.04], p: [-0.3, 0.02, 0], m: "grafite" },
		{ f: "caixa", t: [0.07, 0.5, 0.07], p: [-0.3, 0.27, -0.05], m: "grafite", ordem: 0.5 },
		{ f: "caixa", t: [1.6, 0.95, 0.06], p: [-0.3, 0.95, 0], m: "preto", raio: 0.02, anim: "cai", ordem: 1 },
		{ f: "caixa", t: [1.5, 0.85, 0.01], p: [-0.3, 0.95, 0.032], m: "telaL", anim: "cresce", ordem: 2 },
		{ f: "caixa", t: [0.42, 1.05, 0.9], p: [0.95, 0.52, -0.1], m: "grafite", raio: 0.03, ordem: 1 },
		{ f: "esfera", t: [0.03], p: [0.95, 0.9, 0.36], m: "neonA", anim: "cresce", ordem: 2.5 },
		{ f: "caixa", t: [1.2, 0.05, 0.38], p: [-0.3, 0.025, 0.6], m: "cinza", raio: 0.015, anim: "cresce", ordem: 2 },
	]),
	// cavalo estilizado (Clever Hans): corpo, pescoço, cabeça, pernas, crina, cauda
	cavalo: ({ cor = "cavalo" }) => R([
		...[[0.55, 0.18], [0.55, -0.18], [-0.55, 0.18], [-0.55, -0.18]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.075, 0.06, 0.95], p: [x, 0.48, z], m: cor, anim: "sobe" as const, ordem: 0 })),
		...[[0.55, 0.18], [0.55, -0.18], [-0.55, 0.18], [-0.55, -0.18]].map(([x, z]) => ({ f: "cilindro" as const, t: [0.08, 0.1], p: [x, 0.05, z], m: "crina", ordem: 0.2 })),
		{ f: "caixa", t: [1.55, 0.55, 0.52], p: [0, 1.15, 0], m: cor, raio: 0.24, anim: "sobe", ordem: 1 },
		{ f: "caixa", t: [0.34, 0.8, 0.3], p: [0.78, 1.6, 0], r: [0, 0, -32], m: cor, raio: 0.13, anim: "sobe", ordem: 1.5 },
		{ f: "caixa", t: [0.62, 0.28, 0.27], p: [1.12, 1.92, 0], r: [0, 0, -28], m: cor, raio: 0.11, anim: "cai", ordem: 2 },
		{ f: "esfera", t: [0.035], p: [1.08, 2.04, 0.14], m: "preto", rep: { n: 2, d: [0, 0, -0.28] }, anim: "cresce", ordem: 2.5 },
		{ f: "cone", t: [0.06, 0.18], p: [0.92, 2.14, 0.08], m: cor, rep: { n: 2, d: [0, 0, -0.16] }, anim: "cresce", ordem: 2.5 },
		{ f: "caixa", t: [0.1, 0.72, 0.08], p: [0.66, 1.72, 0], r: [0, 0, -32], m: "crina", raio: 0.03, anim: "cai", ordem: 2.6 },
		{ f: "tubo", pts: [[-0.75, 1.3, 0], [-0.95, 1.1, 0], [-1.0, 0.75, 0.05]], raio: 0.06, m: "crina", ordem: 2.8 },
	], { el: 14, az: 30 }),
	olho: ({ iris = "azul" }) => R([
		{ f: "esfera", t: [0.9], p: [0, 1.0, 0], m: "branco", anim: "cresce" },
		{ f: "cilindro", t: [0.38, 0.06], p: [0, 1.0, 0.86], r: [90, 0, 0], m: iris, anim: "cresce", ordem: 1 },
		{ f: "cilindro", t: [0.17, 0.07], p: [0, 1.0, 0.885], r: [90, 0, 0], m: "preto", anim: "cresce", ordem: 1.5 },
		{ f: "esfera", t: [0.05], p: [0.09, 1.1, 0.93], m: "branco", anim: "cresce", ordem: 2 },
	], { el: 8, az: 18 }),
	quadro_negro: ({ txt = "2 + 3 = ?" }) => R([
		{ f: "caixa", t: [2.2, 1.4, 0.1], p: [0, 1.55, 0], m: "madeira", raio: 0.02 },
		{ f: "placa", t: [2.0, 1.2], p: [0, 1.55, 0.056], m: "#2F4A3A", texto: txt, corTexto: "#F4F1E8", tamTexto: 0.32, anim: "cresce", ordem: 1 },
		{ f: "cilindro", t: [0.04, 1.6], p: [-0.8, 0.8, -0.2], r: [12, 0, 0], m: "madeira", ordem: 0.5 },
		{ f: "cilindro", t: [0.04, 1.6], p: [0.8, 0.8, -0.2], r: [12, 0, 0], m: "madeira", ordem: 0.5 },
	], { el: 10, az: 22 }),
	atomo: () => R([
		{ f: "esfera", t: [0.16], p: [0, 1.0, 0], m: "vermelho", anim: "cresce" },
		{ f: "esfera", t: [0.16], p: [0.17, 1.1, 0.05], m: "branco", anim: "cresce" },
		{ f: "esfera", t: [0.16], p: [-0.1, 1.16, -0.12], m: "vermelho", anim: "cresce" },
		...[0, 60, 120].map((a, k) => ({ f: "toro" as const, t: [0.85, 0.015], p: [0, 1.05, 0], r: [70, a, 0], m: "grafite", anim: "cresce" as const, ordem: 1 + k * 0.3 })),
		...[0, 60, 120].map((a, k) => ({ f: "esfera" as const, t: [0.07], p: [Math.cos((a * Math.PI) / 180) * 0.85, 1.05 + Math.sin(k + 1) * 0.3, Math.sin((a * Math.PI) / 180) * 0.6], m: "neonA", anim: "cresce" as const, ordem: 2 + k * 0.3 })),
	], { el: 18 }),
	// reator de fusão (ref. DghsYrjzzCn): anel de ímãs em volta do plasma rosa
	tokamak: ({ n = 16 }) => R([
		{ f: "toro", t: [1.0, 0.22], p: [0, 0.7, 0], r: [90, 0, 0], m: "neon", anim: "cresce" },
		{ f: "caixa", t: [0.14, 1.15, 0.62], p: [0, 0.7, 0], m: "metal", rad: { n, r: 1.0 }, anim: "cai", ordem: 1 },
		{ f: "cilindro", t: [0.34, 1.5], p: [0, 0.75, 0], m: "aco", anim: "sobe", ordem: 0.5 },
		{ f: "cilindro", t: [1.5, 1.5, 0.1], p: [0, 0.05, 0], m: "grafite", ordem: 0 },
	], { el: 32 }),
	nuvem: () => R([
		{ f: "esfera", t: [0.55], p: [0, 1.0, 0], m: "branco", anim: "cresce" },
		{ f: "esfera", t: [0.42], p: [-0.6, 0.85, 0.1], m: "branco", anim: "cresce", ordem: 0.3 },
		{ f: "esfera", t: [0.45], p: [0.6, 0.88, 0], m: "branco", anim: "cresce", ordem: 0.5 },
		{ f: "esfera", t: [0.35], p: [0.25, 1.35, -0.1], m: "branco", anim: "cresce", ordem: 0.7 },
		{ f: "caixa", t: [1.8, 0.3, 0.8], p: [0, 0.6, 0], m: "branco", raio: 0.15, ordem: 0 },
	], { el: 10 }),
	dna: ({ n = 14 }) => R([
		{ f: "tubo", pts: Array.from({ length: 40 }, (_, i) => [Math.cos(i * 0.35) * 0.45, i * 0.06, Math.sin(i * 0.35) * 0.45]), raio: 0.05, m: "azul" },
		{ f: "tubo", pts: Array.from({ length: 40 }, (_, i) => [Math.cos(i * 0.35 + Math.PI) * 0.45, i * 0.06, Math.sin(i * 0.35 + Math.PI) * 0.45]), raio: 0.05, m: "vermelho" },
		...Array.from({ length: n }, (_, k) => { const i = (k * 39) / n, a = i * 0.35; return { f: "cilindro" as const, t: [0.025, 0.88], p: [0, i * 0.06, 0], r: [0, (-a * 180) / Math.PI, 90], m: k % 2 ? "amarelo" : "verde", anim: "cresce" as const, ordem: 1 + k * 0.1 }; }),
	], { el: 12 }),
	// placa de mapa 3D (base escura com bisel) — para o "mapa" da ref.
	placa_mapa: ({ w = 3.2, d = 2.0, cor = "grafite" }) => R([{ f: "caixa", t: [w, 0.12, d], p: [0, 0.06, 0], m: cor, raio: 0.03 }], { el: 38 }),
	// três portas de auditório (14/12/2026, Monty Hall): batentes, folhas, maçanetas; a da direita abre
	portas_premio: () => R([
		{ f: "caixa", t: [3.5, 0.12, 0.9], p: [0, 0.06, 0], m: "grafite", ordem: 0 },
		...[-1.1, 0, 1.1].flatMap((x, i): Peca[] => {
			const cor = ["vermelho", "azul", "amarelo"][i], k = 0.4 + i * 0.35, aberta = i === 2;
			return [
				{ f: "caixa", t: [0.08, 1.7, 0.16], p: [x - 0.42, 0.97, 0], m: "branco", anim: "sobe", ordem: k },
				{ f: "caixa", t: [0.08, 1.7, 0.16], p: [x + 0.42, 0.97, 0], m: "branco", anim: "sobe", ordem: k },
				{ f: "caixa", t: [0.92, 0.1, 0.16], p: [x, 1.87, 0], m: "branco", anim: "cai", ordem: k + 0.2 },
				{ f: "caixa", t: [0.74, 1.66, 0.08], p: aberta ? [x + 0.18, 0.95, 0.3] : [x, 0.95, 0], r: aberta ? [0, 58, 0] : [0, 0, 0], m: cor, raio: 0.02, anim: "sobe", ordem: k + 0.4 },
				{ f: "esfera", t: [0.055], p: aberta ? [x + 0.02, 0.92, 0.58] : [x + 0.25, 0.92, 0.08], m: "metal", anim: "cresce", ordem: k + 0.8 },
			];
		}),
	], { el: 14 }),
	// satélite de navegação (14/12/2026): corpo dourado, dois painéis solares em 3 gomos, antenas voltadas pra Terra
	satelite_nav: () => R([
		{ f: "caixa", t: [0.8, 0.9, 0.8], p: [0, 1.1, 0], m: "amarelo", raio: 0.06, anim: "cresce", ordem: 0 },
		{ f: "caixa", t: [0.82, 0.08, 0.82], p: [0, 1.28, 0], m: "metal", anim: "cresce", ordem: 0.3 },
		...[-1, 1].flatMap((s): Peca[] => [
			{ f: "cilindro", t: [0.04, 0.34], p: [s * 0.56, 1.1, 0], r: [0, 0, 90], m: "metal", anim: "cresce", ordem: 0.6 },
			...[0, 1, 2].map((k): Peca => ({ f: "caixa", t: [0.46, 0.74, 0.04], p: [s * (0.98 + k * 0.49), 1.1, 0], r: [-18, 0, 0], m: "azul", raio: 0.01, anim: "cresce", ordem: 0.9 + k * 0.35 })),
			...[0, 1, 2].map((k): Peca => ({ f: "caixa", t: [0.46, 0.025, 0.05], p: [s * (0.98 + k * 0.49), 1.1, 0.01], r: [-18, 0, 0], m: "branco", anim: "cresce", ordem: 1.2 + k * 0.35 })),
		]),
		...[-0.2, 0, 0.2].map((x, i): Peca => ({ f: "cone", t: [0.08, 0.26], p: [x, 0.52, 0.1], m: "branco", anim: "cai", ordem: 1.6 + i * 0.2 })),
		{ f: "cilindro", t: [0.025, 0.55], p: [0, 1.82, 0], m: "metal", anim: "sobe", ordem: 2 },
		{ f: "esfera", t: [0.07], p: [0, 2.12, 0], m: "vermelho", anim: "cresce", ordem: 2.4 },
	], { el: 22 }),
};
