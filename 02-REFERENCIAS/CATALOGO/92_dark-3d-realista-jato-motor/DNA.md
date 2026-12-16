# DNA 92 · Dark 3D realista: explicação de engenharia (jato supersônico, corte do motor)

> Estudo, não cópia: recrie a gramática com objeto próprio (X-GO), nunca o avião, o texto ou a arte. Selo do autor omitido (não há no vídeo). Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 2,2 s, com tempo), `transcricao.txt` (PT-BR), `_tecnico.txt`. Cores abaixo **medidas em frames reais** (PIL); onde há "~" é média de região.

## Ficha
- 107,4 s · 720×1280 (9:16) · 30 fps · H.264/AAC · áudio 0–3 s: −17,1 dB média / −1,7 dB pico; total −18,2 / −1,1 (medido, **não ouvido**)
- 7 cortes duros (12,0 · 25,3 · 29,6 · 34,4 · 42,2 · 82,0 · 103,7 s). Fora isso a **câmera 3D voa sem cortar**: um enquadramento novo a cada 2–3 s por movimento, não por corte → vídeo parece "plano-sequência".
- Voz PT-BR masculina, ~2,7 palavras/s, tom de engenheiro explicando (sem gritar). Descrição do post = ficha técnica em 3 parágrafos (SEO), sem CTA.
- 100 % render 3D realista (aparência Unreal/Blender-Eevee). Sem apresentador, sem rosto, sem selo.

## Estrutura temporal (4 "salas" visuais)
| Tempo | Cena / cenário | Câmera |
|---|---|---|
| 0–12 s | **Céu**: avião preto sobre nuvens, vista 3/4 lateral | órbita lenta 20–30° em ~3 s; zoom no cone da entrada de ar (7,8–10,1 s) |
| 12–25,3 s | Céu, avião de topo caindo em picada (14 s) → perfil lateral de longe (17–21 s, avião pequeno, 25 % da largura) | plano aberto estático + dolly-in 5 % |
| 25,3–29,6 s | Close na entrada de ar: cone **laranja incandescente** | close-up com leve órbita |
| 29,6–42,2 s | **Estúdio escuro**: motor inteiro "flutuando" com luz de contorno, depois **paleta de pás do compressor** em macro (stall → pás ficam vermelhas) | do plano geral ao macro em 4 s (zoom ≈ 8×) |
| 42,2–82 s | Estúdio escuro, **motor em corte/explodido**: cone móvel, ondas de choque cianas translúcidas, setas de fluxo | câmeras próximas em 3/4; travelling ao longo do duto |
| 82–103,7 s | Tubos de bypass, pós-queimador (anel vermelho → laranja → chama), plano vertical do motor completo | voo ao longo do eixo; fecha com vista vertical (92–99 s) |
| 103,7–107 s | **Volta ao céu**: avião em baixa, depois caça ao fundo (fecho que lembra a abertura = loop) | dolly lateral |

## Paleta (medida)
- Céu: gradiente `#A3AEC3` (topo) → `#ACB8C5` → `#D5D0CD` (nuvens claras); pontos de luz branca quase estourada. Avião: azul-marinho quase preto `#0A1A32` com friso vermelho fino `#B02A30` e letras brancas.
- Estúdio: fundo `#0D1115` → `#171D25` (centro mais claro ~ `#262E36`) → `#000304` nas bordas (vinheta forte); a imagem é "preto azulado", nunca preto puro no centro.
- Metal: prata escovada `#C2C9CE`/`#97A6AF` nas luzes, `#55585D` nas sombras; reflexo de softbox branco `#F8FBFB`.
- Quente (calor): laranja `#DFAC63`→`#E9BC4E` (cone aquecido), vermelho `#E33E38`/`#831D19` (pás derretendo, "stall"), chama `#E4A760` → fumaça `#D28A5A`; rastros de calor em riscos laranja `#C27E4F`.
- Frio/fluxo: ciano `#4093AB` (ondas de choque, translúcido ~35 % alpha, arestas mais claras `#4FD0DC`), fluxo subsônico em dashes azuis `#3DA8E0`.
- Anotação: linhas e textos brancos `#F8FBFB` (opacidade 80 %), pílula de rótulo cinza `#1B2026` a 75 %.
- Legenda: branco `#FBFBFB` + destaque amarelo `#E8D02A` (medido #E7D029/#EED12B).

## Materiais e iluminação (o que faz parecer "realista")
- **Metal escovado/cromado** nas pás e no cone: metalness 1,0, roughness 0,25–0,35, anisotropia (reflexo alongado nas pás, fio de luz branca no gume). **Cromo do cone** tem anéis em relevo (3 sulcos) que pegam highlight branco.
- **Pele do avião**: tinta fosca escura (roughness 0,6), normal-map de painéis, letras decal "U.S. AIR FORCE".
- **Vidro/acrílico do corte**: casca do motor translúcida (transmissão 0,8, IOR 1,45), borda mais clara (fresnel).
- **Ondas de choque**: malha poligonal emissiva ciana, alpha 0,35, borda brilhante, nunca sólida.
- Luz de estúdio: **key softbox** grande alto-esquerda (~5600 K) + **rim light branco-azulado** atrás (contorno fino em cada pá) + fill fraco; reflexos de HDRI de estúdio. Céu: sol de altitude, luz dura lateral, névoa atmosférica (profundidade por haze).
- **Profundidade de campo**: macro das pás com f/2,0 (fundo vira bokeh, pás da frente nítidas ~25 % da altura da tela); planos de céu com foco profundo.
- Bloom suave nos highlights e nas partes quentes (0,4); grão fino quase invisível; sem lens flare exagerado.

## Câmera
- Velocidade típica: dolly 5–10 % em 3 s, órbita 20–40° em 3–4 s; **zoom macro 8×** entre planos consecutivos (cena 29,6–34,4 s).
- Ângulos: 3/4 de cima (30–45°) no céu; **vertical de cima para baixo** (avião em picada 12–16 s) para destacar a "forma"; no estúdio o motor fica quase **vertical na tela** (eixo ~75° do horizonte) aproveitando o 9:16.
- Escala: corpo do avião ocupa 90 % da largura no plano de detalhe e 25 % no plano aberto ("avião é pequeno no céu" → cria dimensão).
- Transições: corte seco **na batida da narração** nos 7 cortes; entre salas, o objeto muda de cenário com **match de eixo** (cone do avião → cone do motor).

## Anotações 3D (linhas de chamada e rótulos)
- **Pílula de rótulo** no topo: x centro, **y ≈ 16–17 %**, fundo cinza escuro translúcido arredondado (altura ~2 % da tela, pad 10 px), **bolinha colorida** à esquerda + texto mono caixa alta (JetBrains Mono/IBM Plex Mono) ~1,3 % da altura, tracking +8 %. Bolinha: **amarela** = nome/entidade ("LOCKHEED SR-71 BLACKBIRD", "PRATT & WHITNEY J58"), **vermelha** = perigo/calor ("3× A VELOCIDADE DO SOM", "STALL AERODINÂMICO", "AR DE ENTRADA A +400 °C"), **azul** = condição fria/estado seguro ("BAIXA VELOCIDADE", "VELOCIDADE SUBSÔNICA"). Pílulas **empilham** (até 2) e a antiga some em fade quando a próxima entra.
- **Linha de chamada**: fio branco de 1 px saindo de um **ponto-alvo com anel** (círculo oco 6 px + ponto) até um texto em 2 níveis: título (sans 1,6 % caixa baixa, branco) + subtítulo mono minúsculo cinza ("ESPIGÃO MÓVEL", "CONTROLADO POR COMPUTADOR"). Aparece com *draw-on* de 0,3 s (linha cresce do ponto) e texto fade 0,2 s.
- Nomes de fenômenos (ex. "ondas oblíquas", "onda normal") com fio fino amarelo-pálido quando referem a peças translúcidas.
- Número gigante: **não usa**; o número falado entra na pílula/legenda ("3.500 km/h" aparece como rótulo flutuante no avião em 1,1 s).

## Legenda
- **1 linha só**, centralizada, **y ≈ 88–90 %** (bbox y 87,9–89,4 %), largura até ~60 % da tela, **máx 5 palavras por trecho**; troca a cada ~1,5–2,2 s (acompanha o tempo falado, não palavra a palavra).
- Fonte: sans semibold (Inter/SF Pro Text 600), tamanho **≈ 2,7 % da largura** (≈ 29 px em 1080), caixa mista, sem caixa de fundo, sombra suave `0 1 6 rgba(0,0,0,.5)`.
- Destaque: **a palavra-chave do trecho em amarelo `#E8D02A`** (1 por trecho, às vezes 2): ex. "mais", "cone", "stall", "50%". Resto branco `#FBFBFB`. Palavras seguintes não ficam cinza (diferente do 97/98).
- Em fundo de céu claro (0–28 s) o branco perde contraste: o vídeo resolve com sombra e fundo de nuvem azulado; ao recriar, adicionar gradiente `rgba(0,0,0,.35)` no rodapé (0→15 % da altura).

## Movimento / easing
- Cone móvel: translação 66 cm em 4 s `easeInOutCubic`, acompanhado do rótulo "O CONE RECUA".
- Pás: rotação contínua (~0,5 rev/s) com motion-blur radial; no "stall" cor vai de prata → vermelho em 0,4 s com tremor de 2 px.
- Ondas de choque: surgem por **scale-in 0,95→1 + alpha 0→0,35 em 0,5 s**; setas de fluxo em dashes que andam 6 px/frame.
- Pílulas/linhas: ver acima; tudo sobe com ease-out 0,2–0,3 s, nunca bounce.

## Áudio
- 0–3 s: −17,1 dB média / −1,7 dB pico (voz já no frame 0, sem silêncio) — **medido, não ouvido**. Total −18,2 dB. Música/ambiência de fundo: **não ouvida**; esperado trilha cinematográfica grave baixa (−28 dB). SFX presumíveis: whoosh nas passagens de câmera, "stamp" suave nas pílulas, estrondo no stall. Registrar com `sonoplasta`.

## Gancho e retenção
- **Motor**: **B** (número chocante: 3.500 km/h, motor "derrete") + **A** (crença quebrada: "o único motivo pelo qual não explode é esse cone") + **D** (mistério com dono: qual é o truque).
- Esqueleto do roteiro (não a frase): (1) afirmação impossível com número ("[objeto] deveria falhar em segundos"); (2) a única razão que impede → peça-herói apontada; (3) contexto com 2 números (velocidade, altitude); (4) problema A (calor) + problema B maior (a física); (5) o que acontece se falhar (quebra → derrete); (6) "para resolver, engenheiros criaram" → solução móvel; (7) como funciona em 3 passos (recua, prende ondas, freia o ar); (8) detalhes extras (desvio, pós-queimador); (9) resultado com número que surpreende ("mais de 50 % do empuxo vem de..."). Fecha sem CTA, com a frase-número final → loop para a abertura.
- Convite: nenhum CTA de seguir/comentar. Retenção por **1 fato novo a cada ~3 s** + câmera sempre em movimento.

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: três caminhos, do mais viável ao mais caro — (a) **Remotion + react-three-fiber/three.js** com PBR (`MeshPhysicalMaterial`, `clearcoat`), HDRI de estúdio, `@react-three/postprocessing` (Bloom, DepthOfField, Vignette). Cenas de 6–12 s, câmera animada por keyframes (`useCurrentFrame`). (b) **Blender Eevee** (GTX 750 4 GB: 720×1280, ~1–3 s/frame; 30 s = ~900 frames ≈ 30–45 min), renderizar PNG sequence e montar no Remotion com legenda/pílulas em código. (c) Gerador de IA de vídeo (Runway/Kling/Veo) só para o céu e planos hero; rótulos/legendas sempre em código.
2. **Objeto próprio**: dongle/pendrive/engrenagem de instalador X-GO em corte, com "peça-herói" (um cone/chip) e fluxo (anéis/dashes) no lugar do ar. Mantenha a lógica "3 salas": **céu/contexto claro → estúdio escuro de corte → volta ao contexto**.
3. **Parâmetros**: fundo `#0D1115` com vinheta 40 %; key softbox 5600 K 3× intensidade; rim `#BFD4FF` 1,5×; metal `rough 0.3 metal 1`; fluxo ciano `#4093AB` alpha 0,35; calor `#E9BC4E`→`#E33E38`.
4. **Câmera**: 1 movimento por cena (dolly 8 % ou órbita 30°) em 3 s, zoom macro 8× entre planos; 7 cortes por 100 s; nunca shake.
5. **Rótulos em código** (SVG/HTML sobre o canvas): pílula mono + bolinha (amarelo/vermelho/azul), linha de chamada 1 px com anel, draw-on 0,3 s.
6. **Legenda**: Whisper com tempo → trechos de ≤5 palavras, y 89 %, sans 600 ~30 px (1080), 1 palavra amarela `#E8D02A` por trecho.
7. **Áudio**: voz −16 dB, trilha −28 dB, whoosh nas voadas, stamp suave nas pílulas, hit grave nos 7 cortes.
