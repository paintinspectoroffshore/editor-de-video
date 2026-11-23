# DNA 84 · Jogo ASCII (samurai de chapéu) → revelação do original em pixel art

> Estudo, não cópia. Selo/menção ao autor omitidos. Recrie a gramática (render ASCII de dois níveis + "reveal" do original), nunca o personagem. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 0,7 s), `_tecnico.txt`.

## Ficha
- 17,4 s · 720×1280 · 30 fps · H.264 ~2,1 Mbps · AAC
- Cortes duros detectados: 0 (a troca em ~10,6–11,2 s é rápida; trate como corte/dissolução curta)
- Sem fala (transcrição vazia). Descrição original: devlog de jogo indie ASCII sobre uma criatura do folclore coreano (diz que "não é MMORPG", vai postar o progresso).
- Estrutura em 2 atos: **Ato 1 (0–10,6 s)** o jogo todo renderizado em ASCII; **Ato 2 (11,2–17,4 s)** o mesmo mundo em pixel art "bruto" com scanlines.

## Layout (% da tela, medido)
- Janela de vídeo **4:5** (720×900 px) centrada, **y 190–1090** = de 14,8 % a 85,2 % da altura; **barras pretas** `#000000` de 190 px em cima e 190 px embaixo (14,8 % cada) — sem HUD, sem legenda, sem texto sobreposto
- Personagem no Ato 1: centrado x ≈ 45–55 %, altura ≈ 35 % da janela (≈310 px), base do pé em ≈ 70 % da janela; chão = grade de caracteres cobrindo a janela inteira
- Ato 2: cena isométrica de um prédio escuro (telhado cinza-azul, 5 janelas arqueadas acesas), cerca roxa na diagonal, árvore teal no canto superior esquerdo, personagem minúsculo (≈ 25 px) perto da cerca

## Renderização ASCII (reproduzível) — dois níveis
**Nível A: terreno/fundo (grade grossa)**
- Célula ≈ **24 × 36 px** (medido: período 23 px em x, 37 px em y) → **30 colunas × 25 linhas** sobre 720×900
- Caracteres só de "relevo": `> < + ; = ~ - :` (setas e sinais). Estão alinhados em colunas, alternando `> <` por linha (aspecto de piso xadrez/telha), cor lilás-cinza `#9A93B8` e rosada `#C8A0B0`, tons `#9E99A4` / `#5D5962` / `#393744` (escuro), brilho `#D2CED3`
- Cada célula pega a cor da imagem de origem naquele ponto, com luminância reduzida (~55 %) para não competir com o personagem

**Nível B: personagem/objetos (grade fina)**
- Célula ≈ **8 × 12 px** (mesmo passo das outras referências ASCII) → corpo do samurai ≈ 38 × 26 células
- Charset de densidade, do claro ao escuro: ``Z S N # = + ; : . `` mais `H I [ ] ( )` nas luzes. Branco-gelo `#D2CED3` no corpo, cinza `#7A7684`/`#857B89` nas dobras
- Chapéu (kasa) = elipse de pontos/letras brancas `#F2F2F2`; espada = faixa de caracteres rosa-pálido `#E8B0A8` com rastro de 6–8 células

**Faíscas e luzes**
- Faíscas laranja `#F5A623` / `#E8902A` em 3–6 pontos de `* ' ·` ao redor da espada e dos pés; duração ~0,3 s cada
- Janelas do prédio (topo da janela, Ato 1): blocos `H N # I [ ] = O G` em laranja-pálido `#E8B070` e cinza; formam um "bloco de texto" confuso no canto superior direito (x 55–90 %, y 0–25 % da janela)

**Pipeline (rasterização → ASCII)**
1. Renderize o jogo em 360×450 (pixel art) a 30 fps.
2. Máscara de personagem (sprite) vs. fundo. 3. Fundo: reduza para 30×25 e mapeie para o set `> < + ; = ~` pela luminância. 4. Personagem: reduza para 90×75 (células 8×12) e mapeie para `Z S N # =`. 5. Desenhe em fonte mono bold (JetBrains Mono ExtraBold) 20 px no fundo e 13 px no personagem; cor por célula.

## Paleta (medida nos frames 4 s e 12 s)
- Fundo preto `#06070A` (87 % do frame no Ato 1); barras `#000000`
- Grade/lilás `#9E99A4` (6 %), `#5D5962` (5 %), brilho `#D2CED3`, escuro `#393744`
- Personagem branco-gelo `#D2CED3`, espada `#E8B0A8`, faíscas `#F5A623`, janelas `#E8B070`
- Ato 2 (pixel art): telhado `#2A3140`, parede `#1C2230`, janelas acesas laranja `#E8A050`, cerca lilás `#6A60B0`, árvore teal `#2A8A80`, chão `#262A34` com ruído, **scanlines CRT** (linhas horizontais 1 px a cada 2 px, opacidade ~20 %) e granulação leve

## Tipografia
- Só mono bold desenhando a imagem; nenhum texto informativo. A "tipografia" é a própria cena.

## Estrutura de tempo
- 0,0–0,5 s: plano aberto: prédio de janelas laranja em ASCII (abertura), samurai pequeno no centro
- 0,5–1,1 s: **zoom-in rápido** (≈2,5×, ease-out) até o samurai ocupar 35 % da janela; a grade grossa de piso aparece
- 1,1–10,6 s: **loop de golpes**: parado → golpe de espada à direita (1,8–2,5 s, rastro rosa) → recolhe espada (3,3–4,0 s, faíscas) → guarda (4,7–5,4 s, espada na vertical) → giro e novo golpe (6,2–7,6 s) → postura final de golpe (8,3–10,5 s, braço estendido). Ciclo de ~3,5 s, 3 repetições
- 10,6–11,2 s: troca para o **jogo bruto** (pixel art, scanlines) — o "reveal" que mostra que é o mesmo jogo
- 11,2–17,4 s: câmera quase parada, panorama lento (drift ~4 px/s para a direita e para cima) sobre o prédio; personagem pequeno caminha junto à cerca; luzes das janelas piscam sutilmente; encerra sem CTA

## Movimento e easing
- Zoom: `scale 0.4→1` em 18 frames, ease-out cubic
- Ciclo de golpe: 3 fases (anticipação 6 frames recuo, golpe 4 frames rápido, retorno 12 frames); rastro de espada some em 8 frames
- Fundo de caracteres troca por célula a cada frame (leve "cintilação" de 1–2 caracteres por célula), sem movimento global no Ato 1
- Ato 2: drift linear lento, scanline fixa

## Áudio
- 0–3 s: média −16,0 dB, pico −1,8 dB (janelas alternativas −14,8 / −1,8 e −17,8 / −4,8): volume pleno desde o frame 0; total −16,4 / −0,6 dB. Sem voz.
- Provável trilha de jogo (chiptune/ambiente sombrio) + som de golpe e passos. Picos próximos de 0 dB indicam SFX de golpe (swish/impacto) nos golpes. Não verificado por escuta.

## Gancho e retenção
- **Motor**: F (estranheza visual — um jogo feito de letras) + D (mistério com dono: "meu jogo em desenvolvimento"). Variante "G sem fala" a avisar o roteirista: **antes/depois em 2 atos** (ASCII → original).
- Retenção: (1) frame 0 já mostra a textura incomum; (2) zoom rápido concentra o olhar; (3) ciclo curto repetido 3× (hipnótico); (4) reveal em 10,6 s recompensa com "ah, é o mesmo jogo" e convida a rever.
- Convite usado: "vou postando conforme avanço" no texto do post (seguir para acompanhar), sem fala.

## Como recriar sem copiar (Python/canvas/Remotion)
1. Janela 720×900 em y=190 com barras pretas 190 px acima e abaixo; fundo `#06070A`.
2. Cena fonte: sua própria arte pixel (ex.: mascote X-GO com 2 estados). Renderize em 360×450.
3. Fundo em grade 30×25: caracteres `> < + ; = ~` alternados por linha, cor da célula × 0,55, fonte mono 20 px bold.
4. Sujeito em grade 90×75: rampa `" .:=#NSZ"` por luminância, branco-gelo; destaque de movimento = rastro de 6–8 células `#E8B0A8`.
5. Zoom-in 0,5–1,1 s; 3 ciclos de ação de 3,5 s; faíscas laranja em eventos de impacto.
6. Em 10,6 s corte para o frame original com scanlines (CSS `repeating-linear-gradient(rgba(0,0,0,.2) 0 1px, transparent 1px 2px)`), drift lento até 17,4 s.
7. Áudio: loop musical sombrio −16 dB médio + whoosh/impacto a cada golpe (pico ≤ −1 dB), sem silêncio inicial.
8. Adaptação X-GO: Ato 1 = o instalador animado como "jogo ASCII"; Ato 2 = a interface real do instalador (print) com scanlines; legenda do post = "devlog".
