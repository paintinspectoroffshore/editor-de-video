# DNA 96 · Dark 3D realista: bombardeiro furtivo (asa voadora, radar, superfície)

> Estudo, não cópia. Mesma "família gráfica" do 92 (leia `92_*/DNA.md` para o padrão de pílulas e legenda); aqui o foco é **superfície/painéis/ondas de radar**. Selo do autor omitido. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1/2.jpg` (48 quadros, 1 a cada 1,9 s, com tempo), `transcricao.txt` (PT-BR), `_tecnico.txt`. Cores medidas em frames (PIL).

## Ficha
- 91,8 s · 720×1280 · 30 fps · H.264/AAC · áudio 0–3 s: −17,0 dB média / −1,0 dB pico; total −17,6 / −0,8 (medido, **não ouvido**)
- **13 cortes duros** (15,6 · 26,4 · 31,6 · 38,0 · 42,9 · 44,8 · 48,4 · 53,9 · 61,2 · 61,8 · 67,2 · 72,0 · 76,7 s) ≈ 7 s/corte; **entre cortes a câmera continua voando** (órbita/dolly/travelling) — mesma regra do 92.
- Voz PT-BR masculina, ~2,7 palavras/s. Descrição do post: ficha técnica em parágrafos, sem hashtags (3 linhas), sem CTA.
- Render 100 % CG, sem apresentador.

## Estrutura temporal (5 atos)
| Tempo | Cenário | O que se vê |
|---|---|---|
| 0–11,9 s | **Montanha nevoada** (aérea 3/4) | avião cinza-escuro sobre relevo; rótulo "US$ 2 bilhões"; plano distante: o avião vira **ponto do tamanho de uma pomba** (círculos amarelos em avião e pássaro); pílula "B-2 SPIRIT" |
| 11,9–26,4 s | Céu claro + montanha | perfil frontal da cabine; close nas bordas da asa; **contorno amarelo** da asa em V (16,3 s) = "sem ângulos de 90°" |
| 18,2–26,4 s | **Estúdio preto** (corte 15,6 s) | vista de topo isolada: **seta vermelha** (radar vai para trás) → 2 **setas amarelas** (deflete para os lados) → frentes de onda ciano em arcos |
| 26,4–31,6 s | Preto | **pilha de camadas** do revestimento (RAM): 7 lâminas empilhadas, cores bege/marrom/vermelho; onda ondulada laranja entra e some; bloco ciano translúcido com "agulhas" de absorção |
| 31,6–48,4 s | Estúdio/zoom | os **4 motores GE F118 enterrados** com chamas de exaustão fria; **raio de sensor azul bloqueado por "X" vermelho** (37 s); painéis das armas (baia selada), numeração "AF 99 0128" nos painéis |
| 48,4–61,8 s | **Hangar** (luzes de teto) → **painel plano gigante** | microrreparos (círculos amarelos); fissura vermelha desenhada à mão; feixe azul entra e **feixes vermelhos refletem** (60 s: "ASSINATURA MAIOR") |
| 61,8–76,7 s | Painel + preto | tampa de compartimento, **borda serrilhada amarela** ("borda serrilhada · porta de acesso"); abertura com 5 setas vermelhas; contorno amarelo do avião |
| 76,7–91,8 s | Céu azul + montanha | perfil sereno, régua "21 m", 3 pílulas vermelhas empilhadas ("DETECÇÃO", "IDENTIFICAÇÃO", "RASTREAMENTO"); **fecho**: avião vira silhueta e some (loop com a abertura) |

## Paleta (medida)
- **Céu/montanha**: névoa azul-acinzentada `#BAC0C8` → `#AAAFBC` (topo), `#9EA4A8` (baixo), nuvem `#D8D9C9`; relevo verde-cinza `#8F9A84`; luz suave sem sol duro (haze alto).
- **Avião**: cinza metálico fosco `#817C77`/`#79746F` com painéis mais escuros `#58534E`, bordas pretas; marcas brancas/cinzas minúsculas.
- **Estúdio**: `#010101` (preto) → `#000104`; highlights brancos `#F4F2F1`; luz de teto em tiras brancas azuladas (hangar `#BFD8FF`).
- **Amarelo de destaque** `#E5D02D`/`#EED12B` (medido): contornos, setas de deflexão, bordas serrilhadas (preenchimento 80 % opaco `#F0DC6A`), legenda; círculos de alvo 2 px.
- **Vermelho de alerta** `#D15325`/`#BA3D1F` (medido) ou `#E33E38`: setas de reflexo, "X" de bloqueio, fissura, pílulas de detecção.
- **Ciano de radar** `#378BB1` (fios) / brilho `#35B8E8`: frentes de onda, grade, raio de sensor, vidro do RAM.
- Laranja onda absorvida `#FF8A3C`; chama de escape fria azul-branca `#BFD8FF` (não laranja).
- Pílula: `#1B2026` a 75 %.

## Layout (em % da tela)
- **Pílula de rótulo**: centro-X, **y ≈ 18,7 %** (um pouco mais baixo que no 92), altura 2 %, fundo cinza escuro translúcido, **bolinha** (amarela = nome, vermelha = perigo/detecção, azul = estado favorável, ex. "EXAUSTÃO RESFRIADA", "HANGAR CLIMATIZADO"), texto mono caixa alta 1,3 %.
- **Legenda**: idêntica ao 92: 1 linha, centro-X, **y ≈ 88–89,8 %**, sans 600 (~2,7 % da largura), branco `#FBFBFB` + 1 palavra-chave amarela `#E8D02A` por trecho (ex.: "pomba", "tenta", "deflete", "furtivas", "radares"). Alguns trechos esmaecem (**palavras passadas ficam cinza 55 %**) nas cenas de painel.
- **Linhas de chamada**: ponto-anel + fio 1 px branco + título sans minúsculo 1,5 % + subtítulo mono cinza ("MATERIAL ABSORVENTE DE RADAR", "LANÇADOR ROTATIVO") — igual ao 92.
- **Régua/cota** discreta: linha fina horizontal com "21 m" (mono, cinza 60 %) sob o avião (79 s).
- Sem número gigante.

## Materiais e luz (o "realismo" que o usuário quer estudar)
- **Pele do avião**: metal fosco com **normal map de painéis** e rebites; roughness 0,65; leve sujidade (ambient occlusion forte nas junções); reflexo especular tênue (nunca cromado).
- **Painéis em close (54–75 s)**: placas cinza-claro lisas `#9A9A98` com sulcos pretos de 3–6 px e **rebites brancos** (pontos de specular `#FFFFFF` 3 px) — a luz rasante lateral cria *highlights* só nos rebites. Fissura = ranhura escura com bordas faceadas (bevel 0,3 px).
- **RAM em camadas**: 7 lâminas empilhadas, cada uma com cor própria; **bordas chanfradas** brilhando (key light alta), sombra suave entre as lâminas; na versão "ciano" é vidro com **fresnel** e agulhas internas emissivas.
- **Exaustão**: bocais de metal escuro com **brilho prateado** e chamas fracas azuladas (emissão 1,5, bloom 0,4), gás "frio" = azul pálido, não laranja.
- **Iluminação**: no céu, luz difusa do alto e névoa (profundidade pela perspectiva atmosférica); no estúdio, **key softbox** frontal-alta + **rim** azul-frio; hangar: luzes de teto em linha formando reflexos longos na asa.
- DOF f/2,8 nos painéis (fundo e bordas desfocados em 20–30 px); foco profundo no céu. Bloom fraco 0,3; **sem grão**.

## Câmera
- Vista **de topo** (plano-mapa) no estúdio para mostrar a forma (V invertido); **3/4 de cima** nos planos de motor; **raso rasante** sobre painéis (travelling 60–80 px/s) para ler sulcos/rebites; **de frente** no céu (perfil da cabine).
- Escala: do avião inteiro (90 % da altura) → painel (4 % do avião = 100 % da tela) via zoom ≈ 25× em 6 s, sempre **com match de eixo** (corte em 61,2 e 61,8 s são dois cortes quase seguidos = "gag" visual de mudança de escala).
- Velocidade típica: dolly 6 %/3 s; órbita 25–35° em 4 s; travelling lateral 1,2 telas em 3 s.
- Cortes na batida da narração; entre cenas, transição com **dissolve por forma** (ex.: asa ocupa tela → preto).

## Movimento / easing
- Setas de deflexão: **draw-on 0,4 s** + pulso de brilho; frentes de onda: arcos se expandem 1,5 s `easeOutQuad`, alpha 1→0.
- Contorno amarelo da asa: stroke dash animado 0→100 % em 0,6 s (começa no bico).
- Fissura: segmento vermelho desenhado 0,5 s; reflexos: 5 setas saem do ponto em **leque** em 0,3 s.
- Pílulas: fade-in 0,2 s, saem por fade-out 0,2 s ao entrar a seguinte (empilham até 3).
- Painéis: "respiram" com dolly de 3 %/s; rebites têm sparkle 1 frame.

## Áudio
- 0–3 s: −17,0 dB média / −1,0 dB pico (voz já no 0,1 s) — **medido, não ouvido**. Esperado: trilha tensa baixa; SFX presumíveis: "bleep" de radar a cada onda, "ping" ao refletir, whoosh nas mudanças de escala. **Não ouvido**.

## Gancho e retenção
- **Motor**: **B** (US$ 2 bilhões + "do tamanho de uma pomba") + **A** (crença quebrada: "não tenta ser invisível, engana a física"). Imagem do gancho: avião grande → vira ponto minúsculo ao lado de pássaro.
- Esqueleto do roteiro (não a frase): (1) "[objeto caro] aparece como [coisa minúscula] no [sensor]" (número + comparação); (2) reenquadramento ("não é X, é Y"); (3) segredo 1 (forma); (4) segredo 2 (material); (5) segredo 3 (peças escondidas); (6) custo oculto (manutenção, hangar climatizado); (7) pequena falha pode comprometer (fissura); (8) detalhes finos (bordas dos painéis); (9) resumo com número (20 m) + frase moral ("se você vê, não é o alvo"). **Sem CTA**.
- Retenção: a cada 5 s uma ideia nova; cena do painel (53–76 s) é "close micro" para segurar a atenção.

## Como recriar sem copiar (X-GO)
1. **Ferramenta**: **Blender Eevee** para renders PNG (720×1280, ~1,5 s/frame na GTX 750) + **Remotion** para pílulas/legenda/linhas; alternativa r3f com `MeshStandardMaterial` + normal map + `EffectComposer`. IA de vídeo só no céu/montanha, nunca nos painéis (precisam ser limpos).
2. **Objeto próprio**: caixa de instalador X-GO / servidor / pendrive em corte → camadas de "revestimento" (1 camada = 1 etapa do instalador), rebites/painéis como pastas, **fissura = bug** (vermelho), **setas de reflexo = ataque**.
3. **Parâmetros**: fundo `#010101` + vinheta; cinza metal `#817C77` roughness 0,65 + normal map de painéis; key 5600 K, rim `#BFD8FF`; amarelo `#E5D02D` 2 px, vermelho `#D15325`, ciano `#378BB1`; pílula y 18,7 %; legenda y 89 % (mesmo padrão do 92).
4. **Cortes**: 13 por 92 s; 1 corte a cada 7 s e 1 "gag de escala" (zoom 25×).
5. **Áudio**: voz −16 dB; trilha tensa −28 dB; bleep de radar nas ondas.
