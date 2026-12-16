// Base do estilo Mostruário: tempo absoluto (s), âncoras por palavra, canvas three.js determinístico, legenda karaokê com estilo por cena.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import * as THREE from "three";

export const FPS = 30;
export const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export type Palavra = { word: string; start: number; end: number };
export const prog = (T: number, t: number, d: number, e: (x: number) => number = Easing.inOut(Easing.cubic)) => interpolate(T, [t, t + d], [0, 1], { ...cl, easing: e });
export const sai = Easing.out(Easing.cubic);
export const pulo = Easing.out(Easing.back(1.9));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
export const hz = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type Ctx = { ini: number[]; fim: number[]; pal: Palavra[]; base: string; p: (cena: number, palavra: string, d?: number, n?: number) => number };
export const fazCtx = (durs: number[], pal: Palavra[], base: string): Ctx => {
	let t = 0; const ini: number[] = [], fim: number[] = [];
	for (const d of durs) { ini.push(t); t += d; fim.push(t); }
	const p = (c: number, w: string, d = 0, n = 0) => {
		const a = pal.filter((x) => x.start >= ini[c] - 0.05 && x.start < fim[c] - 0.03 && norm(x.word).startsWith(norm(w)));
		return (a[n]?.start ?? a[0]?.start ?? ini[c]) + d;
	};
	return { ini, fim, pal, base, p };
};
// tempo absoluto do vídeo: as cenas ficam em layout sem Sequence
export const useT = () => useCurrentFrame() / FPS;

// ---------- three.js ----------
export type Carga = { tex: (src: string) => THREE.Texture; canvas: (w: number, h: number, d: (c: CanvasRenderingContext2D) => void) => THREE.CanvasTexture; img: (src: string) => HTMLImageElement };
export type Montagem = (o: { cena: THREE.Scene; cam: THREE.PerspectiveCamera; r: THREE.WebGLRenderer; carga: Carga }) => (T: number) => void | false;
export const Tres: React.FC<{ montar: Montagem; imgs?: string[]; w?: number; h?: number; sombra?: boolean; style?: React.CSSProperties }> = ({ montar, imgs = [], w = 1080, h = 1920, sombra = true, style }) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const est = useRef<{ r: THREE.WebGLRenderer; cena: THREE.Scene; cam: THREE.PerspectiveCamera; at: (T: number) => void | false } | null>(null);
	const [ok, setOk] = useState(false);
	const [h1] = useState(() => delayRender("three", { timeoutInMilliseconds: 90000 }));
	const T = useT();
	useEffect(() => {
		let vivo = true;
		(async () => {
			const mapa = new Map<string, HTMLImageElement>();
			await Promise.all([...new Set(imgs)].map((s) => new Promise<void>((res) => { const i = new Image(); i.onload = () => { mapa.set(s, i); res(); }; i.onerror = () => { console.log("sem imagem", s); res(); }; i.src = staticFile(s); })));
			await Promise.all(["900 40px Inter", "700 40px 'JetBrains Mono'", "400 40px Anton"].map((f) => document.fonts.load(f)));
			await document.fonts.ready;
			if (!vivo || !ref.current) return;
			const r = new THREE.WebGLRenderer({ canvas: ref.current, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
			r.setPixelRatio(1); r.setSize(w, h, false); r.shadowMap.enabled = sombra; r.shadowMap.type = THREE.PCFSoftShadowMap;
			r.toneMapping = THREE.NeutralToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
			const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, w / h, 0.05, 120);
			const pronta = (t: THREE.Texture) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
			const carga: Carga = {
				img: (s) => mapa.get(s)!, tex: (s) => pronta(new THREE.Texture(mapa.get(s))),
				canvas: (cw, ch, d) => { const c = document.createElement("canvas"); c.width = cw; c.height = ch; d(c.getContext("2d")!); return pronta(new THREE.CanvasTexture(c)) as THREE.CanvasTexture; },
			};
			est.current = { r, cena, cam, at: montar({ cena, cam, r, carga }) };
			setOk(true);
		})();
		return () => { vivo = false; est.current?.r.dispose(); est.current?.r.forceContextLoss(); est.current = null; continueRender(h1); };
	}, []);
	useLayoutEffect(() => {
		const e = est.current; if (!ok || !e) return;
		if (e.at(T) !== false) e.r.render(e.cena, e.cam); continueRender(h1);
	}, [T, ok]);
	return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, ...style }} />;
};
export const forma = (w: number, h: number, r: number) => {
	const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
	s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
	return s;
};
// laje arredondada deitada, base em y=0 e topo em y = e + 2*bisel
export const laje = (w: number, h: number, r: number, e: number, b = 0.01) => {
	const g = new THREE.ExtrudeGeometry(forma(w - 2 * b, h - 2 * b, r), { depth: e, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10 });
	g.translate(0, 0, b); g.rotateX(-Math.PI / 2); return g;
};
// plano deitado com cantos arredondados e UV 0..1
export const tampa = (w: number, h: number, r: number) => {
	const g = new THREE.ShapeGeometry(forma(w, h, r), 10), p = g.attributes.position, uv = g.attributes.uv;
	for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
	g.rotateX(-Math.PI / 2); return g;
};

// ---------- legenda ----------
export type EstLeg = { y?: number; fonte: string; tam?: number; peso?: number; cor: string; fraca?: string; alta?: string; caixa?: React.CSSProperties; contorno?: string; caps?: boolean; sombra?: string; esp?: number; larg?: number; italico?: boolean; max?: number };
export const Legenda: React.FC<{ x: Ctx; cena: number; e: EstLeg; ate?: number; de?: number }> = ({ x, cena, e, ate = 1e9, de = -1 }) => {
	const T = useT();
	const ws = x.pal.filter((w) => w.start >= x.ini[cena] - 0.05 && w.start < x.fim[cena] - 0.03 && w.start < ate && w.start >= de);
	const gs: Palavra[][] = []; let g: Palavra[] = [], n = 0;
	for (const w of ws) {
		if (g.length && n + w.word.length > (e.max ?? 24)) { gs.push(g); g = []; n = 0; }
		g.push(w); n += w.word.length + 1;
		if (/[.!?,:]$/.test(w.word) && n > 9) { gs.push(g); g = []; n = 0; }
	}
	if (g.length) gs.push(g);
	let k = gs.findIndex((q, i) => T < (gs[i + 1]?.[0].start ?? 1e9) - 0.04);
	if (k < 0) return null;
	const at = gs[k]; if (T < at[0].start - 0.15) return null;
	const u = prog(T, at[0].start - 0.08, 0.16, sai);
	return (
		<div style={{ position: "absolute", left: 60, right: 60, top: e.y ?? 1440, display: "flex", justifyContent: "center", transform: `translateY(${(1 - u) * 18}px) scale(${mix(0.94, 1, u)})`, opacity: u, zIndex: 50 }}>
			<div style={{ fontFamily: e.fonte, fontSize: e.tam ?? 62, fontWeight: e.peso ?? 800, fontStyle: e.italico ? "italic" : undefined, lineHeight: 1.16, textAlign: "center", textTransform: e.caps ? "uppercase" : undefined, letterSpacing: e.esp, textShadow: e.sombra, maxWidth: e.larg ?? 900, ...e.caixa, ...(e.contorno ? { WebkitTextStroke: e.contorno, paintOrder: "stroke fill" } : {}) }}>
				{at.map((w, i) => {
					const on = T >= w.start - 0.04, agora = on && T < (at[i + 1]?.start ?? w.end + 0.3) - 0.04;
					return <span key={i} style={{ color: agora && e.alta ? e.alta : on ? e.cor : e.fraca ?? e.cor, opacity: on || e.fraca ? 1 : 0.35 }}>{w.word}{i < at.length - 1 ? " " : ""}</span>;
				})}
			</div>
		</div>
	);
};
