<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: fita cassete, palmeira, sol listrado e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: grade neon em fuga, título cromado, objeto de arestas neon que sobe do horizonte.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-31`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Retrô synthwave em wireframe neon", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma estrada de grade magenta corre até um sol listrado entre montanhas de linhas neon e palmeiras em silhueta; uma fita cassete de arestas neon sobe do horizonte, para na frente da câmera e gira no fim. Título cromado anos 80.

## Meu tema

- **O ano ou a época:** [Ex.: 1986, anos 90.]
- **O objeto neon:** [Fita, disquete, videogame…]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Estrada synthwave anos 80).**

## O visual

- Grade magenta correndo no shader, montanhas de linhas nos lados, sol listrado com halo.
- Objeto em arestas neon (EdgesGeometry com cor HDR) e corpo escuro opaco.
- Título cromado anos 80 em canvas 2D; câmera baixa com balanço suave.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Grade de 2 unidades; linha magenta (1,0; 0,18; 0,75) que vira ciano acima de y 2–11; bordas da estrada em |x| = 4,2 ciano ×3; faixa central amarela tracejada a cada 6.
- Sol: plano 34 × 34 em (0, 11, −108), degradê rosa → amarelo ×2,4, faixas cortadas na metade de baixo (fract(y·11 + t·0,5) < 0,18 + k·0,55).
- 14 palmeiras-cartão (canvas rosa com recheio escuro) que voltam para o fundo a cada 126 unidades; 700 estrelas.
- Fita: caixa 6,4 × 4 × 0,7 opaca escura + EdgesGeometry em ciano (0,25; 2,6; 3,2); janela rosa; carretéis dourados girando; etiqueta nos dois lados.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
