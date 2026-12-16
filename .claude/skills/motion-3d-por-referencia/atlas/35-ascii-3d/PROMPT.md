<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: foguete, torre de lançamento, decolagem e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: cena 3D desenhada inteira em caracteres de texto, com legenda de terminal.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-35`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "3D renderizado em caracteres ASCII", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma cena 3D comum (foguete branco e vermelho na base com torre, contagem, decolagem com fumaça, câmera que segue a subida) é desenhada inteira em caracteres de texto creme e vermelhos sobre fundo preto, com legendas de terminal digitando.

## Meu tema

- **O objeto/ação:** [Foguete, robô, carro… algo com silhueta forte.]
- **Os comandos de terminal:** [2 linhas curtas.]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Foguete em ASCII).**

## O visual

- Cena 3D comum convertida em grade de 160 × 60 caracteres pelo brilho.
- Só creme e vermelho sobre preto.
- Legendas de terminal digitando com cursor.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Grade 160 × 60 (célula 12 × 18 px), Inter 700 a 92% da altura da célula, creme rgba(242,234,216, 0,35 + 0,65·brilho), vermelho #ff3b2f, fundo #050505.
- Foguete: corpo 0,55 × 4,2 branco, bico 1,4 vermelho, faixa, janela, bocal, 3 aletas vermelhas, chama cone 0,42 × 2,4 cor (3; 0,5; 0,2); torre treliçada 7,5 com braço que abre 1,4–2,2 s.
- Decolagem em 2,6 s com aceleração 4,2 (y = ½·4,2·(t − 2,6)²); tremor 1,9–4,1 s; 220 bolhas de fumaça a cada 0,03 s desde 2,15 s, que crescem e escurecem de 0,62 para 0,1 em 3,5 s.
- Câmera: ângulo 0,5 → 0,15 rad, distância 13 → 18, altura 2,5 + 0,8·y do foguete até 7,0 s; depois para e o foguete sai pelo alto; FOV 34.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
