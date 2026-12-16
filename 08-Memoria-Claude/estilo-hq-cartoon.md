---
name: estilo-hq-cartoon
description: Visual HQ (28-11-2026_agente-pessoal-hq) aprovado; mais movimento pedido; teste 100% em código foi rejeitado
metadata:
  node_type: memory
  type: feedback
  originSessionId: 496165e8-6548-4bea-a713-9a18930a6a17
  modified: 2026-11-29T01:07:10.130Z
---

28/11/2026: o usuário gostou do vídeo HQ (arte do Google Flow + movimento no Remotion) e quer mais movimento estilo cartoon. O teste de personagem desenhado 100% em código (SVG, Opus, `01-Ferramentas/27-Remotion/src/cartoon/`) foi reprovado: "ficou muito ruim". Textos de recortes sempre em pt-BR. Pede velocidade.

**Why:** desenho em código fica pobre; câmera sobre imagem parada anima pouco.
**How to apply:** não desenhar personagens em código. Pesquisa de 28/11: a GTX 750 4 GB não roda IA de imagem-para-vídeo atual (FramePack pede RTX 30+ e 6 GB; See-through 8 GB+); recomendação dada = Flow (usuário tem Google AI Pro) com Veo 3.1 Lite "primeiro quadro", 10 créditos/clipe, 1000/mês. Ainda sem teste nem decisão do usuário. 28/11 (noite): DepthFlow 1.0.1 (GitHub BrokenSource, grátis) instalado em `01-Ferramentas/depthflow-venv/` e FUNCIONA na GTX 750: 5 s 1080×1920 em ~11 s (1ª vez +40 s baixando modelo). Precisa `PYTHONIOENCODING=utf-8`. Comando: `depthflow input -i img.jpg state --height 0.4 main -w 1080 -h 1920 -f 30 -t 5 -o out.mp4`. ATENÇÃO: pela CLI o vídeo sai ESTÁTICO (update() vazio na v1); usuário reclamou. Usar `00-Sistema/01-Bin/parallax.py <img> <out> [empurrar|afastar|lateral|subir|orbita|circulo] [seg] [forca]` (5 s em ~22 s com ssaa 1.5). Usuário pediu velocidade extrema. Liga com [[fluxo-trabalho-modelos]].
