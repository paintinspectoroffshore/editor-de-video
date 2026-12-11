# Cofre que abre: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Materiais fotorrealistas e iluminação dramática em vídeos de tecnologia (https://advids.co/case-studies/honeywell-advids-premium-launch-video-for-high-impact-technology-demonstration). Só a estrutura; o cofre e o código são nossos.

## O mecanismo do nosso filme

Três tempos encadeados (gira, solta, abre) mostram o mecanismo em câmera quase parada; no fim a câmera entra pela porta.

## A cena, em números

- Moldura quadrada 5,6 com furo raio 1,92; porta cilíndrica articulada à esquerda.
- Roda gira 3,4 voltas em 1,3 s; oito travas recuam 0,6.
- Porta abre 100° em 1,7 s; luz dourada e poeira.
- Aço com mapa de rugosidade em ruído.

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

- Câmera quase parada na primeira metade.
- Interior escuro com luz dourada e escudo verde.
- Cartões de dados orbitam o escudo.
- Passos numerados à esquerda.

## Erros do caminho

- O metal saiu lavado; baixei bloom e reflexo.
- Um feixe aditivo parecia um disco chapado e foi removido.
- O escudo girava até ficar de lado; agora só balança.

## Limites conhecidos

- Mostrador sem números legíveis.
- Interior simples.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
