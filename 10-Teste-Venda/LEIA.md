# 10-Teste-Venda · homologação do X-GO Studio vendido

Área isolada: não entra no pacote (`empacotar.py` e `pacote.py` ignoram `10-Teste*`) e a cópia instalada (`02-Instalacao/`) fica fora do git.

| Arquivo | O que é |
|---|---|
| `homologar.py` | roda tudo e grava `RELATORIO.md` |
| `baixar_ao_vivo.mjs` | prova a entrega real: link assinado de 15 min (igual ao do e-mail), baixa o ZIP do site e confere o sha256 (`--so-inicio` = 8 MB) |
| `RELATORIO.md` | último resultado (✅/❌ por item) |
| `02-Instalacao/` | cópia do ZIP vendido instalada como o comprador faria; apagada no fim (fica só `instalar.log`) |

## Rodar
```powershell
python 10-Teste-Venda/homologar.py              # studio, contas, produção, loja, pacote (~5 min)
python 10-Teste-Venda/homologar.py --instalar   # + instala o ZIP numa cópia, abre na porta 4399 e testa (~30 min)
python 10-Teste-Venda/homologar.py --so pacote  # só um bloco: studio, contas, producao, loja, pacote, instalar
```

## O que cada bloco prova
- **studio**: ambiente, fluxos sem Hermes, cards/estilos/Atlas, 23 telas, API, MCP `xgo-studio`, login do Claude Code.
- **contas**: Claude Code responde (1 frase no haiku), ElevenLabs (só saldo, sem gastar), Instagram, Hermes; Telegram/Composio opcionais.
- **producao** (xgoos.com.br): página, preço no catálogo, webhook Stripe recusa sem assinatura e com assinatura falsa, download bloqueado sem link assinado, checkout recusa SKU inválido/GET. Nenhuma compra é criada.
- **loja**: testes do código da loja (checkout, webhook assinado, gravação do pedido, link de download, e-mail) com Stripe de teste, sem internet; e se a venda já está no ramo `main`.
- **pacote**: o ZIP vendido tem instalador, guia, painel e MCP; sem segredo, sem chave, sem teste/cache, sem duplicado, config sem a marca do dono; e se o site tem o ZIP mais novo.
- **instalar**: descompacta, roda o instalador do comprador (sem atualizar o pip do PC), abre o painel da cópia, testa telas, contas vazias, estilos e MCP, e apaga a cópia.

Compra real com cartão nunca é feita por aqui: o dono testa com o cartão dele (ou cupom 100%) depois de cada publicação.
