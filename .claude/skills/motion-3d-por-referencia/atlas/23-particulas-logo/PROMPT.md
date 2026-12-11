Quero um motion graphic 3D no estilo "Partículas na GPU em brilho aditivo", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Setenta mil pontos de luz flutuam no escuro, entram em espiral e formam o logo "X-GO" em degradê ciano, violeta e rosa. Uma onda de choque atravessa o logo, a câmera se aproxima e uma frase aparece embaixo.

## Meu tema

- **O texto ou logo:** [Até 6 letras.]
- **A paleta:** [Três cores.]
- **A frase de apoio:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 8 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Partículas formando o logo).**

## O visual

- O texto é desenhado num canvas 2D, os pixels cheios viram posições-alvo e cada partícula tem origem, atraso e velocidade aleatórios; o shader interpola.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- 72.000 pontos; 84% vão para o logo, o resto é poeira.
- Texto em Inter Black 400 px, amostrado de 2 em 2 px.
- Atraso de 0,9 a 3,0 s por partícula, duração 1,9 s.
- Onda de choque aos 4,4 s empurra z e aumenta o brilho.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
