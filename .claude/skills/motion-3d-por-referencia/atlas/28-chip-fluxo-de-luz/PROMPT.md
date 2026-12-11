Quero um motion graphic 3D no estilo "Placa de circuito em luz de néon", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma placa de circuito azul-petróleo com serigrafia, pinos dourados e capacitores, vista de câmera baixa que sobe. No centro, um processador metálico "X-GO" bate como um coração e dele saem dezenas de trilhas de cobre com pulsos de luz até pequenos componentes nas pontas.

## Meu tema

- **O componente central:** [Processador, GPU, modem.]
- **A marca no chip:** [Até 6 caracteres.]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Chip e placa com fluxo de luz).**

## O visual

- Cada pino do processador gera uma trilha de três trechos e um shader faz um pulso de luz correr por ela, com fase própria.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Placa 19 × 11,5; chip 2,9 × 2,9 com 56 pinos; 56 trilhas em 3 trechos.
- Pulso de cabeça estreita (potência 26); trilhas acendem em sequência de 0,035 s.
- Câmera de 17° a 40° de elevação, distância 15 a 21.
- 16 capacitores, 4 chips extras e 40 dedos dourados.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
