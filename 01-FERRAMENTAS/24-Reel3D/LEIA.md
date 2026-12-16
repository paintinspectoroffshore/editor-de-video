# Reel3D — Reel 9:16 em three.js (estilo atlas 28: placa e luz)

Um motor só. Cada vídeo tem apenas `ROTEIRO.md`, `LEGENDA.md` e `cena.js` em `04-Projetos/<data_slug>/`.

```
python 00-Sistema/01-Bin/reel3d.py voz    <slug>            # ~40 s
python 00-Sistema/01-Bin/reel3d.py previa <slug> [tempos]   # ~30 s, previa/_MOSAICO.jpg
python 00-Sistema/01-Bin/reel3d.py final  <slug>            # render + som -> VIDEOS PRONTOS
python 00-Sistema/01-Bin/enviar.py reel   <slug>            # só com o OK do dono
```

- Máquina nova: `npm install` aqui dentro. O `render.mjs` força a GTX 750 (sem isso cai na Intel).
- Velocidade: 4 subquadros, sombra 2048, 24 fps, x264 crf 18. Objetos repetidos: `mergeGeometries`/`InstancedMesh`.
- `cena.js`: `export default async function montar(A)` devolve `{ cams, estado(t,i), sobre(ctx,t,i), veu?, legendaY? }`.
  `cams` = um par [câmera inicial, final] por fala. A última fala (CTA) tem título e botão "+ SEGUIR" automáticos.
  Exemplo: `04-Projetos/14-12-2026_memoria-ram/cena.js`.

## Vários estilos em um vídeo (estilo 117)
`src/looks/` guarda os looks (palco, oficina, planta) e `atos.js`, que os junta; modelos em `modelos/multi117/`. Comando `multi117.py`, skill `multi-estilos`.

## Velocidade (16/12/2026, GTX 750, 1080×1920)
Vídeo de 87 s (2.089 quadros): render em ~2,2 min, tudo em 2,5 min (~16 quadros/s). Antes: 71 s de vídeo em 8 min (3,7 quadros/s).
- **Compressão na placa dentro do Chrome** (`src/lib/saida.js`, NVENC, `--qp=19`): o quadro cru não passa pelo Node (era o gargalo).
- **`so2D(t, i)` na cena:** trecho só 2D não desenha o 3D. **`cam` + subquadros:** câmera parada usa 8, corrida até 28.
- **Peças fixas fundidas sozinhas** (`src/lib/fundir.js`); desligar: `fundir: false` na cena ou `--p=fundir=0`.
- **Folha/fundo parado:** desenhar uma vez num canvas e reaproveitar; não desenhar o que está fora da tela.
- **Não fazer:** `getImageData` na tela principal (joga o canvas na CPU, 6x mais lento) nem `--paralelo` acima de 1 (piora).
- Deu problema? `--disco` é o caminho antigo.
