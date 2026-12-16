# Referências oficiais de vídeo

**Estilo padrão = PADRÃO 01 (Quadro de briefing).** Usuário não disse o estilo → use ele, sem perguntar e sem mostrar catálogo. Só muda se ele pedir outro pelo nome ou número.

Padrões aprovados pelo usuário. Diga "padrão 01" para produzir no mesmo estilo. Só entra aqui vídeo que o usuário aprovou.

| Nº | Nome | Vídeo modelo | Composição | Aprovado em |
|---|---|---|---|---|
| **01** | Quadro de briefing | `06-Videos-Prontos/123-blockchain-caderno.mp4` (1ª versão: projeto `29-11-2026_empresa-briefing`) | `Quadro` | 09/12/2026 |
| **01-B** | Quadro com fala real (variante do 01) | `06-Videos-Prontos/_publicados/61-superinteligencia-dario.mp4` | `Quadro` + item `fala` | 01/12/2026 |
| **01-C** | Quadro pixel misto (variante do 01) | `06-Videos-Prontos/_publicados/70-dia-em-2050.mp4` | `Quadro` + `pixelar.py` | 03/12/2026 |
| **C01** | Carrossel animado (fluxo) | `05-Carrosseis/01-12-2026_immich-google-fotos/` | `CarrosselQuadro` | 01/12/2026 |

## 01 · Quadro de briefing
- **PADRÃO OFICIAL = VÍDEO 01 desde 09/12/2026:** `06-Videos-Prontos/123-blockchain-caderno.mp4` / `04-Projetos/09-12-2026_blockchain-caderno/montar.py`; código para copiar = `00-Sistema/02-Templates/padrao01_montar.py` (o `padrao01.py novo` já copia). Seta fina ligando título/foto/meme de cena em cena, desenhos técnicos de traço fino, câmera contínua (`q.deslize`) e câmera ponte entre cenas; em toda cena seta de fluxo fina, cota azul, ímã, carimbo vermelho, elipse no dado-chave (gramática da ref. 87). Anterior: vídeo 89 muse-criador (06/12/2026).
- **Regras fixas:** (1) gancho forte nos 3 s + chamada curta no início; (2) sempre bem-humorado: memes, GIFs, fotos engraçadas e vídeo real quando houver; (3) didático, estilo documentário (o quê → como → prova → consequência); (4) voz Well natural, CTA final acelerado (`tempoFinal: 1.15`); (5) sempre fecha com conclusão, desfecho ou pergunta do tema.
- **Origem:** opuscar 87 (`02-Referencias/03-Frames/15-Opuscar/87_briefing-board.jpg`; guia de Lemo-Opuscar by Lemomo, LemoLab, usado só como guia).
- **Visual:** um quadro branco único, filmado, com luz de janela. Fotos reais recortadas com sombra, etiquetas com ímã, cotas azuis, carimbos, letra de marcador.
- **Cor:** grafite = nome e fato; azul = medida e número; vermelho = decisão ou alerta (poucos por quadro).
- **Câmera:** contínua e lenta (sem punch-in); na troca de célula abre e mostra a cena atual e a que surge (ponte), sem corte; só no fim revela a parede inteira.
- **Legenda:** faixa clara com marca azul, uma linha, Inter 700, palavra-chave em azul.
- **Imagens (pedido de 29/11/2026):** atuais e engraçadas. Fotos recentes, situações cômicas, balões de piada. Nunca foto antiga quando existir atual.
- **Som:** voz Well natural (sem tag, stability 0.5, tempo 1.28–1.36; CTA com tempoFinal 1.15), trilha baixa, clique nos pousos e batida nos carimbos.
- **CTA falado (desde 29/11/2026):** "Meu nome é Well Machado e, se você gosta de evoluir e aprender, me segue porque todo dia tem algo novo por aqui."
- **Humor:** todo vídeo leva 2 a 5 memes em GIF da biblioteca, como tempero e nunca como conteúdo principal.
- **Nunca repetir imagem** de vídeo anterior.
- **Código:** `01-Ferramentas/27-Remotion/src/quadro/VideoQuadro.tsx`. Itens: `foto impresso etiqueta texto numero linha cota elipse xis caixa desenho carimbo cartao balao ima regua fala traco`; `foto` aceita `bug` (falha visual).
- **Como repetir:** skill `quadro` (`padrao01.py`, `fotos.py`, `recortar.py`).
- **Cuidados:** crédito das fotos fora da legenda (`creditos-fotos.json`; regra de 04/12/2026); texto dentro da célula de 1060 px. Fotos livres (CC0, CC BY, CC BY-SA) podem ser baixadas sem pedir (usuário, 29/11/2026): relatar no fim e guardar `creditos-fotos.json`.


## 01-B · Quadro com fala real (variante do padrão 01)
- **Quando usar (palavras que chamam este modelo):** "fala real", "personalidade falando", "trecho de entrevista/podcast/palestra", "fulano dizendo X", "Elon Musk / Sam Altman / Dario Amodei / Bill Gates falando", "vídeo dentro do cartaz", "corroborar com a fala de alguém", "citação em vídeo". Pedido com tema + "o que fulano diz" → 01-B, sem perguntar. Sem isso, padrão 01 puro.
- **O que é:** o padrão 01 inteiro (quadro branco, câmera por células, voz Well, memes, CTA) + 1 a 3 momentos em que a voz do Well para e um **trecho real** (5–15 s) de uma personalidade toca **dentro de um cartaz**, comprovando o que o vídeo diz. A narração apresenta antes ("olha o que ele disse em fevereiro:") e comenta depois.
- **Molduras:** `tv` (tela escura com linhas de varredura, padrão), `celular` (vertical, nome no topo), `polaroid` (foto com fita e nome a marcador), `quadrado` (papel com ímã). Amostra: `04-Projetos/01-12-2026_superinteligencia-dario/previa/_MOLDURAS.jpg`.
- **Enquanto fala:** traços finos à caneta (`traco`: lâmpada, servidor, calendário, cérebro, globo…) desenham o que ele cita, no tempo da palavra, com a palavra escrita embaixo. Barra vermelha de progresso, etiqueta NOME · cargo, fonte "Veículo · mês/ano" embaixo.
- **Áudio e legenda:** **prefira áudio dublado em PT-BR** (faixa pt-BR do YouTube, `fala.py pegar` usa sozinho; fonte diz "dublado pelo YouTube"). **Legenda PT-BR sempre**, dentro do cartaz. Trilha cai para 30% durante a fala.
- **Regras:** só fala real, sem corte que mude o sentido; canal oficial; data e contexto na tela; nunca clonar a voz da pessoa.
- **Como repetir:** skill `quadro`, seção "Fala real" (`N. [FALA s]` no ROTEIRO.md, `fala.py buscar/pegar`, `q.fala`, `q.traco`). Referência no catálogo: `02-Referencias/02-Catalogo/03-Quadro-Branco/99_quadro-fala-real/`.

## 01-C · Quadro pixel misto (variante do padrão 01)
- **Quando usar:** "pixel art", "pixel 2D", "pixelado", "estilo do robozinho pixel", "padrão 01-C", "igual ao vídeo 70". Sem isso, padrão 01 puro. O padrão continua sendo o 01.
- **O que é:** o padrão 01 inteiro (quadro, câmera, legenda, textos, voz Well, CTA), mas as figuras misturam **três camadas**: pixel art 2D (objetos e metáforas, 2–3 por cena), **fotos reais recortadas** (pessoas e coisas da notícia, até 1 por cena) e **memes GIF** sem inglês (3–4 por vídeo). **Nunca 100% pixel** (vídeo 69, só pixel, foi reprovado).
- **Pixel art:** paleta fixa da referência (creme, marrom, laranja, céu, verde, tinta `#1d2033`), cerca de 34 px ampliados em blocos, contorno de 1 px, linhas internas, sombra embaixo/direita, brilho em cima/esquerda e relevo de 1 px como tecla. Fonte: Noto Emoji (Apache 2.0) redesenhado por `00-Sistema/01-Bin/pixelar.py`. Nada de emoji com texto.
- **Frame e DNA:** `02-Referencias/03-Frames/03-Quadro-Branco/100_quadro-pixel-misto.jpg` · `02-Referencias/02-Catalogo/03-Quadro-Branco/100_quadro-pixel-misto/` (DNA.md detalhado, quadros, trecho).
- **Como repetir:** skill `quadro`, seção "Pixel art (01-C)".

## C01 · Carrossel animado (fluxo) — PADRÃO DE CARROSSEL
- **Padrão:** todo carrossel sem estilo dito sai neste formato, sem perguntar. Aprovado pelo usuário em 01/12/2026 (Immich).
- **Origem:** fusão do padrão 01 (quadro branco filmado, ímãs, grafite/azul/vermelho, legenda clara) com a ref. 57 do catálogo (diagrama que se monta).
- **Formato:** 3 a 4 páginas, cada uma um vídeo 4:5 de 9 a 11 s; cartões pousam, setas são desenhadas, ponto vermelho corre e acende os cartões.
- **Visual:** perfil + barra de progresso no topo; ícones de linha (sem emoji); cartões de papel com faixa de cor e número; notas a marcador e 1–2 memes presos; `fonte:` no rodapé de toda página com número.
- **Modelo:** `00-Sistema/02-Templates/carrossel-animado.json`. **Como repetir:** skill `carrossel-animado`. Envio: `enviar.py carrossel <slug>` (mp4 por página).
