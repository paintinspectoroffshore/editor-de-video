<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: palavras têm peso e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: letras de plástico com física de peso: caem, quicam, e a última muda todas as outras.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-33`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Tipografia física em plástico brilhante", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Letras 3D de plástico colorido caem num estúdio de fundo infinito pêssego, quicam e balançam até parar formando "PALAVRAS TÊM"; por último cai "PESO", grande e azul-marinho, que achata no impacto, faz as outras letras pularem, levanta poeira e treme a câmera.

## Meu tema

- **A frase:** [3 palavras; a última é a pesada.]
- **Cores:** [Até 6 cores de plástico.]
- **Legenda final:** [Uma linha curta.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Letras que caem com peso).**

## O visual

- Letras 3D de plástico com clearcoat caindo em estúdio de fundo infinito.
- Quiques e balanço amortecido analíticos; a palavra pesada sacode as outras.
- Poeira, tremor de câmera e achatamento no impacto.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Fonte Inter 900 convertida para typeface (inter900.typeface.json) só com os glifos usados; TextGeometry com profundidade 0,36·tamanho e chanfro 0,04/0,035.
- "PALAVRAS" tamanho 1,55 em z −2,6, de 5,5–7,5 de altura, uma a cada 0,09 s desde 0 s; "TÊM" 1,55 em (x −3,7; z 1,4) a partir de 1,85 s; "PESO" 2,3 em (x 2,3; z 1,5) de 16 de altura em 3,5 s (impacto ≈ 4,5 s).
- Cores: #ff6b5e, #ffc23d, #2ec4b6, #9b7bff, #ff8fb8, #4f9dff; TÊM #2ec4b6; PESO #1c2a4a (clearcoat 1).
- Fundo infinito: plano reperfilado (piso → curva de raio 5 → parede) #f6d2c0; poeira de 500 pontos por 1,5 s; achatamento do PESO 12% com e^(−14t).

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
