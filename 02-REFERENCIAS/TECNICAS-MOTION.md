# Técnicas de motion: índice das referências

Vitrine viva: composição `Vitrine` (Remotion) → frames em `CATALOGO/_FRAMES/M01…M19_*.jpg`, folha única `CATALOGO/_FRAMES/_VITRINE-MOTION.jpg`. Componentes: `01-FERRAMENTAS/Remotion/src/componentes/motion/` (1 arquivo por técnica, só `useCurrentFrame`, sem dependência nova). Regerar frames: `node motor.mjs previa <props.json com {}> Vitrine <pasta> <frames>` (frames em `VITRINE_FOTOS`, no `Vitrine.tsx`).

**Status:** ✅ já temos · 🟢 implementado agora (componente em `motion/`) · 🟡 viável depois · 🔴 inviável aqui.

## Fontes baixadas (`01-FERRAMENTAS/refs-motion/`, sem .git, sem mídia pesada, ~49 MB, ignorado pelo git)
| Pasta | Repo | Licença | Observação |
|---|---|---|---|
| `p5-brush` | acamposuribe/p5.brush | MIT | pincel/hachura/campos de fluxo (p5). Só ideia, sem p5 como dependência |
| `vox-ai` | Anil-matcha/vox-ai-motion-graphics-generator | MIT | colagem de papel estilo Vox via API paga (MuAPI). Só prompts úteis |
| `barty-motion` | Barty-Bart/motion-graphics | MIT | 6 skills (B-roll de motion, explainers, SFX medido) |
| `claude-motion-studio` | Dor5hacham/claude-motion-studio | **Proprietária (todos os direitos reservados)** | 332 técnicas confirmadas. **Só ler; não copiar código.** Mídia e site apagados |
| `animation-styles` | deenukhan/animation-styles | MIT | os 39 estilos "Animation Styles" (confirmado: 39, Remotion) |
| `pdoom-video` | mexicat/pdoom-video | MIT | "Pdoom Video" (vídeo musical em código, tipografia sincronizada). Melhor palpite: nome bate, mas "+1.000 animações" **não confirmado**. Música apagada |
| `awesome-ai-motion-gongnyang` | gongnyang/awesome-ai-motion | MIT | 637 técnicas com parâmetros e prompts. Palpite para "Awesome Motion Design": **468 vídeos não confirmado** (outros candidatos: guanmo-ai/awesome-ai-motion 2.129 obras, descartado; vawe-hq/awesome-motion-design e frankxai/awesome-motion-design-agent-skills são só listas de links) |
| `onetake` | feitangyuan/onetake | **PolyForm Noncommercial** | ritmo, continuidade ("carry"), câmera que persegue, som numa sala. **Só ler; não copiar código** (nossos vídeos são comerciais). Lições em `RITMO.md`, medidor próprio `ritmo.py`. Vídeos apagados |
| `vox-director` | alisa0808/vox-director | MIT | virou skill `.claude/skills/vox-director` (papercraft/colagem; API Atlas opcional) |

## Índice de técnicas
Fonte abreviada: AAM = awesome-ai-motion-gongnyang (`effects/<nome>`), CMS = claude-motion-studio, AS = animation-styles, P5 = p5-brush, PD = pdoom-video, BB = barty-motion.

### Texto cinético
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Palavra com mola | palavras entram com overshoot e rotação em cascata | AAM spring-overshoot, kinetic-beats | 🟢 `PalavraMola` |
| Letras 3D virando | cada letra gira em rotateX em cascata | AAM letter-flip-3d, char-stagger | 🟢 `LetrasFlip3D` |
| Texto decodificando | letras embaralhadas se resolvem | AAM flip-decode-text, hologram-text-boot | 🟢 `TextoDecodifica` |
| Glitch RGB | separação de canais + fatias deslocadas | AAM glitch-rgb-split | 🟢 `GlitchRGB` |
| Marca-texto / círculo / sublinhado | destaque desenhado na palavra | AAM highlight-sweep, circumscribe | 🟢 `MarcaTexto` |
| Neon piscando | letreiro liga falhando e zumbe | CMS neon sign power-on, AAM neon-sign-flicker | 🟢 `NeonFlicker` |
| Contador rolante | odômetro de dígitos | AAM glyph-roll, count-up | 🟢 `ContagemRolante` (já existia `contar` simples em `anim.ts`) |
| Legenda karaokê por palavra | palavra falada acende | PD, AAM karaoke-caption | ✅ `componentes/Legenda.tsx` |
| Letreiro/marquee, led-matrix | texto correndo / matriz de LEDs | AAM marquee, led-matrix-text | 🟡 |
| Texto de partículas, líquido | letras formadas por partículas/fluido | CMS particle text, liquid type | 🟡 (canvas pesado) |
| Gooey text morph, font-shuffle | uma palavra vira outra | AAM gooey-text-morph | 🟡 |
| Split-flap board | painel de aeroporto | CMS split-flap | 🟡 |
| Texto tipo máquina de escrever / handwriting write-on | letra a letra / escrita à mão | AAM handwriting-write-on | ✅ (estilo Traço/Observação) / 🟡 write-on SVG |

### Transições
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Íris, relógio, persianas, cortina | máscara revela a próxima cena | AAM iris-mask, clock-wipe, blinds-reveal, curtain-reveal | 🟢 `TransicaoMascara` |
| Corte seco, crossfade, dip-to-color | transições básicas | AAM hard-cut, fade | ✅ `anim.ts fadeCena` |
| Flash / whip / zoom blur | transição por energia | AAM flash-transition | 🟡 |
| Glitch cut, datamosh | corte corrompido | CMS, AAM datamosh-transition | 🟡 glitch (reuso de `GlitchRGB`) / 🔴 datamosh (precisa de vídeo/optical flow) |
| Papel rasgado, page-turn, origami, burn | transição de matéria | AAM paper-shred-exit, page-turn, burn-transition | 🟡 |
| Shader: luma-wipe, noise-dissolve, kaleidoscope | dissolve por GLSL | AAM, CMS (GLSL) | 🔴 (sem GPU decente, GTX 750) |

### Traço à mão / tinta / pincel
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Pincel natural (cerdas, pincel seco, ponta fina) | traço = feixe de cerdas com opacidade variável e borda áspera | P5 brush | 🟢 `PincelTraco` (versão própria em SVG) |
| Hachura / hatch cruzada | riscos tremidos que preenchem um polígono | P5 hatch, AAM hatch-fill | 🟢 `Hachura` |
| Traço fervendo (line boil) | contorno treme como animação a mão | AAM line-boil, AS (whiteboard) | 🟢 `LinhaFervendo` (Ink Doodle já tinha o filtro embutido) |
| Boneco de palito animado | rig por peças em nanquim | AS | ✅ estilo `inkdoodle` |
| Aquarela / mancha de tinta | pigmento que escorre | P5 fill, AAM fluid-ink, ink-bleed | 🟡 (SVG blur + máscara; custoso) |
| Campos de fluxo, partículas em curva | linhas seguindo ruído | P5 flow fields, AAM flow-field | 🟡 |
| Papercut / colagem de papel (Vox) | recortes com borda branca e sombra | vox-ai, AS papercut | ✅ parcial (estilos `observacao`/`hq`); 🟡 colagem completa |
| Pixel art, vitral, ukiyo-e, xilogravura… (39 estilos de AS) | 39 estilos redesenhados em código | AS `src/styles` | 🟡 um a um, sob demanda (ler `catalog.ts` e `styles/*.tsx` antes de criar estilo novo) |

### 3D falso e profundidade
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Cartão virando em 3D | rotateY com perspectiva, levantar, sombra | AAM card-flip | 🟢 `CartaoFlip3D` |
| Parallax de profundidade | camadas em velocidades diferentes + zoom | AAM deep-parallax, parallax | 🟢 `ParallaxProfundo` |
| Parallax em foto (depth map) | foto vira cena 3D | AAM depth-card-flyby | ⬜ arquivado em 06/12/2026 (DepthFlow; sem uso) |
| Cena 3D flutuante / objetos 3D | cubos, orbit, câmera | CMS Three.js, AAM camera-orbit | ✅ estilo `dark-3d` do catálogo (refs 01, 95–98) / 🟡 three.js no Remotion |
| Raymarch, path tracer, fluido, Blender, Unreal | render pesado | CMS | 🔴 (sem GPU) |

### Partículas e ambiente
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Explosão de partículas / confete | burst com gravidade | AAM particle-burst, firework | 🟢 `ParticulasBurst` |
| Grão de filme + vinheta | textura por cima de tudo | AAM film-grain | 🟢 `TexturaGrao` |
| Poeira, light leak, god rays, lens flare | acabamento de cinema | AAM film-dust-scratches, light-leak | 🟡 |
| Milhares de partículas GPU, galáxia | 400k partículas | CMS | 🔴 (WebGL pesado); 🟡 versão 300 partículas em SVG |
| Chuva digital, rede de partículas | fundo tech | AAM digital-rain, particle-network | 🟡 |

### Gráficos e dados
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Barras crescendo com número | bar-grow em cascata | AAM bar-grow, bar-chart-race | 🟢 `BarrasCrescem` |
| Linha que se desenha | line-draw com área e ponto | AAM line-draw, chart-path | 🟢 `LinhaGrafico` |
| Gráfico simples, mapas, relógios | blocos de dados | `observacao/Grafico.tsx`, `trajeto` | ✅ |
| Barras em corrida (ranking) | reordenação animada | AAM bump-rank-reveal | 🟡 |
| Globo com arcos, mapa 3D | rotas no globo | CMS dotted globe, AAM globe-connection-arcs | 🟡 |
| Diagramas de sistema (nós e setas) | explicadores | PHANTOMTONYT, AAM explainer | 🟡 |

### Câmera
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Micro-zoom / ken burns | zoom lento contínuo | AAM ken-burns | ✅ `anim.ts microZoom` |
| Dolly zoom, orbit, crane, shake | câmera virtual | AAM camera-* | 🟡 (shake e dolly fáceis em wrapper de transform) |
| Speed ramp, freeze-frame | velocidade de vídeo | CMS, AAM | 🟡 (ffmpeg, não Remotion) |

### Áudio / produção
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Efeitos sonoros medidos na batida | SFX alinhado | BB sound-effects | ✅ skill `sonoplasta`/`TRILHA.md`; 🟡 medir o pico antes de ancorar |
| B-roll de motion a partir de transcrição | cenas geradas pelo texto falado | BB motion-broll | ✅ conceito já é o pipeline `roteiro.json` |
| Fala → timestamps por palavra → cena | alinhamento forçado | PD analysis | ✅ Whisper/`ouvir` |
| Colagem Vox gerada por API paga | keyframes por IA | vox-ai | 🔴 (API paga, fora da política do projeto) |

## Prompts úteis (resumo, com palavras nossas)
- **Descrever a técnica pelo nome + parâmetro numérico**: "borda de 2 px, 0,8 s, easing out, atraso de 45 ms por letra" rende muito melhor que "animação suave" (padrão de AAM e CMS).
- **Cena em 3 batidas**: entra (0–0,8 s) → ação principal → resolve/sai. AS usa essa régua em todo filme de 5 s; combina com nossa regra de gancho nos 3 primeiros segundos.
- **Pedir o estilo pelo material**: "giz sobre lousa azul-marinho", "recorte de papel vermelho com sombra dura" funciona melhor que adjetivos; AS e vox-ai ensinam isso.
- **Uma ideia, vários estilos para comparar**: gerar a mesma cena em 2–3 estilos e olhar um mosaico (AS), igual ao nosso fluxo de prévia.
- **Conferir por frames-chave**, não por vídeo: renderizar 3 stills (início, meio, fim) para validar (AS `--frames`; PD `stills`). Já é nossa regra do mosaico.
- **Dar limite ao que a IA pode mexer**: "só trocar o texto e a cor, manter a coreografia" (AS). Útil para variar roteiros sem quebrar o motor.
- **Tudo derivado do tempo**: cada quadro é função do instante, sem estado; garante prévia idêntica ao render (PD ENGINE).

## Acabamento (regras medidas; fontes: `refs-motion/motionmaxxing/README.md`, `refs-motion/video-shotcraft/references/aesthetic-rules.md`)
- **Nada de quadro morto:** em vídeo profissional algo se mexe em ~99% dos quadros. A CHECAGEM avisa `AVISO TELA PARADA` (>1,5 s idêntico).
- **Corte em movimento:** a cena já começa se mexendo e termina no meio do gesto; fade para preto só se for decisão.
- **Curva certa:** o que chega desacelera (`Easing.out`), o que sai acelera (`Easing.in`). É a maior diferença entre "animado" e "dirigido".
- **Respiro:** informação-chave fica ~1 s parada para leitura; movimento principal com arco ≥ 3 s em vez de vários rápidos.
- **Batida de tela inteira com moderação:** a força vem do contraste; deixe a maioria das batidas só no elemento.
- **1 protagonista por quadro**, brilho/varredura no máximo 1 vez por cena.
- **Print de página real** sempre que reproduzir site (já é regra: capturador).

## Repos novos (30/11/2026, `refs-motion/`, só leitura; varredura completa em `GITHUB-REFERENCIAS.md`)
| Pasta | Repo | Licença | Para quê |
|---|---|---|---|
| `motionmaxxing` | Tejashmakwana/motionmaxxing | Apache | regras de acabamento; `scripts/look.py` (portões G0–G3) |
| `video-shotcraft` | Vincentwei1021/video-shotcraft | Apache | `references/shots/` (receitas de tomada Remotion), `aesthetic-rules.md`, `music-beat-sync.md`, `sound-design.md` |
| `charlie-motion` | charlie947/motion-graphics-skills | MIT | `reference-to-motion` (referência → prompt de cenas) para a skill `catalogo` |
| `iart-tiktok` / `iart-text-message` | iart-ai | MIT | legenda animada, contagem regressiva, tarja de nome; conversa de celular (virou o item `conversa` do padrão 01) |
| `stickman` | kaomei/stickman-video-director | MIT | estilo bonequinho de palito (candidato a estilo novo de humor) |
| `viralforge` | fendouai/ViralForge | Apache | desmontar viral e remontar, projeto ancorado em palavra |
| `reels-engine` | johannships/reels-engine | MIT | roteiro conferido contra uma "bíblia de ofício" |
| `ig-card-generator` / `xhs-carousel` | dean9703111 / helloianneo | — / MIT | modelos de slide de carrossel e verificação antes de gerar |

### Papel / colagem (papercraft)
| Técnica | O que é | Fonte | Status |
|---|---|---|---|
| Recorte de papel rasgado + fita + retícula | foto/texto num papel de borda rasgada com sombra real | vox-director | 🟢 `PapelColagem` → `RecortePapel`, `FotoRecortada`; no quadro: item `recorte` |
| Manchete carta de resgate | cada letra num retalho, entrando em tapa | vox-director | 🟢 `MancheteResgate`; no quadro: item `resgate` |
| Entradas de papel (voa, tapa, cai, pop) | overshoot de papel e balanço leve depois de assentar | vox-director `motion.py` | 🟢 `entradaPapel` |
| Fundo chapado + grão, confete de papel | 1 cor forte por bloco; confete só na celebração | vox-director | 🟢 `FundoPapel`, `ConfetePapel` |
| Pôster por IA animado (living poster) | imagem e vídeo por IA (Atlas Cloud) | vox-director | 🟡 só com chave paga e OK do dono |

## Pendências (🟡 de maior valor, ordem sugerida)
1. Shake/dolly/zoom-punch como wrapper de câmera. 2. Barras em corrida (ranking). 3. Poeira + light leak em SVG. 4. Write-on de texto à mão (SVG). 5. Globo com arcos. 6. Aquarela/tinta escorrendo para o Ink Doodle.

> Estilos de filme completos (99, com pôsteres e viabilidade): `OPUSCAR.md`.
