# X-GO Studio: o painel de criação do @well.free

Painel local (só no seu PC) para escolher um estilo e mandar o Claude Code produzir o vídeo com as ferramentas do projeto.
Ele foi copiado das funções do painel visto no vídeo de referência (minuto 8 a 9:50), com nome, marca e textos da X-GO.

## Abrir
1. Dê dois cliques em **`INICIAR STUDIO.cmd`** (raiz do projeto `22- VIDEOS`) ou em `INICIAR.cmd` (nesta pasta). Sobe em ~1 s (porta exclusiva: um segundo clique só abre a aba). O navegador abre em **http://127.0.0.1:4340**, sem janela de console (roda em `pythonw`; log em `08-dados/logs/servidor.log`). Clicar de novo com ele ligado só reabre o navegador.
2. Para desligar: dois cliques em `PARAR.cmd`.

## Layout do painel (16/12/2026)
- **Menu:** coluna de áreas (Início, Criar, Acompanhar, Acervo, Sistema) e, ao lado, as funções da área agrupadas por título. A seta recolhe o menu. O mapa inteiro fica em `XG.MAPA` (`js/app.js`): menu, busca e Visão geral leem dele.
- **Ir para (Ctrl+K):** acha qualquer função pelo nome ou pelo que ela faz.
- **Temas de vídeo:** vitrine com o estilo escolhido em destaque, fileiras por uso, prévia ao passar o mouse, busca e grade. Categorias em `js/vitrine.js`.
- **Símbolos dos aplicativos:** `js/simbolos.js` (`XG.app('claude')`), com pulso leve que respeita "reduzir movimento" do Windows.
- **Temas de cor:** Cinema (escuro, padrão), Grafite, Noite, Preto, Claro ou igual ao Windows, em Configurações.
- **Voltar ao layout antigo:** Configurações › "Usar o layout anterior" (fica inteiro em `02-app/anterior/`). Lá há o botão de volta.
- **Arquivos de estilo:** `css/temas.css` (cores) e `css/painel.css` (estrutura, carrega por último).


## Por onde começar
- **Studio › 01 Atlas 3D** (referência nº 1): os 18 motions aprovados da skill `motion-3d-por-referencia`, com vídeo em laço, tema no topo, **Usar este estilo** (manda ao Claude), **Copiar** (o mesmo comando do Atlas: `/motion-3d-por-referencia atlas:NN (Nome). Meu tema: …`) e o ícone para personalizar o prompt completo.
- **Studio › 02 Piloto**: pedido livre. O Claude escolhe a skill (padrão 01, Atlas, objeto 3D, copiar estilo de vídeo, carrossel, cortes, Opuscar). Arraste vídeo/imagem na caixa: vai para `07-Video-Bruto/_inbox/` e o Claude recebe o caminho.
3. **Uma vez só:** em **Conexões** (ou no cartão "CLAUDE CODE" do menu), clique em **Conectar com o Claude**. O navegador abre o login da sua conta; entre e autorize (se a página mostrar um código, cole no campo que aparece no painel). O mesmo clique libera o MCP `xgo-studio` para o Claude Code deste projeto e testa as 8 ferramentas.

## Novidades (11/12/2026)
- **Agenda = fila do Hermes visual**: capa, nome, status, horário e onde publica (Reel de teste, normal, só story, ambos). *Conferir* valida sem gravar; *Agendar/Mudar horário* é o seu ok (pede confirmação); *Desagendar*, *Legenda*, *Descartar*.
- **Inbox**: apagar um pedido, *Limpar terminados* ou *Limpar tudo*.
- **Carrosséis**: 8 modelos novos (C02–C09, um por estilo de vídeo) com *Usar este modelo*; *Excluir* manda a pasta para a Lixeira do Windows.
- **Reels**: ao arrastar o vídeo ele aparece na caixa e já é salvo em `07-Video-Bruto/_inbox/`.
- **Chat** no jeito do Claude Code: ferramentas em linha, `/` lista as skills, Esc para, ↑ repete, anexos.
- **Skills** em português, com filtro por categoria (`04-estilos/skills-pt.json`).
- **Esferas** da Visão geral abrem o login/painel de cada serviço.
- **YouTube, LinkedIn e TikTok** pelo Composio (login oficial OAuth): crie conta grátis em platform.composio.dev, cole a API key em `00-Sistema/08-Segredos/composio.key` e clique em *Vincular perfil*. TikTok exige um app próprio em developers.tiktok.com.
- **Conexões**: contas (Claude, ElevenLabs, Instagram, Hermes, Composio, Telegram, redes) são clicáveis — cole a chave nova no formulário (grava em `00-Sistema/08-Segredos/`, o valor nunca volta à tela; a versão anterior fica em `.anterior`). Ferramentas fixas ficam separadas.
- **Agenda**: modo Cards ou Lista.
- **Temas**: Configurações › Tema: Escuro, Vidro líquido, Claro, Preto, Grafite.
- **Projetos/Biblioteca**: passe o mouse para ver, clique para assistir; marque vários e exclua (vai para a Lixeira do Windows).
- **Carrosséis › Modelos**: 37 modelos, cada um com Prévia de 5 slides.
- **YouTube/LinkedIn/TikTok**: clique no card, cole a chave do Composio uma vez e o login da rede abre sozinho.
- **Configurações**: cor de destaque, fundo, densidade, tela inicial, vídeos automáticos, formato/duração padrão, aprimorar e confirmar envio, som e notificação ao terminar, desligar o Studio.

## Novidades (11/12/2026, tarde)
- **Pedido em ~4 s:** o servidor deixa o Claude Code **aquecido** (processo aberto, só com o MCP `xgo-studio`, ganchos já rodados). "Usar este estilo" → 1ª linha na Conversa em ~4 s (antes ~50 s). A resposta do dono ("ok") vai no **mesmo processo** por 10 min (conversa viva, ~5 s). Estado: `GET /api/motores`. Se o login cair por disputa entre pedidos, tenta 1x sozinho.
- **Agenda › Instagram direto:** agenda própria do Studio que publica pela **API oficial do Instagram** (`insta.py`), para quem não usa o Hermes (o Hermes continua na outra aba). *Adicionar vídeo pronto* → entra "Aguardando seu ok" → *Conferir* (ensaio) → *Agendar* (o seu ok) → publica no horário. Fila em `08-dados/agenda-ig.json`; o agendador roda **só com o Studio ligado**. Configurações › *Agenda publica por*: Hermes, Instagram direto ou ambos.
- **MCP:** `studio_agenda`, `studio_agenda_adicionar`, `studio_agenda_mudar` (ou `conferir`), `studio_agenda_publicar_agora` (só item já agendado pelo dono). O Claude conectado gere a fila; o ok continua sendo do dono.

## Como o painel fala com o Claude Code
| Motor (seletor da caixa) | O que acontece | Quando usar |
|---|---|---|
| Claude Code · em segundo plano | o painel roda `claude -p` e **abre a Conversa** com um cartão (modelo, skill, estilo, pedido, sessão, pasta) e cada passo ao vivo; responda ali ("ok") que ele continua na mesma sessão; **Abrir no Claude Code (terminal)** retoma a sessão numa janela | padrão: escolher, enviar, acompanhar |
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
- `05-docs/00-MANUAL-DO-AGENTE.md`: como o agente age em todo pedido, que motor usar, ficha de cada motor, ferramentas e pasta padrão.
- `04-estilos/motores.json`: a ficha de cada motor (tecnologia, referência, modelo, comandos, validação); todo card aponta para um (`motor`). O pedido leva a ficha e a pasta nova ganha `PROJETO.json`.
- `05-docs/05-ESTILOS.md`: cada estilo e a ferramenta que ele chama.
- `05-docs/06-TESTES.md`: como validar e o que foi validado.

## Opuscar, duplicados e validação (11/12/2026)
- Reels › Estilo tem abas **Do estúdio / Opuscar / Todos** + busca. Os 99 Opuscar entram (selo 🟢/🟡/🔴); 11 que já são cards do estúdio ficam escondidos (sem duplicado) e os 🔴 produzem pelo card **reserva**: tudo em `04-estilos/opuscar.json`.
- Validar todos os cards 9:16: `python 01-Ferramentas/30-Studio/07-testes/validar_estilos.py` (motor, skill, script, vídeo de prova, STYLE.md, pôster, reserva, prompt). API: `/api/estilos/validar`.
- Card sem imagem/vídeo ganha **capa temática** (tema escrito + cor da família). Tema novo: **Liquid Glass claro (iPhone)** em Configurações.

## Contas, acervo, agenda e pacote (16/12/2026)
- **Conexões** (`01-servidor/contas.py`, `02-app/js/conexoes.js`): 10 contas, cada uma com Testar, Trocar e Desconectar. "Conectado" = o serviço respondeu no último teste (`08-dados/cache/conexoes.json`). Ao abrir a tela, confere em silêncio (só leitura) o que tem mais de 15 min. Desconectar chave guarda o arquivo como `.desligado` (Religar anterior). Claude e Codex: sair vale para o PC inteiro.
- **Sem repetidos** (`nucleo.um_de_cada`, `prontos_unicos`, `04-estilos/repetidos.json`): um card por trabalho, vale a versão mais nova, sem imagem não aparece. Projetos = em produção; Biblioteca = finalizados. Nada é apagado do disco; "Mostrar finalizados…" traz tudo.
- **Tema**: nunca é guardado; o campo limpa depois de enviar.
- **Agenda**: Instagram direto é o padrão, sem Hermes. Com post agendado, o servidor continua ligado mesmo com a janela fechada. Mais de 6 h de atraso (PC desligado) = não publica, pede outro horário. Sem `hermes.json`, `enviar.py` põe o post nessa agenda como "aguardando".
- **Sua marca** (Configurações): nome, perfil, loja e frase final entram em todo pedido (`nucleo._quem_usa`).
- **Pacote para outro PC**: `python 00-Sistema/01-Bin/empacotar.py` → `09-Pacote/XGO-STUDIO_DD-MM-AAAA.zip`. Recusa se achar chave dentro. Guia de quem recebe: `COMECE-AQUI.md`.
