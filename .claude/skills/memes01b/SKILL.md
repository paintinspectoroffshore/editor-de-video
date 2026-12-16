---
name: memes01b
description: Estilo 01B MEMES. Pega o ÁUDIO ORIGINAL de um Reel/vídeo de humor e ilustra cada frase no quadro do padrão 01 com foto engraçada, meme, desenho, carimbo e texto, sem CTA. Use quando o usuário mandar link de vídeo e pedir "estilo 01B memes", "01B memes", "coloca o áudio desse vídeo no padrão 01", "igual ao modo turbo" ou "igual à semana periculosa". NÃO é o 01-B "fala real" (skill quadro).
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# 01B MEMES (roda no Sonnet, poucos tokens)

Modelos aprovados: `06-Videos-Prontos/*-turbo-24h.mp4` e `*-semana-periculosa.mp4` (12/12/2026).
**Não leia** `memes01b.py`, `quadro.py`, `VideoQuadro.tsx`, a skill `quadro` nem folhas de memes. Tudo está aqui. 1 vídeo = 1 sessão.

## Regras do dono
- Áudio original do vídeo, **sem CTA**, sem voz do Well, 0 crédito de ElevenLabs.
- Cada frase falada ganha imagem, meme, desenho ou texto. Muito humor, imagens e memes bons.
- A voz é de terceiros: **Hermes e publicação só com OK do dono**.

## Passos (em `00-Sistema/01-Bin/`)
1. `python memes01b.py novo <slug> "<url>"` → cria a pasta, transcreve, imprime as cenas. Guarde o caminho impresso.
2. Fotos: 1 agente `fotografo` (Sonnet) com o pedido abaixo. Enquanto ele busca, preencha o `cenas.json`.
3. No `cenas.json`, corrija palavras erradas do Whisper dentro de `fala` **sem mexer nos números** (`tempo:palavra`).
4. `python memes01b.py previa <slug>` → olhe **só** `previa/_MOSAICO.jpg` (1 vez). Ajuste o json, repita no máximo 1 vez.
5. Escreva `LEGENDA.md` (2–3 linhas + 5 hashtags, sem fontes) → `python memes01b.py entrega <slug>` (~2 min, em segundo plano) → olhe `previa/_FINAL.jpg` → SendUserFile do MP4.
6. Com OK do dono: `python enviar.py reel <slug>`.

## cenas.json
```json
{"titulo_final": "24 por 24, *entendeu?*",
 "desenhos": {"chave_semana": [["c","grafite",118,168,62], ["l","grafite",174,194,330,270,318,296], ["h",130,350,190,14]]},
 "cenas": [{"fala": "(já vem pronta)", "titulo": "VAMOS\n*PRA CIMA!*",
            "itens": [{"foto": "cao_volante"},
                      {"meme": "189_rindo_bigode_sorriso_de_lado", "base": "cês sabem", "em": "vocês"},
                      {"desenho": "chave_semana"},
                      {"carimbo": "PERIGO!", "em": "periculosa"}]}]}
```
Não apague `ref` nem `fim`, que já vêm preenchidos.
- `titulo`: 1–2 linhas curtas (≤ 16 letras cada), `*vermelho*`. Use as palavras da fala.
- `itens`: 1 a 4 por cena, na ordem em que aparecem. Tipos: `foto` (nome do arquivo), `meme`, `desenho`, `carimbo`, `numero` ("5", "24h"), `texto`.
- `em`: palavra da fala em que o item entra (sem ela, entra no começo, em escada). `base`: legenda do meme, **≤ 14 letras**. `pos`: "A" cima-esq, "B" cima-dir, "C" baixo-esq, "D" baixo-dir (opcional).
- Cenas demais ou de menos? Junte ou divida itens da lista `cenas` (a fala continua em ordem). Máx. 12.
- Meta por cena: 1 foto ou desenho + 1 meme + 1 reforço (carimbo, número). Vídeo inteiro: 4 a 8 memes.

## Desenhos (traço fino, 1 por cena se der; nunca repetir)
Caixa 400×400. Cores: grafite, azul, vermelho, verde, laranja. Nome único, com o tema (`chave_semana`).
`["c",cor,cx,cy,r]` círculo · `["e",cor,cx,cy,rx,ry]` elipse · `["l",cor,x1,y1,x2,y2,...]` linha · `["s",cor,x1,y1,...]` curva suave · `["r",cor,x,y,w,h,raio]` retângulo · `["p",cor,cx,cy,rx,ry]` cheio · `["h",x,y,w,h]` sombra (sem cor).
5 a 10 formas por desenho bastam. Contorno em grafite + 1 ou 2 cores + sombra embaixo.

## Memes que funcionam (nome exato)
| Situação | Meme |
|---|---|
| "vocês sabem", malícia | `189_rindo_bigode_sorriso_de_lado` |
| perigo, caos, "tudo normal" | `156_dor_senhor_e_casa_pegando_fogo` |
| "tudo ótimo" (mentira) | `155_dor_senhor_dois_joinhas` |
| contas, dias, cálculo | `206_confuso_mulher_fazendo_contas` |
| chefe, patrão | `207_confuso_chefe_encarando` |
| fé, sofrimento | `151_dor_homem_rezando_sofrendo` |
| energia demais, pirado | `150_susto_lingua_para_fora_arco_iris` |
| sono, cansaço | `028_reacao_cantor_cansado`, `262_emoji_exausto` |
| perdeu, desespero | `003_reacao_homem_gritando` |
| pressa, trabalhando | `228_trabalho_cachorrinho_no_teclado`, `225_trabalho_homem_digitando_furioso` |
| comemoração, time | `222_comemoracao_jogador_comemorando` |
| cérebro travado | `171_inteligente_cerebro_carregando` |
| susto | `180_surpresa_gato_boquiaberto`, `133_medo_gato_olhos_arregalados` |
| zoação | `186_rindo_cachorro_apontando_e_rindo` |

Faltou? `python memes.py listar <palavra>`. Evite meme com texto em inglês.

## Pedido ao `fotografo` (copie e troque a lista)
> Projeto `<pasta>`. Fotos livres ENGRAÇADAS e expressivas (bicho fazendo coisa de gente vence), ≥900 px, nunca repetidas, em `assets/fotos/<nome>.jpg`. Lista: `nome → o que mostrar` (4 a 6 itens). Folha `_FOTOS.jpg`, créditos, temporários em `.tmp-agente/`. Retorne só nome, px e 1 linha.

## Avisos da prévia que podem ser ignorados
`traço fino`, `gancho sem câmera contínua`, `humor: N gifs`, `meme sem licença verificada`, `fio dá volta`.
**Corrija:** `✗`, `cobre texto`, `sai da célula`. O motor já cuida de layout, câmera, sons, revela e capa.
