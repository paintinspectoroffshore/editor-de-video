# DNA 94 · Partículas: galáxia + linha do tempo com "janela" 3D (sem legenda, sem cortes)

> Estudo, não cópia. Nenhum selo do autor visível. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 2,1 s), `transcricao.txt` (inglês, ~110 palavras), `_tecnico.txt`. Cores medidas em frames (PIL).
> Estética: **simulação científica estilo "visualizador de dados"** sobre preto puro. Os objetos 3D de apoio (fish, dinossauro) são **low-poly toon**, de propósito, para não competir com a galáxia.

## Ficha
- 49,5 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −16,9 dB média / −0,8 dB pico; total −17,4 / −0,8 (medido, **não ouvido**)
- **Zero cortes duros** (plano-sequência de 49,5 s: câmera muda por movimento). **Sem legenda e sem texto na tela** (só voz); a informação é carregada pelo desenho.
- Voz inglesa masculina ~2,2 palavras/s, tom de documentário ("The first, about two galactic laps ago.").
- Descrição: título + 1 parágrafo + 8 hashtags de ciência (≥5 → regra do projeto manda ≤5).

## Estrutura temporal (a repetição é o roteiro)
- 0–3 s **Plano de abertura**: sistema solar em escala (sol laranja, planetas com órbitas vermelhas/azuis) com buraco negro/disco de acreção ao fundo no topo; câmera recua (dolly-out ~3 s).
- 3–5,6 s Galáxia espiral inteira; a trilha de **órbita do Sol** (linha colorida) é desenhada em volta (arco amarelo→verde→laranja).
- **5 extinções** = 5 blocos de ~8 s, mesmo padrão em cada:
  1. 5,6–15,9 s: ice age → "mar baixou" (inset: **Terra com calota branca**, depois trilobita em disco azul-claro).
  2. 15,9–24,4 s: oceano sem oxigênio (inset: **baleia/peixe azul** → às 19,6 s o peixe vira **confete** de partículas = extinção → vazio → 23,7 s inset de **esfera manchada azul/laranja**).
  3. 24,4–32,9 s: vulcões (inset: **esfera vermelha com fogo** 25,8 s; grade de anéis 27,9 s; dispersão 29,9 s) = Grande Morte.
  4. 32,9–41,6 s: Terra com erupções (34,1 s) → partículas esparsas (36,1 s) → **dinossauro amarelo** sobre disco laranja (38,2 s).
  5. 41,6–47 s: asteroide (inset: **dino vermelho com faíscas** douradas 42,3 s) → **ave azul** voando (44,4 s) → vazio 46,5 s.
- 47–49,5 s Fecho: **Terra azul-verde limpa** (48,5 s) no inset: "a vida sobreviveu, o mundo nunca foi o mesmo".
- Ritmo: inset aparece ~1 s após a fala, dura ~4 s, desfaz-se em partículas ("extinção") e o ciclo recomeça. 1 ideia a cada ~2 s.

## Composição (em % da tela)
- **Galáxia**: ocupa y **47–92 %** (elipse inclinada ~35° do plano da tela, largura 95–100 % da tela, cortada nas laterais); centro (núcleo) em x 50 %, y ≈ 62–70 %.
- **Inset 3D (janela de cena)**: y **12,5–35 %**, centro x 50 %, tamanho ~38 % da largura; objeto flutua sem moldura; abaixo dele, **linha pontilhada fina** (cinza 50 %, 1 px) desce até o **marcador do Sol** na galáxia (elipse branca com ponto). Liga "evento no tempo" a "posição na galáxia" — é a ideia central.
- Faixa 35–47 % = vazio preto de respiro (não se coloca nada).
- Sem HUD, sem barra de progresso, sem texto.

## Paleta (medida)
- Fundo: `#000000` (57 % do frame) com bordas `#010001`; nada de gradiente.
- **Núcleo galáctico**: laranja-branco `#FFC866` com centro quase branco `#FFFFEC` e buraco preto (disco de acreção); halo quente `#6F4E3E` / `#362420` (nuvem de poeira); **faixa de poeira laranja** `#E8964A` seguindo um braço.
- **Estrelas dos braços**: pontos brancos/rosas/azuis pálidos `#E8D6E0`, `#A8B8E8`, `#F4B6C8`, 1–2 px (≈ 55 % brancos, 25 % rosa, 20 % azul).
- **Órbitas do Sol** (linhas 1,5 px, glow 3 px): `#4F77FF` azul, `#35D0A0` verde, `#F4CD46` amarelo, `#FF7A3C` laranja, `#E0405A` vermelho; sobrepõem-se para mostrar "voltas".
- **Marcadores**: elipses brancas `#FFFFFF` 1 px (Sol/estrelas vizinhas), com ponto central.
- Insets: Terra `#2D8CD0` oceano + `#6BB04A` terra + `#F5F7FA` gelo; dino amarelo `#E0C840`, disco laranja `#E8761A`; baleia `#2E6FD8`; fogo `#FF8A1A`.

## Algoritmo de partículas (reproduzível, three.js/r3f)
- **Galáxia** (~**60 000** pontos, `THREE.Points` + `ShaderMaterial`, tamanho 1–2,2 px, `sizeAttenuation`, blending **aditivo**, `depthWrite:false`):
  - 2 braços log-espirais: `θ = k·ln(r) + φ_braço`, `k≈2,2`, `r ∈ [0,12 ; 1,0]`, 2 braços defasados 180°, **espalhamento gaussiano** σ = 0,03–0,07 (cresce com r) em θ e r para dar aspecto "granulado".
  - Núcleo/bojo: 12 000 pontos com `r ~ |N(0;0,08)|`, cor laranja `#FFC866` → branco no centro, tamanho 2,5 px; disco de acreção = anel `r 0,03–0,05` aditivo + **disco preto** (esfera de raio 0,02) no centro.
  - Espessura vertical: `z ~ N(0; 0,02)` no disco, `0,07` no bojo.
  - Poeira: 6 000 pontos laranja `#E8964A` alpha 0,35 num braço (+10 % de largura), tamanho 3 px, formando a "mancha" (visto de 9 s a 48 s).
  - Rotação: **diferencial** (ω ∝ 1/√r), 0,02 rev/s no externo; câmera inclina ±5° (de 35° para 30°) em ~40 s.
- **Órbita do Sol**: curva Catmull-Rom com 400 pontos, `Line2` com largura 1,5 px; rastro mostrando 2–3 "voltas" que se desencontram (precessão) — cada volta = 1 cor.
- **Inset**: renderizar 2ª cena three.js em `WebGLRenderTarget` 256×300 (fundo transparente) e compor no topo; objeto gira 0,15 rev/s; **desintegração**: dividir malha em ~600 fragmentos/pontos que viram partículas com `velocity` aleatória 0,3–1,0 u/s e alpha 1→0 em 1,2 s.
- **Linha pontilhada**: `LineDashedMaterial`, dash 3 px / gap 4 px, alpha 0,5, do inset ao Sol (atualizada por frame).

## Câmera / movimento
- 0–3 s: dolly-out de ~8× (sistema solar → galáxia) com ease-out cúbico; depois câmera quase fixa, **órbita lenta de 8° em 40 s** e **zoom de 2 %** nas viradas de era. Rotação da galáxia e do Sol são o único "movimento forte".
- Troca de inset: crossfade 0,3 s (alpha) + escala 0,92→1; o anterior se dissolve em partículas.

## Áudio
- 0–3 s: −16,9 dB média / −0,8 dB pico (voz presente no frame 0,1 s) — **medido, não ouvido**. Esperado: trilha espacial suave (pad grave) sob a narração; SFX presumíveis: "swell" na entrada de cada extinção, estalo/granulado ao desintegrar. **Não ouvido**; delegar a `sonoplasta`.

## Gancho e retenção
- **Motor**: **B** (número que não cabe: "cinco extinções em duas voltas na galáxia", escala em voltas galácticas) + **A** leve (reenquadra "história da Terra" como "história da galáxia"). Gancho fica em 0–5,6 s com número + imagem de escala.
- **Retenção**: padrão previsível de 5 repetições com variação visual (cada inset diferente) — o espectador "espera" o próximo.
- Convite: nenhum CTA; frase final **moral** ("a vida sobreviveu, mas o mundo nunca mais foi o mesmo").
- Esqueleto do roteiro (não a frase): `[afirmação de escala] → [bloco ×5: ordinal + quando (em voltas) + o que ocorreu em 1–2 frases] → [fecho moral de 2 frases]`. Ideal para ranking/lista cronológica com números fixos.

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: **Remotion + react-three-fiber** (Points + shader aditivo). 60 000 pontos rodam fácil na GTX 750; render a 720×1280 ~0,3 s/frame.
2. **Conceito X-GO**: "linha do tempo do projeto no GitHub" ou "versões de um app" como **galáxia de commits** (pontos = commits, braços = contribuidores, o "Sol" = release atual); inset no topo = **ícone 3D** do projeto naquela versão.
3. **Sem legenda?** Preferível **adicionar** legenda curta no rodapé (y 85 %) para retenção; este vídeo funciona sem, mas é exceção (voz clara + imagem simples).
4. **Parâmetros**: fundo `#000`, bloom 0,5, partículas 1–2 px, pontilhado 3/4 px alpha 0,5, inset 38 % de largura em y 12–35 %, 5 blocos × 8 s.
5. **Áudio**: voz −16 dB, trilha espacial −28 dB, swell nos 5 pontos de virada.
