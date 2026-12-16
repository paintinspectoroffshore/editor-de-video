# Servidor MCP `xgo-studio`

Arquivo: `03-mcp/mcp_studio.py` (stdio, JSON-RPC 2.0, sem dependências). Registro: `.mcp.json` na raiz do projeto.
Na primeira sessão do Claude Code depois do registro, aprove o servidor quando ele perguntar.

| Ferramenta | Para quê |
|---|---|
| `studio_estilos` | lista estilos (grupo `estilos`/`3d`/`inspiracao`/`meus`, busca) |
| `studio_estilo` | ficha de um estilo: skill, comando, passos e prompts com lacunas |
| `studio_pedidos` | pedidos enviados pelo painel (filtro por status, ex.: `na fila`) |
| `studio_pedido` | um pedido com o prompt completo e o log |
| `studio_pedido_atualizar` | grava status, pasta e resumo (aparece ao vivo no painel) |
| `studio_criar_projeto` | cria a pasta do projeto com o comando de custo zero do estilo |
| `studio_projetos` | projetos recentes com etapa e links das prévias |
| `studio_abrir_painel` | liga o painel (se estiver desligado) e abre no navegador |

Frases que funcionam numa sessão: "pega os pedidos do Studio", "abre o Studio", "cria a pasta do vídeo X no estilo 103".
Teste manual: `07-testes/cliente.py` e o bloco de teste em `06-TESTES.md`.
