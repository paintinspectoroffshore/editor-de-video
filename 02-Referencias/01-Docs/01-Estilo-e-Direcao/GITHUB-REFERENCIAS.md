# Referências do GitHub (varredura de 30/11/2026)

Busca pela API do GitHub (~150 repositórios, 22 buscas), ordenados por estrelas e conferidos um a um: licença, última atualização e o que o README promete. **Nada foi instalado.** Estrelas altas em repositório de poucos meses podem ser infladas (OpenMontage 84 mil em 8 meses): leia o código antes de confiar.

Regras de uso:
- **Ler e estudar sempre pode.** Para instalar, leia antes o `SKILL.md` e os scripts (uma skill roda código na sua máquina).
- **AGPL-3.0** (OpenMontage, guizang, pireel): copiar o código obriga a abrir o seu. Só estude; reescreva a ideia com palavras e código nossos.
- Já temos: `hyperframes` (skill instalada), `remotion-best-practices`, `barty-motion` e `vox-ai` em `01-Ferramentas/26-Refs-motion/`.

## 1. Carrossel (o ponto mais fraco hoje: só 1 carrossel feito)

| Repo | ★ | Licença | O que tem | Veredito |
|---|---|---|---|---|
| [sergebulaev/instagram-skills](https://github.com/sergebulaev/instagram-skills) | 977 | MIT | ✅ INSTALADA 30/11 (4 skills `ig-*`). 9 skills de Instagram: Carousel Planner (gancho que abre um loop, valor no começo, slide final que pede salvar), Caption Writer (gancho nos 125 primeiros caracteres), Hook Extractor (10 fórmulas), Hashtag 3–5, Content Planner semanal, Repurposer | **INSTALAR** (o melhor achado; casa com a regra de 5 hashtags) |
| [op7418/guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) | 8,3 mil | AGPL | Carrossel em HTML de arquivo único → PNG, estilo editorial suíço, script que confere cada slide | ESTUDAR (o visual e o validador) |
| [helloianneo/ian-xhs-carousel](https://github.com/helloianneo/ian-xhs-carousel) | 360 | MIT | 20 modelos de slide, claro e escuro, de artigo para carrossel | ESTUDAR (ideias de layout para o `carrossel.json`) |
| [itchernetski/threads-carousel-claude-skill](https://github.com/itchernetski/threads-carousel-claude-skill) | 135 | MIT | Texto → slides para Threads, Instagram, LinkedIn e TikTok, com tipos de slide | ESTUDAR |
| [Maartenlouis/remotion-ads](https://github.com/Maartenlouis/remotion-ads) | 74 | MIT | Reels e carrossel de anúncio em Remotion, de URL para vídeo | ESTUDAR (é o mesmo motor nosso) |
| [dean9703111/ig-card-generator](https://github.com/dean9703111/ig-card-generator) | 16 | — | Markdown → verificação → Puppeteer → PNG 1080×1350 (nosso formato) | ESTUDAR (a etapa de verificação antes de gerar) |

## 2. Estilos de vídeo e refinamento (motion)

| Repo | ★ | Licença | O que tem | Veredito |
|---|---|---|---|---|
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | 1,9 mil | Apache | Regras medidas de motion profissional: cortar em movimento, nenhum quadro parado por mais de 3 quadros, objeto que chega desacelera e que sai acelera, grão e luz em todo fundo | **ESTUDAR JÁ** (vira checagem automática no `auditar.py`/mosaico) |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 23 mil | Apache | 124 receitas de tomada em Remotion, roteiro de cenas, corte no ritmo da música, conferência quadro a quadro | ESTUDAR (biblioteca de tomadas para o padrão 01) |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | 868 | MIT | 14 skills: ficha da marca, briefing de motion, "referência → prompt de cenas" | ESTUDAR (o `reference-to-motion` reforça a skill `catalogo`) |
| [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | 3,1 mil | MIT | 10 skills de motion (commit `eaa7341`) | ✅ INSTALADA 15/12: `chart-animation`, `animated-infographic`, `javascript-animation`, `lower-thirds`, `talking-head-b-roll`, `repo-launch-video`, corrigidas para Windows/PT-BR. Fora por repetir o que já há: `remotion-video` (= remotion-best-practices), `motion-art-direction` (= motion-doctrine), `animation-principles` (= lottie-motion-design), `explainer-video` (= documentario-curto/reel); leitura em `refs-motion/gh-motion-skills` |
| [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) | 3,3 mil | MIT | Aberturas, tipografia cinética, 5 estilos de explicação, galeria | ESTUDAR |
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) | 1,6 mil | ? | 11 estilos: low-poly, voxel tipo Minecraft, cartoon 3D, estilo Kurzgesagt | ESTUDAR (licença não declarada: não copiar) |
| [kaomei/stickman-video-director](https://github.com/kaomei/stickman-video-director) | 9,3 mil | MIT | Roteiro → vídeo de bonequinho de palito, 20+ estilos, kit de capa | TESTAR (estilo barato e engraçado, bom para humor) |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 13 mil | MIT | 41 ferramentas FFmpeg com modo de teste e saída JSON curta | DEPOIS (já temos `video-audio`; vale se a edição crescer) |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | 3,3 mil | ? | 15 skills de edição de vídeo gravado (Reels, Shorts) | DEPOIS (só quando o usuário gravar talking head) |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 84 mil | AGPL | 12 linhas de produção (explicação, documentário com stock grátis, fábrica de cortes) | ESTUDAR a "Documentary Montage" (Pexels, Archive.org, NASA, Wikimedia) |

| [Felpborges/claude-video](https://github.com/Felpborges/claude-video) | — | MIT | 21 peças de estúdio em HTML+GSAP (HyperFrames) com perícia da referência em números | ✅ INSTALADA 13/12 (skill `claude-video`, 15 cards CV-*; 6 repetidos fora) |
| [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles) | — | MIT | 39 looks desenhados em código (Remotion), 1 história em 6 batidas | ✅ INSTALADA 13/12 (skill `animation-styles`, 26 cards AS-*; 13 repetidos fora) |
| [ArtimindStudio/claude-style-motion-skill](https://github.com/ArtimindStudio/claude-style-motion-skill) | — | MIT | Aprende estilo de imagens/vídeo, camadas no fal.ai, anima em Remotion | ✅ INSTALADA 13/12 (skill `style-motion`, card SM-01; fal.ai pago) |

| [DiegoLopez0208/mechanism](https://github.com/DiegoLopez0208/mechanism) | 11 | MIT | Desmontagem/vista explodida com fonte em cada número e portão de contas (three.js) | ✅ INSTALADA 14/12 (skill `mechanism`, MC-01–13) |
| [AirsupHQ/machine-skill](https://github.com/AirsupHQ/machine-skill) | 876 | MIT | Máquina 3D fotorrealista com física, corte, raio-x; filme 20–30 s | ✅ INSTALADA 14/12 (skill `machine`, MS-01–04; prévia = pôster) |
| [EH-bitcoin/true-story-video](https://github.com/EH-bitcoin/true-story-video) | 179 | MIT | Mini-documentário de fonte primária com revisor ffmpeg | ✅ INSTALADA 14/12 (skill `true-story-video`, TS-01–05; demos em inglês/mandarim) |
| [Moh4696/cinematic-skill](https://github.com/Moh4696/cinematic-skill) | 1,9 mil | MIT | Filme narrado em código, câmera contínua sobre documentos e mapas | ✅ INSTALADA 14/12 (skill `cinematic-film`, CF-01–03) |
| [99phx/documentary-collage-motion](https://github.com/99phx/documentary-collage-motion) | 74 | MIT | Colagem de documentário 9:16 em HyperFrames, película 35 mm, QA em 3 portões | ✅ INSTALADA 14/12 (skill, DC-01 sem demo) |
| [Primitivelabai/decoder](https://github.com/Primitivelabai/decoder) | 17 | Apache | Vista explodida declarativa em JSON | ✅ card DE-01 (motor3d) |
| [hariFED/howitworks](https://github.com/hariFED/howitworks) · [orionsheep/inkwork-mechanical-drawing](https://github.com/orionsheep/inkwork-mechanical-drawing) · [BuruCebe/auto-explode](https://github.com/BuruCebe/auto-explode) · [adithya-s-k/manim_skill](https://github.com/adithya-s-k/manim_skill) · [VideoZero/skills](https://github.com/VideoZero/skills) · [working-codes-demo/parallax-anything](https://github.com/working-codes-demo/parallax-anything) | 3–1,4 mil | MIT/Apache | cutaway técnico, traço mecânico, ordem de desmontagem no Blender, Manim, Motion Canvas, paralaxe 3D de foto | PRÓXIMA LEVA (varredura 14/12; parallax pede GPU CUDA) |

## 3. Roteiro e gancho

| Repo | ★ | Licença | O que tem | Veredito |
|---|---|---|---|---|
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 63 mil | MIT | Skills de copywriting, criativo de anúncio (qual gancho manter ou matar), testes A/B | **INSTALAR só `ad-creative` e copywriting** (julgamento de gancho) |
| [sergebulaev/instagram-skills](https://github.com/sergebulaev/instagram-skills) → Hook Extractor | — | MIT | Destrincha o gancho de um Reel viral em fórmula e devolve molde | junto com o item 1 (reforça `GANCHOS.md`) |
| [fendouai/ViralForge](https://github.com/fendouai/ViralForge) | 564 | Apache | Desmonta vídeo viral e remonta; projeto ancorado em palavra (igual às nossas âncoras) | ESTUDAR |
| [johannships/reels-engine](https://github.com/johannships/reels-engine) | 16 | MIT | Pesquisa de tendência → roteiro conferido contra uma "bíblia de ofício" → Remotion | ESTUDAR (ideia: nota do roteiro contra `ROTEIRO.md` antes de mostrar) |
| [tsensei/OpenReels](https://github.com/tsensei/OpenReels) | 253 | MIT | Tema → Short pronto, com "arquétipos" de vídeo e custo por vídeo | ESTUDAR os arquétipos |

## 4. Memes e Shorts virais

| Repo | ★ | Licença | O que tem | Veredito |
|---|---|---|---|---|
| [iart-ai/text-message-video-skills](https://github.com/iart-ai/text-message-video-skills) | 9 | MIT | Vídeo de "print de conversa" animado | TESTAR (formato meme forte no Brasil) |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | 5,7 mil | MIT | Shorts de história com personagem 2D num mundo 3D (three.js + Remotion) | ESTUDAR (pesado para a GTX 750: testar 1 quadro antes; ver memória do holograma) |
| Geradores "brainrot"/Reddit (ViralContent-Factory, brainrotbot, Reelit) | <30 | vários | História do Reddit + gameplay de fundo + voz | NÃO (baixa qualidade, risco de direito autoral; o nosso padrão 01 com fundo do jogo MUNDO já faz melhor) |

## 5. Outras habilidades úteis

| Repo | ★ | Licença | Para quê | Veredito |
|---|---|---|---|---|
| [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | 18 mil | MIT | Coletar dados de Instagram/TikTok (virais, comentários, métricas) | TESTAR (alternativa ao garimpo pelo Chrome; tem custo por uso) |
| [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) | 3,1 mil | — | Lista de 180 repos de vídeo com selo de segurança | REFERÊNCIA (onde procurar da próxima vez) |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills), [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 80 mil / 37 mil | — | Listas gerais de skills | REFERÊNCIA |
| [remotion-dev/template-tiktok](https://github.com/remotion-dev/template-tiktok) | 310 | oficial | Legenda estilo TikTok com destaque de palavra | já listado em `MELHORIAS.md` #11 |

## Top 5 (ordem sugerida)

1. **Instalar `sergebulaev/instagram-skills`** (Carousel Planner + Caption Writer + Hook Extractor + Hashtag). Ganho: carrossel com estrutura testada e legenda melhor em todo post. Ajustar para pt-BR e para o nosso `carrossel.json`.
2. **Regras do `motionmaxxing` viram checagem**: no mosaico/`auditar.py`, avisar quadro parado demais e saída sem aceleração. Ganho: cara de "editado por profissional" sem custo de token.
3. **Biblioteca de tomadas do `video-shotcraft`**: escolher 10–15 receitas que casam com o padrão 01 e virar componentes em `src/componentes/motion/`.
4. **Formato "conversa de celular"** (iart text-message) como bloco novo do padrão 01: meme barato, sem foto, muito compartilhável.
5. **`marketingskills` só o `ad-creative`**: dar nota às 3 opções de gancho antes de mostrar ao usuário.

## Feito em 30/11/2026
- ✅ Instaladas: `ig-carousel-planner`, `ig-caption-writer`, `ig-hashtag-strategist`, `ig-hook-extractor`, `ad-creative` (`.claude/skills/`, com nota de adaptação ao projeto).
- ✅ `motionmaxxing` → `AVISO TELA PARADA` na CHECAGEM + § Acabamento em `TECNICAS-MOTION.md`.
- ✅ `iart text-message` → item `conversa` do padrão 01 (skill `quadro`).
- ✅ Gancho em 3 colunas (`hook-system`) na skill `quadro` e em `GANCHOS.md`; carrossel com `ig-carousel-planner` na skill `fabrica`.
- 📁 Baixados para estudo (sem mídia): motionmaxxing, video-shotcraft, charlie-motion, iart-tiktok, iart-text-message, stickman, viralforge, reels-engine, ig-card-generator, xhs-carousel.
- ⏳ Falta: receitas do `video-shotcraft/references/shots` virarem componentes; estilo bonequinho (stickman) como estilo novo; Apify MCP (pago por uso, decisão do usuário).

## Efeitos sonoros (04/12/2026)
| Repo | ★ | Licença | O que tem | Veredito |
|---|---|---|---|---|
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | 6,4 mil | MIT, sons de uso livre | 922 sons gerados por código (base em gravações de domínio público), kit `film`, CLI, MCP e plugin do Claude Code | ✅ **INSTALADO 04/12** (32 sons em `assets/sfx/earshot/`) |
| [romainsimon/uisfx](https://github.com/romainsimon/uisfx) | 979 | MIT + áudio CC0 | 936 sons de interface, sintetizados em Web Audio | ESTUDAR (é de app, não de vídeo) |
| [kapishdima/soundcn](https://github.com/kapishdima/soundcn) | 975 | MIT; sons quase todos CC0 (Kenney), exceto 110 do WoW | 700+ sons de interface | NÃO (mistura de licença) |
| [GFXER/sfx-library](https://github.com/GFXER/sfx-library) | 2 | sem licença; packs Envato e myinstants | skill do Claude Code com 1.666 sons para edição, regras de qual som em qual evento | NÃO (licença); as regras de uso foram resumidas no `LEIA.md` |

## Estilos de vídeo, 2ª varredura (11/12/2026)

| Repo | ★ | Licença | O que tem | Decisão |
|---|---|---|---|---|
| [aykutucesai/motionforge](https://github.com/aykutucesai/motionforge) | 299 | MIT | 100 estilos 9:16 no formato Opuscar: `STYLE.md` + `preview.gif` + cena HTML/GSAP/three.js rodável | ✅ **INSTALADO**: 15 estilos viraram cards MF-01–15 (`motionforge.py`, `01-Ferramentas/18-MotionForge`) |
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) | 2,5 mil | MIT | minecraft/voxel, kurzgesagt, low-poly, map-route (template.html + build.py) | BAIXADO para estudo (`refs-motion/claude-animation-skills`; sem prévia em vídeo) |
| [nexu-io/html-video](https://github.com/nexu-io/html-video) | 5 mil | Apache | 14 modelos HTML (glitch, light leak, gráfico NYT) com SKILL.md | PRÓXIMA LEVA |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 99 mil | Apache | ~230 blocos de efeito com prévia mp4 | ✅ **INSTALADO 11/12** (ver leva abaixo) |
| [gnipbao/moodreel](https://github.com/gnipbao/moodreel) | 330 | MIT | nanquim sumi-e, telemetria, ASCII glitch | PRÓXIMA LEVA |
| fetw882/style-library · chenyuxiaojin/opus55-video-style-prompts · ali-abassi/remotion-templates | — | sem licença | manim 3b1b, synthwave VHS, 1.000 variações Remotion | SÓ ESTUDO (não copiar código) |

## Leva de motion do GitHub (11/12/2026, pedido do dono)

| Repo | Licença | O que veio | Onde ficou |
|---|---|---|---|
| [cth9191/animate](https://github.com/cth9191/animate) | MIT | skill `animate` (7 looks em canvas, gramática de história, trilha sintetizada, revisão medida) | `.claude/skills/animate` · demos PT-BR `01-Ferramentas/02-Animate/demos` · cards AN-01–07 |
| [whaleyxbt/claude-motion](https://github.com/whaleyxbt/claude-motion) | MIT | skills `cm-motion-design`, `cm-review-loop`, `cm-sound-design`, `cm-web-sims`; toolkit Remotion + sims | `01-Ferramentas/09-ClaudeMotion` · cards CM-01–03 (sim "dossier" de fora: monta ficha de pessoa a partir de usuário) |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 | skills `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `remotion-to-hyperframes`, `reverse-any-video`, `style-sampling`, `slideshow`, `figma`, `motion-doctrine`, `cut-the-curve`, `seam-craft`, `captions-overlay`; 147 prévias oficiais | cards HF-* (`github_motion.py indice/previas/hf-novo`) |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | licença Remotion (grátis p/ pessoa e empresa pequena) | skills oficiais 4.0.549 (nova: `remotion-elements`) | `.claude/skills/remotion-best-practices` atualizada; pacotes úteis p/ estudar: `light-leaks`, `motion-blur`, `noise`, `starburst`, `rough-notation`, `svg-3d-engine`, `lottie` |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | MIT | skill de direção de movimento (Disney, easing, coreografia) | `.claude/skills/lottie-motion-design` |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | MIT | player de Lottie JSON (sem skill nem vídeo) | motor `lottie` no Studio (usar via `@remotion/lottie` ou `lottie.loadAnimation` + `goToAndStop`) |
| [ant-design/ant-motion](https://github.com/ant-design/ant-motion) | MIT | site/biblioteca React de animação de interface (rc-tween-one, queue-anim, texty); sem skill nem vídeo pronto | só estudo (`refs-motion/gh-ant-motion`): ideias de entrada em fila e texto por letra |

Clones rasos (só leitura, fora do git) em `01-Ferramentas/26-Refs-motion/gh-*/`.

## Leva 4 (16/12/2026): desenho em código e colagem halftone

| Repo | Licença | O que tem | Decisão |
|---|---|---|---|
| [alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle) | Apache-2.0 | 32 estilos de traço em código, motor Node (canvas/three.js), timelapse de desenho, explicador, máquina, filme de lançamento | ✅ **INSTALADO 16/12**: skill `anidoodle`, motor `01-Ferramentas/01-Anidoodle/engine` (sem testes/reviews/legacy), galeria em `05-Github-Motion/anidoodle/`, cards AD-01–03 |
| [MegaTroll222/VOX-COLLAGE-BROLL](https://github.com/MegaTroll222/VOX-COLLAGE-BROLL) | MIT | skill de B-roll em colagem halftone, 3 portões, prompts, QA e voz; usa MaxFusion (pago) | ✅ **INSTALADO 16/12**: skill `vox-collage-broll` (aviso de custo no topo), 3 demos mp4, cards VB-01–03 |

## Leva 5 do painel: "GitHub Leva 4" (16/12/2026, pedido do dono)
19 estilos novos, conferidos contra os 198 cards que já existiam (nenhum repetido): RS-01–05, RV-01–03, BP-01, BF-01–03, IM-01, PR-01, PD-01–04, PX-01. Skill `estilos-github-4`, comando `leva4.py`, vídeos e licenças em `02-Referencias/04-Colecoes/10-Github-Leva-4/LEIA.md`. Ficou de fora por decisão do dono: "História da letra a".
