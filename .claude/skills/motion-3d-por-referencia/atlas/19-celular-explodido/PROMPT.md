<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: celular, smartphone, tela oled, módulo de câmera e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: objeto aberto em camadas empilhadas sobre palco escuro com anéis de luz, seis chamadas numeradas, remontagem com frase.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-19`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Vista explodida em camadas, luz de neon", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um celular de vidro e alumínio flutua sobre um palco escuro com anéis de luz ciano e magenta. Ele se abre em seis camadas empilhadas na vertical (vidro, tela OLED, placa com chip, bateria, módulo de câmeras e carcaça) enquanto tomba para a horizontal, ganha seis chamadas numeradas em PT-BR e se remonta fechando com uma frase.

## Meu tema

- **O objeto:** [Algo feito de camadas. Ex.: tablet, cartão, relógio.]
- **As camadas, de fora para dentro (4 a 7):** [NOME CURTO + uma linha.]
- **Título em duas linhas:** [Ex.: "O QUE TEM DENTRO / DO SEU CELULAR".]
- **Frase final:** [Conta as camadas e diz o resultado.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Celular explodido em camadas).**

## O visual

- Um objeto plano feito de lâminas se separa ao longo da espessura. Para a pilha ficar legível, o objeto tomba para a horizontal enquanto abre: a espessura vira altura e cada camada ocupa uma faixa própria.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Celular 3,0 × 6,2 unidades, cantos de raio 0,46; afastamento entre camadas 1,55.
- Tomba de -0,12 a -1,32 rad em x ao abrir; câmera sobe de 9° a 19° e recua de 17,5 a 28.
- Alvo da câmera começa deslocado para o título caber à esquerda.
- Paleta: fundo escuro azulado, recortes ciano e rosa, chamadas em seis cores.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
