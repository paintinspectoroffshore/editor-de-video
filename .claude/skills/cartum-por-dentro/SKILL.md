---
name: cartum-por-dentro
description: ESTILO 119 CARTUM POR DENTRO (opção adicional). Reel 9:16 em 3D de cartum com traço de nanquim e cor chapada - personagem ou objeto aberto em corte, cada parte uma piada visual. Use só quando o roteiro pedir leveza (humor, público geral, infantil, analogia divertida) ou quando o dono pedir "cartum", "cartoon", "igual ao do agente por dentro". Para tema técnico ou sério use corte-engenharia.
---
# Cartum por dentro (estilo 119)
Modelo: `04-Projetos/16-12-2026_agente-por-dentro/` · vídeo `06-Videos-Prontos/219-agente-por-dentro.mp4`. O dono achou infantil como padrão (16/12/2026) e mandou guardar como opção.

## Look
- Sem `tecnico()`: cor chapada em tons, traço `.62`, peças arredondadas, personagem com rosto, lápis que desenha e hachura que pinta.
- Cada órgão é uma metáfora engraçada (peixe = memória). `clima: divertido` ou `curioso`.

Motor: `01-Ferramentas/07-Cartum3D/` (leia `LEIA.md`). O projeto tem `maquinas.js` (peças), `quadros.js` (câmera, tempos, textos), `montar.py` (voz + sons + trilha).

## Passos
1. Pesquisa com fonte → `ROTEIRO.md` (8 falas, ~130 palavras = 40 s) → `padrao01.py voz <slug>` → `python montar.py audio` (gera `filme.json` com o tempo de cada palavra).
2. `DESIGN.md` com mundo novo para o tema; nunca reaproveite as peças do modelo, só a estrutura.
3. Quadros de teste: `node 01-Ferramentas/07-Cartum3D/render.mjs <projeto> quadros 1 5.2 … --w=540 --saida=.tmp-agente/q` e um mosaico. Rascunho de movimento: `… video x.mp4 --w=360 --fps=15` (~15 s).
4. `design_check.py <slug> --final` → vídeo 1080p em segundo plano (~6 min para 40 s) → `python montar.py final mudo.mp4 06-Videos-Prontos/NN-slug.mp4`.
5. Conferir duração, −14 LUFS e mosaico; mandar cópia 720p ao dono. Hermes só com o OK dele.
