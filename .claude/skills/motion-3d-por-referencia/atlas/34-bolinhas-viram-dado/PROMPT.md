<!-- lei-do-mundo -->
LEI DO MUNDO NOVO (regra imutável, vale acima de qualquer linha abaixo)
- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.
- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.
- Deste card, proibido repetir: pote de vidro, 24 horas, 96 bolinhas e qualquer outro objeto, cenário, personagem ou texto do exemplo.
- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.
- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.
- O que este exemplo empresta: unidades iguais que saltam para uma grade e empilham em torres, cada uma valendo uma quantidade.
- Passo a passo: `python 00-Sistema/01-Bin/mundos.py 3D-34`.
<!-- /lei-do-mundo -->

Quero um motion graphic 3D no estilo "Dados em esferas (unidade contável)", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: 96 bolinhas brancas caem num pote de vidro, saltam para uma grade 12 × 8 já coloridas por categoria e depois empilham em quatro torres que formam um gráfico de barras; cada bolinha vale 15 minutos e as 96 fazem 24 horas.

## Meu tema

- **O total e a unidade:** [Ex.: 100 pessoas, 1 bolinha = 1%.]
- **As categorias:** [Até 5, com quantidade e cor.]
- **Frase final:** [Duas linhas.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Bolinhas que viram gráfico).**

## O visual

- InstancedMesh de esferas brilhantes com cor por instância.
- Três estados (pote, grade, torres) ligados por arcos com atraso por índice/camada.
- Estúdio claro e frio, sombras macias, câmera de cima para a grade e baixa para as torres.
- Luz e materiais PBR com sombra macia; câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Raio 0,28; grade 12 × 8 com passo 0,64; torres 2 × 2 por camada em x = −3, −1, 1, 3; pote raio 1,65 × 3,4 (transparente 0,16, sem transmissão).
- Categorias: 32 #5b6cff, 32 #ff6b5e, 8 #ffc23d, 24 #22c3a6 (a última pulsa no fim).
- Tempos: chuva desde 0,35 s, 0,013 s entre bolinhas, g = 30, restituição 0,3; grade desde 2,9 s (0,012 s entre elas, voo 0,75 s); pote afunda 3,5–4,3 s; torres desde 5,0 s (0,03 s por camada); fecho 7,0 s.
- Câmera: frente (elevação 17°) → de cima (62°, 2,7–3,9 s) → baixa (22°, 4,7–6,0 s) e +6° no fim; azimute −6° → 4° e depois −22°; distância 14 → 15,5 → 13,8 (+1,5).

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
