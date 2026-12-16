# DNA 90 · Dark 3D de eletrônica (sensor ultrassônico) com legenda palavra-por-palavra

> Estudo, não cópia. Selo do autor omitido. Nomes de componentes (ESP32, sensor, piezo) são o assunto. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 2,7 s), `transcricao.txt` (inglês, ~190 palavras), `_tecnico.txt`. Vídeo explicativo 100 % em **render 3D realista** (aparência de Blender/Cycles ou similar), sem apresentador.

## Ficha
- 65,5 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −17,8 dB média / −1,4 dB pico; total −17,3 / −0,5. Medido, **não ouvido**.
- **11 cortes duros** (2,5 · 8,1 · 14,9 · 31,8 · 35,2 · 40,2 · 42,4 · 43,9 · 54,9 · 58,9 · 65,3 s) ≈ 6 s/corte; **entre cortes a câmera 3D voa continuamente** (dolly, órbita, close) → muda de enquadramento a cada 2–3 s sem cortar.
- Narração em inglês ~2,9 palavras/s, voz masculina limpa; **tom professor jovem** ("Give it a voltage and it bends. Bend it and it gives a voltage back.").
- Descrição do post: só título + hashtags (`#electronics #explained #engineering`); o produto próprio (kit) aparece nos últimos 5 s como "plug" discreto.

## Tipos de objeto 3D (inventário visual)
| Objeto | Detalhe | Onde |
|---|---|---|
| Módulo sensor ultrassônico (placa azul + 2 "latas" de metal + cristal prata + 4 pinos) | modelo hero, repetido em 10+ ângulos; PCB com texto serigrafado "design 2022", trilhas e SMDs | 0–65 s |
| Protoboard branca (furos, trilhos azul/vermelho) | com o módulo e jumpers vermelho/marrom; contexto de bancada | 4–8 s, 25–47 s |
| Placa de desenvolvimento (ESP32) laranja com chip preto | no canto da protoboard; mostrada em modo "blueprint" (23 s, 56 s) | 4–7 s, 23 s, 40 s |
| Bloco de madeira (alvo do eco) | cubo `#C9A36B` a ~20 cm da lata | 4 s, 27–40 s, 56–60 s |
| Disco piezo cerâmico (ouro + disco lilás/azul, 2 fios) | isolado em fundo preto, com **voltímetro analógico** ao lado | 12 s |
| Corte (cutaway) da lata: cone prateado + base + membrana | seção aberta para ver o interior | 9–20 s |
| CI preto em corte, trilhas azuis, resistores | close da face traseira da placa | 15 s, 34 s, 42 s, 48 s |
| Gráfico de onda (osciloscópio) com fundo de vidro e linha azul | aparece ao lado do disco; "viaja" | 50–53 s |
| Kit de eletrônicos em caixa kraft com divisórias de espuma | revelado no fim (plug do produto) | 61–65 s |
| Anéis de onda sonora (ar) | **anéis translúcidos azul-ciano** emitindo da lata; 8 anéis no "disparo" | 4–40 s |

## Materiais (como parecem)
- **Metais**: aço escovado/espelhado (latas) com reflexo de estúdio (softbox) — roughness 0,25, metalness 1,0; fundo escuro permite reflexo alongado branco no cilindro.
- **PCB**: máscara azul `#1F4E9A` brilho médio (roughness 0,35), ouro `#C8A24B` nas bordas/pads, serigrafia branca `#F0F0F0`.
- **Plásticos pretos**: CI e pinos `#14151A` roughness 0,6, bevels 0,2 mm (realce de borda).
- **Madeira**: pinho claro `#C9A36B`/`#D9B98B`, veio fino.
- **Cerâmica/ouro (piezo)**: disco ouro `#D2A640` + disco central cinza-lilás `#A98FC8`.
- **Ondas**: material emissivo translúcido (alpha 40 %), cor `#7FD8F0` → `#BFEFFF` no centro, *bloom* 0,6; o receptor reage com **glow roxo/magenta** `#B050E0` (lata direita acendendo quando "ouve").
- **Cutaways/blueprint**: versão "branca fantasma" de toda a cena (linhas de wireframe cinza `#8A8A8A` sobre branco `#E9E3D6`) para mostrar o sistema todo.

## Iluminação e ambiente
- 3 "cenários de fundo" que se alternam como linguagem:
  1. **Estúdio escuro** `#12151A` (60–73 % da tela) com gradiente suave para `#0A0B0E` nas bordas — usado para **componente isolado** e explicações físicas.
  2. **Tapete de corte verde** `#26654D` com **grade branca fina** (linhas de 1 cm, diagonais) em 3D na bancada: usado para **cenas de sistema** (protoboard + alvo). Profundidade de campo rasa, brilho de topo.
  3. **Modo blueprint creme** `#E2DAC3`/`#E9E3D6` com wireframe cinza, usado como **mapa mental** ("como um ping vira distância", "o receptor é quieto"). Nele a legenda branca quase some (baixo contraste — evite!).
- Luz: key softbox grande à esquerda-alto (5600 K), rim azulado `#4A7EC8` atrás, fill fraco; sombras suaves; reflexos de ambiente (HDRI estúdio). Bloom leve nas ondas.
- DOF (profundidade de campo): f/2,8 em close; fundo desfoca 12–25 px; lente macro nos planos de 15 s e 48 s.

## Câmera (o que "roda")
- **Escala micro→macro**: 4,1 s protoboard inteira (≈ 40 cm de campo) → 9,5 s lata sozinha (≈ 3 cm) → 12,3 s disco piezo (≈ 8 mm) → 15 s face traseira da placa. Zoom óptico ≈ 5× entre planos consecutivos; sempre com **match-cut** ou voo contínuo.
- **Movimentos**: dolly-in lento 5–10 % em 3 s; órbita de 20–40° em torno do módulo; câmera descendo de topo para ângulo de 45°; "fly-through" entre trilhas da placa; shake zero.
- Ângulo: 3/4 de cima (30–45°) nos planos de sistema; **frontal ortográfico** nos planos de corte/seção; flip da placa (vista de trás, texto espelhado em 47,7 s — sinal de rotação 180° em curso).
- Transições entre cenários: **dissolve por forma** (a lata "vira" o próximo objeto) ou corte seco em batida de narração; nada de wipe.

## Legenda (palavra por palavra)
- **1 palavra por vez**, CAIXA ALTA, fonte **sans futurista/expandida** (Orbitron Medium / Michroma / Syncopate Bold), branca `#FFFFFF`, contorno preto 3 px (stroke externo) + sombra `0 2 6 rgba(0,0,0,.6)`; cap-height 33 px (≈ 2,6 % da altura), largura 120–250 px.
- **Posição**: centro-X, **y≈73 %** (baseline em ≈ 945 px de 1280); fixa durante todo o vídeo (não segue o objeto).
- Duração por palavra = tempo falado (média 0,35 s); **sem caixa de fundo**, sem destaque de cor, sem animação além de pop-in de 0,06 s (scale 1,08→1). Nomes próprios e números ("ESP32", "40,000") aparecem inteiros.
- Problema observado: sobre fundo creme (23 s, 56–59 s) a legenda branca perde contraste → no recriar usar sempre contorno preto 4 px ou caixa `rgba(0,0,0,.55)`.

## Estrutura temporal e do roteiro (esqueleto, não a frase)
1. **0–4,7 s Gancho em 2 perguntas**: "Como [objeto] realmente funciona? E por que tem DUAS [peças]?" (curiosidade + sinal de simetria estranha)
2. **4,7–8,1 s Promessa de resultado**: "Mede distância só com [fenômeno], com precisão de [número]."
3. **8,1–20,6 s Ato 1 — o componente-chave**: abre o objeto (corte), mostra a peça-herói (piezo); regra de reciprocidade em 2 frases curtas; frequência (40 000/s) → "ultrassom, alto demais pra ouvirmos".
4. **20,6–35,3 s Ato 2 — "como um ping vira distância?"** (2ª pergunta): sistema completo; pulso do microcontrolador → 8 ondas → bate no alvo → eco → receptor converte → chip conta.
5. **35,3–44 s Ato 3 — a conta**: velocidade do som (34 cm/ms) → tempo = distância ida-e-volta → "o pino fica alto pelo tempo; o ESP divide por 2".
6. **44–48,7 s Detalhe lateral**: o cristal (relógio) garante o cronômetro exato.
7. **48,7–59 s Ato 4 — a pergunta de fechamento do mistério inicial** "por que duas latas?": analogia (sino que continua tocando) → receptor separado é "quieto" → ouve eco de 2 cm.
8. **59–65,5 s Aplicação + produto**: exemplo (sensor de estacionamento) → "está incluso no kit que estamos lançando" (cartão/caixa com o produto).
- Ritmo de ideia: **1 fato novo a cada ~3 s**; cada fato = 1 enquadramento. Perguntas em 20,6 e 48,7 s reabrem a atenção (2 loops).

## Movimento dos elementos / easing
- Ondas: anéis crescem de 0 → R em 1,2 s `easeOutCubic`, alpha 1→0; 8 anéis com stagger 90 ms; no retorno, anéis chegam menores e "acendem" a lata receptora (glow roxo 0→1 em 0,15 s).
- Peças "explodidas": partes se afastam 10–25 mm em Z com `easeInOutCubic` 0,6 s (exploded view) com anotações curtas.
- Voltímetro: agulha oscila e para (spring 0,4 s) quando "dá a voltagem".
- Gráfico de onda: linha azul desenhada da esquerda para a direita em 1 s; amplitude decai (sino).
- Objetos entram **por fade+scale 0,9→1 em 0,4 s** ou emergem do fundo preto (sem pop agressivo).

## Anotações / linhas de chamada
- Praticamente **nenhuma anotação gráfica nesse vídeo**: a explicação é feita pela **animação do objeto** (ondas, corte, glow) + legenda. Única exceção: voltímetro físico e gráfico como objetos 3D da cena. (Em 91 há rótulos finos; ver DNA 91.)

## Áudio
- 0–3 s: −17,8 dB média / pico −1,4 dB (voz presente no frame 0,1 s: "How does…"). Total −17,3 dB / pico −0,5 dB (voz forte). Música/ambiência de fundo provável baixa; **não ouvido**.
- SFX presumíveis: "ping" agudo a cada disparo de onda, whoosh nas voadas de câmera, clique no encaixe do cristal. Registrar com o `sonoplasta`.

## Gancho e retenção
- **Motor**: **A** (crença quebrada leve: "por que DUAS latas?" → mistério de design) + **B** (precisão "milímetros… só com som") + **D** (mistério com dono: a razão oculta do objeto).
- Convite: **plug de produto** (kit lançado) + descrição vazia; nenhum CTA de seguir (diferente do 91).

## Como recriar sem copiar
1. **Produção 3D**: Blender (Eevee/Cycles) ou Three.js/React-Three-Fiber (já usado em motor Remotion) — GTX 750 4 GB: usar **Eevee/GL** (render de 0,5–2 s/frame em 720×1280; Cycles fica inviável). Modelos: peças simples (cilindros, caixas, discos) — usar objetos próprios (ex.: dongle, pendrive, placa de loja X-GO), não copiar o sensor.
2. **3 cenários**: preto `#12151A` com vinheta; bancada verde `#26654D` + grade branca 1 cm; blueprint `#E2DAC3` com wireframe cinza.
3. **Materiais**: metal (rough .25, metal 1), PCB `#1F4E9A`, ondas emissivas ciano `#7FD8F0` com bloom 0,6, glow de receptor `#B050E0`.
4. **Câmera**: 1 plano a cada 3–6 s; zoom 5× entre planos; match-cut; DOF f/2,8; sem shake.
5. **Legenda**: Orbitron 600 40 px (em 1080 de largura) branca + stroke preto 4 px, y 73 %, 1 palavra, `Whisper word_timestamps`.
6. **Roteiro**: 2 perguntas de gancho → promessa numérica → 3–4 atos de "1 conceito = 1 enquadramento" → analogia do cotidiano (sino) → exemplo prático → plug do produto.
7. **Áudio**: voz −16 dB; ping e whoosh como SFX; trilha ambiente −28 dB.
8. Adaptação X-GO: explicar "o que acontece quando você clica em instalar" com objetos 3D: pacote → seta de transferência → cubo de código → pastas.
