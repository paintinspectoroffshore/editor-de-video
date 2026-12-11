---
name: feedback-agentes-paralelos
description: Regra do usuário sobre quais agentes/modelos podem rodar ao mesmo tempo na fábrica de vídeos
metadata:
  node_type: memory
  type: feedback
  originSessionId: 81683ce9-b77a-494d-84bd-b444c1a6c9a3
  modified: 2026-11-23T03:46:10.426Z
---

Sonnet e Haiku podem trabalhar em paralelo. Opus não pode rodar junto com outro Opus nem junto com Sonnet.

**Why:** o usuário quer economia e qualidade máximas e a skill `fabrica` manda seguir à risca (revisor Opus só no roteiro do roteirista; sem designer se o cardápio já serve).
**How to apply:** ao delegar, paralelize só agentes haiku+sonnet; designer/roteirista/revisor (Opus) rodam sozinhos, um por vez. Siga as "Regras de economia" da skill `fabrica` antes de chamar qualquer agente.
