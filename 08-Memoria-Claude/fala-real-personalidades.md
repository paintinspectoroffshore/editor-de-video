---
name: fala-real-personalidades
description: Bloco "Fala real" do padrão 01 (trecho real de personalidade no cartaz); legenda PT-BR sempre e preferir áudio dublado em PT-BR
metadata:
  type: feedback
---

01/12/2026: o usuário pediu um bloco em que a voz do Well para e um trecho real de personalidade (podcast/entrevista) toca dentro do cartaz, com molduras TV, celular, polaroid e quadrado, e traços finos desenhando em volta o que é citado. Teste: `04-Projetos/01-12-2026_superinteligencia-dario` (Dario Amodei).
Ordem dele no mesmo dia: **o vídeo deve ter legenda em PT-BR e, sempre que possível, buscar vídeo traduzido/dublado em PT-BR.**

**Why:** público brasileiro e a regra de tela 100% em português ([[referencias-ptbr]]).
**How to apply:** `fala.py pegar` usa a faixa pt-BR (dublagem automática) do YouTube quando existe; a fonte na tela diz "dublado pelo YouTube"; a legenda PT-BR vai sempre, mesmo com áudio dublado. Sem dublagem: áudio original + legenda PT-BR. Nunca clonar a voz da pessoa. Detalhes na skill `quadro` (bloco Fala real).

01/12/2026: aprovado e enviado ao Hermes (post 37). Registrado como **variante 01-B "Quadro com fala real"** do padrão 01 (REFERENCIAS-OFICIAIS, CLAUDE.md, skill quadro, FOLHA-DE-ESTILO, catálogo 99). Pedido com personalidade falando / "o que fulano diz" → usar 01-B sem perguntar.
