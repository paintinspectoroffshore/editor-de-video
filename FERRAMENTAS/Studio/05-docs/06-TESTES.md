# Testes e validação

## Rodar
```powershell
# 1) ligar o painel sem abrir navegador
python FERRAMENTAS/Studio/01-servidor/servidor.py --sem-abrir
# 2) todas as telas: erros do console + prints em 09-prints/ (18 telas)
node FERRAMENTAS/Studio/07-testes/teste_telas.mjs
# 3) chamar a API como o navegador
python FERRAMENTAS/Studio/07-testes/cliente.py estado
```
No app: `.claude/launch.json` tem a configuração `xgo-studio` (navegador embutido do Claude Code).

## Validado em 11/12/2026
| Item | Como | Resultado |
|---|---|---|
| 18 telas abrem sem erro | `teste_telas.mjs` | 18/18 ✅ |
| Vídeo toca e avança (Range) | `GET /midia/prontos/...` com `Range` | 206 ✅ |
| Segurança | POST sem `X-Studio` → 403; `/midia/../` → 404 | ✅ |
| Galeria | 111 estilos (12 do estúdio + 99 Opuscar), 18 3D, 100+ inspirações, vídeos prontos | ✅ |
| Hover do cartão | "Referência + prompt" põe chip + PROMPT.md do atlas; 4 lacunas realçadas; Tab seleciona a 1ª | ✅ |
| Uso real | Claude Code: mensagens/sessões/tokens dos registros locais de 7 dias; ElevenLabs: saldo real (consulta, sem gasto) | ✅ |
| Editor de imagem | texto + linha, arrastar, "Salvar na biblioteca" grava PNG | ✅ |
| Criar pasta (custo zero) | `studio_criar_projeto` 103 → `isometrico.py novo` criou `PROJETOS/11-12-2026_<slug>` | ✅ |
| Fluxo ponta a ponta (fila) | painel: estilo 103 → "Referência + perguntas" → tema → Fila do MCP → Enviar; Claude Code via MCP: `studio_pedidos` → `studio_criar_projeto` → `studio_pedido_atualizar`; painel/Inbox mostram "aguardando aprovação" + pasta | ✅ |
| Fluxo em segundo plano (`claude -p`) | pedido do painel abre o Claude Code com o MCP `xgo-studio` carregado (evento init: 2 servidores MCP) | ⚠️ parou em "Not logged in": o CLI do PC precisa de `/login` uma vez; o painel mostra o aviso |

Os testes não gastam ElevenLabs, não renderizam e não enviam nada ao Hermes. Pastas de teste criadas em 11/12: `PROJETOS/11-12-2026_studio-teste-fabrica-chips` e `PROJETOS/11-12-2026_studio-e2e-fabrica-chips` (podem ser apagadas).
