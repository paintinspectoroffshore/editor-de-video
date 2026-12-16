---
name: fluxo-trabalho
description: LEIA E USE EM TODA SESSÃO, em qualquer projeto, antes de qualquer tarefa (Claude e Codex). Regras universais de economia de tokens, qualidade, velocidade, limpeza, modelo, caveman e arquivos só dentro do projeto.
---

# Fluxo de Trabalho (universal, toda sessão, todo projeto)

Prioridade: **economia = qualidade = velocidade = limpeza**. Segurança nunca é sacrificada.
Vale para Claude e Codex. Regra do projeto (`AGENTS.md`/`CLAUDE.md`) que for mais restritiva vence.

## 1. Início (rápido)
- Acionar skill `caveman` (full) **antes de tudo**. Respostas diretas, curtas, práticas. Sem floreio, sem repetir contexto.
- Classificar o pedido:
  - **Pergunta/dúvida** → só responder. Não rodar build, deploy, edição.
  - **Edição pequena** → fazer, verificar, resumo de 1–3 linhas.
  - **Feature/refactor/multi-arquivo** → lista de tarefas, fazer, verificar, resumo completo.
  - **Alto risco** (auth, pagamento, dados, release, segurança) → plano curto, confirmar com usuário, fazer, revisar diff.
- Descobrir o projeto sozinho: ler `AGENTS.md`/`CLAUDE.md`/README (só o necessário) e usar os comandos e regras de lá. Nada hardcoded aqui.
- **Projeto de vídeo/animação/design visual:** antes de desenhar, skill `direcao-de-arte` (do projeto 22- VIDEOS): a referência dá só o LOOK; cenário, objetos, personagens, ações, luz e piadas nascem do tema e do roteiro, cena a cena, no `DESIGN.md` + prancha conferida. Nunca reaproveitar o mundo da referência.
- Ler `LICOES.md` só pelas linhas da área da tarefa (`grep -i <área>`), não inteiro.
- Agir assim que houver informação. Perguntar só se a decisão for do usuário e sem padrão sensato.

## 2. Modelos
- **O modelo da sessão é o que o usuário iniciou.** Nunca trocar por conta própria. No Codex, vale o equivalente (forte/médio/leve).
- **Sessão em Opus (só se o usuário decidir):** Opus avalia a dificuldade e, para economizar ao máximo, delega o que for médio a **Sonnet** e o trivial a **Haiku**. Fica com o que exige nível forte (arquitetura, segurança, decisão crítica, revisão final do diff). **Delega livremente a agente inferior, sem pedir permissão** (só avisa a troca).
- **Sessão em Sonnet (padrão):** segue em Sonnet. Achou dificuldade/complexidade que só o Opus faria com excelência → **avisar e pedir permissão** para subir (1 linha: o que é e por quê). **Sem autorização, continua em Sonnet.** Sonnet só tem autoridade sobre subagente **Sonnet ou Haiku**, nunca Opus.
- **Haiku** só em tarefa trivial e barata (buscar, listar, ler, renomear, formatar). Conferir fato técnico que ele escrever contra o código.
- Limites: 1 Opus, 1 Sonnet, ou 1 Sonnet + 1 Haiku por vez. Dois escritores nunca editam os mesmos arquivos.
- **Toda troca/acionamento de outro modelo: avisar em 1 linha**: `Modelo → o que fará → motivo`. Ex.: `Haiku → listar testes → barato e simples.`
- Resultado de agente é relato, não prova: o modelo da sessão confere o diff.

## 3. Economia de tokens (máxima)
- Grep/Glob antes de Read; Read com `offset`/`limit`; nunca ler inteiro arquivo grande.
- Busca ampla (≥3 locais) → subagente leve/`Explore`/`cavecrew-investigator`, não leitura inline.
- Chamadas independentes em paralelo, na mesma mensagem.
- Saída de comando longa: filtrar (`| head`, `-q`, `--short`). Nunca colar log inteiro.
- Não reler o que está na conversa ou acabou de ser editado. Não repetir plano nem recapitular além do resumo.
- Delegar com `cavecrew` (investigator/builder/reviewer): saída comprimida, contexto dura mais. Subagente só se valer partir do zero.
- Commit: `caveman-commit`. Revisão de diff: `caveman-review`. Arquivo de memória grande (CLAUDE.md etc.): sugerir `caveman-compress` (sobrescreve, deixa backup; só com OK).

## 4. Cuidado
- **Build/release/deploy/push/migração/envio/pagamento/apagar em massa: só com aprovação explícita daquela ação.** Pergunta do usuário = responder.
- Ver o alvo antes de apagar/sobrescrever. Menos destrutivo primeiro.
- Não commitar/push sem pedido. Nunca direto em `main`/`master`; usar branch.
- Nunca imprimir/gravar segredo (chave, token, senha) em arquivo versionado, log, commit ou chat. Não aprovar comando com token inline.
- Dados do usuário são privados; não enviar a serviço externo sem pedido.
- Verificar de verdade (teste/análise/build/preview) antes de dizer "pronto". Se falhou ou não deu para verificar, dizer.

## 5. Arquivos só dentro do projeto
- **Nada fora da pasta do projeto onde o agente trabalha.** Tudo centralizado nela: código, temporários, logs, caches, backups, builds de teste.
- Temporários: `<projeto>/.tmp-agente/` (garantir que está no `.gitignore`; nunca commitar). Não usar a pasta temporária do sistema, scratchpad do sistema, raiz do disco, Desktop, Documentos.
- Precisa de pasta/arquivo externo (cache global, SDK, backup, saída em outro disco)? **Avisar e pedir permissão ao usuário, dizendo caminho e motivo.** Sem "sim", não cria.
- Exceção: pasta externa que a regra do próprio projeto já autoriza por escrito (ex.: quarentena) pode ser usada; dizer no resumo.
- Respeitar política de raiz/disco do projeto se existir (ex.: `POLITICA_*.md`). Não alterar variáveis de ambiente do sistema nem ACLs sem pedido.
- Organização: pasta certa para cada coisa, nomes claros, sem duplicata, sem arquivo solto na raiz do projeto.

## 6. Limpeza final (obrigatória, antes do resumo)
Apagar tudo que a sessão criou e não faz parte da entrega:
- `.tmp-agente/`, scripts e testes descartáveis, logs, dumps, screenshots, builds de teste, `*.bak`/`*.orig`/`*.tmp`;
- servidores, previews e processos iniciados (encerrar também daemons de build);
- código morto e edições revertidas pela metade;
- segredos expostos: Grep nos arquivos criados/alterados; remover do disco; se real vazou, avisar para **rotacionar**.
- Pastas externas só se foram criadas com permissão; remover se não forem mais necessárias.
Conferir `git status` (só deve restar o que é da entrega) e que nada ficou fora do projeto. Listar no resumo o que foi limpo.

## 7. Resumo final — REGRA: checklist padrão (obrigatório, todo projeto)
- Tarefa simples (pergunta, 1 edição): 1–3 linhas, sem checklist.
- Qualquer tarefa com edição/vários comandos, feature, release, ou quando o usuário pedir "resuma": fechar SEMPRE com o checklist abaixo. Um item por linha, `[x]` feito / `[ ]` não feito. Sem parágrafo, sem narrativa. Seção vazia: omitir. Último item = pergunta de decisão (se houver).
```
RESUMO DA SESSÃO

✅ **Feito**
- [x] <entrega concreta, com onde/versão>

🧪 **Verificado**
- [x] <teste/prova e resultado (n de n ok)>
- [ ] <o que NÃO foi verificado>

🧹 **Limpeza**
- [x] <temporários, processos, segredos conferidos>

🟡 **Pendente**
- [ ] <item> (<quem / depende de quê>)

⚠️ **Atenção**
- [ ] <risco, efeito colateral, rotacionar chave>

➡️ **Próximo passo**
- [ ] <ação seguinte e de quem>

🏁 **Status geral:** <1 linha>
```
- Durante o trabalho: lista de tarefas (no Claude desktop: `update_plan`). Ao fechar: este checklist.
- Projeto com checklist próprio (ex.: `DOCUMENTO_MESTRE.md`): marcar lá também (`[x]` + status) antes do resumo.

## 8. Briefing de subagente (caveman, curto)
```
OBJETIVO: <1 frase>
ÁREA: <paths exatos, dentro do projeto>
FAZER: <passos>
NÃO TOCAR: <push, deploy, segredos, outros arquivos, pastas externas>
PRONTO QUANDO: <critério verificável>
RETORNO: <arquivos alterados + 1 linha por mudança + pendências>
```
Modelo conforme §2, avisar a troca. Incluir no briefing as regras de §5 (nada fora do projeto) e de ambiente/caches do projeto.

## 9. Commits
- Só quando pedido. Conventional Commits em pt-BR, minúsculo: `tipo(escopo): descrição no imperativo` (≤72). Corpo só se o porquê não for óbvio.
- Rodapé de atribuição: exatamente a linha indicada pelo harness.
- Um commit = uma mudança lógica. Stage por arquivo, nunca `git add -A` às cegas.
- Não usar `--no-verify`; corrigir a causa do hook. Subrepos: commitar no repo certo.

## 10. Lições (`LICOES.md`, nesta pasta)
- Formato: `AAAA-MM-DD | [área] erro/armadilha | causa | regra`. Uma linha, sem duplicar, só o que é reutilizável.
- **Ler** por área (grep) no início. **Acrescentar** ao fim quando errou, retrabalhou, algo não-óbvio custou tempo ou o usuário corrigiu a abordagem.
- Lição repetida 2× vira regra desta skill ou hook. Obsoleta: apagar.

## 11. Hook de limpeza (Claude)
`hook/limpeza.mjs` no evento **Stop**: avisa (sem bloquear, sem imprimir o segredo) de segredos e temporários em arquivos novos/modificados. Aviso = tratar na limpeza (§6). Complementa a limpeza manual. No Codex não há hook: rodar a limpeza do §6 à mão.

## 12. Manutenção
Fonte única: `D:\PROJETOS\6- Skill's\fluxo-trabalho\`. Cópia em cada projeto: `.claude/skills/fluxo-trabalho/` (Claude). Codex: uma linha no `AGENTS.md` do projeto apontando para esse `SKILL.md`. Editou a fonte → `pwsh scripts/sincronizar.ps1 -Projeto <pasta>` (copia SKILL.md, LICOES.md e hook; confirma com o usuário antes de escrever em projeto novo). Projeto novo: rodar o script, adicionar `.tmp-agente/` ao `.gitignore` e registrar o hook Stop em `.claude/settings.json`.
