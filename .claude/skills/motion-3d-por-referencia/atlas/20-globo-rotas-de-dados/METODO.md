# Globo com rotas de dados: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio, com globo de pontos, cidades que acendem e arcos de luz com pulsos.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Mundos 3D que traduzem dados em imagem, como no trabalho de 3D da BUCK (https://buck.co/work/tag/3d); a técnica de globo de pontos e arcos é nossa.

## O mecanismo do nosso filme

Continentes viram pontos amostrados numa esfera, as cidades nascem em ordem e cada rota cresce como um fio de luz com um pulso que corre por ela.

## A cena, em números

- Raio do globo 2; 32.000 pontos candidatos em espiral de Fibonacci, só os dentro de 13 polígonos de continente viram ponto.
- Arcos: Catmull-Rom sobre a esfera, tubo de raio 0,0095 com shader aditivo.
- Giro de 0,85 a -2,45 rad; câmera de 13,2 a 11,2, globo à direita.
- Paleta: fundo azul-noite, pontos azuis, rotas ciano e rosa.

## Pipeline de imagem

1. **Subquadros:** 12 por quadro (3 em rascunho), obturador de 180° e deslocamento de Halton: antisserrilhado e desfoque de movimento.
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas.
3. **Pós:** tom neutro (PBR Neutral), S leve de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR.

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, yuv420p, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`).

## Decisões que definiram o resultado

- Polígonos de continente à mão, sem arquivo de mapa.
- Globo à direita e título à esquerda.
- Rótulo de cidade só aparece quando o ponto está virado para a câmera.
- Arcos baixos: arcos altos viravam anéis soltos.

## Erros do caminho

- O globo saiu pequeno e cortado; enquadramento refeito.
- Arcos altos formavam laços; baixaram.
- O bloom criava um xadrez fantasma; o filtro foi refeito.

## Limites conhecidos

- Continentes aproximados.
- Cidades, rotas e contador ilustrativos.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
