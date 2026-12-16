// Estilo 01 · Voo sobre a mesa de apps (opuscar 70): mesa ensolarada, celulares como placas, câmera única que voa entre eles.
import React from "react";
import * as THREE from "three";
import { Easing } from "remotion";
import { Ctx, Montagem, Tres, forma, hz, laje, mix, prog, pulo, sai, tampa } from "./base";

const AZ = "#2b55e6", TINTA = "#1a1c2c";
type K = [number, number, number, number, number, number, number]; // t, alvo x y z, dist, elev, az
const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const mundo = (o: Parameters<Montagem>[0]) => {
	const { cena, r, carga } = o;
	r.shadowMap.type = THREE.PCFShadowMap;
	const std = (color: string, rough = 0.8, extra: object = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
	const add = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, pai: THREE.Object3D = cena) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; pai.add(k); return k; };
	cena.add(new THREE.HemisphereLight("#dfe8ff", "#e8cfae", 1.05));
	const sol = new THREE.DirectionalLight("#fff0d8", 2.5); sol.castShadow = true; sol.shadow.mapSize.set(4096, 4096); sol.shadow.radius = 5; sol.shadow.bias = -0.0005; sol.shadow.normalBias = 0.02;
	const q = sol.shadow.camera; q.left = -11; q.right = 11; q.top = 11; q.bottom = -11; q.near = 1; q.far = 40; cena.add(sol, sol.target);
	// madeira
	const mad = carga.canvas(1024, 1024, (c) => {
		c.fillStyle = "#dcb98c"; c.fillRect(0, 0, 1024, 1024);
		for (let k = 0; k < 5; k++) { c.fillStyle = `rgba(150,100,50,${0.05 + hz(k) * 0.08})`; c.fillRect(0, k * 205, 1024, 203); c.fillStyle = "rgba(90,55,20,.35)"; c.fillRect(0, k * 205, 1024, 2); }
		for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(120,78,36,${hz(k) * 0.12})`; c.fillRect(hz(k + 1) * 1024, hz(k + 2) * 1024, 80 + hz(k + 3) * 400, 1 + hz(k + 4) * 1.6); }
	});
	mad.wrapS = mad.wrapT = THREE.RepeatWrapping; mad.repeat.set(5, 5);
	const chao = new THREE.PlaneGeometry(70, 70); chao.rotateX(-Math.PI / 2); add(chao, new THREE.MeshStandardMaterial({ map: mad, roughness: 0.6 }), 0, -0.07, 0);
	// tapete pontilhado
	const pt = carga.canvas(256, 256, (c) => { c.fillStyle = "#e6e7f2"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#c6c9de"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(32 + i * 64, 32 + j * 64, 4.5, 0, 7); c.fill(); } });
	pt.wrapS = pt.wrapT = THREE.RepeatWrapping;
	const MW = 11.2, MH = 16; pt.repeat.set(MW / 0.8, MH / 0.8);
	add(laje(MW, MH, 0.25, 0.05, 0.01), std("#dcdded"), 0, -0.071, 0);
	const tp = tampa(MW, MH, 0.25); add(tp, new THREE.MeshStandardMaterial({ map: pt, roughness: 0.95 }), 0, 0.001, 0).castShadow = false;
	// luz da janela
	const jan = carga.canvas(256, 256, (c) => { c.filter = "blur(14px)"; c.fillStyle = "#fff"; for (const [x, y] of [[40, 40], [136, 40], [40, 136], [136, 136]]) c.fillRect(x, y, 80, 80); });
	for (const [x, z, s, a] of [[-2.2, -3.4, 5, 0.13], [2.6, 3.2, 5.5, 0.13], [1.6, -6.2, 4, 0.1]]) { const g = new THREE.PlaneGeometry(s, s); g.rotateX(-Math.PI / 2); const k = add(g, new THREE.MeshBasicMaterial({ map: jan, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false, color: "#ffe2b0" }), x, 0.006, z); k.rotation.y = 0.35; k.castShadow = k.receiveShadow = false; }
	// objetos de mesa
	const caneca = new THREE.Group(); cena.add(caneca); caneca.position.set(4, 0, -5.4);
	add(new THREE.CylinderGeometry(0.55, 0.48, 0.95, 40, 1, true), std("#40506b", 0.35, { side: THREE.DoubleSide }), 0, 0.48, 0, caneca); add(new THREE.CylinderGeometry(0.53, 0.53, 0.02, 40), std("#3a2011", 0.2), 0, 0.82, 0, caneca); const asa = add(new THREE.TorusGeometry(0.27, 0.075, 14, 30), std("#40506b", 0.35), 0.62, 0.46, 0, caneca); asa.rotation.y = 0.2;
	const can = add(new THREE.CylinderGeometry(0.075, 0.075, 2.6, 20), std("#15161c", 0.3), -4.1, 0.09, 4.6); can.rotation.set(Math.PI / 2, 0, 0.5); add(new THREE.ConeGeometry(0.075, 0.28, 20), std("#d8a64a", 0.3), -4.76, 0.09, 5.86).rotation.set(Math.PI / 2, 0, 0.5);
	add(laje(1.15, 1.15, 0.02, 0.12, 0.005), std("#ffd84d", 0.9), -3.9, 0, -5.3).rotation.y = 0.2; add(laje(0.7, 0.4, 0.08, 0.16, 0.03), std("#f08a94", 0.8), 4.1, 0, 5.3).rotation.y = 0.5;
	const fone = (x: number, z: number) => { const k = add(new THREE.CapsuleGeometry(0.15, 0.2, 8, 18), std("#f6f6f8", 0.25), x, 0.15, z); k.rotation.z = 1.3; };
	fone(3.9, 1.1); fone(4.3, 1.55);
	// celular
	const gC = laje(1.5, 3.1, 0.22, 0.1, 0.03), gT = tampa(1.39, 2.99, 0.17);
	const celular = (x: number, z: number, ry: number) => {
		const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; cena.add(g);
		add(gC, std("#15161c", 0.28, { metalness: 0.5 }), 0, 0, 0, g);
		const mk = (y: number, transp = false) => { const m = new THREE.MeshBasicMaterial({ transparent: transp, toneMapped: false }); const k = add(gT, m, 0, y, 0, g); k.castShadow = k.receiveShadow = false; return m; };
		return { g, tela: mk(0.163), cima: mk(0.167, true) };
	};
	return { std, add, sol, celular };
};
// textura de vídeo a partir de jpgs; a tela tem proporção 1.39/2.99
const video = (carga: any, lista: string[], prop = 1.39 / 2.99) => {
	const ims = lista.map((s) => carga.img(s)).filter(Boolean) as HTMLImageElement[];
	const t = carga.tex(lista[0]) as THREE.Texture; const i0 = ims[0]; if (i0) { const k = prop / (i0.width / i0.height); if (k < 1) { t.repeat.x = k; t.offset.x = (1 - k) / 2; } else { t.repeat.y = 1 / k; t.offset.y = (1 - 1 / k) / 2; } }
	let ult: any = null;
	return { t, at: (n: number) => { const im = ims[((n % ims.length) + ims.length) % ims.length]; if (im && im !== ult) { t.image = im; t.needsUpdate = true; ult = im; } } };
};
const voo = (ks: K[], T: number, cam: THREE.PerspectiveCamera) => {
	let i = 0; while (i < ks.length - 1 && T >= ks[i + 1][0]) i++;
	const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)], u = b === a ? 0 : Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, (T - a[0]) / (b[0] - a[0])))), v = a.map((n, j) => mix(n, b[j], u));
	const [, x, y, z, d, e, az] = v, E = (e * Math.PI) / 180, A = (az * Math.PI) / 180 + Math.sin(T * 0.8) * 0.012;
	cam.position.set(x + d * Math.cos(E) * Math.sin(A), y + d * Math.sin(E), z + d * Math.cos(E) * Math.cos(A)); cam.up.set(0, 1, 0); cam.lookAt(x, y, z);
};
const coracao = () => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.9, 0.1, -0.55, 0.75, 0, 0.35); s.bezierCurveTo(0.55, 0.75, 0.9, 0.1, 0, -0.5); return new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 14 }); };
const seq = (b: string, n: string, q: number) => Array.from({ length: q }, (_, i) => `${b}/assets/seq/${n}${String(i + 1).padStart(2, "0")}.jpg`);
const bar = (c: CanvasRenderingContext2D, cor: string) => { c.fillStyle = cor; c.font = "700 26px Inter"; c.fillText("9:41", 46, 56); c.fillRect(498, 38, 44, 20); rr(c, 236, 22, 128, 34, 17); c.fillStyle = "#000"; c.fill(); };

export const MesaPizzarias: React.FC<{ x: Ctx }> = ({ x }) => {
	const b = x.base, p = x.p, t = { faz: p(0, "faz"), mas: p(0, "mas"), a: p(1, "outra", -0.25), dive: p(1, "mostrando", -0.75), qual: x.ini[2], ped: p(2, "receber"), fim: x.fim[2] };
	const VQ = [...seq(b, "q", 29), ...seq(b, "c", 29), ...seq(b, "f", 29)];
	const montar: Montagem = (o) => {
		const { cena, cam, carga } = o, { std, add, sol, celular } = mundo(o);
		const A = celular(-1.3, 2.0, 0.1), B = celular(1.3, -2.0, -0.08);
		// tela A: perfil parado
		A.tela.map = carga.canvas(600, 1290, (c) => {
			c.fillStyle = "#fbfbfd"; c.fillRect(0, 0, 600, 1290); bar(c, TINTA); c.fillStyle = TINTA; c.font = "800 40px Inter"; c.fillText("Pizzaria A", 46, 150);
			c.fillStyle = "#d5d7e2"; c.beginPath(); c.arc(120, 270, 72, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "900 70px Inter"; c.textAlign = "center"; c.fillText("A", 120, 295);
			c.fillStyle = TINTA; c.font = "900 54px Inter"; c.fillText("37", 340, 265); c.fillText("2", 500, 265); c.fillStyle = "#7d8196"; c.font = "600 25px Inter"; c.fillText("seguidores", 340, 305); c.fillText("posts", 500, 305);
			rr(c, 46, 390, 508, 66, 16); c.fillStyle = "#e9eaf1"; c.fill(); c.fillStyle = "#7d8196"; c.font = "700 27px Inter"; c.fillText("último post há 214 dias", 300, 433); c.textAlign = "left";
			for (let i = 0; i < 12; i++) { c.fillStyle = i < 2 ? "#cfd2de" : "#eeeff5"; c.fillRect(10 + (i % 3) * 195, 500 + Math.floor(i / 3) * 195, 190, 190); }
			c.fillStyle = "#b9bccb"; c.font = "600 30px Inter"; c.textAlign = "center"; c.fillText("sem novidades por aqui", 300, 800); c.textAlign = "left";
		});
		A.cima.opacity = 0;
		const vb = video(carga, VQ); B.tela.map = vb.t;
		const uis: Record<number, THREE.Texture> = {};
		const ui = (n: number) => uis[n] ?? (uis[n] = carga.canvas(600, 1290, (c) => {
			const g = c.createLinearGradient(0, 800, 0, 1290); g.addColorStop(0, "#0000"); g.addColorStop(1, "#000c"); c.fillStyle = g; c.fillRect(0, 0, 600, 1290); bar(c, "#fff");
			c.fillStyle = "#fff"; c.font = "800 38px Inter"; c.fillText("@pizzaria_b", 44, 1130); c.font = "600 29px Inter"; c.fillText("queijo derretendo agora", 44, 1178); rr(c, 320, 1095, 148, 48, 14); c.strokeStyle = "#fff"; c.lineWidth = 3; c.stroke(); c.font = "700 25px Inter"; c.fillText("Seguindo", 338, 1128);
			c.fillStyle = "#ff3355"; c.save(); c.translate(530, 760); c.scale(52, -52); c.beginPath(); c.moveTo(0, -0.6); c.bezierCurveTo(-0.9, 0.1, -0.55, 0.75, 0, 0.35); c.bezierCurveTo(0.55, 0.75, 0.9, 0.1, 0, -0.6); c.fill(); c.restore();
			c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "800 28px Inter"; c.fillText(`${(n / 10).toFixed(1).replace(".", ",")} mil`, 530, 836); c.beginPath(); c.arc(530, 910, 36, 0, 7); c.fill(); c.fillText("846", 530, 985); c.textAlign = "left";
		}));
		// pizzas
		const pz = carga.tex(`${b}/assets/fotos/pizza_full.jpg`); pz.center.set(0.5, 0.5); pz.repeat.set(0.775, 0.775); pz.offset.set(-0.002, -0.024);
		const pizza = (x0: number, z0: number) => {
			const cx = add(laje(2.5, 2.5, 0.06, 0.1, 0.01), std("#c79a63", 0.95), x0, 0, z0); cx.rotation.y = 0.12; add(laje(2.36, 2.36, 0.05, 0.03, 0.005), std("#e3bd86", 0.95), x0, 0.1, z0).rotation.y = 0.12;
			const k = add(new THREE.CylinderGeometry(1.06, 1.04, 0.13, 72), [std("#b8752f", 0.8), std("#fff", 0.55, { map: pz }), std("#b8752f")], x0, 0.21, z0); return k;
		};
		const pA = pizza(-1.45, -2.1); pizza(1.45, 2.1).rotation.y = 1;
		const vapor = Array.from({ length: 10 }, (_, i) => { const m = new THREE.SpriteMaterial({ map: carga.canvas(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#ffffffaa"); g.addColorStop(1, "#ffffff00"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false }); const s = new THREE.Sprite(m); cena.add(s); return { s, m, i }; });
		// cartão-título
		const tit = new THREE.Group(); cena.add(tit); tit.scale.setScalar(0.78); tit.position.set(-0.62, 0, -0.32); tit.rotation.y = 0.06;
		add(laje(2.9, 1.25, 0.04, 0.03, 0.006), std("#fbfaf5", 0.9), 0, 0, 0, tit); add(laje(0.07, 1.4, 0.01, 0.05, 0.004), std(AZ, 0.6), -1.5, 0, 0, tit);
		add(tampa(2.86, 1.2, 0.03), std("#fff", 0.9, { map: carga.canvas(1144, 480, (c) => { c.fillStyle = "#fbfaf5"; c.fillRect(0, 0, 1144, 480); c.fillStyle = TINTA; c.font = "900 150px Inter"; c.fillText("2 pizzarias", 60, 215); c.fillStyle = AZ; c.font = "700 72px 'JetBrains Mono'"; c.fillText("NA MESMA RUA", 64, 370); }) }), 0, 0.047, 0, tit);
		// placas em pé
		const placa = (txt: string, cor: string, x0: number, z0: number) => { const g = new THREE.Group(); g.position.set(x0, 0, z0); cena.add(g); const m = std("#fff", 0.8, { map: carga.canvas(640, 200, (c) => { c.fillStyle = cor; c.fillRect(0, 0, 640, 200); c.fillStyle = "#fff"; c.font = "900 92px Inter"; c.textAlign = "center"; c.fillText(txt, 320, 132); }) }); add(new THREE.BoxGeometry(1.5, 0.47, 0.06), [std(cor), std(cor), std(cor), std(cor), m, std(cor)], 0, 0.3, 0, g).rotation.x = -0.25; return g; };
		const plA = placa("PIZZARIA A", "#5b6178", -1.3, 0.28); placa("PIZZARIA B", "#e0402f", 1.3, -3.85);
		// rota pontilhada
		const cv = new THREE.CatmullRomCurve3([[-1.3, 0.04, 0.15], [-0.5, 0.04, -0.9], [0.2, 0.04, -0.5], [0.3, 0.04, 0.9], [1.2, 0.04, 0.3], [1.3, 0.04, -0.35]].map((v) => new THREE.Vector3(...(v as [number, number, number]))));
		const bol = cv.getSpacedPoints(44).map((v) => { const k = add(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14), std(AZ, 0.6), v.x, 0.02, v.z); return k; });
		// corações e pedidos
		const gH = coracao(), mH = std("#ff3355", 0.3), cs = Array.from({ length: 16 }, () => { const k = add(gH, mH); k.visible = false; return k; });
		const gR = laje(1.15, 0.8, 0.02, 0.025, 0.004), gRt = tampa(1.12, 0.77, 0.02);
		const slip = (n: string, sub: string, cor: string) => { const g = new THREE.Group(); cena.add(g); add(gR, std("#fffdf6", 0.9), 0, 0, 0, g); add(gRt, std("#fff", 0.9, { map: carga.canvas(448, 308, (c) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 448, 308); c.fillStyle = cor; c.fillRect(0, 0, 448, 78); c.fillStyle = "#fff"; c.font = "800 44px 'JetBrains Mono'"; c.textAlign = "center"; c.fillText(sub, 224, 56); c.fillStyle = TINTA; c.font = "900 170px Inter"; c.fillText(n, 224, 246); }) }), 0, 0.036, 0, g); return g; };
		const pilha = Array.from({ length: 22 }, (_, i) => slip(String(i + 1), "PEDIDO", "#1f9d55")), zero = slip("0", "PEDIDOS", "#7d8196");
		const ks: K[] = [
			[-0.6, 0, 0, 0.9, 8.6, 26, -34], [0.95, 0, 0, 0.5, 13, 46, -10], [t.faz - 0.4, 0, 0, 0.4, 14.6, 56, 5], [t.faz + 0.4, -1.45, 0.1, -1.9, 7.6, 38, -24], [t.mas - 0.25, -1.45, 0.1, -1.95, 6.4, 46, 20],
			[t.mas + 0.45, -1.3, 0, 1.75, 7.4, 58, -8], [t.a - 0.1, -1.3, 0, 1.85, 6.7, 62, 4], [t.a + 0.6, 1.3, 0, -2.15, 8, 52, 20], [t.dive, 1.3, 0, -2.05, 7, 60, -6], [t.dive + 0.75, 1.3, 0.16, -2, 2.1, 89, 4.5], [t.qual - 0.02, 1.3, 0.16, -2, 2.1, 89, 4.5],
			[t.qual + 1, 0, 0, 0.3, 16.4, 62, -5], [t.ped, 0, 0, 0.3, 15.4, 56, 4], [t.ped + 0.8, 0.3, 0.2, 0.4, 12.4, 42, 10], [t.fim, 0.6, 0.4, 0.4, 10.6, 36, 18],
		];
		return (T) => {
			if (T > t.dive + 1 && T < t.qual - 0.1) return false;
			voo(ks, T, cam); sol.position.set(-7, 8.5, -4.5);
			vb.at(Math.floor(T * 12)); B.cima.map = ui(124 + Math.floor(Math.max(0, T - t.a) * 14));
			pA.rotation.y = T * 0.12; tit.visible = T < t.mas + 0.1; const up = prog(T, t.mas, 0.35, pulo); plA.visible = up > 0.01; plA.scale.setScalar(Math.max(0.01, up)); const ta = prog(T, 0.05, 0.4, pulo); tit.position.y = (1 - ta) * 0.6;
			bol.forEach((k, i) => { const u = prog(T, 0.5 + i * 0.022, 0.18, pulo); k.visible = u > 0.02; k.scale.setScalar(Math.max(0.01, u * (1 + 0.35 * Math.max(0, Math.sin(T * 6 - i * 0.45))))); });
			vapor.forEach(({ s, m, i }) => { const u = (T * 0.35 + i * 0.1) % 1; s.position.set(-1.45 + Math.sin(i * 2.1) * 0.6 + Math.sin(T + i) * 0.1, 0.35 + u * 1.5, -2.1 + Math.cos(i * 1.7) * 0.6); s.scale.setScalar(0.5 + u * 0.8); m.opacity = 0.34 * Math.sin(u * Math.PI); });
			cs.forEach((k, i) => { const ti = T > t.qual ? T - t.qual : T - t.a - 0.1, u = ti * 0.75 - i * 0.09, f = ((u % 1.2) + 1.2) % 1.2; k.visible = ti > 0 && u > 0 && f < 1; if (k.visible) { k.position.set(1.3 + (hz(i) - 0.5) * 1.5 + Math.sin(f * 7 + i) * 0.12, 0.25 + f * 2.1, -2 + (hz(i + 9) - 0.5) * 2.4); k.scale.setScalar(0.26 * Math.min(1, f * 6) * (1 - Math.max(0, f - 0.75) * 4)); k.rotation.y = Math.sin(T * 3 + i) * 0.6; } });
			pilha.forEach((g, i) => { const u = prog(T, t.ped + i * 0.055, 0.26, Easing.in(Easing.quad)); g.visible = u > 0; g.position.set(1.35 + (hz(i) - 0.5) * 0.22, i * 0.052 + (1 - u) * 3.5, 0.1 + (hz(i + 5) - 0.5) * 0.18); g.rotation.set((1 - u) * 0.6, (hz(i + 3) - 0.5) * 0.5, (1 - u) * 0.5); });
			const z = prog(T, t.ped - 0.1, 0.35, Easing.in(Easing.quad)); zero.visible = z > 0; zero.position.set(-1.35, (1 - z) * 2, -0.25); zero.rotation.y = 0.12;
		};
	};
	return <Tres montar={montar} imgs={[...VQ, `${b}/assets/fotos/pizza_full.jpg`]} style={{ background: "#d9bd96" }} />;
};

export const MesaFinal: React.FC<{ x: Ctx }> = ({ x }) => {
	const b = x.base, p = x.p, t = { i: x.ini[16], fale: p(16, "fale"), sol: p(16, "solicite"), pux: x.ini[17], pode: p(17, "pode") };
	const N = 8, Q = 24, L = Array.from({ length: N }, (_, k) => seq(b, `est${k}_`, Q));
	const montar: Montagem = (o) => {
		const { cena, cam, carga } = o, { std, add, sol, celular } = mundo(o);
		const C = celular(0, 0, 0);
		const telas: Record<string, THREE.Texture> = {};
		const bolha = (c: CanvasRenderingContext2D, txt: string[], y: number, meu: boolean) => { const w = Math.max(...txt.map((s) => c.measureText(s).width)) + 52, h = 34 + txt.length * 42, x0 = meu ? 570 - w : 30; rr(c, x0, y, w, h, 24); c.fillStyle = meu ? "#d6f7c6" : "#fff"; c.fill(); c.fillStyle = TINTA; txt.forEach((s, i) => c.fillText(s, x0 + 26, y + 52 + i * 42)); return y + h + 22; };
		const chat = (n: number, ap: number) => telas[`${n}${ap}`] ?? (telas[`${n}${ap}`] = carga.canvas(600, 1290, (c) => {
			c.fillStyle = "#efe8dd"; c.fillRect(0, 0, 600, 1290); c.fillStyle = "#0f7a5a"; c.fillRect(0, 0, 600, 190); bar(c, "#fff"); c.fillStyle = "#fff"; c.font = "800 38px Inter"; c.fillText("Seus vídeos", 140, 130); c.font = "500 25px Inter"; c.fillText("online agora", 140, 166); c.fillStyle = "#fff"; c.beginPath(); c.arc(80, 136, 42, 0, 7); c.fill(); c.fillStyle = "#0f7a5a"; c.beginPath(); c.moveTo(67, 112); c.lineTo(104, 136); c.lineTo(67, 160); c.fill();
			c.font = "600 32px Inter"; let y = 240;
			if (n > 0) y = bolha(c, ["Oi! Quero vídeos", "pro meu negócio"], y, true);
			if (n > 1) y = bolha(c, ["Boa! Qual é o seu", "negócio?"], y, false);
			if (n > 2) y = bolha(c, ["Uma pizzaria. Quero", "mais pedidos!"], y, true);
			if (n > 3) y = bolha(c, ["Fechado. Vou preparar", "sua proposta"], y, false);
			rr(c, 40, 1110, 520, 118, 59); c.fillStyle = ap ? "#0b5e45" : "#1fae6a"; c.fill(); c.fillStyle = "#fff"; c.font = "900 42px Inter"; c.textAlign = "center"; c.fillText("PEDIR ORÇAMENTO", 300, 1184); c.textAlign = "left";
		}));
		const seu = (f: number) => telas["s" + f] ?? (telas["s" + f] = carga.canvas(600, 1290, (c) => { c.fillStyle = AZ; c.fillRect(0, 0, 600, 1290); c.setLineDash([34, 24]); c.lineDashOffset = -f * 14.5; c.lineWidth = 9; c.strokeStyle = "#fff"; rr(c, 44, 90, 512, 1110, 50); c.stroke(); c.setLineDash([]); c.fillStyle = "#fff"; c.beginPath(); c.arc(300, 480, 120, 0, 7); c.fill(); c.fillStyle = AZ; c.beginPath(); c.moveTo(265, 410); c.lineTo(375, 480); c.lineTo(265, 550); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "900 104px Inter"; c.fillText("O SEU", 300, 780); c.fillText("VÍDEO", 300, 890); c.font = "700 44px 'JetBrains Mono'"; c.fillText("entra aqui", 300, 970); c.textAlign = "left"; }));
		const pos = [[-2.05, -3.7], [0, -3.7], [2.05, -3.7], [-2.05, 0], [2.05, 0], [-2.05, 3.7], [0, 3.7], [2.05, 3.7]];
		const ph = pos.map(([px, pz], k) => { const c = celular(px, pz, 0); const v = video(carga, L[k], 1.39 / 2.99); c.tela.map = v.t; c.cima.opacity = 0; return { ...c, v, k, pz }; });
		C.cima.opacity = 0;
		const anel = add(new THREE.TorusGeometry(0.5, 0.02, 10, 60), new THREE.MeshBasicMaterial({ color: "#1fae6a", transparent: true }), 0, 0.2, 1.23); anel.rotation.x = Math.PI / 2; anel.castShadow = false;
		const sc = new THREE.Shape(); ([[0, 0], [0.02, -0.52], [0.15, -0.4], [0.24, -0.6], [0.34, -0.56], [0.25, -0.36], [0.42, -0.36]] as number[][]).forEach(([u, v], n) => (n ? sc.lineTo(u, v) : sc.moveTo(u, v))); const gd = new THREE.ExtrudeGeometry(sc, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }); gd.rotateX(-Math.PI / 2); const dedo = add(gd, std(TINTA, 0.4), 0.3, 1, 1.4); dedo.scale.setScalar(1.25);
		const ks: K[] = [[t.i - 0.3, 0.1, 0, 0.6, 5, 30, -34], [t.i + 0.7, 0, 0, 0.5, 8, 66, -8], [t.sol - 0.2, 0, 0, 0.55, 7.6, 64, 5], [t.sol + 0.4, 0, 0, 0.95, 6.2, 56, 10], [t.pux - 0.1, 0, 0, 0.9, 6.3, 58, 8], [t.pux + 1.6, 0, 0, 0, 18.5, 64, -5], [t.pode - 0.1, 0, 0, 0, 18, 66, 2], [t.pode + 0.9, 0, 0, 0.1, 9.6, 70, 0], [t.pode + 5, 0, 0, 0.1, 9, 74, 2]];
		return (T) => {
			voo(ks, T, cam); sol.position.set(-7, 8.5, -4.5);
			const n = T < t.fale - 0.3 ? 1 : T < t.fale + 0.35 ? 2 : T < t.sol - 0.3 ? 3 : 4, ap = T > t.sol + 0.45 && T < t.sol + 0.75 ? 1 : 0;
			C.tela.map = T > t.pode - 0.1 ? seu(Math.floor(T * 15) % 4) : chat(n, ap);
			const d = prog(T, t.sol, 0.45, Easing.in(Easing.quad)), vo = prog(T, t.sol + 0.75, 0.4); dedo.visible = d > 0 && vo < 1; dedo.position.set(mix(1.2, 0.12, d), mix(1.2, 0.2, d) + vo * 1.5, mix(2, 1.22, d));
			const a = prog(T, t.sol + 0.45, 0.7, sai); anel.visible = a > 0 && a < 1; anel.scale.setScalar(0.4 + a * 1.6); (anel.material as THREE.MeshBasicMaterial).opacity = 1 - a;
			ph.forEach(({ g, v, k, tela }) => { const u = prog(T, t.pux + 0.15 + k * 0.1, 0.45, pulo); g.visible = u > 0.01; g.position.y = (1 - u) * 2.2; g.rotation.x = (1 - u) * 0.5; v.at(Math.floor(T * 12) + k * 3); tela.color.setScalar(T > t.pode ? 0.55 : 1); });
			const pu = T > t.pode ? 1 + 0.04 * Math.abs(Math.sin((T - t.pode) * 4)) * Math.exp(-(T - t.pode) * 0.6) : 1; C.g.scale.setScalar(pu); C.g.position.y = prog(T, t.pode, 0.4, pulo) * 0.35;
		};
	};
	return <Tres montar={montar} imgs={L.flat()} style={{ background: "#d9bd96" }} />;
};
void forma;
