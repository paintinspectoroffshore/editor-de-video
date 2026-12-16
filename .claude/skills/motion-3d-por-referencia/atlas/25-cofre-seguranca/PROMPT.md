<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: cofre, escudo holográfico, roda de seis raios e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: mecanismo fechado que se destrava em etapas, muda o led e revela o conteúdo com luz dourada.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-25`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Cofre de aço em luz dramática", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um cofre de aço escovado com rebites, dobradiças e porta redonda com roda de seis raios. A roda gira, oito travas recuam, o led muda de vermelho para verde e a porta abre revelando um escudo verde holográfico cercado de cartões de dados, com luz dourada e poeira.

## Meu tema

- **O que é protegido:** [Dados, dinheiro, senhas.]
- **Os 3 passos:** [Verbos curtos.]
- **O que aparece dentro:** [Um símbolo e 3 a 4 cartões.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Cofre que abre).**

## O visual

- Três tempos encadeados (gira, solta, abre) mostram o mecanismo em câmera quase parada; no fim a câmera entra pela porta.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Moldura quadrada 5,6 com furo raio 1,92; porta cilíndrica articulada à esquerda.
- Roda gira 3,4 voltas em 1,3 s; oito travas recuam 0,6.
- Porta abre 100° em 1,7 s; luz dourada e poeira.
- Aço com mapa de rugosidade em ruído.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
