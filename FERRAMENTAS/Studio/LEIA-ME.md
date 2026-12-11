# X-GO Studio: o painel de criação do @well.free

Painel local (só no seu PC) para escolher um estilo e mandar o Claude Code produzir o vídeo com as ferramentas do projeto.
Ele foi copiado das funções do painel visto no vídeo de referência (minuto 8 a 9:50), com nome, marca e textos da X-GO.

## Abrir
1. Dê dois cliques em `INICIAR.cmd` (nesta pasta). O navegador abre em **http://127.0.0.1:4340**.
2. Para desligar, feche a janela preta.
3. **Uma vez só**, para o botão "Enviar ao estúdio" funcionar em segundo plano: abra o PowerShell, rode `claude` e faça `/login`.
4. **Uma vez só**, na próxima sessão do Claude Code neste projeto, aprove o servidor MCP `xgo-studio` quando ele perguntar.

## Como o painel fala com o Claude Code
| Motor (seletor da caixa) | O que acontece | Quando usar |
|---|---|---|
| Claude Code · em segundo plano | o painel roda `claude -p` com o seu pedido e mostra o andamento ao vivo | padrão: escolher, enviar, acompanhar |
| Claude Code · abrir janela | abre uma janela do Claude Code já com o pedido | quando você quer conversar durante a produção |
| Fila do MCP | o pedido fica na fila; em qualquer sessão diga "pega os pedidos do Studio" | quando já tem uma sessão aberta no app |

Todo pedido para na primeira aprovação (roteiro ou prévia). Voz da ElevenLabs, render final e envio ao Hermes só depois do seu OK no painel (botões da tela Reels).

## Mapa das pastas
| Pasta | O que tem |
|---|---|
| `01-servidor/` | `servidor.py` (site e API, sem dependências) e `nucleo.py` (lê o projeto e chama o Claude; usado também pelo MCP) |
| `02-app/` | o painel: `index.html`, `css/studio.css`, `js/` (uma tela por arquivo) |
| `03-mcp/` | `mcp_studio.py`: servidor MCP `xgo-studio` (registrado no `.mcp.json` da raiz) |
| `04-estilos/` | `estilos.json`: o que cada cartão de estilo de produção chama (comando, skill, prompt) |
| `05-docs/` | referência do vídeo, arquitetura, API, MCP, estilos e testes |
| `06-referencia-video/` | quadros do vídeo de referência (estudo) |
| `07-testes/` | `teste_telas.mjs` (abre todas as telas e tira print) e `cliente.py` (chama a API) |
| `08-dados/` | gerado pelo uso: pedidos, logs, cache de capas, imagens salvas, config (não vai para o git) |
| `09-prints/` | prints das telas e `_MOSAICO-STUDIO.jpg` |

## Documentos
- `05-docs/01-REFERENCIA-VIDEO.md`: o que o vídeo mostra e onde está no nosso painel.
- `05-docs/02-ARQUITETURA.md`: como as peças se ligam.
- `05-docs/03-API.md`: rotas do servidor.
- `05-docs/04-MCP.md`: ferramentas MCP para o Claude Code.
- `05-docs/05-ESTILOS.md`: cada estilo e a ferramenta que ele chama.
- `05-docs/06-TESTES.md`: como validar e o que foi validado.
