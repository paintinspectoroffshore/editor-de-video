---
name: hermes-separado
description: Projeto Hermes e projeto de vídeos não se misturam; docs do agente no padrão dele; chave SSH nunca sai do cofre
metadata:
  type: feedback
---

Código e docs do Hermes ficam em `3- Agentes/Agentes/01- X-GO - Hermes`; neste projeto só o lado dos vídeos (`enviar.py`). Toda mudança no agente é registrada nos docs dele, no padrão atual (`Acesso do Agente/INSTAGRAM_META.md`, `PENDENCIAS.md`, README do plugin).
**Why:** ordem do usuário em 29/11/2026; e `docs/REGRAS_DO_PROJETO.md` do Hermes proíbe copiar chaves do cofre (`Não_Apagar/`).
**How to apply:** leia as regras do Hermes antes de mexer; SSH com `ssh-agent` lendo a chave do cofre por stdin; não use `run-in-hermes-env` para ler estado (dispara setup). Ver [[piloto-automatico]] e [[instagram-trial-reels]].
