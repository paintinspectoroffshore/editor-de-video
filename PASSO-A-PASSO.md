# Passo a passo (para você, Well)

Você não abre programa nenhum. Fala comigo, eu produzo, você aprova.

| Quero… | Diga | Onde fica o resultado |
|---|---|---|
| Um vídeo | "faz um vídeo sobre X" | `06-Videos-Prontos/` |
| Um carrossel | "faz um carrossel sobre X" | `05-Carrosseis/<data>_<tema>/slides/` |
| Tudo no automático | "roda o piloto" | chega no Telegram para você aprovar com ✅ |
| Ver o desempenho | "como foram meus posts?" | resumo aqui no chat |

Você aprova 3 vezes: o **roteiro**, a **prévia** (1 imagem com todas as cenas) e o **final**. No piloto automático é uma só: o ✅ no Telegram.

Os detalhes técnicos ficam em `CLAUDE.md`. A organização e a limpeza ficam em `02-Referencias/01-Docs/03-Processo-e-Operacao/ORGANIZACAO.md`.

## Enviar ao GitHub (push), registrado em 12/12/2026
- Repositório: `paintinspectoroffshore/editor-de-video` (privado do dono). Diga "faz o push" e eu rodo só `git push`.
- Duas contas estão logadas no `gh`: `wemersonmachado` (ativa, **sem permissão** neste repositório, dá erro 403) e `paintinspectoroffshore` (a dona).
- Já configurado **só neste repositório** (`.git/config`): o git pede a senha ao `gh auth token -u paintinspectoroffshore`. A conta ativa não muda e nenhuma senha fica gravada em arquivo.
- Se o push der 403 de novo, refazer (máquina nova ou `.git` recriado):
  ```
  git config --local credential.https://github.com.username paintinspectoroffshore
  git config --local --add credential.helper ""
  git config --local --add credential.helper '!f() { test "$1" = get && echo username=paintinspectoroffshore && echo "password=$(gh auth token -u paintinspectoroffshore)"; }; f'
  ```
  Se `gh auth token -u paintinspectoroffshore` falhar: `gh auth login` com essa conta.
- Regras: nunca fazer push direto na `main`; trabalhar em branch (hoje: `catalogo-lote-80-98`).
