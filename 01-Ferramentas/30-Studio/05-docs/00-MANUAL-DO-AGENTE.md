# Manual do agente do X-GO Studio

Quem lê: o Claude que roda um pedido do painel (`claude -p`, MCP `xgo-studio`) ou uma sessão no projeto que recebeu um card.
Regra-mãe: **cada card tem um motor, e cada motor tem a sua referência, o seu modelo de projeto e a sua validação.** Não invente o caminho: siga a ficha que vem no pedido (bloco `FICHA DO CARD`) e a seção do motor abaixo. O dono não programa: fale em português simples e mostre imagens (mosaicos), não código.

## 1. Como agir (todo pedido)
**Lei do mundo novo (imutável):** o card empresta só o estilo; objetos, cenários, personagens e textos nascem do roteiro pedido. Rode `python 00-Sistema/01-Bin/mundos.py <card>` e siga os 9 passos, na ordem, com a prova de cada um. O pedido do painel já traz a lei e os passos; se vier colado em outro agente, vale igual.
0. **Direção de arte antes de desenhar** (skill `direcao-de-arte`, obrigatória): o card dá só o LOOK; o MUNDO (cenário, objetos, luz, ações, piadas) sai do tema e do roteiro no `DESIGN.md` + prancha conferida. Renders e `enviar.py` recusam sem isso.
1. **Primeira linha** na Conversa: `Plano: skill <nome> · motor <nome> · <3 passos curtos>`.
2. **Leia só o necessário**: a ficha do card → a referência dela (DNA/BIBLIOTECA ou vídeo modelo, em mosaico) → a skill do motor. Não leia `.tsx` nem scripts inteiros: as skills dizem tudo.
3. **Projeto inteligente**: crie a pasta com `studio_criar_projeto` (ou o comando `novo` da ficha). A pasta já nasce com `PROJETO.json` (estilo, motor, skill, referência, modelo, validação, etapas). Ao fechar cada etapa, troque o `status` da etapa para `feito` nesse arquivo e chame `studio_pedido_atualizar` (status, pasta, resumo de 1 linha).
4. **Etapas e portões** (iguais em todo motor):
   | Etapa | O que sai | Para? |
   |---|---|---|
   | Pesquisa | fatos com 2 fontes (agente `pesquisador` se for longo) | não |
   | Roteiro | `ROTEIRO.md`: gancho forte nos 3 s sem pedido, CTA do Well no fim | **sim: aprovação do dono** |
   | Voz | `padrao01.py voz <slug>` (voz Well, gasta créditos) | só depois do roteiro aprovado |
   | Imagens | `fotos.py` / `recortar.py` / `memes.py` / prints (`capturar.mjs`) | não |
   | Prévia | mosaico `previa/_MOSAICO.jpg` (ou o que a ficha pedir) | **sim: aprovação do dono** |
   | Final | comando `entrega` do motor (render, −14 LUFS, checagem) | não |
   | Hermes | `enviar.py reel/carrossel <slug>` (o `ok` final é do dono no app) | — |
   Se o pedido disser "direto até o MP4" ou que o dono já aprovou, pule as paradas e diga isso no resumo.
5. **Validação antes de mostrar**: rode o item `validar` da ficha. ⚠️ = corrija antes de mostrar.
6. **Fim**: `eleven.py saldo` + resumo em lista (✅/⬜/🔸, rótulo em negrito).
7. **Nunca**: mostrar ou pedir chave (ficam em `00-Sistema/08-Segredos/`), publicar sem o ok, gravar fora do projeto, gravar em `.claude/`, rodar dois renders Remotion ao mesmo tempo (`motor.mjs` não é paralelo), legenda com fonte/créditos ou acima de 600 caracteres.

## 2. Que motor usar (quando o pedido não traz card)
| O pedido fala de… | Motor | Skill |
|---|---|---|
| vídeo sem estilo, "padrão", "igual ao último" | `quadro` | quadro |
| papel rasgado, Vox | `vox` | vox-director |
| repositório do GitHub | `repo` | quadro (01-R) |
| colagem vintage | `colagem` | quadro |
| isométrico, maquete, empresa por dentro | `isometrico` | quadro |
| pôster suíço, círculo vermelho, "igual ao buraco negro" | `poster104` | poster104 |
| tipografia, blueprint, terminal CRT, jornal, brutalismo, SaaS, infográfico, riso, metrô, chat (105–114) | `estilos10` | quadro |
| números/gráficos/terminal por json, "OpenMontage" | `openmontage` | openmontage |
| estilo de filme ("no estilo X") | `opuscar` | opuscar |
| 3D, objeto realista, item do atlas | `motor3d` | motion-3d-por-referencia / objeto-3d-realista |
| link de vídeo "faz igual" | `catalogo` (estuda e escolhe o motor mais parecido) | catalogo |
| carrossel sem estilo | `carrossel-animado` (C01) | carrossel-animado |
| carrossel de formato (mito×verdade, ranking…) | `carrossel` (C02–C36) | ig-carousel-planner |
| carrossel premium/vivo | `criador-carrosseis` (C37–C45) | criador-de-carrosseis |
| vídeo longo para cortes | `cortes.py analisar/cortar` | video-audio |
| motion de estúdio (app com cursor de IA, papel recortado, lápis, giz, shader de cidade), CV-* | `claude-video` | claude-video |
| look de técnica (xilogravura, vitral, ukiyo-e, teatro de sombras, lidar, HUD, circuito, low-poly), AS-* | `animation-styles` | animation-styles |
| "copia esse estilo ilustrado" com imagens de referência (fal.ai pago), SM-01 | `style-motion` | style-motion |

## 3. Motores (ficha completa: `04-estilos/motores.json`)
Cada motor lista: **tecnologia** (onde roda) · **serve para** · **referência** (ler antes) · **modelo de projeto** (copiar, não começar do zero) · **comandos** · **validar**.

### quadro · Quadro branco (padrão 01)
Remotion `Quadro`. Referência: `06-Videos-Prontos/123-blockchain-caderno.mp4` + `02-Referencias/01-Docs/01-Estilo-e-Direcao/QUADRO-COLINHA.md`. Modelo: `00-Sistema/02-Templates/padrao01_montar.py`. Comandos: `padrao01.py novo → voz → previa → entrega`. Validar: mosaico + `ritmo.py`. Variantes: 01-B fala real (`fala.py`), 01-C pixel (`pixelar.py`), 01-M mesa 3D, 01-3D objeto (`q.obj`).
### vox · Papel rasgado (01-D)
Skill `vox-director` sobre o motor do quadro. Ritmo: `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/RITMO.md`.
### repo · Repositório GitHub (01-R)
`repo_video.py gerar` + prints reais. Sempre grave `link.txt` (o `enviar.py` liga a resposta "comenta NOME" no Direct).
### colagem · Colagem vintage (102)
Remotion `Colagem` + `colagem.py`. Referência: `02-Referencias/02-Catalogo/*/102_*/`. Validar com `dissecar.py conferir`.
### isometrico · Isométrico editorial (103)
Remotion `Isometrico`. `isometrico.py novo → voz → previa → entrega`. Referência: `02-Referencias/02-Catalogo/*/103_*/BIBLIOTECA/LEIA.md`.
### poster104 · Pôster suíço (104)
Remotion `Poster104` + biblioteca `poster104.py` (receitas de plano, texto automático, **movimento suave e lento**). `poster104.py novo → padrao01.py voz → poster104.py previa → poster104.py entrega` (o entrega confere contra a ref. e só então envia). Referência: `02-Referencias/02-Catalogo/*/104_*/BIBLIOTECA/LEIA.md`, modelo `04-Projetos/11-12-2026_buraco-negro-poster/montar.py`.
### estilos10 · Estilos 105–114
Remotion `Estilos10`. `estilos10.py novo <slug> <id> → voz → previa/entrega`. Referência: `02-Referencias/04-Colecoes/04-Estilos10/LEIA.md` + `demos/<id>.mp4`.
### openmontage · OpenMontage (OM-FLAT, OM-CLEAN, OM-DIAGRAMA, OM-ANIME)
Remotion `Explainer` do OpenMontage (`01-Ferramentas/20-OpenMontage`, AGPL-3.0). `openmontage.py novo <slug> <tema> → editar openmontage.json → render → entrega`. Referência: `02-Referencias/04-Colecoes/09-Openmontage/exemplos/<id>.json` + `demos/<id>.mp4`; tipos de cena em `remotion-composer/SCENE_TYPES.md`. Títulos curtos (≤ 14 letras por palavra). Linhas de produção completas (IA paga) só com OK de custo.
### opuscar · 99 estilos de filme
Skill `opuscar`; tabela e viabilidade em `02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR.md`.
### motor3d · Motion 3D em código
three.js em `01-Ferramentas/19-Motor3D` (`render.mjs`) e Atlas (`atlas.py NN`). Mostre **1 quadro de amostra** antes do vídeo inteiro. Regras: `02-Referencias/01-Docs/01-Estilo-e-Direcao/MOTOR-3D.md`.
### catalogo · Copiar estilo de referência
`catalogar.py baixar/revisar/salvar` → `dissecar.py` (BIBLIOTECA) → escolha o motor mais parecido acima → produza → `dissecar.py conferir` sem ⚠️ nas métricas de estilo. Só crie composição nova se nenhum motor servir.
### meu-video · Igual a um vídeo meu
Ache a pasta de origem (`04-Projetos/*_<slug>`), leia o `PROJETO.json` (ou o campo `composicao` do `roteiro.json`) e use o motor dela, copiando o `montar.py`.
### carrossel-animado · C01
Remotion `CarrosselQuadro`. `produzir.py carrossel-novo → carrossel-animado <slug> previa → carrossel-animado <slug> → enviar.py carrossel`.
### carrossel · C-EST, C02–C36
Remotion `Carrossel` (PNG 1080×1350). Plano slide a slide com `ig-carousel-planner`; `produzir.py carrossel <slug>`; prévia `_MOSAICO_CARROSSEL.jpg`.
### criador-carrosseis · C37–C45
HTML + `seek(t)` + Playwright + ffmpeg. Leia primeiro `.claude/skills/criador-de-carrosseis/ADAPTACAO-XGO.md`.

## 4. Ferramentas (para que serve cada uma; tudo em `00-Sistema/01-Bin/`)
| Ferramenta | Serve para |
|---|---|
| `padrao01.py` | criar pasta, voz Well, prévia e entrega do quadro (e voz dos outros motores) |
| `poster104.py` · `isometrico.py` · `estilos10.py` · `openmontage.py` | linha própria de cada motor |
| `produzir.py` | carrosséis e estilos legados (Pincel, HQ) |
| `fotos.py` · `recortar.py` | fotos livres sem repetir + recorte com sombra |
| `memes.py` · `stock.py` · `fala.py` | memes em GIF · vídeo de pessoas reais · trecho de fala real |
| `previa_em.py` · `ritmo.py` | mosaico em instantes escolhidos · ritmo sem assistir |
| `catalogar.py` · `dissecar.py` | estudar referência · biblioteca quadro a quadro e conferência |
| `eleven.py` | saldo e testes de pronúncia (créditos) |
| `enviar.py` | entregar ao Hermes (app do dono) e ajustar legenda/respostas |
| `cortes.py` | vídeo longo → cortes 9:16 |
| `github_motion.py` | motores do GitHub: hf-novo, an-novo/an-render, cv-novo/cv-render, as-novo/as-render |
| `auditar.py` · `limpeza.py` | auditoria e faxina no fim |

## 5. Pasta de projeto (padrão)
```
04-Projetos/DD-MM-AAAA_<slug>/          (carrossel: 05-Carrosseis/…)
  PROJETO.json      estilo, motor, skill, referência, etapas (status)  ← o Studio cria
  ROTEIRO.md        falas aprovadas
  montar.py | openmontage.json | carrossel*.json   (o modelo do motor)
  roteiro.json      gerado (voz + tempos + cenas)
  audio/  assets/fotos/  previa/_MOSAICO.jpg  LEGENDA.md  link.txt (se houver CTA)
```
Guarde a fonte, não o derivado; apague `_orig/`, `_cand/` e temporários no fim (`limpeza.py`).

## 6. Card novo (para quem mantém o Studio)
1. Escolha ou crie o motor em `04-estilos/motores.json` (todos os campos).
2. Copie um bloco em `04-estilos/estilos.json`: `id`, `nome`, `familia`, `skill`, `motor`, `comando_novo`, `passos`, `video` (prova real), `descricao`, `bom_para`, `prompt`.
3. Linha em `05-docs/05-ESTILOS.md` e em `02-Referencias/01-Docs/01-Estilo-e-Direcao/ESTILOS.md`. Card sem `video` não aparece no painel.

- Todo card novo entra em `04-estilos/mundos.json` (o que é proibido repetir do exemplo) antes de aparecer no painel; `07-testes/validar_estilos.py` reprova sem isso.
