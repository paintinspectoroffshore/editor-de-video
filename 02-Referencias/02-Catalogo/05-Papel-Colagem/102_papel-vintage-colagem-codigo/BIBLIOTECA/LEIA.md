# BIBLIOTECA 102 · papel-vintage-colagem-codigo

> Biblioteca quadro a quadro: tudo que um agente precisa para recriar a **gramática** deste vídeo sem abrir o original.
> Estudo, não cópia: gravuras, colagens e textos do filme são do **assunto**; no nosso vídeo usamos o nosso assunto, nunca as mesmas imagens (nada de peru, Lincoln, máquina de moedas, nome de ferramenta ou assinatura do autor).
> "medido" = número do `dissecar.py` (`cenas.json`, `dados.json`, `legenda.json`) e do `_tecnico.txt`. "visto" = olhado nos quadros (`quadros-detalhe-1/2.jpg`, `elementos.jpg`, `transicoes/`). "estimado" = conta feita em cima de medida/recorte. Nada foi ouvido.

## Arquivos desta pasta (olhe nesta ordem, 1 imagem por vez)
| Arquivo | O que mostra |
|---|---|
| `../quadros-detalhe-1.jpg`, `-2.jpg` | 48 quadros (1 a cada 1,2 s) com tempo: o roteiro visual inteiro |
| `elementos.jpg` | 14 recortes ampliados: etiqueta de código, caixa de seleção com alças, palavra gigante (STOP/CLAUDE), faixa rasgada, tag pendurada, nota datilografada, sol, céu aquarela, colinas, legenda, barra de progresso, onda de áudio |
| `texturas.jpg` | 6 recortes 1:1: grão de papel, gravura P&B, colinas de papel rasgado, linhas vermelhas por cima da foto |
| `transicoes/T01–T20.jpg` | 12 quadros seguidos (~42 ms cada) em cada troca |
| `movimento.png` | movimento, zoom, pan e luz no tempo; vermelho = troca de cena, amarelo = troca de legenda |
| `cenas.json` / `dados.json` / `legenda.json` | números por cena e por quadro |

## 1. DNA em 1 frase
Colagem de papel vintage cor de creme (gravuras P&B + recortes de papel rasgado + sol ocre + aquarela verde-água) onde **cada peça é "marionete de papel"** que entra e se mexe por comandos de código: **etiquetas pretas em monoespaçada** (`ave.y -63`), **caixas de seleção vermelhas com alças** e **palavras gigantes serifadas coral** (STOP, CODE, FIXED) em cima; legenda serifada branca com sombra; corte seco a cada ~2,7 s.

## 2. Números-chave
- 56,4 s (fala 0–52,4 s + cartão final preto de 3,6 s) · 720×1280 · 24 qps · h264 (medido).
- 20 cenas de colagem + cartão final = 21 cenas (medido); **cena média 2,68 s, mediana 1,71 s** (as 20 de colagem: média 2,64 s). 20 cortes secos reais (o script marca 25: há duplos em 4,75/4,92 e 49,08/49,25 que são o mesmo corte).
- Ritmo em 3 blocos (medido): **0–17,4 s = 11 cenas de 1,1–2,6 s (média 1,6 s)** · **17,4–41 s = 5 cenas longas** (5,0 · 1,4 · **9,4** · 2,6 · 5,4 s, com animação interna) · **41–52,7 s = 4 cenas de 1,5–3,75 s**.
- Luz média 152,9/255 (cenas claras 150–187; máquina de moedas 114–122; cartão final 28,5). Saturação média 53 (de 255; cor "lavada", nunca vívida). Cartão final: sat 0,4.
- Movimento médio 0,92 px/quadro; picos 1,3–2,7 só em cenas com muito elemento entrando (C2 2,66; C17 2,24); cenas "paradas" 0,36–0,63 (C12, C14, C20, C21 = 0,001).
- Paleta global (medido): `#E5DDCE` 32 % · `#211E19` 19 % · `#C8C3AF` 17 % · `#6C5B43` 11 % · `#BF9B5D` 11 % · `#959283` 10 %.
- Legenda: o script só viu 33 trocas (0,59/s) porque texto branco sobre papel claro tem pouco contraste. **Visto e estimado: 154 palavras / 52,4 s = 2,9 palavras/s**, 1–4 palavras por frase na tela.
- Som (medido): 0–3 s média −16,5 dB / pico −2,4 dB; total média −17,0 / pico −1,0 dB.

## 3. Câmera (medido + visto)
- **Câmera virtual quase não existe**: o fundo (papel + sol + colinas) é sempre estático; o que o script chama de "push-in/pull-out" nas cenas curtas é a peça central crescendo ou entrando (visto em T01, T17), não a câmera. Trate como: **cada cena = painel fixo + peças animadas**.
- Cenas "paradas" (medido): C1 (0–1,6 s), C12 (pássaro, 5 s, mov 0,36), C14 (passo 1 e 2, 9,4 s, mov 0,63), C20 (Lincoln, 3,3 s, mov 0,39), C21 (cartão).
- Tipos medidos por cena (acima de 2 %/s): C2 pull-out 4,7 %/s + pan ← + giro −25°/s (é a entrada do peru: ele nasce deslocado e inclinado e se endireita); C3 push-in 2,4 %/s; C5 pull-out 7,4 %/s; C6 push-in 7,2 %/s; C7 push-in 4,0 %/s; C8 push-in 15,6 %/s (a mão com moeda sobe e cresce); C9 push-in 8,9 %/s; C10 push-in 13,1 %/s (caça-níquel); C11 push-in 5,0 %/s; C13 pull-out 7,2 %/s; C15 pull-out 2,3 %/s; C16 push-in 3,9 %/s (peru desmontando em planos); C17 pull-out 4,5 % + pan → 2 %/s; C18 pull-out 5,4 %/s; C19 push-in 10,2 % + pan → 2,8 % + tilt ↑ 4,2 %/s (visto: Lincoln desliza para dentro).
- Na prática: **1 entrada de peça com ease-out (0,25–0,5 s) logo depois do corte, depois quase parado**; nada de tremor, chicote ou câmera tipo câmera-na-mão.
- Um único "efeito de câmera de verdade": **inversão de cabeça para baixo** na vila (C12, 18–22 s): a paisagem de cima aparece de ponta-cabeça e só o pássaro e o menino ficam em pé (visto).

## 4. Personagens e figuras (todas recortes de gravura/foto P&B ou colagem)
| Figura | Como aparece | Expressão / movimento | Onde |
|---|---|---|---|
| **Pessoas de época (5 em fila carregando bandeja)** | foto P&B vintage recortada, andando em ladeira de papel | sérias, passo sincronizado; etiqueta `andar(5) x -139` conta de −139 a −8 (visto) | 0–1,6 s, 35,8–38 s, 46,5–49 s |
| **Mão sobre mão (2 mãos de época)** | duas mãos P&B grandes (punho de terno e punho de camurça com franja) em cantos opostos; uma solta coisas, a outra recebe | mãos entram deslizando por cantos em 0,3–0,5 s, pausam, caem (visto C3, C13, C14, C15) | 3,5–5 s, 22–24 s, 33–34 s |
| **Mão derretida** | mesma mão com os dedos escorrendo em gotas (efeito de "erro") | parada, dedos pingando; corte para a máquina | 11,7–12,7 s |
| **Mão com moeda** | mão P&B entrando pela direita com moeda dourada; insere na fenda da máquina | sobe, encaixa, some; ao repetir a máquina volta com valor maior (−$2 → −$4) | 7,5–9 s, 13,5 s |
| **Retrato de perfil (presidente, chapéu de trigo e abóbora)** | gravura P&B de homem de perfil, olhar firme à esquerda; chapéu = colagem de trigo | desliza para dentro, imóvel (olhar sério); folha ao lado gira 50° → 650° | 5,3–6,3 s, 49,5–52,7 s |
| **Garoto apontando** | foto P&B de menino de camisa, braço estendido apontando para cima | congelado (`garoto: travado`), é o "controle remoto" do pássaro | 17,4–22 s |
| **Mulher puritana com lenço** | foto P&B, chapéu branco, vestido preto, braço levantado acenando lenço vermelho | lenço acompanha o navio (`onda() -14,7°`); sem expressão visível (de costas/perfil) | 15,9–17,4 s |
| **Casal de costas** | foto P&B de duas pessoas caminhando de mãos dadas rumo ao sol | parados; contador `sun.rise` 38 → 100 % com raios crescendo | 6,3 s, 44–46 s |
| **Espantalho** | foto P&B/colagem parada em campo de trigo | parado | 44–46 s |
| **Animais "fantoche de papel"** (peru feito de folhas, cardeal vermelho, gaivotas, gansos) | colagem de folhas/penas/recortes: cada animal é feito de peças, mas é UM recorte com caixa vermelha | peru corre inclinado; cardeal bate asas e sobe `y 0 → −260`; gansos voam em diagonal dentro de caixas pequenas | 1,6–3,5 s, 17–22 s, 44–46 s |
| **Chef com garfo** | recorte P&B de cozinheiro correndo atrás do peru | corre da direita, `gap 326px` encolhe | 1,6–3,5 s, 43 s |
| **Marionete (mão com fios)** | mão P&B de cima segura fios finos amarrados no peru | peru balança preso (`fantoche r −8,5°`) | 41,8 s |

Regra para os nossos vídeos: **personagem = gravura P&B de domínio público recortada, sem rosto "animado"**. A expressão vem do enquadramento e do movimento da peça (mão que cai, pássaro que sobe). Giro em pivô: a peça gira em torno de um ponto dentro da própria caixa (leitura `giro −25°/s` na C2, `folha 50° → 650°` na C20, `ship.rotate −2,1° → −5,3°`).

## 5. Elementos (biblioteca de peças) — ver `elementos.jpg`
1. **Etiqueta de código (o elemento-assinatura)**: retângulo **preto `#191C14`–`#1A1814`**, cantos retos (raio ≤ 2 px), padding ~6 px, **2 linhas** de texto monoespaçado cinza-quente `#D9D0C0`: linha 1 = nome da peça + função (`peru.corre()`), linha 2 = parâmetros com valores que mudam (`x 348  y -78`). Tamanho do texto ≈ 14–16 px a 720 p (estimado: a etiqueta toda tem ~108 × 36 px). Fica colada ao canto da caixa de seleção.
2. **Caixa de seleção vermelha**: contorno fino (~2 px) **coral-vermelho `#CE765D`–`#D4655A`** em volta da peça, **alças quadradas** (7 px) nos 4 cantos, **losango** pequeno de ponta (vira "pivô" quando liga a outra peça por **linha tracejada**), às vezes **arco de ângulo** graduado (régua) para mostrar rotação (`onda()`).
3. **Palavra gigante coral**: STOP, CODE, CLAUDE, CRAZY, FIXED, SKILL — caixa alta, serifa pesada, cor **`#CE765D`**, **sombra de relevo** leve (papel levantado) e textura de papel por cima (multiply). Altura de letra ≈ 12–17 % da altura do quadro (STOP ≈ 130 px de altura em 1280). Fica **por cima da peça** e atrás da legenda.
4. **Faixa de papel rasgado no topo** (`passo 1`, `Dê ao Claude um estilo`): tira bege `#CDBC9A`, bordas rasgadas, sombra suave, texto serifado escuro `#3B3226` centralizado; **pílula menor sobreposta no canto esquerdo** (papel mais escuro, fita) com `step 1` em datilografada. Aparece a cada capítulo.
5. **Tag de papel pendurada** (`one custom / SKILL / takes pictures apart`): etiqueta de mala `#D0B47D`, furo com ilhós marrom, **fio** descendo da mão P&B; título SKILL em datilografada bold gigante `#2B241C`, subtítulo menor, linha sublinhando.
6. **Nota datilografada com cursor**: tira de papel `#E6DCC3` rasgada, texto datilografado escuro, **cursor bloco ▌** piscando; digita letra a letra (`Mova o pássaro 2 polegadas…`, `Faça o peru bem maior▌`).
7. **Sol de papel**: círculo ocre `#BF9A4A`, textura de papel amassado, borda levemente irregular (não é perfeito); ~48 % da largura. Aparece em quase toda cena como "âncora" e muda de lugar (canto superior direito, centro, atrás da cabeça).
8. **Céu de aquarela**: manchas verde-água `#A9CFC4` (visto; opacidade 30–60 %) sobre papel `#EBE0D1`; cobre o topo e o lado.
9. **Colinas de papel rasgado**: faixa na base de colinas em **verde-musgo, rosa-seco, ocre e verde-oliva**, bordas rasgadas, cada camada um tom (ver `texturas.jpg` C7). Altura de 15–25 % do quadro.
10. **Folhas/abóboras/milho pequenos**: recortes de colagem soltos (4–8 por cena) com contagem (`folha.gira 14,0°`) e caixa pequena; caem e giram devagar.
11. **Barra de progresso em blocos**: `higgsfield.generate_image` (nome do comando) + linha de **10 quadradinhos brancos** que acendem em sequência + `4/10`; dentro de etiqueta preta, fundo `#191C14`.
12. **Onda de áudio**: faixa de papel bege com barras verticais finas; barras **coral `#B77B5E`** (já faladas) e cinza (ainda não) com cursor vertical preto; acompanha a fala ("direto na minha voz").
13. **Máquina de moedas / relógio de contagem regressiva**: móvel preto metálico com visor creme e círculo de relógio (3 → 2 → 1) com ponteiro que varre; contagem decrescente = "gastando".
14. **Camadas em perspectiva (decomposição)**: o peru dividido em planos de papel `#D6CFB8` sobre fundo bege liso, inclinados em 3D falso, com rótulos `folhas`, `assado`, `gente`, `peças` e contador `peças 5 → 15` (C16, 38,2–40,6 s).
15. **Cartão polaroid / grade de miniaturas**: imagens em estilo único como polaroids levemente inclinadas (±3°) que preenchem a tela com `higgsfield 0/10 → 10/10` (28–33 s).
16. **Cartão final**: fundo preto `#1A1A1A`, assinatura do autor em fonte gótica pequena, 3,6 s — **não copiar**.

## 6. Movimentos e transições (o coração do estilo) — ver `transicoes/`
| Nome | Como é (quadro a quadro) | Duração |
|---|---|---|
| **Corte seco + peças entram** | corte duro no quadro anterior ao novo; no quadro seguinte o painel já tem o fundo e as peças centrais correm para a posição com **ease-out**; etiquetas contam o número (T01: peru entra pela esquerda, `x 420 → 348`; chef pela direita, `gap 326 px`) | corte 0 quadro; peças 0,3–0,4 s |
| **Contagem de valores** | número muda em degraus (≈ 12 Hz: a cada 2 quadros) de um valor inicial ao final, com ease-out (T02: `mão x −202 → −34`, `y −234 → −38`, 0,45 s; T19: `folha 50° → 200°` em 0,46 s) | 0,4–0,5 s |
| **Mãos deslizam pelos cantos** | mãos P&B entram de cantos opostos e fecham sobre o prato (T12, 22,2–22,6 s) acompanhadas de barra `braço[0] 58 % → 100 %` | 0,45 s |
| **Elemento morfa (sol → abóbora)** | raios do sol crescem, o sol vira uma abóbora que sobe do horizonte (T17, 44,0–44,5 s; `sol.nasce 38 → 76 %`) | 0,5 s |
| **Relógio de contagem** | ponteiro do relógio dá 1 volta em ~0,46 s e o numeral muda (3 → 2 → 1) (T06, T08) | 1 volta ≈ 0,45 s |
| **Mão com moeda** | mão P&B vem da direita, encaixa a moeda e foge; a legenda continua a mesma frase | 0,5 s |
| **Peça cai / gira** | folha, moeda, pássaro: gravidade leve + giro em pivô, 2–3 s de vida | 1,0–3,0 s |
| **Inversão** | paisagem cabeça-para-baixo nos 18–22 s: o mundo "virou"; só o pássaro e o menino em pé (visto) | cena toda, 5 s |
| **Decomposição em camadas** | peru abre em 4 planos de papel com perspectiva; rótulos aparecem em cada um (T16, 38,2–40,6 s) | 2 s |
| **Digitação** | nota datilografada, letra a letra, cursor ▌ (≈ 10–13 letras/s; visto 17,4 → 22 s) | durante a frase falada |
| **Legenda** | palavra nova entra em fade ~0,15 s, a anterior continua; frase reinicia a cada 2–4 palavras (T08/T14/T17) | ~0,35 s por palavra |

Regras: **corte seco todo 1,5–2,5 s na abertura, cena longa (5–9 s) para as demonstrações**; nunca fade entre cenas; a vida vem de **peça que entra, valor que conta e papel que cai**.

## 7. Cor, luz e textura
- Base de papel creme **`#EBE0D1`** (`#E5DDCE` na média do quadro) com grão/papel amassado em todo o fundo; textura visível em `texturas.jpg`.
- **Ocre/sol `#BF9A4A`** (também `#BF9B5D` na paleta global); **coral/terracota `#CE765D`** para palavras e traços (única "cor quente"); **verde-água de aquarela `#A9CFC4`** (visto) e **verdes-musgo/oliva** nas colinas; **rosa-seco** `#C98A7A` (visto); **marrom escuro `#6C5B43`**; **preto de tinta `#211E19`/`#191C14`** nas etiquetas; cinza de gravura `#959283`/`#C8C3AF`.
- Sombra: cada recorte tem **sombra suave** (blur ~6–10 px, ~25 %) como papel sobre papel; palavras gigantes têm sombra de relevo.
- Gradiente escuro suave atrás da legenda (faixa y ≈ 70–85 %, visto) para manter o texto branco legível sobre papel claro.
- Gravuras P&B: contraste alto, grão de filme, bordas **recortadas à mão** (levemente irregulares). Tudo com "multiply" sobre o papel.
- Efeito de papel velho: manchas ferrugem no canto inferior esquerdo (visto em 35–42 s).

## 8. Tipografia (equivalentes Google Fonts)
| Uso | Fonte original (visto) | Equivalente livre | Detalhe |
|---|---|---|---|
| Legenda da fala | serifa humanista de livro, peso médio, branca | **EB Garamond Medium** (alt.: Cormorant Garamond SemiBold) | ≈ 54 px a 720 p (frase "You pay for a clip," = 450 px de largura); centro em y ≈ 80 %; sombra escura suave |
| Palavra gigante (STOP/CLAUDE/CRAZY/FIXED/SKILL) | serifa de transição pesada, bordas levemente "tinta" | **IM Fell DW Pica Bold** (alt.: Playfair Display Black; Abril Fatface para mais contraste) | coral `#CE765D`; ≈ 130 px de altura de letra; tracking +2 % |
| "Comment" itálico | itálico serifado | **Cormorant Garamond Italic** / IM Fell English Italic | branco com sombra |
| Etiquetas de código | monoespaçada humanista, cantos arredondados | **JetBrains Mono** (alt.: IBM Plex Mono, Fira Code) | 14–16 px; cinza-quente `#D9D0C0` sobre preto |
| Faixas de papel (`Dê ao Claude um estilo`) | serifa de livro | **EB Garamond SemiBold** ~34 px | texto `#3B3226` |
| Nota digitada, `step 1`, tag SKILL | máquina de escrever com tinta irregular | **Special Elite** (alt.: Cutive Mono, Courier Prime Bold) | SKILL ≈ 90 px, resto 24–28 px |
| Numerais do relógio | serifa antiga | IM Fell English | 1 numeral grande preto |

## 9. Legenda (medido + visto)
- **Posição**: centro y ≈ 80 % (visto; faixa medida pelo script 62–82 %), centralizada, 1 linha, **sempre dentro de 92 % da largura**.
- **Tamanho**: ≈ 54 px a 720 p (estimado), branco `#FFFFFF`, sombra suave escura.
- **Ritmo**: 154 palavras/52,4 s = **2,9 palavras/s**. Cada palavra entra em fade curto (~3–4 quadros) **sem mudar o peso das palavras anteriores** (não é a técnica "palavra atual em negrito"); frase reinicia a cada 2–4 palavras, nas vírgulas e pontos da fala. Intervalo entre palavras ≈ 0,34 s.
- **Cobertura**: aparece em tudo, inclusive sobre a máquina escura; o gradiente de papel segura a leitura.
- Medido: `legenda.json` listou só 33 trocas porque o branco no creme quase não contrasta; **não use como alvo** — use as 2,9 palavras/s.

## 10. Som (medido, **não ouvido**)
- Voz masculina em inglês, tom de explicação rápida, ~2,9 palavras/s, sem pausa longa.
- 0–3 s: média −16,5 dB / pico −2,4 dB (medido) → **voz já no primeiro quadro, sem silêncio**. Total: média −17,0 / pico −1,0 dB.
- Não há medida da trilha nem dos SFX; o que provavelmente existe (moeda, clique de máquina de escrever, tick de contador) está **sem confirmação** — ouvir antes de copiar.

## 11. Roteiro cena a cena (tempo · etiqueta · visual · fala)
| t (s) | Etiqueta / palavra | Visual | Fala (original em inglês, essência) |
|---|---|---|---|
| 0–1,6 | STOP (coral, topo) · `assado.balança 0,13°` · `andar(5) x −139` | 5 pessoas de época carregando uma bandeja gigante com peru em ladeira de papel; folhas caindo | "Pare de usar…" |
| 1,6–3,5 | `peru.corre() x 348 y −78` · `chef.persegue gap 326px` | peru-colagem corre inclinado, chef de garfo corre atrás; sol ocre | "…modelos de vídeo de IA." |
| 3,5–5,1 | `mão x −202→−34` · `abóbora y 23,7` · `folha.gira 14°` | duas mãos P&B largam abóbora, folha e milho | "Tudo que se mexe na sua tela é código…" |
| 5,1–6,3 | `lincoln.desliza x 0` · CLAUDE (coral) | retrato de perfil com chapéu de trigo; folha ligada por linha tracejada | "…e o Claude escreveu cada linha." |
| 6,3–7,4 | `gansos[11].bate()` · `sol.nasce 94 %` · `andar` | gansos em diagonal, casal de costas indo ao sol-abóbora | (continuação) |
| 7,4–9,1 | `AI video model` (canto) · `você.paga −$2,00` | máquina preta de moedas; relógio 3 → 1; mão põe moeda | "O problema dos modelos de vídeo:" |
| 9,1–11,7 | `você.paga −$2,00` · `style changed` (cinza) | visor mostra peru de pessoas → vira peru-pássaro (estilo mudou) | "você paga um clipe, o estilo muda…" |
| 11,7–12,7 | — | mão P&B derretendo, gotas escorrendo | "…uma mão derrete…" |
| 12,7–14,1 | `você.paga −$4,00` | máquina de novo, relógio 2 → 1, outra moeda | "…e você paga de novo." |
| 14,1–15,8 | `resultado ?` | caça-níquel vermelho cuspindo moedas, homem puxa alavanca | "Você está basicamente apostando." |
| 15,8–17,4 | CODE (coral) · `gaivota.voa()` · `navio.gira −2,1°` · `onda() 0,3°` | navio em onda de papel + mulher de lenço no primeiro plano | "Código não aposta." |
| 17,4–22,4 | nota `Mova o pássaro 2 polegadas…▌` · `pássaro.y 0 → −260` | vila de cabeça para baixo, cardeal bate asa e sobe, menino aponta | "Se eu quiser esse pássaro 2 polegadas mais alto, digo e só ele se mexe." |
| 22,4–23,8 | `braço[0].alcança 100 %` · `torta.escala 1,00` | mesa redonda amarela com 4 pratos, mãos de 4 cantos | "Então é isso que eu faço…" |
| 23,8–28,2 | faixa `passo 1 · Dê ao Claude um estilo` · `estilo favorito` · CLAUDE | mão solta cartão de colagem; surge nota `Minha história: …▌` | "Acho minha imagem de estilo favorita e dou ao Claude junto com minha história." |
| 28,2–33,3 | faixa `passo 2 · Cada imagem, um estilo` · `higgsfield.generate_image 0/10 → 10/10` | cartão central vira grade de 10 polaroids no mesmo estilo | "Claude usa o MCP … para gerar cada imagem nesse estilo." |
| 33,3–35,8 | faixa `passo 3 · Ligue uma skill` · tag `uma SKILL personalizada` | mão P&B segura tag pendurada por fio | "Aí ligo uma skill personalizada…" |
| 35,8–41,3 | `peças 5 → 15` · CRAZY · CLAUDE · rótulos `folhas/assado/gente/peças` | peru + gente em cena; some o fundo e a imagem abre em 4 planos em perspectiva | "…e é aqui que fica louco: o Claude desmonta cada imagem peça por peça…" |
| 41,3–44,3 | `fantoche r −8,5°` · `peru.corre() x 261 y −119` · `chef.persegue gap 309` | mão P&B com fios segurando o peru feito de folhas | "…como um fantoche de papel e diz como cada peça se mexe…" |
| 44,3–45,8 | onda de áudio no topo · `gansos[11].bate()` · `sol.nasce 42 → 100 %` | gansos em caixas, casal, sol virando abóbora | "…direto na minha voz." |
| 45,8–49,5 | nota `Faça o peru bem maior▌` · `assado.escala 1,00 → 1,40` · FIXED (coral) | cena do peru de novo, peru cresce, a nota muda | "Não gostou de algo? Diga em português simples e está resolvido." |
| 49,5–52,7 | `lincoln.desliza x 0` · `folha.gira 300° → 650°` · "Comment" + SKILL (coral) | retrato de perfil cobrindo a tela, CTA na base | "Comente SKILL e eu mando a exata que usei." |
| 52,7–56,4 | — | cartão final preto com assinatura do autor | (sem fala) |

Estrutura: **ordem direta de gancho (STOP) + prova visual de que "é código" → problema (máquina de moedas = pagar de novo) → solução (código não aposta) → demonstração (pássaro, 2 polegadas) → 3 passos numerados → "e consertou" → CTA de comentário**. Cada passo é uma cena longa com o **mesmo painel** (faixa rasgada de passo + sol + peça central).

## 12. Como recriar no nosso pipeline (Remotion)
Camadas de baixo para cima (todas 720×1280 → render 1080×1920):
1. **Papel**: PNG de papel creme com grão `#EBE0D1` (gerar no Python com ruído + manchas; `TexturaGrao` para o grão leve).
2. **Aquarela**: 2–4 manchas verde-água `#A9CFC4` em gradientes irregulares, opacidade 30–60 %, posição diferente por cena (reaproveitar de uma cena para outra mexendo só no offset).
3. **Sol**: `<div>` círculo `#BF9A4A` com mascara de ruído (borda irregular) + posição por cena (canto sup. direito, centro, atrás do personagem).
4. **Colinas rasgadas**: PNG em 4 tons com borda rasgada (gerar uma vez; trocar a ordem das camadas por cena).
5. **Recortes P&B**: fotos livres de época (`fotos.py`, `recortar.py` com sombra) com `mix-blend: multiply` e ligeira rotação ±3°.
6. **Peças de apoio**: folhas, abóboras, moedas, polaroids soltos (PNG), com queda leve e giro (pivô no centro).
7. **Etiquetas de código**: componente `EtiquetaCodigo` (retângulo `#191C14`, JetBrains Mono 14–16 px, 2 linhas, valores que contam em degraus de 2 quadros a 24 qps com ease-out de 0,45 s).
8. **Caixa de seleção**: `CaixaSelecao` (borda 2 px `#CE765D`, 4 alças 7 px, losango opcional, linha tracejada para pivô, arco de ângulo opcional) que **segue a peça** pelo mesmo `spring`.
9. **Palavra gigante**: `PalavraGigante` (IM Fell DW Pica Bold / Playfair Black, `#CE765D`, sombra de relevo, textura multiply) com entrada **scale 0,9 → 1 + fade em 0,2 s**.
10. **Faixa / tag / nota datilografada**: `FaixaPasso`, `TagPapel`, `NotaDigitada` (Special Elite + cursor ▌) — ruído de borda por máscara SVG (`feTurbulence` + `feDisplacementMap`) para o rasgado.
11. **Legenda**: serifa EB Garamond Medium ≈ 54 px, y 80 %, branco + sombra, **palavras em fade 4 quadros, frase reinicia a cada 2–4 palavras**; gradiente escuro suave atrás (faixa 70–85 %).
- Base do projeto: `componentes/PapelColagem.tsx` (variante 01-D, skill `vox-director`) para os recortes rasgados + `q.recorte`/`q.resgate`; `motion/TexturaGrao.tsx` para o grão; `motion/TextoDecodifica.tsx` como ponto de partida da digitação.
- Tempo: 21 cenas × 2,7 s = 56 s com 20 cortes secos; use **1 painel fixo por capítulo** e anime só as peças (barato no render).
- Pontos a decidir antes de produzir: se as colagens vêm de gerador de imagem (por conta) ou de fotos livres recortadas (sem custo); o original gerou cada imagem com IA e depois a "desmontou" em peças — aqui o equivalente é **recortar a foto livre** (`recortar.py`).

## 13. Checklist de conferência (rodar no nosso vídeo antes de mostrar)
`python -I 00-Sistema/01-Bin/dissecar.py conferir <nosso.mp4> 02-Referencias/02-Catalogo/05-Papel-Colagem/102_papel-vintage-colagem-codigo` e conferir:
- [ ] cena média 2,2–3,2 s; 11 cenas de ≤ 2,6 s nos primeiros 17 s; ≥ 1 cena longa (5–9 s) na demonstração
- [ ] luz média 140–175; saturação média 45–60; sem cor vívida (só coral, ocre, verde-água)
- [ ] fundo é papel creme + sol ocre + aquarela + colinas rasgadas em toda cena (nunca cor lisa, exceto a cena de camadas)
- [ ] etiquetas de código pretas em toda cena com peça animada; valores contam em degraus
- [ ] caixas de seleção vermelhas com alças nas peças que se mexem; linha tracejada para pivô
- [ ] palavra gigante coral serifada em 6+ cenas (STOP, CODE, FIXED…)
- [ ] faixa de papel rasgado de passo em cada capítulo numerado
- [ ] legenda serifada branca, y ≈ 80 %, 2,5–3,2 palavras/s, 1–4 palavras por tela
- [ ] 0–3 s com voz já presente (média −17 a −15 dB)
- [ ] fotos de época próprias (nunca as do original); sem assinatura/nome de perfil

## 14. Produção pronta (08/12/2026) — estilo COLAGEM implementado
- Composição Remotion `Colagem` (`01-Ferramentas/27-Remotion/src/colagem/VideoColagem.tsx`); construtor `00-Sistema/01-Bin/colagem.py` (doc no topo); texturas reaproveitáveis `00-Sistema/03-Assets/10-Texturas/colagem/` (refazer com `colagem_texturas.py [paisagens.jpg]`).
- Modelo de `montar.py`: `04-Projetos/08-12-2026_paradoxo-escolha/montar.py` (helpers `peca()` = gravura + caixa que segue + etiqueta; `potes()` = grade de objetos repetidos com `cor=` hue; `fundo()` = sol + colinas + folhas).
- Fluxo: `padrao01.py novo/voz` (voz Well igual ao 01) → fotógrafo (gravuras P&B, PD/CC; `mono=True` deixa qualquer foto com cara de gravura) → `montar.py` → `padrao01.py previa --mesmo-assim` → `entrega`.
- Lições do 1º vídeo: mão colorida com `mono` vira borrão preto (use cor); rótulo/placa em outra língua → pintar por cima no PIL; `salvar()` corta sons para ≤12 com 2,2 s de folga; etiquetas de código sempre em pt-BR.
- **Variante fundo quadro (08/12/2026):** `Colagem(__file__, fundo="quadro")` troca o papel/aquarela pelo quadro branco da ref. 87 (4 recortes `assets/fotos/quadro_N.jpg`), desliga `colina()` e escurece a faixa da legenda. Modelo: `04-Projetos/08-12-2026_cerebro-prisao/montar.py`. Câmera mais calma (z 1.0→1.02, x ±15) para não cortar palavras na borda.
