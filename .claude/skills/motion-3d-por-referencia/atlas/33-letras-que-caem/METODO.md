# Letras que caem com peso: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Linguagem de tipografia cinética física (letras que caem e colidem) comum em vinhetas de estúdio. Sem motor de física e sem código de terceiros: queda analítica nossa.

## O mecanismo do nosso filme

Física analítica e determinística: queda y = h0 − ½·g·τ² até o chão (g = 32), depois quiques com restituição 0,32 (4 arcos); giro no ar que vai a zero e, no impacto, balanço amortecido e^(−4,5t)·cos(13t). Quando "PESO" toca o chão (TP), cada letra recebe um pulo v0 = 5,5/(1 + 0,18·distância), com atraso de 0,025 s por unidade, e um tranco de rotação.

## A cena, em números

- Fonte Inter 900 convertida para typeface (inter900.typeface.json) só com os glifos usados; TextGeometry com profundidade 0,36·tamanho e chanfro 0,04/0,035.
- "PALAVRAS" tamanho 1,55 em z −2,6, de 5,5–7,5 de altura, uma a cada 0,09 s desde 0 s; "TÊM" 1,55 em (x −3,7; z 1,4) a partir de 1,85 s; "PESO" 2,3 em (x 2,3; z 1,5) de 16 de altura em 3,5 s (impacto ≈ 4,5 s).
- Cores: #ff6b5e, #ffc23d, #2ec4b6, #9b7bff, #ff8fb8, #4f9dff; TÊM #2ec4b6; PESO #1c2a4a (clearcoat 1).
- Fundo infinito: plano reperfilado (piso → curva de raio 5 → parede) #f6d2c0; poeira de 500 pontos por 1,5 s; achatamento do PESO 12% com e^(−14t).
- Câmera: elevação 36° → 22° (inOut 0–5,2 s) e +8° no fim; azimute 6° → −5° e +9°; distância 17 → 16 (+1,5); tremor 0,22·e^(−7t) no impacto.
- Luz: chave #fff6ee 3,6 em (−6, 13, 9) com sombra; hemisférica 0,5; preenchimento rosado 0,7; env 0,8; obturador 0,6 (borrão de queda).

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.8 s, 1.6 s, 2.6 s, 4.75 s, 6.0 s, 8.5 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-Ferramentas/19-Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Física analítica em vez de motor: o mesmo quadro sai igual em qualquer máquina.
- Base da letra no y = 0 (geometria transladada): o balanço gira pela base.
- Palavra pesada maior e escura: a hierarquia da frase vem do peso.
- Duas fileiras afastadas (z −2,6 e 1,4) para a de trás aparecer sobre a da frente.

## Erros do caminho

- Câmera girando demais tirava "PESO" do quadro: órbita reduzida e distância 16–17.
- Primeiros quadros vazios (letras ainda fora do quadro): queda começa em 0 s de 5,5 de altura.

## Limites conhecidos

- Letras não colidem entre si; só com o chão.
- Glifos limitados ao que foi convertido: para outra frase rode `scripts/fonte-typeface.py` com os caracteres novos.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.8 1.6 2.6
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 32, sub: 10, bloom: 0, expo: 1.0, vig: 0.22, env: 0.8, contraste: 0.16, obturador: 0.6 });
scene.add(new THREE.HemisphereLight('#fff4ee', '#e3a48c', 0.5));
const key = E.luzChave('#fff6ee', 3.6, new THREE.Vector3(-6, 13, 9), 12, 4096);
const fill = new THREE.DirectionalLight('#ffd9e6', 0.7); fill.position.set(8, 5, 6); scene.add(fill);
const cicG = new THREE.PlaneGeometry(70, 1, 1, perfil.length - 1); { const p = cicG.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.round((0.5 - p.getY(i)) * (perfil.length - 1)); const [z, y] = perfil[k]; p.setXYZ(i, p.getX(i), y, z); } cicG.computeVertexNormals(); }
for (let n = 0; n < 4; n++) { const d = 2 * v / G; if (t < d) return { y: v * t - 0.5 * G * t * t, imp: t1, noAr: false }; t -= d; v *= REST; }
const pulo = (tau, v0) => { if (tau < 0) return 0; let t = tau, v = v0; for (let n = 0; n < 3; n++) { const d = 2 * v / G; if (t < d) return v * t - 0.5 * G * t * t; t -= d; v *= 0.3; } return 0; };
if (q.noAr || tau < 0) { const k = cl(tau / q.imp); rx = L.rx * (1 - k * 0.4); rz = L.rz * (1 - k * 0.4); ry = L.ry * (1 - k * 0.3); }
if (tp > 0) for (let i = 0; i < NP; i++) { const [vx, vy, vz] = poV[i]; const k = 1 - Math.exp(-2.2 * tp); poP[i * 3] = 2.3 + vx * k * 0.6; poP[i * 3 + 1] = Math.max(0.03, vy * k * 0.5 - 0.6 * tp * tp); poP[i * 3 + 2] = 1.5 + vz * k * 0.6; }
const k = inOut(ss(t, 0, 5.2));
const az = THREE.MathUtils.degToRad(mix(6, -5, k) + 9 * ss(t, 6.4, 9));
const el = THREE.MathUtils.degToRad(mix(36, 22, k) + 8 * ss(t, 6.6, 9));
const d = mix(17, 16, k) + 1.5 * ss(t, 6.6, 9);
const alvo = new THREE.Vector3(0, mix(2.2, 1.3, k), -0.2);
camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el) + Math.sin(t * 90) * tr, alvo.y + d * Math.sin(el) + Math.cos(t * 77) * tr, alvo.z + d * Math.cos(az) * Math.cos(el));
camera.lookAt(alvo);
const a3 = ss(t, 6.6, 7.2);
if (a3 > 0.01) { const dy = (1 - outCubic((t - 6.6) / 0.7)) * 20; texto(c, 'escolha bem as suas.', W / 2, (1000 + dy) * S, { tam: 54 * S, peso: 900, cor: '#1c2a4a', alfa: a3, alinha: 'center' }); }
```
