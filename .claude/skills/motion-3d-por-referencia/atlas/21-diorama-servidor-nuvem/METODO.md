# Ilha do servidor e da nuvem: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio, com um diorama que se monta peça por peça.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Mundos 3D coloridos e táteis da BUCK (https://buck.co/work/tag/3d), em que a máquina vira cenário. Só a estrutura; objetos, paleta e código são nossos.

## O mecanismo do nosso filme

Cada elemento entra com salto elástico em ordem de leitura (ilha, servidores, nuvem, cabos, celular) e só depois os dados fluem.

## A cena, em números

- Ilha em octógono, raio 4,3, rocha deformada por ruído, 4 árvores, 18 flores.
- Três servidores com ventilação e LEDs em fases diferentes.
- Nuvem de 7 esferas; 16 pacotes cúbicos em 4 cabos.
- Câmera isométrica suave: azimute 38° → 14°, distância 35 → 38.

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

- Salto elástico na entrada: ar de argila e ordem de leitura.
- Rótulos brancos arredondados em posições fixas.
- Frase final à esquerda para não cobrir a ilha.
- Fundo azul claro contrasta com laranja e verde.

## Erros do caminho

- A câmera cortava a nuvem; distância e alvo refeitos.
- Um rótulo estourava a caixa; largura subiu.
- A frase final ficava sobre a ilha; mudou de lugar.

## Limites conhecidos

- Nuvens de fundo estáticas.
- Pacotes sem conteúdo legível.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
