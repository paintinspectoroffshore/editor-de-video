<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: cérebro, neurônio, sinapse e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: volume de vidro com borda iluminada e uma rede interna de pontos que acendem e se ligam, com contador.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-27`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Vidro e luz sobre fundo escuro", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um cérebro de vidro azulado, com dobras e borda iluminada em ciano e rosa, gira devagar. Dentro, quase duzentos neurônios acendem e se ligam por fios de luz com pulsos. Um contador sobe até 86 bilhões e a cena fecha dizendo que as IAs se inspiram nisso.

## Meu tema

- **O assunto:** [Cérebro, IA, equipe, comunidade.]
- **O número e a fonte:** [Ex.: 86 bilhões, Herculano-Houzel 2009.]
- **Título e frase final:** [Duas linhas cada.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Cérebro de vidro com sinapses).**

## O visual

- Uma casca transparente com bordas luminosas envolve uma rede de pontos e arestas cujo brilho depende do tempo; os nós aparecem do centro para fora.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Cada hemisfério é uma icosfera nível 6 deformada por ondas e achatada na face interna.
- 190 neurônios instanciados, 3 vizinhos por nó, arestas menores que 0,62.
- Shader das arestas: pulso de cabeça estreita com fase por aresta.
- Câmera quase parada, z 13 a 11; cérebro gira de 1,35 a 0,35 rad.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
