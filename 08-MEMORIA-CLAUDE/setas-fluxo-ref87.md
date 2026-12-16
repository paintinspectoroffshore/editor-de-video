---
name: setas-fluxo-ref87
description: 06/12 o dono cobrou setas direcionais e fluxo de conteúdo da ref. 87 no padrão 01; usar sempre
metadata:
  node_type: memory
  type: feedback
  originSessionId: 38c452a5-673a-4c84-8a36-2246596f47be
  modified: 2026-12-06T17:49:37.280Z
---

Padrão 01 tem que ter a gramática da ref. opuscar 87 (briefing-board): **setas de fluxo** (`q.lin(..., seta=True)`) ligando causa → resultado dentro da cena, **cotas azuis** (`q.add("cota", x2=, y2=)`), **ímãs** (`q.imp`, `cartao`), **carimbo vermelho**, **elipse** no dado-chave, `xis` no que foi descartado.
**Why:** o dono reclamou que os vídeos saíam sem seta direcional e sem fluxo, "diferente do tema" (vídeo 89-muse-criador corrigiu).
**How to apply:** em toda cena, pelo menos 1 seta de fluxo + 1 marca da ref. 87; modelo `04-PROJETOS/06-12-2026_muse-criador/montar.py` (helper `seta()`). Ver [[estilo-padrao-01]].
