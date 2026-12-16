# DNA 102 · Papel vintage em colagem + etiquetas de código

> Estudo, não cópia. **Biblioteca completa quadro a quadro: `BIBLIOTECA/LEIA.md`** (13 seções: personagens, elementos, transições, câmera, cores, tipografia, som, roteiro cena a cena, checklist). Este arquivo é o resumo.

## Ficha
- 56,4 s (fala 0–52,4 s + cartão final preto de 3,6 s) · 720×1280 · 24 qps · h264 · 21 cenas, **cena média 2,68 s** (mediana 1,71 s) · 20 cortes secos.
- Idioma original: inglês, ~2,9 palavras/s. Tema: explicar como fazer animação "de papel" controlada por código em vez de modelo de vídeo.
- Áudio 0–3 s: −16,5 dB média / −2,4 pico (medido, não ouvido): voz já no 1º quadro, sem silêncio.

## Paleta (medido + visto)
| Papel | Hex |
|---|---|
| Papel creme base | `#EBE0D1` (`#E5DDCE` na média) |
| Sol de papel ocre | `#BF9A4A` |
| Coral/terracota (palavras, caixas) | `#CE765D` |
| Aquarela verde-água | `#A9CFC4` |
| Tinta/etiqueta de código | `#211E19` / `#191C14` |
| Marrom/sépia | `#6C5B43` |
| Cinza gravura | `#959283` · `#C8C3AF` |
| Papel de etiqueta | `#D0B47D` · faixa `#CDBC9A` |

Luz média 153/255; saturação média 53 (cor lavada, nunca vívida).

## Tipografia
- Legenda: **EB Garamond Medium** (ou Cormorant Garamond), branca, ≈ 54 px a 720 p, sombra suave.
- Palavra gigante coral: **IM Fell DW Pica Bold** (ou Playfair Black), ≈ 130 px.
- Etiquetas de código: **JetBrains Mono** (ou IBM Plex Mono), 14–16 px.
- Nota/tag/passo: **Special Elite** (máquina de escrever).

## Layout
Painel 9:16 com **papel + aquarela + sol + colinas rasgadas** sempre ao fundo; recortes P&B de época no meio; faixa rasgada de passo no topo (`passo 1/2/3`); palavra gigante coral na parte alta ou sobre a peça; legenda em y ≈ 80 %.

## Movimento
- Câmera virtual quase parada; a vida vem de **peças que entram com ease-out (0,3–0,5 s) logo após o corte seco** e de **valores que contam em degraus** (≈ 12 Hz).
- **Etiquetas de código** (preto, 2 linhas) ficam coladas a **caixas de seleção vermelhas com alças**; os números (`x 348 y −78`, `sol.nasce 38→100 %`) contam com a peça; `folha.gira 50°→650°` roda em pivô.
- Mãos P&B deslizam de cantos opostos; mão com moeda; mão com fios segurando "marionete de papel"; sol vira abóbora; peça desmonta em planos 3D falsos.
- Ritmo: **0–17 s = 11 cortes (1,6 s)** · 17–41 s = 5 cenas longas (até 9,4 s) · 41–53 s = 4 cenas. Sem fade entre cenas.

## Legenda
Serifada branca em y ≈ 80 %, 1–4 palavras por tela, **2,9 palavras/s**, entrada em fade curto sem mudar o peso das anteriores, gradiente escuro suave atrás.

## Gancho e estrutura
- Motor: **A (crença quebrada)** com toque de **F (absurdo visual)**: ordem direta "Pare de usar X" em **palavra gigante coral** + imagem surreal (peru de folhas correndo de chef) nos 3 primeiros s; voz sem respiro.
- Estrutura: gancho (STOP) → prova ("tudo é código") → dor (máquina de moedas: paga de novo) → solução (código não aposta) → demonstração (pássaro 2 polegadas) → 3 passos numerados → "consertado" → CTA "comente a palavra".
- Convite usado: **comentar uma palavra-chave** (receber o material no direct), dito na última cena sobre retrato de perfil + "Comment SKILL" em coral.

## Como recriar (sem copiar)
- Trocar o assunto e todas as gravuras por **fotos de época livres do nosso tema** (`fotos.py` + `recortar.py`); código das etiquetas com nomes do nosso assunto em português (`produto.sobe()`).
- Camadas: papel → aquarela → sol → colinas rasgadas → recortes P&B (multiply) → peças soltas → caixas de seleção → etiquetas de código → palavra gigante → legenda.
- Base técnica: `PapelColagem.tsx` + `q.recorte`/`q.resgate` (variante 01-D) e `TexturaGrao`. Detalhe e checklist: `BIBLIOTECA/LEIA.md` §12–13. Nunca reutilizar arte do original nem a assinatura do cartão final.
