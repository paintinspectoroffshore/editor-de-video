# DNA 82 · ASCII colorido (água-viva) + painel de código Python rodando ao vivo

> Estudo, não cópia. Selo do autor omitido (aparece embaixo à esquerda da área de arte). Recrie a gramática, não a criatura. Arquivos: `quadros.jpg`, `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 0,8 s), `_tecnico.txt`. Mesma família do 85 (peixe-palhaço): lei de formato compartilhada.

## Ficha
- 20,1 s · 720×1280 · 30 fps · H.264 ~1,9 Mbps · AAC · **0 cortes** (um plano; a cena é animação gerada por código)
- Sem fala (transcrição vazia). Descrição original: "ASCII Jellyfish" + hashtags asciiart/python/generativeart.
- Conceito: **tela dividida mostrando resultado + código que o gerou, ao vivo**. "Cada letra é posta pelo programa."

## Layout (% da tela, medido)
- **Arte (resultado)**: y 0–864 px = **67,5 %** da altura, fundo `#000000`
- **Barra de aba**: y 864–890 (≈2 %), fundo `#0E111E`: à esquerda `jellyfish.py`, à direita `● running · 30 fps` (bolinha azul-ciano `#4FC3F7`, texto cinza-claro 13 px)
- **Código**: y 890–1280 (≈30,5 %), fundo `#141820`, ~18 linhas visíveis, fonte mono 13 px / entrelinha ~22 px, largura total (margem 18 px)
- **HUD no topo da arte**: canto superior direito `● t 06.00s` (cronômetro da animação, mono 13 px, ciano `#4FC3F7`)
- **Estatísticas embaixo da arte** (y≈ 818–838, esquerda, mono 12 px cinza `#909090`): `beats N   tentacles 14   colours N   sparks N` e linha seguinte `letters 1,656` (contagem de caracteres desenhados). Valores mudam durante o vídeo.
- Criatura ocupa x 22–75 %, y 14–60 % (≈ 400 px de largura × 600 px de altura), centrada; 4–6 mini-águas-vivas dim (contorno teal/vermelho, 15–25 % de opacidade) espalhadas ao fundo; ~25 pontos "+" de estrela (azul claro, 6 px) piscando.

## Grade ASCII (reproduzível)
- Célula **8 × 12 px** (medido por autocorrelação) → grade **90 colunas × 72 linhas** na área de arte (720×864). Fonte monoespaçada ~13–14 px (DejaVu Sans Mono / JetBrains Mono).
- Charset: rampa de densidade em torno de `` .:;!i|lIt1jrfxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$ `` (cabeça da criatura em `$ B 8 % & Q 0 #`), e **caracteres direcionais** `/ \ | _ - ( ) { } [ ] < >` nos contornos (tentáculos = `| / \ ( )`, sino = bordas `/ \ _ -`). Contorno rim em `-` e `_`.
- Mapeamento: renderiza a água-viva como imagem RGB (bolha + tentáculos + faíscas) numa grade 90×72; para cada célula: luminância → índice na rampa; **cor do caractere = cor RGB da célula** (não só branco); brilho aplica ao alfa. Células de luminância < 6 % ficam vazias.
- Efeitos: "glints" (anel de brilho que corre pelo sino, 14 pontos, vida 1,9 s), "sparks" (final: fogos de artifício de partículas com cauda).

## Paleta (medida no frame de 6 s e ao longo do vídeo)
- Fundo arte `#000000` / quase `#04060A`; código `#141820`; aba `#0E111E`
- Sino azul-royal `#1B2652`…`#193192` com listras claras `#A2A9CD`; corpo lilás `#666C94`/`#9296A7`
- **Troca de paleta a cada "beat"** (~2 s): azul/lilás → rosa/ciano (7,1 s) → magenta/amarelo/ciano (8,8 s) → verde/laranja (11,3 s) → laranja/vermelho/roxo (13–14 s) → roxo/ciano/amarelo (15–16 s) → vermelho + branco-rosado (17–18 s) → ciano/branco com raios (19 s). Cada fase usa 2–3 matizes saturados (S≈70 %, L≈55 %) + branco rosado nos brilhos.
- Código: texto base `#909090`/`#B0B0B0`; comentários cinza-lilás `#707090`; palavras-chave `def` / `return` laranja-rosado `#E8A070`; números `#E8B060`; strings/nomes azuis `#90B0D0`; linha ativa com realce `#1E2430`

## Tipografia
- Tudo monoespaçado. Código 13 px, números de linha cinza escuro. Sem legenda de fala, sem título sobreposto; o "título" é o nome do arquivo na aba.

## Estrutura de tempo
- 0,0–0,8 s: pontos/letras soltos se juntam (nuvem de caracteres em torno do centro); `letters 387`; `t 00.43s`
- 0,8–2,5 s: **sino abre** (azul listrado, 8–10 listras radiais); a forma cresce ~2× e "respira" (squeeze); `beats 1`
- 2,5–4,6 s: sino contrai; **tentáculos aparecem e caem** (14 tentáculos, "dropped" ease-out quadrático); corpo central roxo
- 4,6–7,0 s: nado: pulsos (1 a cada ~1,6 s), tentáculos ondulam com seno defasado
- 7,0–15,0 s: 4 trocas de paleta, cada uma com onda de cor que desce do sino à ponta (`wave front` branco)
- 15,0–17,0 s: preparação do finale (roxo/amarelo, `sparks` aumentando)
- 17,0–19,7 s: **fogos de artifício**: sparks `sparks 80+`, criatura vermelho-rosada, raios finos saindo do sino; encerra em frame cheio de brilho
- Código: a cada ~3 s rola até a função que está sendo mostrada (`bell_pose` → `arm` → `tentacle` → `dropped` → `scene/lit` → `glints` → `make_bursts`/`sparks`), com a **linha em execução destacada**. A arte e o código andam juntos (o espectador "vê o trecho nascer").

## Movimento e easing
- Sino: squeeze (largura ×0,7 e altura ×1,3 a cada beat; ease-in-out), relaxamento mais lento (~65 %/35 %)
- Tentáculos: onda `sin(0.8·t − 2.6·reach)` + torção; posição final amortecida
- Câmera fixa; criatura flutua ±40 px (sobe no pulso, desce no relaxamento)
- Transição de cor: gradiente que percorre o corpo em ~0,8 s
- Painel de código rola 1 linha / ~120 ms (scroll suave) ao trocar de bloco

## Áudio
- 0–3 s: média −15,8 dB, pico −3,5 dB (ou −4,3 dB em outra janela), sem silêncio; total −15,9 / −3,5 dB. Nível alto e constante.
- Pelos números: música ambiente/eletrônica contínua, sem voz. Não verificado por escuta; sem SFX isolado medido (pico sempre ≤ −3,5 dB). Provável sino/pulso a cada beat.

## Gancho e retenção
- **Motor**: F (estranheza/beleza visual) + padrão novo a avisar o roteirista: **G "processo hipnótico sem fala"** + prova de autoria ("cada letra é posta por código" → D mistério com dono, discreto).
- Retenção: (1) caracteres nascem do nada em 0,5 s (curiosidade); (2) 1 mudança visual a cada ~2 s (cor); (3) código à vista incentiva salvar/copiar; (4) finale de fogos no último 20 % compensa quem ficou.
- Convite: nenhum falado/escrito; "salvar" implícito pelo código. Legenda do post cita a técnica.

## Como recriar sem copiar (Python + numpy + PIL → ffmpeg, ou Remotion/canvas)
1. Canvas 720×1280. Arte: retângulo 720×864 preto. Aba: 26 px `#0E111E`. Código: 390 px `#141820`.
2. Gere a forma (qualquer criatura SUA): função `pose(t)` → pontos 3D; projete em 2D; rasterize para imagem RGB 90×72 (por ex. desenhar discos de 1–2 células por ponto).
3. Para cada célula: `l = luminância(rgb)`; `ch = RAMP[int(l*(len(RAMP)-1))]`; se a célula é borda (gradiente alto) use caractere direcional pelo ângulo do gradiente (`/ \ | -`); desenhe `ch` em (x·8, y·12) com cor `rgb` e fonte mono 13 px.
4. Paleta por beat: lista de 6–8 trios de cor; interpole ao longo do eixo do corpo com frente de onda branca de 0,8 s.
5. HUD: `● t {t:05.2f}s` no canto, `beats/tentacles/colours/sparks/letters` embaixo; atualize por frame (30 fps).
6. Painel de código: renderize o seu próprio script real em 13 px; mapeie `t → linha inicial` por keyframes (7 blocos) com scroll suave e destaque de linha.
7. Finale: 3–5 explosões de partículas (60 faíscas cada, arrasto 1,7, cauda de 8 posições) nos últimos 2,5 s.
8. Áudio: faixa ambient/eletrônica −16 dB médio, pulsos sincronizados com os beats (a cada ~1,6–2 s), sem voz; fechamento com brilho/whoosh agudo.
9. Adaptação X-GO: criatura = logo/mascote próprio; código mostra o instalador "baixando e instalando" (ex.: barra ASCII), `letters` → `arquivos`.
