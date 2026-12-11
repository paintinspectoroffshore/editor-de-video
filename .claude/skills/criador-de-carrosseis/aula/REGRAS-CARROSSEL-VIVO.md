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
