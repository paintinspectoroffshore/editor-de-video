# Chip e placa com fluxo de luz: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Animação de produto com luz e controles iluminados (https://maverickframe.com/blog/product-animation-use-cases/) e a linguagem de luz de vídeos de demonstração de tecnologia (https://advids.co/case-studies/honeywell-advids-premium-launch-video-for-high-impact-technology-demonstration). Só a estrutura; placa e código são nossos.

## O mecanismo do nosso filme

Cada pino do processador gera uma trilha de três trechos e um shader faz um pulso de luz correr por ela, com fase própria.

## A cena, em números

- Placa 19 × 11,5; chip 2,9 × 2,9 com 56 pinos; 56 trilhas em 3 trechos.
- Pulso de cabeça estreita (potência 26); trilhas acendem em sequência de 0,035 s.
- Câmera de 17° a 40° de elevação, distância 15 a 21.
- 16 capacitores, 4 chips extras e 40 dedos dourados.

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

- Cobre fixo por baixo e pulso aditivo por cima.
- Câmera baixa no começo mostra relevo.
- Brilho sob o processador pulsa com o chip.
- Texto da serigrafia gerado em canvas.

## Erros do caminho

- A cena saiu preta: valores inválidos na soma; agora são descartados na lib.
- Trilhas terminavam no mesmo canto e formavam mancha rosa; pontas variam.

## Limites conhecidos

- Trilhas não seguem regras reais de roteamento.
- Componentes das pontas decorativos.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
