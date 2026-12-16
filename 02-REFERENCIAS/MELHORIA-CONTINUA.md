# Melhoria contínua: registro das auditorias

Como usar: skill `melhoria-continua` (rodar no fim de cada vídeo). Medição: `python 00-SISTEMA/bin/auditar.py`.
Este arquivo guarda **o que aprendemos**, e não o log bruto. Cada achado vira código ou regra numa skill; aqui fica só o registro e o status.

## Regras de ouro (vindas das auditorias; valem para todo vídeo)
1. **1 vídeo = 1 sessão.** Ao entregar o final, a próxima pauta começa numa sessão nova, porque o custo maior é reler o contexto acumulado.
2. **Opus orquestra e Sonnet produz.** Depois do roteiro aprovado, o agente `produtor` roda `rapido`/`previa`/`entrega`; a sessão principal só olha os mosaicos e conversa com o usuário.
3. **Voz se testa antes de gerar.** Nomes próprios, siglas, inglês e @ vão numa frase curta (`eleven.py teste`, ~50 créditos) antes do vídeo todo (~1.800).
4. **`ouvir` antes da prévia** (já roda no `rapido`). Erro de pronúncia se corrige com `pronuncia`, que só cobra a cena e as vizinhas.
5. **Nunca `cat` de arquivo grande** (skills, `.tsx`, `produzir.py`). Use `grep -n` e depois o trecho.
6. **Ajuste na `previa` (15 s), nunca no render.** A `entrega` roda uma vez, em segundo plano, depois do mosaico aprovado.
7. **Cada número e rótulo da tela confere com a `PESQUISA.md`** antes da prévia, e não depois do final.
8. **Recorte 16:9 → 9:16 com texto** (logo, data, legenda do trailer) usa letterbox com fundo desfocado, não corte. Confira num mosaico de clipes antes de montar.
9. **"Você já tem roteiro?" é a 1ª pergunta.** Roteiro do usuário = sem roteirista e sem revisor.
10. **Compor antes de criar.** Designer só se nenhum bloco do cardápio (`templates/traco_blocos.md`) serve; máx. 1 bloco novo por vídeo.
11. **Montagem por código** (`produzir.py montar`), pronúncia por `eleven.py pronuncia`, sincronia pelos tempos da ElevenLabs. Proibido Whisper medium/large.
12. **Revisor agente só no roteiro do roteirista.** Prévia e final: CHECAGEM + 1 mosaico olhado pela sessão principal.
13. **Padrão 01 = skill `quadro` + `padrao01.py`.** Não reler código do estilo.
14. **Código pelo Write, nunca em heredoc grande** (quebrou 2 vezes em 29/11).

## Métricas por sessão
"Contexto médio" é quanto cada chamada relê. "Custo ref." é o preço de tabela da API, só para comparar sessões.

| Data | Sessão | Entrega | Duração | Chamadas (princ./sub) | Contexto médio princ. | Custo ref. | Créditos ElevenLabs |
|---|---|---|---|---|---|---|---|
| 10–11/11 | bd97bbbd | montagem do sistema + 3 vídeos + carrosséis | 41 h | 604 / 223 | 235k (opus) | ~US$ 105 | — |
| 14/11 | 338bac92 | GTA 6 Leonida (97,8 s, estilo novo) | 4,1 h | 108 / 49 | 176k (opus) | ~US$ 20 (princ. 12,9 + designer 7,3) | 3.919 → 196 (−3.723) |
| 17–18/11 | 32a53421 | vídeos 14 (126 s) e 15 (120 s), Traço | 149 min | 80 / 178 | 138k (opus) | ~US$ 23 (opus sub 11,3 + princ. 7,4 + sonnet 4,6) | 117.993 → 115.471 (−2.522) |
| 05/12 | 480c3f14 | vídeo 80 ps5-usado (62 s) + carrossel 6 pág. | 48 min | 71 / 57 | 165k (opus) | ~US$ 10,8 (opus 7,8 + sonnet 2,9) | saldo 71.463 |
| 05/12 | 480c3f14 | vídeo 83 muse-55-coisas (66 s, fio fino) a partir de carrossel do Instagram | 30 min | – | (opus) | voz ~2.800 créditos | saldo 68.647 |

## Auditoria 18/11/2026: vídeos 14–15 (sessão 32a53421)
| # | Sintoma | Causa | Ação | Status |
|---|---|---|---|---|
| 1 | Produtor 24 min no vídeo 15 | rodou Whisper medium por conta própria para medir sincronia | regra 11; produtor.md proíbe medium | ✅ regra |
| 2 | Designer Opus 2× (~US$ 5, 18 min) | cada vídeo inventava blocos | regra 10 + cardápio gerado por código | ✅ regra + código |
| 3 | Produtor 128–156k tok, gen.py descartável | roteiro.json montado à mão, lendo .tsx de 146 KB | `produzir.py montar` + `cardapio` | ✅ código (testado no vídeo 15: 100% igual) |
| 4 | Roteirista + revisor descartados (~US$ 3) | usuário reescreveu o roteiro | regra 9 | ✅ regra |
| 5 | Revisor Opus frio na prévia (90k) | revisão redundante com CHECAGEM + mosaico | regra 12 | ✅ regra |
| 6 | Teste de pronúncia manual (bug do av) | `eleven.py teste` não transcreve | `eleven.py pronuncia` | ✅ código |
| 7 | Contexto principal 138k × 80 | 2 vídeos na mesma sessão | regra 1 + modo lote (fabrica) | ✅ regra |
| 8 | "Tenho" virou "Tem" no vídeo 14 | corte comia a 1ª sílaba | margem de início 0,04 → 0,15 s em `produzir.py` | ✅ código |

## Auditoria 14/11/2026: GTA 6 (sessão 338bac92)

### Onde foi o custo
- **Tokens:** 93% do custo é *releitura de contexto* (18,8 milhões de tokens lidos do cache em 108 chamadas, média de 176 mil por chamada). A sessão principal (Opus) fez a produção sozinha (93 comandos), contra a regra do `CLAUDE.md`.
- **Designer (Opus):** 49 chamadas, ~US$ 7, para criar o estilo Leonida. Isso é investimento único: os próximos vídeos de game reaproveitam o estilo.
- **Créditos:** −3.723 num vídeo só. Metade (~1.800) foi o vídeo inteiro **gerado de novo** ao trocar de modelo (multilingual_v2 → v4).
- **Tempo:** 17 pesquisas web (necessárias para fonte cruzada), recortes de vídeo refeitos e uma rodada extra só para mandar o vídeo ao celular.

### Achados → ação
| # | Sintoma | Causa | Ação | Status |
|---|---|---|---|---|
| 1 | Pronúncia ruim percebida só pelo usuário, depois do final | ninguém conferia o áudio | `produzir.py ouvir` (Whisper compara com o roteiro), automático no `rapido` | ✅ código |
| 2 | Vídeo inteiro regenerado (−1.800 créditos) | o modelo foi decidido depois de gerar | Chris + v4 + pt viraram padrão; regra de testar as palavras difíceis antes | ✅ código + regra 3 |
| 3 | O corte de pausas achava só 1,1 s | o v4 estica o fim das palavras | corte por `silencedetect` no áudio | ✅ código |
| 4 | "créditos insuficientes" com o áudio pago | a conta incluía o cache | `eleven.em_cache()` | ✅ código |
| 5 | `PYTHONIOENCODING=utf-8` repetido em 3 comandos | o terminal cp1252 quebrava no ⚠️ | `produzir.py`, `eleven.py` e `auditar.py` reconfiguram a saída para UTF-8 | ✅ código |
| 6 | Vídeo de 61 MB não chegou ao celular, e a cópia foi feita à mão | limite de 30 MB | `entrega` gera `cache/celular/*-celular.mp4` sozinho | ✅ código |
| 7 | CHECAGEM "VER" num vídeo longo de propósito | limite fixo de 90 s | campo `duracaoMax` no roteiro | ✅ código |
| 8 | A voz ia ser trocada sem querer em todo roteiro novo | o modelo de roteiro trazia o edge-tts | `templates/roteiro.json` sem `voz`: o padrão vem do código | ✅ código |
| 9 | Recortes `gta_data`/`gta_carro` refeitos | o corte 9:16 cortou o texto do trailer | regra 8 (letterbox desfocado) | ✅ regra |
| 10 | Rótulo "COM MARKETING" errado no GTA 6 | o rótulo não foi conferido contra a pesquisa | regra 7 | ✅ regra |
| 11 | Produção feita pelo Opus, com contexto médio de 176k | não houve delegação | regras 1 e 2; agente `produtor` ganhou os passos de voz | ✅ regra |
| 12 | `cat` da skill `reel` inteira (16 mil caracteres) | releitura de arquivo já carregado | regra 5 | ✅ regra |
| 13 | ffmpeg `drawtext` falhou com o caminho da fonte no Windows | os dois-pontos do `E:` | copiar a fonte para o scratchpad como `f.ttf` e usar caminho relativo | ✅ registrado em `AUTOMACAO.md` §6 |
| 14 | Post 04 de referência era foto, e houve tentativa de baixar como vídeo | o tipo não foi conferido | o garimpeiro confere o tipo do post (foto/carrossel/vídeo) antes de baixar | ✅ regra no agente `garimpeiro` |
| 15 | "Vice City" e "Recorde" ainda com sotaque ("@well.free" resolvido em 16/11: `arrôba uéu ponto frii`, voz Well) | sem crédito para testar | testar os candidatos em 01/12 (`assets/voz/pronuncia.json` → `_a_testar`) | 🟡 pendente (crédito) |

## Lições 16/11/2026: hermes-app (gravação do app X-GO e estilo Traco)



**1. Gravação de tela por adb.** `uiautomator dump` falha ("could not get idle state") com animação contínua. Navegue por print + coordenadas. Nunca toque às cegas (um toque caiu em "Falar com o agente"). No Git Bash use `MSYS_NO_PATHCONV=1`, senão `/sdcard` vira caminho do Windows. adb: `D:\PROJETOS\1- Projetos\3- Agentes\Agentes\01- X-GO - Hermes\apps\xgo-mobile\.work\sdk\platform-tools\adb.exe`. Status: ✅ regra.



**2. Estilo novo `Traco`.** Criado a partir da ref. (fundo branco, traço preto). Prévia de ~2,6 min. Status: ✅ código em `01-FERRAMENTAS/Remotion/src/traco/`.

## Vídeo 16 (18/11/2026, fábrica de Reels) — 1º com `montar`
- Fluxo: analista (DNA ref. 79) → designer (serifa, `negativo`, `terreno`) → **sessão principal rodou montar/rapido/entrega direto (sem produtor)** → 49 s, CHECAGEM OK, ~500 créditos.
- `montar`: cabeçalho `destaques`/`pronuncia` agora aceita JSON (antes só `a,b` e `a=b;c=d`) | ✅ código
- `entrega` quebrava (`pastas` sombreado em `video_final`, vindo da troca de datas) | ✅ código
- Whisper escreve "Cloud" para qualquer grafia de Claude: não use o OUVIR para julgar esse nome | ✅ regra (pronuncia.json)
- Imagens do `_FRAMES` do catálogo são de terceiros: nunca na tela; para "mostrar estilos" use quadros dos NOSSOS vídeos (`06-VIDEOS-PRONTOS`) | ✅ regra

## Vídeo 17 (18/11/2026, 1 vira 10) — paleta mono + forja
- Designer e roteirista em PARALELO (arquivos diferentes) + voz gerada antes do visual ficar pronto → ganho de ~8 min. | ✅ regra (fabrica: paralelize quando não há arquivo em comum)
- Roteiro em 69 s com tempo 1.25 → `tempo: 1.33` (grátis) = 64,9 s. Regra: 230 palavras ≈ 65 s no 1.33; alvo 60 s ≈ 210 palavras. | ✅ regra
- "Hermes" no meio da frase saiu "Wernes" → `Érmes` no pronuncia.json. | ✅
- Forja deixa alguns quadros quase vazios no _FINAL (bloco ainda desenhando). Se o usuário reclamar de tela vazia: adiantar âncoras ou reduzir antecedência da forja. | 🟡 observar

## Vídeo 18 (18/11/2026, Paint Inspector Pro) — gravação do celular via adb
- `adb` do PC: `C:\Program Files (x86)\Iriun Webcam\adb.exe` (celular Samsung, depuração USB). Script modelo: `00-SISTEMA/bin/gravar_celular.sh` (confere o app em foco antes de cada toque, pausa se entrar ligação, NUNCA usa "voltar", volta ao topo pela aba Início).
- 1ª tentativa errada: o "voltar" saiu do app e os toques caíram no Telefone (risco de ligação/contato). Regra: nunca "voltar" no app; checar `mCurrentFocus` antes de cada toque. | ✅ regra + código
- Git Bash: `MSYS_NO_PATHCONV=1` para `/sdcard`; destino do `adb pull` em caminho Windows (`E:/...`); PNG/MP4 binário nunca por redirecionamento do PowerShell. | ✅
- Flutter não expõe árvore de acessibilidade (uiautomator vazio): navegar por coordenadas (1440×3120) lidas de screenshots reduzidos. | ✅ nota
- Celular: `tam` do bloco `celular` = ALTURA da moldura (860–880 deixa nítido sem cobrir); `numero`/`selos` abaixo do celular em y≈1330, tamanho 120; clipes de tela têm ~2 s de espera no início: usar `inicio` por cena. | ✅ regra
- `fonteAcento: industrial` (Barlow Condensed itálica) para temas técnicos; padrão segue serifa. Áudio: limpeza leve com `agate` (sem desalinhar) quando o usuário pede tirar sons fracos; sem ouvido, pedir segundos exatos. | ✅

## 23/11/2026 · lote 80–98 (19 refs)
- Retrabalho achado: transcrição/quadros densos/limpeza do lote eram manuais e o faster-whisper quebrava com o PyAV 19 (arquivo). **Corrigido em código:** `catalogar.py salvar` agora roda `detalhar` (áudio como array) e `fechar` apaga o lote com trava de DNA.md. DNA escrito por `analista` em 3 lotes (5–7 pastas) sem reabrir vídeo.

## 29/11/2026 · empresa-de-uma-pessoa (estilo Pincel novo) · 26 min, 0 erros, ~US$ 5 em preço de API
- Mosaico padrão (quadro a 70% da cena) esconde tela vazia no começo: conferir também quadros a 35% (a cena 9 ficou ~2 s só com texto de fonte e legenda no final). Pendente: `previa` gerar os dois.
- `produzir.py` regrava o `roteiro.json` com outra formatação: editar via `json.load/dump`, nunca por troca de texto.
- "CEOs" soa "seios" e "A IA" soa "aí" na voz Well: escrever "chefes de tecnologia" e "inteligência artificial".
- Pendente para acelerar: cache dos PNGs do Pincel compartilhado entre vídeos (hoje cada projeto assa os seus, ~4,5 s por desenho).

## 29/11/2026 · empresa-briefing (estilo Quadro, opuscar 87) · aprovado
- Comando gigante no Bash (heredoc com .tsx inteiro) quebrou e nada foi gravado: arquivo grande sempre pelo Write.
- Textos cortados na borda e sobrepostos só apareceram no mosaico (3 rodadas de prévia). Na célula de 1060 px, letra de marcador ocupa ~0,55 × tamanho por caractere: calcular antes.
- Recorte: modelo isnet local em `00-SISTEMA/assets/modelos/recorte/`; fotos do Wikimedia Commons pedem crédito (`creditos-fotos.json`). Baixar só o que foi combinado com o usuário.
- Render 68 s de vídeo: ~5 min com 4 abas.

## 29/11/2026 · simulacao (padrão 01)
- Comando gigante no Bash quebrou DE NOVO (mesma causa do vídeo 26): código sempre pelo Write. Virou base pronta: `bin/quadro.py` (âncora por palavra, aviso de texto largo) e `bin/previa_em.py`.
- `montar.py && previa`: encadear com `&&`, senão a prévia roda em cima de erro (24 quadros pretos, ~2 min perdidos).

## 29/11/2026 · sessão f9d9986c: vídeos 26 a 30 (5 vídeos, 183 min, ~US$ 28 de referência, 3.853 créditos)
- Custo: 98 chamadas com contexto médio de 388 mil tokens. Causa: 5 vídeos na mesma sessão. Ação: 1 vídeo = 1 sessão | 🟡 depende de abrir sessão nova
- Prévia refeita 2 a 3 vezes por texto coberto ou cortado → `quadro.py` avisa antes (`cobre texto`, `sai da célula`) | ✅ código (pouco ruído em 2 vídeos)
- Render do padrão 01: 120 quadros 25,0 → 20,7 s (4 abas, 1 medição cada): traço em cache, linha fora da tela cortada, sombras gigantes fora | ✅ código. Efeitos num arquivo só: em wav sem ganho, em `sfx.flac` (0,1 MB) 15,0 s (1 medição); vídeo inteiro não medido
- 4 × 6 abas: 20,7 × 19,2–20,2 s (diferença dentro do ruído); padrão segue 4
- NVENC da GTX 750 falhou no ffmpeg atual (nenhum pacote) | ❌ não usar
- Busca de fotos por Commons dava 429 e resultado fraco → Openverse (`fotos.py`) | ✅
- `padrao01.py voz/previa/entrega` ainda não rodou num vídeo novo de ponta a ponta (só `novo` e `tempos` testados) | 🟡 conferir no próximo
- Skill fluxo-trabalho não era usada (ficava fora de `.claude/skills/`) → versão enxuta em `.claude/skills/fluxo-trabalho/` + aviso de início de sessão. Meta do próximo vídeo: ~US$ 2–3 de referência (palpite, medir com `auditar.py`) | 🟡 conferir
- 29/11: Mixkit NÃO é todo livre: dos 45 clipes testados para memes, 26 foram recusados por não ter a licença livre (3 conferidos: Restricted). `memes.py` recusa; `stock.py pegar` ainda não confere (e vídeos antigos podem ter clipe restrito) | 🟡 pendente
- Wikimedia dá 429 com pedidos seguidos: 25 s entre downloads | ✅ regra em `memes.py`
- 29/11 jogo-mundo: 1 h+ (gravação do jogo ~40 min, render 892 s). Causa: ensaio clipe a clipe em 1080x1920 e fundo em vídeo (1 a 5 OffthreadVideo por quadro). Regra: ensaiar ângulos com fotos (4 por vez, 720 px) e só então gravar; prévia limitada a 4 quadros por vez no motor.mjs.

## Auditoria geral de 29/11/2026 (tamanho, velocidade, economia)
**Medições** (mesma máquina, 240 quadros do jogo-mundo com fundo em vídeo; trecho 1 / trecho 2):
| Configuração | Tempo |
|---|---|
| Antes (OffthreadVideo, 1080p) | 49,9 e 51,8 s / 36,0 s |
| `@remotion/media` (WebCodecs) | 41,9 e 42,2 s |
| `@remotion/media` + fundo 720p | 33,0 s / 31,6 s no trecho 2 (só os fundos escuros em 720p) |
| 6 abas em vez de 4 | 48,3 s (pior); 3 abas: 40,0 s (empate) |
| x264 ultrafast / NVENC (`MOTOR_HW=1`) | 40,4 / 39,8 s: codificar não é o gargalo; não adotado |
| GL swangle | 172,7 s (pior); angle-egl: 34,9 s (empate) |
| Sem nenhum fundo e item (piso do motor) | 18,4 s, dos quais parte é abrir o navegador |

Imagem conferida: diferença média de 1,5 a 2,0 níveis em 255 entre os dois decodificadores.
**Cópia de mídia** virou link físico (`_liga` no produzir.py, `liga` no motor.mjs): a prévia de 450 MB de clipes copiava tudo duas vezes; agora a preparação leva 0,4 s.
**Prévia**: 4 quadros por vez e limite de 120 s (antes todos juntos, e o extrator estourava o tempo).
**Tempo do vídeo 31 (102 min):** ~40 min ensaiando e gravando o jogo, 15 min de render com menos de 1 GB de RAM livre. Regras: `Jogo.ensaio` antes de gravar; fechar Chrome/ChatGPT no render; erro de comando longo em heredoc custou 1 rodada (use Write).
**Tokens do vídeo 31:** 15,4 M lidos do cache, contexto médio 281 mil por chamada, ~US$ 11,40 (referência de API). Causa: código do jogo lido na sessão principal e uma sessão só para tudo. Regra 9 do fluxo-trabalho criada.
**Não adotado (sem ganho medido ou sem teste):** GPU no encode, mais abas, trocar de motor. Sugestão ao usuário: desligar neste projeto os conectores que o vídeo não usa (Figma, Bigdata, mercado financeiro, Google Drive); a lista deles entra em toda sessão. Ganho não medido.
**Removido:** VozLocal `.venv` e `modelos` (apagados, reinstalação em `01-FERRAMENTAS/VozLocal/LEIA.md`); para a Lixeira: `_probe.mjs`, mp3 de teste, 2 PNG e 1 txt soltos, `PESQUISA-SKILLS-2026-11-16.md`, 7 memórias vencidas. `08-MEMORIA-CLAUDE` sincronizada com a memória atual.
**Fontes:** remotion.dev/docs/performance, /docs/video-vs-offthreadvideo, /docs/hardware-acceleration.
**Regressão pega na conferência:** com `@remotion/media` os cards saíram com faixas pretas (o `objectFit` do estilo é ignorado). Corrigido com recorte manual (`ar`, `py`) no item `clipe`. Regra: trocou decodificador ou motor, olhe o mosaico inteiro antes de adotar. Prévia de 35 quadros: 46 s para 20 s.
**Tamanho:** 10,60 GB e 114.445 arquivos → 5,91 GB e 56.515 arquivos (5,45 GB reais no disco, por causa dos links).
- 29/11 joao-ia (vídeo 32): render 396 s (125 s de vídeo). Unidade D: sumiu no meio e voltou: conferir `ls` do projeto antes de continuar. `recortar.py nome:x0,y0,x1,y1` usa frações de 0 a 1 (pixels dão MemoryError). Impresso com topo acima de y-430 cobre o título.
- 30/11 guerra-dos-agentes (vídeo 34, 182 s, 21 células): `quadro.H = 8650` e `q.C[-1]["z"] = .166` depois de `q.revela` permitem 7 linhas (1 fala por célula). Título com tamanho automático (`min(tam, 940/(.55*letras))`) elimina o aviso "texto largo". Render 324 s. Retrabalho: `python` não estava no PATH (usar `Python312` do usuário), nome do agente da n8n (Nod) veio depois do 1º render: confirmar nomes de produto com busca antes da voz. `fotos.py baixar` para tudo se uma busca veio vazia: conferir a contagem antes. Faxina de `assets/fotos`: nunca apagar `*_s.png` (sombra usada pelo motor); girou um recorte, gire também a sombra.

## 30/11/2026 · varredura do GitHub → instalação
- **Skills novas:** `ig-carousel-planner`, `ig-caption-writer`, `ig-hashtag-strategist`, `ig-hook-extractor` (MIT) e `ad-creative` (MIT, sem evals/assets). Cada `SKILL.md` ganhou nota "Neste projeto" (pt-BR, sem Publora, publicação só por `enviar.py`). Custo fixo: 5 descrições por sessão; corpo só carrega quando usado.
- **Código:** `produzir.py checar` agora faz loudness e `freezedetect` na mesma passada (+0 s; 3,4 s no vídeo 30) e imprime `AVISO TELA PARADA`. Item `conversa` no padrão 01 (`q.conversa`, testado em 3 quadros sobre o vídeo 30; `tsc` limpo).
- **Regra:** gancho em 3 colunas (tela · fala · título) escrito direto na skill `quadro`, para não ler o `hook-system.md` (10 kB) a cada vídeo.
- **Refs só leitura** em `01-FERRAMENTAS/refs-motion/` (10 repos, ~44 MB sem mídia). AGPL (OpenMontage, guizang, pireel) ficou de fora: só estudo pelo README.

## 01/12/2026 · 5 Reels de apps do GitHub (Home Assistant, Frigate, Actual ×2, Jellyfin)
- Lote de 5 numa sessão: vozes em fila no fundo, 1 montar.py modelo reaproveitado, prévia de 7 s cada. Todos 32–36 s, CHECAGEM OK.
- **Render "source image cannot be decoded"**: 1º caso = troquei o meme no montar.py e rodei `entrega` sem `previa` (props velhas). Regra: mudou montar.py → `previa` antes de `entrega`. 2º caso = falha aleatória de imagem com 6 abas; `MOTOR_CONC=3` resolveu.
- Largura real: carimbo ≈ 0,8 × tam por letra; etiqueta ≈ 0,68 × tam. Impresso com `leg` cresce para cima: imagem grande começa em y ≥ −150.
- Dono pediu menos `q.conversa` (repetitivo). Novo `00-SISTEMA/bin/celular.py` (notificação, comentários, chat) com `q.foto`, 2 versões na mesma posição.
- `capturar.mjs` agora abre em pt-BR (Accept-Language + navigator.language): demo do Home Assistant saiu em português.

## 01/12/2026 · modelos por etapa (economia sem perder qualidade)
- Causa medida: 93% do custo é releitura do contexto principal; pesquisa (buscas) e fotos (folhas/recortes) enchiam esse contexto. Ação: agentes `pesquisador` e `fotografo` (Sonnet), garimpo do piloto no `garimpeiro` e `auditar.py`+`limpeza.py` no `zelador` (Haiku). Regras em `fluxo-trabalho` §2, `quadro` passos 2/4/7 | 🟡 medir no próximo vídeo com `auditar.py` (meta US$ 2–3)
- Não adotado ainda: montagem em sessão Sonnet separada (testar 1 vídeo com o ok do dono).

## 03/12/2026 · showreel de estilos (68)
- Novo: composição `Showreel` (`src/showreel/VideoShowreel.tsx`), 8 estilos fiéis (refs 08, 09, 23, 52, 59, 60, opuscar 44 e 70) + grade final com miniaturas vivas (contexto de tempo `TC`). Reaproveita `mostruario/base.tsx`. Prévia boa de primeira; 2 rodadas só de posição (cursor sobre a legenda, mascote sobre card).
- Falha: `enviar.py` parou com "Chave SSH não encontrada": a pasta do Hermes mudou de `3- Agentes/Agentes/01- X-GO - Hermes` para `3- Agentes/01- X-GO - Hermes`. Corrigido só o caminho em `segredos/hermes.json`. Regra: se o envio falhar por chave, procure o arquivo pelo nome (sem abrir) antes de pedir ao dono.

- 03/12/2026 (vídeo 68): tsc travou a prévia por import duplicado (RoteiroS) que outra ferramenta pôs no Root.tsx ao criar o Showreel. Correção: import com alias (`RoteiroS as RoteiroShow`). Regra: novo estilo importa o tipo com alias único. Voz passou de 1:10 na 1ª tentativa (79,6 s com 222 palavras + 12 s de fala): para 1:00–1:10 com fala real, mire ~190 palavras e tempo 1.36.

## 04/12/2026 · legendas sem fontes + resposta por comentário (Hermes)
- Novo: `enviar.py` recusa fontes e créditos na legenda e liga sozinho "comenta X → link no Direct" (`legenda`/`respostas`, AUTOMACAO.md §0.1). 21 legendas locais limpas (créditos em `CREDITOS.md`); 5 legendas da fila trocadas; 10 posts com resposta.
- Falha: chave SSH de novo fora do lugar (`hermes.json` apontava para `E:\`). Corrigido para o cofre em `D:\PROJETOS\2- Credenciais\...`. Regra mantida: procure o arquivo pelo nome antes de pedir ao dono.
- Falha: UnicodeEncodeError na ponte (emoji virava surrogate com `json.dumps` duplo e o SSH sem UTF-8). Correção no código: payload por `repr()` + `PYTHONIOENCODING=utf-8 LC_ALL=C.UTF-8`. Regra: texto com emoji para outro processo vai por `repr`/arquivo UTF-8, nunca JSON com escape duplo.
- Falha: sobrescrevi `08-MEMORIA-CLAUDE/MEMORY.md` com o índice da memória local (são diferentes); restaurado do git na hora. Regra: nesse índice só acrescentar linha, nunca copiar por cima.

## 05/12/2026 · auditoria de velocidade (vídeos 77 e 78, fio contínuo)
- Medido (linha do tempo da sessão): vídeo 77 = ~50 min (criação do mecanismo, pesquisa 13 min, fotos 15 min, 2º render 7 min); vídeo 78 = 25,8 min (ref 1,5 · pesquisa 3,2 · fotos 4,4 · erros 2,5 · escrita ~4 · render + finalização + envio 11,6).
- Render (benchmark 150 quadros, `MOTOR_FRAMES`): piso da captura do Chrome ≈ 8–9 quadros/s nesta CPU, com ou sem itens; concorrência 3/4/6 iguais; x264 ultrafast e NVENC (GTX 750) não ajudam; GL `angle` segue o melhor (swangle 10x pior, egl +30%). Revelação (quadro inteiro visível) cai para ~4 quadros/s: texto ~7 s, etiquetas ~5 s, fio ~4 s, fotos ~4 s por 150 quadros.
- Feito: texto vira bloco simples quando a câmera está longe (z < 0,42) e ele já foi escrito (−3 s/150 quadros na revelação); `quadro.py` imprime **ritmo previsto** no `montar.py` (acertou 6 de 7 trechos mortos do 78, custo 0 s; evita o 2º render); finalização roda checagem e cópia de celular em paralelo; `enviar.py` faz prévia e stories em paralelo (70 s → 38 s) e põe a capa sozinho (quadro fechado, `capa_ms` do roteiro); `padrao01.py entrega` já envia ao Hermes no fim (`--sem-enviar` desliga); `padrao01.py novo` completa pasta criada pelo pesquisador (faltava `quadro.jpg`/`avatar.png`: 2,5 min de erro); `fala.py achar` acha a frase no áudio dublado pt-BR (53 s, antes ~10 min à mão); `ritmo.py` não confunde mais o clipe da fala com o vídeo final.
- Falha: copiei o índice local por cima de `08-MEMORIA-CLAUDE/MEMORY.md` de novo; restaurado do git + só linhas novas. Regra mantida.
- Maior custo de tokens: contexto do Opus com média de 212 mil por chamada (sessão de 6 h, 3 vídeos + sistema). Regra de ouro reforçada: **1 vídeo = 1 sessão** nova; trabalho de sistema em sessão própria.

## 05/12/2026 · vídeo 80 ps5-usado + carrossel (sessão 480c3f14)
- Falha: `entrega` enviou ao Hermes o 1º render com ⚠️ trechos mortos (post 58 a recusar) e o ajuste custou +2 renders (~8 min). Causa: `ritmo.py` rodava em paralelo ao envio e o "ritmo previsto" do `montar.py` não vê câmera lenta (d=1.2) nem gancho fraco. ✅ `padrao01.py entrega` roda o `ritmo.py` antes e não envia com "trechos mortos" (`--enviar-mesmo` força). 🟡 regra na skill `quadro` (sessão lateral não pode editar `.claude/`): cena de fala > 4,5 s leva 1 câmera rápida (d .3–.5, zoom 1.12–1.14) no meio; gancho com 3–4 câmeras curtas em 0–3 s.
- Falha repetida: heredoc com `
` em python quebrou a edição do `montar.py` (2ª vez). Regra mantida: edição só pelo Edit/Write.
- Fotos: Openverse/Wikimedia sem PS5 Slim, caixa de PS5 ou etiqueta utilizáveis; cena saiu com traço/print no lugar.


## 05/12/2026 · vídeo 81 futuro-empregos + carrossel (compilado de post do Instagram)
- Falha: 2º render saiu idêntico ao 1º (~4,5 min perdidos). Causa: `padrao01.py entrega` renderiza o `roteiro.json` velho; o `montar.py` corrigido só roda no `previa`. ✅ `entrega` agora roda o `montar.py` sozinho quando ele é mais novo que o `roteiro.json`.
- Falha: "ritmo previsto: ok" com 3 trechos mortos no `ritmo.py` (17–19, 37–39, 49–51 s), mesmo com 1 câmera rápida por cena. Os mortos caem em listas faladas (217/128/89; criatividade/curiosidade/liderança; 36/31/19). Regra: em fala com enumeração, 1 câmera curta (d .35) a cada item da lista, não só no meio da cena.
- Falha repetida (3ª vez): heredoc com `\n` em python quebrou o patch. Regra: patch de `montar.py` = arquivo .py pelo Write em `.tmp-agente/`.
- Chrome desconectado: post do Instagram lido pelo navegador interno (sem login) via `accessibility_caption` no HTML: dá o texto de todas as páginas do carrossel.

## 05/12/2026 · vídeo 82 muse-vendedor (didático) + carrossel
- Falha: 3 renders (~4 min cada). 1º: ritmo.py achou gancho fraco + 4 mortos (inclusive na CTA, 64–66 s) com "ritmo previsto: ok" de novo. 2º: legenda com 605 caracteres barrou o envio. Regra: contar a legenda (≤600) ANTES do entrega; na CTA, câmeras no quadro inteiro depois da `revela` (q.C.append com z .286–.30); no gancho, 2–3 itens em tempo fixo (.9/1.5/2.3 s), não presos a palavra. 🔸 Pendente: `_ritmo_previsto` não olha a CTA nem a energia do gancho → candidato a código.
- Falha: voz de 84 s para limite de 70 (12 falas, ~290 palavras). Regra: ~200 palavras + CTA com `tempo: 1.44` (tempo é cache, 0 crédito).
- Falha repetida (4ª vez): heredoc com `\n` em string python. Já é regra; vale virar aviso em hook.
- Acerto: post de terceiro errado (Muse no Direct BR) virou ângulo "verdade x exagero"; fio contínuo + tabela/calendário desenhados com `fio=False` nos itens internos.

## 05/12/2026 · vídeo 83 muse-55-coisas (fio fino, checagem de post viral)
Tempos: leitura do carrossel 3 min (12 slides baixados + 3 folhas) · pesquisa Sonnet 1,7 min ‖ roteiro · voz ‖ fotógrafo Sonnet 3,6 min ‖ montar.py · 2 prévias 2 min · render 1 9,5 min (com pacote do Hermes) · render 2 4 min · envio. **Total 30 min** (vídeo 80: 48 min).
- ✅ fio contínuo configurável: `Quadro(A, continuo=True, fio=6, calma=1.5, lento=1.3)` (espessura, câmeras e entradas mais lentas). Rota A* agora **proíbe** cruzar o próprio fio (antes só penalizava) e o atalho reto também respeita o fio; só cai no modo antigo se não houver rota. Resultado: 56 trechos, 0 SEM ROTA, nenhum cruzamento.
- ✅ gancho fraco custou 1 render + post 65 recusado: `_ritmo_previsto` agora exige 3+ câmeras rápidas (d ≤ .45) em 0–3 s; `padrao01.py entrega` também segura o envio com "⚠️ gancho".
- ✅ `q.foto("nome")` com só `.jpg` vira foto retangular sozinho (antes: FileNotFoundError e 1 prévia perdida).
- 🟡 Tecnoblog barra o capturador (Cloudflare): print de privacidade virou cartão nosso. Fonte BR alternativa para print: Olhar Digital, Canaltech, Times Brasil.
- 🟡 render 1 levou 9,5 min porque o envio monta stories junto; o render 2 (sem enviar) levou 4 min. Rodar entrega `--sem-enviar` e só enviar depois do ritmo ✅ evita o pacote duplicado.

- ✅ 06/12/2026 fio documentário: o fio passava por todo item (nota, etiqueta, balão), zigue-zagueava e cruzava as células. `quadro.py` agora só liga provas, suaviza o traço (Chaikin), avisa `fio dá volta`, `célula com >4 paradas` e `texto agarrado` (<60 px); `VideoQuadro.tsx` ganhou ponta de caneta e seta. `revela` ajusta o zoom para quadro de 3 linhas.
- ✅ 06/12/2026 câmera calma: o "gancho com 3+ câmeras rápidas" do ritmo virou tremida que o dono reprovou. Novo diretor de câmera (montar.py do vídeo 85) e regra: o centro da câmera fica em y=835 da tela (não 960); o enquadramento é travado na célula. 🟡 pendente: `_ritmo_previsto` e o portão do `padrao01.py entrega` ainda cobram câmeras rápidas no gancho; trocar por "item novo a cada ~1 s".

## 06/12/2026 · auditoria geral + vídeo 89 muse-criador (novo PADRÃO 01)
- ✅ Padrão 01 = vídeo 89 (setas de fluxo, cotas, ímãs, carimbos da ref. 87) + 5 regras do dono (gancho+chamada, humor, didático/documentário, CTA acelerado `tempoFinal 1.15` padrão no `padrao01.py`, sempre conclusão/pergunta). CLAUDE.md, REFERENCIAS-OFICIAIS, memória.
- 🔴→✅ **Bug grave no `limpeza.py`**: item `recorte`/`foto .jpg` traz extensão no `src`; a limpeza procurava `nome.jpg.png` e mandava a foto USADA para a Lixeira. 47 fotos de 12 vídeos (prints `p_*`, recortes) sumiram; 46 restauradas da Lixeira, `01-12 ia-memoria-ram/i_balanca.jpg` perdida. Corrigido e simulado: 0 fotos usadas em risco.
- ✅ Legenda > 600 só era barrada depois do render (vídeos 82 e 89: render perdido). `padrao01.py entrega` agora valida a legenda ANTES (mesmo validador do `enviar.py`).
- ✅ `ritmo previsto` dizia ok com traço/seta/caixinha (pouca energia) e o `ritmo.py` achava trecho morto depois do render (89: 17–19 s). Agora só conta foto ≥ 220 px, carimbo, número, cartão, conversa, texto ≥ 80.
- ✅ Colinha de props dos itens + receita "recriar Reel de referência" (PyAV quebra com .mp4: transcrever o .wav): `02-REFERENCIAS/QUADRO-COLINHA.md`.
- ✅ Arquivados (sem uso, nada importa): `aprovar.py`, `rosto.py`, `parallax.py`, `celular.py`, `opengym_demo.mjs` → `00-SISTEMA/_arquivo/`.
- ✅ Duplicatas: o inventário apontou 444 MB, mas eram hardlinks já feitos pelo `limpeza.py` (mesmo arquivo contado 2×); só 4 MB reais, ligados.
- 🟡 Não apagar: `00-SISTEMA/cache/eleven` (153 MB = vozes pagas), cache webpack do Remotion (362 MB, acelera o bundle), `depthflow-venv` (818 MB, usado pelo ParallaxProfundo).
- 🟡 Pendente (pasta `.claude`, sessão principal): skill `quadro` linha "Fio contínuo… PADRÃO ATUAL; use sempre" contradiz o padrão 01; `fabrica` diz que o 01 não usa agentes; `fluxo-trabalho` (Sonnet padrão) × CLAUDE.md (Opus orquestra); `reel` duração 45–85 × 45–90.
- 🟡 Subutilizados: 23 de 24 componentes `motion/` sem uso (MarcaTexto, ContagemRolante, BarrasCrescem dariam dado animado); `stock.py` (B-roll real, regra "vídeo quando possível") em só 2 projetos.

- ✅ 06/12/2026 dado animado no 01: `q.barras`, `q.marca` (usa `motion/MarcaTexto`) e `q.grifo` (colinha; amostra `_FRAMES/M-quadro-dados.jpg`). 🟡 Pasta `.claude` continua travada para sessão derivada: textos prontos na nota `edicoes-claude-folder-prontas.md` (aplicar na sessão principal).
- 🟡 06/12/2026 vídeo 90 padroes-mentais (1º com Sonnet no comando): 15:32 → 16:03, 4 renders (trecho parado 7–9 s, gancho empatado, GIF cobrindo carimbo). O `ritmo previsto: ok` não pegou os 2 primeiros e o `_confere` não vê `gif`/`foto` cobrindo `carimbo`: ajustar os dois no `quadro.py`.

## 07/12/2026 · vídeo 91 hormuz-mar-sangue + otimização de ponta a ponta
Custo: ~US$ 7,25, 70 min, 2 renders, 6 prévias, voz com 11 falas a mais. Causas e correções (todas em código):
- ✅ **Voz gastou crédito com anotação:** lista "Cenas" numerada virou fala. `padrao01.py voz` lê só antes do 1º `## `, recusa fala com `→ \` | ** C1:`, 4–20 falas, e estima duração (`palavras/(164×tempo)`, erro < 2 s) e créditos **antes** da ElevenLabs. Modelo do ROTEIRO já com `duracaoMax: 70`.
- ✅ **2º render por ritmo:** `ritmo_previsto.py` estima a energia por segundo de `roteiro.json` (câmera, área do item na tela, carimbo treme, gif anima, piso da legenda) com a **mesma regra** do `ritmo.py`. Calibrado: 91-v1 previu 6–8/18–20/26–29 s (real igual), 91-v2 ok (real ok), 89 ok (real ok). E `entrega` agora **sempre** envia ao Hermes (ordem do dono); `--segurar` volta o bloqueio.
- ✅ **6 prévias:** `q.p` junta todas as âncoras erradas e mostra as palavras da fala; `q.num("8%")` vira texto (antes quebrava o render); `q.seta`/`q.ok` no `Quadro`.
- ✅ **Fotógrafo 17 min:** `fotos.py viavel` = Openverse + Wikimedia em paralelo, BY/BY-SA incluídas (antes só CC0/PD sem `--by`), filtro por nome próprio, veredito ✅/🔸/❌ e 1 folha de miniaturas; espera de 429 automática. Agente com escada fixa (foto → print BR → cartão) e máx. 2 buscas por item.
- ✅ **Contexto alto (159k):** skill `quadro` manda ler só 40 linhas do modelo (novo: `07-12-2026_hormuz-mar-sangue/montar.py`, cena repetível em função).
- 🔸 Render: concorrência 4 já é o ótimo medido (29/11); ganho vem de não renderizar 2×.

## 09/12/2026 · vídeo blockchain-caderno vira VÍDEO 01 (DNA oficial do padrão 01)
- ✅ `Quadro(fina=True)`: fio de temas vira seta fina; `Quadro(ponte=.85)`: câmera abre entre cenas; `q.deslize` + `q.cam(e="lin", liso=True)`: câmera contínua aprovada pelo dono (teste de 6 s).
- ✅ 6 traços finos novos em `tracos.ts` (bloco, caderno, elos, elo_quebrado, digital, cadeado); `ritmo previsto` não exige mais câmera rápida no gancho.
- ✅ `repo_video.py` (esteira de repositórios) herdou seta fina, ponte e câmera contínua.

## 11/12/2026 — 3D reprovado (vídeo 156, curva do esquecimento)
- ❌ Dono: "sem profundidade, sem detalhamento, sem textura, sem iluminação, sem sombra". Causa: maquete de primitivas lisas sobre papel creme, luz chapada, sem atmosfera, sem referência medida.
- ✅ Regra: vídeo 3D sempre parte de referência com perícia (`pericia.py`) e reproduz o DNA medido (céu/névoa, luz de sombra macia, emissivos com halo, texturas de canvas: janelas, tijolo, campos; muitos objetos instanciados).
- ✅ Regra: antes do render completo, folha lado a lado REFERÊNCIA × NOSSO (`04-PROJETOS/<slug>/COMPARACAO-ref-x-nosso.jpg`) com o ok do dono. Render de 31 s ≈ 18 min na Intel HD 630.

## 11/12/2026 · "sistema lento": 7 correções medidas (antes × depois)
- ✅ **`padrao01.py` e irmãos quebravam com `python -I`** (ModuleNotFoundError produzir): 13 scripts de `00-SISTEMA/bin/` agora põem a própria pasta no `sys.path`. Antes: erro em 0,2 s; depois: roda.
- ✅ **`dissecar.py conferir` 164 s → 71 s → 0,7 s:** modo `rapido` (só números: sem cenas.jpg, transições, texturas, gráfico, sem gravar na BIBLIOTECA), usa só o `cenas.json` da referência e guarda o resultado do nosso vídeo em `.tmp-agente/conferir/<hash>.json` (mesmo arquivo = instantâneo). `medir_paralelo` divide em processos (resultado idêntico ao serial, conferido: medir 75 s → 36 s com outro render rodando ao lado).
- ✅ **`catalogar.py baixar` falhava no Pinterest** ("Requested format is not available"): escada de formatos `best[ext=mp4]/best` → `bv*+ba/b` → `bv*[ext=mp4]+ba[ext=m4a]/b`, `--merge-output-format mp4`, timeout de socket 20 s. yt-dlp atualizado 2026.08.19 → 2026.12.06. YouTube de teste: 6 s ok; Pinterest real não testado (sem link).
- ✅ **Fotógrafo 20+ min:** `fotos.py baixar` em paralelo (4 fios), timeout 15 s (era 40), cai na miniatura se o original travar, JPG ≤ 1100 px (era 1600), grava `creditos.json` a cada foto. 2 fotos: 1,6 s. `.claude/agents/fotografo.md`: prazo duro 5 min, só `fotos.py` + `recortar.py` (PNG ≤ 1100 px), troca de fonte na hora, proibido curl/PNG cru.
- ✅ **`limpeza.py` 48 s → 5,4 s** (roda em todo fim de sessão e no `entrega`): `os.scandir` com uma única varredura de 04-PROJETOS/CARROSSEIS em vez de `rglob`+`stat` repetidos (151 mil stats). Saída conferida igual à antiga.
- 🟡 Não mexido: `ritmo.py` (3,5 s) e `verificar.py --hook` (0,3 s) já são rápidos; `dissecar` ainda custa ~35–70 s por vídeo de 30 s na 1ª vez (fluxo óptico).

## 14/12/2026 · "renderização lenta": empacotador e tsc (antes × depois, mesma carga de CPU)
- ✅ **Causa:** todo vídeo do 01 cria um `finos_N.ts` → muda o hash do `src/` → o `motor.mjs` reempacotava o Remotion do zero (webpack sem cache) na 1ª prévia de cada vídeo.
- ✅ **Bundle: 215 s → 14 s (frio) → 5,5 s (cache)** trocando webpack por **rspack** + cache persistente (`motor.mjs`; webpack com cache ficou em 86 s). Prova: 4 quadros do vídeo paradoxo com 0 pixel diferente; 20 de 21 composições renderizam igual nos dois (a 21ª falha nos dois por falta de mídia no teste). Volta: `MOTOR_WEBPACK=1`.
- ✅ **Prévia do mesmo vídeo: 41 s → 25 s.** `Config.setRspack(true)` também no Remotion, ClaudeMotion e AnimationStyles (quadro de teste 130 s → 33 s).
- ✅ **tsc: 37,6 s → 8 s** (`--incremental` direto pelo node, sem npx) e agora roda **em paralelo** com a prévia (sai do caminho).
- ✅ **`padrao01.py aquecer`**: a voz dispara bundle + tsc em segundo plano; a prévia já acha tudo pronto. Não espera se houver render na fila.
- ✅ **`velocidade.py`**: toda etapa do `padrao01.py` e todo render do `github_motion.py` gravam o tempo em `00-SISTEMA/cache/tempos.csv`; o resumo mostra média, melhor e pior por etapa. Regra: "está lento" = rodar `velocidade.py` antes de mexer.
- ✅ AnimationStyles: `node_modules` compartilhado por junção em cada vídeo (sem `npm install` por projeto); `render.mjs` com aspas no binário (pasta com espaço quebrava no Windows).
- 🟡 Não medido limpo: a máquina estava a 98% de CPU por outras sessões (render de outro projeto + tsc de outro projeto). Números acima são comparações na mesma carga; em máquina livre tudo cai mais.
- 🔸 Próximo: render do vídeo em si (captura de quadros) continua ~4 min/60 s; o ganho grande ali é não renderizar 2× (render antecipado já é regra).
