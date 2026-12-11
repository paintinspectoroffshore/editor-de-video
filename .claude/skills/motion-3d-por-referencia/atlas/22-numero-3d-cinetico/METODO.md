# Número 3D que conta: como este motion foi feito

*Aprovado em 11/12/2026. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio, com texto extrudado de verdade (TextGeometry).

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Tipografia cinética e materiais de vidro e metal em estúdios como a ManvsMachine (https://motionarray.com/learn/motion-design/studio-spotlight-manvsmachine/) e vídeos técnicos com tipografia em movimento (https://advids.co/case-studies/honeywell-advids-premium-launch-video-for-high-impact-technology-demonstration). Só a técnica; texto, cor e código são nossos.

## O mecanismo do nosso filme

Cada casa decimal tem os dez dígitos modelados; a cada instante só o certo fica visível. O estouro dispara anéis, confete e pulso de escala.

## A cena, em números

- Fonte Inter Black convertida em typeface só com os glifos usados; profundidade 0,7, chanfro 0,09.
- Contagem de 0 a 247 em 3,7 s, entrada escalonada.
- 260 confetes instanciados com gravidade; 3 anéis crescem do estouro.
- Reflexo falso: grupo espelhado sob o chão e véu escuro 2D.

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

- Modelar os dígitos uma vez e alternar visibilidade.
- Metal liso (rugosidade 0,13) com ambiente de estúdio.
- Reflexo falso em vez de Reflector.
- Aberração cromática leve na pós.

## Erros do caminho

- O bloom criava um xadrez fantasma; filtro refeito.
- Com a câmera perto o "%" saía do quadro; distância 12,6.
- O brilho estourava os dígitos; bloom caiu para 0,38.

## Limites conhecidos

- Só numerais, "+" e "%" na fonte embarcada.
- Número final fixo no código.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 1 3 5
node render.mjs video
```
