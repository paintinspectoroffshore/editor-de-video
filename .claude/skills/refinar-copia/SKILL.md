---
name: refinar-copia
description: PADRÃO para COPIAR um vídeo de referência com fidelidade máxima, em rodadas de comparação lado a lado (REFERÊNCIA x GERADO x DIFERENÇA) até não sobrar desvio que dê para fechar. USE SEMPRE que o dono mandar um vídeo, link ou frame e pedir "copia", "faz igual", "idêntico", "recria", "fiel à referência", "refina", "compara com a referência", "ainda não está igual". Vale para qualquer motor (3D, motion, clipe real, Remotion). Comando refinar.py. Não use quando o pedido é só aproveitar o estilo num tema novo (aí é direcao-de-arte + a skill do estilo).
---

# Refinar cópia: da referência ao vídeo igual

Antes: `fluxo-trabalho`. Comando: `python 00-Sistema/01-Bin/refinar.py` (sem argumento mostra a ajuda). Caso completo: `04-Projetos/16-12-2026_mosquito-fidelidade/` (vídeo 213).

## Lei
1. **Copiar = mesmo assunto, objetos, composição, câmera, ordem de ideias e tempos.** Não inventar, não trocar objeto, não "inspirar-se". `DESIGN.md` com `Modo: fidelidade`. (Erro real: a 1ª entrega trocou o assunto da referência e o dono reprovou.) Pediu só o estilo em tema novo? Não é esta skill.
2. **O olho aprova, a nota só aponta onde olhar.** Nota alta com peça errada é reprovado; nota parada com peça corrigida é ganho.
3. **Corrija só o que difere.** Piorou um par que estava bom: desfaça.
4. **Nunca chamar de idêntico** o que tem diferença, nem dizer "pronto" sem abrir o arquivo final. Escreva a falta que você vê.
5. Muda só o que não pode ser copiado: fala em PT-BR com voz Well, textos traduzidos.

## 0. Velocidade (ordem do dono, 16/12/2026: "otimizar ao máximo")
1. **Um comando por rodada:** `refinar.py ciclo <slug> "o que mudou" [--so 2,6]` renderiza só os pares pedidos, mede em paralelo e entrega UMA folha (`refino/ciclo.jpg`). 3 pares ≈ 15 s, 9 pares ≈ 30 s. Hoje atende o Cartum3D; nos outros motores, quadros soltos + `rodada --folha 1`.
2. **Câmera se calcula:** 5 ou mais pontos bem espalhados e de posição conhecida no `camera.py pontos.json` (segundos). Erro de um ponto acima de ~60 px = ponto trocado ou peça no lugar errado; tire-o e rode de novo. Não tente resolver o cenário inteiro numa conta só: a própria referência muda peças entre planos, então cada quadro tem sua câmera.
3. **Construa TODOS os quadros na 1ª rodada**, mesmo crus, e corrija em lote. Nunca polir um quadro com outro ainda vazio.
4. **Teto: 8 a 9 pares e 4 ciclos** antes de mostrar ao dono. O que sobrar vai escrito em "falta"; ele decide se vale mais rodadas.
5. **Reaproveite o motor, nunca o mundo:** referência com look já coberto começa do motor pronto (tabela do §1), não do zero.
6. Pesquisa do vídeo novo roda em paralelo com a reconstrução.

## 1. Motor
| Referência | Skill do motor |
|---|---|
| 3D de cartum, traço de nanquim, cor chapada | motor `01-Ferramentas/07-Cartum3D/` (LEIA.md) |
| Objeto 3D, câmera em volta | `motion-3d-por-referencia` |
| Fundo preto + verde neon | `sinal-neon` |
| Vetorial, diagrama, interface | `copiar-motion` |
| Clipes reais, edição, batida | `copiar-referencia` |
| Mistura | um motor por cena, juntar no fim |

A skill do motor diz como construir. As rodadas, a comparação e o fim são sempre desta aqui.

## 2. Dissecar (uma vez, bem feito)
1. `refinar.py iniciar <slug> <url|mp4>`: baixa, mede cortes e fala, cria 1 par por cena em `comparar.json` e grava `POST.md`.
2. **Leia `POST.md` inteiro.** Os créditos dizem a fonte original das fotos. Usar a MESMA foto ou página foi o maior salto de fidelidade do 213 (tubarão, orelha, página da OMS). Baixe só com licença livre e anote em `CREDITOS.md`.
3. Veja os quadros em tamanho real (`dissecar/grandes`). Para cada cena anote: função, objetos, posição e tamanho em px, material, luz, rótulos, câmera, entrada, saída, som.
4. Meça, não estime: cor por pixel, altura da letra, espessura do fio, quadro exato em que cada coisa entra.

## 3. Construir nesta ordem
**Estrutura** (posição, escala, ângulo, câmera) → **forma** (silhueta, quinas, peças) → **material e luz** → **microdetalhe** (textura, parafuso, poeira, brilho) → **movimento e transição** → **som**.
Textura em objeto na posição errada é retrabalho certo.

## 4. Rodada (repetir)
1. Renderize só os instantes dos pares, em quadros soltos (no 116: `sinal116.py previa <slug> t1 t2 …`).
2. `refinar.py rodada <slug> --quadros <pasta> "o que mudou"` e abra as folhas.
3. `refinar.py zoom <slug> <par>` nos 3 piores pares, e em todos ao menos uma vez antes do fim. O zoom mostra o que a folha pequena esconde.
4. Liste os desvios por par, do maior para o menor, e corrija **todos de uma vez**.
5. Volte ao passo 1. Par com função ou instante errado: conserte o `comparar.json` primeiro.

Converta o desvio em número: escala = largura da ref. ÷ nossa; mova os px que o conselho deu; cor = média da mesma zona nos dois.

| Vejo | Corrijo |
|---|---|
| Objeto fora do lugar | alvo e distância da câmera antes da peça |
| Objeto visto por outro lado | teste o giro nos dois sentidos em 2 quadros |
| Aço escuro ou sumido | luz de estúdio mais forte + textura no emissivo |
| Quina redonda onde a ref. é reta | perfil com chanfro curto e pontos repetidos na quina |
| Papelão com cara de madeira | fibra sem direção, sem veio |
| Cor "quase" | medir na ref., conferir o grade final |
| Brilho lavando tudo | baixar bloom e halo antes da cor |
| Pontos demais | menos pontos no miolo, mais no contorno |
| Peça cruzando outra | girar ou recuar a peça, ver as passagens |
| Rótulo cortado ou sobre a legenda | respeitar a faixa medida na ref. |

## 5. Movimento
`refinar.py passagens <slug>` no rascunho: choque de peças, borda de imagem e quadro vazio só aparecem no meio da transição. Compare também duração, aceleração e o instante de cada entrada.

## 6. Fechar
1. Pare quando a última rodada ganhou até 1 ponto **e** o zoom não mostra desvio corrigível. Mínimo de 3 rodadas.
2. Render final → `passagens` → `rodada` no MP4 final → escreva `igual` e `falta` de cada par.
3. `refinar.py fechar <slug>`: recusa se faltar algo e gera `previa/_COMPARACAO_N.jpg`.
4. Confira duração, áudio (−14 LUFS), legenda e o `_FINAL.jpg`.
5. Entregue as folhas + vídeo + lista honesta do que ainda difere e por quê.

## 7. Direitos
Cópia de vídeo de terceiro é estudo. Avise em 1 linha (marca à vista, crédito de foto). **Hermes só com OK do dono para aquele vídeo.**

## 8. Agentes
Uma pessoa só constrói e refina: quem desenhou ajusta. `analista` disseca; `fotografo` acha a fonte original; `designer` constrói (Opus só com OK do dono); `revisor` recebe só as folhas e aponta desvios sem ler a defesa de quem fez. Passe no briefing: slug, pares a tratar e "siga a skill refinar-copia".

## 9. Economia
Quadros soltos nas rodadas, vídeo inteiro só no rascunho e no final. Uma folha por vez. Render longo em segundo plano. Voz gerada uma vez só. Lição nova: acrescente uma linha na tabela do §4.
