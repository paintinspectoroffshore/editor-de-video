# DNA 98 · Dark 3D de "microfone MEMS e chip" em corte, com legenda no topo

> Estudo, não cópia. Nomes de marca/produto (celular, assistente de voz) são o **assunto**; para a X-GO use objeto próprio. O post termina com plug de uma ferramenta/desconto (não é o assunto; ignorar). Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 1,6 s, com tempo), `transcricao.txt` (inglês, ~230 palavras), `_tecnico.txt`. Cores: bg e tecido **medidos** (PIL), demais "~" (média de região).
> É a versão **"microscópio narrativo"**: o conceito é explicado por **metáforas físicas** (o ar como tecido tecido, o som como fios de ouro, a IA como grade de pontos), não por texto.

## Ficha
- 76,5 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −18,3 dB média / −1,1 dB pico; total −17,1 / **0,0 dB pico** (possível clipping no fim) — medido, **não ouvido**
- Cortes duros: **4,7 · 12,4 · 35,7 · 40,3 · 44,2 · 76,3 s** (≈ 6 cortes em 76 s; o resto é câmera 3D contínua; há um duplicado em 4,7 s indicando um corte duplo/dissolve).
- Voz **inglesa** suave (timbre não verificado ao ouvido), ~3,0 palavras/s, tom de narrador íntimo ("Imagine your partner laughs, 'hey seriously?'"). Descrição do post: só um plug/CTA, nenhuma explicação (o vídeo se basta).

## Metáforas visuais (o que torna copiável)
| Conceito | Metáfora 3D |
|---|---|
| Ar / ambiente | **superfície de tecido bege tricotada** (malha tipo cota de malha ou crochê) `#706554`, textura repetida em 1 cm; vista macro mostra os "pontos" como elos (0–4 s) |
| Som | **fios de luz dourada** `~#E6B84E` que percorrem o tecido e soltam faíscas (partículas 1–2 px) |
| Celular escutando | borda do aparelho com **LED azul** `~#5B6BFF`/`#4A6096` que acende (glow bloom 0,8) quando "ouve" |
| Chip de baixo consumo | cubo **cerâmico branco-creme** `~#E8E0CC` com bordas douradas, pinos alinhados; trilha dourada leva o sinal |
| Chip principal | placa **preta azulada** `~#0F1722` com bordas de bisel, "ASLEEP" |
| Janelas de 0,2 s | **lâminas de vidro** (7 placas transparentes) com forma de onda branca-dourada dentro, empilhadas em fila; "MATCH SCORE 0.07" flutuando |
| Rede neural | **grade 3D de pontos brancos** 8×8×8 = 512 esferas emissivas (6x maior = mais camadas e mais pontos) |
| Verificação 3 | cubo de vidro transparente com pontos, ligado ao celular por **feixe dourado vertical** ("APPLE'S SERVERS") |
| Fim | mão humana com celular mostrando "Send to" (UI de compartilhar) |

## Paleta
- **Fundo**: `#06090F` / `#070609` (preto azul-escuro, **~65 % da tela**); *spotlight* azul `~#2A4B8F` no canto superior esquerdo (planos 0–12 s), vinheta forte.
- **Tecido/superfície**: `#706554` (luz) · `#464952` (sombra azulada) · `#9E9D9B` (cinza-cerâmica). **PCB**: `#0D1A1C` + trilhas cobre `~#B5703A` + componentes SMD dourados `#C8A24B` e brancos.
- **Ouro do som** (única cor quente, sempre "som"): `~#E6B84E` núcleo, `~#FFE9A8` brilho, bloom 0,7.
- **Azul de celular**: `~#5B6BFF`, rim light azul claro `~#9DB8FF`.
- **Texto**: branco `#F2F2F9` (medido #F2F2F9/#F0F1F9); cinza 55 % `~#8C8F9A` (palavras não ditas); rodapé 35 % `#6B6E78`.
- **Anotações**: branco `~#EDEDF2` 85 %; destaques de número em **branco puro** (sem vermelho/amarelo).

## Layout (em % da tela)
- **Legenda no TOPO**: **y ≈ 18–20 %** (bbox y 0,18–0,201), 1 linha de **1–3 palavras** por vez, **centro em x ≈ 38–50 %** (deslocada levemente para a esquerda; muda por trecho), sans **Inter/SF Pro 500–600**, ≈ 3,6 % da largura (≈ 39 px em 1080), branco `#F2F2F9`, sombra `0 1 8 rgba(0,0,0,.6)`. A palavra falada é **bold e 100 %**, palavras anteriores/seguintes **cinza 55 %**.
- **Pílulas de destaque na legenda**: palavras-conceito dentro de **cápsula translúcida** (fundo `rgba(255,255,255,.14)` + borda `rgba(255,255,255,.35)` 1 px, raio 8 px, padding 10×4 px), às vezes com **ícone** (ícone de papel em "paper", de bateria em "battery"): "lights", "16,000", "paper", "battery", "five", "two", "isn't". Cerca de 1 pílula a cada 5 s.
- **Números grandes**: bloco à esquerda **x 12–55 %, y 49–61 %**, número **sans 700 branco ≈ 4,8 % da altura** ("7", "16,000", "0.2", "6x") + unidade menor ao lado ("sounds", "times a second", "seconds per slice", "bigger") ≈ 1,6 %, + fonte em cinza 1 % abaixo ("Apple Machine Learning Research, 2017"). Entram por fade+slide-up 12 px em 0,3 s.
- **Rótulos 3D**: caixa alta **sans pequena** (~1,1 % da altura, tracking +12 %) ("MICROPHONE", "STORAGE", "LOW-POWER CHIP", "MAIN CHIP · ASLEEP", "MATCH SCORE 0.93", "TRIGGER LEVEL", "SECOND CHECK", "THIRD CHECK", "NO PATH TO MIC", "BIG CHIP", "BATTERY"), com fio branco 1 px até o ponto; podem ser seguidos por **subtítulo mono** com a fonte.
- **Rodapé de honestidade**: x 4 %, **y ≈ 78 %**, 0,9 % da altura, cinza 35 %: "Sound shown in gold, invisible in air" · "Magnified illustration" · "Magnified illustration · Slowed down" · "Values illustrative" · "Illustration"; troca a cada cena.
- **Fotografia final**: mão + celular com UI "Send to" ocupa x 25–75 %, y 60–95 % (cena 74 s).

## Câmera
- **Macro contínua**: começa **na altura do tecido** (rasante, DOF f/1,8) e sobe; **pull-up** para ver o celular inteiro (13,5 s); **corte de seção** (19,9 s): vista lateral do MEMS (membrana + backplate + furo), câmera ortográfica frontal; **órbita 25–40°** sobre o detector em diagonal (26 s); voo sobre o PCB seguindo a trilha dourada (4–12 s).
- Escala: celular (15 cm) → chip (3 mm) → membrana (1 mm) em 3 saltos de zoom **de 10×** casados por *match-cut* (o ponto dourado continua no mesmo lugar da tela).
- DOF rasa em todos os planos (fundo vira bokeh de 20–40 px); **foco acompanha o objeto** (rack focus ao entrar a lâmina de vidro).
- Transições: **dissolve por forma** (a lâmina de vidro vira o próximo objeto) ou corte seco (6 cortes) na batida da frase; ritmo = **1 enquadramento novo a cada 1,6–3 s**.

## Materiais e luz (para reproduzir o "realismo premium")
- **Vidro** (lâminas, cubo, caixa do MEMS): `MeshPhysicalMaterial` **transmission 0,9, IOR 1,5, thickness 0,05, roughness 0,05**, arestas com linha mais clara (**fresnel**), reflexos especulares de softbox em tiras.
- **Cerâmica do chip**: branco-creme fosco com *bevel* 0,3 mm e **bordas douradas** (metalness 1, roughness 0,3).
- **PCB**: máscara escura com trilhas cobre/dourado **emissivas fracas** (0,3) + serigrafia branca 40 %; componentes SMD com cantos chanfrados e highlight no topo.
- **Tecido/superfície**: **normal map + displacement** de malha (chain-mail/knit), AO forte; luz rasante laranja-rosada a partir da esquerda cria relevo nos "elos".
- **Faíscas/partículas douradas**: 600–1 500 pontos de 1–2 px, aditivo, vida 0,8 s, aceleração lateral; **fios de luz** = *tube geometry* com `emissive #E6B84E` e bloom.
- **Luz**: key softbox quente de cima-esquerda (4 500 K) + **rim azul-frio** da borda do celular + **spot fresnel** azul no topo; ambiente HDRI escuro; reflexos nítidos no vidro.
- Bloom 0,5–0,8 nos dourados; sem grão; sem aberração cromática.

## Estrutura temporal e do roteiro
| Tempo | Cena | Função |
|---|---|---|
| 0–4,7 s | macro do tecido, celular, fios dourados convergindo para o microfone | **gancho**: "seu iPhone ouve cada palavra… só para captar [palavra de ativação]" |
| 4,7–13,5 s | voo sobre PCB: chip pequeno acende, principal "ASLEEP"; **"7 sounds"** | virada ("quem escuta não é a Siri, é o chip do contador de passos") |
| 13,5–18,3 s | celular na superfície, risada atravessa a sala e o aparelho acende | **exemplo humano** ("hey seriously?") |
| 18,3–29,5 s | corte do microfone (16 000×/s), detector em fatias de 0,2 s, "match score" 0,07 / 0,03, armazenamento sobrescreve | mecanismo |
| 29,5–35,7 s | "Hey, Siri" chega, score 0,79 → 0,93 supera "trigger level" | **clímax** |
| 35,7–47 s | chip grande 6× maior, paper de pesquisa com a frase usada como exemplo (**prova**), segunda checagem | prova + escala |
| 47–55 s | servidores (3ª checagem), dispara dormir | fecho do mecanismo |
| 55–61,4 s | iPhone 6 ligado na tomada, "NO PATH TO MIC", bateria | curiosidade extra ("por isso só ouvia ligado") |
| 61,4–67,4 s | 5 placas de vidro = **5 frases de configuração**, onda que combina com a sua voz | por que o parceiro não ativa |
| 67,4–76,5 s | resumo ("não está gravando vocês, é um contador de passos esperando por 7 sons") + mão com tela "Send to" | **CTA** |
- Esqueleto do roteiro (não a frase): (1) crença assustadora curta ("seu aparelho te escuta o tempo todo"); (2) negação + "quem escuta é X, não Y" (surpresa); (3) limite em número (7 sons); (4) **exemplo com personagem** (parceiro ri, aparelho acende); (5) mecanismo em 3 camadas com **números reais** (16 000/s, 0,2 s, 6× maior); (6) prova em paper citado; (7) curiosidade histórica do modelo antigo; (8) por que o parceiro não ativa (5 frases); (9) resumo que desmonta a crença do início; (10) CTA dupla (seguir + enviar para alguém específico).

## Movimento / easing
- Fios dourados: `tube` com crescimento do UV 0→1 em 1,2 s `easeOutCubic`; faíscas em explosão no impacto.
- Lâminas de vidro: entram em **fila com stagger 90 ms**, rotação de 6° e translação em Z de 20 mm, `easeOutBack`; "match score" tica 0→valor em 0,4 s; luz do trigger **pulsa** (glow 0→1 em 0,15 s) quando cruza o limiar.
- Grade de pontos: 512 pontos entram em **onda diagonal** em 0,9 s; no "6x" a grade **cresce 6×** (de 4×4×4 para 8×8×8 em 0,8 s).
- Pílulas/legenda: fade+slide-up 8 px em 0,12 s; sempre à frente do movimento 3D.

## Áudio
- 0–3 s: −18,3 dB média / −1,1 dB pico (voz suave, sem música alta) — **medido, não ouvido**. Total −17,1 dB média / **0,0 dB pico** (compressão pesada; limitar a −1,0 dB no recriar). Esperado: trilha ambiental suave de sintetizador + "shimmer" no som dourado; SFX presumíveis: "whoosh", "ping" cristalino no match score, clique ao acender o LED. **Não ouvido**; passar ao `sonoplasta`.

## Gancho e retenção
- **Motor**: **A** (crença quebrada: "quem escuta não é X") + **C** (ameaça/privacidade: "está gravando você") + **B** (números 7 sons, 16 000/s, 0,2 s, 6×). Apenas **2 motores no gancho** (A + C); B reforça no meio.
- Retenção: re-gancho a cada ~15 s ("So how is that possible?" 4,7 s; "Then 'Hey Siri'" 29,5 s; "But the big AI is full too" 44 s); **exemplo humano** (parceiro) no segundo 13 para empatia; metáforas visuais constantes.
- Convite: **seguir + mandar para alguém específico** ("someone who whispers when their phone is in the room") — personalizado e em 2 ações, no último 5 s.

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: **Blender Cycles/Eevee** é o melhor para vidro/refração (Eevee com *Screen Space Refraction*); GTX 750 4 GB: 720×1280 a ~2–4 s/frame ⇒ **limitar a 20 s de render 3D** e usar **IA de vídeo** (Veo/Kling/Runway) para macros de tecido/PCB, ou **r3f** com `MeshPhysicalMaterial transmission` para as lâminas de vidro e a grade de pontos (roda bem). Legenda, pílulas, números e rótulos **em código** (Remotion).
2. **Conceito X-GO**: "como o instalador decide o que instalar": **o instalador é um chip pequeno** com 7 lâminas de vidro (7 checagens), "MAIN CHIP · ASLEEP" = seu PC; mesma estrutura de 3 camadas ("1ª checagem → 2ª → 3ª").
3. **Parâmetros**: fundo `#06090F` + spotlight azul `#2A4B8F` (canto sup. esq.), ouro `#E6B84E` bloom 0,7, azul de LED `#5B6BFF`, legenda y 19 % (Inter 600, 39 px/1080 largura), pílulas `rgba(255,255,255,.14)`, números 4,8 % da altura em x 12 %, rodapé 0,9 % em y 78 %, 6 cortes/76 s, 1 enquadramento novo a cada 2 s.
4. **Legenda**: Whisper `word_timestamps` → 1–3 palavras, a falada em bold branca e as outras 55 %; 1 pílula a cada ~5 s nas palavras-conceito.
5. **Rodapé de honestidade** ("Illustration · values illustrative") em todas as cenas: copie a ideia.
6. **Áudio**: voz −16 dB (limiter −1 dB), pad −28 dB, shimmer dourado sincronizado com os fios.
