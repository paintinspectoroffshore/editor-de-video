# Regras da fila (série 2) — 1 vídeo por sessão
Ordem do dono (01/12/2026): produzir a lista inteira sem pedir permissão. Roteiros já escritos e revisados. Ele está dormindo: não pergunte nada, decida e registre.

1. Skills: `fluxo-trabalho`, `quadro`, caveman (pt-BR). Não leia outros arquivos grandes. Não chame agentes.
2. Pasta e `ROTEIRO.md` já criados. Antes da voz: resolva só os itens CONFERIR (no máx. 3 buscas `standard`) e leia as falas em voz alta: cortou sentido ou piada fraca, melhore sem mudar o tema. Nada de fato sem fonte. Humor seco e inteligente, nunca palhaçada. Números falados aparecem na tela.
3. Duração alvo 55–75 s. `padrao01.py voz <slug>` UMA vez (créditos). Só regrave a fala com erro real (fala sem sentido ou nome errado).
4. Modelo de `montar.py`: as 40 primeiras linhas de `04-Projetos/01-12-2026_tokens/montar.py`. Imagens novas e livres, 2 a 5 memes, tela 100% pt-BR, fonte na tela e nota "estimativa/sugestão nossa/dramatização" onde o roteiro pede.
5. `previa` → 1 mosaico → corrigir → `entrega` em segundo plano → CHECAGEM e `_FINAL.jpg`. Máx. 2 rodadas de correção.
6. Enquanto renderiza: `LEGENDA.md` (≤ 600 caracteres, sem fontes, 3–5 hashtags).
7. CHECAGEM OK → `enviar.py reel <slug> --capa-ms N` (Reel de TESTE; nunca `--normal`). O Hermes pede o ok do dono. Falhou 2 vezes: anote e siga.
8. Fim: apague só os temporários que esta sessão criou em `.tmp-agente/`; `limpeza.py`; acrescente 1 linha em `03-Pesquisa/01-12-2026_serie-2/FILA.md` (número, slug, MP4, duração, Hermes sim/não, o que não foi confirmado). Não commitar, não publicar, não começar outro vídeo.
9. Relato final em até 6 linhas.

## Aprendido no vídeo 11 (corrigir nos próximos)
- Tela vazia demais: cada cena com 2 imagens ou mais, tamanho grande (foto 420–620 px), preenchendo a metade de baixo. Mínimo 14 imagens diferentes por vídeo; não repetir o mesmo recorte em mais de 2 cenas.
- A piada falada tem piada visual junto (meme, carimbo, conversa, cartão). Texto a ≥ 60 px da borda da célula. Sem cortar recorte no meio do corpo.
- Busca "reportagem pt-BR": tente 1 busca com nome do site (olhardigital, canaltech, tecnoblog); se não achar, cartão nosso em português.
- `enviar.py ... --titulo "título legível"` sempre.
- Legenda e título prontos ANTES do render; depois rode `padrao01.py entrega <slug>` em primeiro plano com timeout 600000 (leva ~5 min) e só encerre o turno com o vídeo no Hermes e a linha na FILA.md.
- Título nunca encosta em foto/print: deixe 40 px livres.
- CONFERIR é obrigatório ANTES da voz: abra a fonte (WebFetch). Não confirmou? Reescreva a fala sem o dado. Vídeo não sai com afirmação não conferida.
- Duração mínima 55 s: se `voz` der menos, use `tempo: 1.25` no ROTEIRO (antes de gerar, textos com menos de 185 palavras já vão com 1.25).
- Legenda de foto (`leg`) nunca coberta por cartão ou outra foto: afaste 60 px.
- Número só visto em resumo de busca NÃO é conferido: abra a fonte ou tire da fala. A palavra da fala é a da fonte ("deslocados" não vira "eliminados").
- Cena abre cheia também na metade de baixo (nada vazio por 2 s).
- `entrega` NÃO roda o montar.py: mexeu no montar.py, rode `previa` antes da `entrega`, senão o ajuste não entra no MP4.
