# Instruções para qualquer agente (Codex, Antigravity, Claude Code)

Visão geral, comandos de criar, copiar referência e entregar: `COMECE-AQUI.md`.

**Obrigatório, antes de qualquer ação nesta pasta:** leia `.claude/skills/fluxo-trabalho/SKILL.md` e siga. Sem exceção, em toda sessão.
**Estilo padrão = PADRÃO 01 (Quadro de briefing).** Usuário não disse o estilo → use ele, sem perguntar e sem mostrar catálogo. Só muda se ele pedir outro pelo nome ou número.
**Vídeo/carrossel/motion: skill `.claude/skills/direcao-de-arte/SKILL.md` OBRIGATÓRIA antes de desenhar** (16/12/2026): a referência dá só o LOOK; cenário, objetos, personagens, ações, luz e piadas nascem do tema e do roteiro, fala por fala, no `DESIGN.md` (`python 00-SISTEMA/bin/design_check.py novo <slug>`). Renders e `enviar.py` recusam sem ele conferido.
Depois: `CLAUDE.md` (manual do projeto) e, para vídeo, `.claude/skills/quadro/SKILL.md` (padrão 01).
No Claude Code um hook já carrega a skill sozinho (`00-SISTEMA/bin/fluxo_hook.mjs`); nos outros programas, a leitura é por sua conta.
**Aprender estilo novo (link de referência):** monte a BIBLIOTECA quadro a quadro (`.claude/skills/catalogo/SKILL.md` §D, `00-SISTEMA/bin/dissecar.py`). Vídeo num estilo com biblioteca: leia `BIBLIOTECA/LEIA.md` antes e rode `dissecar.py conferir` antes de entregar.
Regras gerais de `D:\PROJETOS\AGENTS.md` continuam valendo.

**Copiar vídeo de referência:** siga `.claude/skills/refinar-copia/SKILL.md` (rodadas comparadas com `refinar.py`) antes de qualquer outra skill de referência.
