# ESTILOS — índice único (qual estilo, qual comando, qual modelo)

Fonte única para escolher e produzir qualquer estilo. O `CLAUDE.md` só aponta para cá.
**Direção de arte em TODO estilo (16/12/2026):** o estilo dá só o LOOK; cenário, objetos, personagens, ações, luz e piadas nascem do tema e do roteiro no `DESIGN.md` (skill `direcao-de-arte`, `design_check.py`). Nunca usar o mundo da demo/atlas/card num tema novo.
Regra: pedido **sem estilo** → **01**. Estilo só muda se o dono pedir pelo nome, número ou gatilho abaixo.
Status: **ATIVO** = em produção · **SOB PEDIDO** = funciona, só se pedirem · **LEGADO** = não usar em vídeo novo (código fica só para reabrir vídeo antigo).

## 1. Vídeo vertical 9:16

| # | Estilo | Gatilho no pedido | Composição | Comando | Modelo de código | DNA / biblioteca | Status |
|---|---|---|---|---|---|---|---|
| 01 | **Quadro de briefing** (fio que chega e vira seta, câmera contínua, objetos 3D) | nenhum estilo dito, "padrão 01", "igual ao último" | `Quadro` | `padrao01.py novo/voz/previa/entrega` | `00-Sistema/02-Templates/padrao01_montar.py` (cópia automática no `novo`) | skill `quadro`, `REFERENCIAS-OFICIAIS.md §01`, `QUADRO-COLINHA.md` | **ATIVO (padrão)** |
| 02 | **Corte de engenharia** (máquina aberta, vista explodida, traço técnico, hachura, chamadas e cotas) | "estilo 02", "padrão 02", "estilo engenharia", "por dentro", "em corte", "vista explodida" | three.js (`01-Ferramentas/07-Cartum3D/engenharia.js`) | `engenharia02.py novo/voz/prancha/rascunho/final` | `06-Videos-Prontos/222-data-center-em-corte.mp4` + `04-Projetos/16-12-2026_data-center-em-corte/` | skill `corte-engenharia`, Atlas 36 | ATIVO |
| 01B-MEMES | **Quadro memes sobre áudio original** (cada frase vira foto engraçada, meme, desenho e texto; sem CTA) | "01B memes", link de vídeo de humor para ilustrar, "igual ao modo turbo" | `Quadro` | `memes01b.py novo/previa/entrega` (só `cenas.json`) | `06-Videos-Prontos/190-turbo-24h.mp4` | `00-Sistema/06-Skills-Pendentes/memes01b/SKILL.md` (leia só ela), `02-Referencias/02-Catalogo/03-Quadro-Branco/01B_quadro-memes-audio-original/` | **ATIVO** |
| 01-B | Quadro + fala real | "fala real", "o que fulano diz", entrevista/podcast | `Quadro` | `fala.py buscar/pegar` + padrao01 | `06-Videos-Prontos/_publicados/61-superinteligencia-dario.mp4` | skill `quadro` § Fala real | ATIVO |
| 01-C | Quadro pixel misto | "pixel art", "pixelado" | `Quadro` | `pixelar.py` + padrao01 | `06-Videos-Prontos/_publicados/70-dia-em-2050.mp4` | `02-Referencias/02-Catalogo/03-Quadro-Branco/100_quadro-pixel-misto/` | ATIVO |
| 01-D | Quadro papel (recorte rasgado) | "papercraft", "colagem", "papel rasgado", "Vox", "scrapbook" | `Quadro` | `q.recorte`, `q.resgate` + padrao01 | qualquer 01 recente com `q.recorte` | skill `vox-director` | ATIVO |
| 01-R | Quadro de repositório GitHub | vídeo de repo, esteira de repos | `Quadro` | `repo_video.py` | — | memória `esteira-repositorios` | ATIVO |
| 102 | **Colagem vintage** + etiquetas de código | "colagem vintage", "papel antigo", "estilo 102" | `Colagem` | `colagem.py` (+ `colagem_texturas.py` 1 vez) | `04-Projetos/08-12-2026_paradoxo-escolha/montar.py` | `02-Referencias/02-Catalogo/*/102_*/BIBLIOTECA/LEIA.md` §14 | SOB PEDIDO |
| 103 | **Isométrico editorial** (documentário de negócios) | "estilo 103", "isométrico", "caixa de seleção azul" | `Isometrico` | `isometrico.py novo/voz` → `padrao01.py previa/entrega`; `isometrico.py duplicar … --visual quadro` | `04-Projetos/10-12-2026_psicologia-reversa-ia/montar.py` | `02-Referencias/02-Catalogo/*/103_*/BIBLIOTECA/LEIA.md` §12–§18 | SOB PEDIDO |
| 104 | **Pôster suíço** (círculo vermelho + recorte P&B, texto cinético fina/negrito) | "estilo 104", "pôster suíço", "círculo vermelho", "igual ao do Pinterest" | `Poster104` | `poster104.py novo` → `padrao01.py voz` → fotos → `poster104.py previa/entrega` (texto automático a cada ~1,3 s; receitas de plano) | `04-Projetos/11-12-2026_buraco-negro-poster/montar.py` | `02-Referencias/02-Catalogo/*/104_*/BIBLIOTECA/LEIA.md` | SOB PEDIDO |
| JOÃO | **Vlog de treino 16:9** (clipes reais na batida, título atrás da pessoa, rótulo 1 palavra + emoji) | "igual ao back day", "vlog de treino horizontal", "joao" | ffmpeg + isnet + Chrome (sem Remotion) | `joao.py novo/baixar/folha/recortes/render` (tudo no `projeto.json`) | `04-Projetos/11-12-2026_backday-recriado/projeto.json` | `02-Referencias/04-Colecoes/07-Joao-Backday/DNA.md` | SOB PEDIDO |
| OM-* | **OpenMontage** (OM-FLAT flat motion · OM-CLEAN gráficos · OM-DIAGRAMA terminal · OM-ANIME fotos com partículas) | "OpenMontage", card OM-* | `Explainer` (01-Ferramentas/20-OpenMontage) | `openmontage.py novo <slug> <tema>` → editar json → `render` → `entrega` | `02-Referencias/04-Colecoes/09-Openmontage/exemplos/OM-*.json` | `remotion-composer/SCENE_TYPES.md` | SOB PEDIDO |
| 105–114 | **Estilos10** (um motor, 10 visuais): 105 Tipografia cinética · 106 Blueprint · 107 Terminal CRT · 108 Jornal · 109 Neo-brutalismo · 110 SaaS vidro · 111 Infográfico de dados · 112 Risografia · 113 Mapa de metrô · 114 Chat | "estilo 1NN" ou o nome do estilo | `Estilos10` | `estilos10.py novo <slug> <id>` → `padrao01.py voz` → `estilos10.py previa/entrega` | `estilos10.py` (DEMO_SPEC) | `02-Referencias/04-Colecoes/04-Estilos10/LEIA.md` | SOB PEDIDO |
| 115 | **Copia Motion** (copiar referência de motion graphics em código, medindo até ficar igual; ou tema novo no estilo copiado). DNA base: diagrama técnico escuro da ref. 2 | "copia esse vídeo", "faz igual", "estilo 115", "copia motion", "diagrama técnico escuro" | HTML/SVG (`01-Ferramentas/11-CopiaMotion/motor`) | `copiamotion.py novo` → `cena` → `medir` (repetir) → `video/som/lado` → `juntar` | `01-Ferramentas/11-CopiaMotion/exemplos/ref2/` | `02-Referencias/02-Catalogo/04-Motion-Graphics/115_copia-motion-diagrama-tecnico/DNA.md` | SOB PEDIDO |
| 116 | **Sinal Neon** (documentário científico escuro: objetos 3D reais + um verde-limão que desenha o invisível; legenda com caixa azul; só voz) | "estilo 116", "sinal neon", "documentário neon", "estilo do drone/sonar" | three.js + canvas (`01-Ferramentas/29-SinalNeon`) | `sinal116.py novo` → `voz` → `cenas` → `previa` → `rascunho` → `final` → `comparar` (skill `sinal-neon`) | `04-Projetos/16-12-2026_cabo-submarino/cenas/` | `02-Referencias/02-Catalogo/06-Dark-Neon-Tech/116_sinal-neon-documentario/` |
| 117 | **Vários estilos em um só** (2 ou 3 atos, cada um num look: palco escuro, objeto 3D desmontado, planta azul; um protagonista e uma cor do começo ao fim) | "vários estilos em um só", "mistura de estilos", "3 estilos no mesmo vídeo", "estilo 117" | three.js + canvas (`01-Ferramentas/24-Reel3D`, `src/looks/`) | `multi117.py novo --atos` → `voz` → `previa` → `prancha` → `final` (skill `multi-estilos`) | `04-Projetos/16-12-2026_vaga-dos-agentes/` | `02-Referencias/02-Catalogo/14-Outros/117_multi-estilos/` |
| 119 | **Cartum por dentro** (opção) | "cartum", "cartoon", roteiro leve | skill `cartum-por-dentro` (Cartum3D) | `04-Projetos/16-12-2026_agente-por-dentro/` |  |  |
| MF-01–15 | **MotionForge** (GitHub, MIT): 01 Massinha · 02 Anime retrô · 03 Missão pixel · 04 Cromo Y2K · 05 Aquarela · 06 Recorte de papel · 07 Cartum anos 30 · 08 Neon noir · 09 Mural true crime · 10 Carimbos de passaporte · 11 Pôster grunge · 12 Nanquim e hachura · 13 Escala do cosmos 3D · 14 Cinejornal · 15 Cupom fiscal | "MF-NN", "motionforge" ou o nome do estilo | HTML+GSAP (`01-Ferramentas/18-MotionForge`) | `motionforge.py novo <slug> MF-NN` → (`padrao01.py voz`) → `motionforge.py previa/entrega` | `01-Ferramentas/18-MotionForge/estilos/<slug>/index.html` | `estilos/<slug>/STYLE.md`, `02-Referencias/04-Colecoes/08-Motionforge/LEIA.md`, skill `motionforge` | SOB PEDIDO |
| AN-01–07 | **Animate** (GitHub cth9191/animate, MIT): 01 Papel recortado · 02 Nanquim hachurado · 03 Risografia · 04 Caderno de esboço · 05 Matemática (manim) · 06 Pixel art · 07 Isométrico | "AN-NN", "animate" ou o nome do look | canvas em código + trilha sintetizada (Playwright + ffmpeg) | `github_motion.py an-novo <slug> AN-NN` → skill `animate` (história → look → storyboard) → `github_motion.py an-render <slug>` | `01-Ferramentas/02-Animate/demos/<estilo>/` | `.claude/skills/animate/styles/<estilo>/STYLE.md`, `02-Referencias/04-Colecoes/05-Github-Motion/LEIA.md` | SOB PEDIDO |
| CM-01–03 | **Claude Motion** (GitHub whaleyxbt/claude-motion, MIT): 01 Motion premium Remotion · 02 Enxame de agentes (sim) · 03 Motor de foguete raio-X 3D (sim) | "CM-NN", "claude motion", "simulação" | Remotion + sims HTML/three.js a 60 fps (`01-Ferramentas/09-ClaudeMotion`) | skills `cm-motion-design`/`cm-web-sims` → `npm run build` ou `node sims/capture.mjs` → `cm-review-loop` | `01-Ferramentas/09-ClaudeMotion/src`, `sims/` | `01-Ferramentas/09-ClaudeMotion/AGENTS.md`, `02-Referencias/04-Colecoes/05-Github-Motion/LEIA.md` | SOB PEDIDO |
| HF-<bloco> | **HyperFrames** (GitHub heygen-com/hyperframes, Apache-2.0): 147 blocos com prévia (transições, cartões de UI, títulos, gráficos, mapas, 3D) | "HF-nome", "hyperframes", "bloco X" | HTML+GSAP, CLI `npx hyperframes render` | `github_motion.py hf-novo <slug> <bloco>` → PT-BR → render | registry do repo (`refs-motion/gh-hyperframes/registry`) | `01-Ferramentas/30-Studio/04-estilos/hyperframes.json`, `02-Referencias/04-Colecoes/06-Hyperframes/LEIA.md`, skills `hyperframes*` | SOB PEDIDO |
| OP | Opuscar (99 estilos de filme) | "no estilo X" de `OPUSCAR.md` | `OpuscarDarkKeynote*` | skill `opuscar` | `src/opuscar/` | `02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR.md` | SOB PEDIDO (Negócio usado pelo projeto 32- ANUNCIOS FACE) |
| P | Pincel (p5.brush) | "pincel", "p5.brush" | `Pincel` | skill `reel` | `04-Projetos/28-11-2026_empresa-de-uma-pessoa` | `FOLHA-DE-ESTILO.md` § Pincel | SOB PEDIDO |
| HQ | HQ cartoon (arte gerada fora + movimento) | "HQ", "cartoon" | `HQ` | skill `reel` | `04-Projetos/28-11-2026_agente-pessoal-hq` | `FOLHA-DE-ESTILO.md` § HQ | SOB PEDIDO |
| — | Traço, Observação, SplitTH, Editorial, Impacto, Dossiê, Crônica, Leonida, GtaReal, Trajeto, Relevo, Mostruário, Showreel, InkDoodle | só se o dono pedir pelo nome | **fora do `Root.tsx` desde 11/12/2026** (código em `src/<estilo>/`; para reusar, recupere o `<Composition>` no git) | `produzir.py` (fluxo antigo) | projetos de 11–30/11 | `FOLHA-DE-ESTILO.md` (seções por estilo) | **LEGADO** |

## 2. Carrossel 4:5

| Estilo | Gatilho | Composição | Comando | Modelo | Status |
|---|---|---|---|---|---|
| **C01 Carrossel animado em fluxo** | carrossel sem estilo dito | `CarrosselQuadro` | `produzir.py carrossel-animado <slug>` (skill `carrossel-animado`) | `00-Sistema/02-Templates/carrossel-animado.json` | **ATIVO (padrão)** |
| Carrossel estático | "carrossel parado", "slides" | `Carrossel` | `produzir.py carrossel <slug>` | `00-Sistema/02-Templates/carrossel.json` | SOB PEDIDO |

## 3. 3D — qual caminho usar (do mais rápido ao de mais alto padrão)

| Preciso de… | Caminho | Motor | Tempo |
|---|---|---|---|
| Objeto 3D dentro do quadro 01 (pessoa, carro, cérebro, IA…) | `q.obj("<receita>", t, x, y, w, tema=True)` | three.js dentro do Remotion (`src/isometrico/Cena3D.tsx` + `receitas3d.ts`); forma com chanfro do Blender em cache (`obj3d.py`, `00-Sistema/07-Cache/07-Obj3D/`) | segundos (receita pronta) |
| Cenário isométrico inteiro | estilo 103, `s.iso("<receita>")` | mesmo motor | minutos |
| Receita que não existe | acrescentar em `01-Ferramentas/27-Remotion/src/isometrico/receitas3d.ts` (BIBLIOTECA 103 §14) | mesmo motor | ~5 min |
| **Objeto 3D realista sozinho** (produto, eletrônico, veículo, embalagem) | skill **`objeto-3d-realista`** (peça no Motor3D, PBR, 4 vistas) → render MP4 → `q.clipe` | three.js puro | ~1 h |
| **Cena 3D de alto padrão** (produto, maquete, vista explodida, personagem, cinematográfico, "igual a esta referência") | skill **`motion-3d-por-referencia`** (atlas: `/referencia`) e o **Motor 3D** do projeto (`01-Ferramentas/19-Motor3D/`, doc `02-Referencias/01-Docs/01-Estilo-e-Direcao/MOTOR-3D.md`) | three.js puro → MP4 | horas; melhor qualidade |
| Encaixar a cena 3D no vídeo 01 | renderize o MP4 e use como clipe no quadro (bloco de vídeo/cartaz da skill `quadro`) | — | — |

Regras 3D: cada receita uma vez por vídeo, ≤10 objetos 3D por vídeo, nunca repetir objeto do vídeo anterior; não desenhar personagem 2D em SVG (reprovado); dúvida técnica de three.js → skills `threejs-*` (porta: `threejs-skill-router`).

**Leva GitHub 4 (19 cards RS, RV, BP, BF, IM, PR, PD, PX):** skill `estilos-github-4`, `leva4.py novo/quadros/render <slug>`; só quando o pedido citar o card.

## 4. Motion 2D pronto (para qualquer estilo)
Componentes em `01-Ferramentas/27-Remotion/src/componentes/motion/` (vitrine: composição `Vitrine`, frames `02-Referencias/03-Frames/M*.jpg`). Índice: `TECNICAS-MOTION.md`.

## 5. Estilo novo
Link de referência → skill `catalogo` §D (`dissecar.py` + `BIBLIOTECA/LEIA.md`) → código pelo `designer` (Opus, com OK) → registrar **uma linha aqui** + seção na `FOLHA-DE-ESTILO.md`.

**Copiar uma referência igual (qualquer estilo):** skill `refinar-copia`, comando `refinar.py`.
