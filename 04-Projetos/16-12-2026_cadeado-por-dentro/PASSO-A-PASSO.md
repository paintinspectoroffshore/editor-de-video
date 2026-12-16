# Passo a passo · card RS-01

LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: foguete, nave, órbita e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.

- [ ] **1. Entender o pedido**: Escreva em 5 linhas: tema, para quem é, emoção, o que a pessoa deve entender no fim, formato e duração. Veio roteiro pronto? Use as frases como estão. Veio só o tema? O roteiro nasce no passo 4.
  - Prova: as 5 linhas no topo do ROTEIRO.md
- [ ] **2. Ler o estilo**: Leia as skills `direcao-de-arte` e `estilos-github-4` e veja o exemplo do card RS-01 (Objeto no pedestal (museu)). Anote só o look. Liste à parte tudo o que existe no mundo dele.
  - Prova: look medido e lista do que é proibido
- [ ] **3. Criar a pasta**: crie 04-Projetos/<DD-MM-AAAA>_<slug>/ e siga a skill `estilos-github-4`, depois rode `python 00-Sistema/01-Bin/mundos.py pasta <slug> RS-01`.
  - Prova: pasta em 04-Projetos/ com PASSO-A-PASSO.md
- [ ] **4. Escrever o roteiro**: Pesquise 2 fontes por fato e escreva o ROTEIRO.md com uma linha numerada por fala (`1. …`). Vídeo sem voz: escreva uma cena por linha.
  - Prova: ROTEIRO.md aprovado pelo dono
- [ ] **5. Inventar o mundo**: Rode `python 00-Sistema/01-Bin/design_check.py novo <slug>` e preencha, para cada fala: metáfora, cenário próprio, 2 ou mais objetos novos, ação na palavra certa, luz e ponte para a próxima.
  - Prova: `design_check.py <slug>` com ✓
- [ ] **6. Desenhar a prancha**: Um quadro parado por fala numa folha só, previa/_PRANCHA.jpg. Sem ler o texto, cada quadro tem de contar a sua frase.
  - Prova: autoconferência marcada e `Prancha conferida: sim`
- [ ] **7. Produzir**: Monte as cenas do DESIGN.md com a técnica do card: skill estilos-github-4: ler a seção RS e trocar todo o mundo do exemplo → leva4.py quadros <slug> 1,4,8 (conferir parado) → voz Well (padrao01.py voz) → leva4.py render <slug>.
  - Prova: mosaico da prévia aprovado pelo dono
- [ ] **8. Conferir**: Compare com o exemplo lado a lado: o look tem de parecer e o mundo não pode ter nada igual. Confira também os textos em PT-BR e a fonte de cada número.
  - Prova: `design_check.py <slug> --final` com ✓
- [ ] **9. Entregar**: Final em −14 LUFS e `python 00-Sistema/01-Bin/enviar.py reel <slug>`, só depois da prévia aprovada.
  - Prova: post na fila do Hermes, esperando o ok do dono
