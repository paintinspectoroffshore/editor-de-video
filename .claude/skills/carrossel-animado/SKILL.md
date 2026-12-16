---
name: carrossel-animado
description: PADRÃO de carrossel (C01). Carrossel ANIMADO do @well.free (cada página é um vídeo 4:5 que monta um fluxo/diagrama), no DNA do padrão 01 + ref. 57. Use quando o usuário pedir "carrossel animado", "carrossel em fluxo", "carrossel explicando X" ou "igual ao do Immich/agente".
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Carrossel animado (composição `CarrosselQuadro`)

**É o PADRÃO DE CARROSSEL (C01, aprovado 01/12/2026).** Carrossel sem estilo dito = este, sem perguntar.

**Não leia o .tsx.** Tudo se faz pelo json. Modelo: `00-Sistema/02-Templates/carrossel-animado.json` (Immich, 4 páginas, aprovado em 01/12/2026).

## Passos (3 comandos)
1. `mkdir 05-Carrosseis/DD-MM-AAAA_<slug>/assets/{fotos,memes}` + copie `00-Sistema/03-Assets/08-Quadro/quadro.jpg` → `assets/fotos/` e `avatar.png` → `assets/`. Memes: `00-Sistema/03-Assets/05-Memes/sprites/<nome>.webp` → `assets/memes/` (gw/gh/n/cols/fps vêm do `indice.json`).
2. Copie o modelo para `carrossel-animado.json` e troque só textos. `python 00-Sistema/01-Bin/produzir.py carrossel-animado <slug> previa` → olhe o `_MOSAICO.jpg` (3 quadros por página).
3. `produzir.py carrossel-animado <slug>` em segundo plano (≈20 s por página) → `paginas/paginaNN.mp4`. Legenda em `legenda.txt` (≤600 caracteres, sem fontes nem créditos, ≤5 hashtags; CTA "comenta X" → `link.txt` na pasta). Aprovado: `enviar.py carrossel <slug>` (manda os mp4).

## Página (campos)
- `dur` s · `kicker` (mono, MAIÚSCULAS) · `titulo` (`*palavra*` = azul sublinhado; tamanho se ajusta) · `sub` (`*x*` = vermelho) · `fonte` (rodapé, obrigatória se houver número) · `seguir` (s; botão no topo vira "seguindo ✓", use na última).
- `layout`: `estrela` (1º nó no centro, resto em volta, setas pro centro) · `loop` (círculo, setas em anel) · `cobra` (`cols`, zigue-zague com setas) · `grade` (`cols`, sem setas; bom para números) · `livre` (x/y na mão).
- `area: [y0,y1]` (padrão 390–1060; encurte para sobrar espaço embaixo p/ meme) · `inicio`, `passo` (tempo do 1º cartão e intervalo) · `circuito: true` (ponto vermelho corre e acende os cartões; ou `{voltas, contador:{x,y,txt}}`).
- `nos[]`: `txt`, `sub` (`\n` quebra), `ico` (nome do ícone lucide: Smartphone, Server, Search, Star, GitFork, Users, Lock, Brain, Target, Wrench…), `num` (número grande; cartão de estatística), `img` (arquivo em assets/fotos), `cor` (azul padrão · vermelho = destaque · grafite), `fala` (vira a legenda quando o cartão entra).
- Extras com x/y: `gifs[]` (meme preso com ímã + `leg`), `fotos[]`, `notas[]` (marcador vermelho, `para:[x,y]` desenha seta), `carimbos[]`, `legendas[]` (extras com `t`).

## Regras
- Perfil, barra de progresso e n/total ficam no **topo** (pedido 01/12); embaixo só `fonte:` e ARRASTA →.
- Visual polido: ícones de linha, sem emoji, sem balão de HQ. Humor por meme preso (1–2) e nota a marcador.
- Todo número com `fonte`. Tela 100% pt-BR. Meme 040 sai preto: não use.
- Dados de GitHub: API `api.github.com/repos/<dono>/<repo>` (estrelas, forks, licença, criação) + `/releases?per_page=1` + README/docs para recursos e requisitos (cruze 2 fontes).
