---
name: estilos-github-4
description: Produz vídeo nos 19 estilos da Leva GitHub 4 (16/12/2026) do Studio - RS-01 a RS-05 (objeto no pedestal, maquete de brinquedo, colagem com marcações, mapa de papel, trilho do tempo), RV-01 a RV-03 (do chão ao espaço, loop infinito, escritório que muda de luz), BP-01 (mascote 3D), BF-01 a BF-03 (curtas em Blender), IM-01 (números gigantes), PR-01 (teatrinho de papel), PD-01 a PD-04 (documentário de papel) e PX-01 (câmera dentro das fotos). Use quando o pedido citar um desses cards ou nomes.
---

# Leva GitHub 4: 19 estilos, 3 comandos

> **Direção de arte primeiro.** Carregue `direcao-de-arte`, preencha o `DESIGN.md` e faça a prancha. O exemplo dá só o LOOK; objetos, cenário, personagem e ação nascem do tema. O `render` recusa sem isso.

```
python 00-Sistema/01-Bin/leva4.py novo    <slug> <CARD>      # cria 04-Projetos/<data>_<slug>/peca/ com o código do exemplo
python 00-Sistema/01-Bin/leva4.py quadros <slug> 1,4,8       # quadros parados em previa/_QUADROS.jpg
python 00-Sistema/01-Bin/leva4.py render  <slug> [--fim S] [--voz arquivo.wav]   # previa/final.mp4
python 00-Sistema/01-Bin/enviar.py reel <slug>
```
Nada de `npm install`: os comandos já usam o Chrome, o Blender e os módulos instalados. Não siga a instalação de Mac/Linux dos READMEs. Textos só em PT-BR; voz do Well pelo `padrao01.py voz`.

## O que editar em cada motor
| Sigla | Pasta em `01-Ferramentas/` | Edite | Leia antes |
|---|---|---|---|
| RS | `25-ReelSkills` | `peca/brief.js` (frases e segundos por cena; mantenha `ROCKET_STORY`) e `peca/story.js` (cenas: 1 função por fala; troque o foguete pela peça do tema). Só tempo `k.t/k.u/k.p`, nunca `Math.random` | `template/README.md`, `docs/reference.md`, `README.md` do estilo |
| RV | `28-ReverseEngineerVideo` | `peca/src/video.html` (+ `scenes.js`, `hud.js`); `renderFrame(t)` desenha o instante. `render` pede `--fim` | `SKILL.md`, `stages/3-build.md` |
| IM | `15-IdeaToMotion` | `peca/compositions/sN.html`, `facts.md`, `storyboard.md` | `skills/idea-to-motion/SKILL.md`, `references/craft.md` |
| PR | `22-PaperReel` | `peca/src/scenes.js`, `bridges.js`, `score.js`, `voice/script.json` | `SKILL.md`, `references/style.md` |
| PD | `21-PaperDocVideo` | `peca/story.py` (uma função por batida, `v.at("palavra")`), `words.json` com os tempos da NOSSA voz e `voice.mp3`. PD-01 × PD-02 são variações do mesmo motor | `SKILL.md` |
| PX | `23-ParallaxDoc` | `peca/shots.json`, `peca/film/`; fotos em camadas com `plugin/skills/parallax-doc/scripts/cut_layers.py` | `plugin/skills/parallax-doc/SKILL.md` |
| BF | `04-BlenderFilmMaking` | `peca/film.py`, `assets.py`, `sound.py` | `.claude/skills/blender-film-making/SKILL.md` |
| BP | `05-BlenderProcedural` | exemplo de leitura: atuação, mãos, fala | `skills/procedural-blender-animation/SKILL.md` |

## Avisos
- **BF e BP precisam do Blender, que não está instalado neste PC (16/12/2026).** Só instale com OK do dono.
- **BF e BP no Blender (Cycles) são lentos na GTX 750.** Sempre `quadros` primeiro, meça 1 quadro e peça OK do tempo total antes do final. Feitos para Blender 5.3; aqui é o 4.5.
- **BP-01:** o personagem Octet é do autor (só o código é MIT). Crie um mascote novo; o vídeo de exemplo não entra no pacote vendido.
- **BF:** os vídeos de exemplo são CC BY 4.0 (crédito: github.com/manfye/blender-film-making).
- **PX:** cada foto precisa de fonte e licença em `CREDITOS.md`.
- PX-01: o exemplo veio sem as fotos originais; `quadros` só fica completo depois que você puser as suas.
