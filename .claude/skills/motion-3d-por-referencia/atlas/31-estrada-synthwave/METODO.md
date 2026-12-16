# Estrada synthwave anos 80: como este motion foi feito

*Criado em 11/12/2026 para o Atlas do X-GO Studio. Decisões, medidas e erros do caminho, para quem for refazer ou adaptar.*

## O que é

Um filme de 9 s, 1920×1080, 24 quadros por segundo, sem áudio.

Tudo é código three.js. Sem modelo 3D, imagem ou textura de arquivo: geometrias, texturas e luzes são geradas no código. Só a fonte Inter (licença OFL) vem de fora, embarcada em `codigo/src`.

## De onde veio o método

Linguagem visual synthwave (grade em perspectiva, sol listrado). Ideia de cena estudada em franky-adl/threejs-synthwave-scene (https://github.com/franky-adl/threejs-synthwave-scene), sem copiar código.

## O mecanismo do nosso filme

Um plano 90 × 130 com 180 × 260 segmentos é deslocado no vertex shader: relevo = smoothstep(5, 16, |x|) · ruído^1,6 · 13 (vale plano no meio = estrada). O fragment desenha a grade com fwidth (antisserrilhada) nas coordenadas (x, z − deslocamento); o deslocamento cresce 9 unidades/s e faz a grade correr sem mover a câmera.

## A cena, em números

- Grade de 2 unidades; linha magenta (1,0; 0,18; 0,75) que vira ciano acima de y 2–11; bordas da estrada em |x| = 4,2 ciano ×3; faixa central amarela tracejada a cada 6.
- Sol: plano 34 × 34 em (0, 11, −108), degradê rosa → amarelo ×2,4, faixas cortadas na metade de baixo (fract(y·11 + t·0,5) < 0,18 + k·0,55).
- 14 palmeiras-cartão (canvas rosa com recheio escuro) que voltam para o fundo a cada 126 unidades; 700 estrelas.
- Fita: caixa 6,4 × 4 × 0,7 opaca escura + EdgesGeometry em ciano (0,25; 2,6; 3,2); janela rosa; carretéis dourados girando; etiqueta nos dois lados.
- Tempos: título 0,5 s; fita sobe 2,2–4,4 s de (y −6, z −46) até (y 4,3, z −8,5); giro de 360° de 6,9 a 8,1 s; fecho 7,2 s.
- Câmera fixa em z 8, y 2,1 (+0,9 no fim), balanço lateral sen(0,55t)·0,7 e leve rolagem; FOV 40; bloom 1,25; vinheta 0,42.

## Pipeline de imagem

1. **Subquadros:** acumulados por quadro (3 em rascunho), obturador e deslocamento de Halton: antisserrilhado e desfoque de movimento (`criar({sub, obturador})` em `src/main.js`).
2. **Brilho (bloom):** soma dos subquadros passa por filtro de brilho em duas escalas (valor `bloom` do `criar`).
3. **Pós:** tom neutro (PBR Neutral), S de contraste, vinheta e grão. Valores inválidos são descartados.
4. **Textos em canvas 2D** por cima do quadro, em PT-BR (`E.overlay`).

## Como a animação funciona

- Tudo é função do tempo: `renderAt(t)` recalcula a cena; `E.update(t)` posiciona objetos e câmera e `E.overlay` desenha os textos.
- `src/lib.js` (a mesma dos itens 19+) reúne estúdio, subquadros, brilho, tom e utilitários de curva e de texto. Os parâmetros exatos do filme estão no `criar({...})` do topo de `src/main.js`.
- Momentos-chave (`E.KEYS`, para `node render.mjs cards`): 0.8 s, 2.0 s, 3.2 s, 4.8 s, 6.4 s, 8.4 s.

## Como o render funciona

`render.mjs` sobe um servidor local, abre a página no Chrome sem janela, chama `renderAt` quadro a quadro e entrega JPG ao ffmpeg por pipe (H.264, +faststart). `node render.mjs at 3 5` gera quadros avulsos em `out/teste/`; `QUALIDADE=rascunho` usa 3 subquadros. Precisa de `three` 0.187 e `puppeteer-core` (`npm install` ou variável `NM`; dentro deste projeto ele acha `01-Ferramentas/19-Motor3D/node_modules` sozinho). Na GTX 750 o filme inteiro leva de 1 a 3 minutos.

## Decisões que definiram o resultado

- Cores acima de 1 (HDR) nas linhas: o bloom só pega o neon.
- Corpo da fita opaco: transparente deixava o sol vazar por dentro.
- Títulos em canvas com degradê cromado (céu/horizonte/chão) e palavra rosa inclinada.
- Texto final embaixo: em cima colidia com a fita.

## Erros do caminho

- Corpo semitransparente da fita mostrava o sol atrás.
- No giro final o verso aparecia preto: etiqueta duplicada no verso.

## Limites conhecidos

- Linhas das arestas têm 1 px (WebGL); o brilho vem do bloom.
- Sem carro; o movimento é da grade.
- Sem versão vertical.
- O filme é mudo.

## Como rodar

```
cd codigo
npm install
node render.mjs at 0.8 2.0 3.2
node render.mjs video
```

## Parâmetros exatos (trechos de `codigo/src/main.js`)

Render, luz, linha do tempo, câmera e textos (posição em px de 1920 × 1080, tamanho, cor e janela de entrada/saída por `ss`). Para recriar igual, use estes valores.

```js
const E = await criar({ dur: 9, fps: 24, fov: 40, sub: 10, bloom: 1.25, expo: 1.0, vig: 0.42, env: 0.2, contraste: 0.2 });
E.fundoGradiente([[0, '#ff4fa3'], [0.18, '#7a1f8f'], [0.5, '#24083f'], [1, '#07020f']], 0.5, 0.58, 0.9);
for (let k = 0; k < 6; k++) { const d = new THREE.BoxGeometry(0.06, 0.3, 0.04); const m = arestas(d, OURO); m.position.set(Math.cos(k / 6 * 6.283) * 0.22, Math.sin(k / 6 * 6.283) * 0.22, 0); m.rotation.z = k / 6 * 6.283 + Math.PI / 2; g.add(m); }
const T = { titulo: 0.5, fita: [2.2, 4.4], fim: 6.9 };
palmas.forEach(p => { const u = p.userData; let z = ((u.z0 + off) % 126 + 126) % 126; z = -z + 8; p.position.set(u.x, 4.6 * u.s, z); p.lookAt(camera.position.x, p.position.y, camera.position.z); });
camera.position.set(Math.sin(t * 0.55) * 0.7, 2.1 + Math.sin(t * 0.9) * 0.08 + 0.9 * ss(t, T.fim, 9), 8);
camera.lookAt(Math.sin(t * 0.55) * 0.3, mix(4.2, 4.6, ss(t, T.fim, 9)), -30); camera.rotateZ(Math.sin(t * 0.55) * -0.025);
function cromado(c, s, x, y, tam, alfa) {
function neonTxt(c, s, x, y, tam, alfa, cor = '#ff4fb8') {
const a1 = ss(t, T.titulo, T.titulo + 0.5) * (1 - ss(t, T.fita[0] + 0.3, T.fita[0] + 0.8));
if (a1 > 0.01) { const k = outBack((t - T.titulo) / 0.7, 1.4); cromado(c, 'DE VOLTA PARA', W / 2, 330 * S, 120 * S * k, a1); neonTxt(c, '1986', W / 2 + 120 * S, 460 * S, 150 * S * k, a1 * ss(t, T.titulo + 0.35, T.titulo + 0.6)); }
const a2 = ss(t, T.fita[1] - 0.4, T.fita[1] + 0.2) * (1 - ss(t, T.fim - 0.3, T.fim));
if (a2 > 0.01) { texto(c, 'ANTES DO STREAMING', W / 2, 990 * S, { tam: 44 * S, peso: 900, cor: '#5ff2ff', alfa: a2, alinha: 'center', espaco: 6 * S, sombra: '#1fd0ff' }); texto(c, 'a música vinha numa fita de 90 minutos', W / 2, 1040 * S, { tam: 30 * S, peso: 700, cor: '#ffd6f2', alfa: a2, alinha: 'center' }); }
const a3 = ss(t, T.fim + 0.3, T.fim + 0.8);
if (a3 > 0.01) { const k = outBack((t - T.fim - 0.3) / 0.6, 1.3); cromado(c, 'TODA TECNOLOGIA', W / 2, 905 * S, 92 * S * k, a3); neonTxt(c, 'já foi o futuro', W / 2 + 60 * S, 1010 * S, 84 * S * k, a3, '#29e6ff'); }
```
