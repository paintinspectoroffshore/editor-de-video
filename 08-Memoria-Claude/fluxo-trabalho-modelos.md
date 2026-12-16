---
name: fluxo-trabalho-modelos
description: Usar a skill fluxo-trabalho (.Skill-fluxo-trabalho/SKILL.md) para economizar modelos e tokens; Opus só com permissão
metadata:
  node_type: memory
  type: feedback
  originSessionId: 496165e8-6548-4bea-a713-9a18930a6a17
  modified: 2026-11-28T23:17:21.615Z
---

Em 28/11/2026 o usuário pediu: usar a skill "fluxo de trabalho" (`.Skill-fluxo-trabalho/SKILL.md` na raiz do projeto) para usar melhor modelos e tokens.

**Why:** economia de tokens sem perder qualidade; no meio de um vídeo o Claude tinha acionado 2 agentes Opus.
**How to apply:** ler essa skill no início. Sessão em Sonnet segue em Sonnet; subagente só Sonnet/Haiku; Opus (inclusive roteirista/designer/revisor da skill `fabrica`) só depois de pedir permissão. Avisar troca de modelo em 1 linha. Temporários em `.tmp-agente/` dentro do projeto.

29/11/2026: perguntou se a skill era usada em todos os vídeos (não era) e aprovou a versão enxuta `.claude/skills/fluxo-trabalho/`: 1 vídeo por sessão, montagem na sessão principal, Haiku só em pesquisa pesada, temporários em `.tmp-agente/`.

29/11/2026: exigiu que a skill seja obrigatória no começo de TODA sessão e de todo agente. Feito com `00-Sistema/01-Bin/fluxo_hook.mjs` (SessionStart, SubagentStart, PreToolUse) em `.claude/settings.json` + `skills:` nos agentes + `AGENTS.md`. Não remover.

01/12/2026: aprovou descer de modelo 4 etapas, mantendo a qualidade: pesquisa do vídeo → agente `pesquisador` (Sonnet, devolve `PESQUISA.md`); fotos/prints/memes → agente `fotografo` (Sonnet, devolve `_FOTOS.jpg`); garimpo de pauta do piloto → `garimpeiro` (Haiku); fim de sessão `auditar.py` + `limpeza.py` → `zelador` (Haiku). Roteiro, gancho, legenda, montagem e `enviar.py` ficam na sessão principal. Motivo: o que entra no contexto principal é relido em toda chamada. Teste pendente (só com o ok dele): montagem em sessão Sonnet separada.
