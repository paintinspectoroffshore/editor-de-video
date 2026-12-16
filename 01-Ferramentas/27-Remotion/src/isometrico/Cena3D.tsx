// Motor 3D do estilo Isométrico (ref. 103): QUALQUER objeto = receita de peças (caixa, cilindro, cone, esfera, toro,
// extrusão de perfil 2D, torno, tubo, placa com texto) ou modelo .glb CC0 com material trocado para o visual da ref.
// Visual medido na ref.: render de estúdio limpo (luz de ambiente suave + 1 luz-chave), SEM contorno preto,
// paredes brancas foscas, ardósia escura, amarelo industrial, sombra de contato macia, câmera elevada ~30° girada ~35°,
// quase ortográfica (FOV estreito). Montagem animada medida (27,0→27,6 s): base sobe do chão, telhado desce em peças
// escalonadas e assenta. Determinístico: tudo depende só do tempo.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RECEITAS } from "./receitas3d";

const FPS = 30;
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const eo = Easing.out(Easing.cubic), back = Easing.out(Easing.back(1.25));

// paleta de materiais (medida nos recortes 1:1 da ref.; cor, aspereza, metal, emissivo)
export const MAT: Record<string, { c: string; r?: number; m?: number; e?: string; o?: number }> = {
	branco: { c: "#F2F0EA", r: 0.82 }, argila: { c: "#ECE9E2", r: 0.92 }, cinza: { c: "#B9B7B1", r: 0.8 }, cinzaE: { c: "#6E6D6A", r: 0.75 },
	grafite: { c: "#3A3B3F", r: 0.7 }, ardosia: { c: "#2B2D31", r: 0.65 }, preto: { c: "#151517", r: 0.55 },
	amarelo: { c: "#E5B23A", r: 0.45 }, luz: { c: "#F2C14E", r: 0.4, e: "#E9A920" }, laranja: { c: "#E99000", r: 0.5 },
	papelao: { c: "#C99F69", r: 0.92 }, fita: { c: "#B48D58", r: 0.7 }, madeira: { c: "#9A6A3C", r: 0.75 }, madeiraC: { c: "#C69A62", r: 0.8 },
	dinheiro: { c: "#D9DCCB", r: 0.9 }, verde: { c: "#3E8E5B", r: 0.6 }, verdeN: { c: "#7FAF7A", r: 0.85 },
	azul: { c: "#3F70CB", r: 0.5 }, azulC: { c: "#8FB2F5", r: 0.6 }, vermelho: { c: "#C8463C", r: 0.55 }, rosa: { c: "#E7A7A0", r: 0.8 },
	metal: { c: "#B9BDC3", r: 0.32, m: 0.75 }, aco: { c: "#8E949C", r: 0.38, m: 0.8 }, ouro: { c: "#C9A13B", r: 0.3, m: 0.85 },
	vidro: { c: "#9FB8C8", r: 0.05, o: 0.45 }, tela: { c: "#0E1116", r: 0.25, e: "#1B2A44" }, telaL: { c: "#DCE8FF", r: 0.3, e: "#9DB8F0" },
	pele: { c: "#E1B497", r: 0.8 }, borracha: { c: "#202022", r: 0.95 },
	neon: { c: "#FF4FD8", r: 0.3, e: "#FF2FC8" }, neonV: { c: "#4DFF9A", r: 0.3, e: "#22E07A" }, neonA: { c: "#5CC8FF", r: 0.3, e: "#2AA8FF" },
	raiox: { c: "#D8E6F0", r: 0.2, o: 0.22 }, cavalo: { c: "#9B6535", r: 0.75 }, crina: { c: "#3B2616", r: 0.85 }, lousa: { c: "#2F4A3A", r: 0.9 },
	virus: { c: "#D94A4A", r: 0.6 }, bacteria: { c: "#7FBF5A", r: 0.7 }, cabelo: { c: "#2B211B", r: 0.9 }, jeans: { c: "#3D5A80", r: 0.85 },
};

export type Peca = {
	f: "caixa" | "cilindro" | "cone" | "esfera" | "toro" | "extrude" | "torno" | "tubo" | "placa";
	t?: number[]; p?: number[]; r?: number[]; esc?: number[]; m?: string; raio?: number; seg?: number;
	pts?: number[][]; furos?: number[][][]; prof?: number; bisel?: number; arco?: number;
	texto?: string; corTexto?: string; tamTexto?: number;
	rep?: { n: number; d: number[]; n2?: number; d2?: number[] };
	rad?: { n: number; r: number; de?: number }; // cópias em volta do eixo y (anel de ímãs, dentes, plateia em roda)
	anim?: "sobe" | "cai" | "cresce" | "nada"; ordem?: number; sombra?: boolean;
};
export type Receita = { pecas: Peca[]; az?: number; el?: number; zoom?: number };

const deg = (v?: number[]) => (v ? v.map((x) => (x * Math.PI) / 180) : [0, 0, 0]);
let TOM = false, ESTUDIO = true;
const material = (k = "branco") => {
	if (TOM && (k === "branco" || k === "argila")) k = "#E2DED6";
	const d = MAT[k] ?? { c: k.startsWith("#") ? k : "#F2F0EA", r: 0.8 };
	return new THREE.MeshStandardMaterial({
		color: d.c, roughness: d.r ?? 0.8, metalness: d.m ?? 0, emissive: d.e ?? "#000000", emissiveIntensity: d.e ? 0.55 : 0,
		transparent: d.o !== undefined, opacity: d.o ?? 1, envMapIntensity: 0.9,
	});
};

const geometria = (p: Peca): THREE.BufferGeometry => {
	const t = p.t ?? [1, 1, 1];
	switch (p.f) {
		case "caixa": { const mn = Math.min(t[0], t[1], t[2]); const rr = p.raio ?? (ESTUDIO ? Math.min(0.035, mn * 0.08) : 0); return rr > 0 ? new RoundedBoxGeometry(t[0], t[1], t[2], p.raio ? 3 : 2, Math.min(rr, mn / 2.05)) : new THREE.BoxGeometry(t[0], t[1], t[2]); }
		case "cilindro": return t.length >= 3 ? new THREE.CylinderGeometry(t[0], t[1], t[2], p.seg ?? 48) : new THREE.CylinderGeometry(t[0], t[0], t[1], p.seg ?? 48);
		case "cone": return new THREE.ConeGeometry(t[0], t[1], p.seg ?? 48);
		case "esfera": return new THREE.SphereGeometry(t[0], p.seg ?? 48, Math.round((p.seg ?? 48) / 2));
		case "toro": return new THREE.TorusGeometry(t[0], t[1], 20, p.seg ?? 64, ((p.arco ?? 360) * Math.PI) / 180);
		case "extrude": {
			const s = new THREE.Shape((p.pts ?? []).map(([x, y]) => new THREE.Vector2(x, y)));
			(p.furos ?? []).forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
			const b = p.bisel ?? 0;
			const g = new THREE.ExtrudeGeometry(s, { depth: p.prof ?? 0.2, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 24 });
			g.translate(0, 0, -(p.prof ?? 0.2) / 2); return g;
		}
		case "torno": return new THREE.LatheGeometry((p.pts ?? []).map(([r, y]) => new THREE.Vector2(r, y)), p.seg ?? 64);
		case "tubo": return new THREE.TubeGeometry(new THREE.CatmullRomCurve3((p.pts ?? []).map(([x, y, z]) => new THREE.Vector3(x, y, z))), 80, p.raio ?? 0.05, 14, false);
		case "placa": return new THREE.PlaneGeometry(t[0], t[1]);
	}
	return new THREE.BoxGeometry(1, 1, 1);
};

const textoTex = (p: Peca) => {
	const t = p.t ?? [1, 0.3], W = 1024, H = Math.max(64, Math.round((W * t[1]) / t[0]));
	const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!;
	const d = MAT[p.m ?? "branco"]; x.fillStyle = d?.c ?? p.m ?? "#fff"; x.fillRect(0, 0, W, H);
	x.fillStyle = p.corTexto ?? "#151517"; x.font = `700 ${Math.round(H * (p.tamTexto ?? 0.6))}px Inter`; x.textAlign = "center"; x.textBaseline = "middle";
	x.fillText(p.texto ?? "", W / 2, H / 2 + H * 0.03);
	const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
};

// contorno de caneta (padrão 01): casco invertido empurrado pela normal = traço escuro uniforme em volta de cada peça
const casco = (esp: number) => {
	const m = new THREE.MeshBasicMaterial({ color: "#2c2d31", side: THREE.BackSide });
	m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", `vec3 transformed = position + normal * ${esp.toFixed(4)};`); };
	return m;
};
type Viva = { o: THREE.Object3D; base: THREE.Vector3; fundo: number; anim: string; k: number };

export type Props3D = {
	receita?: Receita; preset?: string; args?: Record<string, any>; modelo?: string; corModelo?: string; base: string;
	w: number; h: number; a: number; de?: number; az?: number; el?: number; vaz?: number; flutua?: number; zoom?: number; escuro?: boolean;
	alta?: boolean; // 11/12/2026: render de estúdio (oclusão de ambiente N8AO + 2× supersampling); padrão ligado
	glb?: string; // 10/12/2026: forma pronta do Blender (cache 00-Sistema/01-Bin/obj3d.py) no lugar das peças; mesma paleta e montagem
	ao?: boolean; // 10/12/2026: oclusão de ambiente GTAO (padrão ligado sem contorno)
	contorno?: boolean; // traço fino de caneta nas arestas (fundo claro do padrão 01: dá contraste)
};

export const Cena3D: React.FC<Props3D> = (pr) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const est = useRef<{ r: THREE.WebGLRenderer; cena: THREE.Scene; cam: THREE.PerspectiveCamera; comp: { render: () => void } | null; g: THREE.Group; vivas: Viva[]; H: number } | null>(null);
	const [ok, setOk] = useState(false);
	const [h1] = useState(() => delayRender("cena3d", { timeoutInMilliseconds: 120000 }));
	const W = Math.round(pr.w), Hh = Math.round(pr.h);
	useEffect(() => {
		let vivo = true;
		(async () => {
			await document.fonts.load("700 40px Inter").catch(() => null);
			if (!vivo || !ref.current) return;
			const r = new THREE.WebGLRenderer({ canvas: ref.current, antialias: true, alpha: true, preserveDrawingBuffer: true });
			const SS = pr.alta === false ? 1 : 2; r.setPixelRatio(SS); r.setSize(W, Hh, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap;
			r.toneMapping = THREE.NeutralToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
			const cena = new THREE.Scene();
			const pm = new THREE.PMREMGenerator(r); cena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
			cena.add(new THREE.HemisphereLight("#ffffff", "#8a8070", 0.55));
			const g = new THREE.Group(); cena.add(g);
			TOM = !!pr.contorno; ESTUDIO = !pr.contorno;
			const rec: Receita = pr.receita ?? (pr.preset ? (RECEITAS[pr.preset] ?? RECEITAS.caixa)(pr.args ?? {}) : { pecas: [] });
			const vivas: Viva[] = [];
			const CASCO = casco(0.016);
			// --- peças ---
			const glbBuf = pr.glb ? await fetch(staticFile(`${pr.base}/assets/modelos3d/${pr.glb}`)).then((x) => (x.ok ? x.arrayBuffer() : null)).catch(() => null) : null;
			(glbBuf ? [] : rec.pecas).forEach((p, i) => {
				const ns = p.rad ? p.rad.n : p.rep ? p.rep.n : 1, n2 = p.rad ? 1 : p.rep?.n2 ?? 1;
				for (let a = 0; a < ns; a++) for (let b = 0; b < n2; b++) {
					const geo = geometria(p);
					const mat = p.f === "placa" && p.texto ? new THREE.MeshStandardMaterial({ map: textoTex(p), roughness: 0.8 }) : material(p.m);
					const m = new THREE.Mesh(geo, mat);
					m.castShadow = p.sombra !== false; m.receiveShadow = true;
					const [x, y, z] = p.p ?? [0, 0, 0], d = p.rep?.d ?? [0, 0, 0], d2 = p.rep?.d2 ?? [0, 0, 0];
					const [rx, ry, rz] = deg(p.r);
					if (p.rad) {
						const an = ((p.rad.de ?? 0) * Math.PI) / 180 + (a / p.rad.n) * Math.PI * 2;
						m.position.set(x + Math.cos(an) * p.rad.r, y, z + Math.sin(an) * p.rad.r); m.rotation.set(rx, ry - an, rz, "YXZ");
					} else {
						m.position.set(x + a * d[0] + b * d2[0], y + a * d[1] + b * d2[1], z + a * d[2] + b * d2[2]); m.rotation.set(rx, ry, rz, "YXZ");
					}
					if (p.esc) m.scale.set(p.esc[0], p.esc[1], p.esc[2]);
					if (pr.contorno && p.f !== "placa" && MAT[p.m ?? ""]?.o === undefined) {
						m.add(new THREE.Mesh(geo, CASCO));
						m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), new THREE.LineBasicMaterial({ color: "#2c2d31", transparent: true, opacity: 0.7 })));
					}
					g.add(m);
					vivas.push({ o: m, base: m.position.clone(), fundo: 0, anim: p.anim ?? "sobe", k: p.ordem ?? i + (a + b) * 0.15 });
				}
			});
			// --- forma do Blender (receita traduzida, chanfro de verdade): cada peça mantém anim/ordem (extras do glTF) ---
			if (glbBuf) {
				const gl = await new Promise<any>((res) => new GLTFLoader().parse(glbBuf, "", res, () => res(null)));
				const malhas: THREE.Mesh[] = [];
				gl?.scene.updateMatrixWorld(true);
				gl?.scene.traverse((o: any) => { if (o.isMesh) malhas.push(o); });
				const dono = (o: THREE.Object3D) => { let x: any = o; while (x && x.userData?.anim === undefined && x.parent) x = x.parent; return x?.userData?.anim !== undefined ? x : null; };
				const ja = new Set<THREE.Object3D>();
				malhas.forEach((o) => {
					const ms = (Array.isArray(o.material) ? o.material : [o.material]).map((m0: any) => {
						const nm: string = m0?.name ?? "";
						const ud = (dono(o)?.userData ?? {}) as any;
						if (ud.placa) { const pc = JSON.parse(ud.placa); if (pc.texto) return new THREE.MeshStandardMaterial({ map: textoTex(pc), roughness: 0.8 }); }
						return nm.startsWith("T_") ? material(nm.slice(2)) : m0;
					});
					o.material = Array.isArray(o.material) ? ms : ms[0];
					const ud = (dono(o)?.userData ?? {}) as any;
					o.castShadow = ud.sombra !== false; o.receiveShadow = true;
					if (pr.contorno && !ud.placa && !(o.material as any).transparent) {
						o.add(new THREE.Mesh(o.geometry, CASCO));
						o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 50), new THREE.LineBasicMaterial({ color: "#2c2d31", transparent: true, opacity: 0.7 })));
					}
				});
				// cada peça (nó com anim) entra no grupo com a posição de mundo; sem extras = modelo inteiro cresce
				const nos = new Set<THREE.Object3D>(); malhas.forEach((o) => nos.add(dono(o) ?? o));
				const algumAnim = [...nos].some((n) => n.userData?.anim !== undefined);
				if (algumAnim) nos.forEach((n) => { if (ja.has(n)) return; ja.add(n); g.attach(n); vivas.push({ o: n, base: n.position.clone(), fundo: 0, anim: n.userData.anim ?? "sobe", k: n.userData.ordem ?? 0 }); });
				else if (gl) { g.add(gl.scene); vivas.push({ o: gl.scene, base: gl.scene.position.clone(), fundo: 0, anim: "cresce", k: 0 }); }
			}
			// --- modelo .glb (CC0): material trocado para argila/branco da ref., acento opcional ---
			if (pr.modelo) {
				const buf = await fetch(staticFile(`${pr.base}/assets/modelos3d/${pr.modelo}`)).then((x) => x.arrayBuffer()).catch(() => null);
				if (buf) {
					const gl = await new Promise<any>((res) => new GLTFLoader().parse(buf, "", res, () => res(null)));
					if (gl) {
						const mdl = gl.scene as THREE.Object3D;
						mdl.traverse((o: any) => {
							if (!o.isMesh) return;
							o.castShadow = o.receiveShadow = true;
							if (pr.contorno) o.add(new THREE.Mesh(o.geometry, casco(0.012)));
							if (pr.corModelo === "suave") { // cor do modelo puxada para o papel creme da ref. (paleta editorial)
								const ms = (Array.isArray(o.material) ? o.material : [o.material]).map((m0: any) => {
									const c = (m0?.color as THREE.Color)?.clone() ?? new THREE.Color(1, 1, 1);
									c.lerp(new THREE.Color("#F4F0E8"), 0.35);
									return new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0, envMapIntensity: 0.9, map: m0?.map ?? null });
								});
								o.material = Array.isArray(o.material) ? ms : ms[0];
							} else if (pr.corModelo !== "original") {
								const lum = (() => { const c = (o.material?.color as THREE.Color) ?? new THREE.Color(1, 1, 1); return c.r * 0.3 + c.g * 0.59 + c.b * 0.11; })();
								o.material = material(lum < 0.18 ? "grafite" : pr.corModelo ?? "argila");
							}
						});
						const bx = new THREE.Box3().setFromObject(mdl), sz = bx.getSize(new THREE.Vector3()), s = 2 / Math.max(sz.x, sz.y, sz.z);
						mdl.scale.setScalar(s); const c2 = new THREE.Box3().setFromObject(mdl).getCenter(new THREE.Vector3()); const mn = new THREE.Box3().setFromObject(mdl).min.y;
						mdl.position.set(-c2.x, -mn, -c2.z); g.add(mdl);
						vivas.push({ o: mdl, base: mdl.position.clone(), fundo: 0, anim: "cresce", k: 0 });
					}
				}
			}
			// --- enquadramento: caixa do conjunto montado ---
			g.updateMatrixWorld(true);
			const bx = new THREE.Box3().setFromObject(g), ct = bx.getCenter(new THREE.Vector3()), sz = bx.getSize(new THREE.Vector3());
			vivas.forEach((v) => { const b2 = new THREE.Box3().setFromObject(v.o); v.fundo = b2.min.y; });
			const chao = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: pr.escuro ? 0.5 : pr.contorno ? 0.26 : 0.2 }));
			chao.rotation.x = -Math.PI / 2; chao.position.y = bx.min.y - 0.001; chao.receiveShadow = true; cena.add(chao);
			const az = ((pr.az ?? rec.az ?? 35) * Math.PI) / 180, el = ((pr.el ?? rec.el ?? 30) * Math.PI) / 180, fov = 16;
			const cam = new THREE.PerspectiveCamera(fov, W / Hh, 0.1, 2000);
			const raio = sz.length() / 2, dist = (raio / Math.sin((fov * Math.PI) / 360)) * Math.max(1, (Hh / W) * 0.75) / ((pr.zoom ?? rec.zoom ?? 1) * 1.04);
			const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
			cam.position.copy(ct.clone().add(dir.multiplyScalar(dist))); cam.lookAt(ct);
			// luz-chave: alto, à esquerda da câmera (sombra para trás e para a direita, como na ref.)
			const sol = new THREE.DirectionalLight("#fffaf0", 2.1);
			const azl = az - 0.9, ell = 1.0;
			sol.position.copy(ct.clone().add(new THREE.Vector3(Math.sin(azl) * Math.cos(ell), Math.sin(ell), Math.cos(azl) * Math.cos(ell)).multiplyScalar(raio * 4)));
			sol.target.position.copy(ct); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 14; sol.shadow.blurSamples = 24; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02;
			const sc = sol.shadow.camera as THREE.OrthographicCamera; sc.left = sc.bottom = -raio * 2; sc.right = sc.top = raio * 2; sc.near = 0.1; sc.far = raio * 10;
			cena.add(sol, sol.target);
			let comp: { render: () => void } | null = null;
			if (pr.alta !== false) {
				// 10/12/2026: oclusão de ambiente (GTAO) = cantos e contatos escurecem como no render de estúdio da ref. 103
				if (pr.ao !== false && !pr.contorno) {
					const rt = new THREE.WebGLRenderTarget(W * SS, Hh * SS, { type: THREE.HalfFloatType, samples: 4 });
					const ec = new EffectComposer(r, rt); ec.setPixelRatio(SS); ec.setSize(W, Hh);
					ec.addPass(new RenderPass(cena, cam));
					const ao = new GTAOPass(cena, cam, W * SS, Hh * SS);
					ao.updateGtaoMaterial({ radius: raio * 0.35, distanceExponent: 1.4, thickness: raio * 0.4, scale: 1.0, samples: 16 });
					ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
					ao.blendIntensity = 0.85; ec.addPass(ao); ec.addPass(new OutputPass());
					comp = { render: () => ec.render() };
				}
			}
			est.current = { r, cena, cam, comp, g, vivas, H: sz.y };
			setOk(true);
		})();
		return () => { vivo = false; est.current?.r.dispose(); est.current?.r.forceContextLoss(); est.current = null; continueRender(h1); };
	}, []);
	const a = pr.a;
	useLayoutEffect(() => {
		const e = est.current; if (!ok || !e) return;
		const de = Math.max(0.001, pr.de ?? 0.8), K = Math.max(1, ...e.vivas.map((v) => v.k + 1));
		e.vivas.forEach((v) => {
			const ini = (v.k / K) * de * 0.6, p = interpolate(a, [ini, ini + de * 0.45], [0, 1], cl);
			v.o.position.copy(v.base); v.o.visible = v.anim === "nada" || p > 0.001;
			if (v.anim === "cai") { v.o.position.y += (1 - back(p)) * e.H * 0.9; }
			else if (v.anim === "sobe") { const s = Math.max(0.001, eo(p)); v.o.scale.y = s * (v.o.userData.sy ?? (v.o.userData.sy = v.o.scale.y || 1)); v.o.position.y = v.fundo + (v.base.y - v.fundo) * s; }
			else if (v.anim === "cresce") { v.o.scale.setScalar(Math.max(0.001, back(p)) * (v.o.userData.s0 ?? (v.o.userData.s0 = v.o.scale.x || 1))); }
		});
		e.g.rotation.y = (((pr.vaz ?? 0) * Math.max(0, a)) * Math.PI) / 180;
		e.g.position.y = Math.sin(Math.max(0, a) * 1.6) * (pr.flutua ?? 0) * e.H * 0.03;
		if (e.comp) e.comp.render(); else e.r.render(e.cena, e.cam); continueRender(h1);
	}, [a, ok]);
	void useCurrentFrame; void FPS;
	return <canvas ref={ref} width={W} height={Hh} style={{ display: "block", width: W, height: Hh }} />;
};
