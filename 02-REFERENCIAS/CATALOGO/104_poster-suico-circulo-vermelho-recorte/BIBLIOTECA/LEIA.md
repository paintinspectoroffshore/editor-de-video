# BIBLIOTECA 104 · poster-suico-circulo-vermelho-recorte

> Estudo, não cópia: pegamos a gramática (layout, ritmo, cor, movimento). Nunca a arte, os personagens de filme, nem o texto.
> Fonte: pin do Pinterest (motion designer, legenda "minimalist design… how many hours"). 15,1 s · 714×1260 · 30 qps.

## Arquivos desta pasta (olhe nesta ordem, 1 imagem por vez)
1. `../quadros-detalhe-1.jpg` — 24 quadros a cada 0,6 s (o vídeo inteiro numa imagem)
2. `transicoes/T01–T04.jpg` — 12 quadros seguidos em cada troca (3,0 · 4,4 · 5,7 · 9,0 s)
3. `elementos.jpg` — recortes em resolução cheia (cabeçalho de pôster, círculo+recorte, palavra gigante borrada, card do cérebro, selo "Dolby", badge HUD, palavra gigante cinza, X vermelho)
4. `movimento.png`, `cenas.json`, `dados.json`, `legenda.json`, `texturas.jpg` — números

## 1. DNA em 1 frase
Pôster editorial suíço vivo: fundo cinza-papel em degradê radial, **círculo vermelho sólido** atrás de **uma figura recortada em P&B**, texto cinético palavra a palavra (fina pequena em cima + negrito grande embaixo), micro-tipografia de pôster nos cantos, alternando com **telas pretas** de texto branco; trocas por empurrão lateral rápido ou zoom-soco no texto.

## 2. Números-chave (medido)
- Duração 15,1 s; 5 cenas (média 3,0 s) mas **~11 "planos"** visuais (troca de pôster a cada 1,3–1,6 s).
- Paleta global: `#030303` 50 % · `#847E7F` 16 % · `#484748` 12 % · `#B5B0B0` 11 % · `#E3E3E3` 6 % · **vermelho `#9B000C`–`#C10111` 3 %** (único acento).
- Saturação média 19 (quase P&B). Luz alterna: pôster claro (luz 130–140) ↔ tela preta (luz 18–21).
- Fala: ~1 frase a cada 2,7 s; texto troca a cada 1,3 s; legenda fica entre 30 % e 45 % da altura (no pôster) ou centro (tela preta).
- Volume 0–3 s: média −18,8 dB, pico −0,2 dB (narração + trilha desde o quadro 1, sem silêncio).

## 3. Câmera (medido + visto)
- Sempre "câmera de motion": sem tremor. Cada plano tem **deriva lenta** contínua: pan → 5 %/s (C01), push-in 11 %/s (C03), pan ← 16 %/s (C04, deslize de saída). Leve giro na tela preta (+9,7 °/s na saída da C02 = zoom-soco).
- Figura recortada e fundo andam em **velocidades diferentes** (paralaxe 2D): figura sobe/escala ~3 % por plano, círculo quase parado.
- Final: tela preta com marca no centro, zoom-in lento ~2 %/s até o fim (1,6 s).

## 4. Personagens e figuras
- Uma figura por pôster, **recortada, P&B de alto contraste**, sombra suave no chão ou nenhuma. Na ref.: homem de terno com pedra no lugar da cabeça, cérebro P&B, silhueta num pedestal preto, dupla de atores, dupla de animação 3D dessaturada, câmeras de segurança, astronauta de perfil.
- Expressão: quase sempre parada (é foto); o "movimento" vem da câmera e da escala. Nada de boca falando.
- Regra para nós: figura = **foto real/render recortado, sem cor** (a única cor da tela é o vermelho do círculo).

## 5. Elementos (biblioteca de peças) — ver `elementos.jpg`
| Peça | Como é | Quando |
|---|---|---|
| Círculo vermelho | disco sólido `#C10111`, 55–70 % da largura, atrás da figura, centro ~40 % de altura | pôster claro |
| Círculo pontilhado | contorno vermelho tracejado/pontilhado em volta, raio ~1,2× | pôster 1 |
| Bolinhas vermelhas | 1–2 discos pequenos (4–8 % largura) soltos | pôsteres |
| Retângulo vermelho | bloco sólido vertical com moldura fina vermelha deslocada | pôster cérebro |
| Arcos finos | 2–3 circunferências finas cinza enormes, cortando o quadro | fundo de pôster |
| Palavra gigante borrada | 1 palavra preta, 35 % da altura, desfoque gaussiano, deslizando na base | atrás da figura |
| Palavra gigante cinza | `#4A4A4A` sobre preto, 2 linhas, cortada nas bordas, rolando para o lado | tela preta com figura |
| Micro-tipografia | blocos de 6–8 px: "nome/assinatura", data, menu "welcome · videos · …", "•••", "#portfolio", nº em círculo | cantos do pôster |
| Selo de cabeçalho | caixa com texto em caixa-alta (tipo selo de som/edição) no topo | pôster 4 |
| QR + código de barras | quadradinhos pretos pequenos ao lado da figura | pôster 1 |
| Card de imagem | foto colorida pequena em caixa preta no canto sup. esquerdo | pôster cérebro |
| Badge HUD | logo branco com grade/globo + barra **verde-limão `#C8F000`** | tela preta |
| Cantoneiras | linhas finas brancas em L, cantos de enquadramento | tela preta |
| X vermelho | X em contorno vermelho fino, girado | pôster 5 |
| Botão/alavanca | pílula/círculo cinza no canto sup. direito | tela preta final |

## 6. Movimentos e transições (o coração do estilo) — ver `transicoes/`
- **Texto cinético palavra a palavra:** cada palavra entra com fade 0→1 em ~3 quadros (0,1 s), sem deslocamento; a frase se monta conforme a fala (T02: "the" → "the thing" → "the thing you"). Palavra nova pode entrar **cinza 50 %** e virar branca/preta ao ser dita.
- **Hierarquia em 2 linhas:** linha 1 fina e pequena (≈ 45 % do tamanho), linha 2 negrito grande; linhas se sobrepõem (entrelinha negativa ~−20 %).
- **Zoom-soco de saída (T02, 4,33→4,47):** texto escala 1→3× em 4 quadros com leve giro, depois **corte seco** para o próximo plano. 
- **Empurrão lateral (1,4 s e 7,1 s):** o pôster inteiro desliza para a esquerda em ~4 quadros (com motion blur), o novo entra da direita já com a figura entrando um pouco depois (atraso ~2 quadros).
- **Corte seco para preto (T01, 3,0 s):** pôster → tela preta; na preta, planeta/objeto já entra girando na borda e o texto acende por fade.
- **Figura entra por baixo/lado** com easing forte (ease-out, ~8 quadros) e para; depois deriva.
- **Palavra gigante** rola na horizontal sem parar (≈ 8 %/s), borrada.
- **Corte no beat**: cortes duros em 1,47 · 3,03 · 4,47 · 5,73 · 7,2 · 8,8 · 10,53 · 13,07 s (≈ a cada 1,3–1,6 s).
- Fim: corte seco para preto + marca centralizada (fonte regular branca) com zoom lento.

## 7. Cor, luz e textura
- Pôster claro: fundo degradê radial `#E3E3E3` centro → `#B5B0B0` borda (vinheta suave). Figura P&B. **Vermelho único `#C10111`** (sombra `#9B000C`). Leve grão.
- Tela preta: `#030303`, figura P&B iluminada por luz dura lateral, cinza `#484748` nas palavras gigantes. Acento opcional verde-limão só no badge HUD.
- Nada de gradiente colorido, nada de brilho/neon.

## 8. Tipografia
- Sans grotesca condensada estreita (tipo Helvetica Neue Condensed / Inter Tight / "Roboto Condensed"), **tracking negativo** (−4 % a −6 %).
- Título: linha fina (Light/Regular, ~40 px a 1080) + linha forte (Bold, ~90–110 px a 1080). Minúsculas.
- Micro-texto: sans regular 14–18 px, caixa-alta em selos.
- Palavra gigante: Bold/Black 380–450 px.

## 9. Legenda (medido)
Não há legenda separada: **o texto cinético é a legenda** (fala = palavras na tela). Faixa 30–45 % da altura no pôster, centro na tela preta. Troca a cada ~1,3 s (`legenda.json`).

## 10. Som (medido, **não ouvido** em detalhe)
Narração masculina calma, inglês, ~2,1 palavras/s; trilha lo-fi/eletrônica contínua; cortes no beat. Sem silêncio no início.

## 11. Roteiro visual cena a cena (tempo · fundo · visual · texto)
| t (s) | fundo | visual | texto |
|---|---|---|---|
| 0,0–1,4 | pôster claro | homem-pedra no PC, círculo vermelho + pontilhado, QR, barras, micro-texto topo | "getting good / at editing" |
| 1,4–3,0 | pôster claro (empurrão ←) | retângulo vermelho + moldura, cérebro P&B entra por baixo, card colorido do cérebro, "SKILL" gigante borrado rola | "it's not about / the skills" |
| 3,0–4,4 | preto (corte) | planetas nas bordas sup./inf., ✱ branco | "it's about how / you absorb" → zoom-soco |
| 4,5–5,7 | pôster claro | silhueta no pedestal preto, linhas finas de quadro | "the thing you see" palavra a palavra |
| 5,7–7,1 | pôster claro | dupla P&B diante do círculo, selo no topo | "either / in movies" |
| 7,2–8,8 | pôster claro (empurrão ←) | dupla animada P&B, círculo, bolinha, X vermelho | "or animated / films" |
| 8,8–10,5 | preto | câmeras de segurança P&B, badge HUD, cantoneiras | "studying the / the work" → "of other / people" |
| 10,5–13,0 | preto | astronauta de perfil, palavra gigante cinza rolando | "and / implementing it" → "in your own / ideas" |
| 13,0–15,1 | preto | marca centralizada, zoom lento | assinatura |

## 12. Como recriar no nosso pipeline
- Motor: Remotion (composição própria `Poster104`), 1080×1920, 30 qps. Fotos recortadas: `fotos.py` + `recortar.py` (P&B forçado por filtro `grayscale(1) contrast(1.25)`).
- Estrutura do json: lista de **planos** `{fundo: claro|preto, figura, acento: circulo|retangulo|nenhum, linha1, linha2, gigante, entrada: empurrao|corte|soco, micro:{…}}`; texto palavra a palavra sincronizado pelo tempo das palavras da voz.
- Duração de plano 1,3–1,8 s; alternar claro/preto a cada 2–3 planos.

## 13. Checklist de conferência (no nosso vídeo, antes de mostrar)
- [ ] Única cor saturada = vermelho do círculo/retângulo (+ verde-limão só no badge, opcional).
- [ ] Toda figura P&B recortada; nenhuma foto colorida grande (só o card pequeno).
- [ ] Texto em 2 linhas fina/negrito, minúsculas, entrando palavra a palavra.
- [ ] Planos de 1,3–1,8 s; corte duro a cada troca; pelo menos 1 empurrão lateral e 1 zoom-soco.
- [ ] Alterna pôster claro ↔ tela preta.
- [ ] Micro-tipografia nos cantos de todo pôster claro.
- [ ] Deriva de câmera contínua (nenhum plano 100 % parado).
- [ ] `dissecar.py conferir <nosso.mp4> <esta pasta>` sem ⚠️.
