# Linha de montagem: do código ao instalador: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 10 s, 1920×1080, 24 quadros por segundo, sem áudio, com esteira contínua e itens que mudam de aparência por estação.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Máquinas lúdicas da ManvsMachine (https://motionarray.com/learn/motion-design/studio-spotlight-manvsmachine/) e a linguagem de linha de produção em vídeos de produto (https://maverickframe.com/blog/product-animation-use-cases/). Só a estrutura; objetos, cores e código são nossos.

## O mecanismo do nosso filme

Cada item percorre a esteira em função do tempo e a aparência é escolhida pela posição: caixote, cubo compilado, pacote com fita, caixa de instalador.

## A cena, em números

- Esteira de 23 unidades, 3,4 unidades por segundo; item novo a cada 1,15 s.
- Máquinas em x = -3,6 e 3,2; troca de aparência no meio do túnel.
- Câmera segue a entrada, abre (distância 31) e vai ao pedestal.
- Textura da esteira desliza no ritmo dos itens.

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

- Trocar a aparência escondido dentro da máquina.
- Placas 3D com texto em PT-BR em postes.
- Itens 1,4 vez maiores que o tamanho lógico.
- Título embaixo à esquerda.

## Erros do caminho

- Faixas no piso viravam linhas confusas e saíram.
- "INSTALAR" estourava a face da caixa; fonte diminuiu.
- Placas altas saíam do quadro; câmera subiu no final.

## Limites conhecidos

- Interior das máquinas vazio.
- Rolo de fita simplificado.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
