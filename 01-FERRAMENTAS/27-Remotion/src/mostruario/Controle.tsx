// Estilo 03 · Roxo 3D (catálogo 97): controle próprio e genérico, cortes duros macro/geral, rótulos de botão.
import React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { AbsoluteFill, Easing } from "remotion";
import { Ctx, Montagem, Tres, mix, prog, pulo, useT } from "./base";

const corpoForma = () => {
	const s = new THREE.Shape();
	s.moveTo(-1.15, 1.02); s.bezierCurveTo(-0.6, 1.12, 0.6, 1.12, 1.15, 1.02); s.bezierCurveTo(1.75, 1.0, 2.02, 0.72, 2.2, 0.1); s.bezierCurveTo(2.42, -0.65, 2.62, -1.5, 2.3, -1.82);
	s.bezierCurveTo(1.98, -2.08, 1.62, -1.75, 1.3, -1.2); s.bezierCurveTo(1.12, -0.86, 0.98, -0.72, 0.7, -0.72); s.lineTo(-0.7, -0.72); s.bezierCurveTo(-0.98, -0.72, -1.12, -0.86, -1.3, -1.2);
	s.bezierCurveTo(-1.62, -1.75, -1.98, -2.08, -2.3, -1.82); s.bezierCurveTo(-2.62, -1.5, -2.42, -0.65, -2.2, 0.1); s.bezierCurveTo(-2.02, 0.72, -1.75, 1.0, -1.15, 1.02);
	return s;
};
const rot = (txt: string, cor: string) => (c: CanvasRenderingContext2D) => { c.clearRect(0, 0, 900, 200); c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.roundRect(34, 40, 832, 140, 16); c.fill(); c.fillStyle = cor; c.beginPath(); c.roundRect(34, 26, 832, 140, 16); c.fill(); c.fillStyle = "#fdf9fc"; c.font = "700 78px 'JetBrains Mono'"; c.textAlign = "center"; c.letterSpacing = "6px"; c.fillText(txt, 452, 124); };

export const Controle: React.FC<{ x: Ctx }> = ({ x }) => {
	const T = useT(), i = x.ini[3], mv = x.p(3, "mais", -0.1), mu = x.p(3, "muitas", -0.12), de = x.p(3, "desejo"), dp = x.p(3, "desperta", -0.1);
	const montar: Montagem = ({ cena, cam, r, carga }) => {
		const pm = new THREE.PMREMGenerator(r); cena.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; cena.environmentIntensity = 0.26;
		r.toneMapping = THREE.ACESFilmicToneMapping;
		const k = new THREE.DirectionalLight("#ffe6f4", 1.25); k.position.set(-3, 5, 6); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.radius = 6; k.shadow.bias = -0.0006; k.shadow.normalBias = 0.02; Object.assign(k.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); cena.add(k);
		const p1 = new THREE.PointLight("#ff3d8b", 34); p1.position.set(3.5, -2.5, 2.5); const p2 = new THREE.PointLight("#7a3dff", 40); p2.position.set(-4, 1, 2); const p3 = new THREE.PointLight("#ff9350", 26); p3.position.set(0, -4, 2); cena.add(p1, p2, p3, new THREE.AmbientLight("#8a5aa8", 0.3));
		const G = new THREE.Group(); cena.add(G);
		const phy = (color: string, o: object = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, ...o });
		const add = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], px = 0, py = 0, pz = 0, pai: THREE.Object3D = G) => { const q = new THREE.Mesh(g, m); q.position.set(px, py, pz); q.castShadow = q.receiveShadow = true; pai.add(q); return q; };
		const branco = phy("#dccbe0"), preto = phy("#16111d", { roughness: 0.5 });
		add(new THREE.ExtrudeGeometry(corpoForma(), { depth: 0.42, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.34, bevelSegments: 16, curveSegments: 40 }), branco, 0, 0, -0.42);
		// miolo preto + touch
		const m = new THREE.Shape(); m.moveTo(-0.95, 0.2); m.bezierCurveTo(-1.5, 0.1, -1.6, -0.5, -1.15, -0.95); m.bezierCurveTo(-0.9, -0.98, -0.75, -0.85, -0.6, -0.84); m.lineTo(0.6, -0.84); m.bezierCurveTo(0.75, -0.85, 0.9, -0.98, 1.15, -0.95); m.bezierCurveTo(1.6, -0.5, 1.5, 0.1, 0.95, 0.2); m.bezierCurveTo(0.5, 0.1, -0.5, 0.1, -0.95, 0.2);
		add(new THREE.ExtrudeGeometry(m, { depth: 0.04, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 30 }), preto, 0, 0.02, 0.31);
		const tp = new THREE.Shape(); tp.moveTo(-0.78, 1.0); tp.bezierCurveTo(-0.4, 1.06, 0.4, 1.06, 0.78, 1.0); tp.lineTo(0.66, 0.3); tp.bezierCurveTo(0.4, 0.2, -0.4, 0.2, -0.66, 0.3); tp.lineTo(-0.78, 1.0);
		add(new THREE.ExtrudeGeometry(tp, { depth: 0.03, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 5, curveSegments: 24 }), phy("#f3eaf5", { roughness: 0.6 }), 0, 0.0, 0.31);
		const led = new THREE.MeshBasicMaterial({ color: "#6c9bff", toneMapped: false });
		for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[0.86 * s, 1.02, 0.36], [0.8 * s, 0.7, 0.385], [0.73 * s, 0.32, 0.385]].map((v) => new THREE.Vector3(v[0], v[1], v[2]))); add(new THREE.TubeGeometry(c, 24, 0.024, 8), led).castShadow = false; }
		// analógicos
		for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(0.4, 0.43, 0.1, 48), preto, 0.8 * s, -0.4, 0.42).rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.2, 0.26, 0.3, 40), preto, 0.8 * s, -0.4, 0.56).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(0.27, 0.07, 18, 48), phy("#2a2233", { roughness: 0.75 }), 0.8 * s, -0.4, 0.74); add(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 40), phy("#211a2a", { roughness: 0.8 }), 0.8 * s, -0.4, 0.72).rotation.x = Math.PI / 2; }
		// direcional
		const cz = new THREE.Shape(); const a = 0.13, L = 0.38; ([[-a, L], [a, L], [a, a], [L, a], [L, -a], [a, -a], [a, -L], [-a, -L], [-a, -a], [-L, -a], [-L, a], [-a, a]] as number[][]).forEach(([u, v], n) => (n ? cz.lineTo(u, v) : cz.moveTo(u, v)));
		add(new THREE.ExtrudeGeometry(cz, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 5 }), phy("#d9c9de"), -1.52, 0.42, 0.33);
		for (const s of [-1, 1]) { const g = add(new THREE.CapsuleGeometry(0.06, 0.14, 8, 16), phy("#cdbdd3"), 0.98 * s, 0.86, 0.36); g.rotation.z = -0.2 * s; }
		// botões: símbolos próprios
		const sim = (d: (c: CanvasRenderingContext2D) => void) => carga.canvas(256, 256, (c) => { c.fillStyle = "#dccbe2"; c.fillRect(0, 0, 256, 256); c.strokeStyle = c.fillStyle = "#6b5077"; c.lineWidth = 15; c.lineJoin = c.lineCap = "round"; d(c); });
		const cor = (cheio: boolean) => (c: CanvasRenderingContext2D) => { if (cheio) { c.fillStyle = "#e0243c"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#fff"; } c.save(); c.translate(128, 132); c.scale(105, -105); c.beginPath(); c.moveTo(0, -0.6); c.bezierCurveTo(-0.95, 0.1, -0.55, 0.8, 0, 0.35); c.bezierCurveTo(0.55, 0.8, 0.95, 0.1, 0, -0.6); c.restore(); cheio ? c.fill() : c.stroke(); };
		const bots: [string, number, number, THREE.Texture][] = [
			["est", 1.52, 0.8, sim((c) => { c.beginPath(); for (let n = 0; n < 11; n++) { const A = -Math.PI / 2 + (n * Math.PI) / 5, R = n % 2 ? 32 : 78; c.lineTo(128 + Math.cos(A) * R, 134 + Math.sin(A) * R); } c.closePath(); c.stroke(); })],
			["cor", 1.52, 0.04, sim(cor(false))], ["ray", 1.9, 0.42, sim((c) => { c.font = "900 150px Inter"; c.textAlign = "center"; c.fillText("$", 128, 182); })], ["pl", 1.14, 0.42, sim((c) => { c.beginPath(); c.moveTo(95, 72); c.lineTo(182, 128); c.lineTo(95, 184); c.closePath(); c.stroke(); })],
		];
		const aceso = sim(cor(true)); const M: Record<string, THREE.Mesh> = {}, mt: Record<string, THREE.MeshPhysicalMaterial> = {};
		for (const [n, bx, by, t] of bots) { mt[n] = phy("#fff", { map: t, roughness: 0.25 }); M[n] = add(new THREE.CylinderGeometry(0.185, 0.2, 0.16, 48), [phy("#d4c2da"), mt[n], branco], bx, by, 0.42); M[n].rotation.set(Math.PI / 2, Math.PI / 2, 0); add(new THREE.TorusGeometry(0.205, 0.018, 10, 48), phy("#b7a3bf"), bx, by, 0.35); }
		const placa = (txt: string, c: string, w: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: carga.canvas(900, 200, rot(txt, c)), transparent: true, depthTest: false, toneMapped: false })); s.scale.set(w, (w * 200) / 900, 1); s.renderOrder = 9; G.add(s); return s; };
		const l1 = placa("MELHOR PRODUTO", "#0e0e12", 1.0), l2 = placa("DESEJO", "#c42734", 0.82), l3 = placa("DESEJO", "#c42734", 2.3), l4 = placa("MELHOR PRODUTO", "#0e0e12", 2.3);
		const lin = (x0: number, y0: number, x1: number, y1: number) => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x0, y0, 0.55), new THREE.Vector3(x1, y1, 0.6)]); const q = new THREE.Line(g, new THREE.LineBasicMaterial({ color: "#fff", transparent: true, opacity: 0.8, depthTest: false })); G.add(q); return q; };
		const n3 = lin(1.52, 0.04, 1.4, -2.55), n4 = lin(1.52, 0.8, 0.8, 1.95);
		const gc = new THREE.Shape(); gc.moveTo(0, -0.5); gc.bezierCurveTo(-0.9, 0.1, -0.55, 0.75, 0, 0.35); gc.bezierCurveTo(0.55, 0.75, 0.9, 0.1, 0, -0.5);
		const gg = new THREE.ExtrudeGeometry(gc, { depth: 0.2, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 6 }), mh = phy("#ff2747", { roughness: 0.2, clearcoat: 1 }); const cs = Array.from({ length: 12 }, () => { const q = add(gg, mh, 0, 0, 0, cena); q.castShadow = false; return q; });
		const V = (px: number, py: number, pz: number, ax: number, ay: number, az: number, fov: number) => { cam.fov = fov; cam.updateProjectionMatrix(); cam.position.set(px, py, pz); cam.lookAt(ax, ay, az); };
		const pr = prog, ee = Easing.out(Easing.quad);
		return (T) => {
			const u1 = (T - i) / (mv - i), ap = pr(T, de, 0.12) * (1 - pr(T, de + 0.35, 0.2)), b1 = pr(T, i + 0.35, 0.1) * (1 - pr(T, i + 0.6, 0.15));
			G.rotation.set(0, 0, 0); G.position.y = Math.sin(T * 1.6) * 0.05;
			M.est.position.z = 0.42 - b1 * 0.07; M.cor.position.z = 0.42 - ap * 0.08; mt.cor.map = T > de ? aceso : bots[1][3];
			l1.visible = T < mv && T > i + 0.25; l2.visible = T >= dp && T > dp + 0.1; l3.visible = n3.visible = false; l4.visible = n4.visible = T >= mv + 0.15 && T < dp;
			l1.position.set(1.42, 1.06, 0.65); l1.scale.set(0.62 * pr(T, i + 0.25, 0.25, pulo), 0.138, 1); l2.position.set(1.36, 0.31, 0.62); l2.scale.set(0.46 * pr(T, dp + 0.1, 0.25, pulo), 0.102, 1); l3.position.set(1.0, -2.75, 0.8); l4.position.set(0.5, 2.1, 0.6);
			if (T < mv) V(mix(0.6, 1.1, u1), mix(-1.9, -1.3, u1), mix(3.9, 3.4, u1), 1.45, 0.75, 0.3, 27); // macro estrela
			else if (T < mu) { const u = ee((T - mv) / (mu - mv)); G.rotation.set(-0.75, mix(0.55, -0.15, u), 0.06); V(0, 0.2, 17, 0, 0.1, 0, 36); } // geral girando
			else if (T < dp) { const u = (T - mu) / (dp - mu); G.rotation.set(mix(-0.5, -0.2, u), mix(-0.5, 0.1, u), 0); V(0, 0.1, mix(17, 15.4, u), 0, -0.1, 0, 36); }
			else { const u = pr(T, dp, 1.4); V(mix(2.3, 1.75, u), mix(-1.5, -0.9, u), mix(3.7, 2.7, u), 1.42, 0.1, 0.35, 27); G.position.y = 0; }
			led.color.set(T > de ? "#ff4a6b" : "#6c9bff");
			cs.forEach((q, k) => { const f = T - de - 0.06 - k * 0.07; q.visible = f > 0; if (f > 0) { const A = k * 2.4; q.position.set(1.52 + Math.cos(A) * f * 0.7, 0.04 + f * 1.1 + Math.sin(A) * f * 0.5, 0.6 + f * 0.7); q.scale.setScalar(0.16 * Math.min(1, f * 7)); q.rotation.set(0.2, Math.sin(T * 4 + k), 0.3 * Math.sin(k)); } });
		};
	};
	const palma = (px: number, s: number, f: number) => (
		<g transform={`translate(${px},${1290}) scale(${s * f},${s})`} fill="#1a0a2a">
			<path d="M-14 420 Q10 160 34 0 L50 4 Q30 200 22 420Z" />
			{[-160, -125, -95, -60, -30, 5, 30].map((a, k) => <path key={k} transform={`translate(42,0) rotate(${a + 2 * Math.sin(T * 1.2 + k)})`} d="M0 0 Q110 -60 260 20 Q215 18 205 44 Q170 22 160 52 Q130 24 118 46 Q90 18 78 34 Q40 4 0 0Z" />)}
		</g>
	);
	return (
		<AbsoluteFill style={{ background: "linear-gradient(#200935 0%,#471a70 24%,#5a1c66 42%,#922361 58%,#c9564e 70%,#8d3446 78%,#3a1a2c 100%)" }}>
			<AbsoluteFill style={{ backgroundImage: "radial-gradient(#ffffff22 2.4px,transparent 2.6px)", backgroundSize: "16px 16px", maskImage: "linear-gradient(#000,transparent 45%)" }} />
			<svg width={1080} height={1920} style={{ position: "absolute" }}><circle cx={540} cy={1190} r={230} fill="#ffb36b" opacity={0.55} />{palma(30, 1.5, 1)}{palma(1050, 1.35, -1)}{palma(190, 0.8, 1)}<path d="M0 1400 Q280 1290 560 1380 T1080 1340 V1920 H0Z" fill="#5c2138" /><path d="M0 1500 Q360 1400 700 1490 T1080 1450 V1920 H0Z" fill="#3a1526" /></svg>
			<Tres montar={montar} />
			<AbsoluteFill style={{ background: "linear-gradient(transparent 66%,#16061fcc 88%)" }} />
		</AbsoluteFill>
	);
};
