---
name: enviar-hermes-ao-concluir
description: "Vídeo concluído (CHECAGEM OK) = enviar ao Hermes X-GO na hora, sem pedir"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 86fc2eef-9aef-4ee0-9c6b-0521dd479d23
  modified: 2026-11-30T05:21:51.097Z
---

Assim que concluir um vídeo (entrega com CHECAGEM OK e `_FINAL.jpg` conferido), rode `enviar.py reel <slug>` (Reel de teste por padrão) e confira com `enviar.py status`.
**Why:** ordem do usuário em 30/11/2026 ("assim q concluir o video vc deve enviar ao hermes xgo"). O Hermes só publica depois do ok dele no app.
**How to apply:** enviar ao Hermes é autorizado sempre; publicar direto (insta.py, Metricool) continua só com ordem. Ver [[hermes-separado]] e [[instagram-trial-reels]].
