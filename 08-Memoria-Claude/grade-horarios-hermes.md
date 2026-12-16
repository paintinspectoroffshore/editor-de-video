---
name: grade-horarios-hermes
description: "12/12/2026: Hermes sugere horário por grade semanal fixa (teste/normal) em fila.py na VPS; resuggest() recalcula a fila"
metadata:
  node_type: memory
  type: project
  originSessionId: 772b8b03-14b6-44d5-84b6-1f8b02cdcea9
  modified: 2026-12-12T18:33:31.628Z
---

Pedido do dono (12/12/2026): melhores horários de Reel e Reel de teste aplicados no app, sem data fixa.
Implementado na VPS: `/home/ubuntu/.hermes/plugins/instagram-autopilot/fila.py` (backup `fila.py.bak-horarios-20261212`).
- `_GRADE_TESTE` seg–qui 12/21/9 · sex 15/9 · sáb 10/15 · dom 12/18; distância mínima 3 h.
- `_GRADE_NORMAL` seg–qui 19/12 · sex 12/18 · sáb 11 · dom 13; distância 6 h.
- Horas com mais seguidores online (Insights) passam na frente; `suggest(modo)`; `fila.resuggest()` recalcula todos os "aguardando".
- Arquivo é do plugin do Hermes (fora do git deste projeto): atualização do plugin pode apagar a mudança → conferir o backup.

**Why:** pesquisa (Cut.pro BR, Metricool, Hootsuite, Buffer): picos BR 11–13h e 19–21h, domingo à tarde.
**How to apply:** horário novo de postagem = mexer na grade em fila.py e reiniciar hermes-gateway e hermes-dashboard.
