<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: montanha, pico nevado, pinheiro, bandeira e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: ilha low-poly que brota e um caminho que acende etapa por etapa até o topo, câmera orbitando.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-30`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Mundo low-poly facetado ao entardecer", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma ilha low-poly facetada sobe do mar ao entardecer com uma montanha de pico nevado; árvores brotam, e uma luz quente sobe a trilha em espiral acendendo bandeiras de etapa até a bandeira X-GO no topo, com a câmera orbitando.

## Meu tema

- **As etapas:** [3 etapas + a meta no topo.]
- **A marca na bandeira do topo:** [Até 6 caracteres.]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Montanha low-poly com trilha).**

## O visual

- Tudo facetado (flatShading) com cor por face pela altura: grama, rocha, neve.
- Trilha tracejada colada na encosta por raios; luz quente subindo e acendendo bandeiras.
- Entardecer rosa-lilás, névoa, câmera orbitando 110° e subindo no fim.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Base: cilindro 8,2/7,2 × 1,2 em 14 lados; montanha: cone raio 5,2, altura 7,6, 11 lados × 6 anéis; neve acima de 78% da altura, rocha acima de 50%.
- 46 árvores (tronco + 2 cones) num anel de raio 5,4 a 7,1; 3 casinhas com janela emissiva; mar 90 × 90 em 46 × 46 com ondas de senos e flatShading.
- Trilha: espiral de 2,1 voltas, tubo 0,045, traço fract(u·90) > 0,45; aceso = 4,0/2,6/1,1 (passa do limiar do brilho).
- Tempos: ilha sobe 0–1,3 s (outBack 1,1, de y −7,5); árvores 0,9–1,8 s; título 1,4 s; luz sobe 2,1–7,0 s (inOut); etapas em 24%, 50%, 74% e 100%.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
