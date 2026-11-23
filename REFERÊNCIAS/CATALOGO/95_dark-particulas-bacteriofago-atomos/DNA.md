# DNA 95 · Dark partículas: reconstrução "átomo a átomo" de um vírus (5,3 milhões de pontos)

> Estudo, não cópia. Selo/nome do autor omitido (voz em 1ª pessoa, sem tela de perfil). Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 2,6 s, com tempo), `transcricao.txt` (espanhol, ~330 palavras, Whisper com erros), `_tecnico.txt`. Cores medidas em frames (PIL). Dados científicos citados na tela (PDB, Nature Communications 2026, TU Delft 2026, crio-tomografia EMD-6002, Suttle 2007) são do **assunto**, não do autor.
> Estilo: **"dados reais viram imagem"** — cada ponto é um átomo de um arquivo de estrutura, renderizado em nuvem de pontos sobre preto. Diferente de 92/96 (malha de superfície): aqui **não há superfícies, só pontos**.

## Ficha
- 124,5 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −16,7 dB média / −1,0 dB pico; total −16,6 / −0,8 (medido, **não ouvido**)
- **10 cortes duros** (8,7 · 14,7 · 32,9 · 61,2 · 65,6 · 73,0 · 80,6 · 95,0 · 107,9 s) ≈ 12 s/corte; **dentro do plano a câmera 3D desce/recua continuamente** (zoom-out de capsídeo → vírus inteiro → vírus na bactéria → galáxia de vírus).
- Voz **espanhola** em 1ª pessoa, ~2,6 palavras/s, tom de divulgador entusiasmado e honesto ("lo que pasa entre postura y postura es una reconstrucción"). Descrição do post: 1 parágrafo curto e pessoal.
- Post com **263 mil curtidas / 3,2 mil comentários** (grande viral de ciência).

## Sistema de rigor visível (o diferencial copiável)
- **Kicker no topo esquerdo** (x 4 %, y ≈ 3,6 %): `● <ORIGEM DO DADO>` em mono minúsculo caixa alta, 0,9 % da altura. A **bolinha** diz a verdade do que se vê: **verde `#4CD07A`** = estrutura medida (ex.: "ESTRUCTURAS REALES · PDB", "COMPROBACIÓN CONTRA LA CRIOTOMOGRAFÍA EMD-6002"); **âmbar `#F2A33A`** = modelo/esquema (ex.: "ESQUEMA · 37 °C EN LABORATORIO", "PATAS: TROZOS MEDIDOS + MODELO"). O kicker **troca a cada cena** — dá a sensação de "tudo é auditado".
- **Linha de aviso âmbar** abaixo do kicker nas cenas animadas (mono 0,8 %): "el movimiento de las patas es una reconstrucción con sus medidas reales".
- **Rótulos de fonte/ano** em mono pequeno cinza: "MODELO DE ... / CC BY", "NATURE COMMUNICATIONS · ENERO 2026".

## Estrutura temporal e do roteiro
| Tempo | Cena | O que aparece |
|---|---|---|
| 0–8,7 s | **Capsídeo gigante** (zoom extremo, 3 % da altura = 1 átomo visível), depois afasta e revela o vírus inteiro; título vermelho "BACTERIÓFAGO T4" (y 66 %) + sub "5.3 MILLONES DE ÁTOMOS" | Gancho: "isto é um vírus átomo a átomo" |
| 8,7–14,7 s | Close da cabeça: "T4" no topo, rótulo "CÁPSIDE · 9P23" | nome do assunto |
| 14,7–32,9 s | Vaina (bainha) com 138 peças, placa base, escala bacteriana "T4 · 0,2 MICRAS" (plano da bactéria como cortina de ruído cinza), **contador `3 385 427 → 5 325 933 ÁTOMOS REALES`**, card **RTX 3090** (render com dados reais: 99 % GPU · 15,9 GB · 313 W · 69 °C), erro de encaixe **0,87 Å** | credibilidade técnica |
| 32,9–61,2 s | Vírus pousa na membrana (areia branca de cubinhos), **patas andam** (texto vermelho "CAMINA", "HEXÁGONO", "ESTRELLA"), placa base abre; cola contrai de 92 para **42 nm** ("EN MILLONÉSIMAS DE SEGUNDO") | clímax científico |
| 61,2–80,6 s | **Corte em seção**: tubo atravessa a membrana (rótulo vermelho "MICROJERINGUILLA", "ADN DEL VIRUS"), DNA da bactéria picotado (barras brancas), bactéria cheia de vírus (**25:00** min em vermelho no canto), explosão de 150–200 cópias | processo |
| 80,6–95 s | **Comparação lado a lado**: "NUESTRO MODELO" (laranja, esq.) × "EL VIRUS REAL – 2015" (crio-tomografia cinza, dir.) → sobreposição, "**1 %** DE DIFERENCIA EN EL LARGO TOTAL" | prova |
| 95–107,9 s | Pergunta: "**¿UN SISTEMA AUTOMÁTICO?**" (vermelho, caixa escura) com o vírus contraindo sobre a membrana | virada filosófica |
| 107,9–124,5 s | **Zoom-out cósmico**: bola de vírus → ponto → campo de estrelas; "10³¹ VIRUS EN LA TIERRA / EN FILA: MÁS ALLÁ DE LAS 60 GALAXIAS MÁS CERCANAS" → card final "**CUÉNTAME CÓMO LO VES**" (¿VIVO O NO?) | convite |

## Paleta (medida)
- Fundo **`#02030C`** (quase preto-azul, 60–90 % da tela) — nunca `#000` puro.
- **Capsídeo**: pontos cinza-azulados claros `#C3C8D3` / `#A29686` (sombra), com **manchas rosa** nos vértices `#D890B8` (pentâmeros, 12 pontos). Reflexo laranja/azul sutil nas bordas.
- **Bainha/cauda**: laranja `#E0A060` (luz) / `#BF8E5F` (sombra); **placa base e fibras**: bege `#D8B888` e cinza-branco `#E8E8EA` (patas finas ~2 px).
- **Membrana bacteriana**: cubos/pontos brancos e cinza `#E8E8E8`/`#939494`, com grão (nuvem granulada nas bordas).
- **Vermelho-laranja de título** `#EE4310` (medido: `#EE4310`/`#EC4210`); texto de caixa escura `rgba(20,20,26,.78)`.
- Neutros: branco `#F5F6FA`, cinza kicker `#8C9094`, âmbar `#F2A33A`, verde `#4CD07A`.
- **Render de comparação**: crio-tomografia = tons de cinza médio com halo, translucida sobre o modelo (opacidade 60 %).

## Tipografia e layout
- **Títulos grandes**: sans **condensada ExtraBold** (Barlow Condensed / Archivo Narrow 800) **CAIXA ALTA**, vermelho `#EE4310`, altura de cap ≈ 2,5–3 % da altura da tela; centro-X; **y ≈ 66–70 %** (título principal "BACTERIÓFAGO T4", "SOLO ATACA BACTERIAS", "MIRA LO QUE HACE", "NO ES UN DIBUJO", "CAMINA", "HEXÁGONO", "¿UN SISTEMA AUTOMÁTICO?") sobre **tarja escura `rgba(20,20,26,.78)`** quando o fundo é claro (membrana). Em cenas cósmicas fica sem tarja.
- **Subtítulo mono** minúsculo: 0,9 % da altura, cinza `#A8AAB0` logo abaixo do título (ex.: "CADA PUNTO ES UN ÁTOMO MEDIDO EN UN LABORATORIO").
- **Números-herói**: mono grande, branco 3 % da altura (`3.385.427`, `5.325.933`), com legenda minúscula "ÁTOMOS REALES"; contador **sobe em 4 s** com easeOutCubic. Números vermelhos "0,87 Å", "1 %", "10³¹" em sans condensada 4 %, **ligadas ao rótulo mono embaixo**.
- **Rótulos com linha**: etiquetas mono 0,9 % com fio branco 1 px apontando para a peça ("VAINA · 138 PIEZAS", "PLACA BASE", "TUBO", "ADN DEL VIRUS", "CÁPSIDE · 9P23").
- Não existe legenda falada na tela: **a informação é o que a voz não diz** (títulos + rótulos). Fala e texto complementam, não repetem.

## Algoritmo de partículas (reproduzível, three.js/r3f)
1. **Dados**: arquivos de estrutura molecular do **Protein Data Bank (PDB/mmCIF)** — o vídeo cita "9P23" (cápside), "9P37" (ponta), "EMD-6002" (crio-tomografia). Para recriar: ler `.cif`/`.pdb`, extrair `x,y,z` (Å) e elemento (C, N, O, S, P); aplicar a **matriz de simetria** para gerar o capsídeo completo.
2. **Renderização**: `THREE.Points` com **5,3 M pontos** em `BufferGeometry` (posições Float32 = 64 MB, cores Uint8 = 16 MB; cabe em GPU 4 GB). Tamanho do ponto **0,7–1,2 px** (constante em pixels, não em perspectiva) — o "grão" de 1 px vem daí; **alpha 0,85**, `depthWrite:false`, blending normal (ordenar por distância só nos planos de close).
3. **Cor por componente** (atribuir no pré-processo): cápside `#C3C8D3` + 12 manchas `#D890B8`; bainha `#E0A060`; placa/fibras `#D8B888`/`#E8E8EA`. **Iluminação falsa** no shader: `brilho = 0,65 + 0,35·dot(normal_estimada, luz)`; sombra = `×0,6`. Normal estimada pela direção radial do centro da peça.
4. **Densidade/LOD**: no plano aberto (vírus a ~20 % da altura), subamostrar para 1/8 e aumentar tamanho para 1,6 px (evita moiré); no close (cápside ocupando 100 % da largura), usar 100 % dos pontos com tamanho 1,0 px — é o plano 0–1,3 s.
5. **Membrana bacteriana**: 400 000 cubinhos brancos instanciados (`InstancedMesh`, aresta 3 px) numa grade com **ruído** (Poisson) e **bordas granuladas** (alpha por distância, dither) → aparência de "areia".
6. **Animação científica**: patas e cola animadas por **keyframes de ângulo de dobradiça** entre 2 estados medidos (estendida 92 nm → contraída 42 nm); fibras com cinemática inversa simples (2 segmentos); tubo de ejeção = cilindro de pontos que cresce em 0,4 s.
7. **Contagem de átomos**: HUD mostra o número real que cresce (3 385 427 → 5 325 933) enquanto a nuvem "se monta" (pontos aparecem por camada, 0→100 % em 4 s).
8. **Comparação**: modelo (laranja/branco) sobreposto ao "scan" cinza em 50 % opacidade; escala igual; diferença destacada com número.
9. **Zoom cósmico final**: duplicar a esfera de vírus em 1 M instâncias; câmera recua 1000× em 17 s (`easeInOutCubic`), vírus vira ponto de 1 px branco sobre campo estrelado.

## Câmera
- **Plano contínuo descendo/recuando**: começa em zoom extremo (3 % da altura = pontos individuais), recua 15× em 8 s; depois "dolly-down" ao longo da cauda (11,7 → 14,3 s); câmera lateral baixa quando "o vírus caminha". Corte seco só quando muda de **representação** (átomos → seção → comparação).
- Sem DOF forte (nuvem de pontos); profundidade = **tamanho e opacidade menores ao fundo** (fog 0,3 em 10 u).
- Sem rotação do objeto; o vírus fica **vertical** (eixo no centro, x 50 %), aproveitando o 9:16.

## Áudio
- 0–3 s: −16,7 dB média / −1,0 dB pico (voz no frame 0) — **medido, não ouvido**. Esperado pad ambiental baixo; SFX presumíveis: "tick" no contador, whoosh em corte, impacto leve no "CAMINA". **Não ouvido**.

## Gancho e retenção
- **Motor**: **B** (5,3 milhões de átomos) + **D** (mistério: "se sempre se debateu se é um ser vivo") + **A** leve ("não é um desenho"). Convida por **provas encadeadas** ("no es un dibujo" → contador → RTX 3090 → comparação 1 %).
- Convite: pergunta aberta ao público ("cuéntame cómo lo ves", ¿vivo o no?) → comentários. **Sem pedir follow.**
- Esqueleto do roteiro (não a frase): (1) "isto que você vê é [objeto] reconstruído [unidade mínima]"; (2) dilema aberto do tema; (3) o que ele faz (3 verbos curtos); (4) prova de que é real (número + fonte); (5) processo em 5 passos com número de tempo/escala; (6) validação contra o real (margem de erro); (7) honestidade ("entre postura e postura é reconstrução"); (8) virada filosófica; (9) escala cósmica com número (10³¹); (10) pergunta.

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: three.js/r3f em Remotion **no navegador headless do Remotion** (WebGL ok); para 5 M pontos usar **render por frame** em 720×1280 (≈ 0,5–1 s/frame na GTX 750, 30 s ≈ 15–20 min). Alternativa: Blender Eevee com *Point Cloud* e Geometry Nodes (instanciar ico-esferas minúsculas).
2. **Adaptação X-GO**: em vez de vírus, **"o que acontece quando você clica em instalar"** como estrutura de pontos: repositório GitHub → ~1 M de pontos (arquivos) → instalador (cubo laranja) → app instalado. Mesmo sistema de **kicker com bolinha verde/âmbar** ("DADO REAL · GitHub API" × "ESQUEMA").
3. **Parâmetros**: fundo `#02030C`; pontos 0,7–1,2 px, alpha 0,85; título condensado vermelho `#EE4310` y 66 %; tarja `rgba(20,20,26,.78)`; kicker mono 0,9 % altura, x 4 %, y 3,6 %; contador ease-out 4 s; 10 cortes/125 s.
4. **Regra de honestidade**: sempre que misturar "medido" e "modelado", mudar a cor da bolinha (verde/âmbar) e dizer na fala. Todo número falado aparece na tela.
5. **Áudio**: voz −16 dB, pad −28 dB, tick de contador e hit em cortes.
