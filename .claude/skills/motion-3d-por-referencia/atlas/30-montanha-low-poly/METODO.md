# Montanha low-poly com trilha: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Estilo 81 "Ilha low-poly isométrica" do catálogo Opuscar (02-REFERENCIAS/CATALOGO/_FRAMES/opuscar/81_lowpoly-island.jpg): só a linguagem (faces chapadas, luzes quentes). Ilha, trilha e código são nossos.

## O mecanismo do nosso filme

Geometrias simples viram low-poly por toNonIndexed + deslocamento de vértice com ruído de senos (mesmo vértice, mesmo deslocamento, por mapa de chaves) + cor por face conforme a altura + flatShading. A trilha nasce de 161 raios lançados de fora para o eixo da montanha (Raycaster), cola na encosta e vira um tubo tracejado cujo shader acende até prog.

## A cena, em números

- Base: cilindro 8,2/7,2 × 1,2 em 14 lados; montanha: cone raio 5,2, altura 7,6, 11 lados × 6 anéis; neve acima de 78% da altura, rocha acima de 50%.
- 46 árvores (tronco + 2 cones) num anel de raio 5,4 a 7,1; 3 casinhas com janela emissiva; mar 90 × 90 em 46 × 46 com ondas de senos e flatShading.
- Trilha: espiral de 2,1 voltas, tubo 0,045, traço fract(u·90) > 0,45; aceso = 4,0/2,6/1,1 (passa do limiar do brilho).
- Tempos: ilha sobe 0–1,3 s (outBack 1,1, de y −7,5); árvores 0,9–1,8 s; título 1,4 s; luz sobe 2,1–7,0 s (inOut); etapas em 24%, 50%, 74% e 100%.
- Câmera: azimute 15° → 128° (inOut no filme todo); elevação 14° → 24° e +12° no fim; distância 30 → 25 e +7 no fim; alvo y 1,0 → 3,6.
- Luz: sol #ffb067 3,2 em (−14, 9, 6); contraluz #8aa0ff 0,8; hemisférica #ffd7b0/#3b3f7a 0,9; névoa #c98fa0 30–70; bloom 0,55.

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.8 s, 2.0 s, 3.6 s, 5.0 s, 6.6 s, 8.4 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-FERRAMENTAS/Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Ruído com mapa de vértices: sem rachar a malha ao deslocar.
- Cor por face, não textura: o facetado fica nítido e leve.
- Bandeiras pequenas acendem com emissivo; a do topo tem verso espelhado para não ler "OG-X".
- Nuvens bem altas (y 16–18,5) para não passarem na frente durante a órbita.

## Erros do caminho

- Nuvens a y ≈ 9 cruzavam a câmera e cobriam a ilha.
- Bandeira X-GO lida ao contrário quando a câmera passava por trás: verso com textura espelhada (repeat.x = −1).

## Limites conhecidos

- A luz é um ponto emissivo, não um personagem.
- Mar sem reflexo real (só facetas e especular).
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.8 2.0 3.6
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.55, expo: 1.0, vig: 0.3, env: 0.35, contraste: 0.2 });
E.fundoGradiente([[0, '#ffc98f'], [0.35, '#f49a8c'], [0.7, '#6d6fb3'], [1, '#2b3270']], 0.5, 0.72, 0.95);
scene.add(new THREE.HemisphereLight('#ffd7b0', '#3b3f7a', 0.9));
const sol = E.luzChave('#ffb067', 3.2, new THREE.Vector3(-14, 9, 6), 14, 4096);
const contra = new THREE.DirectionalLight('#8aa0ff', 0.8); contra.position.set(10, 6, -12); scene.add(contra);
for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = v.x.toFixed(3) + ',' + v.y.toFixed(3) + ',' + v.z.toFixed(3); if (!mapa.has(k)) mapa.set(k, desloca(v.clone())); const n = mapa.get(k); p.setXYZ(i, n.x, n.y, n.z); }
const montanha = malha(lowpoly(new THREE.ConeGeometry(RM, HM, 11, 6), (v) => { const h = (v.y + HM / 2) / HM; if (h < 0.98) { const k = 0.55 * Math.sin(h * Math.PI) + 0.1; v.x += ru(v.x, v.y, v.z) * k; v.z += ru(v.z, v.x, v.y) * k; v.y += ru(v.y, v.z, v.x) * 0.25 * (h > 0.02 ? 1 : 0); } return v; },
const luzV = new THREE.PointLight('#ffb35a', 6, 4, 1.6); viajante.add(orbe, luzV); ilha.add(viajante);
const T = { sobe: [0, 1.3], titulo: 1.4, anda: [2.1, 7.0], fim: 7.2 };
ETAPAS.forEach(e => { const k = outBack((p - e.s + 0.02) / 0.06, 2.2); e.g.scale.set(1, Math.max(cl(k + (p >= e.s - 0.02 ? 0 : 0)), 0.001) * 1, 1); e.g.visible = p > e.s - 0.02; e.band.rotation.y = Math.sin(t * 4 + e.s * 9) * 0.25; e.band.material.emissiveIntensity = (e.topo ? 0.0 : 1.2) * ss(p, e.s, e.s + 0.03); });
const az = THREE.MathUtils.degToRad(mix(15, 128, inOut(t / 9)));
const el = THREE.MathUtils.degToRad(mix(14, 24, ss(t, 0, 3)) + 12 * ss(t, T.fim, 9));
const d = mix(30, 25, ss(t, 0, 4)) + 7 * ss(t, T.fim, 9);
const alvo = new THREE.Vector3(0, mix(1.0, mix(2.6, 3.6, ss(t, 3, 7)), ss(t, 0, 2)), 0);
camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
const a1 = ss(t, T.titulo, T.titulo + 0.6) * (1 - ss(t, T.fim - 0.4, T.fim));
if (a1 > 0.01) { const dy = (1 - outCubic((t - T.titulo) / 0.7)) * 24; c.save(); c.shadowColor = 'rgba(40,20,60,0.6)'; c.shadowBlur = 26 * S; texto(c, 'TODO TOPO', 110 * S, (210 + dy) * S, { tam: 92 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'TEM UMA TRILHA', 110 * S, (300 + dy) * S, { tam: 64 * S, peso: 900, cor: '#ffd27a', alfa: a1 }); c.restore(); }
const a3 = ss(t, T.fim + 0.1, T.fim + 0.7);
if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.1) / 0.7)) * 22; c.save(); c.shadowColor = 'rgba(40,20,60,0.7)'; c.shadowBlur = 30 * S; texto(c, 'UM PASSO DE CADA VEZ', W / 2, (950 + dy) * S, { tam: 62 * S, peso: 900, cor: '#fff', alfa: a3, alinha: 'center' }); texto(c, 'e o topo chega', W / 2, (1008 + dy) * S, { tam: 38 * S, peso: 700, cor: '#ffd27a', alfa: a3, alinha: 'center' }); c.res …
```
