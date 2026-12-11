# Barras 3D crescendo: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s em 1080×1920, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Dados traduzidos em objetos 3D como nos trabalhos de 3D da BUCK (https://buck.co/work/tag/3d). Só a ideia; estilo claro, barras e código são nossos.

## O mecanismo do nosso filme

Cada barra cresce em função do tempo com estouro suave e a linha de tendência é revelada por drawRange acompanhando a seta.

## A cena, em números

- Barras 1,1 de largura, passo 1,5, cantos raio 0,14.
- Linha Catmull-Rom, tubo raio 0,09, revelada em 3,2 s.
- Câmera distante (36 a 42) para caber em 9:16.
- Fundo claro, luz quente de chave, recorte azul.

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

- Formato vertical desde o início.
- Etiquetas projetadas do 3D para a tela, contando em sincronia.
- Título e frase final no mesmo lugar.
- Moedas ao fundo só como cor e movimento.

## Erros do caminho

- A câmera cortava as barras; distância subiu para 42.
- A frase final ficava sobre os meses; foi para o topo.

## Limites conhecidos

- Valores ilustrativos.
- Seis barras é o máximo legível.
- Formato único: vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
