---
name: objeto-3d-realista
description: Cria QUALQUER objeto 3D realista e muito detalhado em three.js no Motor3D do projeto (eletrônico, veículo, móvel, embalagem, comida, ferramenta, arquitetura, planta, personagem estilizado, máquina), com materiais PBR de verdade, chanfros, linhas de painel, micro-detalhes, rótulos em PT-BR, estúdio de produto e conferência em 4 vistas; a mesma peça serve ao vídeo (Reel/padrão 01/Remotion), ao banco de peças e à página HTML interativa. Use quando pedirem "objeto 3D", "modelo 3D", "produto em 3D", "3D realista", "3D detalhado", "peça para o Motor3D", "notebook/celular/carro/garrafa… em 3D", ou quando um objeto 3D do vídeo parecer "de brinquedo", "chapado", "de plástico" ou "sem detalhe".
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Objeto 3D realista (Motor3D)

Motor: `01-Ferramentas/19-Motor3D/` (three.js 0.187). Doc e regras aprendidas: `02-Referencias/01-Docs/01-Estilo-e-Direcao/MOTOR-3D.md`.
Molde completo: `src/pecas/notebook.js` (eletrônico, caixas, instâncias, shader de legenda) e `src/pecas/garrafa.js`
(revolução, rótulo curvo, tubo, rosca). Folhas de referência: `01-Ferramentas/19-Motor3D/notebook-4-vistas.jpg`.

**Ferramentas (use, não reinvente):**
- `src/estudio.js` → `MAT.*` (materiais), `montarEstudio`, `ambienteEstudio`, `sombraContato`, `granulado/escovado/furos`.
- `src/detalhe.js` → `caixa`, `cilindro`, `pilula`, `esfera`, `torno`, `extrudar`, `tubo`, `filete`, `linhaPainel`,
  `parafuso`, `instancias`, `fendas`, `etiqueta`, `rotuloCilindro`, `desgaste`, `fundir`, `pousar`.
- Skills de apoio (abra só a seção do problema): `threejs-materials`, `threejs-lighting`, `threejs-geometry`,
  `threejs-procedural-geometry`, `threejs-procedural-materials`, `threejs-shadow-systems`, `threejs-textures`,
  `threejs-performance`; vídeo: `motion-3d-por-referencia`.

## 0. Contrato da peça (nunca quebre)
```js
// src/pecas/NOME.js — só importa 'three', '../estudio.js', '../detalhe.js' (e addons de three)
export default function criar(opcoes = {}) {
  const g = new THREE.Group(); g.name = 'NOME';
  ...                                   // base em y = 0, frente para +z, centro em x = z = 0
  const pose = k => { ... };            // k 0→1: o movimento principal (abrir, ligar, girar roda, encher)
  pose(0);
  return { grupo: g, pose, partes: { ... } };   // partes = o que a animação/visualizador mexem
}
```
- Escala: 1 unidade ≈ 10 cm para objetos de mão/mesa (notebook 3,2 de largura). Objeto grande (carro, casa): 1 = 1 m,
  e diga no topo do arquivo. Proporções **medidas** de um produto real (largura × altura × profundidade, raios), nunca
  "a olho": escreva as constantes no topo (`const L = 3.2, P = 2.2, E = 0.11`).
- `pose(k)` pura (sem estado acumulado, sem `Math.random` sem semente) — o render do vídeo exige.
- Cada peça gera ≤ ~150 draw calls e ≤ ~300 mil triângulos (Intel HD 630/GTX 750). Repetição → `instancias`; partes
  estáticas do mesmo material → `fundir`.

## 1. Antes de modelar: a ficha (2 minutos, no comentário do topo)
1. **O que é e de que é feito**, parte por parte (ex.: corpo = alumínio pintado; teclas = plástico ABS fosco; tela = vidro).
2. **Medidas** (de ficha técnica ou foto com escala) e **raio das bordas** (todo objeto industrial tem raio: 1–5 mm).
3. **Hierarquia de detalhe** (a regra de ouro — é ela que separa "bloco" de "produto"):
   - **Primária** (silhueta, 1–5 volumes): lida de longe. Errou aqui, nada salva.
   - **Secundária** (10–40 itens): emendas, linhas de painel, botões, portas, alças, tampas, recortes, chanfros.
   - **Terciária / micro** (dezenas): parafusos, furos, fendas, LEDs, legendas, rótulos, textura de superfície,
     pés de borracha, costuras, rebites, gravações. O olho não lista, mas sente a falta.
4. **Paleta**: no projeto, cores do estilo do vídeo (ref. 103: branco `#f1efe9`, preto `#141414`, amarelo `#f2b51c`;
   padrão 01: grafite/azul/vermelho). Um acento só.
5. **Movimento**: o que `pose(k)` faz e quais `partes` expõe. Pivôs no lugar físico (dobradiça, eixo, rosca).

## 2. Modelagem (ordem fixa)
1. **Primária** com `caixa` (sempre arredondada, raio ≥ 0,003), `torno` (tudo que gira: garrafa, copo, lâmpada,
   pneu, botão, vaso, lata), `extrudar` (contornos: logo, placa, chave, peça recortada), `tubo` (cabos, alças, canos,
   fios — sempre curva suave por 5–9 pontos). Paredes com espessura: perfil de torno sobe por fora e volta por dentro.
2. **Secundária**:
   - `filete` na borda superior de cascas → a linha de luz do chanfro diamantado (só a borda aparece).
   - `linhaPainel` onde duas peças se encontram (porta, tampa de pilha, emenda de plástico, capô).
   - Recortes rebaixados (vão do teclado, tela, área do touchpad) = caixa fina **escura e um pouco abaixo** da face.
   - Botões/portas: pílulas pretas foscas `MAT.plastico('#050505', 0.9)` + língua metálica dentro.
   - Dobradiças/eixos: cilindro + anéis polidos nas pontas.
3. **Terciária**: `instancias` para tudo que se repete (teclas, estrias, rebites, janelas, folhas, parafusos);
   `fendas` para ventilação; `furos` (alphaMap) para grades de som; `etiqueta`/`rotuloCilindro` para telas, rótulos,
   placas e gravações (texto **em PT-BR**, nunca marca real de terceiros); LEDs com `MAT.emissivo`.
4. **Peso visual**: pés/apoios encostando no chão + `sombraContato` (o objeto pousa, não flutua).

## 3. Materiais (sempre `MAT`, nunca `MeshStandardMaterial` cru)
| Superfície real | Material | Notas |
|---|---|---|
| plástico pintado, eletrodoméstico, carcaça | `MAT.pintura(cor, {r, verniz, relevo})` | verniz 0,3–0,6; relevo 0,1–0,3 |
| alumínio, aço inox, latas | `MAT.aluminio(cor, {r, anis})` | escovado + anisotropia: o brilho "estica" |
| cromado, chanfro, logo espelhado, dobradiça | `MAT.polido(cor, r)` | r 0,14–0,3; só em áreas pequenas |
| plástico ABS, teclas, peças técnicas | `MAT.plastico(cor, r)` | r 0,45–0,9 |
| pneu, pé, alça, vedação | `MAT.borracha(cor)` | r 0,92, sem brilho |
| tela, lente, janela | `MAT.vidro(opac)` por cima de `MAT.tela(textura)` | vidro sempre por cima do painel |
| LED, luz de fundo, farol | `MAT.emissivo(cor, força)` | força 1,5–3 (o tom ACES segura) |
| madeira, tecido, couro, cerâmica, comida | `MeshPhysicalMaterial` + textura canvas (veios, trama, poros) + `sheen` em tecido, `clearcoat` em cerâmica/verniz, `transmission` em vidro grosso/líquido | pôr em `MAT` se reutilizar |

**Regras de material (aprendidas na prática, veja MOTOR-3D.md):**
- `roughnessMap` multiplica a rugosidade → textura **quase branca** (228–255), senão tudo fica 2× mais brilhante.
- Metal reflete o ambiente: com ambiente escuro vira preto. Metal grande só com o estúdio (`montarEstudio`).
- Nada 100% preto nem 100% branco: preto `#0b0b0c`–`#1a1a1c`, branco `#f1efe9`.
- Texturas de cor/emissivo: `colorSpace = SRGBColorSpace`; rugosidade/relevo: padrão (linear).
- Três rugosidades diferentes no mesmo objeto, no mínimo (fosco, acetinado, brilhante) — é o contraste de brilho que
  faz parecer real.

## 4. Luz e imagem
- Sempre `montarEstudio(scene, renderer, { alvo, meia })` (softboxes + chão creme rebatedor + chave quente + recorte
  frio) ou `src/luz.js` no vídeo (já usa o estúdio). Tom `ACESFilmic`, exposição 1,0.
- Luz pontual extra perto de material brilhante: ≤ 0,12 (senão aparece estrela falsa).
- Sombra: `castShadow/receiveShadow` em tudo (as funções de `detalhe.js` já fazem), `normalBias` 0,015.

## 5. Conferência (obrigatória antes de animar ou publicar)
```bash
cd 01-Ferramentas/19-Motor3D
node render.mjs peca NOME --luz=filme --t=0 --fundo=claro    # 4 vistas → out/pecas/NOME-t0.jpg
node render.mjs peca NOME --luz=filme --t=1                  # pose aberta, fundo escuro
```
Olhe as 4 vistas e responda (≤ 5 rodadas por peça):
1. A **silhueta** diz o que é sem cor? 2. Alguma face **preta/cinza-azulada** sem motivo? (metal refletindo nada,
face virada para baixo, filete cobrindo a face) 3. Brilho falso/estrela? (roughness baixa, luz pontual)
4. Peça **atravessando** outra ou saltando para fora? 5. As **costas e o fundo** têm detalhe (ventilação, etiqueta,
parafusos, pés)? 6. Pelo menos 3 níveis de brilho? 7. Pousa no chão com sombra de contato? 8. Texto em PT-BR, sem marca real?
Erro → corrija a causa, registre a regra nova em `02-Referencias/01-Docs/01-Estilo-e-Direcao/MOTOR-3D.md` (seção Regras aprendidas).

## 6. Checklists por tipo de objeto (o mínimo de detalhe de cada família)
| Família | Primária | Secundária | Terciária / micro |
|---|---|---|---|
| **Eletrônico** (notebook, celular, fone, console, câmera) | casca arredondada, tela/tampa | chanfro polido, vão rebaixado, botões, portas, dobradiça | parafusos de baixo, ventilação, LED, legendas, lente com anel, grade de som, pés |
| **Veículo** (carro, moto, avião, bicicleta) | carroceria (extrudar perfil lateral + caixas), rodas (torno) | linhas de porta/capô, faróis (vidro + emissivo), retrovisor, para-choque | pneu com banda (instâncias), raios/cubo, maçaneta, placa PT-BR, limpador, rebites (avião) |
| **Embalagem** (garrafa, lata, caixa, pote) | torno ou caixa | tampa com rosca e estrias, anel de base, ombro | rótulo curvo, código de barras, gota de condensação (esferas vidro), gravação no fundo |
| **Móvel** (cadeira, mesa, sofá, estante) | tampo/assento/estrutura | pés, junções, almofadas (caixa macia), puxadores | veio de madeira (canvas), costura (tubo fino), parafusos, ponteira de borracha |
| **Ferramenta/máquina** (furadeira, engrenagem, robô) | corpo, cabo | gatilho, mandril, engrenagens (extrudar dentes), tampas | parafusos, adesivo de aviso, grip texturizado, ventilação, cabo de força (tubo) |
| **Comida/natureza** (fruta, café, planta, pedra) | esfera/torno deformada (ruído) | cabo, folha (extrudar fino + curva), espuma | poros/manchas (canvas), brilho úmido (clearcoat), migalhas (instâncias) |
| **Arquitetura** (casa, loja, prédio) | volumes e telhado | janelas com caixilho, porta, marquise, calçada | vidro com reflexo, luz interna emissiva, placa PT-BR, plantas, ar-condicionado |
| **Personagem estilizado** (mascote, boneco) | `caixaMacia` (`src/lib/formas.js`)/esferas | olhos com brilho (esfera polida), boca, mãos | sobrancelha, bochecha (emissivo fraco), costura/roupa, sombra de contato |

## 7. Onde a peça entra no sistema
- **Visualizador HTML responsivo**: `01-Ferramentas/19-Motor3D/visualizador.html?peca=NOME` (girar, vistas, pose). Publicar
  como artefato: `index.html` + `src/estudio.js` + `src/detalhe.js` + `src/pecas/NOME.js`.
- **Vídeo 3D** (skill `motion-3d-por-referencia`): no `main.js`, `await carregarPeca('NOME', [l, a, p])`;
  `node render.mjs video --q=rascunho --w=540` → folha → `node render.mjs video`.
- **Padrão 01 / Remotion / motion**: `node render.mjs video --alfa` (ProRes 4444, fundo transparente) → clipe no
  quadro, isométrico ou vitrine (`02-Referencias/01-Docs/01-Estilo-e-Direcao/TECNICAS-MOTION.md`); legenda e voz pelo pipeline normal. Versão leve
  para Reel: `ffmpeg -i in.mp4 -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p leve.mp4`.
- **Traço 3D do padrão 01** (`q.obj`, `receitas3d.ts`, cache Blender) continua sendo outra coisa: desenho de traço.
  Esta skill é para objeto **realista em close**.

## 8. Não fazer
- Aresta viva; objeto flutuando; tudo no mesmo brilho; preto/branco puros; metal com ambiente escuro.
- Detalhe só na frente (as costas aparecem no giro).
- Marca, logotipo ou texto de terceiros; texto em inglês na tela.
- Construir tudo e olhar só no fim: confira as 4 vistas a cada nível (primária → secundária → terciária).
- Aumentar luz/exposição para "salvar" material errado: conserte o material.
