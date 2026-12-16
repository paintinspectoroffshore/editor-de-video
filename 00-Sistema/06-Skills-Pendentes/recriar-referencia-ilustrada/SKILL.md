---
name: recriar-referencia-ilustrada
description: Diário e ferramentas da tentativa de recriar o Reel de referência "maquete pintada ao entardecer" (DgSLa9rh9Y3: fábrica aérea, camadas explodidas, torre de tijolos, legenda com caixa azul) em código grátis. Diz o que deu certo, o que não deu e o caminho que falta. Use ANTES de qualquer pedido de "recriar igual" uma referência ilustrada ou pintada em 3D, cena aérea de entardecer, vista explodida em camadas ou gráfico de torre, para não repetir os erros.
---

# Recriar referência ilustrada (fábrica ao entardecer): o que deu e o que não deu

Trabalho de 11/12/2026, a pedido do dono. A referência é o Reel `DgSLa9rh9Y3`: 92 s, 1080×1920, 60 qps. Tem 0 cortes secos e fica 65% do tempo quase parada, com a câmera deslizando devagar sobre imagens paradas. O exemplo final do three.js está em `exemplo-threejs.jpg` (pares referência | nosso).

## 1. Diagnóstico (o mais importante)
- **A referência é ilustração feita por IA de imagem.** Em zoom, cada árvore tem luz e sombra pintadas, o telhado tem detalhe repetido e perfeito e o pátio tem crateras desenhadas. A ilustração parte de uma foto ou de um render como modelo.
- **A animação é 2,5D:** câmera lenta sobre quadros parados, com rótulos, legenda e gráficos por cima.
- **Código puro não alcança:** three.js, Blender ou filtro chegam a ~70–80% na composição e na cor, mas **não inventam esse nível de pintura**. O dono reprovou todas as versões de código puro ("longe do original").

## 2. Tentativas e veredito
| # | Caminho | Ferramenta | Tempo/quadro | Veredito |
|---|---|---|---|---|
| 1 | three.js v1/v3 com avatar | `motion-3d-por-referencia` | ~1 s | ❌ "horrível": chapado, sem textura, avatar diferente |
| 2 | Blender por código, Cycles + Kuwahara | `scripts/blender/` | ~4 min (1080×1920) | 🔸 luz e sombra reais, céu HDRI ok, mas parece maquete lisa; lento para vídeo |
| 3 | three.js 2,5D com texturas pintadas em canvas | `scripts/threejs/ref.js` | ~5 s | 🔸 o melhor de código: céu, composição, camadas e torre parecidos; falta traço de pintura e detalhe |
| 4 | Foto real livre + filtro de pintura | `scripts/foto/foto2pintura.py` | ~10 s | ❌ pior de todos: o filtro borra, não cria detalhe; o ângulo da foto não casa |
| 5 | **three.js como estrutura + Stable Diffusion local (img2img) repintando** | não instalado | ~1–3 min na CPU | ⬜ recomendado, aguarda OK do dono (~4 GB; SD 1.5 permite uso comercial) |

## 3. O que deu certo (reusar)
- **Montagem 2,5D da referência.** O céu é um quadro pintado colado por cima do chão e cortado no horizonte: a 50% em A, a 11,5% em B e a 60% em C. Uma câmera só não faz "vista de cima + horizonte no meio".
  - No three.js, o céu entra depois do tom, para sair com a cor exata.
  - Quando há objeto na frente do céu (gráfico), o céu vira um quadro de tela com `renderOrder` entre o chão e o objeto.
- **Céu pintado em canvas:**
  - gradiente `#1c2150 → #262a62 → #3a3274 → #6a4386 → #c0607a → #f39060`;
  - ~420 pinceladas elípticas inclinadas (−0,22 a −0,52 rad) e massas escuras `#262258`;
  - brilho laranja e serra fina no horizonte, estrelas no topo.
- **Gráfico preso na câmera** (`camera.add(grafico)`): fica na posição exata da tela, como na referência.
- **Camadas explodidas:** 6 placas finas com miolo brilhando (gradiente radial no emissive), um objeto em cada placa, moldura `EdgesGeometry` e rótulo com fio para os lados.
- **Legenda:** a palavra atual fica branca (peso 700) com caixa azul `#3b82f6` e bolinhas nos cantos; as outras ficam a 55%.
- **Medir em vez de achar:** `scripts/blender/medir.py ref.jpg nosso.jpg` compara a cor mediana de 6 zonas, e a folha lado a lado sai com ffmpeg `hstack`.
- **Céu fotográfico grátis:** HDRI CC0 do Poly Haven em `00-Sistema/03-Assets/02-Hdri/belfast_sunset_2k.hdr` (giro 240, brilho 0,22).

## 4. O que não deu (não repetir)
- Céu feito com ruído no Blender: sai em listras e espiral, nunca nuvem de ilustração.
- No world shader do Blender, a direção `Incoming` deixa o céu chapado. Use `Generated`.
- Mix no compositor do Blender pelo nome do socket quebra ("RNA not found"). A névoa vai no material (`View Distance`).
- `write_still` falha em caminho com espaço. Salve com `save_render(caminho_absoluto)`.
- Curvar o chão para baixar o horizonte faz o fundo sumir atrás do prédio. Use a montagem 2,5D.
- Foto + `oilPainting`/`stylization`/`edgePreservingFilter` vira borrão, e a transferência de cor Lab escurece tudo.
- O avatar cartoon próprio ficou muito diferente do original, e o dono mandou tirar.

## 5. Como rodar as peças
- **Blender:**
  1. `"C:/Program Files/Blender Foundation/Blender 4.5/blender.exe" -b --factory-startup -P scripts/blender/mundo.py -- --cena A|CEU --w 540 --h 960 --amostras 24 --saida A.jpg [--hdri arq.hdr --giro 240 --brilho 0.22]`
  2. `python scripts/blender/compor.py CEU.jpg A_chao.jpg A.jpg W H`
- **three.js:**
  1. Copie `scripts/threejs/ref.js` para `src/` de um projeto criado pelo modelo da skill `motion-3d-por-referencia` (usa `lib/tempo`, `camera`, `formas`, `pos`, `texto`).
  2. No `index.html`, troque o script por `import(new URLSearchParams(location.search).get('ref') ? './ref.js' : './main.js')`.
  3. Renderize um quadro com `node render.mjs at 1 --p="ref=A|B|C"`.
- **Foto:** `python scripts/foto/foto2pintura.py config.json`. O formato do config está no topo do script.

## 6. Próximo passo, se o dono aprovar o Stable Diffusion
1. three.js gera a estrutura de cada cena (como no item 3).
2. SD 1.5 img2img na CPU repinta cada uma: força 0,4–0,5, ControlNet canny/profundidade se couber, prompt "ilustração pintada, maquete aérea ao entardecer, céu índigo e laranja".
3. Câmera 2,5D e rótulos no three.js ou no Remotion.
4. Antes do vídeo inteiro, medir com `medir.py` e mostrar a folha lado a lado.
