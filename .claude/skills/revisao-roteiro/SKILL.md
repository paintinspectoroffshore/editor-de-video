---
name: revisao-roteiro
description: Use antes de mostrar qualquer roteiro de Reel ou carrossel ao usuário, ou quando ele disser "revisa", "dá nota" ou "melhora o roteiro". Dá nota 0 a 10 por critério, lista correções objetivas e só aprova com tudo verde.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Revisão de roteiro (nota 0–10)

Complementa o checklist do revisor em `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/ROTEIRO.md §4`. Rápido: ler o roteiro uma vez e preencher.

| Critério | Passa se | Nota |
|---|---|---|
| Gancho | ≤3 s, motor claro, **sem pedido**, número com fonte | /10 |
| Loops | loop grande fechado; elos mas/portanto; novidade a cada 5–8 s | /10 |
| Clareza | criança de 10 anos entende; 1 ideia por fala | /10 |
| Prova | todo número falado aparece na tela com fonte BR/PT-BR | /10 |
| Humor | 2–5 memes/piadas no lugar certo, nunca no lugar do dado | /10 |
| Fecho | conclusão/pergunta antes do pedido; pedido só no fim; CTA fixo do Well Machado | /10 |
| Tamanho | ≤70 s, ~240 palavras, ~12 falas | /10 |

## Saída (formato)
1. Nota média e veredito (**aprovado** só se todas ≥7 e Gancho/Fecho ≥8).
2. Até 5 correções, cada uma: fala nº · problema · texto novo sugerido.
3. O que está bom (1 linha), para não estragar na reescrita.

## Erros que reprovam direto
Abrir com pedido · número sem fonte · promessa do gancho não cumprida · texto em inglês na tela · legenda com fontes/créditos · CTA diferente do fixo · passar de 70 s.

## Checklist
- [ ] 7 critérios notados · [ ] correções com texto novo · [ ] reprovações diretas conferidas · [ ] reescrita mantém o que estava bom

Inspiração (só ideias, texto próprio): vyralcontent/content-skills (MIT) https://github.com/vyralcontent/content-skills · mike-coulbourn/claude-vibes, scriptwriting-methodology (MIT) https://github.com/mike-coulbourn/claude-vibes · rfxlamia/claude-skillkit, creative-copywriting (open loop no gancho; licença não conferida, só conceito).
