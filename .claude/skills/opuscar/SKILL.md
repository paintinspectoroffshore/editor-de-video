---
name: opuscar
description: Produzir um Reel 9:16 "no estilo X" usando os 99 estilos de filme do Lemo-Opuscar (ex.: Dark Tech Keynote, Blueprint, CRT ASCII, Neon Tubes, Text Flash Cuts). Use quando o usuário pedir um vídeo no estilo de um nome (inglês, português ou slug) da lista 02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR.md.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Opuscar: estilo de filme -> Reel da X-GO

Fonte: Lemo-Opuscar by Lemomo (LemoLab). Guias em `01-Ferramentas/26-Refs-motion/lemo-opuscar/` (CC BY-NC 4.0: usar como guia, não republicar). Não rodar setup.sh, npm ou pip do repo; o nosso motor é o Remotion.

## Passos (caveman, rápido)
1. **Achar o estilo**: tabela em `02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR.md` (slug, nome pt-BR, viabilidade). Pasta: `styles/<slug>/`. Se 🔴, avise o usuário e proponha o 🟢 mais próximo.
2. **Ler pouco**: `STYLE.md` (seções Essência, Materiais, Cor, Tipo/legendas, Movimento, Câmera, Cenas nativas; ~12 KB) + pôster `02-Referencias/03-Frames/15-Opuscar/<NN>_<slug>.jpg`. Não ler DEMO.md antes de ter o roteiro (evita copiar a demo).
3. **Roteiro** pelo método do projeto (`02-Referencias/01-Docs/02-Roteiro-e-Conteudo/ROTEIRO.md`, skill `reel`): 3 estruturas, 1 gancho nos 3 s, 1 virada, 1 "movimento nativo" do estilo no pico. Aprovação do usuário antes de produzir.
4. **Produzir no nosso pipeline**: voz Chris/ElevenLabs -> legenda -> composição Remotion em `01-Ferramentas/27-Remotion/src/opuscar/<Estilo>.tsx` (registrar no `Root.tsx`) -> `produzir.py rapido` / `entrega`. Exemplo pronto: `DarkKeynote.tsx` (comp. `OpuscarDarkKeynote`, 1080x1920, 30 fps).
5. **Adaptar 16:9 -> 9:16**: recompor, não esticar. Um foco por tela, elementos maiores, zona segura (`FORMATO.seguroTopo/seguroBase` em `dna.ts`; legenda embaixo), blocos que eram lado a lado viram pilha. Legenda segue o DNA do estilo (ex.: toast no Dark Keynote), em pt-BR.
6. **Conferir**: mosaico `_MOSAICO.jpg` ao lado do pôster; `npx tsc --noEmit`; `auditar.py` no fim.

## Direção (resumo do DIRECTOR.md, com nossas palavras)
- Ordem de importância: som, ritmo, câmera, direção; quadro bonito é só o começo.
- Um assunto, um objetivo, uma virada. Gancho nos 3 s, final que ecoa o começo, um gesto só possível naquele meio (sweep de luz, traço, snap de grade).
- Antes de desenhar, escolha 1-2 referências de qualidade e anote o que aprender e o que NÃO copiar (personagens, logos, fontes, melodias).
- Todo gesto visível tem som (clique, tick, whoosh); 2 silêncios curtos antes da virada; música "duck" sob a voz; -14 LUFS.
- Variar o ritmo: rápido/lento, uma aceleração, uma pausa. Legenda fica >= max(1,8 s, fala + 0,6 s). Menos palavras por tela, não corte mais curto.
- Câmera com motivo: pelo menos 4 movimentos/enquadramentos diferentes (push, pull, parallax, foco). Transição feita do próprio material do estilo, sem fade padrão.
- Falhas comuns: sujeito pequeno, texto escuro sobre escuro, legenda cobrindo o foco, gag rápido demais, quadro vazio na transição.
- Não repetir a demo: estrutura, abertura, plano-assinatura, câmera, trilha e final devem diferir em pelo menos 4 de 6.

## Técnica (resumo do TECHNIQUE.md)
- Imagem = função pura do tempo: nada de `Math.random`/`Date.now` (use hash por frame, como no Remotion), qualquer frame renderiza sozinho.
- Uma função mundo->tela para tudo que segue um sujeito (zoom, spotlight); nunca coordenadas soltas.
- Câmera e luz suaves em todo frame; "em dois" (12 fps) só no personagem, se o estilo pedir.
- Grão e pós-processo no ffmpeg/overlay leve, não pesado por frame. Números por extenso na voz, em dígitos na tela.
- Conferir voz com Whisper (`ouvir`), loudness -14 LUFS, sem quadro preto, legenda sincronizada.

## Licença
Citar "Lemo-Opuscar by Lemomo (LemoLab), CC BY 4.0" ao guardar imagens (`02-Referencias/03-Frames/15-Opuscar/FONTES.md`). Não usar o personagem Clawd.
