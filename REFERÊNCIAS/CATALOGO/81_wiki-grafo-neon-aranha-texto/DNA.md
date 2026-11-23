# DNA 81 · Wiki escura + grafo neon "aranha" que caminha pelo texto

> Estudo, não cópia. O original é anúncio de lançamento de coleção digital cuja marca omito. Recrie só a gramática. Arquivos: `quadros.jpg`, `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 1,1 s), `_tecnico.txt`.

## Ficha
- 26,9 s · 720×1280 · 30 fps · H.264 ~2,1 Mbps · AAC
- **0 cortes duros** (render contínuo; a "cena" muda por rolagem do artigo e por o rastreador pular de trecho)
- Sem fala (transcrição vazia, só música). Descrição: anúncio de lançamento de "crawlers" (bichos rastejadores), link na bio, hora marcada.

## Conceito visual
Página de enciclopédia **fictícia, estilo wiki, em modo escuro** (artigo + infobox) lida por um **rastreador-bicho desenhado em grafo**: esqueleto de nós quadrados ligados por linhas, com "pernas" que esticam até palavras. Palavra tocada ganha **marca-texto** (caixa amarela/verde), palavra já lida esmaece, etiquetas flutuantes giram em volta. Metáfora: "o bicho que lê a internet".

## Paleta (medida no frame de 15 s; 94 % é preto)
- Fundo `#020104`; texto do artigo branco `#E8E8EC`; texto esmaecido (já lido) `#615B5E`; texto ainda neutro `#A39AA0`
- Links do wiki salmão `#E06A6A` / `#C95050`; logotipo e "Further reading" roxo `#8A4CD0`
- Marca-texto: amarelo `#F0F070` / `#D0D050` (borda 1 px + preenchimento ~25 %), verdes `#90B030`, `#509010`, `#B0D010`
- Grafo muda de cor por fase: vermelho-laranja `#E8502A` (0–4 s) → verde-limão `#9BE02A` (5–8 s) → azul `#3A5CF0` + violeta `#7A4CF0` (8–20 s) → amarelo-limão + ciano `#2AD8E0` + magenta `#E040A0` + verde neon `#50F020` (20–27 s)
- Tags flutuantes: caixas roxas `#6A3CD0`, azuis `#3060F0`, rosa `#E02890`; texto branco 8–10 px

## Tipografia
- Corpo: sans neutra (Arial/Helvetica) ~16 px no quadro de 720 (≈1,25 % da altura), entrelinha 23–24 px, branco; títulos de seção bold ~20 px
- Infobox à direita, x 65–97 %: título itálico salmão, tabela de 2 colunas, borda 1 px cinza
- Tags do grafo: sans/mono 9–11 px em caixas rotacionadas ±40°
- Sem legenda do narrador (não há fala)

## Layout (% da tela)
- Início: conteúdo só entre y≈20 % e y≈80 % (barras pretas ~21 % em cima e embaixo); depois a página sobe e usa 0–100 %
- Coluna do artigo x 3–62 %; infobox x 65–97 %
- Grafo-rastreador: 25–35 % da largura × ~25 % da altura, em y 35–70 %, sempre sobre o texto
- Sem HUD, sem barra de progresso

## Estrutura de tempo
- 0,0–1,7 s: cartão quase vazio (cabeçalho + título + caixa de mídia vazia); **aranha vermelha em contorno** nasce no meio (0,6 s)
- 1,7–4,5 s: rola até "Further reading"; aranha caminha; **marca-texto amarelo** nos identificadores das referências
- 5,0–8,0 s: outro artigo; **centopeia verde** (corpo de ~12 nós quadrados amarelos + ~24 pernas verdes) anda sobre o texto; aparece ilustração técnica no infobox
- 8,4–13,5 s: nova seção; criatura azul/violeta, mais tags; palavras alcançadas brilham azul
- 14,0–20,0 s: centopeia amarelo/azul em arco "C" sobre "Fossil history" e lista numerada; rótulo vertical aparece à esquerda
- 20,7–26,9 s: **forma final multicolorida neon** (rosa/verde/ciano) com 20+ tags girando; o texto vira fragmentos/embaralha = clímax; corte seco no fim sem CTA falado (horário e link vão na legenda do post)
- Ritmo: nova "criatura/cor" a cada ~5–6 s = 5 gerações.

## Movimento e easing
- Rolagem vertical ≈140 px/s com ease-in-out entre paradas de 1–2 s
- Nós: mola (rigidez 0,2, amortecimento 0,85); pernas em IK de 2 segmentos até a palavra-alvo; passo a cada ~0,5 s
- Marca-texto: `scaleX 0→1` em 6 frames; palavra lida: branco→cinza em 8 frames
- Tags: órbita de 10–20 px, rotação ~10°/s, opacidade 0,6–1

## Áudio
- 0–3 s: média −20,9 dB, pico −5,3 dB, **silêncio de 0,2 s em 2,35–2,56 s**; total −16,9 / −2,2 dB (sobe ao longo do vídeo). Sem voz.
- Não verificado por escuta; pelos números é música eletrônica/ambient crescente. Nenhum SFX medido.

## Gancho e retenção
- Motor: **D (mistério com dono)** fraco + padrão novo a avisar o roteirista: **G "processo hipnótico sem fala"** (pergunta implícita: que bicho é esse e o que lê?).
- Convite: "link na bio" + horário de lançamento (CTA de produto, não de seguir).
- Retenção: contraste preto + neon; texto legível e ao mesmo tempo ilegível (força pausar); troca de cor/forma a cada ~5 s; clímax nos 6 s finais.

## Como recriar sem copiar (Remotion/HTML + canvas)
1. Página HTML escura (`#020104`, texto `#E8E8EC`, 16 px/1,5) com artigo próprio (ex.: README de um projeto GitHub em formato wiki) + infobox à direita.
2. Rolagem: `translateY` por keyframes, 1,5 s de pausa por bloco, ease-in-out.
3. Rastreador: 12–40 nós (quadrado 10 px, stroke da cor da fase, fill alfa 0,25) em cadeia; pernas = linhas 1 px até 2 palavras-alvo, ponta com círculo 3 px.
4. Palavras em `<span>`; ao alcançar → classe `hit` (borda 1 px amarela + fundo `#F0F07040`); depois classe `read` (`#615B5E`).
5. 20 tags flutuantes 9 px, rotação aleatória, cores rotativas.
6. 5 fases de cor com crossfade de 0,3 s.
7. Áudio: ambient eletrônico −17 dB médio, 0,2 s de silêncio em 2,3 s, sweep ascendente em ~20 s, sem voz.
8. Adaptação X-GO: rastreador = agente que lê o README e destaca comandos; palavra-clímax destacada = "instalar".
