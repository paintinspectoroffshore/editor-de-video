---
name: blender-cena-pintada
description: Cena aérea de entardecer (prédio-herói, terreno em colcha de campos, mata, céu de pôr do sol, luzes) renderizada no Blender 4.5 por código, com acabamento de pintura (Glare + Kuwahara), para recriar quadros de referência estilo "maquete pintada" e comparar lado a lado. Use quando pedirem cena 3D realista com luz/sombra de verdade em quadro parado ou poucos quadros (fundo, capa, plano 2,5D), ou "versão Blender". Para vídeo com muito movimento prefira three.js (motion-3d-por-referencia).
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Cena pintada no Blender (por código, grátis)

Feito em 11/12/2026 recriando a ref. DgSLa9rh9Y3 (fábrica ao entardecer). Resultado ~70% da referência; ~4 min/quadro 1080×1920 na GTX 750.

## Peças (`scripts/`)
- `mundo.py`: gera tudo. Args após `--`: `--cena A|CEU --w --h --amostras --saida X.jpg --texto MEMÓRIA [--hdri arq.hdr --giro graus --brilho 0.22]`.
  - `ceu()` cúpula (gradiente + nuvens ruído, ou HDRI tingido por multiplicação) · `terreno()` plano 9000 (Voronoi CHEBYCHEV esticado = campos, faixas, névoa por View Distance) · `mata()` Geometry Nodes (ruído > 0.53, Poisson) · `heroi()` galpão 140×40×7, telhado modular 11×8, respiros, linhas, mastros, letreiro em pé, lâmpadas+luzes, cerca, contêineres, pátio · `luz_e_camera(loc, alvo, lente)` · `render()` Cycles GPU CUDA + OIDN, AgX Punchy, exposição 1.5, compositor Glare→Kuwahara(3).
  - Salva com `save_render` em caminho absoluto (caminho com espaço quebra `write_still`).
- `compor.py ceu.jpg chao.jpg saida.jpg W H`: junta céu (câmera de frente) + chão (câmera aérea) no horizonte a 50%, com fio laranja e brilho rosa (montagem 2,5D da referência).
- `medir.py ref.jpg nosso.jpg`: cor mediana de 6 zonas (céu topo/horizonte, chão esq/dir, pátio, telhado) para acertar cor por número.

## Comandos
```bash
B="/c/Program Files/Blender Foundation/Blender 4.5/blender.exe"; H=00-Sistema/03-Assets/02-Hdri
"$B" -b --factory-startup -P mundo.py -- --cena CEU --w 1080 --h 1920 --amostras 8 --hdri $H/belfast_sunset_2k.hdr --giro 240 --brilho 0.22 --saida CEU.jpg
"$B" -b --factory-startup -P mundo.py -- --cena A --w 1080 --h 1200 --amostras 32 --saida A_chao.jpg
python compor.py CEU.jpg A_chao.jpg A.jpg 1080 1920
ffmpeg -i ref.jpg -i A.jpg -filter_complex "[0]scale=540:960[a];[1]scale=540:960[b];[a][b]hstack" par.jpg
```
Prévia rápida: 540×960, 24 amostras (~20 s; com mata densa ~100 s). Céu: renderize 1 vez e reaproveite.

## Lições
- No world shader use `Generated` como direção (Incoming dá céu chapado).
- Mix no compositor por nome de socket quebra (RNA not found): névoa vai no material do terreno (Camera Data → View Distance).
- Horizonte da ref. a 50% = câmera quase horizontal; aérea + céu em 2 renders compostos casa melhor que 1 câmera.
- HDRIs grátis CC0: `00-Sistema/03-Assets/02-Hdri/` (Poly Haven: belfast_sunset, kloppenheim_02, the_sky_is_on_fire).
- Limite: traço de pintura à mão não sai do Kuwahara; para isso, shader de pintura + contorno (ver three.js).
