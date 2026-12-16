# Foguete em ASCII: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Referências 80, 82 e 85 do catálogo (02-Referencias/02-Catalogo/10-Pixel-Retro/80_ascii-pontos-helicoptero-tempestade etc.) e a ideia do AsciiEffect do three.js (licença MIT). Conversão própria em canvas 2D.

## O mecanismo do nosso filme

A cena é renderizada normalmente pela lib (subquadros, tom). No overlay, o quadro pronto é reduzido para 160 × 60 células num canvas pequeno; para cada célula, o brilho (com gama 0,8) escolhe um caractere da rampa " .,:;-~=+*xX#%@" e células vermelhas (r > 0,3 e r > 1,7·g e r > 1,7·b) viram caractere vermelho. Depois vêm as legendas de terminal.

## A cena, em números

- Grade 160 × 60 (célula 12 × 18 px), Inter 700 a 92% da altura da célula, creme rgba(242,234,216, 0,35 + 0,65·brilho), vermelho #ff3b2f, fundo #050505.
- Foguete: corpo 0,55 × 4,2 branco, bico 1,4 vermelho, faixa, janela, bocal, 3 aletas vermelhas, chama cone 0,42 × 2,4 cor (3; 0,5; 0,2); torre treliçada 7,5 com braço que abre 1,4–2,2 s.
- Decolagem em 2,6 s com aceleração 4,2 (y = ½·4,2·(t − 2,6)²); tremor 1,9–4,1 s; 220 bolhas de fumaça a cada 0,03 s desde 2,15 s, que crescem e escurecem de 0,62 para 0,1 em 3,5 s.
- Câmera: ângulo 0,5 → 0,15 rad, distância 13 → 18, altura 2,5 + 0,8·y do foguete até 7,0 s; depois para e o foguete sai pelo alto; FOV 34.
- Luz: chave branca 3,2 em (−8, 14, 10); hemisférica 0,5; luz da chama 22·fogo; 8 subquadros; contraste 0,3; sem bloom nem vinheta (o ASCII já é o acabamento).
- Legendas digitam a 22–34 caracteres/s com cursor piscando a 3 Hz.

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.8 s, 2.3 s, 3.4 s, 5.0 s, 6.5 s, 8.5 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-Ferramentas/19-Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- ASCII em canvas 2D depois do pipeline: qualquer cena da lib vira ASCII trocando só o overlay.
- Vermelho é a única cor: guia o olho para o foguete e a chama.
- Fumaça escura e menor no ar: clara demais virava um bloco de @.
- Fundo e chão com manchas para gerar textura de pontos.

## Erros do caminho

- Fumaça clara e grande cobria a tela (bloco branco de caracteres).
- InstancedMesh da fumaça precisa de `frustumCulled = false` (mesmo erro do item 34).

## Limites conhecidos

- Resolução de leitura limitada pelas células; detalhes finos somem.
- A fonte não é monoespaçada: cada caractere é centrado na célula.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.8 2.3 3.4
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 34, sub: 8, bloom: 0, expo: 1.15, vig: 0, env: 0.4, contraste: 0.3, obturador: 0.5 });
scene.add(new THREE.HemisphereLight('#ffffff', '#202020', 0.5));
const key = E.luzChave('#ffffff', 3.2, new THREE.Vector3(-8, 14, 10), 14, 2048);
const luzChama = new THREE.PointLight('#ff5a2a', 0, 30, 1.4); luzChama.position.y = -1; foguete.add(luzChama);
const k = 1 - Math.exp(-1.6 * tau);
const ys = Math.min(y, altura(7.0));
const ang = mix(0.5, 0.15, ss(t, 0, 9));
camera.position.set(Math.sin(ang) * mix(13, 18, ss(t, 3, 7)), 2.5 + ys * 0.8, Math.cos(ang) * mix(13, 18, ss(t, 3, 7)));
camera.lookAt(0, 3.2 + ys + mix(0, 5, ss(t, 6.8, 8.5)), 0);
pc.drawImage(c.canvas, 0, 0, COLS, ROWS); const d = pc.getImageData(0, 0, COLS, ROWS).data;
function terminal(c, s, x, y, tam, alfa, cor = '#f2ead8', cursor = false) {
if (t > 0.2 && t < 2.6) { const n = Math.min(3, Math.max(1, 3 - Math.floor((t - 0.6) / 0.6))); terminal(c, digita('> lançamento --contagem', t, 0.2) + (t > 1.3 ? `  ${n}` : ''), 90 * S, 140 * S, 46 * S, 1, '#f2ead8', pisca); }
if (t > 2.6 && t < 6.8) terminal(c, digita('> decolou.', t, 2.6), 90 * S, 140 * S, 46 * S, 1, '#ff3b2f', pisca);
if (t > 7.0) { terminal(c, digita('TODO FOGUETE', t, 7.0, 26), 90 * S, 900 * S, 62 * S, 1); terminal(c, digita('COMEÇOU NUMA LINHA DE CÓDIGO', t, 7.5, 34), 90 * S, 990 * S, 62 * S, 1, '#ff3b2f', pisca && t > 8.3); }
```
