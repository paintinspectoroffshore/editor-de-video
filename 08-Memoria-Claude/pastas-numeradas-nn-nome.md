---
name: pastas-numeradas-nn-nome
description: Regra do dono (16/12/2026): toda pasta do projeto é numerada NN-Nome; 02-Referencias reorganizada em 01-Docs/02-Catalogo/03-Frames/04-Colecoes por tipo de vídeo
metadata:
  type: feedback
---

Toda pasta do 22- VIDEOS é `NN-Nome` (sem espaço, sem acento, ordem numérica). 02-Referencias = 01-Docs (3 subpastas temáticas) · 02-Catalogo e 03-Frames divididos por tipo de vídeo (01-3D … 14-Outros) · 04-Colecoes. Arquivos-lei ficam em MAIÚSCULAS.

**Why:** dono quer organização "nível empresarial", tudo enumerado, docs atualizados junto.
**How to apply:** pasta nova = próximo número livre; ao renomear, git grep do nome antigo e atualizar docs/scripts no mesmo commit; item novo de catálogo nasce em 14-Outros e deve ser movido ao tipo certo. Lei em ORGANIZACAO.md regra 0. Pendente fase 2: numerar 2º nível de 00-Sistema e 01-Ferramentas (risco em ~190 scripts com caminhos por segmento).
