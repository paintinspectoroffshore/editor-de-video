---
name: joao
description: JOÃO · vlog de treino HORIZONTAL 16:9 recriado de referência (ref. @joaovsun "back day", Reel DgwBLpFv_jn) com clipes reais cortados na batida da música, título atrás da pessoa ("back day" sans bold + serif itálica), rótulo de uma palavra + emoji por exercício e fala final "seja bem-vindo(a)". Use quando pedirem "igual ao back day", "vlog de treino horizontal", "recriar vídeo do joaovsun", "joao", ou para mudar cena, legenda, música, cor ou cortes do vídeo backday-recriado.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# JOÃO · vlog de treino 16:9 (motor `00-Sistema/01-Bin/joao.py`)

Antes: skill `fluxo-trabalho`. **Não leia o `joao.py` inteiro**: o `--help` e esta página bastam.
Projeto modelo: `04-Projetos/11-12-2026_backday-recriado/` (tudo do vídeo está no `projeto.json`). Vídeo pronto: `saida/backday-recriado.mp4`.
DNA da referência: `02-Referencias/04-Colecoes/07-Joao-Backday/DNA.md` (+ `BIBLIOTECA/`, `mosaico.jpg`, `ref.mp4`).

## 1. Mudar algo no vídeo que já existe (o caso mais comum, ~1 min)
Edite só o `projeto.json` e rode `python -I 00-Sistema/01-Bin/joao.py render backday-recriado`. O cache refaz só o que mudou.
| Quero mudar | Campo do `projeto.json` |
|---|---|
| texto de uma legenda/rótulo/título | `camadas.<nome>` (HTML; fontes `S` sans 800, `S6` sans 600, `R` serif itálica; posição em px do quadro 1920×1080) |
| qual cena entra em cada plano | `planos[i].src` (arquivo em `clipes/`) e `planos[i].t` (segundo do clipe onde o plano começa) |
| enquadramento do recorte 16:9 | `planos[i].cy` (0 = topo, 1 = base do vertical), `cx`, `zoom` (>1 = mais perto) |
| qual rótulo aparece no plano | `planos[i].rotulo` = nome de uma camada (`costas`, `biceps`, `cardio`, `fim`) ou `null` |
| tempos de corte | `cortes` (n.º de planos + 1 valores; 1º = 0, último = `total`). Mudou a música? rode `cortes` (§3 passo 3) |
| música | `audio` (arquivo em `clipes/`; o áudio entra inteiro do 0 até `total`) |
| cor | `cor` (filtro ffmpeg; hoje: eq gamma 0.80 + colorbalance quente + vignette). Alvo de luz ≈ referência (±12) |
| tremor | `estabilizar` (deshake; deixa o render ~3× mais lento) |
| título atrás da pessoa | `titulo` (`plano`, camada `atras` e `frente`, fades em s). Remova o bloco para não usar |
Ver antes de renderizar: `recortes <slug>` (enquadramento de cada plano em vermelho) e `textos <slug>` (só os PNG das camadas, segundos).
Prévia rápida: `render <slug> --rapido` (sem estabilização). Final: sem `--rapido`.

## 2. Comandos
```
python -I 00-Sistema/01-Bin/joao.py novo <slug> [--de backday-recriado]   # pasta nova com o projeto.json do modelo
python -I 00-Sistema/01-Bin/joao.py baixar <slug> <id|url> ...            # Reels → clipes/ (4 em paralelo)
python -I 00-Sistema/01-Bin/joao.py cortes <video.mp4>                     # cortes + total + BPM da referência
python -I 00-Sistema/01-Bin/joao.py folha <slug> [clipe ...]               # previa/_CLIPES.jpg: 1 quadro/s, número = segundo
python -I 00-Sistema/01-Bin/joao.py recortes <slug>                        # previa/_RECORTES.jpg
python -I 00-Sistema/01-Bin/joao.py render <slug> [--rapido]               # saida/<slug>.mp4 + previa/_MOSAICO.jpg + CHECAGEM
python -I 00-Sistema/01-Bin/joao.py conferir <slug>                        # cortes no quadro + luz × referência
```

## 3. Recriar do zero (o passo a passo exato que fez o backday-recriado)
1. **Baixar e dissecar a referência**: `yt-dlp -o ref.mp4 <url>` → `dissecar.py ref.mp4 02-Referencias/02-Catalogo/_NOME` (DNA, cenas, paleta). Ler 1 mosaico, não quadro a quadro.
2. **Mapa de planos**: 1 quadro no meio de cada plano (`ffmpeg -ss t ... -frames:v 1`, tile 4×4). Anotar: o que é cada plano, qual rótulo aparece e de quando a quando, posição e tamanho dos textos (medir sobrepondo a camada em azul translúcido sobre o quadro da referência, `colorchannelmixer=rr=0:gg=0:bb=1:aa=0.6`).
3. **Cortes e batida**: `joao.py cortes ref.mp4` → cola `cortes` e `total`. A referência corta a cada ~1,15 s (2,5 batidas a 129 BPM) e às vezes em 1 batida (0,46 s). Usando o mesmo áudio, os cortes já ficam sincronizados.
4. **Achar clipes** (perfil do Instagram): Instagram sem login mostra só 12 → usar o **Claude in Chrome logado**. Na aba `/<perfil>/reels/`, colete id + capa rolando a página (JS em segundo plano: `window.__t=new Map()`; laço de `scrollBy(0,700)` + guardar `a[href*="/reel/"]` → `img.src`; checar `window.__t.size` a cada 40 s; o perfil tinha 373 reels). Monte uma folha das capas **dentro da própria página** (div fixa com `<img>` 72×128 + número) e tire 1 print: escolha pelas capas os de academia.
5. **Filtrar sem texto**: `baixar` os candidatos → `folha` → descarte quem tem texto queimado em qualquer quadro (dos 28 candidatos, só 2 serviram: `DfvK0Kuyr82` Hyrox e `DeIfp7yx5Zm` rosca).
6. **Montar `planos`**: para cada plano da referência, o trecho do clipe com a mesma função (selfie → rosto; costas → close nas costas/remada; bíceps → rosca; cardio → esteira/bike; fim → rosto falando). `t` vem da folha (número = segundo).
7. **Enquadrar**: `recortes` → ajuste `cy` até rosto/corpo ficarem no retângulo (vertical → 16:9 guarda só ~32% da altura: priorize rosto+tronco).
8. **Textos**: copie `camadas` do modelo e troque só o texto. Medidas que bateram com a referência: título "back" S 800 352px em (118,232), "day" R itálica 300 430px em (900,188) com `scaleX(1.35)`; sub S6 38px em (1380,696); rótulo S 800 46px centralizado em y 905 (cardio em y 515, porque a cena é POV); fim "seja" S 76px + "bem-vindo(a)" R 76px em y 465, sub S6 28px em y 575.
9. **Render**: `render --rapido` → olhe `_MOSAICO.jpg` → acerte → `render` final. A CHECAGEM precisa dar cortes no quadro e luz ±12.

## 4. Regras e armadilhas (custaram tempo na 1.ª vez)
- **Cortes por quadro, não por segundo**: cada plano tem `round(fim*fps) - round(início*fps)` quadros (`-frames:v`). Com `-t` arredondado, os cortes atrasaram até 0,12 s no fim.
- **Fonte no Chrome**: `setContent` não carrega `file://` → fontes em base64 (o `joao_textos.mjs` já faz).
- **PNG no overlay**: `-loop 1` + `eof_action=pass`, senão o rótulo some depois do 1.º quadro.
- **Título atrás da pessoa**: isnet na CPU leva ~13 s/quadro. O motor roda 1 quadro a cada 3, interpola e guarda as máscaras em `00-Sistema/07-Cache/05-Joao/<pasta>/mascaras_*`. Mudar texto não refaz a máscara; mudar o plano do título refaz (~3 min).
- `drawtext` do ffmpeg quebra neste PC (fontconfig): nunca use; texto sempre por camada PNG.
- Saída no console: emojis exigem UTF-8 (o motor já reconfigura o stdout).
- `dissecar.py conferir` leva mais de 10 min: use `joao.py conferir`, que leva segundos.
- Downloads sempre em paralelo (`baixar`), nunca um por um.
- **Direitos**: clipes, música e legenda são de terceiros. É estudo. **Não envie ao Hermes nem publique sem o OK explícito do dono** (risco de denúncia). Fontes de cada arquivo ficam em `projeto.json → creditos`.

## 5. Custo de referência (1.ª produção, 11/12/2026)
88 min de sessão, ~US$ 11,8 em tokens (preço de API; no plano Max saiu da cota), 0 crédito da ElevenLabs. Com o motor, uma mudança de texto ou cena leva 1 a 3 min de render e poucas chamadas.
