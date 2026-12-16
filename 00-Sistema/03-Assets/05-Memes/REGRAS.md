# Regras da biblioteca de memes

## Pastas
| Pasta / arquivo | O que é | Pode editar? |
|---|---|---|
| `gifs/` | GIF original, 1 por meme, `NNN_categoria_descricao.gif` | só renomear via regras abaixo |
| `_fora/` | GIFs barrados (com marca etc.) e `MOTIVOS.md`; o vídeo não usa | pode apagar |
| `_inbox/` | entrada: jogue aqui os GIFs novos | sim |
| `sprites/` | derivado que o vídeo usa (3 s, 12 fps) | não, é gerado |
| `_folhas/` | folhas de contato para escolher no olho (40 por folha) | não, é gerado |
| `indice.json` | dados: humor, selo, origem, licença | só `humor` e `selo` |
| `INDICE.md` | lista numerada por categoria | não, é gerado |

## Sem marca (regra do dono, 29/11)
- Não entra GIF com logo, marca d'água, nome de canal, site, @ ou crédito sobreposto. Marca física no objeto filmado (escrita no corpo do robô, na camiseta) pode.
- Achou marca: mova o GIF para `_fora/`, apague o sprite e a entrada no `indice.json`, rode `indexar`. Prefira outra versão sem marca.
- Nunca apagar, borrar ou recortar a marca para reaproveitar: ela identifica o dono.

## Nome
- `NNN_categoria_descricao`: número de 3 dígitos, minúsculas, sem acento, sem espaço, `_` separando.
- Número é fixo: nunca reaproveite nem renumere (roteiro antigo aponta para o nome). Novo meme = próximo número, mesmo que a categoria já tenha outros mais atrás.
- Categorias: `reacao`, `desenho`, `danca`, `bicho`, `classico`, `robo_filme`, `robo_comedia`, `robo_ia`, `robo_real`, `robo_tombo`, `robo_danca`, `engracado`, `rindo`, `raiva`, `medo`, `susto`, `surpresa`, `dor`, `confuso`, `vergonha`, `interessante`, `inteligente`, `comemoracao`, `trabalho`. Categoria nova: incluir em `CATEGORIAS` no `memes.py`.

## Adicionar GIF
1. Salve em `_inbox/` como `categoria_descricao__quando usar.gif` (ex.: `reacao_palmas__parabéns irônico.gif`).
2. Rode `python 00-Sistema/01-Bin/memes.py indexar` (numera, move, gera sprite, índice e folhas).
- Confira antes: sem logo ou nome sobreposto em nenhum momento da animação.
- Sem repetido: olhe as `_folhas/` antes. Não deixe cópias `(1)`.
- Não rode dois comandos do `memes.py` ao mesmo tempo (o `indice.json` é sobrescrito).

## Uso no vídeo
- 2 a 5 por vídeo, pequenos (200 a 420 px), na piada da fala; nunca no lugar do dado.
- Escolha: `memes.py listar <palavra>` (nunca usados primeiro). Chame pelo nome completo em `q.gif`.
- Tela em pt-BR: evite selo **EN**; se usar, ponha legenda em português ou cubra o texto.
- O vídeo usa só os 3 primeiros segundos do GIF.

## Licença (ler antes de publicar)
- Quase tudo aqui veio do GIPHY e tem trechos de filmes, séries, TV e pessoas reais: licença **NÃO VERIFICADA**. Estar no GIPHY não libera o uso comercial; o Instagram pode silenciar, limitar ou derrubar o post, e o dono pode reclamar.
- Em vídeo de venda da loja ou anúncio, prefira fontes livres (`memes.py pegar ... wiki/mixkit`) ou material próprio.
- Pessoa real nunca aparece como se apoiasse o produto, nem em piada que a ridicularize.
- Os GIFs ficam só neste computador (fora do git).

- **Figurinha de emoji proibida** (dono, 14/12/2026): nada de `*_emoji_*` nos vídeos (`q.gif` recusa, `listar` esconde). No lugar: meme de verdade, recorte de foto ou desenho de traço fino (`q.traco`).
