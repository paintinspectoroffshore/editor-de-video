# Homologação de venda do X-GO Studio

18/12/2026 21:35 · 42/44 ok · 6.5 min · blocos: studio, contas, producao, loja, pacote

## studio

- ✅ ambiente (verificar.py) — RESULTADO: TUDO PRONTO ✅
- ✅ fluxos sem Hermes (cópia isolada) — 27 de 27 ok
- ✅ cards e estilos — 836/836 cards com lei, passo a passo e skill no pedido · 209/209 cards OK · Opuscar 99/99 · galeria Reels: 280 cards sem duplicado
- ✅ telas do painel — 23/23 telas sem erro
- ✅ API /estado — 623 ms
- ✅ API /sistema — 613 ms
- ✅ API /conexoes — 607 ms
- ✅ API /skills — 245 ms
- ✅ API /motores — 52 ms
- ✅ MCP xgo-studio responde — 12 ferramentas
- ✅ Claude Code: login + MCP xgo-studio — plano pro

## contas

- ✅ claude — Mensagem enviada. O Claude respondeu: Conexão funcionando.
- ✅ elevenlabs — 110.673 créditos, plano creator. Voz “Well Machado 01B (video 32)” pronta
- ✅ instagram (opcional) — @well.free pode publicar · 5 de 100 posts hoje
- ✅ hermes (opcional) — Respondeu com 60 posts na fila
- ✅ telegram (opcional) — ainda não conectado
- ✅ composio (opcional) — ainda não conectado
- ✅ saldo ElevenLabs — ElevenLabs: restam 110.673 de 131.000 créditos (renova 15/01/2027).

## producao

- ✅ página /estudio/ — HTTP 200
- ✅ catálogo tem x-go-studio a R$ 149 — HTTP 200
- ✅ webhook recusa sem assinatura — HTTP 400
- ✅ webhook recusa assinatura falsa — HTTP 400
- ✅ download sem link assinado bloqueado — HTTP 403
- ✅ download com token falso bloqueado — HTTP 403
- ✅ checkout recusa SKU inválido — HTTP 400
- ✅ checkout recusa GET — HTTP 405

## loja

- ✅ checkout + webhook assinado + entrega + e-mail (Stripe de teste, offline) — 53 passed (53)
- ❌ venda do Studio já está no ramo main — só no ramo claude/xgo-agentes: um deploy a partir do main tira o Studio do ar

## pacote

- ✅ ZIP vendido — XGO-Studio.zip 409 MB, 18/12 19:44
- ❌ site tem o ZIP mais novo — site 376 MB × novo 409 MB
- ✅ tem 1-INSTALAR.cmd
- ✅ tem instalar.ps1
- ✅ tem INICIAR STUDIO.cmd
- ✅ tem COMECE-AQUI.md
- ✅ tem GUIA-X-GO-STUDIO.pdf
- ✅ tem ABRIR-ATLAS.html
- ✅ tem .mcp.json
- ✅ tem CLAUDE.md
- ✅ tem 01-Ferramentas/30-Studio/01-servidor/servidor.py
- ✅ sem arquivo de segredo
- ✅ sem chave dentro dos arquivos
- ✅ sem teste, cache ou lixo
- ✅ sem arquivo duplicado — 7550 arquivos
- ✅ config limpo (sem marca do dono) — {"publicador": "instagram", "modo_padrao": "normal"}
## instalar (rodada de 18/12/2026, ZIP novo de 409 MB)

- ✅ descompactar — 68 s
- ✅ instalador passos 1–4 (programas, Python, Remotion + 7 motores, captura) — ~55 min nesta rede (~250 KB/s); passos 5–6 (cloudflared, Whisper 460 MB) são só download e foram pulados
- ✅ painel da cópia abre (porta 4399)
- ✅ cópia nasce sem contas do dono
- ✅ estilos/Atlas carregam na cópia — 302 itens; Atlas 36/36 com vídeo e capa
- ✅ MCP xgo-studio da cópia responde — 12 ferramentas
- ✅ telas da cópia — 21/23 antes da correção; o erro `/api/uso/eleven` 400 (PC sem chave ElevenLabs) foi corrigido no `nucleo.py`
- ⚠️ `1-INSTALAR.cmd` promete 20–60 min; em rede lenta passa de 1 h

## ao vivo (19/12/2026, após o deploy)

- ✅ deploy Cloudflare Pages concluído (11,5 min; 40 arquivos novos); commit 4495530 no ramo claude/xgo-agentes, e `main` avançado até ele (a venda do Studio não some mais num deploy do main)
- ✅ catálogo: x-go-studio R$ 149, disponível, "409 MB"
- ✅ link assinado igual ao do e-mail de compra → HTTP 200, ZIP completo 408.826.993 bytes, sha256 igual ao publicado (6,4 min) — `node 10-Teste-Venda/baixar_ao_vivo.mjs`
- ✅ webhook recusa sem assinatura e com assinatura falsa; download sem link/token falso = 403
