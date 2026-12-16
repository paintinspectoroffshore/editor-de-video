// Vitrine das técnicas de motion: 1 cena de 2 s por técnica, com o nome escrito. Serve para gerar os
// frames de referência (02-Referencias/03-Frames/M*.jpg). Lista de técnicas: 02-Referencias/01-Docs/01-Estilo-e-Direcao/TECNICAS-MOTION.md.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { FONTE } from "./_util";
import { PalavraMola } from "./PalavraMola";
import { LetrasFlip3D } from "./LetrasFlip3D";
import { TextoDecodifica } from "./TextoDecodifica";
import { GlitchRGB } from "./GlitchRGB";
import { MarcaTexto } from "./MarcaTexto";
import { PincelTraco } from "./PincelTraco";
import { Hachura } from "./Hachura";
import { LinhaFervendo } from "./LinhaFervendo";
import { CartaoFlip3D } from "./CartaoFlip3D";
import { ParallaxProfundo } from "./ParallaxProfundo";
import { ParticulasBurst } from "./ParticulasBurst";
import { BarrasCrescem } from "./BarrasCrescem";
import { LinhaGrafico } from "./LinhaGrafico";
import { TexturaGrao } from "./TexturaGrao";
import { TransicaoMascara, TipoMascara } from "./TransicaoMascara";
import { NeonFlicker } from "./NeonFlicker";
import { ContagemRolante } from "./ContagemRolante";
import { RecortePapel, MancheteResgate, ConfetePapel, FundoPapel } from "./PapelColagem";

export const DUR_CENA = 60;
const ESCURO = "#0e1015";
const PAPEL = "#f3ecdc";
const TINTA = "#16130f";

const Cena: React.FC<{ n: number; nome: string; fundo?: string; claro?: boolean; children: React.ReactNode }> = ({ n, nome, fundo = ESCURO, claro, children }) => (
  <AbsoluteFill style={{ background: fundo }}>
    {children}
    <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", fontFamily: FONTE.corpo, fontWeight: 800, fontSize: 46, color: claro ? TINTA : "#fff", letterSpacing: 1 }}>
      <span style={{ background: claro ? "rgba(22,19,15,.1)" : "rgba(255,255,255,.12)", padding: "10px 28px", borderRadius: 40 }}>
        {String(n).padStart(2, "0")} · {nome}
      </span>
    </div>
  </AbsoluteFill>
);

const Centro: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>{children}</AbsoluteFill>
);

const Painel: React.FC<{ cor: string; letra: string }> = ({ cor, letra }) => (
  <AbsoluteFill style={{ background: cor, alignItems: "center", justifyContent: "center", fontFamily: FONTE.titulo, fontSize: 200, color: "#fff" }}>{letra}</AbsoluteFill>
);

const Colina: React.FC<{ cor: string; y: number; h: number; ondas: number }> = ({ cor, y, h, ondas }) => (
  <svg width={1400} height={1920} viewBox="0 0 1400 1920" style={{ position: "absolute", left: -160, top: 0 }}>
    <path d={`M0,${y} ${Array.from({ length: ondas }, (_, i) => `Q${(i + 0.5) * (1400 / ondas)},${y - h * (i % 2 ? 0.6 : 1)} ${(i + 1) * (1400 / ondas)},${y}`).join(" ")} L1400,1920 L0,1920 Z`} fill={cor} />
  </svg>
);

// [nome, frame (dentro da cena) em que tiramos a foto, render]
type Item = { nome: string; foto: number; render: (n: number) => React.ReactNode };

const ITENS: Item[] = [
  { nome: "Palavra com mola", foto: 40, render: (n) => <Cena n={n} nome="Palavra com mola"><Centro><div style={{ width: 940 }}><PalavraMola texto="seu app em um clique" destaque={["clique"]} /></div></Centro></Cena> },
  { nome: "Letras 3D virando", foto: 40, render: (n) => <Cena n={n} nome="Letras 3D virando"><Centro><LetrasFlip3D texto="INSTALA" tamanho={200} /></Centro></Cena> },
  { nome: "Texto decodificando", foto: 24, render: (n) => <Cena n={n} nome="Texto decodificando"><Centro><div style={{ width: 960 }}><TextoDecodifica texto="acesso liberado" tamanho={74} /></div></Centro></Cena> },
  { nome: "Glitch RGB", foto: 33, render: (n) => <Cena n={n} nome="Glitch RGB"><Centro><GlitchRGB texto="ERRO 404" tamanho={190} /></Centro></Cena> },
  { nome: "Marca-texto", foto: 40, render: (n) => <Cena n={n} nome="Marca-texto, círculo, sublinhado"><Centro><div style={{ display: "flex", flexDirection: "column", gap: 70, alignItems: "center" }}><MarcaTexto antes="isso é " destaque="grátis" modo="marca" tamanho={120} /><MarcaTexto antes="só " destaque="3 cliques" modo="circulo" inicio={14} tamanho={110} /><MarcaTexto antes="sem " destaque="complicação" modo="sublinha" inicio={20} tamanho={96} /></div></Centro></Cena> },
  {
    nome: "Pincel natural", foto: 45,
    render: (n) => (
      <Cena n={n} nome="Pincel natural (cerdas)" fundo={PAPEL} claro>
        <PincelTraco pontos={[{ x: 120, y: 760 }, { x: 330, y: 640 }, { x: 560, y: 900 }, { x: 790, y: 700 }, { x: 960, y: 820 }]} largura={110} inicio={2} duracao={26} semente={4} />
        <PincelTraco pontos={[{ x: 140, y: 1120 }, { x: 420, y: 1230 }, { x: 700, y: 1090 }, { x: 950, y: 1250 }]} largura={64} cor="#d8342b" inicio={14} duracao={26} semente={9} seco={0.9} />
        <PincelTraco pontos={[{ x: 140, y: 1480 }, { x: 540, y: 1420 }, { x: 940, y: 1500 }]} largura={36} inicio={26} duracao={22} semente={2} cerdas={10} />
      </Cena>
    ),
  },
  {
    nome: "Hachura à mão", foto: 50,
    render: (n) => (
      <Cena n={n} nome="Hachura à mão" fundo={PAPEL} claro>
        <Hachura poligono={[{ x: 170, y: 600 }, { x: 520, y: 520 }, { x: 560, y: 880 }, { x: 220, y: 960 }]} angulo={40} espaco={22} inicio={2} duracao={36} />
        <Hachura poligono={[{ x: 620, y: 1000 }, { x: 930, y: 1100 }, { x: 860, y: 1450 }, { x: 560, y: 1380 }, { x: 540, y: 1150 }]} angulo={-30} espaco={16} cor="#d8342b" cruzada={false} inicio={16} duracao={30} />
      </Cena>
    ),
  },
  {
    nome: "Traço fervendo", foto: 30,
    render: (n) => (
      <Cena n={n} nome="Traço fervendo (line boil)" fundo={PAPEL} claro>
        <Centro>
          <LinhaFervendo forca={9}>
            <svg width={760} height={760} viewBox="0 0 760 760" fill="none" stroke={TINTA} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={380} cy={300} r={170} />
              <path d="M300,260 v8 M460,260 v8 M290,350 Q380,430 470,350" />
              <path d="M380,470 V640 M380,540 L240,600 M380,540 L520,470 M380,640 L270,740 M380,640 L490,740" />
            </svg>
          </LinhaFervendo>
        </Centro>
      </Cena>
    ),
  },
  {
    nome: "Cartão virando 3D", foto: 36,
    render: (n) => (
      <Cena n={n} nome="Cartão virando em 3D">
        <Centro>
          <CartaoFlip3D inicio={14} frente={<AbsoluteFill style={{ background: "linear-gradient(160deg,#1d4ed8,#7c3aed)", alignItems: "center", justifyContent: "center", fontFamily: FONTE.titulo, fontSize: 120, color: "#fff", textAlign: "center" }}>ANTES</AbsoluteFill>} verso={<AbsoluteFill style={{ background: "linear-gradient(160deg,#f59e0b,#ef4444)", alignItems: "center", justifyContent: "center", fontFamily: FONTE.titulo, fontSize: 120, color: "#fff", textAlign: "center" }}>DEPOIS</AbsoluteFill>} />
        </Centro>
      </Cena>
    ),
  },
  {
    nome: "Parallax de profundidade", foto: 50,
    render: (n) => (
      <Cena n={n} nome="Parallax de profundidade" fundo="#1b2a49">
        <ParallaxProfundo
          camadas={[
            { profundidade: 0.05, children: <div style={{ position: "absolute", left: 640, top: 520, width: 300, height: 300, borderRadius: "50%", background: "#ffd23f", boxShadow: "0 0 120px #ffd23f" }} /> },
            { profundidade: 0.3, children: <Colina cor="#2b3f6b" y={1250} h={260} ondas={4} /> },
            { profundidade: 0.6, children: <Colina cor="#24365c" y={1450} h={200} ondas={5} /> },
            { profundidade: 1.0, children: <Colina cor="#101a30" y={1650} h={170} ondas={6} /> },
          ]}
        />
      </Cena>
    ),
  },
  { nome: "Explosão de partículas", foto: 18, render: (n) => <Cena n={n} nome="Explosão de partículas"><ParticulasBurst x={540} y={1000} n={90} inicio={2} duracao={55} forca={30} /></Cena> },
  { nome: "Barras crescendo", foto: 46, render: (n) => <Cena n={n} nome="Barras crescendo"><Centro><BarrasCrescem dados={[{ rotulo: "Instaladores", valor: 92 }, { rotulo: "Downloads", valor: 74, cor: "#7dffb2" }, { rotulo: "Avaliações", valor: 58, cor: "#ffd23f" }, { rotulo: "Contribuições", valor: 31, cor: "#ff4d6d" }]} sufixo="%" /></Centro></Cena> },
  { nome: "Linha de gráfico", foto: 48, render: (n) => <Cena n={n} nome="Linha de gráfico"><Centro><LinhaGrafico serie={[12, 18, 15, 28, 26, 40, 38, 63, 80]} rotuloFinal="+560%" /></Centro></Cena> },
  { nome: "Contador rolante", foto: 52, render: (n) => <Cena n={n} nome="Contador rolante"><Centro><ContagemRolante valor={2480} prefixo="+" sufixo="mil" duracao={46} /></Centro></Cena> },
  { nome: "Neon piscando", foto: 50, render: (n) => <Cena n={n} nome="Neon piscando"><Centro><NeonFlicker texto={"aberto\n24 horas"} /></Centro></Cena> },
  {
    nome: "Transições por máscara", foto: 40,
    render: (n) => {
      const tipos: TipoMascara[] = ["iris", "relogio", "persianas", "cortina"];
      return (
        <Cena n={n} nome="Transições por máscara">
          <AbsoluteFill style={{ paddingTop: 330, alignItems: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: "460px 460px", gap: 20 }}>
              {tipos.map((t, i) => (
                <div key={t} style={{ position: "relative", width: 460, height: 560, overflow: "hidden", borderRadius: 24 }}>
                  <TransicaoMascara tipo={t} de={<Painel cor="#1d4ed8" letra="A" />} para={<Painel cor="#ef4444" letra="B" />} inicio={8 + i * 3} duracao={44} largura={460} altura={560} />
                </div>
              ))}
            </div>
          </AbsoluteFill>
        </Cena>
      );
    },
  },
  {
    nome: "Grão de filme", foto: 30,
    render: (n) => (
      <Cena n={n} nome="Grão de filme + vinheta" fundo="#3a3f55">
        <Centro><div style={{ fontFamily: FONTE.titulo, fontSize: 170, color: "#f3ecdc", textAlign: "center", lineHeight: 1 }}>CINEMA<br />ANTIGO</div></Centro>
        <TexturaGrao intensidade={0.28} vinheta={0.7} />
      </Cena>
    ),
  },
  {
    nome: "Colagem de papel", foto: 50,
    render: (n) => (
      <Cena n={n} nome="Colagem de papel (papercraft)" claro>
        <FundoPapel cor="#e8553a">
          <RecortePapel x={540} y={760} largura={760} altura={520} giro={-3} seed={3} entrada="voa" de="E" inicio={0} reticula>
            <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg,#2b59c3,#16130f)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.titulo, fontSize: 150, color: "#ffd23f" }}>FOTO</div>
          </RecortePapel>
          <RecortePapel x={560} y={1330} largura={900} altura={300} giro={2} seed={9} cor="#f4efe3" entrada="tapa" inicio={10} fita={false}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><MancheteResgate texto="SEU APP" tamanho={110} inicio={14} /></AbsoluteFill>
          </RecortePapel>
          <ConfetePapel n={30} />
        </FundoPapel>
      </Cena>
    ),
  },
];

export const VITRINE_ITENS = ITENS.length;
export const DURACAO_VITRINE = ITENS.length * DUR_CENA;
/** Frames (globais) sugeridos para as fotos, 1 por técnica. */
export const VITRINE_FOTOS = ITENS.map((it, i) => i * DUR_CENA + it.foto);
export const VITRINE_NOMES = ITENS.map((it) => it.nome);

export const Vitrine: React.FC = () => (
  <AbsoluteFill>
    {ITENS.map((it, i) => (
      <Sequence key={i} from={i * DUR_CENA} durationInFrames={DUR_CENA} layout="none">
        <AbsoluteFill>{it.render(i + 1)}</AbsoluteFill>
      </Sequence>
    ))}
  </AbsoluteFill>
);
