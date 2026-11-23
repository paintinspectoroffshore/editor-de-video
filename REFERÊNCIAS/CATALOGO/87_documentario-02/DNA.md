# DNA 87 · Documentário 02 (talking head + tela dividida + UI de produto, montagem retrô → produto)

> Nome dado pelo usuário: referência para vídeos "estilo documentário/lançamento de produto". Estudo, não cópia. Selo do autor/apresentador omitido. Nomes de produtos/empresas são só o assunto. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 1,9 s), `transcricao.txt` (inglês), `_tecnico.txt`.

## Ficha
- 91,8 s · 720×1280 · **23,98 fps** (cinema) · H.264/AAC · áudio 0–3 s: −16,4 dB médio / −2,0 dB pico; total −16,5 / **0,0 dB** (pico estourando no limite). Medido, **não ouvido**.
- **59 cortes detectados** em 91,8 s (1 a cada ~1,6 s em média), mas distribuídos em 3 regimes (ver "Ritmo").
- Fala: inglês, apresentador gravado (talking head) + trechos de arquivo; ~2,4 palavras/s, tom de comentarista empolgado ("Check this out", "That's huge").
- Conceito: **resumo comentado de um anúncio de produto**. Abre com **retrospectiva retrô** (50 anos de computador) para ancorar "toda era tem quem aprende primeiro e ganha", depois mostra a UI nova ao vivo sobre o apresentador, e fecha com a mesma tese ("redefinindo como o trabalho acontece").

## Os 3 regimes de ritmo (o que torna isso "documentário")
1. **0,0–18,2 s · montagem de arquivo (37 cortes, ~0,5 s/plano)**. Material retrô (tela de terminal verde, mouse e título girando, PC bege com Windows 95, apresentador de comercial dos anos 90, escritório, mão no mouse) em **9:16 cropado**, cada plano com **1 a 3 palavras** de legenda mono-caixa-alta pequena **cravadas no centro do plano** (y 28–49 %). Cortes no ritmo das palavras (1 corte por 1–3 palavras), cada plano com grão/VHS/scanline, tom desbotado.
   - Variante: plano limpo de produto em estúdio escuro (computador antigo em mesa de madeira, fundo preto, luz de topo) com 1 palavra no topo ("A COMPUTER").
2. **18,2–69 s · split fala + UI (≈ 13 cortes, 3–10 s/plano, mas a metade de cima troca ~a cada 1,9 s sem corte)**. Metade de cima = UI do produto em fundo gradiente/pastel; metade de baixo = apresentador. Entre os trechos, **telas cheias** (a UI vira fundo inteiro, sem apresentador).
3. **69–91,8 s · fecho (6 cortes)**: arquivo do evento (palco, apresentador do evento, produto em close, apresentador sentado com laptop) alternado com UI, termina com **título cheio** ("HOW WORK GETS DONE") e volta ao apresentador.

## Layout (% da tela 720×1280)
- **Split (A)**: metade superior 0–50 % = UI/imagem de produto (full-bleed horizontal, às vezes cartão com cantos arredondados 16 px dentro de gradiente); **legenda em caixa azul no corte, y≈50 %**, centralizada; metade inferior 50–100 % = apresentador (câmera ~1,3 m, fundo de estúdio escuro com luz de fundo quente, monitor com tela verde-colina, desfocado), rosto no centro-superior dessa metade (y 58–82 %).
- **Tela cheia de UI (B)**: UI ocupa 100 %; legenda em caixa azul em **y≈72–74 %** (medido 900–941 px) com altura ≈ 41 px.
- **Apresentador cheio (C)**: 0–100 %, rosto grande y 25–60 %, **legenda gigante** (2 linhas) no terço inferior y≈55–60 %, 4 % da altura.
- **Arquivo (D)**: plano cheio, legenda mono pequena branca centrada (y 28–49 %, depende do plano).

## Paleta (medida)
- Cenas retrô: fundo preto `#0C0C07`/`#010100`, verde de terminal `#1CA632` + escuro `#134018`, bege de PC antigo `#D1B59A`, violeta de logo antigo `#453763`
- UI nova (fundo pastel): **azul-céu degradê** `#ABE8F6` → `#C2EEF9` → `#EFF7F4`; **verde-claro** `#F2F9E9`/`#E3EFDD` (maior parte do tempo de UI); **branco** `#FCFCFC` (sidebars); folha de código dark `#161516`/`#1F1515`
- Apresentador/estúdio: preto `#201516`, marrom-vinho `#533435`/`#43251E`, laranja-quente do fundo `#744A40`, cinza `#857978`
- **Caixa da legenda: azul `#3768F2`** (medido: 6 500 px a 0,3 %), texto branco; azul-pálido `#78A8F8`/`#6898F8` (realces)
- Acentos de UI: roxo `#5848B8` (avatar/agente), vermelho `#E04040` (marcador de erro), verde `#CFF9BD` (célula de tabela destacada)

## Tipografia
- **Legenda principal (apresentador)**: mono (Space Mono/JetBrains Mono) **caixa alta**, branca, 22–24 px, tracking +0,03 em, **dentro de caixa azul `#3768F2`** com raio 3–4 px e padding 5×10 px; 2 a 4 palavras por vez (1 frase = 2–3 caixas em sequência), pontuação mantida ("THIS.", "YEAH.").
- **Legenda de arquivo (regime 1)**: mono caixa alta branca 18–20 px, sem caixa, sombra preta sutil; palavras soltas, uma por plano.
- **Legenda gigante (C)**: sans **ultra-expandida/black** (Syne ExtraBold / Dela Gothic / Unbounded), branca, ~64 px, caixa alta, aparece com **motion blur horizontal** (palavras entram deslizando de um lado com rastro) → "REALLY GOOD POSITION".
- UI da marca fictícia/real: serifa elegante para saudações grandes ("Here's what changed since Friday."), sans humanista para listas.
- Título final: "HOW WORK" em azul `#2F58E8` black-extended, 52 px, encostando na borda direita.

## Estrutura temporal (esqueleto, não a frase)
- 0–4 s Gancho histórico (retrô): "Há 50 anos [empresa] reinventou o trabalho."
- 4–12,7 s Duas ondas anteriores em 3 palavras cada ("um computador em toda mesa", "PC mudou tudo", "de novo com software") → "quem aprendeu primeiro saiu na frente" (regime 1).
- 12,7–18,2 s Virada: "agora entramos na terceira era" + "deixa eu te mostrar o que foi cozinhado" (apresentador aparece, close).
- 18,2–26 s Promessa: "este fluxo vai te colocar em ótima posição pros próximos anos" (tela cheia do apresentador com legenda gigante).
- 26–69 s **3 pilares** de produto (cada um ~10–13 s): (1) Home = chat + co-trabalho + docs embutidos; (2) Code = descreve em linguagem natural, ele constrói; (3) Autopilot = colega digital que trabalha enquanto você dorme. Padrão por pilar: nome do pilar → demo UI com digitação → resultado ("Risks identified. Back") → frase de impacto do apresentador ("That's huge", "All right, even when you're sleeping").
- 69–87,9 s Plataforma: evento no palco + dispositivo + "com sua permissão" (UI de toggle, lista de ações com ✓).
- 87,9–91,6 s Fecho: repete tese ("mais uma vez redefinindo como o trabalho é feito") com título cheio.
- Zero CTA explícito de seguir/comentar: o vídeo termina na tese (modo "resumo de anúncio").

## Movimento / easing
- UI: tudo **simulado em tempo real** — digitação caractere a caractere com cursor `|` (≈ 14 cps), spinner de carregamento ("Getting customer updates…"), contador numérico (95,2 %), hover de cursor com mão, toggle que liga.
- Transições de UI: **slide + scale** do cartão (0,35 s easeInOutCubic) e fade de fundo gradiente (0,5 s); fundo pastel muda de azul-céu → verde-claro entre pilares.
- Legenda azul: **fade-in rápido sem deslocamento (0,08 s)** + saída instantânea; a próxima caixa aparece na mesma posição (sem scroll).
- Legenda gigante: entra com `translateX 60 px → 0` + blur 0→20 px →0 em 0,35 s.
- Câmera: os vídeos do apresentador têm leve push-in digital 1,00→1,06 em 8–10 s; cortes a cada 4–10 s trocam enquadramento (plano médio → close 1,25×).
- Regime 1: corte seco no tempo da palavra (sem fade), tela com zoom de 3 % no plano (shake leve).

## Áudio
- 0–3 s: média −16,4 dB / pico −2,0 dB, fala já no 1º quadro; música ambiente/pulso provável (não ouvido). Pico total 0,0 dB indica **mixagem alta** (usar limitador em −1 dBFS).
- Provável SFX nos cortes rápidos do regime 1 (whoosh/click) e trilha crescente até 18 s; vozes de arquivo antigas com som original abafado.

## Gancho e retenção
- **Motor**: **B** (número que não cabe: "50 anos", "3ª era") com "**D**" (mistério: "o que foi cozinhado") e prova de autoridade (retrospectiva).
- Retenção: 37 cortes nos primeiros 18 s (aceleração visual para segurar o scroll), depois **troca visual a cada ~2 s** com demos de UI; apresentador rompe a UI para dar opinião ("That's huge") — humaniza.
- **Convite**: nenhum explícito (conteúdo de parceria); tese final repetida.

## Como recriar sem copiar
1. **Montagem de abertura (0–18 s)**: 12–16 planos de 0,5–1,2 s com texto mono caixa alta de 1–3 palavras (cada plano uma palavra da frase). Usar vídeos livres de pessoas/objetos (Mixkit/`stock.py`), tratamento: dessaturar −20 %, grão 6 %, vinheta 12 %, scanlines 1 px 8 %.
2. **Split**: 1080×1920; topo 0–960 = tela do produto (print real/screen recording do instalador/loja X-GO, fundo gradiente `#ABE8F6→#EFF7F4`), base 960–1920 = apresentador (gravado em 9:16 recortado).
3. **Legenda caixa azul**: Space Mono 700 caixa alta 30 px, cor `#FFFFFF` sobre `#3768F2` (sugestão: trocar para a cor da marca), raio 4 px, padding 6×12 px; 2–4 palavras por caixa; y=50 % no split / 73 % na tela cheia.
4. **Legenda gigante** (1 vez por vídeo, na frase-promessa): Syne 800 caixa alta 90 px, entrada com blur lateral.
5. **UI simulada**: construir mock com HTML/React (digitação 14 cps, spinner, contador); fundo `#F2F9E9`; cartões brancos com sombra `0 8 24 rgba(0,0,0,.08)` raio 16 px.
6. **Roteiro**: tese histórica (1–2 ondas anteriores) → "terceira onda: agora" → 3 pilares com demo → impacto/permissão → fecho repetindo a tese. Duração-alvo 60–90 s; ≥ 40 % do tempo com UI em movimento.
7. **Áudio**: música com pulso, voz −16 dB médio, limitador −1 dBFS (o original estoura em 0,0).
8. Direitos: arquivos antigos/comerciais de terceiros = não reutilizar; trocar por stock próprio ou ilustração.
