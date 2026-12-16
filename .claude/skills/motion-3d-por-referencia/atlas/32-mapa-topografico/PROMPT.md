<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: alfinete, pico nevado, vale e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: mapa plano que ganha relevo e vira bloco em camadas, com duas rotas comparadas.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-32`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Mapa topográfico com curvas de nível", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Uma folha de mapa vista de cima mostra curvas de nível; o relevo sobe e vira um bloco 3D com laterais em camadas de terra enquanto a câmera inclina. Duas rotas se desenham entre dois alfinetes: a reta que sobe o pico e a que contorna o vale.

## Meu tema

- **Os dois caminhos:** [Nome e subtítulo de cada um.]
- **O lugar:** [Nome no rodapé do mapa.]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Mapa topográfico que ganha relevo).**

## O visual

- Curvas de nível e tinta hipsométrica no material PBR (onBeforeCompile).
- Bloco de relevo que cresce com laterais em estratos sobre uma folha de mapa.
- Câmera de cima que inclina para a oblíqua; rotas que se desenham com cabeça brilhante.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Relevo 20 × 13 com 280 × 182 segmentos; picos (x, z, altura, sigma): (0; 0,3; 3,4; 1,9), (−3,6; −3,3; 1,9; 1,5), (4,4; 3,6; 2,1; 1,6), (6,4; −4; 1,5; 1,3), (−6,2; 3,8; 1,2; 1,4).
- Cores: verde (0,52; 0,74; 0,42) → creme → ocre → marrom → neve acima de 3,0; curvas marrom-escuro a cada 0,2 e mestras a cada 1,0; grade azul a cada 2.
- Laterais: 4 faixas do contorno até y −1 com textura de estratos; folha 30 × 21 com moldura, coordenadas, rosa dos ventos e "mapa ilustrativo".
- Tempos: curvas aparecem 0,3–1,0 s; relevo sobe 1,1–3,0 s; alfinetes 2,6 s; rota vermelha 3,0–4,5 s; azul 4,8–6,5 s; ponto azul percorre o vale 6,6–8,8 s; fecho 6,9 s.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
