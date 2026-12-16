---
name: legenda-sem-fontes-cta-direct
description: "Regra permanente 04/12/2026: legenda sem fontes/créditos; CTA \"comenta X\" ou vídeo de repositório liga resposta automática no Hermes (link no Direct)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 74df2109-2455-4465-9919-3f90cc043919
  modified: 2026-12-04T17:31:46.474Z
---

Legenda de post nunca leva fontes nem créditos de foto (vão para `creditos-fotos.json`/`CREDITOS.md`). Todo vídeo de repositório ou com CTA "comenta X" sai com resposta automática no Hermes: resposta pública "confere o direct" + Direct com o link e convite para seguir @well.free. O `enviar.py` faz isso sozinho; sem link achado (link.txt → loja X-GO → GitHub do projeto), perguntar ao dono.

**Why:** o dono pediu como regra para sempre (04/12/2026) e quer o fluxo estilo ManyChat automático, sem pedir de novo.
**How to apply:** no roteiro de vídeo de repositório, gravar `link.txt` na pasta e pôr "Comenta NOME que eu te envio o link no direct" na legenda. Post já publicado: a API não edita legenda (só no app do Instagram). Direct da resposta privada a comentário é só texto (sem botão) — limite da Meta, conforme o código do Hermes. Não alterar arquivos do Hermes: usar as funções do plugin pela ponte do `enviar.py`. Ver [[estilo-padrao-01]].
