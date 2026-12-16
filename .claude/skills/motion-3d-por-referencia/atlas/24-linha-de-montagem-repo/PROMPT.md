<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: caixote de código, instalador, caixa de instalador e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: esteira de brinquedo em que a entrada passa por máquinas e sai transformada num resultado.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-24`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Esteira industrial de brinquedo", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma esteira de brinquedo em tons de pêssego carrega caixotes de código por duas máquinas, uma verde que compila e uma laranja que embrulha. Saem como caixas de instalador e a última sobe num pedestal com botão "INSTALAR" e confete.

## Meu tema

- **O processo:** [3 a 5 etapas.]
- **Os objetos de cada etapa:** [Antes e depois de cada máquina.]
- **Os nomes das placas:** [NOME + linha curta.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 10 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Linha de montagem: do código ao instalador).**

## O visual

- Cada item percorre a esteira em função do tempo e a aparência é escolhida pela posição: caixote, cubo compilado, pacote com fita, caixa de instalador.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Esteira de 23 unidades, 3,4 unidades por segundo; item novo a cada 1,15 s.
- Máquinas em x = -3,6 e 3,2; troca de aparência no meio do túnel.
- Câmera segue a entrada, abre (distância 31) e vai ao pedestal.
- Textura da esteira desliza no ritmo dos itens.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
