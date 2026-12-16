# 115 · Copia Motion: diagrama técnico escuro (DNA da ref. 2) (diagrama técnico escuro, câmera contínua)

Medido quadro a quadro (10 quadros/s nos trechos de movimento, recortes em tamanho real, Whisper, picos de áudio).
Peças prontas: `01-Ferramentas/11-CopiaMotion/motor/kit.js`. Cópias medidas: `01-Ferramentas/11-CopiaMotion/exemplos/ref2/` A (dedo/tecla), B (artigo claro), C (pilha verde), D (tema novo Face ID).

| Categoria | O que a referência faz | Como o motor copia |
|---|---|---|
| **DNA visual** | Ilustração técnica 2D "de manual": corte transversal (dedo, notebook, chip), diagrama de IA (pilha de camadas), artigo de revista. Fundo quase preto, poucos acentos (verde, rosa, roxo). Um apresentador no rodapé (avatar). | 3 linguagens: `corte` (A), `artigo` (B), `diagrama` (C). Kit com as peças comuns. |
| **Imagens** | 1080×1920. Assunto no terço do meio (y 580–1320), legenda em y 318, rodapé livre para o avatar (y > 1440). Objetos com geometria simples e proporção real (tecla 340 × 18, chip 424 × 32). | Mundo em coordenadas fixas; a câmera só muda zoom/posição. |
| **Texturas** | Hachura diagonal nas camadas (faixas 11 px, inclinação 40°), meio-tom (pontos) no osso e no cubo rosa, riscado fino na tecla, grão leve geral, trilhas de cobre na placa. | `pattern` SVG: `khc/khv` (hachura), `kmp`/`osso` (pontos), `risca`, `aro` (listras do corte). |
| **Cores** | Fundo #0b0b0c; verde #3ddc97 / #5ee3a0 (atividade, %); rosa #e65aa8 (produto); roxo #7c72ff (camadas/LoRA); pele #9a4243→#cc6f6c; cobre #d08a2c; alumínio #d9dce1→#7d8188. Saturação baixa, exceto acentos. | `COR` no kit. Grade por cena com curvas (`grade.json`) quando precisar casar o histograma. |
| **Iluminação** | Luz difusa de cima; acento = brilho próprio (glow verde sob a tecla, sob a camada ativa; halo rosa do cubo). Bokeh quente/frio desfocado atrás. | `filter` gaussiano 8–40 px; `fundoBokeh()` com paralaxe 15%. |
| **Sombras** | Suaves, para baixo (dy 18, blur 22, 55%). Mesa com sombra de contato. Sem sombra dura. | `feDropShadow` (`#som`). |
| **Câmera** | Plano contínuo, sem corte seco: zoom 0,6 ↔ 2,0, travelling para o detalhe (tecla → tampa → chip). Ease cúbico entre pontos-chave. | `CAM = [[t, zoom, x, y], …]` + `chave()`; mundo → tela: S + z·(mundo − K). |
| **Profundidade** | Desfoque de lente no que está perto da câmera (dedo subindo fica desfocado e escuro); bokeh no fundo; paralaxe leve. | Blur proporcional ao zoom (`(z − 1,25)·10`) + escurecer ao subir. |
| **Elementos 2D** | Fio fino branco (2 px) com bolinha na ponta ligando rótulo → objeto; colchete; seta de retorno; caixas de dados com borda 1,5 px. | `rotulo()`, colchete em `path`. |
| **Elementos 3D** | "3D falso" isométrico: lajes em paralelogramo com espessura, cubo com 3 faces. Nada de render 3D real. | `pilha()`, `caixa()`. |
| **Animações** | Ease-out curto (0,2–0,3 s); contagem de % em 0,3 s (curva 1 − (1 − x)³); passadas: faixa verde desce 9×/s; fichas surgem uma por palavra; a pilha achata em 0,35 s. | `conta()`, `prog()`, `ease()`. |
| **Transições** | Morphing dentro do mesmo plano (gráfico → miniatura "Figure 2"; pilha alta → pilha achatada; teclado sobe e some, pilha roxa nasce do chip). Painéis de dados entram por cima e somem com o zoom. | Interpolação de forma por `lerp` + opacidade; nada de corte. |
| **Tipografia** | Inter 500/700 (legenda 72 px, cinza #75767b → branco na palavra atual, caixa azul #2f7cf6 com 2 alças na palavra-chave); JetBrains Mono (rótulos técnicos, números, fichas); serifa Instrument no artigo. | `legenda()` + `grupos()` (`palavra@tempo`, `*` = caixa). Legenda entra ~0,4 s antes do tempo do Whisper. |
| **Áudio** | Voz no centro; efeitos curtos no tempo da imagem (clique da tecla, "whoosh" na troca de plano, tique em cada ficha, pop em cada painel); trilha muito baixa. | `copiamotion.py som`: efeito alinhado pelo ataque, ±70 ms; trilha −30 dB; −16 LUFS. |
| **Sincronização** | Palavra falada = palavra branca na legenda; cada dado novo aparece com um som; a câmera muda de alvo na pausa entre frases. | Tempos do Whisper; eventos de som nos picos medidos (grave < 150 Hz, agudo > 5 kHz). |
| **Pós-processamento** | Leve: nitidez, grão fino, vinheta preta no topo (legenda), glow nos verdes. Sem bloom forte nem aberração. | `unsharp 0,35` no ffmpeg, `VINHETA`, `filter` de glow. |
| **Tecnologia** | Parece After Effects + Illustrator (vetor). Aqui: SVG/HTML no Chrome sem janela (puppeteer), `seek(t)` determinístico, ffmpeg. | `copiamotion.py` (render, medir, som, juntar) (SSIM + composição + cor + textura + nitidez). |
| **Renderização** | 1080×1920, 60 quadros/s, antialias vetorial. | `render.mjs <cena> video <dur> 60`, JPEG 94 → x264 crf 17. |

## Notas de fidelidade (últimas medidas)
| Cena | Nota | Limite que sobra |
|---|---|---|
| B artigo | 89 | quase igual |
| C pilha verde | 81 | ícones/fontes exatas da ref. |
| A dedo/tecla | 70 (era 66) | textura pintada à mão do dedo; avatar fora |

## Erro que custou caro (registrado)
- Um `<linearGradient id="cap">` dentro do SVG roubava o `id` da camada da legenda: `getElementById('cap')` achava o gradiente e a legenda nunca aparecia. **Regra:** ids de SVG da cena nunca repetem `fundo/cena/ui/vin/cap`.
