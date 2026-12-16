# OPUSCAR: 99 estilos de filme em código (guia de uso)

Fonte: **Lemo-Opuscar by Lemomo (LemoLab)**, imagens CC BY 4.0, textos STYLE.md CC BY-NC 4.0 (guia local em `01-Ferramentas/26-Refs-motion/lemo-opuscar/styles/<slug>/STYLE.md`, não republicar). Filmes feitos com o método são nossos. Skill: **`opuscar`**. Técnicas soltas de motion: `TECNICAS-MOTION.md`.

Pôsteres (720 px): `02-Referencias/03-Frames/15-Opuscar/<NN>_<slug>.jpg`. Visão geral: `_OPUSCAR-99.jpg`; por categoria: `_CONTATO_<categoria>.jpg`. Atribuição: `FONTES.md`.

Viabilidade (GTX 750, sem Blender/IA local): 🟢 direto em SVG/CSS/canvas no Remotion · 🟡 precisa de trabalho (textura, rig, three.js, arte) · 🔴 exige Blender, IA de imagem, GPU forte ou dados externos.

## Top para os Reels da X-GO (tech / GitHub / instaladores)

| # | Estilo | Para quê | Pôster |
|---|---|---|---|
| 1 | **Keynote tech escuro** (`dark-keynote`) | lançamento de app, cursor, cards (cara da X-GO) | `67_dark-keynote.jpg` |
| 2 | **Planta técnica azul** (`blueprint`) | arquitetura do app, 'como funciona por dentro' | `44_blueprint.jpg` |
| 3 | **Terminal CRT ASCII** (`ascii-crt`) | terminal/hacker; contraste com o 'sem terminal' | `62_ascii-crt.jpg` |
| 4 | **HUD holográfico** (`hologram-hud`) | painel futurista de status/instalação | `69_hologram-hud.jpg` |
| 5 | **Placa de circuito** (`circuit-board`) | fluxo de dados, 'por dentro da máquina' | `73_circuit-board.jpg` |
| 6 | **Cortes de texto relâmpago** (`text-flash-cuts`) | gancho de frase-bomba, ritmo máximo | `42_text-flash-cuts.jpg` |
| 7 | **Motion suíço** (`swiss-motion`) | tipografia limpa p/ regras e listas | `36_swiss-motion.jpg` |
| 8 | **Tubos de neon** (`neon-tubes`) | destaque de palavra, letreiro de loja | `77_neon-tubes.jpg` |
| 9 | **Planilha em filme** (`spreadsheet`) | comparativo/preço/tabela de apps | `71_spreadsheet.jpg` |
| 10 | **Matemática de osciloscópio** (`oscilloscope-math`) | fundo hacker verde, ondas | `76_oscilloscope-math.jpg` |
| 11 | **Pictogramas em movimento** (`pictogram-motion`) | ícones animados p/ passos do instalador | `39_pictogram-motion.jpg` |
| 12 | **Dados contando história** (`dataviz`) | gráficos de estrelas/downloads | `94_dataviz.jpg` |
| 13 | **Linha de montagem** (`assembly-line-diagram`) | pipeline repo -> instalador | `51_assembly-line-diagram.jpg` |
| 14 | **Contagem em grade** (`countdown`) | lançamento/instalador 'pronto em 3-2-1' | `03_countdown.jpg` |

Stills de demo dos 14 acima: `<NN>_<slug>_still-*.jpg`. Já provado: `dark-keynote` em `src/opuscar/DarkKeynote.tsx` (comp. `OpuscarDarkKeynote`), comparação em `_PROVA_dark-keynote.jpg`.

## Os 99

| NN | slug | Nome | Categoria | Para quê na X-GO | Viab. | Pôster |
|---|---|---|---|---|---|---|
| 01 | `caption-news` | Notícia com legenda | Edição e documentário | dado/notícia curta de tech com número grande | 🟢 | `01_caption-news.jpg` |
| 02 | `newsreel` | Cinejornal anos 20 | Edição e documentário | gancho retrô 'o jornal de hoje' (humor) | 🟢 | `02_newsreel.jpg` |
| 03 | `countdown` | ⭐ Contagem em grade | Edição e documentário | lançamento/instalador 'pronto em 3-2-1' | 🟢 | `03_countdown.jpg` |
| 04 | `city-symphony` | Sinfonia da cidade | Edição e documentário | time-lapse de cidade; pouco uso | 🔴 | `04_city-symphony.jpg` |
| 05 | `visual-investigation` | Investigação visual | Edição e documentário | desmentir mito/golpe com provas na tela | 🟡 | `05_visual-investigation.jpg` |
| 06 | `kino-montage` | Montagem construtivista | Edição e documentário | manifesto/gancho agressivo, tipografia diagonal | 🟢 | `06_kino-montage.jpg` |
| 07 | `telestrator` | Telestrador esportivo | Edição e documentário | explicar passo a passo desenhando em cima de print | 🟡 | `07_telestrator.jpg` |
| 08 | `news-package` | Pacote de telejornal | Edição e documentário | 'plantão X-GO' com lower-thirds | 🟢 | `08_news-package.jpg` |
| 09 | `crayon-book` | Livro de giz de cera | Pintura e ilustração | história infantil; fora do nicho | 🟡 | `09_crayon-book.jpg` |
| 10 | `watercolor` | Aquarela | Pintura e ilustração | pouco uso em tech | 🟡 | `10_watercolor.jpg` |
| 11 | `impasto` | Óleo empastado | Pintura e ilustração | pouco uso em tech | 🟡 | `11_impasto.jpg` |
| 12 | `urban-sketch` | Croqui urbano | Pintura e ilustração | pouco uso em tech | 🟡 | `12_urban-sketch.jpg` |
| 13 | `colored-pencil` | Lápis de cor científico | Pintura e ilustração | explicar conceito de forma calma | 🟡 | `13_colored-pencil.jpg` |
| 14 | `one-line` | Traço contínuo | Rascunho e quadro | conceito abstrato em um traço; ícones de app | 🟢 | `14_one-line.jpg` |
| 15 | `whiteboard` | Quadro branco explicativo | Rascunho e quadro | explicar como o GitHub vira instalador | 🟢 | `15_whiteboard.jpg` |
| 16 | `chalkboard` | Lousa de giz | Rascunho e quadro | passo a passo didático | 🟢 | `16_chalkboard.jpg` |
| 17 | `sketchnote` | Anotação desenhada | Rascunho e quadro | dica rápida com doodles | 🟡 | `17_sketchnote.jpg` |
| 18 | `stick-explainer` | Explicador palito | Rascunho e quadro | explicar fluxo com bonecos simples | 🟢 | `18_stick-explainer.jpg` |
| 19 | `ipad-sketch` | Rascunho de tablet | Rascunho e quadro | tutorial com traço de caneta | 🟡 | `19_ipad-sketch.jpg` |
| 20 | `marker-paper` | Marcador no papel | Rascunho e quadro | listas e diagramas à mão | 🟢 | `20_marker-paper.jpg` |
| 21 | `ink-wash` | Nanquim chinês | Artesanato tradicional | fora do nicho | 🟡 | `21_ink-wash.jpg` |
| 22 | `shadow-puppet` | Teatro de sombras | Artesanato tradicional | fora do nicho | 🟡 | `22_shadow-puppet.jpg` |
| 23 | `ukiyoe` | Ukiyo-e | Artesanato tradicional | fora do nicho | 🟡 | `23_ukiyoe.jpg` |
| 24 | `papercut-red` | Papel recortado vermelho | Artesanato tradicional | fora do nicho | 🟡 | `24_papercut-red.jpg` |
| 25 | `paper-lantern` | Lanterna de papel recortado | Artesanato tradicional | fora do nicho | 🟡 | `25_paper-lantern.jpg` |
| 26 | `stained-glass` | Vitral | Artesanato tradicional | fora do nicho | 🟡 | `26_stained-glass.jpg` |
| 27 | `gilded-illumination` | Iluminura dourada | Artesanato tradicional | fora do nicho | 🟡 | `27_gilded-illumination.jpg` |
| 28 | `risograph` | Risografia | Impressão e gravura | visual indie p/ carrossel e cortes rápidos | 🟢 | `28_risograph.jpg` |
| 29 | `halftone-dossier` | Dossiê meio-tom | Impressão e gravura | 'arquivo secreto' de ferramenta | 🟢 | `29_halftone-dossier.jpg` |
| 30 | `woodcut` | Xilogravura | Impressão e gravura | fora do nicho | 🟡 | `30_woodcut.jpg` |
| 31 | `engraving` | Gravura em cobre | Impressão e gravura | fora do nicho | 🟡 | `31_engraving.jpg` |
| 32 | `silkscreen-poster` | Cartaz serigrafia | Impressão e gravura | capa/abertura estilo pôster | 🟡 | `32_silkscreen-poster.jpg` |
| 33 | `printed-long-take` | Plano longo em gravura | Impressão e gravura | fora do nicho | 🟡 | `33_printed-long-take.jpg` |
| 34 | `pop-art` | Pop art | Impressão e gravura | gancho colorido e barulhento | 🟢 | `34_pop-art.jpg` |
| 35 | `vintage-collage` | Colagem vintage | Impressão e gravura | meme/humor retrô | 🟡 | `35_vintage-collage.jpg` |
| 36 | `swiss-motion` | ⭐ Motion suíço | Gráfico e tipografia | tipografia limpa p/ regras e listas | 🟢 | `36_swiss-motion.jpg` |
| 37 | `spy-titles` | Abertura de espião anos 60 | Gráfico e tipografia | 'missão: instalar sem terminal' | 🟢 | `37_spy-titles.jpg` |
| 38 | `art-deco` | Art déco | Gráfico e tipografia | luxo/vitrine de loja | 🟢 | `38_art-deco.jpg` |
| 39 | `pictogram-motion` | ⭐ Pictogramas em movimento | Gráfico e tipografia | ícones animados p/ passos do instalador | 🟢 | `39_pictogram-motion.jpg` |
| 40 | `bauhaus-shapes` | Formas Bauhaus | Gráfico e tipografia | dado com formas geométricas | 🟢 | `40_bauhaus-shapes.jpg` |
| 41 | `flat-space-explainer` | Zoom de escala | Gráfico e tipografia | do app minúsculo ao ecossistema | 🟢 | `41_flat-space-explainer.jpg` |
| 42 | `text-flash-cuts` | ⭐ Cortes de texto relâmpago | Gráfico e tipografia | gancho de frase-bomba, ritmo máximo | 🟢 | `42_text-flash-cuts.jpg` |
| 43 | `silhouette-rhythm` | Silhuetas no ritmo | Gráfico e tipografia | humor com batida; pouco uso | 🟢 | `43_silhouette-rhythm.jpg` |
| 44 | `blueprint` | ⭐ Planta técnica azul | Diagramas de linha | arquitetura do app, 'como funciona por dentro' | 🟢 | `44_blueprint.jpg` |
| 45 | `iso-infographic` | Infográfico isométrico | Diagramas de linha | mapa de ferramentas/ecossistema | 🟡 | `45_iso-infographic.jpg` |
| 46 | `teardown` | Desmontagem explodida | Diagramas de linha | abrir um app e mostrar as peças | 🟡 | `46_teardown.jpg` |
| 47 | `hardcore-info` | Corte em traço | Diagramas de linha | anatomia de um projeto | 🟡 | `47_hardcore-info.jpg` |
| 48 | `precise-mechanism` | Mecanismo colorido | Diagramas de linha | como a engrenagem do instalador funciona | 🟡 | `48_precise-mechanism.jpg` |
| 49 | `instruction-manual` | Manual de instruções | Diagramas de linha | passo a passo estilo IKEA | 🟡 | `49_instruction-manual.jpg` |
| 50 | `pen-plotter` | Plotter de caneta | Diagramas de linha | traços técnicos, estética hacker | 🟢 | `50_pen-plotter.jpg` |
| 51 | `assembly-line-diagram` | ⭐ Linha de montagem | Diagramas de linha | pipeline repo -> instalador | 🟢 | `51_assembly-line-diagram.jpg` |
| 52 | `rubber-hose` | Desenho anos 30 | Desenhos animados | humor/mascote | 🟡 | `52_rubber-hose.jpg` |
| 53 | `cel-anime-80s` | Anime cel anos 80 | Desenhos animados | cyberpunk neon; precisa de arte | 🟡 | `53_cel-anime-80s.jpg` |
| 54 | `scifi-toon` | Desenho sci-fi | Desenhos animados | humor com personagem | 🟡 | `54_scifi-toon.jpg` |
| 55 | `midcentury-toon` | Desenho meio-século | Desenhos animados | humor retrô | 🟡 | `55_midcentury-toon.jpg` |
| 56 | `comic-history` | História em quadrinhos | Desenhos animados | contar história do projeto | 🟡 | `56_comic-history.jpg` |
| 57 | `manga-panels` | Painéis de mangá | Desenhos animados | gancho dramático | 🟡 | `57_manga-panels.jpg` |
| 58 | `pixel-rpg` | RPG pixel 16 bits | Jogos | gamificar instalação (nível, XP) | 🟡 | `58_pixel-rpg.jpg` |
| 59 | `hd-2d` | Pixel 2.5D | Jogos | precisa de arte e luz 3D | 🔴 | `59_hd-2d.jpg` |
| 60 | `microgame` | Microgame frenético | Jogos | gancho de jogo rápido | 🟡 | `60_microgame.jpg` |
| 61 | `game-show` | Programa de auditório rítmico | Jogos | quiz 'qual app?' | 🟡 | `61_game-show.jpg` |
| 62 | `ascii-crt` | ⭐ Terminal CRT ASCII | Filme e fita | terminal/hacker; contraste com o 'sem terminal' | 🟢 | `62_ascii-crt.jpg` |
| 63 | `silent-film` | Filme mudo anos 20 | Filme e fita | humor 'antes do instalador' | 🟢 | `63_silent-film.jpg` |
| 64 | `backrooms` | Found footage liminar | Filme e fita | precisa de 3D | 🔴 | `64_backrooms.jpg` |
| 65 | `scratch-film` | Filme arranhado | Filme e fita | textura retrô de cinema | 🟢 | `65_scratch-film.jpg` |
| 66 | `double-exposure` | Dupla exposição | Filme e fita | precisa de fotos/vídeo | 🟡 | `66_double-exposure.jpg` |
| 67 | `dark-keynote` | ⭐ Keynote tech escuro | Telas e interfaces | lançamento de app, cursor, cards (cara da X-GO) | 🟢 | `67_dark-keynote.jpg` |
| 68 | `living-screencast` | Screencast com mascote | Telas e interfaces | usa mascote; sem Clawd, só com o nosso | 🟡 | `68_living-screencast.jpg` |
| 69 | `hologram-hud` | ⭐ HUD holográfico | Telas e interfaces | painel futurista de status/instalação | 🟢 | `69_hologram-hud.jpg` |
| 70 | `desktop-flythrough` | Voo sobre a mesa de apps | Telas e interfaces | tour por apps e janelas | 🟡 | `70_desktop-flythrough.jpg` |
| 71 | `spreadsheet` | ⭐ Planilha em filme | Telas e interfaces | comparativo/preço/tabela de apps | 🟢 | `71_spreadsheet.jpg` |
| 72 | `one-bit-dither` | 1 bit pontilhado | Telas e interfaces | visual Mac clássico; humor tech | 🟢 | `72_one-bit-dither.jpg` |
| 73 | `circuit-board` | ⭐ Placa de circuito | Luz e linhas | fluxo de dados, 'por dentro da máquina' | 🟢 | `73_circuit-board.jpg` |
| 74 | `firefly-pointillism` | Pontilhismo de vaga-lume | Luz e linhas | abstrato; pouco uso | 🟢 | `74_firefly-pointillism.jpg` |
| 75 | `flow-field` | Linhas de vento | Luz e linhas | fundo abstrato elegante | 🟢 | `75_flow-field.jpg` |
| 76 | `oscilloscope-math` | ⭐ Matemática de osciloscópio | Luz e linhas | fundo hacker verde, ondas | 🟢 | `76_oscilloscope-math.jpg` |
| 77 | `neon-tubes` | ⭐ Tubos de neon | Luz e linhas | destaque de palavra, letreiro de loja | 🟢 | `77_neon-tubes.jpg` |
| 78 | `brick-toy` | Brinquedo de blocos | 3D e miniatura | precisa de 3D | 🔴 | `78_brick-toy.jpg` |
| 79 | `paper-popup` | Livro pop-up de papel | 3D e miniatura | precisa de 3D/dobras | 🟡 | `79_paper-popup.jpg` |
| 80 | `tilt-shift` | Miniatura tilt-shift | 3D e miniatura | precisa de vídeo/foto | 🔴 | `80_tilt-shift.jpg` |
| 81 | `lowpoly-island` | Ilha low-poly isométrica | 3D e miniatura | three.js; fora do nicho | 🟡 | `81_lowpoly-island.jpg` |
| 82 | `glass-product` | Produto em vidro | 3D e miniatura | precisa de render 3D/GPU | 🔴 | `82_glass-product.jpg` |
| 83 | `memphis-diorama` | Diorama Memphis | 3D e miniatura | precisa de 3D | 🔴 | `83_memphis-diorama.jpg` |
| 84 | `isometric-picture-book` | Cena isométrica de pessoas | 3D e miniatura | precisa de arte | 🔴 | `84_isometric-picture-book.jpg` |
| 85 | `crayon-world` | Mundo de giz 3D | 3D e miniatura | precisa de 3D | 🔴 | `85_crayon-world.jpg` |
| 86 | `satellite-briefing` | Briefing de satélite | Instrumentos e evidência | precisa de imagem de satélite | 🔴 | `86_satellite-briefing.jpg` |
| 87 | `briefing-board` | Quadro de briefing | Instrumentos e evidência | comparar opções (A vs B vs C) | 🟡 | `87_briefing-board.jpg` |
| 88 | `lidar-survey` | Levantamento LiDAR | Instrumentos e evidência | precisa de dados de nuvem de pontos | 🔴 | `88_lidar-survey.jpg` |
| 89 | `microscope` | Sob o microscópio | Instrumentos e evidência | zoom no código/detalhe; precisa de imagem | 🟡 | `89_microscope.jpg` |
| 90 | `archive-lighttable` | Mesa de luz de arquivo | Instrumentos e evidência | precisa de scans | 🟡 | `90_archive-lighttable.jpg` |
| 91 | `security-xray` | Raio-X de segurança | Instrumentos e evidência | 'o que há dentro do instalador' (checagem de vírus) | 🟡 | `91_security-xray.jpg` |
| 92 | `dark-documentary` | Documentário radar | Instrumentos e evidência | tom sério, varredura de radar | 🟡 | `92_dark-documentary.jpg` |
| 93 | `thermal-camera` | Câmera térmica | Instrumentos e evidência | precisa de 3D/vídeo | 🔴 | `93_thermal-camera.jpg` |
| 94 | `dataviz` | ⭐ Dados contando história | Dados e mapas | gráficos de estrelas/downloads | 🟢 | `94_dataviz.jpg` |
| 95 | `white-model` | Maquete projetada | Dados e mapas | precisa de 3D | 🔴 | `95_white-model.jpg` |
| 96 | `data-physical` | Dados físicos | Dados e mapas | precisa de 3D | 🔴 | `96_data-physical.jpg` |
| 97 | `transit-map` | Mapa de metrô | Dados e mapas | mapa de ferramentas em linhas | 🟢 | `97_transit-map.jpg` |
| 98 | `map-explainer` | Mapa 3D explicativo | Dados e mapas | precisa de mapa 3D e dados | 🔴 | `98_map-explainer.jpg` |
| 99 | `pip-simulation` | Simulação de bolhas | Dados e mapas | simulação de física 2D | 🟡 | `99_pip-simulation.jpg` |

Totais: 🟢 38 · 🟡 46 · 🔴 15. Não usar o personagem Clawd (estilo 68 só com mascote nosso).

## Com vídeo de exemplo no Atlas (16/12/2026)
46 Teclado desmontado · 78 Blocos de montar · 82 Fone de vidro · 86 Imagens de satélite · 92 Documentário escuro · 98 Mapa 3D. Arquivos em `02-Referencias/03-Frames/15-Opuscar/demos/`; os exemplos são deitados (16:9), o nosso vídeo sai em 9:16.
