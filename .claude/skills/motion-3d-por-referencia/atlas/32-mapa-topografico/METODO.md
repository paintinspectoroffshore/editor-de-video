# Mapa topográfico que ganha relevo: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Linguagem de mapa topográfico impresso (tinta hipsométrica e curvas mestras) e efeitos de linhas de relevo em shader (ex.: https://motion.dev/examples/js-three-shader-topography). Só a técnica; mapa e código são nossos.

## O mecanismo do nosso filme

A altura vem de uma função JS (5 picos gaussianos + senos). A malha recebe as alturas uma vez; o material PBR ganha, por onBeforeCompile, a altura em espaço do objeto (vAlt): a cor hipsométrica e as curvas (fract(vAlt/0,2) com fwidth, e mestra a cada 5) não mudam quando o bloco cresce por scale.y de 0,015 a 1.

## A cena, em números

- Relevo 20 × 13 com 280 × 182 segmentos; picos (x, z, altura, sigma): (0; 0,3; 3,4; 1,9), (−3,6; −3,3; 1,9; 1,5), (4,4; 3,6; 2,1; 1,6), (6,4; −4; 1,5; 1,3), (−6,2; 3,8; 1,2; 1,4).
- Cores: verde (0,52; 0,74; 0,42) → creme → ocre → marrom → neve acima de 3,0; curvas marrom-escuro a cada 0,2 e mestras a cada 1,0; grade azul a cada 2.
- Laterais: 4 faixas do contorno até y −1 com textura de estratos; folha 30 × 21 com moldura, coordenadas, rosa dos ventos e "mapa ilustrativo".
- Tempos: curvas aparecem 0,3–1,0 s; relevo sobe 1,1–3,0 s; alfinetes 2,6 s; rota vermelha 3,0–4,5 s; azul 4,8–6,5 s; ponto azul percorre o vale 6,6–8,8 s; fecho 6,9 s.
- Câmera: elevação 89° (vista de cima, up = −z) → 36° (inOut de 0,9 a 3,4 s) e +10° no fim; azimute 0 → −14° e +18°; distância 31 → 27 (+2,5).
- Luz: chave #fff1d8 3,0 em (−9, 12, 6); hemisférica 0,55; env 0,35; contraste 0,26; bloom 0,35 (só a cabeça das rotas).

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.6 s, 2.0 s, 3.4 s, 5.0 s, 6.4 s, 8.4 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-Ferramentas/19-Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Altura em espaço do objeto no shader: o mapa continua certo enquanto cresce.
- Rotas como tubos com shader que descarta u > prog e acende a cabeça.
- Tons mais saturados e menos luz ambiente: a primeira versão ficou lavada.
- Etiquetas presas a pontos da rota projetados na tela.

## Erros do caminho

- Primeira versão clara demais (ambiente forte e tinta pálida): curvas sumiam.
- Rota do vale com curva em grampo: pontos de controle refeitos.

## Limites conhecidos

- Rotas são escolhidas à mão, não calculadas.
- Altitudes e coordenadas são ilustrativas.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.6 2.0 3.4
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.35, expo: 1.0, vig: 0.28, env: 0.35, contraste: 0.26 });
E.fundoGradiente([[0, '#d8ccb2'], [0.6, '#a8977a'], [1, '#5e523f']], 0.5, 0.45, 0.9);
scene.add(new THREE.HemisphereLight('#fffaf0', '#6b5a40', 0.55));
const key = E.luzChave('#fff1d8', 3.0, new THREE.Vector3(-9, 12, 6), 13, 4096);
const T = { curvas: [0.3, 1.0], sobe: [1.1, 3.0], pinos: 2.6, fim: 6.9 };
[pinA, pinB].forEach((p, i) => { const k = outBack((t - T.pinos - i * 0.15) / 0.45, 1.8); const kk = Math.max(k, 0.001); p.visible = k > 0.01; p.scale.set(kk, kk / bloco.scale.y, kk); });
const kc = cl((t - 6.6) / 2.2); corredor.visible = t > 6.6; corredor.position.copy(rotas[1].curva.getPointAt(inOut(kc))); corredor.position.y += 0.1;
const el = THREE.MathUtils.degToRad(mix(89, 36, kc2) + 10 * ss(t, T.fim, 9));
const az = THREE.MathUtils.degToRad(mix(0, -14, kc2) + 18 * ss(t, 3.4, 9));
const d = mix(31, 27, kc2) + 2.5 * ss(t, T.fim, 9);
const alvo = new THREE.Vector3(0, mix(-0.6, 0.4, kc2), mix(0, 0.6, kc2));
camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el));
camera.up.set(0, 1, 0); if (el > 1.5) camera.up.set(0, 0, -1); camera.lookAt(alvo);
const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.6, 3.0));
if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(255,250,240,0.9)'; c.shadowBlur = 20 * S; texto(c, 'NO MAPA,', 110 * S, (200 + dy) * S, { tam: 84 * S, peso: 900, cor: '#3d2c1c', alfa: a1 }); texto(c, 'A RETA SEMPRE GANHA', 110 * S, (290 + dy) * S, { tam: 84 * S, peso: 900, cor: '#d8382a', alfa: a1 }); c.restore(); }
const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(255,250,240,0.95)'; c.shadowBlur = 26 * S; texto(c, 'O CAMINHO MAIS CURTO', W / 2, (120 + dy) * S, { tam: 64 * S, peso: 900, cor: '#3d2c1c', alfa: a3, alinha: 'center' }); texto(c, 'NEM SEMPRE É O MAIS RÁPIDO', W / 2, (195 + dy) * S, { tam: 64 * S, peso: 900, cor: '#1f6fd1', alfa: a3, alinha:  …
```
