# API do X-GO Studio (contrato front ↔ servidor)

Servidor: `01-servidor/servidor.py`, só em `http://127.0.0.1:4340`. Tudo JSON (UTF-8). Erro = `{"ok": false, "erro": "texto em PT-BR"}` com status 4xx/5xx.
Mídia: `GET /midia/<raiz>/<caminho>` com Range (vídeo toca e avança). Raízes: `atlas`, `prontos` (VIDEOS PRONTOS), `projetos`, `carrosseis`, `frames` (02-REFERENCIAS/CATALOGO/_FRAMES), `catalogo`, `biblioteca` (08-dados/biblioteca), `ref` (06-referencia-video).
Miniatura de vídeo: `GET /api/miniatura?u=<url /midia/...>` → JPG 480 px (ffmpeg, cache em `08-dados/cache/`).

## Leitura
| Rota | Devolve |
|---|---|
| `GET /api/estado` | `{marca:{nome,perfil,dono,loja}, contagens:{projetos,prontos,carrosseis,atlas,estilos,inspiracao,skills,biblioteca}, uso:{claude:{sessoes_7d,mensagens_7d,tokens_saida_7d,ultima,fonte}\|null, eleven:{plano,usados,limite,restam,renova,quando}\|null, codex:null}, audiencia:[{rede,nome,vinculado,dados\|null,acao}], assistente:{claude_cli,versao,mcp_registrado}, pedidos_abertos}` |
| `GET /api/estilos?grupo=estilos\|3d\|inspiracao\|meus` | `[{id,numero,nome,familia,selo,formato,duracao_s,descricao,bom_para,video,poster,skill,comando,grupo,status}]` (`video`/`poster` = URL `/midia/...` ou `null`) |
| `GET /api/estilo/<id>` | item acima + `prompts:{perguntas,prompt,referencia}` (texto com lacunas `[EM COLCHETES]`) + `passos:[...]` |
| `GET /api/projetos?tipo=reels\|carrosseis\|todos` | `[{pasta,slug,data,tipo,estilo,etapa,etapa_n,status,mosaico,final,video,atualizado}]` mais recentes primeiro |
| `GET /api/projeto/<pasta>?tipo=reels\|carrosseis` | projeto + `roteiro` (texto), `legenda`, `arquivos` |
| `GET /api/biblioteca` | `{videos:[{nome,url,poster,tamanho_mb,data}], imagens:[{nome,url,data}]}` |
| `GET /api/skills` | `[{nome,descricao,pasta}]` |
| `GET /api/memoria` · `GET /api/memoria/<arquivo>` | lista `[{arquivo,titulo,descricao}]` · `{arquivo,texto}` |
| `GET /api/conexoes` | `[{id,nome,tipo,ok,detalhe,acao}]` (ferramentas, chaves só como "existe/não existe", MCP, Hermes) |
| `GET /api/config` | `{motor,modelo,porta,abrir_navegador}` |
| `GET /api/pedidos` · `GET /api/pedidos/<id>` | `[{id,criado,aba,estilo_id,titulo,motor,modelo,status,pasta,resumo}]` · pedido + `log` (últimas 200 linhas) + `prompt` |

## Ações
| Rota | Corpo | Faz |
|---|---|---|
| `POST /api/enviar` | `{aba, estilo_id?, prompt, motor:"fundo"\|"janela"\|"fila", modelo:"sonnet"\|"opus"\|"haiku"\|"padrao", titulo?}` | grava o pedido em `08-dados/pedidos/<id>.json`; `fundo` = roda `claude -p` (log ao vivo); `janela` = abre o Claude Code numa janela nova com o prompt; `fila` = fica para qualquer sessão pegar pelo MCP |
| `POST /api/pedidos/<id>/parar` | — | encerra o `claude -p` do pedido |
| `POST /api/projeto/novo` | `{estilo_id, slug}` | cria a pasta do projeto com o comando de custo zero do estilo |
| `POST /api/chat` | `{mensagem, sessao?}` | conversa com o Claude Code (`claude -p`, sessão contínua); devolve `{pedido, sessao}` |
| `POST /api/uso/eleven` | — | consulta o saldo (não gasta crédito) |
| `POST /api/audiencia/instagram` | — | `insta.py conferir` (só se `instagram.json` existir) |
| `POST /api/agenda` | — | `enviar.py status` (fila do Hermes, só leitura) |
| `POST /api/imagem` | `{nome, png:"data:image/png;base64,..."}` | salva em `08-dados/biblioteca/` |
| `POST /api/config` | campos de `GET /api/config` | grava `08-dados/config.json` |
| `POST /api/abrir` | `{caminho}` (pasta do projeto) | abre a pasta no Explorer |

## Contas (16/12/2026)
`GET /api/contas` · `POST /api/contas/<id>/testar {mensagem}` · `/salvar {valores}` · `/desconectar` · `/religar` · `/entrar` (login do Claude e do Codex). `GET /api/projetos?tudo=1` traz versões antigas e pastas sem imagem.
