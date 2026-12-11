# Medido na referência

*Gerado por `pericia.py`. São números do arquivo, não interpretação. O vídeo é de terceiro: fica em `ref/` e não vai para o código nem para o acervo.*

## Ficha

- 92.38 s · 1080×1920 · 60.00 quadros por segundo · 5543 quadros · com áudio
- Quadros extraídos: `quadros/todos/q00001.jpg` em diante, 540×960, 12.00 qps. **As coordenadas de pixel de `camera.py` e `sonda.py` valem nesse tamanho.**

## Movimento

| Medida | Valor | Como ler |
|---|---|---|
| Amplitude (pico ÷ mediana) | **15.06×** | acima de ~12× o filme soca; abaixo de ~3× é contínuo |
| Quase-parada | **65%** do tempo | acima de 50% segura muito; 0% nunca para (laço, time-lapse, órbita) |
| Picos | **2** em 5.0s, 62.0s | o maior aos 5.5 s; os cortes secos contam como pico |
| Cortes secos | **0** | maior salto entre dois quadros: 46.4 |
| Energia média / mediana | 4.22 / 2.31 | só compare com números desta mesma ferramenta (a régua antiga `pericia-movimento.py` dá outra escala) |

Perfil (um traço por 0,5 s):

```
  0.0s  16.23 #############
  0.5s  13.10 ###########
  1.0s   3.82 ###
  1.5s   3.74 ###
  2.0s  10.06 ########
  2.5s   8.55 #######
  3.0s  14.48 ############
  3.5s  11.63 #########
  4.0s   1.41 #
  4.5s  13.02 ##########
  5.0s  22.56 ##################
  5.5s  34.77 ############################
  6.0s   9.32 ########
  6.5s   1.95 ##
  7.0s   1.90 ##
  7.5s   3.50 ###
  8.0s  20.36 ################
  8.5s   3.49 ###
  9.0s  16.68 #############
  9.5s  10.20 ########
 10.0s   6.83 #####
 10.5s   4.50 ####
 11.0s   4.53 ####
 11.5s  14.56 ############
 12.0s   3.89 ###
 12.5s   3.24 ###
 13.0s   1.12 #
 13.5s   5.41 ####
 14.0s   0.84 #
 14.5s   2.05 ##
 15.0s   1.99 ##
 15.5s   2.13 ##
 16.0s   0.45 
 16.5s   3.98 ###
 17.0s   2.44 ##
 17.5s   0.87 #
 18.0s   3.98 ###
 18.5s   8.35 #######
 19.0s   0.55 
 19.5s   1.89 ##
 20.0s   3.75 ###
 20.5s   2.57 ##
 21.0s   1.28 #
 21.5s   1.98 ##
 22.0s   2.02 ##
 22.5s   1.64 #
 23.0s   0.93 #
 23.5s   3.34 ###
 24.0s   1.63 #
 24.5s   0.67 #
 25.0s   5.23 ####
 25.5s   3.45 ###
 26.0s   2.90 ##
 26.5s   0.29 
 27.0s   1.37 #
 27.5s   1.37 #
 28.0s   1.25 #
 28.5s   1.21 #
 29.0s   4.30 ###
 29.5s   5.54 ####
 30.0s   5.79 #####
 30.5s   0.48 
 31.0s   0.68 #
 31.5s   2.21 ##
 32.0s   2.51 ##
 32.5s   2.60 ##
 33.0s   0.81 #
 33.5s   0.57 
 34.0s   5.69 #####
 34.5s   5.09 ####
 35.0s   2.05 ##
 35.5s   0.65 #
 36.0s   0.32 
 36.5s   0.57 
 37.0s   2.11 ##
 37.5s   2.67 ##
 38.0s   2.55 ##
 38.5s   1.76 #
 39.0s   1.06 #
 39.5s   8.03 ######
 40.0s   0.78 #
 40.5s   5.10 ####
 41.0s   2.90 ##
 41.5s   0.44 
 42.0s   1.75 #
 42.5s   4.25 ###
 43.0s   3.07 ##
 43.5s   0.66 #
 44.0s   2.37 ##
 44.5s   1.86 ##
 45.0s   5.49 ####
 45.5s  13.01 ##########
 46.0s  13.86 ###########
 46.5s   2.15 ##
 47.0s   3.42 ###
 47.5s   0.68 #
 48.0s   2.03 ##
 48.5s   1.05 #
 49.0s  10.42 ########
 49.5s   6.49 #####
 50.0s   2.00 ##
 50.5s   0.66 #
 51.0s   9.66 ########
 51.5s   3.14 ###
 52.0s   1.65 #
 52.5s   0.82 #
 53.0s   2.76 ##
 53.5s   1.95 ##
 54.0s  18.97 ###############
 54.5s   5.46 ####
 55.0s   2.33 ##
 55.5s   1.06 #
 56.0s   1.36 #
 56.5s   1.01 #
 57.0s   3.37 ###
 57.5s   2.36 ##
 58.0s   7.52 ######
 58.5s   5.73 #####
 59.0s   5.08 ####
 59.5s   1.03 #
 60.0s   1.13 #
 60.5s   0.88 #
 61.0s   1.89 ##
 61.5s   1.64 #
 62.0s  25.50 #####################
 62.5s   8.00 ######
 63.0s   2.22 ##
 63.5s   5.68 #####
 64.0s   2.93 ##
 64.5s   1.34 #
 65.0s   2.06 ##
 65.5s   2.47 ##
 66.0s   1.93 ##
 66.5s   2.04 ##
 67.0s   1.76 #
 67.5s   1.81 #
 68.0s   1.19 #
 68.5s   7.93 ######
 69.0s   1.27 #
 69.5s   1.02 #
 70.0s   9.73 ########
 70.5s   2.18 ##
 71.0s   3.01 ##
 71.5s   2.86 ##
 72.0s   4.31 ###
 72.5s   0.64 #
 73.0s   4.57 ####
 73.5s   1.13 #
 74.0s   0.84 #
 74.5s   4.96 ####
 75.0s   1.80 #
 75.5s   0.40 
 76.0s   0.57 
 76.5s   1.17 #
 77.0s   0.45 
 77.5s   0.32 
 78.0s  10.75 #########
 78.5s  14.43 ############
 79.0s   8.27 #######
 79.5s  16.59 #############
 80.0s   2.86 ##
 80.5s   2.71 ##
 81.0s  14.36 ############
 81.5s   2.39 ##
 82.0s   2.65 ##
 82.5s   2.14 ##
 83.0s   2.18 ##
 83.5s   1.83 #
 84.0s   1.45 #
 84.5s   5.53 ####
 85.0s   1.35 #
 85.5s   2.31 ##
 86.0s   4.64 ####
 86.5s   1.60 #
 87.0s   1.32 #
 87.5s   1.27 #
 88.0s   1.46 #
 88.5s   1.97 ##
 89.0s   0.61 
 89.5s   3.71 ###
 90.0s   2.49 ##
 90.5s   5.03 ####
 91.0s   1.17 #
 91.5s   1.43 #
 92.0s   0.19 
```

Os picos, quadro a quadro (a física se conta aqui; a curva inteira está em `energia.csv`):

| Pico | Quadro | Sobe em | Assenta em | É corte? | Quadros consecutivos |
|---|---|---|---|---|---|
| 5.75 s | q70 | 11 quadro(s) = 917 ms | 6 quadro(s) = 500 ms | não | `quadros/pico-01-05.75s.jpg` |
| 62.33 s | q749 | 1 quadro(s) = 83 ms | 4 quadro(s) = 333 ms | não | `quadros/pico-02-62.33s.jpg` |

"Sobe em" e "assenta em" contam os quadros em que a energia fica acima de 20% do pico, antes e depois dele: é o tamanho do soco. Abra a folha de cada pico para ver O QUE se move.

Energia por região do quadro (onde o movimento mora):

```
topo-esq   1.70 ##        topo       3.79 #####     topo-dir   2.29 ###     
meio-esq   5.24 ######    centro     6.47 ########  meio-dir   4.44 #####   
base-esq   4.13 #####     base       6.38 ########  base-dir   3.63 ####    
```

## Planos e câmera

| # | Janela | Câmera (medida) | Energia | Fundo | Lum. p5 / p50 / p95 | R:G:B | Sat. | Foco |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.00–92.42 s | move: desliza 44% da largura, afasta 16% (confiança baixa) | 4.23 | `#191a24` | 0.02 / 0.17 / 0.55 | 1 : 0.83 : 0.92 | 0.47 | tudo nítido de cima a baixo |

A câmera é medida por deslocamento global da imagem: distingue parada, deslize e aproximação. É um indício, não um fato: uma órbita em volta do objeto aparece como deslize, e um plano em que a cena se monta ou muitos objetos entram pode acusar um deslize que não existe. Confirme no olho comparando o fundo em dois quadros distantes do mesmo plano. Lente, altura e ângulo saem de `camera.py`.

## Cor (filme inteiro, em espaço de exibição)

- Luminância: p1 0.017 · p5 0.022 · p25 0.101 · **p50 0.175** · p75 0.279 · p95 0.562 · p99 0.800
- Razão R : G : B = 1 : 0.79 : 0.89 · saturação média 0.47
- Fundo provável: borda `#1a1b24`, cantos `#111713`, meio das bordas `#430f2a` (uniformidade 0.44; cantos mais escuros que o meio = degradê ou vinheta)

Paleta dominante (agrupada em espaço perceptual). **Fatia não é papel:** o acento costuma ser a menor fatia e a cor mais saturada (croma alto).

| Cor | Fatia | Luminância | Croma |
|---|---|---|---|
| `#1f244d` | 22% | 0.15 | 0.07 |
| `#050a0b` | 17% | 0.04 | 0.01 |
| `#1e1a13` | 16% | 0.10 | 0.01 |
| `#453322` | 15% | 0.21 | 0.03 |
| `#664b51` | 14% | 0.32 | 0.03 |
| `#937265` | 9% | 0.47 | 0.04 |
| `#e0bc9d` | 4% | 0.76 | 0.05 |
| `#f60828` | 2% | 0.24 | 0.24 |

## Lente e acabamento

- Nitidez por faixa, do topo à base (1 = a mais nítida): 0.77 · 0.72 · 1.00 · 0.94 · 0.87 → **tudo nítido de cima a baixo**
- Cantos ÷ centro em luminância: 0.35 (abaixo de ~0,85 com fundo liso = vinheta; com fundo em degradê, é o próprio fundo)
- Ruído fino nas áreas lisas: 0.39 níveis (abaixo de ~0,6 = limpo; 1 a 2 = grão leve; acima de 2 = grão forte ou compressão: confira num quadro ampliado)

## Arquivos para ler

- `quadros/folha-1fps.jpg` (visão geral) · `quadros\folha-4fps-01.jpg`, `quadros\folha-4fps-02.jpg`, `quadros\folha-4fps-03.jpg`, `quadros\folha-4fps-04.jpg`, `quadros\folha-4fps-05.jpg`, `quadros\folha-4fps-06.jpg`, `quadros\folha-4fps-07.jpg`, `quadros\folha-4fps-08.jpg` (momentos; 1 quadro = 250 ms)
- `quadros/chave-01.jpg` + `quadros/regua-01.jpg` (é o `q00556.jpg`, 46.25 s)
- Trechos calmos (imagem mais legível): `quadros/calmo-01-26.75s.jpg`, `quadros/calmo-02-41.75s.jpg`, `quadros/calmo-03-60.75s.jpg`, `quadros/calmo-04-75.75s.jpg`, `quadros/calmo-05-92.25s.jpg`

## O que este arquivo NÃO mediu (leia e meça antes de construir)

Tudo o que ficar em adjetivo vira retrabalho. Siga `references/pericia-3d.md` e transforme cada item em número:

- [ ] **Mecanismo** em uma frase e os momentos com janela de tempo (folha de 4 qps).
- [ ] **Câmera:** ortográfica ou perspectiva, lente, altura e ângulo: marque 5 ou mais pontos na régua e rode `camera.py resolver`.
- [ ] **Luz:** direção (pela sombra), razão claro ÷ sombra no herói, densidade e largura da penumbra no chão: `sonda.py`.
- [ ] **Materiais:** largura e cor do brilho, o que reflete o quê.
- [ ] **Proporções:** quanto do quadro o herói ocupa; tamanho dos elementos em relação a ele; escala das texturas.
- [ ] **Como o herói se destaca** e a **área do elemento do soco** (em % do quadro).
- [ ] **Física** dos movimentos principais, contada em quadros (quanto anda, em quantos quadros, passa do ponto?).
- [ ] **O que o filme nunca faz** (cinco itens ou mais).
