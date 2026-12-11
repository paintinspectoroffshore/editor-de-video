# Partículas formando o logo: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 8 s, 1920×1080, 24 quadros por segundo, sem áudio. Toda a animação das partículas roda na GPU, em função do tempo.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Gráficos procedurais da ManvsMachine (https://motionarray.com/learn/motion-design/studio-spotlight-manvsmachine/) e a limpeza minimalista do Ordinary Folk (https://3dvf.com/actualite-25596-ordinary-folk-nouvelle-bande-demo-motion-design-et-animation-html/). Só o espírito; método e código são nossos.

## O mecanismo do nosso filme

O texto é desenhado num canvas 2D, os pixels cheios viram posições-alvo e cada partícula tem origem, atraso e velocidade aleatórios; o shader interpola.

## A cena, em números

- 72.000 pontos; 84% vão para o logo, o resto é poeira.
- Texto em Inter Black 400 px, amostrado de 2 em 2 px.
- Atraso de 0,9 a 3,0 s por partícula, duração 1,9 s.
- Onda de choque aos 4,4 s empurra z e aumenta o brilho.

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

- Tudo no shader de vértices.
- Brilho aditivo com tamanho em pixels e bloom forte.
- Cores por posição em x.
- Câmera começa longe e entra.

## Erros do caminho

- Partículas apagadas; brilho e tamanho subiram.
- Um bloco de brilho por ruído numérico; filtro refeito.

## Limites conhecidos

- O logo é texto, não vetor.
- Pontos perto da câmera ficam grandes.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
