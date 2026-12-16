# BIBLIOTECA 103 · editorial-isometrico-selecao

> Biblioteca quadro a quadro: tudo que um agente precisa para recriar a **gramática** deste vídeo sem abrir o original.
> Estudo, não cópia: pessoas, marcas, fábricas e mapas do original são do **assunto** dele; no nosso vídeo usamos o nosso assunto.
> Medido com `dissecar.py` (15 qps) + `catalogar.py detalhar` (fala com tempo, volume) + amostragem de pixel em quadros cheios.
> "medido" = número de script; "visto" = olhado nos quadros. Modelo de produção: **composição `Isometrico`** + `00-Sistema/01-Bin/isometrico.py`.

## Arquivos desta pasta (olhe nesta ordem, 1 imagem por vez)
| Arquivo | O que mostra |
|---|---|
| `../quadros-detalhe-1.jpg`, `-2.jpg` | 48 quadros (1 a cada 2,1 s) com tempo: o roteiro visual inteiro |
| `elementos.jpg` | 12 recortes ampliados: legenda + caixa azul, legenda 2 linhas, números, crachá + citação, nota com fita, silhueta, fábrica isométrica, rede de rotas, cartão de notícia, linha do tempo, fundo escuro, fundo creme |
| `transicoes/T01–T18.jpg` | 12 quadros seguidos em cada troca. Chave: **T03** (silhueta → foto + legenda karaokê), **T05** (chicote creme → escuro), T01 (peças paradas, só legenda troca) |
| `cenas.jpg` / `cenas.json` | 19 blocos de luz (escuro × creme) com paleta hex |
| `movimento.png` | energia de movimento, zoom, pan, luz: picos curtos = peças entrando, linha reta = câmera parada |
| `texturas.jpg` | recortes 1:1: fundo creme liso, treliça, grão quase nulo (é render limpo, não filme) |

## 1. DNA em 1 frase
Documentário de negócios em **ilustração isométrica limpa + fotos impressas**, alternando **plano escuro quente** (galpão à noite) e **plano creme de prancheta**, com **legenda karaokê no topo** em que uma palavra por frase ganha a **caixa de seleção azul de editor gráfico** (retângulo + 2 alças redondas); câmera quase parada, quem se mexe são as peças.

## 2. Números-chave (medido)
- 100,7 s · 720×1280 · 30 qps · h264. Fala do 1º ao último quadro.
- **19 blocos de luz** (escuro/creme), média 5,29 s; **~40 trocas bruscas** de quadro (cortes + chicotes), 1 a cada ~2,5 s; peça nova entra a cada **1–2,5 s** (picos de `movimento.png`).
- Escuro 40 % do tempo (`#080402`), creme 43 % (`#FDFCF7`): **alternância ~50/50**, troca a cada 1 ou 2 frases.
- Fala: 339 palavras em 100,7 s = **3,37 palavras/s (202 ppm)**; frases curtas de 1,0–3,0 s.
- Áudio 0–3 s: −16,4 dB média / −1,8 pico. Total −16,9 / −0,2. **Pausas caem a < −45 dB** (73 trechos de 0,1 s): **sem trilha contínua** (medido; não ouvido).

## 3. Câmera (medido + visto)
- `cenas.json`: 15 de 19 blocos **parados**. Só há empurrão no gancho (C01 **+4,2 %/s**, C02 +15 %/s rápido) e em 3 trechos curtos (+2,2 a +3,7 %/s).
- Zoom/pan de `movimento.png` = picos de 2–4 quadros: são **peças entrando** (foto pousa, número aparece), não câmera.
- Regra: plano = câmera fixa; no gancho, empurrão lento 1,00 → 1,08 em ~3 s; ao trocar de plano, corte seco ou chicote.

## 4. Personagens e figuras
- **Não há personagem desenhado.** Pessoas reais entram como **foto quadrada impressa** (borda branca ~4 % da largura, sombra embaixo), às vezes **inclinada 2–5°**.
- **Silhueta genérica antes do rosto** (T03, 13,3–13,7 s): retrato-modelo (cabeça + ombros) preto no papel branco (no escuro) ou cinza-claro em relevo (no creme). **Treme**: gira ±3° em degraus de 2 quadros (~7 Hz). Quando o nome é dito, **vira a foto real com desfoque cruzado em 2–3 quadros** (0,07–0,1 s).
- Figuras humanas mínimas na fábrica isométrica (bonequinho de 10 px) só para escala.

## 5. Elementos (biblioteca de peças) — ver `elementos.jpg`
| Peça | Como é (visto) | No nosso código |
|---|---|---|
| Caixa de seleção azul | retângulo `#3F70CB` traço ~3 px, alça redonda sup.-esq. e inf.-dir. (miolo azul claro, anel branco), desenha em ~0,25 s | legenda automática (`selecao=[...]`) e `s.caixa()` |
| Isométrico | **fábrica de telhado serrilhado** branca, águas pretas com **painéis amarelos**, janelas amarelas, doca escura; mapas em placa 3D; pilhas de dinheiro; caixas de papelão | `s.iso(forma)`: fabrica, predio, servidor, escada, moedas, caixa (SVG gerado, 4 cores) |
| Foto impressa | borda branca, sombra 0 18 34 rgba(0,0,0,.34), legenda de crédito cinza 9 px@720 embaixo | `s.foto(src, ..., fonte=)` |
| Números | traço fino em cima, número negrito grande, rótulo cinza pequeno; 3 lado a lado; **contam** (vimos "0.0M" a 36,7 s) | `s.num(t, x, y, [(v, rótulo)])` |
| Crachá | foto quadrada + nome negrito + traço fino embaixo | `s.nome()` |
| Citação | papel creme `#FDF9EB`, texto sans, palavras com **marca-texto amarelado** e sublinhado; fonte (veículo · data) embaixo | `s.cit("**marca** __sub__")` |
| Nota com fita | papel creme, fita bege, cabeçalho **mono caixa alta espaçado**, número mono grande | `s.nota(cab, txt, num, rod)` |
| Cartão de notícia | retângulo `#0C1014` inclinado −2°, "FOR IMMEDIATE RELEASE" mono, título branco, **data sublinhada amarelo** | `s.noticia()` |
| Linha do tempo | eixo fino com marcas, **quadrado laranja `#E99000`** anda até o ano, ano negrito em cima | `s.linha(anos, ...)` |
| Rede / mapa | placa de mapa escura, **rotas amarelas que brilham**, mini-fábricas nos nós, cartões foto+rótulo ligados por fio fino | `s.rede(t, nos, ligas)` (sem mapa: nós livres) |
| Etiqueta | **quadradinho amarelo** + palavra negrito ("■ skill", "■ aerospace"); ou rótulo com fio-guia fino até a peça | `s.etq(txt, ..., guia=)` |
| Grade que enche | malha de células (1 célula = X) que se acende; gavetas de arquivo; relógio | `s.grade()` |
| Marca/logotipo | caixa alta espaçada branca ("RE:BUILD") sobre ilustração | `s.marca()` |
| Celular final | mockup de conversa (balão cinza "America doesn't make anything an…") + anexo | `s.chat()` |

## 6. Movimentos e transições (o coração do estilo) — ver `transicoes/`
- **Peça pousa**: escala 1,06 → 1,00 + sobe 26 px + aparece em ~0,45 s (ease-out). É a entrada padrão.
- **Foco**: peça nasce desfocada e grande (1,12) e entra em foco (logotipo, marca).
- **Número conta** de 0 ao valor em ~0,9 s, ease-out; números lado a lado entram com 0,45 s de atraso.
- **Isométrico monta**: corpo cresce de baixo, dentes do telhado nascem um a um (~0,06 s cada).
- **Rotas amarelas** se desenham do ponto A ao B (0,6 s cada) com brilho largo por trás; nós "pipocam" (back-ease).
- **Troca de plano**: (a) **corte seco** (maioria); (b) **chicote vertical** (T05, 30,40–30,50 s): 3 quadros de borrão de movimento, o plano velho sobe e o novo chega de baixo; (c) **desfoque-zoom** (raro).
- **Legenda troca sozinha** com peças paradas (T01): o texto é o relógio do vídeo.

## 7. Cor, luz e textura (medido)
| Papel | Hex |
|---|---|
| Escuro (fundo) | `#080402` / `#0E0A06`; brilho central quente `#1B140D` |
| Treliça e piso | linhas `rgba(214,170,110,.13)` (bege quente, finas) |
| Creme (fundo) | `#FDFCF7` / `#FCFBF4`; grade 54 px `rgba(30,30,20,.045)`; margens verticais a 4 % e marcas de corte nos cantos |
| Amarelo industrial | `#C8A141` (medido nos painéis) · `#E2B33A` (destaque) |
| Laranja marcador | `#E99000` |
| Azul seleção | `#3F70CB` (traço) · `#5B8DEF` (alça) |
| Texto | branco `#FFFAF8`, preto `#000109`; cinza no escuro `#6C6765`, no creme `#9A9A9E` |
| Papel de citação | `#FDF9EB`, marca-texto `#D2C4A3` sobre o papel |
| Cartão de notícia | `#0C1014` |
Luz média 131/255. Saturação: escuro alta (marrom quente), creme quase zero. **Sem grão, sem textura de papel**: render limpo; a riqueza vem das fotos e do isométrico.

## 8. Tipografia (visto)
- Legenda: **sans geométrica-humanista** (tipo Google Sans/Inter), ~70 px a 1080, peso 500 cinza × 700 claro. Nós: **Inter**.
- Números: mesma sans, peso 800, ~92 px; rótulo 28 px cinza.
- Notas e cabeçalhos de comunicado: **mono** (JetBrains Mono), caixa alta, espaçamento 0,18 em.
- Logotipo: sans 700 caixa alta, espaçamento 0,12 em.

## 9. Legenda (visto; o script mediu outra faixa, ignore `legenda.json` y)
- **Topo, centro y ≈ 18 %** (345 px em 1920), centralizada, 1–2 linhas de até ~20 caracteres, sem caixa de fundo (passa por cima da treliça).
- **Karaokê** (T03): a palavra **falada agora** fica negrito claro; as já ditas voltam a **cinza peso 500**; as futuras não aparecem (o espaço já está reservado: a linha não pula).
- Ficam negrito depois de ditas: palavra com caixa, números, destaques e a última palavra de conteúdo da frase.
- **Caixa de seleção azul em ~1 de cada 2 frases**, na palavra-chave (nome, número, verbo forte). Troca de grupo a cada ~1,3 s.

## 10. Som (medido, **não ouvido**)
- Só voz, masculina, ritmo de documentário rápido (202 ppm), sem trilha (pausas < −45 dB) e sem whoosh nas trocas (silêncio nos cortes de 7,27 s e 30,43 s).
- Abertura dos 3 s: voz no 1º quadro (−16,4 dB), sem efeito.
- Nós: voz Well, **sem trilha** por padrão (`isometrico.py voz` tira); no máx. 8 SFX leves (boom no gancho, whoosh baixo no chicote, tick nos números, click no seguir).

## 11. Roteiro visual cena a cena (tempo · fundo · visual · fala)
| Tempo | Fundo | Visual | Fala (resumo) |
|---|---|---|---|
| 0,0–4,3 | escuro | silhueta sobre pilha de caixas de papelão; empurrão; caixa azul em "Amazon's" | o homem que comandava a Amazon saiu para construir fábricas |
| 4,3–7,3 | escuro | silhueta sobre pilha de dinheiro, notas voando | e investidores deram US$ 2,1 bi? |
| 7,3–13,2 | creme | silhueta branca em relevo; foto impressa sobre gravura antiga; "■ skill" | por que sair da Amazon? porque o país esqueceu como fazer |
| 13,2–17,8 | escuro | **silhueta treme → vira foto** (13,67 s); logotipo isométrico RE:BUILD; crachá + endereço + mapa do estado | o nome dele é…, a empresa se chama… |
| 17,8–22,9 | escuro | crachá + **citação com marca-texto**; fonte TechCrunch | "a desindustrialização é falha econômica e risco" |
| 22,9–30,4 | creme | foto de terreno vazio; foto de fábrica com selo; fábrica isométrica + selo "2020" | não começa do zero: compra fábricas que já funcionam |
| 30,4–40,4 | escuro (chicote) | placa de mapa; **rede de rotas amarelas** com cartões foto+rótulo; **3 números que contam**; grade "1 célula = 10 mil pés²" | hoje: 2.100+ pessoas, 450+ engenheiros, 2,4 mi pés² |
| 40,4–50,6 | creme | mapa claro com ponto; foto do galpão + régua amarela "175.000"; drone escuro; ficha técnica com selos | imagine uma delas: baterias para drones militares |
| 50,6–58,1 | escuro | fábrica com 2 etiquetas-guia; robô em traço + nota com fita "150.000+"; foto + "■ aerospace" | funciona de 2 jeitos |
| 58,1–72,6 | creme | silhueta de picape → foto; ficha com preço e rótulos-guia; **linha do tempo 2022**; fotos com "US$ 1,4 bi+" que contam | a Slate nasceu daí e já levantou US$ 1,4 bi |
| 72,6–78,1 | escuro | cidade (Shenzhen); desenho técnico de relógio sobre foto | a resposta americana a Shenzhen |
| 78,1–93,6 | creme | **cartão de notícia** + logos dos investidores; contador "$2.1B"; mapa do estado; "3x"; relógio + grade de gavetas; corredor de arquivos até "próxima década" | US$ 2,1 bi, triplica a fábrica, 150 empregos, dezenas de milhares |
| 93,6–100,7 | escuro | esteira de caixas; crachá em papel; **celular com mensagem** e a fábrica anexada | quem vende quase tudo online quer que o país fabrique · manda pra quem diz que o país não fabrica mais |

**Estrutura:** gancho-paradoxo com número (0–7 s) → pergunta "por quê?" (7–13 s) → quem é + citação (13–23 s) → como faz + prova em números (23–50 s) → 2 modos + caso concreto (50–72 s) → dinheiro novo e futuro (72–93 s) → **virada final que fecha o gancho** + pedido de envio (93–100 s).

## 12. Como recriar no nosso pipeline (Remotion)
1. `python 00-Sistema/01-Bin/isometrico.py novo <slug>` → escreva `ROTEIRO.md` (padrão 01: falas numeradas, CTA Well no fim).
2. `isometrico.py voz <slug>` (voz Well, ElevenLabs) ou `--gratis` (edge-tts, só teste).
3. Copie `04-Projetos/10-12-2026_psicologia-reversa-ia/montar.py` e troque as peças: 1 plano por frase ou duas, alternando `escuro`/`creme`; gancho com `z=(1, 1.08)`; trocas com `entra="chicote"` em ~1 de 3.
4. `padrao01.py previa <slug>` (mosaico) → `padrao01.py entrega <slug>` (render + ritmo + envio ao Hermes se houver LEGENDA.md).
5. `python -I 00-Sistema/01-Bin/dissecar.py conferir <nosso.mp4> 02-Referencias/02-Catalogo/09-Poster-Editorial/103_editorial-isometrico-selecao`.
**Lições do vídeo teste (151, 10/12/2026, `conferir` tudo ✅ só na 5ª versão):**
- **1 plano a cada ~2–2,5 s** (15 planos em 30 s), mas **blocos de luz de ~4 s**: encadeie 2 planos do mesmo fundo (corte seco entre eles) antes de virar escuro↔creme. Só alternar a cada plano derruba `cena_media_s`.
- **Gancho em 3 planos** (escuro → creme → escuro por chicote) nos 3 primeiros s: a ref. corta muito nos 8 s iniciais (`ritmo.py` gancho ✅ 19× a média).
- Peças **viajam ao entrar** (`entra="sobe"|"esq"|"dir"`, `pousa` amplo): com peças só "aparecendo", `mov_medio` fica em 0,35 (ref. 0,82; mínimo 0,49).
- `s.duracao_total(30.0)` fecha a duração pedida (estica a última cena, idempotente).
- Nada abaixo de y ≈ 1650 (interface do Instagram); legenda já fica no topo.
Componente: `01-Ferramentas/27-Remotion/src/isometrico/VideoIsometrico.tsx` (fundos, Iso SVG, peças, Selecao, Legenda karaokê).

### Como adaptar a qualquer tema
O esqueleto não muda (gancho-paradoxo → quem/o quê → como → prova em números → virada que fecha o gancho → CTA). Troque só **as peças isométricas e a foto**:
| Tema | Isométrico | Fotos/peças | Exemplo de gancho |
|---|---|---|---|
| **Tecnologia** | `servidor` (data center, IA), `predio` (big tech) | silhueta do fundador → foto; `noticia` do lançamento; `rede` de data centers; `num` com usuários/parâmetros | "Essa IA custou US$ 100 milhões e cabe num pendrive." |
| **Negócios** | `fabrica`, `moedas`, `caixa` (produto) | `num` de faturamento que conta; `linha` da fundação; `cit` do CEO com marca-texto; `grade` de lojas/empregos | "Ele vendeu a empresa por R$ 1 e ficou rico." |
| **Consciência** | `escada` (níveis), `caixa` (cérebro em blocos), `predio` (andares da mente) | silhueta (o "eu") que vira foto de quem estudou; `cit` do pesquisador; `linha` de estudos; `etq` em cada nível | "Seu cérebro decide 7 segundos antes de você." |
| **Mentalidade** | `escada` com degrau amarelo, `moedas` (juros compostos) | `grade` de dias que enche (hábitos); `num` 1 % ao dia = 37x; `nota` com fita "O DESAFIO"; `chat` no fim | "1 % melhor por dia vira 37 vezes em um ano." |

## 13. Checklist de conferência (rodar no nosso vídeo antes de mostrar)
- [ ] Alterna escuro/creme (≥ 1 de cada a cada 10 s); nenhum plano > 6 s sem peça nova (o `isometrico.py` avisa > 3,2 s).
- [ ] Câmera parada fora do gancho; gancho com empurrão lento; trocas por corte seco/chicote.
- [ ] Legenda no topo (y ≈ 18 %), karaokê, caixa azul em ~1 de 2 frases, nunca 2 caixas na mesma frase.
- [ ] Cada número falado aparece como `num`/`nota`/`linha` e **conta**; fonte de cada dado em `fonte=` (cinza, embaixo).
- [ ] Pelo menos 1 isométrico, 1 foto impressa e 1 silhueta→foto ou crachá no vídeo.
- [ ] Amarelo só em destaque (painéis, rotas, etiqueta); azul só na seleção; laranja só no marcador da linha do tempo.
- [ ] Sem trilha (ou volume ≤ 0,03); ≤ 8 SFX.
- [ ] Final fecha o gancho (pergunta/virada) antes do CTA Well.
- [ ] `dissecar.py conferir` sem ⚠️.

## 14. Objetos 3D — desenhar QUALQUER objeto no visual da ref. (refino de 10/12/2026)
**Visual medido (recortes 1:1 de 57,9 s, 27,6 s, 47,8 s):** render de estúdio limpo, não desenho: paredes brancas foscas
(`#F2F0EA`), ardósia (`#2B2D31`), amarelo industrial (`#E5B23A`, vidro aceso `#F2C14E`), papelão (`#C99F69`), metal fosco.
Luz de ambiente suave + 1 luz-chave alta à esquerda da câmera; **sem contorno preto**; sombra de contato macia para trás/direita.
Câmera elevada ~30°, girada ~35°, quase ortográfica (FOV 16°). Detalhes pequenos dão a escala: caixilhos escuros nas
janelas amarelas, exaustores redondos, frades amarelos, portão de doca, rampa. 1 cor de acento por objeto.
**Motor:** `01-Ferramentas/27-Remotion/src/isometrico/Cena3D.tsx` (three.js, já instalado; sem download).
`s.iso("<receita>", t, x, y, w, h=..., monta=.9, vaz=12, az=35, el=30, args={...})` no montar.py.
- **32 receitas prontas** (`receitas3d.ts`): fabrica, servidor, caixa, pilha_caixas, dinheiro, moedas, predio, casa,
  celular, notebook, monitor, cerebro, engrenagem, chave, martelo, lampada, cadeado, documento, drone, picape, caminhao,
  robo, escada, globo, relogio, bateria, chip, trofeu, foguete, livros, maleta, alvo, pino, placa_mapa.
  Folha de amostra: `objetos3d.jpg` (nesta pasta).
- **Objeto que não existe:** escreva uma receita = lista de peças. Peças: `caixa` (t=[l,a,p], raio=canto),
  `cilindro` (t=[r,a] ou [rTopo,rBase,a]), `cone`, `esfera`, `toro` (arco°), `extrude` (perfil 2D pts + furos + prof),
  `torno` (perfil [raio,altura] girado: lâmpada, troféu, garrafa, foguete), `tubo` (curva 3D: cabo, mangueira),
  `placa` (texto). `rep` repete (grade de janelas, teclas, cédulas). `m` = material da paleta `MAT` (branco, ardosia,
  amarelo, luz, papelao, metal, aco, ouro, vidro, tela, madeira, borracha…). Regra: blocos simples + 1 acento + 2–3 detalhes de escala.
  Também dá para passar `receita={"pecas":[...]}` direto no montar.py, sem mexer no código.
- **Modelo pronto (.glb CC0)**: `modelo="arquivo.glb"` em `assets/modelos3d/` do projeto; o motor troca o material para
  argila/branco da ref. (fontes CC0: Kenney, Poly Pizza, Quaternius). Só quando a receita não der conta.
- **Montagem (medida 27,06→27,6 s):** paredes SOBEM do chão, telhado CAI em peças escalonadas da esquerda para a direita,
  detalhes CRESCEM por último; tudo em ~0,6–0,9 s (`monta`). `anim` por peça: sobe | cai | cresce | nada; `ordem` = quando.
- Câmera do objeto: `vaz` gira devagar (graus/s), `flutua` respira; no escuro a sombra some e fica o brilho do piso.

## 15. Transições e entradas — tempos medidos quadro a quadro (refino de 10/12/2026)
| Momento da ref. | O que acontece | Tempo |
|---|---|---|
| 6,97→7,10 s | peça do plano velho **cai** para fora com borrão vertical | 3–4 quadros (0,1–0,25 s) |
| 7,17→7,37 s | fundo escuro **funde** no creme (passa por cinza) | 6 quadros (0,2 s) |
| 22,70→22,83 s | plano novo **sobe ~80 px** com desfoque e assenta | 0,3–0,35 s |
| 13,10→13,23 s | foto entra da direita girada, assenta e passa a tremer | 4 quadros + treme |
| 26,40→26,53 s | foto empurra a outra para fora (direita→esquerda) | 2–4 quadros |
| 27,06→27,60 s | foto vira chão da fábrica, que se monta em volta | 0,55 s |
| 47,73→48,07 s | ficha sobe de baixo com borrão; objeto cai de cima | 0,3 s |
| 57,50→58,03 s | câmera começa colada no portão e **recua** até a fábrica inteira | 0,5 s ease-out |
| 80,60→81,53 s | placar vira dígito a dígito (flip) | 0,15 s por dígito |
No código: `entra="chicote"` = peças velhas caem 0,22 s + fundo funde 0,32 s + plano novo sobe 80 px em 0,35 s;
entradas `sobe/desce/esq/dir` = 0,55 s ease-out forte com borrão no início; `ate=` faz a peça cair para fora (0,28 s).
**Erro do 1º teste:** chicote de 0,13 s com o quadro inteiro voando 700 px ficou rápido demais e não é o da ref.

## 16. Visual "quadro" (fundo do PADRÃO 01) e duplicar em 1 comando (10/12/2026, pedido do dono)
- `isometrico.py duplicar <slug> <slug_novo> --visual quadro --entrega` = copia o vídeo (mesmo áudio/legendas/montar.py,
  sem gastar voz), troca o visual, renderiza e manda ao Hermes. Sem `--visual` = cópia no visual escuro/creme. `--sem-enviar` segura o app.
- No visual quadro (`roteiro.json` → `"visual": "quadro"`): fundo = quadro branco filmado do padrão 01 (`assets/fotos/quadro.jpg`),
  legenda-cartão embaixo (barra azul, palavra-chave azul), peças sobem 170 px; troca de plano = CÂMERA DESLIZA 1080 px pelo
  quadro (0,9 s in-out, o fundo anda menos = paralaxe), sem corte/chicote; peças chegam suaves (0,7 s: sobe 40 px + aparece);
  **nada treme** (treme/flutua/giro desligados); 3D com contorno de caneta (casco invertido + arestas) e branco um tom abaixo.
- Dono reprovou (10/12): tremida dos objetos e transição rápida. Não religar `treme` nem `chicote` no visual quadro.

## 17. Objetos 3D dentro do PADRÃO 01 (q.obj) — 11/12/2026, pedido do dono
Objetivo: o vídeo do padrão 01 (quadro filmado, fio que chega e vira seta, câmera contínua com ponte, revela) usa objetos 3D de verdade no lugar de desenho chapado.
- **Uso:** `q.obj("<receita>", t, x, y, w, tema=True, args={...}, monta=1.0, az=35, el=30, zoom=1.35)`. `tema=True` faz o fio vermelho chegar nele e virar seta. Item `obj3d` no `VideoQuadro.tsx` (contorno de traço ligado, sem flutuar, sem tremer).
- **Receitas (52):** pessoa, multidao, carro, moto, picape, caminhao, drone, foguete, casa, predio, fabrica, usina, tokamak, servidor, pc, notebook, monitor, celular, chip, ia, robo, cerebro, cabeca (mente com cérebro), olho, virus, bacteria, pilula, dna, atomo, nuvem, globo, cavalo, quadro_negro (`args={"txt": "2 + 3 = ?"}`), documento, livros, maleta, dinheiro, moedas, cadeado, chave, martelo, engrenagem, lampada, relogio, bateria, trofeu, alvo, pino, placa_mapa, escada, caixa, pilha_caixas. Folhas: `objetos3d.jpg` e `objetos3d-2.jpg`.
- **Objeto que falta:** acrescente em `receitas3d.ts` (peças `caixa|cilindro|cone|esfera|toro|extrude|torno|tubo|placa`, `rep` para grade, `rad` para coroa radial; helper `pessoaPecas`). Confira numa folha antes de usar no vídeo.
- **Regra do dono:** cada objeto aparece UMA vez por vídeo e não repete os do vídeo anterior (confira o montar.py do último vídeo).
- **Limite:** ≤ 10 objetos 3D por vídeo (cada um abre um contexto WebGL).
- **Modelos prontos:** `04-Projetos/10-12-2026_psicologia-reversa-01/montar.py` (refazer de vídeo com áudio existente) e `04-Projetos/10-12-2026_clever-hans/montar.py` (vídeo novo de 40 s).
- **Fluxo replicável (vídeo novo):** `padrao01.py novo <slug>` → ROTEIRO.md → `padrao01.py voz <slug>` → copiar um dos montar.py acima e trocar falas/âncoras/objetos → `padrao01.py previa <slug>` (ver `_MOSAICO.jpg`) → `padrao01.py entrega <slug>`.
- **Refazer vídeo antigo no padrão 01 com o mesmo áudio:** `isometrico.py duplicar <slug> <novo>`, trocar `composicao` para `"Quadro"` no roteiro.json (tirar `planos`), escrever o montar.py do padrão 01 e rodar `padrao01.py previa/entrega` (reaproveita a voz, 0 crédito).
- **Memes:** conferir o sprite antes de usar (sem texto em inglês, sem personagem de marca).

## 18. Objetos 3D com forma do Blender (10/12/2026, pedido do dono: "3D profissional, rápido")
**Por quê:** os objetos montados com primitivos do three.js tinham cara de brinquedo; luz e AO não resolviam (o limite era a forma).
Make-It-3D (GitHub) não roda na GTX 750 (exige GPU de servidor). Cycles = 74 s/objeto e EEVEE trava na GTX 750: descartados.
**Como funciona (automático, nada muda no montar.py):** o `salvar()` do `isometrico.py` (`s.iso`) e do `quadro.py` (`q.obj`) chama
`00-Sistema/01-Bin/obj3d.py`, que lê a receita do `receitas3d.ts` (via `01-Ferramentas/27-Remotion/receitas_json.mjs`), manda o Blender
construir a forma com chanfro (`00-Sistema/01-Bin/blender3d.py`, tradutor peça a peça) e grava `00-Sistema/07-Cache/07-Obj3D/<hash>.glb`.
O vídeo continua renderizado pelo three.js (Cena3D, prop `glb`), com a mesma paleta, montagem peça a peça e contorno do padrão 01.
- **Velocidade:** 52 receitas em ~12 s no Blender (1 processo só); depois cache = 0 s. Render do vídeo igual ao de antes.
- **Feitos à mão (mais detalhe):** caixa, cadeado, celular, casa, lampada, engrenagem (`o_<nome>` em `blender3d.py`; só sem `args`).
- **Objeto novo:** continua sendo receita em `receitas3d.ts` (o tradutor já converte) ou função `o_<nome>` no `blender3d.py` + nome em `MANUAL` do `obj3d.py`.
- **Desligar num item:** `glb=False`. Sem Blender instalado: volta às peças do three.js sozinho (instalar: `winget install BlenderFoundation.Blender.LTS.4.5`).
- **Pré-aquecer o cache:** `python 00-Sistema/01-Bin/obj3d.py todas`. Folha das 52: `objetos3d-blender.jpg`.
