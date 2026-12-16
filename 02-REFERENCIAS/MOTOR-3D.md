# Motor 3D do projeto (three.js) — criado em 11/12/2026

**Onde:** `01-FERRAMENTAS/Motor3D/`. É o criador 3D oficial do projeto: objetos e cenas 3D em código (three.js 0.187), com o
mesmo arquivo de peça servindo ao **vídeo** (render.mjs), ao **banco de peças** (4 vistas) e à **página interativa**
(visualizador.html). Primeira peça: notebook realista (paleta ref. 103: branco, preto, amarelo).

## Peças e arquivos
| Arquivo | Faz |
|---|---|
| `src/estudio.js` | **estúdio realista**: ambiente de softboxes (reflexo de foto de produto), chão creme que rebate luz, luz chave quente + recorte frio, sombra de contato, materiais `MAT.*` e texturas procedurais |
| `src/pecas/NOME.js` | uma peça = `criar()` → `{ grupo, pose(k), partes }`; base em y = 0, frente para +z; só importa `three` e `../estudio.js` |
| `src/luz.js` · `src/ds.js` | luz e imagem do vídeo (já usam o estúdio; tom `aces`) |
| `src/main.js` | o filme (tabela T, câmera, `estado(t)`) — modelo da skill `motion-3d-por-referencia` |
| `visualizador.html` | página responsiva: girar, pinça/roda, vistas prontas, abrir/fechar, giro automático. `?peca=nome` |
| `render.mjs` | `peca NOME --luz=filme --fundo=claro` (4 vistas) · `at T --q=rascunho` · `video` · `video --alfa` (fundo transparente) |

## Materiais (`MAT`) — use estes, não `MeshStandardMaterial` cru
`pintura(cor)` (acetinado + verniz + granulado) · `aluminio(cor)` (escovado, anisotropia) · `polido(cor, r)` (metal
espelhado: chanfro, dobradiça) · `plastico(cor, r)` · `borracha()` · `vidro(opac)` (tela/lente) · `emissivo(cor, força)`
(LED) · `tela(textura)` (painel aceso). Texturas: `granulado`, `escovado`, `furos` (grade de alto-falante).

## Regras aprendidas (o que deu errado e a regra que ficou)
1. **Textura de rugosidade multiplica a rugosidade.** Granulado em cinza médio (≈0,5) deixou tudo 2× mais brilhante e
   criou estrelas de reflexo. Regra: `roughnessMap` sempre perto de branco (228–255).
2. **Metal polido reflete o ambiente; ambiente escuro = metal preto.** Um filete polido cobrindo a tampa a deixou preta.
   Regra: filete/chanfro só na **borda** (peça 0,005 maior e 0,003 abaixo da face) e ambiente com fundo cinza, não preto.
3. **Face que aponta para baixo só vê o chão.** As costas da tampa aberta (112°) ficavam cinza-azuladas. Regra: o
   estúdio tem chão creme rebatedor; nunca deixar o hemisfério de baixo do ambiente escuro.
4. **Luz pontual em material brilhante = estrela.** Rebote da tela em 0,6 fez brilho falso no teclado. Regra: ≤0,12.
5. **Legendas de tecla em 1 InstancedMesh:** atributo por instância (`celula`) + atlas em canvas lido no shader; letra
   não estica (escala pela largura da tecla). 1 draw call para ~80 teclas.
6. **Sempre olhar as 4 vistas** (`render.mjs peca`) em fundo claro e escuro antes de animar ou publicar.
7. Página responsiva: grid com `grid-template-columns:minmax(0,1fr)` e controles `width:100%` no celular (senão a fila
   de botões estica a página para 507 px num celular de 375).

## Ferramentas do projeto ligadas ao motor
- **Skills three.js** (`.claude/skills/threejs-*`, 51): consultar a do assunto (materiais, luz, sombra, pós, câmera,
  procedural) antes de inventar; `motion-3d-por-referencia` = fluxo de vídeo (perícia → peças → folha → render).
- **Remotion / padrão 01:** `node render.mjs video --alfa` gera ProRes 4444 com fundo transparente → entra como clipe no
  quadro, isométrico ou vitrine de motion (`02-REFERENCIAS/TECNICAS-MOTION.md`), com legenda e voz do pipeline normal.
- **FFmpeg:** versão leve para Reel (`-crf 23`) e conferência; `folha.py` da skill para a folha de quadros.
- **Blender (cache obj3d)** continua sendo a fonte das receitas 3D de traço do padrão 01 (`receitas3d.ts`); o Motor3D é
  para objeto **realista** em close.

## Skill
**`objeto-3d-realista`** (`.claude/skills/objeto-3d-realista/SKILL.md`) é o manual completo para criar qualquer objeto
neste nível: contrato da peça, ficha, hierarquia de detalhe, tabela de materiais, checklists por família (eletrônico,
veículo, embalagem, móvel, ferramenta, comida, arquitetura, personagem) e conferência. Biblioteca de detalhes:
`src/detalhe.js` (torno, extrudar, tubo, filete, linhaPainel, parafuso, instancias, fendas, etiqueta, rotuloCilindro,
desgaste, fundir, pousar). Peças prontas: `notebook` (eletrônico) e `garrafa` (revolução, prova da skill).

## Nova peça (receita)
1. Copie `src/pecas/notebook.js` como molde; troque a geometria, mantenha `MAT` e o contrato `{grupo, pose, partes}`.
2. `node render.mjs peca NOME --luz=filme --fundo=claro` → corrija até as 4 vistas lerem (≤5 rodadas).
3. Visualizador: `visualizador.html?peca=NOME`. Vídeo: `carregarPeca('NOME', [l,a,p])` no `main.js`.
