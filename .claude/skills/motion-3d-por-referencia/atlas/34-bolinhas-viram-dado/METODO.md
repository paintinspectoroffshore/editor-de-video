# Bolinhas que viram gráfico: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Linguagem de pictograma/gráfico de waffle (unidade contável) levada para 3D. Só a ideia; cena e código são nossos.

## O mecanismo do nosso filme

Um InstancedMesh com cor por instância. Cada bolinha tem três posições pré-calculadas: no pote (camadas hexagonais), na grade e na torre. A fase vem do tempo: queda com quiques até o pote, arco (parábola de 2,6) até a grade mudando de branco para a cor, arco até a torre com atraso por camada.

## A cena, em números

- Raio 0,28; grade 12 × 8 com passo 0,64; torres 2 × 2 por camada em x = −3, −1, 1, 3; pote raio 1,65 × 3,4 (transparente 0,16, sem transmissão).
- Categorias: 32 #5b6cff, 32 #ff6b5e, 8 #ffc23d, 24 #22c3a6 (a última pulsa no fim).
- Tempos: chuva desde 0,35 s, 0,013 s entre bolinhas, g = 30, restituição 0,3; grade desde 2,9 s (0,012 s entre elas, voo 0,75 s); pote afunda 3,5–4,3 s; torres desde 5,0 s (0,03 s por camada); fecho 7,0 s.
- Câmera: frente (elevação 17°) → de cima (62°, 2,7–3,9 s) → baixa (22°, 4,7–6,0 s) e +6° no fim; azimute −6° → 4° e depois −22°; distância 14 → 15,5 → 13,8 (+1,5).
- Luz contida para o branco não estourar: chave 1,9, hemisférica 0,35, env 0,3, exposição 0,9; chão #d3dbe7, fundo #f3f6fb → #aebbd0.
- Bolinhas MeshPhysical (rugosidade 0,25, clearcoat 1); obturador 0,6.

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.6 s, 1.6 s, 3.4 s, 4.6 s, 6.2 s, 8.5 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-Ferramentas/19-Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Unidade com conta visível na tela (96 × 15 min = 24 h): o número se prova sozinho.
- Cor muda durante o voo para a grade: o espectador vê a separação acontecer.
- Pote sem transmissão (transparente + aro): leve na GTX 750.

## Erros do caminho

- Bolinhas sumiam e só a sombra aparecia: a esfera de limite do InstancedMesh fica presa na 1ª posição; `frustumCulled = false` resolve.
- Cena estourada em branco (bolinha branca em fundo branco com luz forte): luz e exposição reduzidas.

## Limites conhecidos

- Bolinhas não colidem entre si (posições pré-calculadas).
- Até ~1000 unidades sem pesar; acima disso trocar a esfera por icosaedro baixo.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.6 1.6 3.4
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 30, sub: 10, bloom: 0.2, expo: 0.9, vig: 0.24, env: 0.3, contraste: 0.16, obturador: 0.6 });
E.fundoGradiente([[0, '#f3f6fb'], [0.6, '#d9e1ee'], [1, '#aebbd0']], 0.5, 0.4, 0.85);
scene.add(new THREE.HemisphereLight('#ffffff', '#b8c4d8', 0.35));
const key = E.luzChave('#fffaf2', 1.9, new THREE.Vector3(-6, 14, 8), 10, 4096);
function queda(tau, h0) { const t1 = Math.sqrt(2 * h0 / G); if (tau < t1) return h0 - 0.5 * G * tau * tau; let t = tau - t1, v = G * t1 * 0.3; for (let n = 0; n < 3; n++) { const d = 2 * v / G; if (t < d) return v * t - 0.5 * G * t * t; t -= d; v *= 0.3; } return 0; }
const T = { chuva: 0.35, passoChuva: 0.013, grade: 2.9, passoGrade: 0.012, voo: 0.75, torre: 5.0, passoTorre: 0.03, fim: 7.0 };
const k = catDe[i];
const kc = ss(tg, 0.1, T.voo * 0.8); cor.copy(branco).lerp(corC[k], kc);
const kg = inOut(ss(t, 2.7, 3.9)), kt = inOut(ss(t, 4.7, 6.0));
const el = THREE.MathUtils.degToRad(mix(mix(17, 62, kg), 22, kt) + 6 * ss(t, T.fim, 9));
const az = THREE.MathUtils.degToRad(mix(-6, 4, ss(t, 0, 4.7)) + mix(0, -22, ss(t, 4.7, 9)));
const d = mix(mix(14, 15.5, kg), 13.8, kt) + 1.5 * ss(t, T.fim, 9);
const alvo = new THREE.Vector3(0, mix(mix(1.7, 0, kg), 2.1, kt), mix(0, 0.4, kg));
camera.position.set(alvo.x + d * Math.sin(az) * Math.cos(el), alvo.y + d * Math.sin(el), alvo.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(alvo);
const a1 = ss(t, 0.3, 0.9) * (1 - ss(t, 2.7, 3.1));
if (a1 > 0.01) { const dy = (1 - outCubic((t - 0.3) / 0.7)) * 22; texto(c, 'SEU DIA EM 96 BOLINHAS', 110 * S, (170 + dy) * S, { tam: 76 * S, peso: 900, cor: '#1d2433', alfa: a1 }); texto(c, 'cada bolinha = 15 minutos · 96 × 15 min = 24 h', 112 * S, (228 + dy) * S, { tam: 32 * S, peso: 700, cor: '#5b6576', alfa: a1 }); }
const a2 = ss(t, 5.6, 6.1);
const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 20; texto(c, 'SÓ 24 BOLINHAS SÃO SUAS.', W / 2, (960 + dy) * S, { tam: 62 * S, peso: 900, cor: '#1d2433', alfa: a3, alinha: 'center' }); texto(c, 'gaste bem.', W / 2, (1022 + dy) * S, { tam: 44 * S, peso: 900, cor: '#22c3a6', alfa: a3, alinha: 'center' }); }
```
