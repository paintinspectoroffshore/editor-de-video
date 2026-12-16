---
name: reel3d-motor
description: Reel 3D no estilo atlas 28 (placa e luz) usa FERRAMENTAS/Reel3D + reel3d.py; dono quer rapidez
metadata:
  node_type: memory
  type: project
  originSessionId: 6e0f52ad-0812-486b-b9ab-da63758887ae
  modified: 2026-12-14T04:11:54.862Z
---

Para Reel no estilo 3D de placa/luz (vídeos de hardware: placas de vídeo, memória RAM, 14/12/2026): usar `00-Sistema/01-Bin/reel3d.py voz|previa|final <slug>`; cada vídeo só escreve `cena.js`. Guia em `FERRAMENTAS/Reel3D/LEIA.md`.

**Why:** no 2º vídeo o dono pediu "otimize o processo, motor, gráfico e faça ainda mais rápido".

**How to apply:** não recriar motor nem rodar a conferência Whisper; uma aprovação só (roteiro + MP4 pronto) antes do Hermes. Ver [[motion3d-gtx750]].

**16/12/2026:** dono pediu "motor extremamente rápido": render ~4x mais rápido (H.264 comprimido na placa dentro do Chrome, `so2D`, fusão de peças fixas). Medidas e armadilhas (getImageData, --paralelo) na seção Velocidade do LEIA.md do motor. No mesmo vídeo (vaga-dos-agentes) ele pediu: voz em ritmo normal (`tempo: 1.15`, não 1.28+), avatar oficial exato de cada marca, celular realista e CTA "clica no link da bio e monta a sua empresa de agentes".
