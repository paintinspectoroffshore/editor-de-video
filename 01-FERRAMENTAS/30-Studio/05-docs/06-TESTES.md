# Testes e validação

## Rodar
```powershell
# 1) ligar o painel sem abrir navegador
python 01-Ferramentas/30-Studio/01-servidor/servidor.py --sem-abrir
# 2) todas as telas: erros do console + prints em 09-prints/ (18 telas)
node 01-Ferramentas/30-Studio/07-testes/teste_telas.mjs
# 3) chamar a API como o navegador
python 01-Ferramentas/30-Studio/07-testes/cliente.py estado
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
| Criar pasta (custo zero) | `studio_criar_projeto` 103 → `isometrico.py novo` criou `04-Projetos/11-12-2026_<slug>` | ✅ |
| Fluxo ponta a ponta (fila) | painel: estilo 103 → "Referência + perguntas" → tema → Fila do MCP → Enviar; Claude Code via MCP: `studio_pedidos` → `studio_criar_projeto` → `studio_pedido_atualizar`; painel/Inbox mostram "aguardando aprovação" + pasta | ✅ |
| Fluxo em segundo plano (`claude -p`) | pedido do painel abre o Claude Code com o MCP `xgo-studio` carregado (evento init: 2 servidores MCP) | ⚠️ parou em "Not logged in": o CLI do PC precisa de `/login` uma vez; o painel mostra o aviso |

Os testes não gastam ElevenLabs, não renderizam e não enviam nada ao Hermes. Pastas de teste criadas em 11/12: `04-Projetos/11-12-2026_studio-teste-fabrica-chips` e `04-Projetos/11-12-2026_studio-e2e-fabrica-chips` (podem ser apagadas).

## Rodada 11/12/2026 (v2)
- 20/20 telas sem erro (`07-testes/teste_telas.mjs`, + Atlas e Piloto); mosaico `09-prints/_MOSAICO-v2.jpg`.
- Servidor sem janela (pythonw), rotas 2–70 ms, cache com renovação em segundo plano.
- Hermes: listar 50 posts com capa ✅; `plano` (sem gravar) "amanhã 19h" → 12/12 às 19:00 ✅. Agendar/desagendar/descartar não foram disparados no teste (mexem na fila real).
- Excluir carrossel → Lixeira ✅; caminho `../` recusado ✅. Apagar pedido ✅. Upload ✅ (`.exe` e sem cabeçalho recusados).
- Composio sem chave → guia ✅ (fluxo OAuth não testado: falta a chave do dono).
- Pendente: `claude -p` ponta a ponta (CLI sem login).

## Rodada 11/12/2026 (v3: painel do sistema e galeria validada)
- 23/23 telas sem erro (+ galeria de estilos, Visão geral e Configurações com o painel do sistema).
- `/api/sistema`: ambiente (verificar.py), último vídeo + ritmo.py, fila do Hermes, voz/créditos, chaves só sim/não, disco, Blender, cache 3D, git.
- Galeria: só estilo com vídeo final real (prova por projeto). 12 estilos + 18 atlas 3D; Opuscar sem vídeo fica fora. Config "Galeria só com estilos validados" desliga o filtro.

## Rodada 11/12/2026 (v4: correções do dono)
- Vincular YouTube/LinkedIn/TikTok: 200 com guia em PT-BR (sem erro); Instagram lia 73 por regex errada, agora 14.390.
- Nenhum processo filho abre janela (Popen com CREATE_NO_WINDOW global); fila do Hermes forçada: bash rodou, 0 janelas visíveis.
- Cards: mesma altura (atlas 18×472 px, galeria 18×216 px, biblioteca 135×345 px, agenda 49 iguais).
- Memória: criar, editar e excluir (Lixeira + MEMORY.md) testados com nota própria, apagada no fim.
- Conexões cabe em 1440×900 sem rolar. 23/23 telas sem erro.

## Rodada 11/12/2026 (v5)
- Conexões: "Contas e logins" (clicáveis: grava a chave no arquivo de segredos, nunca devolve o valor, guarda .anterior e testa) × "Ferramentas fixas". Cabe em 1440×900.
- POST recusado fecha a conexão (corpo não lido contaminava o próximo pedido: 501).
- Login do Claude: fecha processos "auth login" órfãos e recomeça após 15 min.
- Reels: player usa o MP4 de VIDEOS PRONTOS (antes usava _FINAL.jpg); upload de imagem mostra imagem. Testado: clever-hans tocando.
- Agenda: botões numa linha; modo Lista (guardado no navegador).
- Carrosséis: C10–C22 (formatos pesquisados × visuais Opuscar/nossos), C03 com pôster. 6 skills de roteiro novas (categoria Roteiro).
- 23/23 telas sem erro.

## Rodada 11/12/2026 (v6)
- Composio: sem chave → 1 janela (cola a chave → salva → testa → abre o login oficial da rede numa aba aberta no clique, sem bloqueio de pop-up). Link aponta para dashboard.composio.dev.
- Temas: Vidro líquido e Claro (css/temas.css; cores fixas viraram variáveis). Letras pequenas: mínimo 11,5 px, cinza mais claro, suavização. Testado: 6 telas × 2 temas sem erro (`TEMA=claro SO=01,15 node 07-testes/teste_telas.mjs` → 09-prints/temas/).
- Configurações: 6 cards iguais, 3 por linha (Aparência, Painel, Produção, Avisos, Sistema, Perfil).
- Reels › Novo reel: 5 passos (tema + ideias, material com Remover anexo, duração/objetivo, até onde ir, estilo) + pedido montado ao vivo + Limpar.
- Projetos e Biblioteca: capa, prévia ao passar o mouse, Assistir, excluir 1 ou vários (Lixeira do Windows). Rota nova POST /api/arquivo/excluir (prontos/biblioteca/inbox; recusa caminho de fora).
- Carrosséis: C23–C36 (14 novos, 37 no total) + botão Prévia (5 slides de exemplo no visual de cada modelo; js/carrossel-previa.js).
- Vídeo de teste ponta a ponta pelo Studio: 155-curva-esquecimento.mp4 (31,3 s), post 178 na fila do Hermes.
- 23/23 telas sem erro.

## Fluxos de contas, acervo e agenda
`python 01-Ferramentas/30-Studio/07-testes/teste_fluxos.py`: 27 verificações numa cópia isolada, com Instagram, Telegram, Composio e Claude de mentira. Não publica, não envia e não mexe nas contas reais.
