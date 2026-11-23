# DNA 80 · Pixel-art em pontos (halftone) · resgate de helicóptero na tempestade

> Estudo, não cópia: recrie a gramática (monocromo + 1 acento vermelho, halftone, legenda mono mínima), nunca a cena/arte do jogo. Selo do autor omitido. Arquivos: `frame.jpg`, `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 0,8 s), `_tecnico.txt`.

## Ficha
- 19,7 s · 720×1280 (9:16) · 30 fps · H.264 ~4,9 Mbps · AAC
- **0 cortes duros**: um único plano contínuo (cena de jogo indie em pixel art) com câmera que desliza. Descrição original: nível dramático de tempestade do "novo jogo" do autor (inglês, hashtags indiegame/pixelart).
- Sem fala (transcrição vazia; "en 0,36" = ruído). Só trilha/ambiente.

## Paleta (medida no frame de 8 s; 94 % do quadro é fundo)
- Fundo preto quente `#080608` (≈94 % da área); nuvens em halftone `#433E41` / `#5B5859`
- Linhas de vento, chuva e crista do morro: cinza `#827E81` … `#8E8C8D`; brilho máximo `#E9E6E0` (creme-branco: helicóptero, crista pontilhada, legenda)
- **Acento único vermelho** (≈ `#C8202A`; luz do helicóptero a partir de 7,8 s + figuras/destroços 8–11 s e 15–17 s). Menos de 1 % dos pixels: é o ponto de olhar.
- Regra: 3 níveis de cinza + creme + 1 vermelho. Nenhuma cor fria nem saturada.

## Tipografia / legenda
- Uma única legenda fixa o vídeo todo: `absolute cinema` (comentário meme; recrie com 2–3 palavras suas)
- Fonte **monoespaçada serifada tipo Courier New Bold**, branca `#F2F2F2`, ~35 px (≈2,7 % da altura; ≈21 px por caractere → largura ≈ 44 % da tela), sem caixa, sem sombra forte
- Centralizada em X, centro em y≈880 (≈68,8 % da altura), no terço inferior vazio; não pisca nem anima.

## Layout (% da tela)
- Tela cheia, sem moldura, sem HUD, sem barra de progresso
- Helicóptero na faixa y 25–40 %, **quase fixo no centro** (a câmera o segue); morro/crista em y 55–90 %, que rola; terço inferior (y>70 %) preto quase vazio onde mora a legenda
- Camadas de paralaxe: céu/nuvens (y 0–35 %) em halftone; faixa de neblina no meio; terreno preto com crista branca pontilhada em primeiro plano

## Estética: como o pontilhado é feito
- Pixel art com **dithering ordenado/halftone**: pontos de ~2 px em grade de ~4 px; cinza vira densidade de pontos, nunca gradiente suave. Crista do morro = fileira de pontos brancos maiores (3 px).
- Vento: traços de 1–2 px, cinza médio, arcos longos e elipses concêntricas (anéis do tornado: 8–12 empilhados, semi-eixo 60–180 px, achatados ~1:5)
- Chuva: riscas verticais curtas (10–40 px, 1 px, cinza claro), ~20–30 px/frame, inclinação ~5°, ~40 visíveis por quadro
- Tornado: coluna de poeira cinza `#5B5859` em halftone denso, ~25 % da largura, ondulando; anéis giram em sentidos alternados

## Estrutura de tempo (plano único)
- 0,0–1,5 s: helicóptero em hover sobre uma crista; 3 bonecos de palito na crista (esquerda/baixo). Chuva e nuvens já em movimento no frame 0.
- 1,5–5,0 s: cabo desce até os bonecos (resgate por guincho); a crista sobe ao centro; cabo balança.
- 5,0–7,0 s: câmera recua/sobe; **tornado aparece** atrás (coluna clara em 6,2 s). O perigo entra sem corte.
- 7,0–11,0 s: pico: ~10 anéis de vento em volta do helicóptero; **vermelho acende** (7,8 s); figuras vermelhas voando (8,6–11,1 s).
- 11,0–14,5 s: tempestade cede; helicóptero estabiliza; bonecos reaparecem no morro (12,7 e 13,5 s).
- 14,5–17,0 s: câmera cai ao morro: silhueta/destroços vermelhos pequenos na crista (15,2–16,8 s); tornado volta no canto (16,8 s).
- 17,0–19,7 s: câmera desce até crista vazia sobre preto; últimos 2 s quase só preto → **final aberto / loop**.

## Movimento e câmera
- Câmera 2D, deslocamento vertical ≈ +300 px em 20 s com ease-in-out; sem zoom
- Paralaxe: céu 0,2×, neblina 0,5×, terreno 1,0×, chuva 1,6×
- Helicóptero: balanço ±3 px, rotação ±2°, rotor = linha horizontal oscilando; cabo = pêndulo de 2 segmentos
- Legenda estática (sem easing)

## Áudio
- 0–3 s: média −15,4 dB, pico −1,7 dB, sem silêncio inicial (volume pleno desde o frame 0). Total −16,3 / −1,1 dB.
- O que se ouve: não verificado por escuta; pelos números, camada contínua (provável chuva/vento/rotor + trilha tensa grave) sem voz. Sem picos de SFX isolados acima de −1 dB.

## Gancho e retenção
- **Motor**: nenhum de A–E. Mais perto de **F (estranheza visual)** + curiosidade "o resgate funciona?". **Padrão novo para avisar o roteirista: "G · micro-história sem fala"** (pergunta narrativa respondida só no fim, final aberto que pede revisão/loop).
- Retenção: (1) estética inconfundível (halftone preto) faz o dedo parar; (2) micro-suspense contínuo (cabo desce → tornado → vermelho); (3) final quase vazio convida a rever; (4) legenda irônica convida a comentar.
- Convite usado: nenhum explícito (sem CTA); comentários sobre o jogo.

## Como recriar sem copiar (Remotion/canvas)
1. Canvas 720×1280, fundo `#080608`. Renderize em 180×320 e escale 4× com `image-rendering: pixelated`, ou aplique shader halftone em 1280.
2. Halftone: por célula 4×4, raio = `brilho(0..1)×2` px, cor `#E9E6E0`, limiar com matriz de Bayer 4×4.
3. Camadas: `ceu` (ruído suave, 2–3 faixas), `chuva` (riscas, 25 px/frame), `morro` (spline com pontos brancos), `sujeito` (sprite 1-bit creme/cinza/vermelho), `vento` (elipses stroke 1,5 px cinza, rotação por anel).
4. Câmera: `translateY(t) = -300·easeInOut(t/19.7)`, com os fatores de paralaxe acima.
5. Vermelho só em 1–2 objetos pequenos, a partir de 35–40 % do tempo; nunca fundo vermelho.
6. Legenda: Courier New Bold 35 px, `#F2F2F2`, `textAlign:center`, centro a 68,8 % da altura.
7. Áudio: ambiente de chuva/vento + drone grave, −16 dB médio, pico ≤ −1 dB, golpe grave na entrada do perigo. Duração 15–20 s, final em quase-preto para loop.
8. Adaptação X-GO: helicóptero = "instalador" (ícone 1-bit) descendo ao "projeto GitHub" no morro; vermelho = bug/erro evitado.
