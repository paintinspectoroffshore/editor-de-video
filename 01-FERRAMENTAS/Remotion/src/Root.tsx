import React from "react";
import { Composition } from "remotion";
import "./fontes";
import { FORMATO } from "./dna";
import { Video, calcularMetadados, Roteiro } from "./Video";
import { Carrossel, calcularMetadadosCar, RoteiroCarrossel } from "./carrossel/Carrossel";
import { CarrosselQuadro, calcularMetadadosCarAnim, RoteiroCarAnim } from "./carrossel/CarrosselQuadro";
import { VideoHQ, calcularMetadadosHQ, RoteiroHQ } from "./hq/VideoHQ";
import { DarkKeynote, DURACAO_DARKKEYNOTE } from "./opuscar/DarkKeynote";
import { Countdown, DURACAO_COUNTDOWN } from "./opuscar/Countdown";
import { Pictogram, DURACAO_PICTOGRAM } from "./opuscar/Pictogram";
import { AssemblyLine, DURACAO_ASSEMBLY } from "./opuscar/AssemblyLine";
import { HologramHud, DURACAO_HOLOGRAM } from "./opuscar/HologramHud";
import { Spreadsheet, DURACAO_SPREADSHEET } from "./opuscar/Spreadsheet";
import { CircuitBoard, DURACAO_CIRCUIT } from "./opuscar/CircuitBoard";
import { Oscilloscope, DURACAO_OSCILLOSCOPE } from "./opuscar/Oscilloscope";
import { DarkKeynoteNegocio, calcularMetadadosDKN, PADRAO_DKN } from "./opuscar/DarkKeynoteNegocio"; // 32- ANUNCIOS FACE
import { Vitrine, DURACAO_VITRINE } from "./componentes/motion/Vitrine";
import { PincelAssar, calcularMetadadosAssar } from "./pincel/PincelAssar";
import { VideoPincel, calcularMetadadosPincel, RoteiroP } from "./pincel/VideoPincel";
import { VideoQuadro, calcularMetadadosQuadro, RoteiroQ } from "./quadro/VideoQuadro";
import demo from "./demo.json";
import { VideoColagem, calcularMetadadosColagem, RoteiroC } from "./colagem/VideoColagem";
import { VideoIsometrico, calcularMetadadosIsometrico, RoteiroI } from "./isometrico/VideoIsometrico";
import { VideoEstilos, calcularMetadadosEstilos10 } from "./estilos10/VideoEstilos";
import { RoteiroE } from "./estilos10/base";
import { VideoPoster104, calcularMetadadosPoster104, RoteiroP as RoteiroP104 } from "./poster104/VideoPoster104";

// Só estilos ATIVOS e SOB PEDIDO (02-Referencias/01-Docs/01-Estilo-e-Direcao/ESTILOS.md). Os 14 LEGADO (Editorial, Impacto, Dossie, Cronica, Leonida,
// GtaReal, Trajeto, Traco, SplitTH, Observacao/ObservacaoYt, Relevo, Mostruario, Showreel, InkDoodle) saíram daqui em
// 11/12/2026: o código continua em src/<estilo>/ (estilos ativos importam peças deles). Para reabrir um vídeo antigo,
// recupere o bloco <Composition> do histórico do git (commit da auditoria de 11/12/2026).

const demoCar: RoteiroCarrossel = { base: "", slides: [{ tipo: "capa", titulo: "estilo carrossel" }] };

const demoHQ: RoteiroHQ = { base: "", cenas: [{ duracao: 2, blocos: [{ tipo: "onomatopeia", texto: "HQ!", x: 540, y: 960 }] }] };

export const RemotionRoot: React.FC = () => (
  <>
    {/* PADRÃO 01: quadro de briefing filmado (opuscar 87), fotos recortadas, seta que chega, objetos 3D, clipes */}
    <Composition id="Quadro" component={VideoQuadro} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={{ base: "", cenas: [{ duracao: 2, blocos: [] }], quadro: { w: 3300, h: 5060 }, camera: [], itens: [] } as RoteiroQ} calculateMetadata={calcularMetadadosQuadro} />
    {/* Estilo 102: colagem vintage + etiquetas de código */}
    <Composition id="Colagem" component={VideoColagem} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={{ base: "", cenas: [{ duracao: 2 }], planos: [] } as RoteiroC} calculateMetadata={calcularMetadadosColagem} />
    {/* Estilo 103: isométrico editorial (three.js + receitas3d) */}
    <Composition id="Isometrico" component={VideoIsometrico} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={{ base: "", cenas: [{ duracao: 2 }], planos: [] } as RoteiroI} calculateMetadata={calcularMetadadosIsometrico} />
    {/* Estilo 104: pôster suíço, círculo vermelho, recorte P&B (BIBLIOTECA 104) */}
    {/* Estilos 105–114: um motor, dez direções de arte (02-Referencias/04-Colecoes/04-Estilos10/LEIA.md) */}
    <Composition id="Estilos10" component={VideoEstilos} width={1080} height={1920} fps={30} durationInFrames={60} defaultProps={{ estilo: "105", base: "", duracao: 2, falas: [] } as RoteiroE} calculateMetadata={calcularMetadadosEstilos10} />
    <Composition id="Poster104" component={VideoPoster104} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={{ base: "", cenas: [{ duracao: 2 }], planos: [] } as RoteiroP104} calculateMetadata={calcularMetadadosPoster104} />
    {/* Carrossel ANIMADO C01 (padrão de carrossel): 1 página = 1 vídeo 4:5 */}
    <Composition id="CarrosselQuadro" component={CarrosselQuadro} width={1080} height={1350} fps={30} durationInFrames={60} defaultProps={{ base: "", pagina: 0, paginas: [{ dur: 2, kicker: "", titulo: "", nos: [], arestas: [], legendas: [] }] } as RoteiroCarAnim} calculateMetadata={calcularMetadadosCarAnim} />
    {/* Carrossel estático 4:5: cada frame é um slide (JPEG) */}
    <Composition id="Carrossel" component={Carrossel} width={1080} height={1350} fps={1} durationInFrames={1} defaultProps={demoCar} calculateMetadata={calcularMetadadosCar} />
    {/* Reel genérico (Dark Tech; padrão do produzir.py quando o roteiro não diz a composição) */}
    <Composition id="Reel" component={Video} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={300} defaultProps={demo as unknown as Roteiro} calculateMetadata={calcularMetadados} />
    {/* Estilo Pincel (p5.brush) + fábrica de desenhos usada pelo assar.mjs */}
    <Composition id="Pincel" component={VideoPincel} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={{ base: "", cenas: [{ duracao: 2, blocos: [] }] } as RoteiroP} calculateMetadata={calcularMetadadosPincel} />
    <Composition id="PincelAssar" component={PincelAssar} width={600} height={600} fps={FORMATO.fps} durationInFrames={1} defaultProps={{ nome: "pessoa", camada: "cor" as const, semente: 0 }} calculateMetadata={calcularMetadadosAssar} />
    {/* Estilo HQ (refs 43 + 40) */}
    <Composition id="HQ" component={VideoHQ} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={60} defaultProps={demoHQ} calculateMetadata={calcularMetadadosHQ} />
    {/* Opuscar (skill opuscar); Negócio é usado pelo projeto 32- ANUNCIOS FACE */}
    <Composition id="OpuscarDarkKeynote" component={DarkKeynote} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_DARKKEYNOTE} defaultProps={{}} />
    <Composition id="OpuscarCountdown" component={Countdown} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_COUNTDOWN} defaultProps={{}} />
    <Composition id="OpuscarPictogram" component={Pictogram} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_PICTOGRAM} defaultProps={{}} />
    <Composition id="OpuscarAssemblyLine" component={AssemblyLine} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_ASSEMBLY} defaultProps={{}} />
    <Composition id="OpuscarHologramHud" component={HologramHud} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_HOLOGRAM} defaultProps={{}} />
    <Composition id="OpuscarSpreadsheet" component={Spreadsheet} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_SPREADSHEET} defaultProps={{}} />
    <Composition id="OpuscarCircuitBoard" component={CircuitBoard} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_CIRCUIT} defaultProps={{}} />
    <Composition id="OpuscarOscilloscope" component={Oscilloscope} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_OSCILLOSCOPE} defaultProps={{}} />
    <Composition id="OpuscarDarkKeynoteNegocio" component={DarkKeynoteNegocio} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={288} defaultProps={PADRAO_DKN} calculateMetadata={calcularMetadadosDKN} />
    {/* Vitrine das técnicas de motion (02-Referencias/01-Docs/01-Estilo-e-Direcao/TECNICAS-MOTION.md) */}
    <Composition id="Vitrine" component={Vitrine} width={FORMATO.largura} height={FORMATO.altura} fps={FORMATO.fps} durationInFrames={DURACAO_VITRINE} defaultProps={{}} />
  </>
);
