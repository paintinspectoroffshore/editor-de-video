---
name: roteiro-storytelling
description: Use ao escrever ou reescrever o roteiro de um Reel de 30 a 70 s (padrão 01 ou outro estilo) e escolher a estrutura narrativa certa (Gancho-História-Oferta, PAS, AIDA, mini jornada do herói, antes-ponte-depois). Complementa 02-Referencias/01-Docs/02-Roteiro-e-Conteudo/ROTEIRO.md; não substitui a intenção e a espinha de lá.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Roteiro com estrutura de história

Regras fixas do projeto (vencem tudo): gancho forte nos 3 primeiros s **sem pedir nada**; pedido de salvar/comentar só perto do fim, antes do CTA; CTA falado fixo do Well Machado; vídeo até 70 s, ~240 palavras, ~12 falas; todo número falado aparece na tela com fonte; fecha com conclusão, desfecho ou pergunta.

## 1. Escolha a estrutura (1 linha de motivo)
| Estrutura | Use quando | Esqueleto (falas) |
|---|---|---|
| **Gancho-História-Oferta** | produto/repo da X-GO | gancho → mini história (alguém com o problema) → virada (a ferramenta) → como (3 passos) → prova → oferta natural (link no Direct) |
| **PAS** (problema-agitação-solução) | dor comum (lento, caro, complicado) | problema em 1 frase → agita com consequência real (número) → solução em poucos cliques → prova |
| **AIDA** | lançamento/novidade | atenção (número ou choque) → interesse (por quê importa) → desejo (o que você ganha) → ação (salvar/seguir) |
| **Mini jornada do herói (60 s)** | história de dev, empresa, ferramenta | mundo comum → problema → tentativa que falha → descoberta → virada → resultado → lição |
| **Antes-ponte-depois** | transformação | antes (dor) → ponte (a mudança) → depois (número) |
| **Mito-verdade-prova** | quebrar crença | mito → "na verdade" → prova com fonte → o que fazer |

## 2. Passos
1. Intenção em 1 frase: o que o espectador sente/faz no fim.
2. Escolha a estrutura; liste 1 fala por bloco.
3. Cada fala = 1 ideia, ≤20 palavras, fala de gente (contrações, sem "outrossim").
4. Ligue as falas com **mas/portanto** (skill `loops-retencao`), nunca com "e depois".
5. Gancho: skill `gancho-3s`. Revisão: skill `revisao-roteiro`.

## Exemplo curto (PAS, repo)
- "Esse programa grátis faz em 1 clique o que você paga R$ 80 por mês." (gancho, preço com fonte na tela)
- "Mas o instalador oficial tem 14 passos e trava no passo 9." (problema)
- "Portanto a X-GO empacotou tudo em 3 cliques." (solução)
- Prova → conclusão com pergunta → pedido → CTA.

## Checklist
- [ ] estrutura escolhida e dita em 1 linha · [ ] ≤240 palavras · [ ] gancho sem pedido · [ ] pedido só no fim · [ ] CTA fixo · [ ] números com fonte · [ ] fecha com conclusão/pergunta

Inspiração (só ideias, texto próprio): vyralcontent/content-skills (MIT) https://github.com/vyralcontent/content-skills · mike-coulbourn/claude-vibes, scriptwriting-methodology (MIT) https://github.com/mike-coulbourn/claude-vibes · rfxlamia/claude-skillkit, creative-copywriting (open loop no gancho; licença não conferida, só conceito).
