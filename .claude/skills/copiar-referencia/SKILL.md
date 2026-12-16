---
name: copiar-referencia
description: Método validado para DISSECAR, ANALISAR O DNA, MEDIR e COPIAR/RECRIAR um vídeo de referência (Reel, TikTok, YouTube) com fidelidade e rapidez - edição, cortes, cenas, zoom, música, sincronia com a batida, formato (9:16 ou 16:9), textos, emojis e cor. Use SEMPRE que o pedido envolver "disseque esse vídeo", "copia igual", "recria esse vídeo", "mesmo estilo de edição", "analisa o DNA", "igual a essa referência", "usa os vídeos desse perfil", ou varrer um perfil do Instagram atrás de clipes. Usa `referencia.py`. Para virar estilo novo de produção, termine na skill `catalogo` (BIBLIOTECA).
---

> **Pediu para COPIAR ou deixar igual à referência?** Comece pela skill `refinar-copia` (`Modo: fidelidade`: aqui o mundo da referência É o pedido). Esta skill é o motor de clipes reais.

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Copiar referência (dissecar → medir → recriar → conferir)

Antes: skill `fluxo-trabalho`. Ferramenta: `00-Sistema/01-Bin/referencia.py` (`--help`). Caso validado: **JOÃO / back day** (skill `joao`, motor `joao.py`, ref. `02-Referencias/04-Colecoes/07-Joao-Backday/`). Recriado 14/14 cortes no quadro, luz ±12.
**Regra de ouro: medir em números e mosaicos, nunca assistir quadro a quadro.** O mapa sai em ~15 s, a conferência em ~10 s.

## 0. Antes de começar (30 s)
- O pedido traz o link do vídeo? Sem link, peça 1 vez. Nunca adivinhe qual é.
- **Direitos:** copiar imagem, música e legenda de outra pessoa é estudo. Avise 1 vez, em 1 linha. Se o dono mandar seguir, siga. **Nunca envie ao Hermes nem publique sem o OK explícito dele** (vale mais que a regra "envie ao Hermes sempre").
- Instagram: sem login mostra só 12 posts. Para varrer perfil, use o **Claude in Chrome logado** (se der "not connected", peça para entrar na extensão com a mesma conta do Claude Desktop).

## 1. Baixar e mapear a referência
```
python -I 00-Sistema/01-Bin/referencia.py baixar <url> <NOME>   # → 02-Referencias/04-Colecoes/NN-<Nome>/ref.mp4 + ficha.json (formato, fps, legenda do post, música)
python -I 00-Sistema/01-Bin/referencia.py mapa <NOME>           # → planos.jpg (1 quadro/plano com tempo) + mosaico.jpg + planos.json (cortes, total, BPM)
```
Leia **só `planos.jpg`** e escreva o mapa: plano → o que mostra → texto/rótulo → câmera (parada / pull-out / tilt) → transição (seco, flash, zoom).
Na ficha, a legenda do post às vezes revela o método. O back day dizia "só mandei os clipes e a música": o vídeo é de clipes brutos montados, e não de motion graphics.

## 2. DNA (o que copiar), checklist
| Item | Como medir | Back day (exemplo) |
|---|---|---|
| Formato/fps | `ficha.json` | 1916×1078 16:9, 60 fps |
| Ritmo | `planos.json` (média, batida) | 15 planos, média 0,97 s, 129 BPM; cortes em 1 ou 2,5 batidas |
| Sincronia | cortes = tempos do áudio | mesmo áudio ⇒ copiar os tempos exatos já sincroniza |
| Câmera | `dissecar.py` só se precisar (lento) | parada; o movimento vem do atleta |
| Cor/luz | `conferir` (luz média) | quente e escura, luz ~74–82 |
| Textos | `quadro <t> x0 y0 x1 y1` (recorte em tamanho real) | sans 800 + serif itálica; rótulo de 1 palavra + emoji; título atrás da pessoa |
| Tempo dos textos | olhar `planos.jpg` | título 0–1,38 s; costas 2,33–8,77; bíceps 9,23–12,68; cardio 12,68–13,62; fim 13,62–fim |
| Áudio | ficha + ouvir trecho | música sem voz; −17,6 LUFS |

## 3. Medir os textos até coincidir (o passo que dá o "igual")
1. `quadro <NOME> <t> x0 y0 x1 y1` para ler a palavra exata e o emoji (ex.: "costas 🦍", "bíceps 💪", "cardio 🚴", "👊🏻😎").
2. Gere a camada (HTML → PNG transparente; no JOÃO: `joao.py textos`).
3. `sobrepor <NOME> <t> camada.png` mostra a nossa em **azul** sobre o branco da referência. Ajuste x, y, tamanho, letter-spacing e `scaleX` até coincidir. **2 rodadas bastam.**
- Fontes no Chrome headless: embutir em base64 (`setContent` não lê `file://`). Fontes do projeto: Inter Tight 800 / Inter 600 (`01-Ferramentas/26-Refs-motion/claude-animation-skills/kit/fonts/`), Cormorant Garamond Italic (`01-Ferramentas/26-Refs-motion/pdoom-video/.../fonts/src/`).
- **Nunca use `drawtext` do ffmpeg** (quebra neste PC: fontconfig). Texto sempre como camada PNG.

## 4. Achar material para recriar
- **Clipes de um perfil (Instagram):** `referencia.py capas-js` imprime o JS. Rode no Chrome logado (passos 1→4). Ele coleta todos os Reels e capas (o perfil do João tinha 373) e monta uma folha numerada dentro da página: **1 print escolhe os candidatos**.
- Baixe **em paralelo** (`joao.py baixar <slug> ids...`, 4 por vez). Nunca um por um: 28 em série levaram 15 min.
- **Sem texto queimado:** folha de 1 quadro/s (`joao.py folha`). Descarte o clipe se houver texto em qualquer quadro. Dos 28 candidatos, 2 serviram.
- Sem clipes do perfil: stock (`stock.py`), gravação do dono ou motion do projeto (padrão 01 e os demais estilos).

## 5. Montar (motor por json, nunca script solto)
- Vlog/edição de clipes reais (9:16 ou 16:9) → **motor `joao.py`** (`novo <slug> --de backday-recriado`; tudo no `projeto.json`; skill `joao`).
- Motion graphics → o motor do estilo mais próximo (`ESTILOS.md`). Estilo novo de verdade → skill `catalogo` §D (BIBLIOTECA) + `designer`.
- Regras que garantem a qualidade:
  - **Cortes por quadro:** `round(fim*fps) - round(início*fps)` quadros por plano (`-frames:v`). Com `-t` em segundos, os cortes atrasaram 0,12 s no fim.
  - **Vertical → 16:9:** o recorte guarda ~32% da altura. Use `recortes` (retângulo vermelho) e priorize rosto e tronco.
  - **Título atrás da pessoa:** isnet (`00-Sistema/03-Assets/06-Modelos/recorte/isnet-general-use.onnx`) 1 a cada 3 quadros, interpolado, com máscara em cache (~13 s por quadro na CPU).
  - **PNG por cima do vídeo:** `-loop 1` + `eof_action=pass`, senão some no 1.º quadro.
  - **Cache por plano** (hash dos parâmetros): mudar 1 texto custa ~50 s, não o render inteiro.
  - **Cor:** ajuste `eq gamma/brightness` até a luz ficar a ±12 da referência (o back day ficou com gamma 0.92 e colorbalance quente + vinheta).

## 6. Conferir (sempre, antes de mostrar)
```
python -I 00-Sistema/01-Bin/referencia.py conferir <nosso.mp4> <NOME>   # duração, cortes ±1,5 quadro, luz
```
Precisa de: duração igual, cortes N/N ✅ e luz ✅. Depois olhe o `_MOSAICO.jpg` do motor (1 imagem). `dissecar.py conferir` leva mais de 10 min: só para estilo novo de catálogo.

## 7. Entregar e registrar
- `SendUserFile` com o MP4 e um resumo do que ficou diferente da referência (ex.: exercícios disponíveis, tremor da câmera na mão).
- Hermes **só com OK** (§0). Registre o DNA em `02-Referencias/04-Colecoes/NN-<Nome>/DNA.md` (o mapa da §1 + a tabela da §2).
- Virou modelo repetível? Crie o motor por json e uma skill própria, como `joao`.

## 8. Tempos de referência (back day, depois de otimizar)
| Etapa | Tempo |
|---|---|
| mapa + DNA | ~1 min |
| varrer perfil (373 Reels) e escolher | ~3 min |
| baixar 28 clipes em paralelo | ~4 min |
| recortes + textos medidos | ~5 min |
| render do zero | ~4–5 min |
| render depois de mudar texto | ~50 s |
| conferir | ~10 s |
