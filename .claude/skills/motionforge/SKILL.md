---
name: motionforge
description: 15 estilos de Reel 9:16 vindos do GitHub (aykutucesai/motionforge, MIT), cards MF-01 a MF-15 do X-GO Studio — massinha/clay, anime retrô, pixel 8-bit, cromo Y2K, aquarela, recorte de papel, cartum anos 30 (rubber hose), neon noir, mural de true crime, carimbos de passaporte, pôster grunge, nanquim e hachura, escala do cosmos 3D, cinejornal de arquivo, cupom fiscal. Use quando o pedido citar MF-NN, "motionforge" ou um desses estilos pelo nome.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# MotionForge (cards MF-*)

Cena = HTML + GSAP (timeline pausada) + three.js opcional, renderizada quadro a quadro por `01-Ferramentas/18-MotionForge/render.mjs` (Chrome headless + ffmpeg). Não usa Remotion nem o CLI do HyperFrames. Roda na GTX 750 (os dois estilos 3D, MF-01 e MF-13, usam WebGL leve).

## Os 15 estilos
| Card | slug | Estilo | Bom para |
|---|---|---|---|
| MF-01 | clay-look | Massinha (3D, animação em dois) | como algo simples funciona, mascote |
| MF-02 | retro-anime-cel | Anime retrô | gancho, revelação, games |
| MF-03 | pixel-quest | Missão pixel 8-bit | passo a passo, instalação como missão |
| MF-04 | y2k-chrome | Cromo Y2K | tecnologia retrô, nostalgia |
| MF-05 | watercolor-wash | Aquarela | histórias, temas humanos |
| MF-06 | paper-cutout | Recorte de papel em camadas | pessoas e lugares, processos |
| MF-07 | rubber-hose-toon | Cartum anos 30 | humor, objeto que vira personagem |
| MF-08 | neon-noir | Neon noir | mistério, segurança digital |
| MF-09 | true-crime-board | Mural de investigação | golpes, fraudes, casos com fonte |
| MF-10 | passport-stamps | Carimbos de passaporte | jornadas, comparação entre países |
| MF-11 | gig-poster-grunge | Pôster de show grunge | anúncio, evento, lançamento |
| MF-12 | ink-crosshatch | Nanquim e hachura | ensaio, biografia, história |
| MF-13 | cosmos-scale | Escala do cosmos 3D | tamanhos, distâncias, ordens de grandeza |
| MF-14 | archival-newsreel | Cinejornal de arquivo | linha do tempo, "a primeira vez" |
| MF-15 | receipt-roll | Cupom fiscal | custo real, assinaturas, conta |

Demo de cada um: `02-Referencias/04-Colecoes/08-Motionforge/demos/MF-NN.mp4`. Prévia original: `01-Ferramentas/26-Refs-motion/motionforge/skills/style-library/styles/<slug>/preview.gif`.

## Passos (caveman, rápido)
1. `python 00-Sistema/01-Bin/motionforge.py novo <slug> MF-NN` → `04-Projetos/<data>_<slug>/cena/index.html` (cópia da cena do estilo, já em PT-BR).
2. Ler SÓ o `01-Ferramentas/18-MotionForge/estilos/<slug>/STYLE.md` (9 seções: essência, uso, paleta, tipo, textura, layout, movimento, som, receita). Parta do código da cena; não reescreva do zero.
3. Roteiro pelo método do projeto (`02-Referencias/01-Docs/02-Roteiro-e-Conteudo/ROTEIRO.md`, gancho nos 3 s, fecha com conclusão/pergunta, CTA do Well). Aprovação do roteiro antes de produzir.
4. Voz (opcional, gasta ElevenLabs): `ROTEIRO.md` no formato do padrão 01 + `padrao01.py voz <slug>` → `audio/narracao.wav` + `narracao.words.json`. Sem voz = só trilha.
5. Editar `cena/index.html`: textos PT-BR, cenas novas copiando o padrão das que existem, `data-duration` do `#root` e de cada `.clip` = duração da fala. Sincronia com a voz: helper `L(v)` (tempo da palavra no `words.json` → tempo da cena), ver `01-Ferramentas/26-Refs-motion/motionforge/engines/hyperframes/README.md §3`.
6. `motionforge.py previa <slug>` → `previa/_MOSAICO.jpg` (5 quadros). Mostrar ao dono. Aprovado → `motionforge.py entrega <slug>` (render + trilha + −14 LUFS → `06-Videos-Prontos/NN-<slug>.mp4` + Hermes).

## Contrato da cena (não quebrar)
- `#root` com `data-composition-id="main" data-start data-duration data-width=1080 data-height=1920`.
- Um `gsap.timeline({ paused: true })` registrado em `window.__timelines["main"]`, preenchido até a duração.
- Tudo determinístico: nada de `Date.now`, `Math.random`, `animation` de CSS ou `<video>` tocando sozinho. Aleatório só com `MF.rng(seed)`.
- three.js: desenhar dentro de `onSeek(draw)` do `mf-three.js`.
- Grão estático (o do `base.css`); grão animado infla o MP4.
- Fontes: `assets/fonts/<familia>-<subset>-<peso>-normal.woff2` (o `render.mjs preparar` copia do `@fontsource/<familia>` sozinho). Fonte nova = `npm i @fontsource/<familia>` em `01-Ferramentas/18-MotionForge` + `@font-face` latin e latin-ext (acentos).

## Armadilhas
- Texto em inglês na tela é proibido (regra do projeto): traduza tudo, inclusive strings dentro do JS.
- Mantenha o tamanho das frases perto do original; frase muito maior estoura o layout.
- `assets/` da cena é derivado (vendor + fontes): não versionar; o render recria.
- Licenças: motionforge e o código das cenas são MIT (mantenha "motionforge contributors, MIT" no comentário do topo). GSAP vem do npm, licença própria (livre para uso comercial).
- "[erro na página]" no render = cena quebrada; "404" de favicon pode ignorar.

## Mais estilos
O motionforge tem 100 estilos (`01-Ferramentas/26-Refs-motion/motionforge/skills/style-library/styles/README.md`). Para um 16º: copiar `examples/styles/<slug>/` para `01-Ferramentas/18-MotionForge/estilos/<slug>/` + `STYLE.md`, traduzir, acrescentar em `ESTILOS` do `motionforge.py` e um card em `01-Ferramentas/30-Studio/04-estilos/estilos.json`, rodar `motionforge.py demos MF-NN`.
Referência extra baixada (MIT, sem prévia em vídeo): `01-Ferramentas/26-Refs-motion/claude-animation-skills/skills/` (minecraft/voxel, kurzgesagt, low-poly, map-route).
