---
name: estilo-quadro-briefing
description: Estilo Quadro (opuscar 87) criado em 29/11/2026; vídeo 26 aprovado em 29/11; usuário reclamou da demora
metadata:
  type: project
---

29/11/2026: usuário pediu o áudio do 25-empresa-relevo no estilo 87 "Quadro de briefing", fotos recortadas, pt-BR, muito rápido. Feito: composição `Quadro` (`src/quadro/VideoQuadro.tsx`), roteiro gerado por `04-Projetos/29-11-2026_empresa-briefing/montar.py` (itens e câmera em tempo absoluto). Reclamou: "tá demorado demais"; render levou ~5 min.

**Why:** fotos e modelo de recorte foram baixados do zero, código do estilo também.
**How to apply:** próximo vídeo neste estilo reaproveita o `montar.py`, as fotos já recortadas e o isnet em `00-Sistema/03-Assets/06-Modelos/recorte/`. Trocar áudio = só mudar tempos. Liga com [[estilo-pincel-p5brush]] e [[fluxo-trabalho-modelos]].

29/11/2026: usuário oficializou o vídeo 26 como **padrão 01** (`02-Referencias/01-Docs/01-Estilo-e-Direcao/REFERENCIAS-OFICIAIS.md`) e pediu imagens "mais atuais e engraçadas" nos próximos. Base reutilizável: `00-Sistema/01-Bin/quadro.py` + `previa_em.py`; exemplo `04-Projetos/29-11-2026_simulacao/montar.py`.

29/11/2026 (fim da sessão): vídeos 27 a 30 no padrão 01. Linha rápida = skill `quadro` + `padrao01.py`. `06-Videos-Prontos/c.mp4` parece ser o vídeo 18 renomeado (não apagar).
