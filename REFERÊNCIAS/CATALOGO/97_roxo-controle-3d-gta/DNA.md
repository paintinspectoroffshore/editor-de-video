# DNA 97 · Roxo "pôr do sol": controle de videogame 3D em macro + rótulos de botão

> Estudo, não cópia. Selo do estúdio no último quadro (49,5–52,5 s) omitido. O assunto (jogo, console) é só o tema; para a X-GO use **objeto genérico/próprio**, nunca o controle ou a marca. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 2,2 s, com tempo), `transcricao.txt` (PT-BR), `_tecnico.txt`. Cores medidas em frames (PIL).
> Família gráfica diferente de 92/96: **render de produto em estilo comercial** (fundo gradiente pop, objeto branco brilhante, macro) + **rótulos tipo etiqueta** e **legenda grande**. Mais "social/gamer", menos "engenharia".

## Ficha
- 52,5 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −16,6 dB média / **−3,8 dB pico** (pico baixo: voz comprimida/limitada, sem estouro); total −17,2 / −2,4 (medido, **não ouvido**)
- **14 cortes duros** (0,1 · 4,7 · 7,7 · 11,9 · 15,3 · 17,3 · 20,3 · 22,6 · 26,2 · 31,1 · 35,9 · 39,2 · 42,3 · 47,5 s) ≈ 3,7 s/corte — **o mais rápido da série**; alterna **macro** (1 botão) e **plano geral** (todos os rótulos).
- Voz PT-BR masculina energética, ~3,3 palavras/s, tom de "notícia de último minuto". Descrição do post: resumo dos botões + como voltar (SEO), sem CTA.

## Paleta (medida)
- **Fundo gradiente vertical** (pôr do sol): topo `#200935` (roxo escuro) → `#471A70`/`#39115D` (roxo médio, ~15 % da altura) → `#220326`/`#1B052A` (ameixa escura ~30 %) → magenta `#922361`/`#B84B53` (~60–70 %) → pêssego queimado `#8D3446` → base `#4E2C31`/`#4D2B30` (marrom-roxo, sombra). **Silhuetas de palmeiras** em roxo muito escuro `#1A0A2A` nas laterais (esq. e dir.), com **textura halftone** (pontos de 3 px, 6–8 % de opacidade) no topo.
- **Objeto**: branco levemente lilás `#D6C3D6`/`#CAB8CF` (luz) e `#674E6C` (sombra); partes escuras `#1B1426`; **LED azul** `#6C9BFF` na borda do controle; o objeto reflete o fundo (reflexo rosa/laranja no chão tipo duna `#D48A4A`).
- **Rótulo vermelho** (ano novo): `#C42734` (medido `#C42734`/`#CA233E`), texto branco `#FDF9FC`. **Rótulo preto** (ano antigo): `#0E0E12`, texto branco.
- **Legenda**: branco `#FDF9FC` com palavras futuras cinza 50 % `#B09CB8`; destaque = caixa vermelha `#C42734`.
- Número gigante: branco `#FDF9FC` 100 %.

## Layout (em % da tela)
- **Objeto herói**: plano geral — controle centralizado x 50 %, y 25–62 %, largura ~70 %, **levitando** sobre a "duna" laranja; plano macro — botão ocupa 20–35 % da altura, quase tocando a borda.
- **Legenda**: **y ≈ 75,5–83 %**, **2 linhas**, centro-X, largura 78–90 %, fonte **sans geométrica pesada (Inter ExtraBold/Montserrat 800)**, **≈ 5,3 % da largura** (≈ 57 px em 1080), line-height 1,15, sombra `0 2 8 rgba(0,0,0,.45)`, sem caixa de fundo. **Revelação por palavra**: falada = branca 100 %, ainda não falada = cinza lilás 50 % (efeito karaokê).
- **Destaque de palavra-chave**: caixa vermelha `#C42734` arredondada (raio 6 px, padding 8×2 px) atrás de **1 palavra por trecho** ("X", "analógico", "13", "outro", "lugar"); aparece 0,1 s antes da palavra.
- **Rótulo-etiqueta** (plate): retângulo arredondado (raio 3 px), **texto mono bold CAIXA ALTA** (JetBrains/IBM Plex Mono 700) ~1,8 % da altura, tracking +10 %, sombra dura 0 3 0 rgba(0,0,0,.35); **rotação aleatória −5°…+4°**; cor preta (jogo antigo) ou vermelha (jogo novo). **Tag de versão** ("GTA 5"/"GTA 6") no topo-centro, y ≈ 6–11 %, plate maior (2,5 %), preta ou vermelha, rotação 0°.
- **Linha de chamada**: fio branco 1,2 px do rótulo até o botão-alvo, terminando em **ponto com anel** (10 px); nos planos gerais 5–6 rótulos saem do controle em direções radiais, sem se cruzar.
- **Número gigante "13 / ANOS DE GTA 5"**: centro-X, "13" **≈ 8,5 % da altura** sans Black branca (y 20 %), subtítulo "ANOS DE GTA 5" sans 800 tracking +6 %, 3,2 % da altura, y 25–27 %; entra com scale 0,85→1 em 0,25 s `easeOutBack`.
- **UI falsa de configurações (33,9 s)**: cartão arredondado (raio 14 px) x 7–93 %, y 17–49 %, fundo `rgba(26,16,24,.88)` com blur 12 px, borda 1 px branca 12 %; **título** "Configurações" sans 700 2,2 % branco à esquerda + tag "GTA VI" cinza à direita; **abas** (Controles ativa em pílula vermelha `#C42734`, Tela, Áudio cinza); linha selecionada **"Esquema de controle  ‹ Padrão ›"** com borda vermelha 1,5 px; linhas abaixo "Sensibilidade" (toggle off cinza), "Vibração" (toggle **on vermelho**), "Inverter eixo Y" (off). O cartão entra por slide-up de 24 px + fade em 0,3 s e **fica sobre o controle desfocado**.
- **Plate de ajuste**: "+1 AJUSTE", "10 TOQUES", "1 TOQUE" (contagem para mostrar o ajuste): vermelho/preto conforme o estado.

## Câmera e luz (o realismo)
- **Macro com DOF extremo**: f/1,4 equivalente; só ~15 % do botão fica nítido; o resto vira bokeh rosa/roxo (círculos de 40–80 px). Foco **puxa** de um botão para outro em 0,3 s (rack focus).
- **Movimento**: push-in 6–10 % em 3,5 s; leve **rotação do controle** (±10° em Y) por plano; plano geral gira 20° lentamente (flutuação em Y de ±6 px com seno 0,3 Hz).
- **Materiais**: plástico branco brilhante (roughness 0,35, clearcoat 0,6, SSS leve), **analógicos de borracha escura** (roughness 0,8, textura de pontos), símbolos (X, quadrado, bola, triângulo) em **relevo cinza-claro** com rim light; LED azul emissivo (bloom 0,6).
- **Luz**: key softbox quente (rosa-laranja `#FFB38A`) à direita-baixo (pôr do sol) + rim lilás `#C99BFF` à esquerda-alto; reflexo do fundo na peça; sombra suave de contato sob o controle.
- **Fundo em paralaxe**: palmeiras deslocam 2–4 % entre cortes (2 planos), gradiente fixo.

## Estrutura temporal e do roteiro
| Tempo | Plano | Função |
|---|---|---|
| 0–4,3 s | macro do botão "X" com plate preta "CORRER" | **gancho**: ação-chave deixou de funcionar |
| 4,7–7,6 s | macro → geral com 5 plates | "a empresa mudou botões que você usa há anos" |
| 7,7–15,1 s | "GTA 5" (preto) × "GTA 6" (vermelho): botão antigo → botão novo (macro do analógico) | contraste antigo × novo |
| 15,3–26,1 s | 4 mudanças, 1 macro cada ("pular", "soco", "agachar", "freio de mão") | lista rápida (4×) |
| 26,2–31 s | "13 ANOS DE GTA 5" + plate "CORRER?" | **dor emocional** ("seu dedo vai procurar o X sozinho") |
| 31,1–36 s | plano geral + UI "Configurações" | **solução 1**: voltar ao clássico |
| 35,9–42,3 s | macro "10 TOQUES" → "1 TOQUE" | **solução 2** (bônus): 1 toque vale por vários |
| 42,3–47,5 s | plano geral com todos os plates (GTA 6) | resumo ("é porque trocaram os botões de lugar") |
| 47,5–52,5 s | macro final + **cartão final com selo do estúdio (omitido)** | CTA verbal "me segue pra mais curiosidades" |

## Movimento / easing
- Plate: entra com **scale 0,8→1,1→1 em 0,25 s** (`easeOutBack`) + fio com draw-on 0,2 s; sai por fade 0,15 s. Rotação aleatória fixa.
- Palavra-chave: caixa vermelha cresce da esquerda (scaleX 0→1 em 0,12 s).
- UI falsa: slide-up 24 px, fade 0,3 s; linha selecionada pisca 1× (alpha 0,6→1).
- Cortes: **hard cut** na batida; sem wipe; sem shake.

## Áudio
- 0–3 s: −16,6 dB média / −3,8 dB pico — **medido, não ouvido**. Voz de notícia, presença imediata no frame 0,1 s. Esperado: música eletrônica/synthwave baixa (−26 dB) e SFX de "click" de botão em cada plate; whoosh nos macros. **Não ouvido**; passar ao `sonoplasta`.

## Gancho e retenção
- **Motor**: **A** (hábito quebrado: "martelar X não faz mais correr") + **C** (perda: "seu dedo vai procurar o X sozinho" depois de 13 anos) + toque de **E** ("você usa há anos"). Imagem do gancho: macro do botão com plate "CORRER" em 0,1 s.
- Esqueleto do roteiro (não a frase): [ação/produto famoso + o que deixou de funcionar] → [empresa mudou o que você usa há anos] → [antes × agora, 4–5 trocas rápidas, 1 por plano] → [custo emocional: hábito de N anos] → [como voltar: 3 passos de menu] → [bônus: segundo ajuste] → [frase de fecho: "se está enferrujado, é porque mudaram"] → CTA de seguir.
- Convite: **"Me segue pra mais curiosidades como essa"** (CTA de seguir, 2,5 s antes do fim). Boa taxa de curtida/comentário: tema de hype + utilidade (como reverter).

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: não há como "rodar o controle" no Remotion sem modelo. Opções: (a) **Blender Eevee**, modelar um *gamepad* genérico ou outro produto próprio (mouse, teclado, pendrive), render 720×1280 em ~1 s/frame; (b) **r3f** com formas extrudadas (`ExtrudeGeometry`) + `MeshPhysicalMaterial` (clearcoat) + `DepthOfField` (focusDistance dinâmico); (c) **IA de imagem/vídeo** (Veo/Kling) para o fundo e o objeto, com rótulos/legenda feitos em código.
2. **Para X-GO**: use **tela de instalador falsa** (cartão "Configurações" com abas) + **mouse/teclado/setas de "Instalar"** em macro. A UI falsa deve ser claramente fictícia (sem logotipos reais).
3. **Fundo gradiente** CSS: `linear-gradient(180deg,#200935 0%,#471A70 15%,#220326 30%,#922361 65%,#B84B53 72%,#4E2C31 100%)`; palmeiras SVG `#1A0A2A` com paralaxe 3 %; halftone 3 px/7 %.
4. **Rótulos em código**: componente `Plate({text, color, rot, target})` com fio e anel; rotação `[-5,4]` aleatória por `seed`; entra com scale 0,8→1,1→1 (0,25 s).
5. **Legenda karaokê**: Whisper `word_timestamps` → 2 linhas, 5,3 % da largura, 800, y 75–83 %, palavra futura 50 %, 1 palavra-chave com caixa `#C42734`.
6. **Ritmo**: 14 cortes em 52 s (~3,7 s/corte), alternando macro (1 elemento) e geral (visão total).
7. **Áudio**: voz −16 dB (limitador −3 dB pico), synthwave −26 dB, click por plate, whoosh por macro.
