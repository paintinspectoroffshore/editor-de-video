# SinalNeon · engine do estilo 116

Identidade e conteúdo separados: `identidade/` diz **como** parece; a pasta do projeto diz **o que** aparece. Uso normal: `python 00-Sistema/01-Bin/sinal116.py` (skill `sinal-neon`).

```
identidade/   DNA_VISUAL.md + STYLE_TOKENS, CAMERA_PRESETS, ANIMATION_PRESETS, AUDIO_DNA, RENDER_CONFIG (.json)
src/main.js   compositor: cenas, transições, borrão de movimento, palco, grade, legenda
src/lib/      tempo (ease, ruído, acaso com semente) · camera · luz (climas) · material (PBR procedural)
src/componentes/  sinal (verde) · mundo (palco neutro) · hud (2D) · legenda
src/templates/    varredura · numero · diagrama · heroi
src/assets/   land-110m.json (continentes, Natural Earth, domínio público)
calibracao/   5 momentos da referência refeitos com os templates (só para medir; não é conteúdo)
render.mjs    quadros | video | determinismo
```
Máquina nova: `npm install` nesta pasta (precisa de Chrome e FFmpeg).

## video.json (conteúdo)
```json
{ "palavras": "audio/narracao.words.json", "duracao": 35.2,
  "destaques": ["99%", "cabos,"], "trocas": [["noventa e nove por cento", "99%"]],
  "cenas": [ { "id": "f1", "ini": 0, "modulo": "cenas/f1.js", "nota": "Ilustração" },
             { "id": "f2", "ini": { "palavra": "cabos", "antes": 0.1 }, "template": "numero", "params": { "ate": 200 }, "transicao": "ponto" } ] }
```
`destaques` = palavra como aparece na tela (com pontuação) que ganha a caixa azul. `transicao`: nome ou `{tipo, dir, s}`.

## Cena própria (módulo .js)
```js
export default async (K, params) => {
  const t0 = K.t('satélite');            // segundo LOCAL em que a palavra é dita
  K.scene.add(...);
  return { estado(t, p, dur) {}, hud(g, t, p, dur) {}, ponto: () => [540, 900], poeira: .5, bloom: 1, subquadros: t => 1 };
};
```
`palco(g, t, p, dur)` (opcional): arte 2D em 1080×1920 DENTRO do palco, por cima do 3D, com o mesmo fade, transição e borrão. Use para ilustração, foto e documento (modelos: `04-Projetos/16-12-2026_mosquito-fidelidade/cenas/`: `mosquito.js`, `f3.js` documento, `f5.js` infográfico, `f6.js` foto + curvas).
`estado` é função pura de `t` (nada de acumular). `K`: THREE, T, CAM, AN, H, cam, luz, mat, sinal, mundo, imagem, json, scene, camera, `tela(p3)` → [x, y], e tudo de `lib/tempo.js`.

## Biblioteca
| Módulo | Peças |
|---|---|
| `sinal` | `anel` `pulsos` `fio` `nuvem` `amostrar` (malha → pontos) `gerar` `brilho` |
| `mundo` | `piso` `terreno` `particulas` `curva` `tubo` `malha` `sombrear` |
| `mat` | `metal` `fosco` `borracha` `vidro` `neon` `raiox` `arestas` `textura` `desenhada` |
| `luz` | climas `estudio` `frio` `quente` `alerta`, `luzSinal` |
| `H` (hud) | `texto` `rotulo` `contador`/`contar` `cota` `mira` `sinal` `frentes` `cartao` `medidor` `ciclo` `regua` `calor` `nota` |

| Template | Para | Parâmetros |
|---|---|---|
| `varredura` | revelar algo invisível em pontos | `objeto, sala, monta, rotulo, alvo, emissor, extras` |
| `numero` | número com documento atrás | `ate, un, quando, imagem, titulo, faixa` |
| `diagrama` | medidor, ciclo, ondas, calor, régua, cota, textos | `pecas: [{tipo, quando, sai, …}]` |
| `heroi` | objeto real em órbita com rótulos | `modulo, clima, camera, movimento, rotulos, mira, pulsos` |

Tempos (`quando`, `sai`) aceitam segundo ou palavra dita. Detalhe de cada parâmetro: comentário no topo do arquivo.

**Banco de cenas de exemplo:** `04-Projetos/16-12-2026_cabo-submarino/cenas/` (mergulho, globo com rotas, comparação de tamanho, objeto que abre em camadas, voo por túnel, onda que enfraquece, impacto, corte do mar, revelação final). Copie a **técnica**, nunca o objeto.

**Opções por cena (passe de fidelidade, 16/12):** no retorno da cena `baseCheia: 1` (a imagem vai até a borda de baixo, sem apagar), `topoCheio: 1` (idem em cima; não deixe nada encostar na legenda) e `grade: 0..1` (força da malha do fundo); no `video.json`, `notaY` muda a altura da nota de rodapé daquela cena.
