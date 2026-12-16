---
name: seta-fina-camera-ponte
description: 09/12/2026 padrão 01 ganhou seta fina entre temas + câmera ponte; Opus treinou o sistema para o Sonnet repetir
metadata:
  node_type: memory
  type: feedback
  originSessionId: 9d17a592-7862-4e68-a4a1-676f239b6c4b
  modified: 2026-12-09T12:21:30.505Z
---

Pedido do dono (09/12/2026, vídeo blockchain ≤40 s): ligar temas, fotos, memes e título forte com **traço fino em seta**, e **câmera suave nas transições** para dar tempo de ver a imagem atual e a que surge. Didática "para criança de 10 anos", humor, imagens reais, dados reais, desenho técnico de traço fino quando precisar demonstrar.

**Why:** quer que o Sonnet faça esses vídeos daqui pra frente sem o Opus; o Opus criou o mecanismo e documentou.

**How to apply:** padrão 01 agora usa `Quadro(A, continuo=True, temas=True, fio=3, fina=True, ponte=.85, calma=1.0, lento=1.0)` com `tema=True` em título/foto/meme; traços finos `q.traco("bloco"|"caderno"|"elos"|"elo_quebrado"|"digital"|"cadeado", ..., lw=3)`. Vídeo ≤40 s: 7 falas + CTA, `quadro.H = 3250`, conclusão = `revela`. Modelo: `04-PROJETOS/09-12-2026_blockchain-caderno/montar.py`; regras na skill `quadro` § Seta fina + câmera ponte. Ver [[estilo-padrao-01]] e [[setas-fluxo-ref87]].
