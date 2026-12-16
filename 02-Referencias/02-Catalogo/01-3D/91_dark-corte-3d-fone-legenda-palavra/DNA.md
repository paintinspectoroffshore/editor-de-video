# DNA 91 · Dark, corte 3D de fone + partículas de som + legenda por palavra com caixa de seleção

> Estudo, não cópia. **Personagem/avatar do canto inferior omitido por pedido** (só objetos, estrutura e realidade gráfica). Selo do autor omitido (o post cita uma ferramenta própria do autor: omitida). Nomes de marca (AirPods, iPhone) são o assunto. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 1,7 s), `transcricao.txt` (inglês, ~200 palavras), `_tecnico.txt`.

## Ficha
- 82,2 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −17,1 dB médio / pico −1,0 dB; total −17,0 / −0,7. Medido, **não ouvido**.
- **1 corte duro** (64,6 s, troca para modo claro). Todo o resto = **câmera 3D contínua com transições por morph/dissolve** (a cena "se transforma" no próximo objeto/escala); ~1 enquadramento novo a cada 1,7–3 s.
- Fala: inglês, ~2,5 palavras/s, voz masculina calma de professor; frases curtas que terminam com queda ("…and that is what you hear as silence.").
- Descrição do post: título + "Follow for more" (convite curto). Sem hashtag lotada.

## Tipos de objeto 3D (inventário)
- **Fone intra-auricular branco** (hero): casca branca fosca com "vidro fumê" translúcido para mostrar o interior (microfone externo, microfone interno, driver/alto-falante, chip dourado/prata, fita de contato dourada); ponta de silicone translúcida cinza.
- **Anatomia (corte sagital)**: cabeça/orelha em **silhueta cinza-escuro `#2A2A2A`** com canal auditivo, tímpano e ossículos em marfim `#E6DFD0` (martelo/bigorna), vasos em vermelho-vinho `#7A2A2A` (só no 1º plano, em foto-textura).
- **Fonte do ruído**: turbina de avião (ventilador metálico cinza `#9AA0A6` com pás), **janela de avião** (moldura preta com vidro e turbina vista de fora em foto), assento (silhueta).
- **Partículas de som**: milhares de pontos (areia dourada) que representam **moléculas de ar**; densidade alta = pressão alta. **Ondas**: linha sinusoidal laranja (ruído) e azul (anti-ruído) como "fio de luz".
- **Chip** (H1) em seção: PCB `#0B1A33` com onda azul no display, bordas douradas.
- **Objetos de contexto**: iPhone (UI real das Configurações e do Fit Test), cartão de compartilhamento, retratos pequenos circulares (pessoas) para "voz de quem fala ao lado".
- **Estética**: render fotorrealista de produto + **ilustração científica** (labels, escalas). Mistura "foto + 3D + gráfico".

## Materiais e luz
- **Casca branca**: plástico fosco PBR `#F2F2F2` (roughness 0,45), difuso suave; zona translúcida = vidro `#1B1B1B` alpha 60 % com Fresnel forte (borda clara).
- **Silicone**: translúcido cinza `#9A9A9A` com subsurface leve.
- **Metal dourado** (contatos, chip): `#C9A24B` metalness 1, roughness 0,3; **aço** `#B5B8BA`.
- **Partículas**: emissivas `#F5B431` (ouro) com alpha 70 %, tamanho 2–3 px, bloom 0,3; **anti-ruído azul** `#3C7BFF` (cor aproximada, vista 16–45 s) no mesmo sistema; células com pico = 5× de densidade.
- **Iluminação**: fundo `#0F0F0F` (média medida 73 % da tela em 3 s), key light branca fria de cima-esquerda + rim laranja quente atrás (cor do ruído), reflexos de softbox no branco; vinheta de 18 %.
- **Modo claro** (65–73 s): fundo `#F9F9F9` com sombra leve; o mesmo modelo re-renderizado em branco puro (mostra o "vazamento" de ruído por um vão com partículas douradas escapando) — a troca de tema marca a virada "o ajuste importa".
- **Vermelho `#D80828`** aparece só em ícones da UI e retratos de arquivo (não como cor de marca da cena).

## Câmera e **cortes de escala** (macro → micro → anatomia)
1. 0–4,3 s plano **médio-largo** horizontal: turbina → fone → tímpano em linha (mostra o caminho do som: "engine noise → anti-noise → eardrum").
2. 4,3–9,4 s **close** no fone na ponta de silicone; fundo some, começam partículas.
3. 9,4–23 s **dolly + corte transparente** para mostrar microfone/driver; labels de 1–2 palavras ("microphone", "speaker", "chip").
4. 23–38 s **zoom extremo ao chip** (display de onda), depois volta ao canal.
5. 38–43,8 s **dentro do canal**: câmera avança até o tímpano (3 cm de campo) com partículas de ar mais densas, o ruído e o anti-ruído se encontram e **as partículas ficam uniformes** (silêncio visualizado como "areia parada").
6. 43,8–56 s segundo microfone: **corte/seção** novamente; cartão "AirPods Pro, 2019" com **número grande "200 times per second"** (60 px bold, fonte e data abaixo, 11 px).
7. 56–64,6 s volta ao avião (janela) com retratos de pessoas (voz × motor); gráficos de onda sobrepostos.
8. 64,6–72,8 s (modo claro): vazamento no encaixe; UI do iPhone sobe de baixo (UI real, 60 % de altura).
9. 72,8–82 s fecha com o avião e o fone; cartões de compartilhamento (UI) surgem sobre o plano.
- **Distância de câmera**: de ~50 cm (plano geral do fone) até 5 mm (membrana) = 100× em ≈ 15 s, sempre por *morph/dissolve*, sem corte seco.
- Movimento: dolly-in 3–8 %/s, órbita 15–35°, rotação suave de objeto 8°/s; sem shake; lente 50–85 mm equiv., DOF raso.

## Legenda (palavra por palavra com "caixa de seleção" estilo editor)
- **Posição**: topo, **y≈19 %** (≈ 245 px de 1280), centrada em X, largura máx. 88 %, 1–2 linhas; **fixa**, não acompanha o objeto.
- **Fonte**: sans humanista **SemiBold** (Inter/SF Pro) ≈ 34 px, branca `#FFFFFF`; **palavras já faladas ficam acesas branco 100 %**, a que será falada fica **cinza 45 %** (`#8A8A8A`), e a palavra atual ganha **destaque em caixa**.
- **Caixa de seleção**: retângulo de contorno azul `#3B6FF0` 1,5 px com cantos retos e **4 alças-pontinhos** Ø7 px (círculo branco com contorno azul) nos cantos — igual a elemento selecionado no Figma/Canva; aparece só em **palavras-chave** (1 a 2 por frase, ex.: "silent", "blocking", "removing", "cancel").
- **Emoji/ícone inline** pontual (🎤 antes de "microphone") 28 px.
- Cada palavra faz fade-in 0,08 s; quebra de linha estável (não "pula"); duas linhas quando frase ≥ 28 caracteres.
- **Rótulos do objeto** (labels): sans fino 12–13 px branco `#FFFFFF` 85 %, minúsculo, **linha de chamada 1 px branca 60 %** (reta, 45° ou 90°, com ponto Ø4 px na ponta no objeto); usar 1–2 por plano ("microphone", "chip", "speaker", "second sound", "engine noise", "eardrum", "H1 chip"); alguns em laranja `#F5B431` ou azul `#3C7BFF` para identificar o tipo de onda.
- **Micro-nota de honestidade** (rodapé, 10–11 px cinza `#7A7A7A`, y≈79 %, x≈2–6 %): "Illustrative", "Not to scale", "Slowed down", "Magnified illustration", "Sound shown in colour, invisible in air" — **uma por cena**, sempre que a imagem simplifica a realidade.
- **Cartão de dado**: número gigante branco 64 px + legenda 14 px + **fonte e data** ("Apple, 28 October 2019" estilo) — cumpre "todo número na tela com fonte".

## Estrutura do roteiro explicativo (esqueleto, não a frase)
1. **0–4,8 s Paradoxo**: "[Produto] consegue [feito impressionante] e NÃO é por [explicação óbvia]." (crença quebrada)
2. **4,8–6,3 s Pergunta única**: "Então para onde vai o [problema]?"
3. **6,3–15,2 s Resposta em 3 frases (tese)**: não some, "toca outro som por cima", "escuta e toca o oposto".
4. **15,2–22,6 s Cenário-âncora** ("imagine que você está num avião…") + definição física de som em 1 frase.
5. **22,6–39,6 s Mecanismo passo a passo (microfone → chip → alto-falante)**; cada passo com 1 enquadramento + 1 label; nome técnico entra só aqui ("anti-noise", dito pela marca).
6. **39,6–43,8 s Clímax visual**: as duas ondas se somam → silêncio ("é isso que você ouve como silêncio").
7. **43,8–51,7 s Limite/refino**: "a cópia nunca é perfeita → 2º microfone corrige".
8. **51,7–56,2 s Prova numérica com fonte** ("corrigido 200× por segundo").
9. **56,2–64,7 s Contraexemplo**: por que apaga motor e não voz (previsível × variável).
10. **64,7–75,4 s Utilidade prática**: por que o encaixe importa + onde testar no celular (nome do teste).
11. **75,4–78,6 s Recapitulação em 1 frase simétrica** (fecha o paradoxo do gancho).
12. **78,6–82 s CTA duplo**: "siga" + "mande pra quem [nunca tira o produto]" (compartilhar com perfil específico).
- Regra: **1 conceito por 3–4 s; cada ideia nova troca o enquadramento**; analogias do cotidiano antes do mecanismo.

## Movimento / easing
- Partículas: campo de 8–12 mil pontos animado em GPU; deslocamento senoidal `x += A·sin(2πf t − k z)`; amplitude mapeada ao ruído; zonas de interferência com contraste (azul+ouro = cancelamento → partículas "param").
- Ondas-linha: stroke 3 px `#F5B431`/`#3C7BFF`, desenham da esquerda p/ direita em 1 s, brilho 0,4.
- Cutaway: casca vira translúcida por `opacity 1→0,25` em 0,5 s (revela interior).
- Transições entre cenas: **morph** (shape tween) + crossfade 0,4 s; troca de escala por **zoom contínuo com blur radial** (3 px) nos 5 quadros centrais.
- Número "200": count-up 0→200 em 0,8 s `easeOutExpo`.

## Áudio
- 0–3 s: média −17,1 dB / pico −1,0 dB, **voz no frame 0** (afirmação direta). Provável trilha ambient/pad baixa e sub-grave; whoosh nos morphs; "pop" de UI no iPhone; **ruído de turbina** como som de fundo que **desaparece** (técnica de "silêncio sonoro") quando o cancelamento é mostrado (39,6 s) — recomendado, não ouvido.

## Gancho e retenção
- **Motor**: **A** (crença quebrada: "não é bloquear o som") com **B** leve (200×/s) e pergunta aberta imediata ("para onde vai o ruído?").
- Retenção: (1) paradoxo + pergunta nos primeiros 6 s; (2) tese entregue cedo (15 s), o resto é aprofundamento em camadas (cada camada abre uma micro-pergunta: "mas a cópia nunca é perfeita"); (3) contraexemplo ("por que não apaga voz?") evita sensação de propaganda; (4) tema claro no fim para "reset" visual; (5) recapitulação simétrica fecha o loop.
- **Convite**: seguir + enviar a alguém específico (compartilhamento nominal).

## Como recriar sem copiar
1. **Tema**: escolher 1 objeto-hero próprio (instalador, pendrive, pacote, "cubo de código") — nunca reutilizar o fone/modelo.
2. **Pipeline**: Three.js/R3F dentro do Remotion (partículas GPU) ou Blender Eevee (GTX 750: 720×1280, 2–3 s/quadro). Cena preta `#0F0F0F` + key `#FFFFFF`, rim `#F5B431`.
3. **Materiais**: casca branca PBR + vidro fumê; partículas ouro `#F5B431`; anti-onda azul `#3C7BFF`; silhueta cinza `#2A2A2A` para corpo/contexto.
4. **Câmera**: 8–12 enquadramentos por 30 s; zoom 100× em 15 s por morph; sem corte seco (reservar 1 corte para a virada de tema).
5. **Legenda**: Inter 600 34 px, topo y 19 %, palavras acesas/apagadas (branco/`#8A8A8A`), caixa de seleção azul `#3B6FF0` 1,5 px com 4 alças Ø7 px nas palavras-chave (marcar `[palavra]` no roteiro).
6. **Labels**: Inter 400 12 px, linha 1 px `rgba(255,255,255,.6)`, ponto Ø4 px; máx. 2 por plano; **micro-nota de honestidade** (11 px, `#7A7A7A`, y 79 %) em toda cena simplificada.
7. **Número com fonte** (60 px + 14 px + fonte/data) 1 vez, entre 50–60 % do vídeo.
8. **Roteiro**: use o esqueleto de 12 etapas acima, 2,5 palavras/s, 70–85 s, **1 conceito/3–4 s**.
9. **Áudio**: voz −16 dB; som ambiente que **some** no clímax; whoosh nos morphs; pad −28 dB.
10. Adaptação X-GO: "como um projeto do GitHub vira um instalador de 1 clique" com **partículas = arquivos/linhas de código** e **onda azul = automação** que "cancela" o trabalho manual (paradoxo: "não é mágica, é o oposto do que você faria à mão").
