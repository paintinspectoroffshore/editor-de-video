# Série INTEGRAÇÕES (13/12/2026): 10 vídeos, padrão 01

Pedido do dono: gancho forte, muito humor, didática de professor com passo a passo, muito visual
(desenho e recorte que **explicam**), qualidade máxima, econômico. Duração livre entre 20 e 90 s.
Um vídeo por sessão, em sequência. Fio da série: "como o seu sistema conversa com o mundo".

## Regras para toda sessão
- Skills `fluxo-trabalho` + `quadro` (+ `caveman`). Sessão em Sonnet. Pesquisa → `pesquisador`; fotos → `fotografo`.
- Autônomo: não parar para aprovar roteiro nem prévia. Conferir você mesmo o mosaico, o ritmo e o `_FINAL.jpg`.
  A aprovação final é o `ok` do dono no app (entrega com `padrao01.py entrega`, Reel de teste). Nunca publicar.
- Gancho sem pedido nos 3 primeiros s. Pedido (comentar/salvar) só perto do fim, antes do CTA. Fechar com conclusão ou pergunta.
- Humor: 2 a 5 memes sem repetir os de vídeos anteriores. Voz Well.
- Passo a passo numerado na tela. Todo número falado aparece na tela com fonte. Tudo em PT-BR.
- Desenhos finos e 3D novos em cada vídeo (nenhum AVISO de repetido). Fotos novas.
- Duração: a alvo da tabela; se passar de 70 s, ajustar `duracaoMax` (máx. 90).
- Vídeo com repositório ou "comenta X": gravar `link.txt` na pasta do projeto.
- Legenda até 600 caracteres, sem fontes; máx. 5 hashtags.
- Nada de commit, push ou sessão nova. Só tocar na pasta do próprio vídeo (+ o que os scripts gravam).
- Esperar agentes no mesmo turno; sem retorno em ~5 min, fazer a etapa direto.
- Lições do vídeo 1: muito movimento nos 3 primeiros s e nenhum trecho parado (conferir `ritmo.py` antes do render final);
  reduzir fotos para 1500 px antes do `recortar.py` (estourou a memória).
- Fatos: 2 fontes, conferidos na data (preço, licença e política mudam). O "ângulo" abaixo é hipótese, não fato.

## Vídeos (slug = nome da pasta e do MP4)
| # | slug | alvo | gancho sugerido | espinha |
|---|---|---|---|---|
| 1 | `oauth2-login-seguro` | 60 s | "Nunca entregue sua senha pra um app. Nem pro app bonzinho." | chave mestra × chave de manobrista → 4 papéis → passo a passo Authorization Code + PKCE → state, escopo mínimo, token guardado no servidor |
| 2 | `pwa-site-vira-app` | 55 s | "Seu site pode virar app hoje, sem loja e sem pagar taxa." | o que é PWA → HTTPS → manifest → service worker (porteiro do offline) → instalar → testar no Lighthouse; limites no iPhone |
| 3 | `github-vira-produto-licenca` | 70 s | "Pegou código do GitHub e vendeu? Pode ser legal. Pode dar processo." | licença primeiro: MIT/Apache × GPL × AGPL × sem licença → passo a passo: escolher, ler, rodar, empacotar, dar crédito, cobrar pelo serviço |
| 4 | `webhook-campainha` | 45 s | "Seu sistema pergunta 'chegou?' mil vezes por dia. Que chato." | polling × campainha → URL, evento, JSON, resposta 200 → assinatura, fila, evento repetido |
| 5 | `whatsapp-api-oficial-agente` | 75 s | "Seu agente de IA pode atender no WhatsApp. Do jeito que não dá ban." | Cloud API: conta Meta Business, número, token, webhook, agente, resposta; janela de 24 h, modelos, preço; **conferir a política atual da Meta para chatbots de IA (mudou em 2026, inclusive no Brasil)** |
| 6 | `whatsapp-nao-oficial-github` | 70 s | "Tem jeito grátis de ligar o robô no WhatsApp. E um jeito de perder o número." | Baileys, whatsapp-web.js, Evolution API, WAHA (conferir licença de cada) → QR code → agente → risco de ban e termos → quando usar oficial |
| 7 | `plataformas-pagamento` | 75 s | "Vender é fácil. Receber é que são elas." | Brasil: Asaas, Mercado Pago, Pagar.me, Efí; mundo: Stripe, PayPal, Paddle/Lemon Squeezy (revendedor oficial = cuida do imposto) → taxas conferidas → fluxo: cobrança → webhook → liberar |
| 8 | `composio-integracoes` | 50 s | "Você quer ligar 20 apps no seu agente e programar 20 logins?" | o que é → conexão OAuth pronta → ferramentas para o agente → passo a passo → preço/limite → quando não usar |
| 9 | `mcp-tomada-universal` | 65 s | "Antes, cada IA precisava de um cabo diferente. Aí inventaram a tomada." | M×N vira M+N → host, cliente, servidor → ferramentas, recursos, prompts → pedido passo a passo → cuidado com servidor desconhecido. Não repetir o vídeo `api-mcp-skills-plugins` |
| 10 | `integrar-sistema-cliente` | 90 s | "O sistema do cliente tem 12 anos. E ninguém pode desligar." | mapear → escolher porta (API, webhook, banco só leitura, arquivo, robô de tela) → cópia de teste → adaptador no meio → sem duplicar → piloto, monitorar, botão de voltar |

## Andamento
| # | sessão | MP4 | Hermes | duração |
|---|---|---|---|---|
| 1 | oauth2-login-seguro (entregue 13/12) | `06-VIDEOS-PRONTOS/192-oauth2-login-seguro.mp4` | post 228 (aguardando ok) | 57,9 s |
