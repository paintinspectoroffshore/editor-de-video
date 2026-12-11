# Celular explodido em camadas: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio. Um celular se abre em camadas ao longo da espessura, as camadas ficam empilhadas na vertical, cada uma ganha uma chamada numerada e tudo se remonta.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Vista explodida de produto, como descrita em https://xo3d.co.uk/resources/3d-animation/product-animation/exploded-animations/ e nos exemplos reunidos em https://advids.co/blog/30-creative-3d-exploded-view-video-examples-to-showcase-technical-insights (só a estrutura do estilo; objeto, paleta, textos e código são nossos).

## O mecanismo do nosso filme

Um objeto plano feito de lâminas se separa ao longo da espessura. Para a pilha ficar legível, o objeto tomba para a horizontal enquanto abre: a espessura vira altura e cada camada ocupa uma faixa própria.

## A cena, em números

- Celular 3,0 × 6,2 unidades, cantos de raio 0,46; afastamento entre camadas 1,55.
- Tomba de -0,12 a -1,32 rad em x ao abrir; câmera sobe de 9° a 19° e recua de 17,5 a 28.
- Alvo da câmera começa deslocado para o título caber à esquerda.
- Paleta: fundo escuro azulado, recortes ciano e rosa, chamadas em seis cores.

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

- Tombar o objeto ao abrir: de frente as camadas se sobrepõem.
- Chão só de sombra e brilho radial, não um disco refletivo.
- Chamadas em coluna à direita, ordenadas pela altura na tela.
- Vidro com transparência e verniz: o papel de parede aparece por trás.

## Erros do caminho

- Com afastamento 0,92 as camadas de baixo ficavam escondidas; subiu para 1,55.
- O vidro cortava no topo do quadro; o alvo desceu e a distância subiu.
- O título passava por cima do celular; o objeto começa à direita.

## Limites conhecidos

- Camadas simplificadas.
- Números ilustrativos.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
