# Livro pop-up que se abre: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Estilo 79 "Livro pop-up de papel" do catálogo Opuscar (02-REFERENCIAS/CATALOGO/_FRAMES/opuscar/79_paper-popup.jpg): só a linguagem (borda creme de corte de faca, peças em camadas, fios). Livro, peças e código são nossos.

## O mecanismo do nosso filme

Cada peça é um plano com textura de canvas (forma pintada com contorno marrom de 26 px, borda creme de 19 px e recheio) e alphaTest 0,5; o plano é transladado para a base ficar no y = 0 e mora num grupo que é a dobradiça. Ela começa deitada para trás (rotation.x = −90°) e levanta com outBack(1,5) em 0,55 s. A metade esquerda do livro gira na lombada: rotation.z = −π·(1 − inOut(k)).

## A cena, em números

- Página 6 × 8 (página dupla 12 × 8); topo do miolo a y = 0,37; capa vermelha #b8322a, miolo #f3e6cc.
- Textura das peças a 220 px por unidade; borda: contorno #5b3a22 (26 px) + creme #fff3dc (19 px).
- Livro abre de 0,2 s a 1,6 s; peças sobem de 1,45 s (céu 11,4 × 5,2) a 3,2 s (flores, 0,07 s entre elas).
- Nuvens descem em 3,0/3,15/3,3 s e a faixa do título em 3,6 s, com mola: 7·e^(−5k)·cos(11k), k em 1,1 s.
- Câmera: elevação 58° → 13° (inOut de 0,2 a 3,6 s) e +9° no fim; distância 15 → 17,2 (+1,6 no fim); azimute 0 → −9° e depois +15°; alvo (2,6; 0,2; 0) → (0; 2,2; −0,6).
- Luz: hemisférica #fff1dc/#5c3d22 0,75; chave #ffe2b8 2,6 em (−6, 11, 8) com sombra 4096; contraluz #bcd8ff 0,7. FOV 30, 10 subquadros, sem bloom.

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.6 s, 1.8 s, 2.8 s, 4.2 s, 6.0 s, 8.4 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-FERRAMENTAS/Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Borda creme grossa com contorno escuro fora: é o que faz o papel parecer recortado.
- Capa com título dourado legível com o livro fechado (primeiro quadro bom para capa).
- Câmera termina na altura dos olhos do pop-up, levemente de baixo: dá escala de maquete.
- Página com caminho de areia pintado liga a casa à placa.

## Erros do caminho

- Título da capa saiu de cabeça para baixo: o plano precisa de rotation.set(π/2, 0, π).
- Câmera perto demais cortava a faixa do título: distância final 17,2 e alvo em y = 2,2.

## Limites conhecidos

- As peças não dobram em V como um pop-up real; levantam por dobradiça simples.
- O verso das peças repete a pintura (câmera nunca vê por trás).
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.6 1.8 2.8
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0, expo: 1.05, vig: 0.32, env: 0.55, contraste: 0.16 });
E.fundoGradiente([[0, '#5a3d27'], [0.55, '#2c1c12'], [1, '#140c07']], 0.5, 0.35, 0.85);
scene.add(new THREE.HemisphereLight('#fff1dc', '#5c3d22', 0.75));
const key = E.luzChave('#ffe2b8', 2.6, new THREE.Vector3(-6, 11, 8), 9, 4096);
const rim = new THREE.DirectionalLight('#bcd8ff', 0.7); rim.position.set(7, 5, -8); scene.add(rim);
const T = { abre: [0.2, 1.6], fim: 7.1 };
for (const p of pecas) { const k = outBack((t - p.t0) / 0.55, 1.5); p.g.children[0].rotation.x = -Math.PI / 2 * (1 - k) * 0.995; p.g.visible = t > p.t0 - 0.05; }
const k = cl((t - p.t0) / 1.1); const mola = k <= 0 ? 1 : Math.exp(-5 * k) * Math.cos(k * 11);
const kc = inOut(ss(t, 0.2, 3.6));
const az = THREE.MathUtils.degToRad(mix(0, -9, ss(t, 0, 4)) + 15 * ss(t, 3.6, 9));
const el = THREE.MathUtils.degToRad(mix(58, 13, kc) + 9 * ss(t, T.fim, 9));
const d = mix(15, 17.2, kc) + 1.6 * ss(t, T.fim, 9);
const alvo = new THREE.Vector3(mix(2.6, 0, kc), mix(0.2, 2.2, kc), mix(0, -0.6, kc));
camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.0, 2.5));
if (a1 > 0.01) { c.save(); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 24 * S; texto(c, 'ERA UMA VEZ UM PROGRAMA', W / 2, 150 * S, { tam: 60 * S, peso: 900, cor: '#fff3dc', alfa: a1, alinha: 'center' }); texto(c, 'que ninguém conseguia instalar…', W / 2, 205 * S, { tam: 34 * S, peso: 700, cor: '#ffd98a', alfa: a1, alinha: 'center' }); c.restore(); }
const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = 30 * S; texto(c, 'ATÉ VIRAR HISTÓRIA', W / 2, (930 + dy) * S, { tam: 58 * S, peso: 900, cor: '#fff3dc', alfa: a3, alinha: 'center' }); texto(c, 'DE 3 CLIQUES', W / 2, (1000 + dy) * S, { tam: 58 * S, peso: 900, cor: '#f2c86a', alfa: a3, alinha: 'center' }); c.restor …
```
