# DNA 93 · Dark 3D "maquete" de cibersegurança (cassino, aquário, rede) com anotações

> Estudo, não cópia. Selo do autor omitido (aparece no último quadro, ~138 s). Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 2,9 s, com tempo), `transcricao.txt` (inglês, ~330 palavras), `_tecnico.txt`. Cores medidas em frames (PIL).
> Diferença para 92/96: **cenário low-poly estilizado e emissivo** (neon sobre preto), não fotorrealismo de peça metálica. É o "modelo narrativo de cena": uma sala/prédio com **personagem-objeto** (o aquário) atravessando locais.

## Ficha
- 139,6 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −16,9 dB média / −1,5 dB pico; total −17,0 / −1,4 (medido, **não ouvido**)
- **Só 2 cortes duros** (21,7 e 107,8 s). O resto é **câmera contínua**: o vídeo "viaja" pelo cassino → cabo → armário de rede → sala de servidores → "mundo exterior" → rede isolada. A mudança de lugar é anunciada pelo **kicker de local** no topo.
- Voz em inglês, ~2,4 palavras/s, tom de analista calmo; frases curtas, pausas de ~0,3 s em perguntas.
- Descrição do post: 3 linhas curtas + emoji; sem hashtags longas.

## Mundo 3D (cenografia)
| Local (kicker) | Visual | Tempo |
|---|---|---|
| CASINO FLOOR | salão escuro com fileiras de caça-níqueis (azul-petróleo), mesa redonda de bar, **aquário cilíndrico** no centro, ondas de caustics projetadas no piso | 0–18 s, 27–30 s, 47–53 s, 109–139 s |
| INSIDE THE TANK | interior ciano brilhante, peixe e sensor (haste preta) com ponto-alvo | 18,9 s |
| UNDER THE FLOOR / INSIDE THE CABLE | túnel de cabos com linhas azuis em perspectiva, cabo grande translúcido com "conectores" luminosos | 30,5 s, 39–43 s, 120 s |
| NETWORK CLOSET | patch panel preto, cabos descendo, LEDs ciano/âmbar, "trust" em serifa gigante | 33–62 s |
| SERVER ROOM | corredor de racks com luzes âmbar/branco, 4 barras de ouro (os dados), luz do teto em tiras | 65–86 s |
| OUTSIDE | plataforma + feixe laranja subindo (dados saindo) + "about 10 GB" | 45 s, 77 s |
| YOUR NETWORK | vista isométrica 40° do aquário em grade azul, linhas tracejadas azuis (permitido) e laranja (bloqueado), muros verde-neon (segmentação) | 88–108 s |

## Paleta (medida)
- Fundo: `#01080E` / `#000104` / `#020D17` (preto-azulado), 70 % da tela. Estruturas escuras `#0E1217`, painéis `#1F2529`.
- **Ciano água/aquário** `#207D9C` → `#2486A3` (médio), brilho `#6FE3F2` nas bordas; água clara `#366266`; caustics `#103E4F`.
- **Âmbar/dados saindo** `#B46436` → `#E8A24A`; dourado do aquário e barras de ouro `#F0B952` (medido #EFB953 em 82 s).
- **Verde-neon segmentação** `#2DE0A8` (muros), laranja "perigo" `#FF8A3C` (rota do atacante), azul-claro `#7FB0FF` (rota permitida).
- Texto: branco `#F5F8F9`, cinza anotação 55 % `#8A9199`, tags de local branco 85 %.
- Aviso de teste: "Illustrative reconstruction" em caixa fina com borda cinza 40 % (topo direito).

## Layout (em % da tela)
- **Kicker de local**: x 6 %, **y ≈ 13 %**, texto mono/sans expandida CAIXA ALTA, tracking +14 %, ~1,2 % da altura, precedido de traço "—". Troca por *crossfade* 0,3 s quando muda de lugar.
- **Etiqueta "Illustrative reconstruction"**: canto superior direito, x 68–93 %, y ≈ 13 %, fonte sans minúscula 0,9 % da altura, caixa de borda arredondada. Presente em **todos** os planos (aviso de honestidade).
- **Legenda**: centro-X, **y ≈ 75,6–78,7 %**, 1 linha (2 em frases longas), caixa escura arredondada `rgba(0,0,0,.55)` com cantos 8 px e padding 10×6 px; fonte **sans média tipo Archivo/Inter**, ~2,1 % da altura (≈ 23 px em 1080); texto branco.
- **Legenda palavra-ativa**: palavra já falada = branco 100 %, próximas = cinza 45 %, **palavra-chave com sublinhado branco de 2 px** (ex.: "data", "fish", "temperature"); vira pinça a cada ~1,5 s. Em dois momentos a caixa tem cor (laranja `#FF8A3C` em "an attacker" a 62 s).
- **Palavra gigante serifada**: "trust" (53–57 s) e "segmentation" (91 s): fonte **serif editorial tipo Cormorant/Playfair Display Light**, branca, ~9 % da altura, canto superior esquerdo (x 6 %, y 25–28 %), fade 0,4 s.
- **Número em destaque**: "about **10** GB" — "10" em mono 6 % da altura, unidade "GB" 1,4 %, fonte citada abaixo em 0,9 % ("Reported by security firm …, 2017"), tudo y 53–60 %.

## Anotações 3D (linhas de chamada)
- **Ponto-alvo** = anel de 10 px (branco, 1 px) + ponto central; **linha fina** reta (1 px, branca 85 %) leva a um rótulo **sans minúscula** (1,3 % da altura, ex.: "laptop", "aquarium monitor", "sensor probe", "business servers", "the objective", "the side door").
- Surge por **draw-on 0,35 s** (linha cresce do alvo para o texto) + fade do texto 0,2 s. Some em 0,2 s quando o alvo sai de quadro.
- **Listas em perspectiva**: 3 rótulos cinza empilhados que acendem um a um (temperature → cleanliness → feeding) — cada um fica branco 100 % quando falado.
- **Linhas de rota** no chão: azul tracejada (permitido), laranja pontilhada (ataque) com **partículas âmbar** viajando 1,6 s ida, curvas Bézier suaves; anéis ciano concêntricos nas "devices" do salão (radar de rede), pulsando 1,2 s.
- Persistência: a mesma "etiqueta de local + illustrative reconstruction" nunca some; as anotações duram 2–4 s.

## Câmera
- **Contínua**: dolly-in lento 5–8 % por plano; **órbita aérea** em torno do aquário (ângulo de 20° → 45°); travelling para dentro de cabo; vista **isométrica 40–45°** na cena "YOUR NETWORK" (como maquete).
- Lente ~35 mm equivalente, **DOF rasa** no aquário (fundo vira bokeh de luzes âmbar); planos de cabo/macro f/1,8.
- Velocidade de transição entre locais: **0,8–1,2 s de fly-through** (câmera atravessa uma textura escura, ex.: dentro do cabo) em vez de corte; os 2 únicos cortes duros marcam mudança de ato (21,7 s → entra no sistema; 107,8 s → moral final).

## Materiais e luz
- Aquário: cilindro de acrílico com tampa/base preta e **borda dourada** (metalness 1, roughness 0,3, `#C9A24B`), água **emissiva ciano** com gradiente vertical e partículas (bolhas), plantas escuras em silhueta, peixes sombreados; luz interna volumétrica.
- Salão: superfícies foscas escuras (roughness 0,8), luzes pontuais âmbar e azul, **caustics animadas no piso** (rede de linhas azul `#103E4F`).
- Cabos e conectores: plástico semitransparente com **glow ciano** nos nós; LEDs pequenos emissivos (bloom 0,5).
- Servidores: caixas azul-escuro com faixas âmbar de LED; barras de ouro com emissão `#F0B952` e bloom forte (os únicos objetos quentes → olho vai neles).
- Não há reflexos de espelho: estética **flat-shaded + emissiva + névoa volumétrica**; fácil de reproduzir em three.js.

## Estrutura do roteiro (esqueleto, não a frase)
1. 0–8,5 s **Gancho em 3 batidas** ("[dado] foi roubado de [lugar] por [aparelho absurdo]" → "não era X" → "era Y"). Em 0–2,7 s aparece o aquário no meio da tela com luz laranja saindo.
2. 8,5–18,6 s Quebra de descrença ("parece falso") + tese genérica ("nem todo computador parece computador") + "o que aconteceu".
3. 18,6–33 s O objeto e sua função inocente (3 usos) + frase-conceito ("toda coisa conectada é superfície de ataque").
4. 33–47 s O fato central com número e fonte (10 GB, empresa, 2017).
5. 47–63 s "O que importa" → por que funcionou (confiança: acesso, credenciais, caminhos).
6. 63–89 s O ataque em 3 perguntas ("pode falar com...? alcançar...? mandar de volta?") + termo técnico (exfiltração) + objetivo do red team.
7. 89–108 s **Defesa**: segmentação (serifa gigante) com o objeto isolado e rotas verdes/laranja.
8. 108–131 s Lição geral (3 "every ..." em paralelo) + imagem de porta da frente vs porta lateral.
9. 131–139,6 s **Pergunta final de escolha** ("o que é pior: A ou B?") → comentário. **Sem pedir seguir**. (O selo do autor aparece nos últimos 2 s: omitido.)
- Retenção: a cada 2–3 s mudança de enquadramento e uma nova anotação; **kicker de local** dá sensação de progresso (7 locais). Loop leve: final volta ao aquário do começo.

## Gancho e retenção
- **Motor**: **D** (mistério com dono: o "culpado" improvável, "invasão num cassino") + **A** (crença quebrada: "nem todo computador parece computador"); **B** apoia no meio (10 GB com fonte) e a legenda do post puxa **C** ("você provavelmente tem algo igual em casa"). Máx. 2 motores no gancho: D+A.
- Convite: **pergunta de escolha binária** (A ou B) + "send this" implícito; comentário, não follow.

## Áudio
- 0–3 s: −16,9 dB média / −1,5 dB pico (voz no frame 0) — **medido, não ouvido**. Trilha ambiental baixa esperada (drone sombrio, pulso eletrônico); SFX presumíveis: "ping" de rede ao acender anéis, zumbido de cabo, whoosh nos fly-throughs. **Não ouvido**; marcar com `sonoplasta`.

## Como recriar sem copiar (X-GO)
1. **Ferramenta recomendada**: **Remotion + react-three-fiber** (é low-poly emissivo, roda em GTX 750). Fundo `#01080E`, névoa exponencial `fogDensity 0.05`, `Bloom` (intensidade 0,6, threshold 0,35), `DepthOfField` suave só nos closes.
2. **Cenário**: 1 "personagem-objeto" (ex.: **roteador/dongle X-GO/PC em loja**) em um ambiente de 4–6 locais (balcão, cabo, armário, servidor, internet). Cada local = bloco 3D reutilizável de caixas + emissivas.
3. **Anotações em código** (HTML/SVG): componente `Callout(target3D→2D, text)` com anel + fio 1 px + rótulo; projetar posições com `Vector3.project(camera)`; draw-on 0,35 s.
4. **Kicker de local** (x 6 %, y 13 %) e etiqueta "ILLUSTRATIVE RECONSTRUCTION" fixa em todos os planos (copie a ideia de honestidade: "Reconstrução ilustrativa").
5. **Legenda** caixa escura `rgba(0,0,0,.55)`, y 76 %, 1 linha, palavra falada branca / futuras cinza 45 % / palavra-chave com sublinhado 2 px (`<mark>` + `text-decoration`).
6. **Rotas**: partículas âmbar em Bézier 1,6 s; verde-neon `#2DE0A8` para zona segura.
7. **Câmera**: dolly-in 6 %/plano, órbita 25°/4 s, fly-through 1 s; 2 cortes em 140 s.
8. **Roteiro**: gancho 3 batidas → quebra de descrença → fato com fonte → "por que funcionou" → 3 perguntas → defesa → lição em tríade → pergunta binária.
