<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: casinha, pinheiro, cerca, morro e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: pop-up de papel: a base abre e as peças recortadas levantam uma a uma, faixa de título em fios.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-29`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Livro pop-up de papel recortado", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um livro vermelho fechado sobre uma mesa de madeira se abre e as peças de papel recortado (céu, morros, casa, pinheiro, árvores, cerca, placa, flores) levantam uma a uma como num livro pop-up; nuvens e a faixa do título descem penduradas em fios.

## Meu tema

- **A história:** [Título do capítulo e a frase de abertura.]
- **Os personagens/peças:** [Até 8 recortes: casa, árvore, placa…]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Livro pop-up que se abre).**

## O visual

- Peças de papel com borda creme de corte de faca, levantando uma a uma por dobradiça na base.
- Livro que abre na lombada; nuvens e título pendurados em fios descendo com mola.
- Luz quente de mesa, sombras macias, câmera que desce de cima até a altura dos olhos.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Página 6 × 8 (página dupla 12 × 8); topo do miolo a y = 0,37; capa vermelha #b8322a, miolo #f3e6cc.
- Textura das peças a 220 px por unidade; borda: contorno #5b3a22 (26 px) + creme #fff3dc (19 px).
- Livro abre de 0,2 s a 1,6 s; peças sobem de 1,45 s (céu 11,4 × 5,2) a 3,2 s (flores, 0,07 s entre elas).
- Nuvens descem em 3,0/3,15/3,3 s e a faixa do título em 3,6 s, com mola: 7·e^(−5k)·cos(11k), k em 1,1 s.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
