// Traços refinados (11/12/2026): doodle de tinta como nas referências (traço orgânico com leve tremor de mão, volume em 3/4,
// hachura de sombra, detalhes pequenos). Cada traço leva sua cor (grafite, azul, vermelho, verde, laranja, cinza). Caixa 400×400.
export type P = number[][];
export const PI = Math.PI;
export const arco = (cx: number, cy: number, rx: number, ry: number, a0 = 0, a1 = PI * 2, n = 40): P =>
	Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
export const lin = (...p: P): P => p;
// curva suave (Catmull-Rom) por pontos de controle
export const suave = (pts: P, n = 12): P => {
	const out: P = [];
	for (let i = 0; i < pts.length - 1; i++) {
		const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
		for (let k = 0; k < n; k++) {
			const t = k / n, t2 = t * t, t3 = t2 * t;
			out.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)));
		}
	}
	out.push(pts[pts.length - 1]);
	return out;
};
// retângulo de cantos redondos (fechado)
export const rr = (x: number, y: number, w: number, h: number, r: number): P => {
	const p = [...arco(x + r, y + r, r, r, PI, 1.5 * PI, 8), ...arco(x + w - r, y + r, r, r, 1.5 * PI, 2 * PI, 8), ...arco(x + w - r, y + h - r, r, r, 0, 0.5 * PI, 8), ...arco(x + r, y + h - r, r, r, 0.5 * PI, PI, 8)];
	return [...p, p[0]];
};
// mapa bilinear num quadrilátero (TL, TR, BR, BL): perspectiva
export const bil = (Q: P, u: number, v: number): number[] => {
	const [a, b, c, d] = Q;
	return [0, 1].map((k) => (1 - v) * ((1 - u) * a[k] + u * b[k]) + v * ((1 - u) * d[k] + u * c[k]));
};
// hachura diagonal em zigue-zague dentro de um retângulo (sombra)
export const hach = (x: number, y: number, w: number, h: number, gap = 6): P => {
	const out: P = []; let flip = false;
	for (let k = x + y + gap; k < x + w + y + h; k += gap) {
		const xa = Math.max(x, k - (y + h)), xb = Math.min(x + w, k - y);
		if (xb <= xa) continue;
		const a = [xa, k - xa], b = [xb, k - xb];
		if (flip) out.push(b, a); else out.push(a, b);
		flip = !flip;
	}
	return out;
};
// preenchimento de elipse com linhas horizontais em zigue-zague (olho, lente, café)
export const prenche = (cx: number, cy: number, rx: number, ry: number, gap = 4): P => {
	const out: P = []; let flip = false;
	for (let y = cy - ry + gap / 2; y < cy + ry; y += gap) {
		const dx = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2));
		if (flip) out.push([cx + dx, y], [cx - dx, y]); else out.push([cx - dx, y], [cx + dx, y]);
		flip = !flip;
	}
	return out;
};
// tubo com espessura (braço, alça): dois contornos paralelos a uma curva central
export const tubo = (pts: P, w: number): P[] => {
	const c = suave(pts, 10), L: P = [], R: P = [];
	c.forEach((p, i) => {
		const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)];
		const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m;
		L.push([p[0] + (nx * w) / 2, p[1] + (ny * w) / 2]); R.push([p[0] - (nx * w) / 2, p[1] - (ny * w) / 2]);
	});
	return [L, R, [L[0], R[0]], [L[L.length - 1], R[R.length - 1]]];
};
// tremor de mão: reamostra a ~5 px e balança suavemente (sem quebrar a forma)
let SEED = 1;
export const tinta = (p: P, amp = 0.95): P => {
	const s = SEED++ * 7.31, out: P = []; let acc = 0;
	for (let i = 0; i < p.length - 1; i++) {
		const [x0, y0] = p[i], [x1, y1] = p[i + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 5));
		for (let k = 0; k < n; k++) { const t = k / n; out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, acc + d * t]); }
		acc += d;
	}
	out.push([...p[p.length - 1], acc]);
	return out.map(([x, y, a], i) => (i === 0 || i === out.length - 1 ? [x, y] : [x + amp * Math.sin(a / 23 + s) + amp * 0.5 * Math.sin(a / 9 + s * 2), y + amp * Math.cos(a / 19 + s * 1.3) + amp * 0.5 * Math.cos(a / 8 + s)]));
};
export const c = (cor: string, ...s: P[]): P[] => s.map((p) => Object.assign(tinta(p), { cor }) as P);

// gira um traço em torno de (cx, cy)
export const rot = (p: P, graus: number, cx = 200, cy = 200): P => {
	const a = (graus * PI) / 180, co = Math.cos(a), si = Math.sin(a);
	return p.map(([x, y]) => [cx + (x - cx) * co - (y - cy) * si, cy + (x - cx) * si + (y - cy) * co]);
};
export const pt = (x: number, y: number): P => [[x, y], [x + 0.8, y + 0.6]]; // ponto de pontilhado
export const nuvem = (cx: number, cy: number, w: number): P => suave([[cx - w, cy], [cx - w * 0.8, cy - w * 0.45], [cx - w * 0.3, cy - w * 0.6], [cx + w * 0.1, cy - w * 0.4], [cx + w * 0.55, cy - w * 0.55], [cx + w, cy - w * 0.1], [cx + w * 0.9, cy + w * 0.2], [cx - w * 0.8, cy + w * 0.2], [cx - w, cy]], 6);

