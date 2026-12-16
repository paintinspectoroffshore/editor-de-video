# Cardápio do estilo Observação (ref. 83 · `src/observacao/VideoObservacao.tsx`)

Formato no ROTEIRO.md: cabeçalho `estilo: Observacao` (+ `serie:` `perfil:` `destaques:` `voz:` `trilha:`; `formato: yt` → composição `ObservacaoYt` 16:9), falas `N. texto`, blocos `→ tipo k=v k="texto" k=[json] k={json} @palavra | outro_tipo …`, opções da cena `⚙ fundo=mural legenda=topo transicao=preto`. Depois: `produzir.py montar <slug>` (valida tipos/props/âncoras direto do .tsx).
Todo bloco: `x y` = CENTRO em px no quadro 1080×1920 (o código escala para o formato lido em `useVideoConfig()`), `z em ate rot tam`, `yt:{x,y,tam}` sobrepõe só no 16:9. Âncora `@palavra` / `@palavra+0.3` vale em `em`, `ate`, `*Em` e `em` de sub-itens; número = segundos na cena.
Todo número falado vai na tela com `fonte`. Escudos são genéricos (cores + sigla): nunca marca/logo real de clube ou casa de aposta.

## Topo
- `composicao`: `Observacao` (9:16) | `ObservacaoYt` (16:9) · `serie`: "OBSERVAÇÃO Nº 01" (padrão; nunca nome de produto) (HUD e cartão final) · `perfil`: "@well.free" · `destaques`: palavras vermelhas na legenda (números já saem vermelhos)
- Cena: `fundo`: `mesa` (feltro verde + madeira + abajur de banqueiro, padrão) | `mural` (cortiça, fichas de jogo desfocadas, bandeirinha de escanteio) | `mural-vazio` (cortiça com marcas de fita e furos) | `preto` | **vídeo vivo** `fundo={"video":"stock/9585.mp4","escuro":0.55,"pb":false,"inicio":0,"vel":1,"foco":50,"desfoque":0}` ou `{"videos":["stock/a.mp4","stock/b.mp4"],"troca":2.5,…}` (mudo, cover em qualquer proporção; `troca` = corte seco a cada N s em ciclo, com 1 vídeo repete o trecho se o clipe for curto; `inicio` número ou 1 por vídeo; `foco` 0–100 = posição horizontal; vinheta, grão e HUD por cima; blocos sobre o vídeo) · `legenda`: base|topo|nao · `transicao`: corte (padrão, seco) | preto (fade 0,2 s)

## Blocos (`tipo: props` — o que faz) · posição padrão
- `monitor: src legendaAmarela proporcao("16:9"|"4:3"|"9:16") w encaixe(cover|contain) inicio(s) rotulo fonte painel{titulo canal itens[{nome valor destaque}] sufixo casas nota fonte}` — monitor de sala de análise (CRT fino, liga como CRT); `src` .mp4 (gravação do app, muda) ou imagem em `assets/`; sem `src` mostra o painel com barras que crescem e números que contam · (540,720)
- `polaroid: foto | ficha{liga casa fora placar data probs[1,X,2] casas cores[[c1,c2],[c1,c2]]} legenda pino(false)` — cai de cima com balanço e pino vermelho; `ficha` = cartão de jogo com 2 escudos genéricos e barras 1·X·2 · (540,760)
- `etiqueta: texto cor corpo cursor` — fita bege, máquina de escrever, "carimba" 1,1→1 · (540,1180)
- `postit: texto cor corpo w` — post-it amarelo manuscrito (Caveat), use `rot` −4…+5 · (760,1060)
- `lista: titulo sub itens[{t em}] w sublinhado(false)` — folha pautada, itens à máquina com cursor ▌, caneta vermelha sublinha cada item · (540,820)
- `papel: print | revista titulo autores linhas[] marca(índice marca-texto) lupa(false) circulo{x y w h em} carimbo carimboEm w h` — artigo/nota técnica; lupa com zoom real percorre; círculo vermelho à mão (coords no papel); carimbo · (540,820)
- `recorte: img fonte(crédito pequeno) w(820) rot circulo{x y w h em} marca{x y w h em} lupa(false) h(só p/ lupa)` — manchete/print como recorte de jornal: borda serrilhada, 2 fitas, sombra, crédito "FONTE: …" à máquina; cai com leve giro; altura = proporção da imagem; `circulo` caneta vermelha, `marca` marca-texto amarelo que varre (coords em px do recorte, largura `w`) · (540,760)
- `linha: a{x y} b{x y} curva(0.12) duracao pinos(false)` — barbante vermelho ligando provas (coords do quadro 1080×1920)
- `numero: valor prefixo sufixo casas rotulo fonte cor("verde") corpo contar(frames)` — número gigante Montserrat 900 contando, rótulo vermelho, pílula da fonte · (540,780)
- `mascote: pose(frente|celular|pensando)` — terno escuro + cabeça de bola facetada (icosaedro truncado de cristal, gira) com olhos orbitando · (540,980)
- `carimbo: texto cor("verde"|hex) inclinacao corpo` — carimbo com textura, bate 1,7→1 · (540,900)
- `seguir: nome perfil posts seguidores seguindo bio titulo selo circuloEm cliqueEm` — "OBSERVAÇÃO Nº NN · ENCERRADA" + cartão de perfil, seguidores circulados à caneta, botão Seguir→Seguindo ✓, selo verde · (540,860). **Números reais do perfil** (não invente).

## Sons automáticos (sfx/)
polaroid/papel/recorte whoosh · etiqueta click ×2 · postit/seguir pop · carimbo carimbo · numero tick · monitor click (liga) · lista click por item · seguir click no clique. Corte de cena é seco (sem whoosh).

## Mídia e dicas
- Gravação do app: `04-Projetos/<slug>/assets/app/tela.mp4` → `monitor src="app/tela.mp4"` (hardlink, nunca cópia). Áudio da gravação sai mudo.
- Layout seguro 9:16: blocos entre y 180–1250; legenda em y≈69% (1325). 16:9: o mesmo roteiro funciona; ajuste o que encavalar com `yt:{x,y,tam}`.
- Prévia sem voz: projeto temporário com `audio/narracao.words.json` sintético (tempos por palavra) → `produzir.py previa`. Exemplo: `04-Projetos/23-11-2026_real-bet/roteiro-teste.json`.
