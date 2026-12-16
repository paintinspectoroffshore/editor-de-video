// Estilos 105–114: um motor, dez direções de arte. Mesmo roteiro (falas com tempo de cada palavra) → 10 visuais.
// Guia: 02-Referencias/02-Catalogo/105-114_estilos10/LEIA.md · construtor: 00-Sistema/01-Bin/estilos10.py
import React from "react";
import { AbsoluteFill, Easing, spring, staticFile } from "remotion";

export const FPS = 30, W = 1080, H = 1920;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

export type Palavra = { word: string; start: number; end: number };
export type Tipo = "titulo" | "frase" | "compara" | "numero" | "pergunta" | "cta";
export type Fala = {
	i: number; t0: number; t1: number; texto: string; palavras: Palavra[]; tipo: Tipo;
	foto?: string; fotoB?: string; destaque?: string[];
	a?: string; b?: string;            // compara: lado A e lado B
	num?: string; num2?: string;       // numero: valor principal (e segundo, p/ linha do tempo)
	rotulo?: string; rotulo2?: string; // legendas curtas dos números / lados
	fonte?: string;                    // fonte na tela
	reacao?: string;                   // estilo chat: resposta curta do "público"
};
export type RoteiroE = {
	estilo: string; base: string; duracao: number; falas: Fala[];
	narracao?: string; trilha?: string; volumeTrilha?: number; // caminhos dentro de public/ (produzir._props)
	perfil?: string; nome?: string; tema?: string; avatar?: string;
};
export type CenaProps = { fala: Fala; r: RoteiroE; f: number; t: number; dur: number; agora: number; k: number; total: number };
export type GlobalProps = { r: RoteiroE; f: number; agora: number };
export type Estilo = {
	nome: string; cor: string;
	Fundo?: React.FC<GlobalProps>;   // contínuo (atrás das cenas)
	Cena?: React.FC<CenaProps>;      // uma por fala
	Global?: React.FC<GlobalProps>;  // estilos que guardam estado entre falas (chat, metrô)
	Topo?: React.FC<GlobalProps>;    // textura/overlay por cima de tudo
	sobra?: number;                  // quadros que a cena continua depois da próxima começar (transição cruzada)
};

export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9%]/g, "");
export const ehDestaque = (w: string, fala: Fala) => (fala.destaque ?? []).some((d) => norm(d) === norm(w));
export const ditas = (fala: Fala, agora: number) => fala.palavras.filter((p) => p.start <= agora + 0.03);
export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const mola = (f: number, atraso = 0, cfg: { damping?: number; mass?: number; stiffness?: number } = {}) =>
	spring({ frame: f - atraso, fps: FPS, config: { damping: 14, mass: 0.6, stiffness: 120, ...cfg } });
export const foto = (r: RoteiroE, src: string) => staticFile(`${r.base}/assets/fotos/${src}`);
export const avatar = (r: RoteiroE) => staticFile(`${r.base}/assets/${r.avatar ?? "avatar.png"}`);
export const perfil = (r: RoteiroE) => r.perfil ?? "@well.free";
export const nome = (r: RoteiroE) => r.nome ?? "Well Machado";
// tamanho de fonte que cabe: mais letras → menor
export const tamPara = (txt: string, max: number, min: number, k = 3.2) => Math.max(min, Math.min(max, max - (txt.length - 18) * k));
export const atual = <T extends { t0: number }>(l: T[], agora: number): T => { let a = l[0]; for (const x of l) if (x.t0 <= agora + 0.001) a = x; return a; };
export const sem = (w: string) => w.replace(/[.,!?;:]+$/, "");

export const Grao: React.FC<{ f: number; op?: number; freq?: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({ f, op = 0.08, freq = 0.85, blend = "overlay" }) => (
	<AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: blend, opacity: op }}>
		<svg width={W} height={H}><filter id={`gr${f % 4}`}><feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={f % 4} /><feColorMatrix type="saturate" values="0" /></filter>
			<rect width={W} height={H} filter={`url(#gr${f % 4})`} /></svg>
	</AbsoluteFill>
);

export const Vinheta: React.FC<{ forca?: number; cor?: string }> = ({ forca = 0.55, cor = "0,0,0" }) => (
	<AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${cor},0) 55%, rgba(${cor},${forca}) 100%)` }} />
);
