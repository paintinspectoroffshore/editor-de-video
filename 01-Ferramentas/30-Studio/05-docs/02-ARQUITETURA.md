# Arquitetura

```
Navegador (02-app)  ──HTTP 127.0.0.1:4340──▶  01-servidor/servidor.py ──▶ nucleo.py ──┬─▶ lê o projeto (estilos, atlas, catálogo, PROJETOS, CARROSSEIS, VIDEOS PRONTOS, skills, memória)
                                                                                     ├─▶ roda os scripts de custo zero (padrao01.py novo, isometrico.py novo, produzir.py carrossel-novo)
                                                                                     ├─▶ claude -p (stream-json)  ──▶ Claude Code ──MCP──▶ 03-mcp/mcp_studio.py ──▶ nucleo.py
                                                                                     └─▶ 08-dados/ (pedidos/*.json, logs/*.log, cache/)
Claude Code (qualquer sessão) ──.mcp.json──▶ 03-mcp/mcp_studio.py (studio_pedidos, studio_criar_projeto, studio_pedido_atualizar…)
```

## Decisões
- **Sem dependências**: Python da biblioteca padrão e HTML/JS puro. Nada para instalar, nada para quebrar.
- **Uma fonte só**: `nucleo.py` serve o site e o MCP; o painel e o Claude veem os mesmos estilos e pedidos.
- **Pedido = arquivo** em `08-dados/pedidos/<id>.json` (+ `.prompt.txt`). O painel e o MCP leem e escrevem nele; o log legível vai em `08-dados/logs/<id>.log`.
- **`claude -p` em segundo plano** com `--output-format stream-json`: cada evento vira uma linha do log (💬 fala, 🔧 ferramenta, ⚠️ erro, ✅ fim com custo). Ferramentas liberadas: MCP xgo-studio, leitura/edição de arquivos, skills, busca na web e `python/node/ffmpeg/yt-dlp`. `--mcp-config` aponta para `08-dados/cache/mcp-claude.json` (caminho absoluto), então não depende da aprovação do `.mcp.json`.
- **Regras em todo pedido** (rodapé automático): seguir o CLAUDE.md e a skill do estilo; parar na primeira aprovação; registrar andamento pelo MCP; nada de ElevenLabs, render final ou Hermes sem OK do dono.
- **Dados reais ou nada**: uso do Claude Code vem dos registros locais (`~/.claude/projects/*.jsonl`, últimos 7 dias); saldo ElevenLabs pelo `eleven.py` (consulta, não gasta); Instagram pelo `insta.py conferir` só se a chave existir. Sem fonte = "sem dado".
- **Segurança**: só escuta 127.0.0.1; POST exige o cabeçalho `X-Studio: 1` e origem do próprio painel (um site de fora não dispara o Claude); `/midia/` só serve pastas listadas e bloqueia `../`; chaves de `00-Sistema/08-Segredos/` nunca são lidas (só "existe/não existe").
- **Rápido ao abrir**: ao ligar, uma linha em segundo plano aquece listas e gera as capas dos vídeos (ffmpeg, 3 por vez, cache em `08-dados/cache/miniaturas`).
