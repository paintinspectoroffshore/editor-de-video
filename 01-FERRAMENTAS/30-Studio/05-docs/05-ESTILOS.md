# Estilos e a ferramenta que cada um chama

Galeria do Studio = 4 abas, lidas do projeto a cada minuto (nada fixo no código além de `04-estilos/estilos.json`).

| Aba | Origem | Quantos | Ao enviar, o Claude usa |
|---|---|---|---|
| Estilos (Do estúdio) | `04-estilos/estilos.json` | 12 | o comando e a skill da tabela abaixo |
| Estilos (Opuscar) | `02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR.md` §Os 99 + capas em `02-Referencias/03-Frames/15-Opuscar/` | 99 | skill `opuscar` |
| 3D | atlas da skill `motion-3d-por-referencia` (`ficha.json`, `previa.mp4`, `poster.jpg`, `PROMPT.md`) | 18 | skill `motion-3d-por-referencia` + `01-Ferramentas/19-Motor3D` |
| Inspiração | `02-Referencias/02-Catalogo/NN_*` (+ `INDICE.md`) | 100+ | skill `catalogo` (gramática da referência no padrão 01) |
| Meus motions | `06-Videos-Prontos/*.mp4` | todos | `montar.py` do projeto de origem como modelo |

## Estilos de produção (`estilos.json`)
| id | Estilo | Cria a pasta (custo zero) | Skill | Formato |
|---|---|---|---|---|
| 01 | Quadro de briefing (padrão) | `padrao01.py novo` | quadro | 9:16 |
| 01-B | Quadro com fala real | `padrao01.py novo` + `fala.py` | quadro | 9:16 |
| 01-C | Quadro pixel misto | `padrao01.py novo` + `pixelar.py` | quadro | 9:16 |
| 01-D | Papel rasgado (Vox) | `padrao01.py novo` | vox-director | 9:16 |
| 01-R | Repositório GitHub | `padrao01.py novo` / `repo_video.py gerar` | quadro | 9:16 |
| 102 | Colagem vintage | `padrao01.py novo` + `colagem.py` | quadro | 9:16 |
| 103 | Isométrico editorial | `isometrico.py novo` | quadro | 9:16 |
| 104 | Pôster suíço | `poster104.py novo` | poster104 | 9:16 |
| OM-FLAT · OM-CLEAN · OM-DIAGRAMA · OM-ANIME | OpenMontage (flat, gráficos, terminal, fotos) | `openmontage.py novo <slug> <tema>` | openmontage | 9:16 |
| P | Pincel (p5.brush) | `produzir.py novo` | reel | 9:16 |
| HQ | HQ cartoon | `produzir.py novo` | reel | 9:16 |
| C01 | Carrossel animado em fluxo | `produzir.py carrossel-novo` | carrossel-animado | 4:5 |
| C-EST | Carrossel estático | `produzir.py carrossel-novo` | ig-carousel-planner | 4:5 |
| 3D | Motion 3D do zero | (pela skill) | motion-3d-por-referencia | 16:9 |

Abas do Studio sem estilo próprio (o painel manda um prompt pronto): **Website** (página/landing da X-GO), **Apresentação** (skill `pptx`), **Edição de vídeo** (`cortes.py analisar/cortar` + skill `video-audio`), **Lut** (cor com ffmpeg `lut3d`/`eq`), **Imagem** (editor de capa no próprio painel, salva em `08-dados/biblioteca/`).

Estilo novo: acrescente um bloco em `estilos.json` (id, nome, família, formato, skill, `comando_novo` com `<slug>`, vídeo de exemplo `prontos/...`, prompt com lacunas `[EM COLCHETES]`). Aparece no painel e no MCP em até 5 minutos (ou ao religar o painel).
