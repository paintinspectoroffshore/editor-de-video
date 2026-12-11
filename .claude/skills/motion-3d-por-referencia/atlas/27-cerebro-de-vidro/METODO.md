# Cérebro de vidro com sinapses: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Vidro e luz tratados com cuidado como no filme "Imagination Machine" da Bombay Sapphire (https://www.creativebloq.com/3d/creating-imagination-machine-bombay-sapphire-21410688) e em casos de vidro fotorrealista (https://advids.co/case-studies/honeywell-advids-premium-launch-video-for-high-impact-technology-demonstration). Só a estrutura; cérebro, rede e código são nossos.

## O mecanismo do nosso filme

Uma casca transparente com bordas luminosas envolve uma rede de pontos e arestas cujo brilho depende do tempo; os nós aparecem do centro para fora.

## A cena, em números

- Cada hemisfério é uma icosfera nível 6 deformada por ondas e achatada na face interna.
- 190 neurônios instanciados, 3 vizinhos por nó, arestas menores que 0,62.
- Shader das arestas: pulso de cabeça estreita com fase por aresta.
- Câmera quase parada, z 13 a 11; cérebro gira de 1,35 a 0,35 rad.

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

- Casca com reflexo de ambiente mais borda aditiva: volume sem refração real.
- Rede por dentro, não só na superfície.
- Fonte do número na própria caixa.
- Ciano e rosa para os dois tipos de nó.

## Erros do caminho

- A casca ficou facetada sem vértices unidos; resolvido com mergeVertices.
- Dois blobs separados lembravam um cogumelo; hemisférios achatados e encostados.
- Deformação forte demais virava cristal; amplitude baixou.

## Limites conhecidos

- Anatomia estilizada.
- Neurônios e conexões ilustrativos.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
