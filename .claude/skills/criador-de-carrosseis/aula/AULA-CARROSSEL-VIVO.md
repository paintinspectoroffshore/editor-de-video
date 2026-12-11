<!-- Fonte: página pública "Carrossel Viral Animado" (Notion, aula "Carrossel vivo com Claude Code", Felipe Borges / Fala IA), baixada em 11/12/2026 pelo Studio X-GO. Texto integral, só para estudo e uso interno. Adaptação ao projeto: ver ADAPTACAO-XGO.md. -->

# Carrossel Viral Animado

  Tudo da aula “Carrossel vivo com Claude Code” num lugar só: a escada de 7 níveis, os prompts prontos pra copiar, a capa de cada carrossel que saiu deles, a skill gratuita e as ferramentas.

### 🧭 Comece por aqui

O que é um carrossel vivo. Um carrossel comum do Instagram em que cada slide é um vídeo curto (1080×1350, 30 fps), em loop, com o próprio som. A pessoa passa o dedo e tudo se mexe, e a música continua de um slide pro outro como se fosse uma só.

O Claude não gera vídeo: ele escreve uma página que vira vídeo. Um HTML por slide com window.seek(t), o Playwright fotografando cada quadro e o ffmpeg colando tudo num MP4. Sem framework de vídeo. Por isso o texto fica nítido, cada movimento cai na batida e o loop fecha sem emenda.

Como usar os prompts. Crie uma pasta nova, coloque o CLAUDE.md (logo abaixo) na raiz e abra o Claude Code nela. Onde aparecer [COLCHETES], troque pelo seu tema, pela sua marca ou pelo seu link.

  O prompt não faz o carrossel subir de nível sozinho. O que você entrega em volta dele faz: as regras, o roteiro, a referência, as imagens, a skill.

### 🪜 A escada, num olhar

  | O que muda | Custo | Nível |

  | Quatro linhas, sem regra. Sai bom, com defeitos previsíveis | zero | 01 · O pedido cru |

  | Um arquivo de regras na pasta e um pedido bem escrito | zero | 02 · O CLAUDE.md e o prompt |

  | Um produto real ou um design como guia de estilo | zero | 03 · A referência |

  | Um parágrafo vira o carrossel inteiro | zero | 04 · A skill |

  | Produto, 3D, personagens e o seu rosto gerados antes do código | créditos de imagem | 05 · O máximo, com Higgsfield |

  | Tudo dentro do Agentic OS Design | créditos de imagem | 06 · O sistema |

  | Todo carrossel aprovado vira modelo pro próximo | zero | 07 · O processo que aprende |

### 📄 O arquivo base: CLAUDE.md

Salve como CLAUDE.md na raiz da pasta do projeto. O Claude Code lê esse arquivo em todo pedido, e cada regra apaga um defeito do nível 1.

**📋 CLAUDE.md · as regras do carrossel vivo**

```markdown
# Regras do carrossel vivo

## O formato
- Um carrossel vivo é um post comum de carrossel do Instagram em que cada slide é um MP4 curto em vez de uma imagem parada.
- Cada slide: 1080x1350 (4:5), 30 fps, com o próprio som. Cada slide é um loop sem emenda, com duração em número inteiro de compassos a 120 BPM: 4, 6 ou 8 segundos.
- Um MP4 por slide, sempre separados. Nunca emenda os slides num vídeo só.

## Contrato de render
- Tudo é uma função pura do tempo t: o renderizador pede os quadros fora de ordem. Sem setTimeout, sem requestAnimationFrame no modo de render, sem estado carregado de um quadro pro outro. Ruído só com semente, nunca Math.random.
- Loop sem emenda: o último quadro tem que emendar no quadro 0. Compassos inteiros (2 s cada), todo efeito termina ou volta ao repouso antes do fim, e nenhum acerto nos últimos 0,8 s.
- O quadro 0 é um design pronto e legível sozinho: é a capa do slide e o primeiro quadro que aparece depois do swipe.
- Respeita a interface do Instagram: o contador "1/5" fica no canto superior direito e o ícone de som no inferior direito. Margem de segurança de 72 px em todas as bordas, sem texto nesses dois cantos.
- Sem framework de vídeo (nada de HyperFrames nem Remotion): código puro, um HTML por slide com window.seek(t), Playwright pra fotografar os quadros e ffmpeg pra colar.
- Render: um PNG por quadro com o Chrome sem janela (Playwright), depois ffmpeg a 30 fps, H.264, yuv420p. Áudio mixado em -14 LUFS.

## As três regras do movimento
- Suavidade (easing): nada se move linear. Tudo acelera e freia, como no mundo real.
- Peso: o que cai estica na queda e achata no impacto. O volume nunca muda (mais largo = mais baixo).
- Ritmo: tudo a 120 BPM, uma batida a cada 0,5 s. Todo acerto, virada e quique cai numa batida.

## Visual
- Proibido: texto em gradiente, neon, ciano, degradê linear de tela cheia, tudo entrando com fade, brilho em interface, explosão genérica de partículas.
- Proibido texto em cor de destaque abaixo de 90 px (contraste). Proibido logo de plataforma e @ dentro da arte: o post já mostra o @.
- Nunca mais de uma cor principal + uma cor de destaque por slide. Uma fonte de título, uma fonte de apoio.
- Texto é texto de verdade, desenhado pelo código, nítido em qualquer tamanho. Nunca imagem de texto.
- A cada 2 a 4 segundos alguma coisa nova acontece na tela.

## Som
- Música e efeitos sonoros são sintetizados em código (Python com numpy), a não ser que eu forneça um arquivo de música.
- Os acertos sonoros caem na grade de batidas (audio/beats.json). Um impacto, um whoosh e um clique resolvem um carrossel.
- Cada slide pega os compassos seguintes da mesma música, pra quem passa o dedo ouvir uma música só.

## Referência (quando eu der uma)
- Baixa o vídeo ou o post pra refs/, extrai um quadro a cada 0,5 s em refs/frames/ e escreve docs/guia-de-estilo.md: paleta (hex), tipografia, ritmo dos cortes, transições, textura, como o texto entra e sai.
- Pega a gramática da referência, nunca o conteúdo, os logos ou os personagens dela.

## Antes de me mostrar qualquer coisa
1. Escreve BRIEF.md e STORYBOARD.md: pra cada slide, bpm, duração em compassos, e uma linha por batida com o tempo, o que se mexe e o som. Me mostra e espera o meu OK antes de escrever código.
2. Renderiza uma folha de contato por slide (um quadro por batida) e OLHA pra ela.
3. Testa o loop: cola o último quadro com o quadro 0 e confere se emenda, na imagem e no som.
4. Dá nota de 1 a 10 em: gancho no quadro 0, leitura em tela de celular, suavidade, peso, sincronia do som, loop sem emenda. Corrige os 3 piores problemas. Repete até toda nota ser 8 ou mais.
5. Gera preview.html com os slides lado a lado, em ordem, com som, pra eu ver antes de publicar.
```

### 01 · O pedido cru

#### Harry Potter e IA, do jeito que todo mundo pede

    ![Nível 1 · o pedido cru](capas/01-cru.jpg)

    Quatro linhas, nenhuma regra, “faça do seu jeito”. Sai bom, e é isso que engana.

    Os defeitos são previsíveis:

    - a emenda do loop dá tranco

    - o quadro 0 não é capa

    - tem texto nos cantos do contador e do som do Instagram

    - tudo entra com fade, nada tem peso

    - os slides não conversam entre si

    Guarde esse resultado: é o “antes” de todas as comparações.

**📋 Prompt · nível 1 · o pedido cru**

```plaintext
Faz um carrossel do Instagram sobre Harry Potter e a série que vai ser lançada no final do ano. Quero que misture Harry Potter e Inteligencia Artificial. Faça que cada slide seja um vídeo curto em loop, no formato 1080x1350, com som. 4 slides: um gancho, duas ideias e uma chamada pra ação. Renderiza um MP4 por slide e salva em resultados/01-teste-cru/slide-01.mp4 a slide-04.mp4. Sem framework de vídeo (nada de HyperFrames nem Remotion): código puro, um HTML por slide com window.seek(t), Playwright pra fotografar os quadros e ffmpeg pra colar.
Não utilize nenhuma id visual nem nenhuma instrução, faça da sua maneira, sem interferencias
```

### 02 · O CLAUDE.md e o prompt bem escrito

Eu não mudei o pedido: coloquei o CLAUDE.md na pasta. Depois, mudei quanto eu escrevo no pedido. Duas coisas, uma de cada vez.

#### Hogwarts já tinha IA · o mesmo pedido, agora com o CLAUDE.md

    ![Nível 2 · Hogwarts já tinha IA](capas/02-hogwarts-ia.jpg)

    O mesmo pedido do nível 1, com o arquivo de regras na pasta.

    - capa pronta no quadro 0

    - loop em compassos inteiros

    - cantos do Instagram livres

    - o lacre carimbando na batida

    Ele escreveu o STORYBOARD.md antes do código: uma linha por batida, com o tempo, o que se mexe e o som.

**📋 Prompt · nível 2 · o mesmo pedido, com o CLAUDE.md**

```plaintext
Segue o CLAUDE.md da pasta (as regras do carrossel vivo). Se a pasta não tiver esse arquivo, cole as regras antes deste pedido. Ignora qualquer skill de vídeo que se ofereça: código puro, um HTML por slide com window.seek(t), Playwright pra fotografar os quadros e ffmpeg pra colar. Trabalha numa pasta nova só pra este projeto e não lê nem reaproveita nada de outros projetos.

Faz um carrossel do Instagram sobre Harry Potter e a série que vai ser lançada no final do ano. Quero que misture Harry Potter e Inteligencia Artificial. Escreve o BRIEF.md e o STORYBOARD.md e segue direto, sem esperar o meu OK. Salva um MP4 por slide em resultados/ e gera o preview.html.
```

**📋 Exemplo · o STORYBOARD.md que ele escreveu antes do código (trecho)**

```markdown
# STORYBOARD · Hogwarts já tinha IA

120 BPM em todos os slides: 1 batida = 0,5 s, 1 compasso = 2 s. Quadro 0 = repouso completo (é a capa do slide). Cor de destaque = vermelho de lacre.
Sons: **K** bumbo da música · **IMP** impacto · **WH** whoosh · **CL** clique. A música toca sempre; a coluna "som" lista só o que acerta naquela batida.

## Mapa da música (uma música só, ré menor, 1 acorde por compasso: Dm · B♭ · Gm · A)

| Slide | Compassos | Acordes | Emenda do loop |
|---|---|---|---|
| 1 | 1–3 | Dm B♭ Gm | Gm → Dm |
| 2 | 4–7 | A Dm B♭ Gm | Gm → A |
| 3 | 8–11 | A Dm B♭ Gm | Gm → A |
| 4 | 12–15 | A Dm B♭ Gm | Gm → A |
| 5 | 16–19 | A Dm B♭ Gm | Gm → A |
| 6 | 20–22 | A Dm B♭ | B♭ → A |

---

## Slide 1 · Capa · 6 s · 3 compassos

**Quadro 0:**
- topo, mono 32 px: `HARRY POTTER · SÉRIE DA HBO · 25.12`
- título Fraunces 150 px: **Hogwarts já tinha** / **IA.** ("IA." em vermelho, 300 px)
- mono 40 px: `A gente só chamava de magia.` com cursor `▍` piscando
- rodapé mono 34 px: `4 objetos mágicos que hoje são IA →`
- à direita do "IA.": o lacre vermelho com "25.12" gravado em pergaminho (diâmetro 260 px)

| t | o que se mexe | som |
|---|---|---|
| 0,0 | repouso completo. Cursor aceso | K |
| 0,5 | cursor apaga | — |
| 1,0 | a pena risca um sublinhado de tinta sob "IA." (esquerda → direita, easing in-out, até 1,5) | WH curto |
| 1,5 | sublinhado completo, cursor acende | CL |
| 2,0 | lacre se prepara: achata 8% (antecipação) | K |
| 2,5 | lacre sobe 220 px girando −8°, esticado na subida (sy 1,12 · sx 0,89) | WH subindo |
| 3,0 | lacre no alto, para no ar (freia, volume normal) | — |
| 3,5 | lacre cai, estica na queda | WH descendo |
| 4,0 | **CARIMBO**: lacre bate e achata (sx 1,2 · sy 0,83), o título treme 3 px e assenta até 4,4 | **IMP** + K |
| 4,5 | lacre volta ao círculo com um pequeno repique; o sublinhado recolhe da esquerda pra direita (até 5,0) | — |
| 5,0 | a seta "→" do rodapé empurra 24 px pra direita e volta (até 5,5) | CL |
| 5,5 | repouso, igual ao quadro 0 | — |

---

## Slide 2 · O Chapéu Seletor · 8 s · 4 compassos

**Quadro 0:**
- topo, mono 32 px: `01 · O CHAPÉU SELETOR`

[… o storyboard segue slide a slide até o 6]
```

#### Forno Rubro · o pedido que escreve cada slide

    ![Nível 2 · Forno Rubro](capas/02-forno-rubro.jpg)

    Uma pizzaria lançando a pizza “Vulcão”.

    O prompt descreve a marca, o formato, os seis slides com um gesto físico cada, as regras de movimento e a régua de qualidade.

    A massa cai, quica e abre; um ingrediente atravessa de um slide pro outro, como uma linha de montagem.

**📋 Prompt · nível 2 · Forno Rubro**

```plaintext
ANTES DE TUDO. Nesta tarefa, ignora qualquer skill instalada (HyperFrames, edição, design, motion, qualquer uma que se ofereça) e qualquer outro arquivo de instrução. A única regra que vale é o CLAUDE.md da raiz desta pasta: lê ele inteiro e segue à risca. Esta pasta tem outros carrosséis, projetos, imagens, storyboards e resultados de trabalhos anteriores: NÃO lê, NÃO analisa, NÃO reaproveita e NÃO cita nada disso. Este é um trabalho novo, feito só a partir deste prompt e do CLAUDE.md. Cria a pasta ./projetos/forno-pizzaria-01/ (se existir, usa o próximo número) e TUDO fica dentro dela: BRIEF.md, STORYBOARD.md, src/, audio/, resultados/ e preview.html. Única exceção ao CLAUDE.md: não espera o meu OK no storyboard; escreve BRIEF.md e STORYBOARD.md e segue direto até o fim, me mostrando tudo quando terminar.

Faz um carrossel vivo de 6 slides pro Instagram de um restaurante, com motion graphics completo. Quero que pareça um anúncio animado de agência de primeira linha, não um post parado com dois elementos deslizando. Vai com tudo.

A MARCA
- Nome: "Forno Rubro", pizzaria artesanal de forno a lenha.
- Campanha: lançamento da pizza "Vulcão" (massa de fermentação longa, molho de tomate San Marzano, mozzarella de búfala, calabresa artesanal, pimenta biquinho, mel picante por cima).
- Preço: R$ 69,90.
- Clima: ousado, quente, defumado, artesanal. Cores: preto profundo, vermelho lava, laranja brasa, creme de farinha. Tipografia grande, grossa e pesada.

FORMATO
- Cada slide 1080x1350 (4:5), um MP4 por slide, 8 s cada (4 compassos), em loop sem emenda, do jeito que o CLAUDE.md define.
- Tudo em HTML, CSS e JavaScript (canvas ou SVG). A pizza e cada ingrediente são DESENHADOS em código, estilizados e apetitosos: nada de foto.
- O carrossel é SEM EMENDA: no fim de cada slide um ingrediente voa pela borda direita e entra no slide seguinte pela esquerda, como uma linha de montagem. Quem passa o dedo vê a pizza sendo montada.

OS 6 SLIDES
1. GANCHO: tela preta. Uma brasa acende no fundo do forno, as chamas sobem e as palavras "VEM COISA QUENTE" queimam na tela letra por letra. Fagulhas flutuam. Uma seta brilhando sugere o swipe.
2. A MASSA: a bola de massa cai de cima, quica com peso e se abre num disco com um giro no ar, farinha espirrando. O molho vermelho se espalha em espiral do centro pra borda.
3. CAMADAS: a mozzarella cai em pedaços e derrete devagar. As rodelas de calabresa pousam uma a uma com quiques, a pimenta biquinho chove. Cada ingrediente ganha um rótulo pequeno que pisca ao entrar.
4. O FORNO: a pizza desliza pra dentro do forno, a boca do forno brilha, a borda infla e tosta num efeito de calor, o mel picante escorre em fio por cima. Fumaça atravessa a borda pro próximo slide.
5. A REVELAÇÃO: a pizza pronta gira devagar numa pose heroica, com contorno de luz de brasa. O nome "VULCÃO" bate na tela com tremor de câmera, distorção de calor e fagulhas voando. Uma fatia se levanta puxando o queijo em fio.
6. CHAMADA PRA AÇÃO: o preço "R$ 69,90" sobe num contador ou carimba com impacto. "SÓ ESTE MÊS" pulsa. O nome "Forno Rubro" e "Peça agora, link na bio" num botão animado que brilha e pulsa.

REGRAS DE MOVIMENTO
- Easing de verdade (quiques, overshoot, achatar e esticar), nunca movimento linear.
- Camadas de profundidade: fundo, meio e frente se movendo em velocidades diferentes (parallax).
- Partículas: fagulhas, farinha, vapor, fumaça.
- Momentos de impacto: tremor de câmera, flashes, ondas de choque quando algo pousa.
- A tipografia também se mexe (letras caindo, queimando, carimbando, brilhando), nunca só aparecendo com fade.
- Em todo slide, pelo menos 3 coisas se movendo ao mesmo tempo, pra nunca parecer parado.
- Todo acerto cai numa batida. Som e música sintetizados em código: o estalo do fogo, o baque da massa, o chiado do forno, o "tchac" do carimbo.

RÉGUA DE QUALIDADE
Antes de terminar, olha cada slide e pergunta: "isso faria alguém parar de rolar no Instagram?". Se algum slide parecer chapado, simples, ou com só uma coisa se mexendo, leva mais longe. Não aceita fades básicos. Quero que as pessoas vejam o carrossel inteiro duas vezes.

Salva os seis MP4 em ./projetos/forno-pizzaria-01/resultados/slide-01.mp4 a slide-06.mp4 e gera o preview.html. No fim, me mostra a folha de contato, o teste de loop (inclusive a emenda do ingrediente que atravessa de um slide pro outro) e a tabela de notas.
```

#### Orbit · o pedido que dá só o objetivo

    ![Nível 2 · Orbit](capas/02-orbit.jpg)

    Um SaaS de atendimento com IA.

    Aqui o prompt dá o objetivo e pede “me surpreende”, mais a direção visual aprendida na primeira tentativa.

    Mesmo motor, mesmas regras do Forno Rubro: o que mudou foi quanto eu escrevi.

**📋 Prompt · nível 2 · Orbit**

```plaintext
ANTES DE TUDO. Nesta tarefa, ignora qualquer skill instalada (HyperFrames, edição, design, motion, qualquer uma que se ofereça) e qualquer outro arquivo de instrução. A única regra que vale é o CLAUDE.md da raiz desta pasta: lê ele inteiro e segue à risca. Esta pasta tem outros carrosséis, projetos, imagens, storyboards e resultados de trabalhos anteriores: NÃO lê, NÃO analisa, NÃO reaproveita e NÃO cita nada disso. Este é um trabalho novo, feito só a partir deste prompt e do CLAUDE.md. Cria a pasta ./projetos/orbit-saas/ (se existir, usa o próximo número) e TUDO fica dentro dela: BRIEF.md, STORYBOARD.md, src/, audio/, resultados/ e preview.html. Única exceção ao CLAUDE.md: não espera o meu OK no storyboard; escreve BRIEF.md e STORYBOARD.md e segue direto até o fim, me mostrando tudo quando terminar.

Faz um carrossel vivo de 6 slides pro Instagram, com motion graphics completo, pro lançamento de um produto SaaS. Usa tudo o que você sabe de motion design e a sua própria imaginação pra decidir como ele parece e como se mexe. Eu só vou te dar o objetivo: a direção criativa é sua.

O PRODUTO
- Nome: "Orbit", uma IA que cuida do atendimento ao cliente de uma empresa (responde tickets, resolve dúvidas repetidas, escala só o que precisa de gente e gera o relatório do dia).
- Mensagem: "Atendimento que se resolve sozinho."
- Chamada pra ação: "Teste grátis, link na bio."

O QUE TEM QUE TER
- Interface de produto animada e com cara de real: caixa de entrada de tickets, telas do app, notificações, gráficos, filas, cursor clicando, a IA digitando respostas, fluxos se conectando.
- A interface tem que parecer viva, como se eu estivesse vendo o produto funcionar.
- Os slides contam uma história: o problema, o produto em ação, os resultados, e então a chamada pra ação.
- Transições sem emenda entre os slides, pra passar o dedo parecer uma experiência contínua: algum elemento atravessa a borda de um slide pro seguinte.
- Cada slide 1080x1350, um MP4 por slide, cada um em loop sem emenda, do jeito que o CLAUDE.md define.

FAZ DIFERENTE
Não cai no visual de sempre de fundo escuro com brilho neon. Quero um estilo visual novo de verdade: fundo, paleta e clima que não pareçam com nenhum outro carrossel de motion graphics. Me surpreende com a direção.

USA A SUA IMAGINAÇÃO
Usa tudo o que você sabe de motion design, animação de interface e narrativa visual. Decide sozinho o layout, os efeitos, as transições e o estilo. Exagera, e faz uma coisa que as pessoas parem de rolar pra ver e assistam duas vezes.

DIREÇÃO VISUAL (o que eu aprendi na primeira tentativa, já embutido)
- A primeira versão saiu com cara de IA genérica: serifa de revista, tomate e cobalto. Não quero isso.
- Usa como referência de gramática visual o carrossel que eu salvei em ./refs/ (as capturas estão lá): fundo claro e atmosférico, mapa em faixas chapadas sem degradê, interface realista e densa (notificações, painel, cliente de mensagens com o rascunho da IA, mapa de canais, quadro de partidas, cartão de plano), telemetria em mono, uma trajetória contínua no rodapé que atravessa os seis slides. Pega a gramática, não o conteúdo: lá é aviação, aqui inventa a metáfora do nosso produto (por exemplo, missão espacial: o atendimento sai de um lançamento turbulento e entra em órbita estável).
- Tipografia: Switzer (linha pesada em azul-marinho + linha itálica fina na cor de destaque). Mono pra etiquetas e telemetria. Nada de serifa.
- No máximo duas cores por slide: uma pro problema, uma pro produto, mais tinta escura e cartões brancos.
- Antes do storyboard, escreve docs/guia-de-estilo.md com a perícia da referência (paleta em hex, tipografia, grade, o que atravessa as emendas).

Sem imagem gerada, sem foto, sem API: só design e código. Som e música sintetizados em código. Salva os seis MP4 em ./projetos/orbit-saas/resultados/slide-01.mp4 a slide-06.mp4 e gera o preview.html. No fim, me mostra a folha de contato, o teste de loop e a tabela de notas.
```

### 03 · A referência

Até aqui as marcas eram inventadas. Agora a referência é algo que já existe: o site de um produto real ou um design que você admira. Pega a gramática, nunca o conteúdo.

#### Notion · o site do produto como referência

    ![Nível 3 · Notion](capas/03-notion.jpg)

    Com o Playwright, o Claude entra no site e salva o logo, as cores, as fontes e as capturas da interface. Nunca redesenha a interface de imaginação: recorta e anima a coisa real.

    Um contêiner que nunca corta: o mesmo elemento muda de forma em todo slide e atravessa de um pro outro, com um cursor conduzindo cada mudança.

    Serve pra explicar e pra vender: é tutorial e propaganda ao mesmo tempo.

**📋 Prompt · nível 3 · o carrossel do Notion**

```xml
<entradas>
Produto: Notion (https://www.notion.com). O carrossel ensina o que o Notion faz, em cinco slides, pra quem ainda usa caderno e planilha.
Pega o logo real, as cores da marca, as fontes e as capturas de interface do site com Playwright. Salva em assets/ e lista o que achou antes de animar. Nunca redesenha a interface de imaginação: recorta e anima a coisa real.
Música: sintetiza uma trilha original em código a 120 BPM, a mesma pros cinco slides, cada slide pegando os compassos seguintes. (Se existir audio/musica-real.mp3, usa ela e mede as batidas de verdade.)
Formato: carrossel vivo do Instagram. Cinco MP4 separados, 1080x1350 (4:5), 30 fps, cada um em loop sem emenda, com o próprio som.
</entradas>

<direcao>
Carrossel de produto com interface em movimento. Um contêiner que nunca corta: em todo slide, todo estado é o mesmo elemento mudando de tamanho, de raio e de preenchimento, enquanto o conteúdo troca atrás de um desfoque curto. Entre os slides, o contêiner sai pela borda direita de um e entra pela borda esquerda do seguinte, na mesma altura, como se fosse um filme só que a pessoa percorre com o dedo. Um cursor conduz cada mudança. Fundo neutro e quente, uma cor de destaque tirada da marca. Molas com, no máximo, um rebote mínimo.
Cada slide tem um título curto, como texto de verdade desenhado pelo código, que diz o que o Notion está fazendo ali. O quadro 0 de cada slide já mostra o título e o contêiner no estado inicial: é a capa.
Proibido: easing quicando, brilhos, gradientes na interface, explosão de partículas, tempo morto, texto nos cantos do contador e do som do Instagram (margem de 72 px).
</direcao>

<estrutura>
120 BPM. Cada slide tem um número inteiro de compassos de 2 s e alguma coisa acontece em toda batida.

Slide 1 · gancho · 3 compassos (6 s) · "seu caderno virou um sistema"
logo do Notion → o logo vira uma página em branco → um título é digitado ("Plano de lançamento") → a página ganha três blocos (texto, lista, imagem) → o contêiner começa a sair pela direita.

Slide 2 · páginas dentro de páginas · 4 compassos (8 s) · "tudo é uma página"
o contêiner entra pela esquerda como a página → o cursor clica num bloco e ele abre como uma página nova por dentro → a nova página ganha um título e um ícone → o cursor volta e a árvore de páginas aparece na lateral → sai pela direita.

Slide 3 · a página vira banco de dados · 4 compassos (8 s) · "uma lista vira um banco de dados"
entra como uma lista simples → o cursor transforma a lista numa tabela com colunas (status, dono, data) → a tabela vira um quadro de três colunas (A fazer, Fazendo, Feito) → vira um calendário com os mesmos cartões → sai pela direita.

Slide 4 · o trabalho acontece · 4 compassos (8 s) · "arrasta, marca, pronto"
entra como o quadro → o cursor arrasta um cartão de "A fazer" para "Fazendo" → o cartão abre e uma caixa de seleção é marcada → o cartão vai para "Feito" e a coluna conta +1 → o quadro encolhe e vira o botão "Compartilhar" → sai pela direita.

Slide 5 · chamada · 3 compassos (6 s) · "comenta a palavra NOTION"
entra como o botão "Compartilhar" → o botão vira uma caixa de comentário → a palavra "NOTION" é digitada → o botão "publicar" acende na última batida → o logo volta, pequeno, no canto inferior esquerdo, dentro da margem.
</estrutura>

<construcao>
1. Um arquivo HTML por slide, um canvas, window.seek(t). Sem transições de CSS, sem timers, sem estado carregado de um quadro pro outro.
2. Molas de forma fechada. Um valor com vários alvos = a soma de uma mola por mudança.
3. O texto dentro de um contêiner que se transforma entra depois que a transformação começa e sai antes da próxima.
4. Indicadores de aba e de coluna: borda da frente e borda de trás em molas diferentes, pra esticar.
5. Grade de batidas tirada da trilha (numpy; librosa se existir). Cada slide começa num tempo forte e termina em linha de compasso. Sons de interface (clique, arrastar, marcar) nos picos medidos.
6. Loop: o último quadro de cada slide é igual ao primeiro, incluindo a posição e a velocidade do cursor. Nos slides 2 a 5, o contêiner que entra pela esquerda no quadro 0 é o mesmo que saiu pela direita no slide anterior.
7. Render no Chrome sem janela (Playwright) a 60 fps, 4 subquadros por quadro misturados pra dar desfoque de movimento, reamostrado pra 30 fps. ffmpeg cola em H.264 yuv420p, áudio mixado em -14 LUFS. Um MP4 por slide.
</construcao>

<pegadinhas>
Nunca usa will-change em nada que a câmera aproxima (o texto fica borrado).
O quadro 0 de cada slide tem que se entender sozinho: é a capa e o primeiro quadro depois do swipe.
Nada de texto nem elemento importante no canto superior direito (contador "1/5") nem no inferior direito (ícone de som).
Se a duração de um slide não fechar em compassos inteiros, ajusta a duração, nunca a música.
</pegadinhas>

<comeco>
Me mostra primeiro a lista do que coletou do site (logo, cores, fontes, capturas). Depois a lista de estados na grade de batidas, em tabela, slide por slide (batida · tempo · estado do contêiner · o que o cursor faz · som), antes de escrever código.
Quando eu aprovar, renderiza, gera o preview.html com os cinco slides em ordem e com som, e salva em resultados/slide-01.mp4 a slide-05.mp4.
</comeco>

Não usa o HyperFrames, o Remotion nem nenhuma skill de vídeo que se ofereça: código puro. Trabalha só dentro de uma pasta nova chamada notion-carrossel/ (se já existir, cria notion-carrossel-02/ e assim por diante), com tudo dentro dela (assets/, audio/, src/, resultados/, preview.html), e não lê nem sobrescreve nada que já existe fora dela, a não ser o CLAUDE.md da raiz.
```

#### O doodle de Hogwarts · a referência é um desenho

    ![Nível 3 · o doodle de Hogwarts](capas/03-doodle-hogwarts.jpg)

    Não precisa ser um produto: pode ser um design. Aqui a referência foi um doodle do Harry Potter.

    O Claude pegou o traço, a paleta e os objetos, e o conteúdo continuou sendo o nosso.

    O guia de estilo em texto é o que separa inspiração de cópia.

**📋 Prompt · nível 3 · o doodle de Hogwarts**

```plaintext
referencia: [LINK DA SUA REFERÊNCIA DE DESIGN]

Faz um carrossel do Instagram sobre Harry Potter e a série que vai ser lançada no final do ano. Quero que misture Harry Potter e Inteligencia Artificial. Siga a referencia de design do link que enviei acima.

Segue o CLAUDE.md da pasta (as regras do carrossel vivo). Se a pasta não tiver esse arquivo, cole as regras antes deste pedido. Ignora qualquer skill de vídeo que se ofereça: código puro, um HTML por slide com window.seek(t), Playwright pra fotografar os quadros e ffmpeg pra colar. Trabalha numa pasta nova só pra este projeto e não lê nem reaproveita nada de outros projetos.
Baixa a referência pra refs/, extrai os quadros e escreve docs/guia-de-estilo.md antes do storyboard (paleta, tipografia, traço, ritmo, transições). Pega a gramática da referência, nunca os personagens nem o conteúdo dela. Escreve o BRIEF.md e o STORYBOARD.md e segue direto, sem esperar o meu OK. Salva um MP4 por slide em resultados/ e gera o preview.html.
```

### 04 · A skill: o processo vira um comando

#### Os 5 erros de iniciante no Claude Code · feito pela skill

    ![Nível 4 · feito pela skill](capas/04-cinco-erros-skill.jpg)

    Um pedido de um parágrafo: tema, público e o que você quer que a pessoa faça.

    A skill faz em ordem: brief, copy, capa, design em código, crítica e entrega. Os mesmos passos dos níveis anteriores, agora num comando.

    A gramática da skill vem em três camadas: invariantes, padrão-base e variações.

    🔗 Baixar a skill no GitHub (grátis)

**📋 Prompt · nível 4 · o pedido de um parágrafo pra skill**

```plaintext
Quero um carrossel pro Instagram da minha conta Fala IA sobre "os 5 erros de quem começa a usar o Claude Code" (contexto: ensino criação de conteúdo com Claude Code e IA, público iniciante, PT-BR). Quero que as pessoas salvem e comentem. Me entrega o BRIEF com a estrutura, a copy de todos os slides, a legenda e os PNGs dos slides renderizados em código, sem gerar imagem no Higgsfield (faz a capa tipográfica).
```

  Instalar a skill · uma linha no terminal. Depois é só abrir o Claude Code em qualquer pasta e pedir o carrossel.

```bash
git clone https://github.com/Felpborges/criador-de-carrosseis-simples.git ~/.claude/skills/criador-de-carrosseis-simples
```

### 05 · O máximo, com o Higgsfield

Até aqui tudo era desenhado em código. Agora o Claude gera as imagens antes de montar: produto, 3D, personagens, cenários e o seu rosto. É o único degrau que gasta créditos, e ele diz o custo antes de gastar.

#### NOX · Coleção Eclipse · produto e 3D gerados antes do código

    ![Nível 5 · NOX](capas/05-nox.jpg)

    Uma marca de óculos que não existe.

    Quatro óculos e o estojo gerados como foto de estúdio, com fundo removido, e o aviador em 3D de verdade, que gira, explode em pedaços e se monta de volta.

**📋 Prompt · nível 5 · NOX**

```plaintext
ANTES DE TUDO. Nesta tarefa, ignora qualquer skill instalada (HyperFrames, edição, design, motion, qualquer uma que se ofereça) e qualquer outro arquivo de instrução. A única regra que vale é o CLAUDE.md da raiz desta pasta: lê ele inteiro e segue à risca. A única ferramenta externa permitida é o Higgsfield pelo MCP, só no passo 1. Esta pasta tem outros carrosséis, projetos, imagens, storyboards e resultados de trabalhos anteriores: NÃO lê, NÃO analisa, NÃO reaproveita e NÃO cita nada disso, nem imagens já geradas. Este é um trabalho novo, feito só a partir deste prompt e do CLAUDE.md. Cria a pasta ./projetos/nox-oculos-01/ (se existir, usa o próximo número) e TUDO fica dentro dela: assets/, BRIEF.md, STORYBOARD.md, src/, audio/, resultados/ e preview.html. Única exceção ao CLAUDE.md: não espera o meu OK no storyboard; escreve BRIEF.md e STORYBOARD.md e segue direto até o fim. No Higgsfield, pode gastar até 60 créditos sem me perguntar; se a lista passar disso, para e me mostra a lista com o custo antes.

Faz um carrossel vivo de 6 slides pro Instagram de uma marca de óculos lançando uma coleção, com motion graphics completo em cima de imagens de produto geradas por IA e modelos 3D de verdade. Tem que parecer a campanha de lançamento de uma marca de moda de primeira linha. Exagera sem medo.

A MARCA
- Nome: "NOX", óculos de sol premium.
- Coleção: "COLEÇÃO 01: ECLIPSE", um drop em que a luz some e só a armação brilha.
- Peças: um aviador de metal escuro, um retangular de acetato preto, um esportivo envolvente com lente espelhada, e o estojo rígido.
- Data do drop: "SÁBADO, 10H".
- Clima: escuro, elegante, futurista, um toque de ficção científica. Cores: preto profundo, dourado escovado, âmbar da lente, com acentos brancos. Tipografia enorme, pesada e condensada.

PASSO 1: GERA OS ASSETS NO HIGGSFIELD
Usa o Higgsfield pelo MCP pra criar os visuais de verdade antes de construir qualquer coisa:
- Uma imagem de produto de cada peça (aviador, retangular, esportivo, estojo), como foto de estúdio premium: luz limpa, de frente, isolada.
- Uma imagem herói de um modelo usando o aviador, numa pose dramática, meio rosto na sombra.
- Remove o fundo de toda imagem gerada, pra cada peça virar um PNG transparente limpo, pronto pra animar em cima do motion graphics.
- Um modelo 3D do aviador (e do esportivo, se der) pra ele girar e explodir no carrossel. Se não der 3D, gera 8 ângulos do aviador (a cada 45°) pra montar o giro em sequência.
- Faz upscale do que vier mole, pra o carrossel final ficar nítido.
Me mostra cada asset conforme for criado, salva tudo em assets/ com nomes claros e gera uma folha de contato dos assets. Nunca pede texto pra imagem: todo texto é desenhado pelo código.

PASSO 2: CONSTRÓI O CARROSSEL
FORMATO
- Cada slide 1080x1350 (4:5), um MP4 por slide, exatamente 4 compassos (8 s) cada, em loop sem emenda, do jeito que o CLAUDE.md define, pra música nunca pular na troca de slide.
- O carrossel é SEM EMENDA: algum elemento sempre atravessa a borda pro slide seguinte, pra parecer uma cena só com a câmera andando.
- Pra 3D em código puro: carrega o GLB com three.js dentro do HTML, com rotação e explosão como função pura de t.

OS 6 SLIDES (ponto de partida, leva mais longe)
1. GANCHO: escuridão total. Um tremor de glitch, um fio de luz dourada contorna uma armação invisível e "ECLIPSE" se monta letra por letra, flutuando. Alguma coisa fica meio visível na borda direita, puxando pro swipe.
2. O AVIADOR: o aviador flutua em gravidade zero, derivando e girando devagar, a lente âmbar refletindo uma luz que passa. Partículas douradas orbitam em volta. Linhas de chamada animadas apontam detalhes como "lente polarizada" e "metal escovado".
3. O 3D: o aviador 3D gira 360° sob um foco de luz dramático, explode em pedaços flutuantes (lentes, hastes, ponte) e se monta de volta. Reflexo e piso brilhante embaixo.
4. A COLEÇÃO: o retangular, o esportivo e o estojo entram voando de direções diferentes e se encaixam numa grade, com rótulos numerados (01 AVIADOR, 02 RETANGULAR, 03 ESPORTIVO, 04 ESTOJO).
5. O ECLIPSE: a imagem herói do modelo; a luz da cena some num eclipse e só a armação e a lente ficam brilhando, depois a luz volta.
6. O DROP: um anel de eclipse no escuro, as peças orbitam pra dentro, "SÁBADO 10H" bate na tela em branco, com o CTA "link na bio".

REGRAS DE MOVIMENTO E SOM
- Easing de verdade, peso, parallax entre camadas, partículas douradas, tremor de câmera nos impactos, tipografia que se mexe (nunca só fade).
- Música sintetizada em código, escura e eletrônica, a 120 BPM, a mesma pros 6 slides; cada slide pega os 4 compassos seguintes. Efeitos sonoros na batida: o glitch, o whoosh da luz, o estalo da explosão do 3D, o baque do "SÁBADO 10H".
- Em todo slide, pelo menos 3 coisas se movendo ao mesmo tempo.

RÉGUA DE QUALIDADE
Antes de terminar, olha cada slide e pergunta: "isso faria alguém parar de rolar?" e "o produto é a estrela deste slide?". Se a resposta for não em qualquer um, leva mais longe.

Salva os seis MP4 em ./projetos/nox-oculos-01/resultados/slide-01.mp4 a slide-06.mp4 e gera o preview.html. No fim, me mostra a folha de contato, o teste de loop, a tabela de notas e quanto gastou de créditos no Higgsfield.
```

#### Layouts de carrossel pra roubar · com o seu rosto

    ![Nível 5 · layouts de carrossel pra roubar](capas/05-layouts-capa.jpg)

    As fotos são suas, geradas no Higgsfield a partir das suas fotos reais.

    Duas entregas no mesmo prompt: o carrossel estático (o post que você faria hoje) e o vivo, em que o quadro 0 de cada slide é exatamente o PNG estático.

    É o “antes e depois” que abre a aula.

**📋 Prompt · nível 5 · o carrossel dos layouts, com o seu rosto**

```plaintext
ANTES DE TUDO. Nesta tarefa, ignora qualquer skill instalada (HyperFrames, edição, design, motion, qualquer uma que se ofereça) e qualquer outro arquivo de instrução. A única regra que vale é o CLAUDE.md da raiz desta pasta: lê ele inteiro e segue à risca. A única ferramenta externa permitida é o Higgsfield pelo MCP, só no passo 1. Esta pasta tem outros carrosséis, projetos, imagens, storyboards e resultados de trabalhos anteriores: NÃO lê, NÃO analisa, NÃO reaproveita e NÃO cita nada disso, nem imagens já geradas. Este é um trabalho novo, feito só a partir deste prompt, do CLAUDE.md e da referência que está em ./projetos/layouts-de-capa-01/refs/referencia/. TUDO deste trabalho fica dentro de ./projetos/layouts-de-capa-01/: refs/, docs/, assets/, BRIEF.md, STORYBOARD.md, src/, audio/, resultados/ e preview.html. No Higgsfield, pode gastar até 60 créditos sem me perguntar; se a lista passar disso, para e me mostra a lista com o custo antes.

Este trabalho tem DUAS entregas, nesta ordem:
A) o carrossel ESTÁTICO: 10 slides em PNG, 1080x1350, do jeito que eu postaria hoje.
B) o carrossel VIVO: os mesmos 10 slides em MP4, em que o quadro 0 de cada slide é EXATAMENTE o PNG da entrega A (pixel por pixel, mesma arte, mesma posição de cada elemento) e o resto é o movimento. É o par "antes e depois" da aula: o estático e o vivo têm que ser a mesma coisa, só que um se mexe.

Faz um carrossel de 10 slides pro Instagram com o meu rosto, no formato de um post editorial de design: "a mesma capa, oito layouts". Tem que parecer o post de um diretor de arte de primeira linha. A referência (as 10 capturas em refs/referencia/ e o LEIA.md com a legenda original) é a base de TUDO: paleta, tipografia, grade, ritmo dos slides, o jeito de numerar, o cartão de cada layout, a barra de veredito. Pega a gramática dela. O conteúdo é o mesmo assunto, em português, com as minhas fotos e o meu nome.

QUEM EU SOU
- Felipe Borges, criador do canal "Fala IA": ensino a criar conteúdo com Claude Code e IA. Handle: @felipeborgesfalaia.
- Rodapé de todo slide, como na referência: "@felipeborgesfalaia" à esquerda e "criador · fala ia" à direita, em mono pequeno.

O ASSUNTO (o mesmo da referência, em português)
- Tese: a maioria refaz a capa inteira quando o problema nunca foi a capa. Foto nova, cor nova, fonte nova, e continua chapado. A imagem estava boa. O texto estava no lugar errado.
- Oito layouts, cada um com nome. Quando um layout tem nome, você para de desenhar e começa a escolher, e escolher leva quatro segundos.
- Os oito, em português, com a frase de uso e o veredito da barra laranja:
  01 A PILHA · "o que sempre funciona" · tudo numa coluna só, embaixo à esquerda; o texto fica baixo, a imagem respira em cima; pra qualquer capa que você não sabe por onde começar · barra: "Se não sabe qual escolher, é este."
  02 A FAIXA · "dá às palavras um espaço só delas" · uma faixa sólida atravessa o meio segurando todo o texto; imagem em cima e embaixo; pra capa com foto cheia demais pra ler por cima · barra: "Quando a foto não cala a boca, para de brigar com ela."
  03 A METADE · "meio imagem, meio cor" · a imagem fica com uma metade, a cor sólida com a outra; todo o texto mora na metade de cor; pra capa sem espaço limpo em canto nenhum · barra: "Para de disputar espaço com a foto. Pega metade."
  04 A SOBREPOSIÇÃO · "faz das palavras parte da cena" · o texto senta sobre a imagem com intenção; o contraste é o seu melhor amigo; pra quando tem espaço limpo, usa com confiança · barra: "Faz parecer que sempre esteve junto."
  05 O CANTO · "simplicidade cria impacto" · todo o texto vive num canto; o resto do quadro fica livre; pra equilíbrio e respiro visual · barra: "Simplicidade cria impacto."
  06 A LINHA BAIXA · "deixa a imagem liderar" · uma linha fina de texto ao longo do pé; a imagem fica com o holofote; sutil não quer dizer fraco · barra: "Força na contenção."
  07 A MOLDURA · "constrói o contêiner" · o texto dentro de uma moldura; cria estrutura e foco; perfeito pra imagem cheia ou dinâmica · barra: "Limite deixa tudo mais forte."
  08 O SOCO · "uma palavra, impacto máximo" · a palavra-herói fica enorme, o resto fica pequeno; a atenção vai pra onde deve · barra: "Na dúvida, dá o soco."
- CTA: "comenta LAYOUT e eu te mando o guia completo: quando usar cada um, quando não usar, e o erro que mata." Rodapé: "precisa estar seguindo pra receber".

PASSO 1: GERA AS FOTOS NO HIGGSFIELD, COM O MEU ROSTO
Usa o Higgsfield pelo MCP com o meu rosto: as fotos de referência estão em a pasta com as minhas fotos (fotos/ dentro do projeto) (use-as como referência de identidade em toda geração; se eu tiver um Soul ID treinado, usa ele). São três cenas, todas fotográficas, luz de fim de tarde, quentes, cinematográficas, em 4:5 (1080x1350) ou maior:
1. A CAPA: eu agachado ou sentado no chão de uma paisagem aberta (uma estrada deserta, um descampado de terra, luz de golden hour, céu escurecendo no alto), segurando um carrossel impresso nas mãos, com oito folhas impressas espalhadas no chão na minha frente, em leque. As folhas podem vir em branco ou borradas: o conteúdo delas eu desenho em código por cima. Roupa escura simples, olhando pra câmera, sem sorriso forçado.
2. AS "MESMAS CAPAS" (as fotos que recebem os oito layouts): QUATRO cenas minhas em movimento, cinematográficas, na mesma luz, cada uma usada em dois cartões de layout seguidos (01 e 02, 03 e 04, 05 e 06, 07 e 08), pra o carrossel não repetir a mesma foto oito vezes. Exemplos: eu correndo num campo aberto ao pôr do sol; eu em cima de um carro antigo numa estrada; eu numa duna ou numa pedra à beira-mar; eu num píer. Em todas eu fico pequeno no quadro, com bastante céu e espaço vazio pra o texto, porque cada foto precisa ter espaço limpo em cima, embaixo e nas laterais pra os layouts funcionarem.
3. O CTA: eu sentado numa cadeira, de perfil ou três quartos, na frente de um quiosque ou bar de praia com luz quente acesa, céu de fim de tarde, mar ou campo ao fundo, espaço livre pro texto no alto.
Regras: duas variações por cena, me mostra todas e escolhe a melhor de cada. Se o rosto vier diferente do meu, gera de novo só aquela. Faz upscale do que vier mole. Nunca pede texto pra imagem: todo texto é desenhado pelo código. Salva em assets/ com nomes claros e me mostra uma folha de contato das escolhidas. Além das fotos completas, gera a versão com fundo removido de mim nas cenas 1 e 3 (PNG transparente), pra animar em camadas no passo 3.

PASSO 2: O CARROSSEL ESTÁTICO (entrega A)
Primeiro escreve docs/guia-de-estilo.md com a perícia da referência: paleta em hex (o bege de papel com textura de linho, o preto do título, o laranja do círculo e da barra, o creme do texto sobre foto), tipografia (uma grotesca pesada pro título e pro número, uma serifa itálica pra palavra "carrossel" e pros "layouts", uma mono pros rótulos; escolhe fontes livres parecidas), a grade de cada slide (círculo com o número em cima à esquerda, título grande, subtítulo, o cartão da capa à esquerda, três frases curtas separadas por fios à direita, a barra laranja de veredito no pé), e o ritmo (a capa fotográfica, oito cartões iguais em estrutura, o CTA fotográfico fechando). Depois escreve BRIEF.md com os 10 slides em português.
Então desenha os 10 slides em código (um HTML por slide, texto de verdade desenhado pelo código, as fotos como camadas) e exporta o quadro 0 de cada um como PNG 1080x1350 em resultados/estatico/slide-01.png a slide-10.png, mais uma folha de contato com os dez. Em cada cartão de layout, a "mesma capa" (a cena 2) aparece com o título "CAPA" e "layouts" dispostos naquele layout, em português: "a mesma capa, oito vezes" / "CAPA" / "layouts" / "onde o texto senta". Respeita as regras do CLAUDE.md que valem pro estático: margem de 72 px, nada nos dois cantos do Instagram, uma cor principal e uma de destaque, texto na cor de destaque só acima de 90 px.
Me mostra a folha de contato e segue direto pro passo 3, sem esperar o meu OK (o estático fica salvo como está: ele é o "antes").

PASSO 3: O CARROSSEL VIVO (entrega B)
Depois do OK: escreve STORYBOARD.md na grade de 120 BPM (capa e CTA com 8 s, os oito cartões com 6 s cada), com o quadro 0 de cada slide igual ao PNG aprovado, e o movimento voltando ao repouso no fim pra emendar no quadro 0. Ideias de movimento, no espírito da referência (editorial, contido, nada de explosão):
- Capa: a câmera empurra devagar sobre a foto (parallax entre o fundo, eu recortado e as folhas no chão); as oito folhas no chão "acendem" uma a uma na batida, cada uma mostrando o seu layout em miniatura; o "carrossel" em serifa entra com um leve estica-e-achata; a seta de swipe pulsa.
- Cada cartão de layout: o círculo com o número carimba com peso; o título entra em duas batidas; dentro do cartão da capa, o texto SE REORGANIZA do layout anterior pro layout deste slide (as palavras deslizam de onde estavam pra onde este layout manda, com suavidade), que é a tese do post em movimento; as três frases da direita entram uma por batida com os fios se desenhando; a barra laranja carimba no tempo forte com um "tchac".
- Algo atravessa a borda entre os slides: o cartão da capa sai pela direita e entra pela esquerda do seguinte, já começando a reorganizar o texto.
- CTA: parallax da cena, a luz do quiosque pisca na batida, "comenta LAYOUT" digita letra a letra, "precisa estar seguindo" pulsa no fim.
- Som: música sintetizada em código, quente e minimalista, a 120 BPM, a mesma pros 10 slides (cada slide pega os compassos seguintes); efeitos na batida: o carimbo do número, o deslizar do texto, o "tchac" da barra, as teclas do CTA.
Renderiza um MP4 por slide em resultados/slide-01.mp4 a slide-10.mp4, gera o preview.html e me mostra a folha de contato, o teste de loop, o teste "quadro 0 = PNG estático" (a diferença entre os dois tem que ser zero) e a tabela de notas. No fim, me diz quanto gastou de créditos no Higgsfield.

RÉGUA DE QUALIDADE
Antes de me mostrar cada entrega, olha cada slide e pergunta: "isso parece o post de um diretor de arte?" e "no vivo, o movimento serve à ideia do layout ou é enfeite?". Se a resposta for não, leva mais longe ou tira.
```

#### A magia chegou · uma referência de motion e personagens no Higgsfield

    ![Nível 5 · A magia chegou](capas/05-magia-chegou.jpg)

    Uma referência de motion graphics virou guia de estilo, e cada personagem ganhou uma ficha pra continuar o mesmo em todos os slides.

    Castelo, velas, carta, varinha e a esfera que se estilhaça: tudo gerado, recortado e animado em camadas.

**📋 Prompt · nível 5 · A magia chegou**

```plaintext
Vamos fazer um carrossel vivo seguindo o CLAUDE.md, com uma referência forte e com personagens e cenários criados no Higgsfield. Sem skill: só as regras do CLAUDE.md e este pedido.

Importante, antes de tudo: esta pasta tem outras tentativas (imagens, vídeos, docs, storyboards de prompts anteriores). NÃO analisa, NÃO reaproveita e NÃO cita nada do que já existe aqui, nem imagens já geradas. Este é um trabalho novo, feito só a partir deste prompt e do CLAUDE.md da raiz.

Pasta do projeto: cria ./projetos/hogwarts-ia-01/ (se já existir, usa o próximo número livre: -02, -03…) e me diz qual pasta criou. TUDO deste trabalho fica dentro dela: refs/, docs/, assets/, audio/, src/, resultados/, preview.html e um README.md dizendo o que é. Nada é salvo fora dela, e nada de fora dela é lido, a não ser o CLAUDE.md da raiz. Em todo passo abaixo, os caminhos são relativos a essa pasta.

A referência: [LINK DA REFERÊNCIA]
O vídeo dela: [LINK DO VÍDEO] (o yt-dlp baixa). Se a página tiver GIFs e imagens em alta, baixa também.

O tema: Hogwarts, magia e os personagens da saga como metáfora pra inteligência artificial. A referência é a base de TUDO: paleta, luz, tipografia, movimentos de câmera, transições, ritmo das batidas, os elementos que aparecem (velas, cartas, varinhas, o castelo, a esfera que se estilhaça, o que mais houver) e os personagens. O Higgsfield cria a versão dele de cada personagem e de cada cenário, inspirada com força na referência, mas são imagens novas. Nas imagens, não usa o logo nem a fonte oficial da saga: o título é desenhado pelo código, com uma fonte livre parecida.

1. Referência. Baixa o vídeo pra ./refs/referencia.mp4 e as imagens e GIFs da página pra ./refs/imagens/. Extrai um quadro a cada 0,5 s em ./refs/frames/. Estuda tudo.

2. Perícia da referência. Escreve ./docs/guia-de-estilo.md com três partes:
   - Estilo: paleta (hex), a luz (de onde vem, como pulsa, como revela), tipografia (serifa com relevo e brilho; escolhe uma fonte livre parecida), textura e grão, profundidade.
   - Movimento: cada transição e cada gesto de câmera do vídeo, com o tempo (quando a vela entra, como a carta voa, como a esfera se estilhaça, como o título se revela), e o ritmo: onde caem as batidas, quanto dura cada cena.
   - Elenco e elementos: lista de todos os personagens e objetos que aparecem, com uma descrição visual de cada um (idade, roupa, cabelo, acessórios, expressão, luz), sem usar nomes: só descrição.

3. A história, adaptada. Escreve BRIEF.md com os 5 slides, cada um ligando um elemento da saga a uma peça da IA. Ponto de partida (ajusta se achar melhor):
   1. Gancho: o castelo ao longe, velas flutuando, e o título "A MAGIA CHEGOU." revelado pela luz. Rodapé: "e ela se chama IA · arrasta".
   2. A carta de convite chega pela coruja: "o convite é o acesso". Hoje qualquer um recebe a carta: o Claude Code é a escola.
   3. A varinha escolhe o bruxo: "a varinha é o prompt". O jovem bruxo recebe a varinha e a ponta acende; o prompt certo escolhe o resultado.
   4. A aula do mestre: "os feitiços são as skills, e o livro de regras é o CLAUDE.md". O mestre de barba longa abre o livro antigo; um feitiço de uma linha aparece como texto: "/carrossel-vivo".
   5. A esfera se estilhaça e revela a chamada: "comenta a palavra FEITIÇO" e eu te mando o grimório (os prompts). A caixa de comentário digita sozinha, o botão acende na última batida.

4. Imagens no Higgsfield. Lista tudo o que precisa gerar com o custo em créditos e gera todas as fases de uma vez (fichas, fundos, objetos), sem parar entre elas. Regras:
   - Primeiro uma ficha de personagem pra cada personagem (o jovem bruxo, o mestre, a coruja, e quem mais a história pedir): uma imagem de referência por personagem, descrita a partir do guia (nunca pelo nome), na luz da referência. Me mostra as fichas e segue (não precisa esperar o meu OK). Depois, toda cena com aquele personagem usa a ficha dele como imagem de referência, pra ele continuar o mesmo em todos os slides.
   - Fundos em 4:5 (1080x1350): o castelo, o salão com velas, a mesa com o livro, o céu noturno. Sem texto nenhum.
   - Personagens e objetos (a varinha, a carta, a coruja, a esfera, as velas, a pena, o livro) em fundo liso e uniforme, pra recortar e animar separados. A esfera também em versão estilhaçada, em pedaços separados, pra animar o estilhaço em código.
   - Todo texto do carrossel é texto de verdade, desenhado pelo código. Nunca pede texto pra imagem.
   - Se o gerador recusar um pedido, reescreve só com descrição visual, sem nomes.
   Salva em ./assets/ com nomes claros e me mostra uma folha de contato das imagens antes de seguir.

5. Storyboard. Escreve STORYBOARD.md pros 5 slides na grade de 120 BPM, cada slide em compassos inteiros (6 ou 8 s): pra cada slide, as camadas (fundo, personagens recortados, objetos, texto), o que se mexe em cada batida, a câmera, a luz, o som. Cada transição do vídeo de referência que fizer sentido entra aqui adaptada (a carta voando, a vela revelando, a esfera estilhaçando). O quadro 0 de cada slide é a capa. Me mostra e segue direto pro código e pro render, sem esperar o meu OK.

6. Depois do OK: constrói em camadas, código puro, um MP4 por slide. Câmera lenta e flutuante como na referência, profundidade entre as camadas, poeira de luz. Música: extrai a trilha original do vídeo de referência (refs/referencia.mp4) pra audio/musica-real.wav, mede as batidas de verdade e usa ela nos slides (cada slide pega os compassos seguintes; se precisar, estica sem mudar o tom pra fechar em 120 BPM). Guarda também uma versão com trilha sintetizada em audio/sintetizado/, porque a original tem direitos autorais e o Instagram pode silenciar o post. Efeitos sonoros na batida: o sopro da vela, o bater de asas, o estalo da varinha, o estilhaço. Folha de contato, teste de loop, teste de celular, crítica com notas (inclui "fidelidade à referência" e "consistência dos personagens"), correção. Salva em resultados/slide-01.mp4 em diante, dentro da pasta do projeto, e gera o preview.html lá também. No fim, me mostra o caminho completo da pasta, a lista dos arquivos entregues e abre o preview.html.

Sem framework de vídeo (nada de HyperFrames nem Remotion, e ignora qualquer skill de vídeo que se ofereça): código puro, um HTML por slide com window.seek(t), Playwright pra fotografar os quadros e ffmpeg pra colar. Um MP4 por slide, 1080x1350, 30 fps, loop em compassos inteiros, quadro 0 pronto, margem de 72 px, texto sempre desenhado pelo código.
```

### 06 · O sistema

O Agentic OS Design: o sistema agêntico de design, com a skill completa dentro. Perícia da referência, as imagens no Higgsfield, a música escolhida e a crítica em rodadas. É o que os alunos do curso recebem.

### 07 · O processo que aprende com você

Todo carrossel que você aprova vira modelo. Antes de desenhar cada slide, a skill abre de três a seis exemplos do seu acervo, da mesma posição e do mesmo fundo, e tira um atributo de cada.

- Aprovou, salvou. Uma linha no terminal guarda os slides e classifica cada um por posição (capa, slide 2, regra, virada, CTA).

- Antes de desenhar, ela consulta o que você já aprovou.

- Você escreve a lição, não o código: no licoes.md, uma linha por slide dizendo o que ele ensina.

**📋 Salvar um carrossel aprovado como modelo · uma linha**

```bash
node ~/.claude/skills/criador-de-carrosseis-simples/scripts/acervo.mjs add ./projetos/cinco-erros-claude-code-skill \
  --post 101 --titulo "os 5 erros de iniciante no Claude Code" \
  --posicoes capa,slide2,regra,regra,regra,regra,regra,virada,cta --destaques 1,2,3,8,9
```

### 📲 Como publicar

1. No celular, crie um post e escolha os vídeos na ordem.

1. Não adicione música do Instagram por cima: o som já está no vídeo.

1. A capa de cada slide é o primeiro quadro do vídeo. Por isso o quadro 0 tem que ser um design pronto.

1. Confira no celular: o contador “1/5” fica em cima à direita e o ícone de som embaixo à direita. Nada de texto nesses cantos.

### 🔗 Links

#### A skill

- Criador de carrosséis simples · GitHub (grátis)

#### Ferramentas

- Claude Code

- Playwright: o navegador sem janela que fotografa os quadros (grátis)

- FFmpeg: cola os quadros em MP4 (grátis)

- Higgsfield: as imagens do nível 5 (gasta créditos)

- ACE-Step 1.5: música gerada no seu computador (opcional)

- HyperFrames: framework de vídeo em HTML (opcional; a aula vai de código puro)

  Todos os carrosséis desta página foram feitos com Claude Code em código puro.
