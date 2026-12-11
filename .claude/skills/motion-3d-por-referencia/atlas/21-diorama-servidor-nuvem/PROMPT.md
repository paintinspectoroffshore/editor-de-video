Quero um motion graphic 3D no estilo "Diorama flutuante em argila digital", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma ilha de grama flutuando num céu claro, com três servidores azuis de luzes piscando, uma nuvem de esferas brancas e um celular na frente. Cabos ligam tudo e pacotes coloridos viajam do servidor à nuvem e ao celular. Tudo nasce com salto elástico, como argila.

## Meu tema

- **O sistema:** [3 a 4 componentes ligados por fluxo.]
- **Os componentes:** [NOME + uma linha.]
- **Título e frase final:** [Duas e três linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Ilha do servidor e da nuvem).**

## O visual

- Cada elemento entra com salto elástico em ordem de leitura (ilha, servidores, nuvem, cabos, celular) e só depois os dados fluem.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Ilha em octógono, raio 4,3, rocha deformada por ruído, 4 árvores, 18 flores.
- Três servidores com ventilação e LEDs em fases diferentes.
- Nuvem de 7 esferas; 16 pacotes cúbicos em 4 cabos.
- Câmera isométrica suave: azimute 38° → 14°, distância 35 → 38.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
