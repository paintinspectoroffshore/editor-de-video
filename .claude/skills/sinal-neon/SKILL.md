---
name: sinal-neon
description: ESTILO 116 SINAL NEON. Reel 9:16 de mini documentário científico, fundo preto, objetos 3D reais escuros e UM verde-limão neon que desenha o invisível (som, luz, dado, calor, campo), nuvem de pontos, anéis de pulso, número gigante, legenda com caixa azul de seleção, só voz. Use quando o dono pedir "estilo 116", "sinal neon", "estilo do drone/sonar", "documentário neon", "verde neon no preto", ou der só um TEMA pedindo esse estilo.
---

> **Pediu para COPIAR ou deixar igual à referência?** Comece pela skill `refinar-copia` (`Modo: fidelidade`: aqui o mundo da referência É o pedido). Esta skill é o motor 116.

# Sinal Neon (116): do tema ao MP4

Antes: skills `fluxo-trabalho` e `direcao-de-arte`. Identidade (lei): `01-Ferramentas/29-SinalNeon/identidade/DNA_VISUAL.md`. API: `01-Ferramentas/29-SinalNeon/LEIA.md`. Se a pasta ainda se chamar `FERRAMENTAS/`, é a mesma coisa (o script acha as duas).
Comando: `python 00-Sistema/01-Bin/sinal116.py`. **Não mexa em `identidade/` nem em `src/` para resolver um vídeo**; conteúdo mora só na pasta do projeto.

## 1. Só recebi o tema
1. **Qual é o sinal invisível deste tema?** Responda em 1 linha antes de tudo: é ele que fica verde. (Wi-Fi → onda; GPS → tempo; café → cafeína no sangue; senha → tentativa de invasão.) Não achou sinal → o tema pede outro estilo, avise.
2. Pesquisa: 2 fontes por número (skill `quadro`, §pesquisa).
3. `novo <slug>` → `ROTEIRO.md`: 8–12 falas, 35–70 s, uma linha de raciocínio: contradição → escala → como funciona → o que ameaça → virada. Gancho sem pedido; CTA fixo só se o vídeo for para publicar.
4. `design_check.py novo <slug>` → `DESIGN.md`. Mundo proibido sempre inclui: drone, mosquito, morcego, tubarão, sonar, abelha, e também cabo submarino, anão, âncora (exemplo).
5. Mostre o roteiro ao dono (a não ser que ele tenha dito "direto").

## 2. Produção
1. `voz <slug>` (gasta crédito ElevenLabs, 1 vez) → `cenas <slug>` cria o `video.json`.
2. Escreva uma cena por fala em `cenas/fN.js`, ou use template. Comece pela mais parecida em técnica do projeto-exemplo.
3. `previa <slug> t1 t2 …` (≈0,2 s por quadro). Olhe **uma folha**, conserte tudo, repita. 2–3 voltas bastam.
4. `previa <slug>` → `_PRANCHA.jpg` → autoconferência → `Prancha conferida: sim`.
5. `rascunho <slug>` (~1 min) → `conferir` → `final <slug>` (~10 min, em segundo plano).

## 3. Enquadramento (evita 80% do retrabalho)
- Visível de verdade: y 600–1500. Câmera com `dist 12` mostra ~3,9 × 6,9 unidades; assunto entre y −1,2 e +1,1 do alvo.
- Objeto cortado em cima: suba `alvo.y` ou aumente `dist`. Não encolha a legenda.
- Chão ocupa a metade de baixo e é escuro; objeto claro sobre chão claro some.
- Rótulos em y 590–760 ou 1380–1460; nunca dois fios se cruzando.

## 4. Receita por tipo de frase
| A frase diz | Faça |
|---|---|
| "isto existe e você não vê" | nuvem de pontos revelada por pulso |
| um número | contador gigante; documento atrás se houver fonte |
| "é do tamanho de" | dois objetos lado a lado + cota |
| "é feito de" | objeto que abre em camadas, uma por palavra |
| "por dentro" | mergulho + voo interno |
| "enfraquece / cresce" | onda cuja amplitude conta a história |
| "o perigo é" | impacto: branco de 0,15 s, tremor curto, o sinal apaga |
| "vira / na verdade é" | nuvem de pontos que desaba e se remonta |

## 5. Reprovado na hora
Verde fora do sinal · cena sem movimento · borda de imagem · texto em inglês · personagem em pontos sem corpo preto por trás (vira fumaça; use o clone escuro de `f7.js`) · ponto/fio solto atravessando peça sólida · número que não para no valor exato.

## 6. Validação
`conferir` dá IDENTIDADE n/15 contra a referência: menos de 13, corrija. `calibrar` só depois de mudar a engine (nota de partida em `02-Referencias/02-Catalogo/*/116_*/LEIA.md`). `node render.mjs <projeto> determinismo` se uma cena piscar.
Entrega: MP4 em `06-Videos-Prontos/`, saldo ElevenLabs no resumo. **Hermes só com o OK do dono.**

## Pedido de fidelidade à referência
Só quando o dono pedir igual: mesmo assunto, função e composição de cada cena (`Modo: fidelidade` no DESIGN.md), `comparar.json` com um par por cena, refinar em ciclos até fechar as diferenças. Bicho, pele, foto e documento: canvas 2D no gancho `palco` (modelo `04-Projetos/16-12-2026_mosquito-fidelidade/`). Tema novo: vale a regra normal, mundo próprio.

## Lições do teste em tema novo (vídeo 214, 16/12)
- Modelo de tema de tecnologia: `04-Projetos/16-12-2026_sinal-agentes/` (`cenas/pecas.js` tem celular, módulo de aço, placa e blocos prontos para estudar; desenhe os seus).
- Aço some no preto: luz `estudio` com `forca` ≥ 1,9 e textura clara também no `emissiveMap` (0,5 a 0,6).
- Chão ou placa em perspectiva: plano de 33 un. com textura espelhada; com 11 un. a borda aparece.
- Virada entre dois estados: veja 4 quadros do meio do movimento, peça atravessando peça só aparece ali.
- Rótulo: y ≥ 606 em cima, e a nota de fonte (`notaY`) sempre abaixo do último texto da cena.
- Compare por FUNÇÃO (nuvem com nuvem, metal com metal), nunca por conteúdo.
