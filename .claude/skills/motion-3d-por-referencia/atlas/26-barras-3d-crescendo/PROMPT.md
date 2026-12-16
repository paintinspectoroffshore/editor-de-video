<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: moeda dourada e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: barras arredondadas que crescem com estouro, etiqueta que conta e linha de tendência com seta.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-26`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Infográfico 3D claro e colorido", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Seis barras arredondadas, de azul a rosa, crescem com leve estouro sobre uma plataforma branca, cada uma com etiqueta de valor que conta. Uma linha de tendência azul cresce acima das barras terminando numa seta, e moedas douradas giram ao fundo.

## Meu tema

- **A série:** [6 pontos com rótulo e valor.]
- **Título:** [Duas linhas.]
- **A paleta:** [Uma cor por barra.]
- **Formato:** 1080×1920 (vertical 9:16), 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Barras 3D crescendo).**

## O visual

- Cada barra cresce em função do tempo com estouro suave e a linha de tendência é revelada por drawRange acompanhando a seta.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Barras 1,1 de largura, passo 1,5, cantos raio 0,14.
- Linha Catmull-Rom, tubo raio 0,09, revelada em 3,2 s.
- Câmera distante (36 a 42) para caber em 9:16.
- Fundo claro, luz quente de chave, recorte azul.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
