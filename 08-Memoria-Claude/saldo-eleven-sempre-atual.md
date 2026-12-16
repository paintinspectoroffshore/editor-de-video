---
name: saldo-eleven-sempre-atual
description: 11/12: saldo ElevenLabs do Studio nunca pode ficar velho; eleven.py espelha no cache do Studio, Visão geral relê se >10 min
metadata:
  type: feedback
---

O dono reclamou que o saldo da ElevenLabs no X-GO Studio vivia desatualizado e pediu uma regra.
**Why:** o cartão lia `01-Ferramentas/30-Studio/08-dados/cache/eleven.json`, que só mudava com clique; a voz gastava crédito pelo `eleven.py` sem atualizar o cache.
**How to apply:** toda chamada à API da ElevenLabs passa por `00-Sistema/01-Bin/eleven.py` (`saldo()` grava o cache do Studio; geração real relê o saldo no fim do processo). Visão geral (`visao.js`) relê sozinha quando o dado passa de 10 min. Não criar script que fale direto com a API. Ligado a [[voz-natural-dinamica]].
