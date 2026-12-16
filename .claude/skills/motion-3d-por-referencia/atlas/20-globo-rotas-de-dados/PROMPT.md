<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: globo, planeta terra, continente e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: volume coberto de pontos em que lugares acendem e arcos de luz os ligam, com contador e frase.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-20`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Globo de pontos com arcos de luz", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um globo azul-noite coberto de pontos que desenham os continentes. Doze cidades acendem uma a uma, arcos de luz as ligam e pacotes de dados viajam pelos arcos enquanto a Terra gira. Um contador sobe e a cena fecha com uma frase.

## Meu tema

- **O que viaja:** [Dados, pedidos, entregas.]
- **As cidades (6 a 14):** [NOME + latitude/longitude.]
- **As rotas:** [Pares de cidades; a primeira é o hub.]
- **Título e frase final:** [Duas linhas cada.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Globo com rotas de dados).**

## O visual

- Continentes viram pontos amostrados numa esfera, as cidades nascem em ordem e cada rota cresce como um fio de luz com um pulso que corre por ela.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Raio do globo 2; 32.000 pontos candidatos em espiral de Fibonacci, só os dentro de 13 polígonos de continente viram ponto.
- Arcos: Catmull-Rom sobre a esfera, tubo de raio 0,0095 com shader aditivo.
- Giro de 0,85 a -2,45 rad; câmera de 13,2 a 11,2, globo à direita.
- Paleta: fundo azul-noite, pontos azuis, rotas ciano e rosa.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
