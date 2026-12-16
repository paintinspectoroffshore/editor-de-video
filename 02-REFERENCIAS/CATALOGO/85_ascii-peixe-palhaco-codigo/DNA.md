# DNA 85 · ASCII colorido (peixe-palhaço na anêmona) + código Python ao vivo

> Estudo, não cópia. Selo do autor omitido (canto superior direito do HUD). Mesma família do 82 (água-viva); aqui a cena é natureza-cena com personagem + fundo vivo. Arquivos: `quadros.jpg`, `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 0,9 s), `_tecnico.txt`.

## Ficha
- 22,1 s · 720×1280 · 30 fps · H.264 ~1,6 Mbps · AAC · **0 cortes**
- Sem fala (transcrição vazia). Descrição original: "ASCII Clownfish: cada letra é posta por Python; a cauda empurra o peixe e a anêmona se abre para ele" (+ link do código, hashtags ascii/python).
- Conceito: simulação procedural (peixe + anêmona de 50 braços) renderizada em ASCII, com o **código-fonte rolando embaixo**.

## Layout (% da tela, medido)
- **Arte**: y 0–864 px (**67,5 %**), fundo preto `#000000`
- **Código**: y 864–1280 (**32,5 %**), fundo `#06070C`, sem barra de aba; ~19 linhas visíveis, mono 14 px (entrelinha ~20 px), números de linha cinza `#5A6070` à esquerda (x≈18 px), código a partir de x≈58 px, texto cortado na borda direita (linhas longas passam da tela)
- **HUD no topo da arte** (y≈95, mono 12–13 px cinza `#9AA0A6`): `tail 1.0 Hz   speed 0.27   chars 4347` à esquerda (x 8–50 %), selo do autor à direita (omitido); valores se atualizam em tempo real (cauda 0,9–2,3 Hz; velocidade 0,22–0,98; chars 2.900–5.075)
- Peixe: ~35–40 % da largura (≈250–300 px), centro em x 40–60 %, y 20–55 %; anêmona ocupa a arte inteira (braços até o topo e fundo), com área mais escura embaixo (areia, y>70 % da arte)
- Poucas "estrelas/plâncton" `+` e pontos azuis, rosa-vermelhos pequenos (corais) no canto esquerdo, 2–5 px

## Grade ASCII (reproduzível)
- Célula **8 × 12 px** (medido por autocorrelação) → grade **90 colunas × 72 linhas** na área de arte
- Charset (lido nos quadros): rampa `. : ; i | l o O 0 8 B $ Q @ #` em ordem crescente de densidade + caracteres de direção `/ \ | - _ ( ) { }`. Anêmona = `8 0 o O i ; | /` em colunas verticais (hastes), bordas com `\ /`; fundo de areia/limo `. : ' _ -` em cinza escuro.
- Mapeamento: renderizar a cena RGB 720×864 → reduzir para 90×72 (média por célula 8×12); `luminância → rampa`; **cor do caractere = cor da célula** (laranja/branco do peixe, cinza-azulado da anêmona); bordas com gradiente alto usam `/ \ | -` pelo ângulo; luminância < 8 % → célula vazia.
- 3.000–5.000 caracteres visíveis por quadro (o HUD conta).

## Paleta (medida e lida no código)
- Fundo arte `#000000`/`#07080C`; código `#06070C`
- Peixe: laranja `#FF7A16` (ORANGE `rgb(255,122,22)`), laranja profundo `#EE4212` (DEEP `rgb(238,66,18)`), rosto/âmbar `#FFA834` (FACE `rgb(255,168,52)`), faixas brancas `#F0F0F0` (WHITE `rgb(240,240,240)`), contorno escuro `rgb(84,62,112)` roxo escuro (DARK/RIM)
- Anêmona: cinza-azulado `#575D61`, claro `#969DA2`, brilho `#DEE2E4`, sombra `#38454A`, ponta/profundidade `#353B42`
- Plâncton/estrelas: azul `#5C7AB8`, verde `#3FA070`, rosa-vermelho `#B02A4A` (corais ao fundo)
- Código: texto `#D6D6D6`; comentários verde-acinzentado `#8AA894`; números `#E0A060`; fundos de seleção `#0E1420`
- Distribuição medida no frame de 5 s: 91 % preto, 4 % cinza `#575D61`, 2 % `#969DA2`, 1 % `#522E18` (laranja escuro), 1 % `#DEE2E4`

## Tipografia
- Mono (JetBrains Mono/DejaVu Sans Mono); código 14 px branco-acinzentado; HUD 12–13 px cinza. Sem título nem legenda de fala.

## Estrutura de tempo (22 s)
- 0,0–2,3 s: peixe entra em close na anêmona (caminha em arco, cauda forte 1,3 Hz); a anêmona **abre os braços** à passagem (cada braço = cadeia de 14 nós com mola)
- 2,3–6,9 s: peixe se esconde entre os braços (rotação 3/4, cauda vira); câmera "respira"
- 6,9–10,6 s: peixe sai do braço, ganha velocidade (`speed 0,5`); aparecem pontos coloridos (corais) no fundo esquerdo
- 10,6–14,3 s: peixe nada em perfil, para a direita, **aumenta o nado** (cauda 2,0 Hz) e a anêmona fica para trás; plâncton verde-ciano brilha (14,3–16,1 s)
- 14,3–17,1 s: volta para a anêmona (curva em U), pequenas manobras
- 17,1–19,8 s: giro em direção ao teto (`speed 0,98`, peixe de lado/vertical em 19,8 s)
- 19,8–22,1 s: peixe fecha em arco para a esquerda-cima; loop natural (início = peixe entrando na anêmona)
- Painel de código: 4 blocos nomeados em comentários: `[body]` (cores/perfil) → `[anemone]` (cadeia de nós, regras 1–4) → `[pectorals]` (batida das nadadeiras) → `[swimmer]` (rota/empuxo) → `[eyes]`; a seção muda a cada ~3–4 s **em sincronia com o que a arte mostra**.

## Movimento e easing
- Peixe: curva guiada (rota `ROUND` de ~14 pontos de controle com thrust, drag, effort), cauda `sin(2π·f·t)` com f 0,9–2,3 Hz, amplitude proporcional a `effort`
- Anêmona: braços = 50 × 14 nós; regras do próprio código: arrasto da água, mola de volta ao repouso, empurrão para fora do peixe, comprimento dos elos fixo
- Peixe e braços com sombra/transparência por luminância (mais claro = mais perto)
- Câmera fixa; cenário não rola; código rola 1–2 linhas por vez, ease-out ~0,3 s

## Áudio
- 0–3 s: média −18,2 dB, pico −4,8 dB (janela alternativa −19,4 / −4,8 → mais baixo que 80 e 82); total −16,4 / −2,0 dB. Sem silêncio, sem voz.
- Provável trilha ambiente suave (marinha/pad) subindo após os 3 s; pico moderado = sem SFX agressivo. Não verificado por escuta.

## Gancho e retenção
- **Motor**: F (estranheza/beleza) + "G processo hipnótico sem fala" (novo, avisar o roteirista) + prova técnica ("cada letra é posta por Python": mistério com dono, discreto).
- Retenção: (1) peixe entra em close, cor laranja explode no preto (primeiro frame forte); (2) história-loop simples (entra, esconde-se, sai, volta); (3) HUD com números mudando em tempo real = rastreio; (4) painel de código convida a salvar.
- Convite: link do código na descrição do post (CTA de salvar/abrir, não de seguir).

## Como recriar sem copiar (Python + numpy + PIL → ffmpeg, ou Remotion/canvas)
1. Canvas 720×1280; arte 720×864 preto; painel de código 720×416 `#06070C`, fonte mono 14 px.
2. Simule seu personagem + cenário (qualquer coisa que se mova com regras físicas simples: logo nadando entre "repositórios", cursor, etc.). Rasterize RGB 720×864.
3. ASCII: `cell=(8,12)`; reduza para 90×72; `RAMP = " .:;i|loO08B$Q@#"`; escolha por luminância; bordas: ângulo do gradiente → `/ \ | -`; cor = cor média da célula (boost de saturação 1,15).
4. HUD: `tail {f:.1f} Hz   speed {v:.2f}   chars {n}` (`n` = células não vazias); atualize por frame.
5. Código: escreva o código REAL que gera o vídeo, comentado em blocos `# [nome]`; renderize texto 14 px; keyframes `t → linha` (5 blocos), scroll suave 0,3 s e números de linha.
6. Ritmo: troca de ação do personagem a cada 3–4 s; fim volta ao início para loop.
7. Áudio: pad ambiente −17 dB médio, pico ≤ −4 dB; 1 hit suave a cada virada.
8. Adaptação X-GO: personagem = ícone do instalador "nadando" para dentro de uma "anêmona" de repositórios; código = script real do instalador.
