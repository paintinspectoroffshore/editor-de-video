# BIBLIOTECA 101 · dark-particulas-matrix-legenda-fina

> Biblioteca quadro a quadro: tudo que um agente precisa para recriar a **gramática** deste vídeo sem abrir o original.
> Estudo, não cópia: personagens e fotos do filme são do **assunto**; no nosso vídeo usamos o nosso assunto, nunca as mesmas imagens.
> Medido com `dissecar.py` (15 qps analisados, fluxo óptico + rastreio de pontos com RANSAC) e recortes 1:1. "medido" = número do script; "visto" = olhado nos quadros.

## Arquivos desta pasta (olhe nesta ordem, 1 imagem por vez)
| Arquivo | O que mostra |
|---|---|
| `../quadros-detalhe-1.jpg`, `-2.jpg` | 48 quadros (1 a cada 1,5 s) com tempo e legenda: o roteiro visual inteiro |
| `elementos.jpg` | 15 recortes ampliados: etiqueta, cabeçalho HUD, legenda serifada, chuva de código, meio-tom, texto em partícula, legenda, barra, caixa de digitar, rótulos com fio, colher, templo, seta, raios |
| `texturas.jpg` | recortes 1:1 sem escala: tamanho do ponto do meio-tom, grão da foto, densidade de partícula |
| `transicoes/T01–T19.jpg` | 12 quadros seguidos (33 ms cada) em cada troca: **como** uma cena vira a outra |
| `movimento.png` | movimento, zoom, pan e luz no tempo; vermelho = troca de cena, amarelo = troca de legenda |
| `cenas.json` / `dados.json` / `legenda.json` | números (por cena e por quadro) para conferir o nosso vídeo |

## 1. DNA em 1 frase
Preto absoluto com brilho central, **tudo é feito de pontos brancos** (rosto em meio-tom, objetos e palavras em nuvem de partículas) que **se desfazem e se refazem** na próxima ideia; fotos reais P&B entram como "arquivos" num visor HUD; legenda branca palavra a palavra embaixo, fina + última palavra em negrito. Zero cor, zero corte seco.

## 2. Números-chave (medido)
- 73,3 s · 720×1280 · 30 qps · **0 cortes duros** · 20 trocas de cena automáticas (~35 "ideias" visuais vistas) → **nova imagem a cada ~2 s**, cena média 3,7 s.
- Luz média 14,6/255 (muito escuro). **Saturação = 0** (P&B puro; nenhum pixel colorido nas amostras).
- Paleta global: `#050505` 89 % · `#191919` 5 % · `#3B3B3B` · `#666665` · `#939393` · `#D2D2D2` (+ branco `#FFFFFF` nos picos).
- Vinheta: centro ≈ `#232323` (34/255) → bordas `#040404` (4/255). Gradiente radial suave, centro um pouco acima do meio (≈ y 45 %).
- Movimento médio 0,50 px/quadro (a 180 px); picos 1,6–2,1 nas dissoluções (0–5 s, 44–48 s, 72 s).
- Legenda: 131 trocas, **1,8 por segundo**, intervalo médio 0,56 s = ritmo da fala (~2,7 palavras/s).

## 3. Câmera (medido + visto)
- Câmera **quase parada**; a vida vem das partículas, não da câmera.
- Fotos de arquivo: **push-in lento contínuo 2–4 %/s** (C01 2,4 %/s; C06 1,8 %/s + tilt ↓ 1,8 %/s; C08 2,4 %/s; C15 2,9 %/s; C19 3,7 %/s).
- Uma deriva lateral leve: pan → 2,9 %/s na conversa com o Oráculo (34–38 s).
- Final (72–73 s): nuvem de partículas cresce como "voo para dentro" (push-in forte, pontos ficam maiores e desfocados = profundidade).
- Nada de tremor, giro ou chicote. Easing sempre suave (entrada rápida, assentamento longo).

## 4. Personagens e figuras
| Figura | Como aparece | Expressão / movimento | Onde |
|---|---|---|---|
| **Protagonista (Neo)** | retrato em **meio-tom de pontos redondos** (grade ~6 px, pontos maiores = mais claro), óculos escuros = buraco preto | neutro, sério; o rosto **vira levemente** (¾ → quase frente) entre 0,8 e 2,3 s; no fim vira nuvem e reforma | 0–3 s, 43–45 s, 51–53 s |
| **Mentora (Oráculo)** | **foto real P&B** no visor HUD, grão de filme | sorriso de canto, olhar direto, cigarro; segunda foto com óculos, sorriso calmo; legenda serifada com o nome | 7–10 s, 34–38 s, 69 s |
| **Menino da colher** | nunca aparece: vira **a colher** em partículas que entorta | colher dobra em "J" com anéis de onda em volta (energia da mente) | 26–33 s |
| **Pessoas comuns (chefe, família, alguém)** | silhuetas de corpo inteiro em partículas, translúcidas, com **rótulo + fio + alvo** acima (APROVAR · CONCORDAR · CONFIRMAR) | paradas; uma a uma se acendem; depois se dissolvem para os lados | 55–60 s |
| **Você (o espectador)** | silhueta em partículas mais densa, **núcleo brilhante no peito** | seta de partícula sai da mão (→), depois cai (↘); no fim o núcleo brilha e explode em estrelas | 61–73 s |
| **Coração** | nuvem que se condensa em coração com eixo central brilhante | pulsa de densidade, não de tamanho | 39–42 s |

Regra para os nossos vídeos: **o personagem central vira meio-tom ou partícula; pessoa real só em foto de arquivo dentro do visor HUD.** Expressão humana real vem só da foto; figura de partícula não tem rosto, a emoção vem do movimento (juntar = certeza, espalhar = dúvida).

## 5. Elementos (biblioteca de peças) — ver `elementos.jpg`
1. **Etiqueta do topo (pílula)**: caixa alta mono, espaçamento enorme (~0,5 em), cinza claro `#BFBFBF`, borda 1 px cinza `#3A3A3A`, cantos 100 % arredondados, fundo preto; centralizada em y ≈ 5 % (metade de cima). Texto = capítulo: `MATRIX · 1999` → `A VISITA AO ORÁCULO` → `PISTA 1 · A PLACA` → `DELFOS · GRÉCIA ANTIGA` → `PISTA 2 · A COLHER` → `PISTA 3 · O ORÁCULO` → `O FIM DO FILME` → `E VOCÊ?`. Troca com fade 0,2 s.
2. **Visor de arquivo (foto real)**: foto P&B ~84 % da largura, 4:3 ou 1:1; cabeçalho preto acima `● ARQUIVO 02 · O ORÁCULO` (mono, bolinha branca); **cantos em L** brancos 2 px nos 4 cantos; **borda de pontinhos** (matriz de pontos tipo LED) ao redor; embaixo **título serifado itálico** ("O Oráculo", tipo Playfair/Instrument Serif itálico, branco) + **crédito mono minúsculo espaçado** (`THE MATRIX · 1999 · WARNER BROS.` em cinza `#7A7A7A`).
3. **Retrato em meio-tom**: pontos redondos em grade regular; tamanho do ponto ∝ luz. Com etiqueta lateral fina (`NEO` + fio diagonal até o rosto).
4. **Chuva de código**: colunas verticais finas de caracteres (katakana, números, símbolos) **cinza, não verde**, opacidade 30–70 %, caindo devagar; só no primeiro ato e na virada "o fim do filme" (46–47 s, mais densa).
5. **Nuvem de partículas**: 1.000–1.500 pontos brancos (área típica 6 px, p90 34 px a 720 p), brilho variado (p99 234), alguns com glow; forma objetos (placa, templo, colher, coração, pessoas, seta, interrogação) e **palavras serifadas** (TEMET NOSCE, NÃO).
6. **Texto em partícula + máquina de escrever**: palavra serifada grande (Didone/serifa pesada) feita de pontos, dentro de moldura tracejada; embaixo tradução em mono espaçado digitada com cursor bloco `▌`.
7. **Rótulo com fio**: texto mono caixa alta → fio vertical 1 px → círculo-alvo pequeno (⊙) tocando a figura.
8. **Círculos de pista**: 3 círculos finos lado a lado (`A PLACA`, `?`, `?`) = checklist de pistas; o resolvido mostra ícone, os outros "?".
9. **Barra de progresso**: `AGUARDANDO CONFIRMAÇÃO… 32%` mono minúsculo + trilho 1 px cinza com preenchimento branco que **não termina** (ideia de esperar aprovação).
10. **Caixa de digitar**: retângulo arredondado borda `#3A3A3A`, rótulo mono acima `PERGUNTE PRIMEIRO A VOCÊ`, texto serifado digitando letra a letra (`o que eu já sei sobre isso?`).
11. **Raios radiais**: linhas finas cinza saindo do centro para as bordas (tipo hiperespaço), aparecem por 0,2–0,5 s **em toda virada importante** (entrada/saída de foto, revelação).
12. **Barra riscada**: diagonal branca fina corta o objeto (colher) = negação ("a resposta nunca esteve na colher").
13. **Linha do tempo de anos**: número serifado grande contando (`1940` → `500 a.C.`) + subtítulo mono `DE MATRIX ATÉ DELFOS · +2.500 ANOS`.

## 6. Movimentos e transições (o coração do estilo) — ver `transicoes/`
| Nome | Como é (quadro a quadro) | Duração |
|---|---|---|
| **Foto entra (abre visor)** | visor nasce com ~60 % do tamanho e cresce até 100 % com ease-out; foto já visível; título serifado entra em fade 0,25 s depois (T03, 4,93→5,30 s) | 4 quadros (0,13 s) + 0,25 s título |
| **Foto sai (desliga TV)** | foto **achata na vertical** até virar uma faixa fina horizontal, a faixa se parte em 2 e some; raios radiais piscam ao mesmo tempo (T05, 10,43→10,57 s) | 4–5 quadros (0,15 s) |
| **Meio-tom → nuvem → palavra** | pontos do rosto se soltam, viram nuvem oval, giram levemente e se reagrupam nas letras de uma palavra serifada (T13, 44,33→44,70 s) | ~11 quadros (0,37 s) |
| **Nuvem → objeto** | pontos espalhados voam e se encaixam no contorno do objeto; mais densos nas bordas; brilho no centro | 0,5–1,0 s |
| **Objeto → linha → nada** | figura colapsa numa linha horizontal brilhante e apaga (6,9 s) | 0,2 s |
| **Silhuetas espalham** | partículas das pessoas escorrem para os lados e para baixo, como areia ao vento (60 s) | ~0,8 s |
| **Explosão final** | núcleo brilhante → estrelas que crescem e desfocam em direção à câmera | 1,5 s |
| **Etiqueta troca** | fade cruzado no lugar | 0,2 s |

Regras: **nunca corte seco**; toda imagem nasce de pontos ou morre em pontos/linha. Uma transição a cada 2–4 s. Os raios radiais marcam as viradas, não são decoração constante.

## 7. Cor, luz e textura
- 100 % monocromático. Preto `#050505`, cinzas `#191919/#3B3B3B/#666665/#939393`, destaque `#D2D2D2`–`#FFFFFF`. **Nenhuma cor de destaque** (nem o verde do Matrix).
- Vinheta radial permanente (centro `#232323`, borda `#040404`).
- Fotos: P&B com contraste alto, grão de filme visível, pretos esmagados.
- Partícula: ponto branco duro com leve glow; densidade varia (borda densa, miolo ralo) para dar volume.
- Meio-tom: pontos redondos regulares (~6 px de passo a 720 p).

## 8. Tipografia
| Uso | Fonte (equivalente livre) | Detalhe |
|---|---|---|
| Legenda da fala | sans grotesca (Inter / SF Pro) | branco; palavras anteriores em Regular, **palavra atual em Bold**; ~32 px a 720 p (≈ 4,4 % da largura de cap); centro em y ≈ 77 %; 1 linha, 2–4 palavras |
| Etiquetas, HUD, créditos | mono (JetBrains Mono / IBM Plex Mono) | caixa alta, tracking ~0,5 em, 9–12 px a 720 p, cinza `#BFBFBF`/`#7A7A7A` |
| Títulos de foto, caixa de digitar, anos | serifa itálica/display (Instrument Serif / Playfair) | branco, itálico nos títulos |
| Palavras em partícula | serifa pesada (Playfair Black / Bodoni) | feita de pontos |

## 9. Legenda (medido)
- Palavra a palavra: cada palavra nova entra (sem pulo, aparece direto) e vira negrito; a anterior volta a Regular. A linha zera a cada 2–4 palavras (frase curta).
- 1,8 trocas/s; intervalo médio 0,56 s. Sempre presente, mesmo sobre foto.

## 10. Som (medido, **não ouvido**)
- Voz masculina PT-BR, narrador calmo de documentário, ~2,7 palavras/s, frases curtas.
- **Trilha contínua por baixo**: o volume nunca cai abaixo de −32 dB nas pausas (só 1 janela de 0,1 s abaixo de −45 dB em 73 s) → cama ambiente/drone sem silêncio.
- 0–3 s: média −15,9 dB, pico −1,1 dB; começa com a voz já no 1º quadro (sem respiro).
- Prováveis SFX nas transições (raios/desliga TV) — confirmar ouvindo antes de copiar.

## 11. Roteiro visual cena a cena (tempo · etiqueta · visual · fala)
| t (s) | Etiqueta | Visual | Fala |
|---|---|---|---|
| 0–2,9 | MATRIX · 1999 | chuva de código + rosto meio-tom (etiqueta NEO) | gancho: "Matrix escondeu a resposta do filme inteiro…" |
| 2,9–5 | MATRIX · 1999 | interrogação de partícula numa moldura (placa) | "…numa placa de cozinha." |
| 5–6,9 | A VISITA AO ORÁCULO | ARQUIVO 01 · A VISITA: foto da cozinha | "Lembra quando Neo vai visitar…" |
| 6,9–7,5 | — | foto colapsa em linha + raios | "…o" |
| 7,5–10,5 | A VISITA AO ORÁCULO | ARQUIVO 02 · O ORÁCULO (foto, push-in) | "…a mulher que todos procuram…" |
| 10,6–13,3 | PISTA 1 · A PLACA | placa em partícula em perspectiva + rótulo "A COZINHA DELA" | "Na cozinha dela, acima da porta…" |
| 13,3–15 | PISTA 1 · A PLACA | ARQUIVO 03 · A PLACA (foto da placa) | "…existe uma placa em latim:" |
| 15–18 | PISTA 1 · A PLACA | TEMET NOSCE em partícula + tradução digitada | "Temet nosce. Conhece-te a ti mesmo." |
| 18–22 | DELFOS · GRÉCIA ANTIGA | templo em partícula com inscrição grega + fio | "A mesma frase que os gregos gravaram…" |
| 22–24,3 | DELFOS · GRÉCIA ANTIGA | contador de anos 1940 → 500 a.C. + foto do templo | "…há mais de 2.500 anos." |
| 24,3–26,4 | — | 3 círculos de pista (1 resolvida, 2 "?") | "E essa não é a única pista." |
| 26,4–31 | PISTA 2 · A COLHER | nuvem → colher entortando + anéis de onda | "um menino entorta uma colher…" |
| 31–33,8 | PISTA 2 · A COLHER | colher reta; nuvem com rótulo "AQUI" | "Não é a colher que entorta. É você." |
| 33,8–38,6 | PISTA 3 · O ORÁCULO | ARQUIVO 04 · A CONVERSA (foto) + texto girando em arco em volta ("NINGUÉM PODE TE DIZER QUEM VOCÊ É") | "ninguém pode te dizer…" |
| 38,7–42,2 | PISTA 3 · O ORÁCULO | nuvem → coração | "É como estar apaixonado…" |
| 42,2–44,5 | — | rosto meio-tom volta | "ela diz a Neo que ele não é" |
| 44,5–46 | — | rosto → nuvem → palavra NÃO | "…e ele acredita." |
| 46,4–48 | O FIM DO FILME | chuva de código densa | "Só no fim do filme…" |
| 48–49,6 | O FIM DO FILME | ARQUIVO 05 · O DESPERTAR (balas paradas) | "Neo descobre que era." |
| 49,6–51 | — | nuvem do rosto + barra AGUARDANDO CONFIRMAÇÃO 32% | "Ele só precisava parar de esperar…" |
| 51–53,3 | — | rosto meio-tom forte + raios | "…que alguém confirmasse." |
| 53,3–55 | E VOCÊ? | ARQUIVO 06 · A ESCOLHA (close) | "E quantas vezes a gente faz o mesmo?" |
| 55–60 | E VOCÊ? | silhuetas com rótulos APROVAR / CONCORDAR / CONFIRMAR | "Espera o chefe aprovar…" |
| 60–64,5 | E VOCÊ? | silhuetas somem; fica 1 figura; seta → depois ↘ | "antes de pedir uma opinião, pergunta primeiro…" |
| 64,5–66,5 | E VOCÊ? | caixa de digitar "o que eu já sei sobre isso?" + interrogação em círculo | pergunta final |
| 66,5–69,2 | — | colher riscada por diagonal | "A resposta nunca esteve na colher." |
| 69,2–70,2 | — | ARQUIVO 02 · O ORÁCULO de novo | "Nem no Oráculo." |
| 70,2–73,3 | — | figura com núcleo brilhante + TEMET NOSCE no topo → explosão de estrelas | "Sempre esteve em você." |

Estrutura: **gancho com mistério (0–5 s) → pistas numeradas (PISTA 1/2/3) → virada (o fim) → espelho no espectador (E VOCÊ?) → fecho circular** (volta à colher, ao Oráculo e ao TEMET NOSCE do começo).

## 12. Como recriar no nosso pipeline (Remotion)
- Base: `motion/ParticulasBurst.tsx` (estender para "partículas que formam alvo": amostrar pontos de uma máscara PNG/SVG/texto e interpolar posição com mola), `motion/TextoDecodifica.tsx` (máquina de escrever mono), `motion/CameraFx.tsx` (push-in 2–4 %/s), `motion/TexturaGrao.tsx` (grão das fotos).
- Meio-tom: pré-processar a foto em Python (grade de círculos, raio ∝ luz) → PNG; animar a dissolução trocando os círculos por partículas.
- Máscaras de objeto: silhueta PNG (recorte de foto livre, `recortar.py`) → amostrar 1.200 pontos → nuvem.
- Fotos de arquivo: nossas fotos livres P&B (`fotos.py`), nunca as do filme.
- Teto de custo: 1.500 partículas em canvas 2D por cena é leve; não usar WebGL.

## 13. Checklist de conferência (rodar no nosso vídeo antes de mostrar)
`python -I 00-Sistema/01-Bin/dissecar.py conferir <nosso.mp4> 02-Referencias/02-Catalogo/06-Dark-Neon-Tech/101_dark-particulas-matrix-legenda-fina` e conferir:
- [ ] cena média 2,4–5,0 s · movimento médio 0,3–0,7 · luz média 10–19 · sat_media ≈ 6 (é ruído do preto: 0 pixel colorido)
- [ ] legenda: intervalo 0,4–0,75 s, palavra atual em negrito, y ≈ 77 %
- [ ] 0 cortes duros; toda entrada/saída por partícula, visor ou linha
- [ ] etiqueta pílula de capítulo em toda cena; mudou o capítulo, mudou a etiqueta
- [ ] fotos só dentro do visor HUD (cabeçalho ARQUIVO NN, cantos em L, título serifado, crédito mono)
- [ ] push-in lento nas fotos; raios radiais só nas viradas
- [ ] fecho circular (o último plano devolve um elemento do gancho)
- [ ] zero cor (nada além da escala de cinza)
