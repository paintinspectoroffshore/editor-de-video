# DNA 89 · Vermelho/claro-escuro: anúncio de ferramenta de render (cartões de UI, números, prova em barras)

> Estudo, não cópia. Selo do autor omitido (cartão de perfil final tem nome/@: omitido). Nome da ferramenta (raea) e dos concorrentes citados (Remotion, HyperFrames) são o assunto. Arquivos: `quadros.jpg` (8), `quadros-detalhe-1.jpg` (24 quadros, 1 a cada 1,8 s), `transcricao.txt` (pt-BR), `_tecnico.txt`, descrição no `.info.json` (declara "motion design e voz de IA").

## Ficha
- 42,7 s · 720×1280 · 30 fps · H.264/AAC · **0 cortes duros** (tudo é uma só composição contínua com transições animadas) · áudio 0–3 s: −16,3 dB média / −1,6 dB pico; total −18,0 / −1,3. Medido, **não ouvido**.
- Narração IA em português, ~2,6 palavras/s; legenda por palavra (blur-in) = fala.
- Conceito: **mini-keynote em 9 capítulos**, cada um com um kicker (rótulo) e **um único cartão de UI** como herói; fundo alterna escuro e claro por capítulo (ritmo visual sem cortar).

## Estrutura de capítulos (HUD de progresso)
- **Barra segmentada** no topo: 9 segmentos finos (altura 2 px) x 7–93 %, y≈12 %, cada um ≈ 9,2 % da largura com vão de 1 %; segmentos concluídos = branco/cinza-claro, atual = vermelho `#FC2D4A` com preenchimento crescente, futuros = cinza 20 %.
- **Kicker** abaixo (y≈14,5 %): ponto vermelho Ø6 px + rótulo em caixa alta 12 px, tracking +0,18 em, cinza `#9A8F93`.
- Sequência: `A FERRAMENTA` (0–3,7 s) → `A VELOCIDADE` (3,7–7,4) → `O PREÇO` (7,4–9) → `COMO FUNCIONA` (9–16) → `O PROBLEMA` (16–21) → `A PROVA` (21–26,5) → `O QUE ELA FAZ` (26,5–32) → `A INSTALAÇÃO` (32–36) → `O MATERIAL` (36–42,7). (tempos lidos nos quadros, ±0,9 s)

## Layout (% da tela, medido)
- Barra y 12 % · kicker y 14,5 % · **cartão herói y 20,5–57 %**, x 8,5–90 % (≈ 590 px de largura; altura 36–46 % da tela) · **legenda y≈66 %** (2 linhas máx., alinhada ao centro ou à esquerda x 6 %) · **respiro vazio y 72–100 %** (só com glows desfocados).
- Cartão: raio 22–26 px, borda 1 px branca 8 %, sombra interna superior (luz de vidro), sombra externa `0 20 60 rgba(0,0,0,0.5)` (dark) / `0 14 40 rgba(120,60,70,0.12)` (light); cabeçalho de janela com 3 pontos cinza Ø9 px (sem cores macOS) + ícone vermelho 20 px + título 13 px bold.
- Plano de **barras de corrida (A PROVA)**: 3 linhas 78 px, ícone 54 px à esquerda, nome 15 px, barra 340×10 px, valor "7,2 s" 22 px bold à direita (vencedor em vermelho), nota de rodapé 10 px caps tracking ("TESTE DO SITE DA RAEA · MAC M5 PRO · 6 CENAS · 720P") — **fonte do número sempre na tela**.
- **Fundo**: base `#070609` (dark) com **brilho radial vermelho** `#681828`→transparente nos cantos (2 manchas de 500 px, blur 90 px) + **ícone gigante desfocado** (logo vermelho 280 px, blur 28 px, opacity 40 %) no canto inferior direito, flutuando devagar; light: `#EFEBEC` + mancha rosa `#E3B9BF` blur 100 px no canto superior esquerdo + o mesmo ícone gigante desfocado em rosa `#E8A0AA`.

## Paleta (medida)
- Dark: `#070609` (fundo), `#13090E`/`#1E0E12` (zonas), `#0C060B`, brilho `#681828`, cartão `#14090F`→`#1A1016` translucido; cinza texto `#59464B`/`#9A8F93`
- Light: `#EFEBEC`/`#E9E0E1`/`#EDE6E6` (fundo), `#FCFBFB` (cartão branco), rosa-glow `#E3B9BF`, rosa texto-fantasma `#E1CACE`
- **Vermelho de marca `#FC2D4A`** (medido 7 900 px a 0,5 %); vermelho-escuro de contorno `#C82848`; alpha-glow `#F82848`
- Branco `#FFFFFF`, preto-texto light `#2A1F23`; verde do ícone `</>` HyperFrames `#2FA060`; ícone Remotion branco com texto serifado preto
- Estado de sucesso: contorno vermelho `#FC2D4A` com check branco (não verde)

## Tipografia
- **Legenda**: sans humanista/grotesca **SemiBold** (SF Pro Display / Inter 600) 34–36 px, `#FFFFFF` (dark) / `#2A1F23` (light), entrelinha 1,1; palavras não ditas ainda ficam **desfocadas e a 30 % opacidade** (blur 6 px → 0 ao serem faladas); palavra-chave em **serifa itálica** (Instrument Serif/Playfair Italic) vermelha `#FC2D4A` 40 px ("*cinco* vezes", "*skills*").
- **Números gigantes**: sans bold 120 px (5×, 0×) vermelho `#FC2D4A`, sufixo "x"/"s" 40 px; relógio "21 s" 80 px preto; valores de barra 22 px.
- Rótulos de UI: 13–15 px; caps de rodapé 10 px tracking +0,1 em.

## Movimento / easing (peças-chave)
- **Contadores**: 0→5 em 1,6 s `easeOutExpo` (o anel ao redor do ícone sobe junto); cronômetro com ponteiro girando e arco vermelho crescendo, valor "0 s → 21 s → 25 s" em 2,5 s.
- **Corrida de barras** (A PROVA): as 3 barras enchem em paralelo; a do vencedor termina em 0,6 s (7,2 s escalonado), as outras continuam até 25,0 s e 34,5 s; ao final surge pílula vermelha "4,8x mais rápido que o HyperFrames".
- **Diagrama de código→GPU**: linhas de "código" (barras cinza+vermelho) aparecem uma a uma (stagger 80 ms); seta vermelha pulsa; o chip "GPU" acende vermelho; 6 quadradinhos numerados 1–6 enchem; um "navegador" riscado aparece e é cortado (**anotação de "sem navegador"**).
- **Transição entre capítulos**: crossfade com **blur de 20 px + scale 1,04→1,0** (0,5 s), fundo alterna dark↔light com camada cinza intermediária (visto em 15 s/20 s). Zero corte.
- **Legenda**: palavra a palavra com blur-in 0,15 s; frase some com fade 0,2 s antes da próxima.
- **Cursor** (mão): aparece na instalação e no CTA, clica com ripple; botão "Seguir" → "Seguindo ✓" com carimbo "+1 SEGUIDOR" (inclinado −8°, vermelho).
- Glows e ícone gigante: drift lento 8–12 px/s.

## Áudio
- 0–3 s: −16,3 dB / pico −1,6 dB. Narração IA entra no 1º quadro (promessa). Música/pulso baixo suposto; "tick" nos contadores e "ding" no check. Não ouvido.
- Médio total mais baixo (−18,0): trechos de respiro sem fala.

## Gancho e retenção
- **Motor**: **B** (número que não cabe: "até 5× mais rápido") + **D** (mistério com dono: ferramenta nova "grátis" que substitui as conhecidas) + **C** leve (dor: "demora e o PC trava").
- Gancho 0–6,7 s: "Essa nova ferramenta substitui X e Y e renderiza até 5× mais rápido. Chama-se Z e é grátis." (nome do produto só aos 6,7 s, depois do benefício).
- Retenção: um cartão por ideia; barra de capítulos mostra o fim; troca de fundo claro/escuro funciona como "corte" sem cortar; prova em barras de corrida (quem espera o número final).
- **Convite**: "comente [PALAVRA] que eu mando o link no direct" → cartão de comentário digitando "render" → resposta automática → cartão de perfil com botão Seguir.

## Estrutura do roteiro (esqueleto)
1. Promessa com números + substitui X e Y (0–6,7)
2. Nome + preço (grátis) (6,7–9)
3. Como funciona em 1 frase + "sem [intermediário lento]" (9–16)
4. Dor conhecida do concorrente ("demora, às vezes trava") (16–21)
5. **Prova**: teste público, mesmas condições, números em barras + fonte (21–27)
6. Alcance: "não serve só pra [uso principal]; faz A, B, C" (27–32)
7. Instalação: "já instala as skills no seu agente" (32–36)
8. Convite por comentário-palavra (36–42,7)

## Como recriar sem copiar (Remotion; sem corte, 1080×1920)
1. Composição única com `Sequence` por capítulo; transição por `interpolate` de opacity + blur 20 px + scale 1,04.
2. Fundo dark `#070609` + 2 glows radiais `#681828`/blur 90; light `#EFEBEC` + glow `#E3B9BF`; ícone gigante da marca desfocado (blur 28, opacity .35) em drift lento.
3. HUD: 9 segmentos (x 7–93 %, y 12 %), kicker (y 14,5 %) — usar nomes de capítulo próprios.
4. Cartão `Card` (raio 24, borda branca 8 %, sombra) y 20,5–57 %. Variantes: `ContadorAnel(valor, sufixo)`, `Cronometro(segundos)`, `CorridaDeBarras(itens[{nome,valor,cor}], fonte)`, `DiagramaCodigoGPU`, `ListaDeTipos(3 itens, sublinhado vermelho)`, `PilulaSucesso(texto)`, `CartaoComentario`, `CartaoPerfil`.
5. Legenda: Inter 600 36 px, y 66 %, palavra-a-palavra com blur-in; marcar `*palavra*` → Instrument Serif Italic na cor de acento.
6. Acento X-GO: trocar `#FC2D4A` pela cor da marca; manter 1 acento só.
7. Prova: sempre `RODAPÉ FONTE` 10 px caps (origem do teste, máquina, cenas, resolução).
8. Duração-alvo 35–45 s, 8–9 capítulos de 3–6 s, 1 número por capítulo.

---
# Avaliação da ferramenta raea (anunciada no vídeo)

> Só leitura. Nada foi instalado nem executado. Dados vêm do vídeo, da descrição do post e do briefing do projeto (Windows ~325 MB motor / ~349 MB app, GitHub `shinyobjectz/raea`, licença FSL-1.1, v0.1.9, instalador `irm https://raea.io/install.ps1 | iex`, grava em `~\.raea` e `~\.claude\skills`).

## O que o vídeo realmente prova
- Teste **feito pelo próprio site** (rodapé do cartão: "MAC M5 PRO · 6 CENAS · 720P"). Medições lidas no quadro final (25,8 s): **raea 7,2 s · Remotion 25,0 s · HyperFrames 34,5 s**.
- Contas: 34,5 ÷ 7,2 = **4,8×** (é o "quase 5×") só contra **HyperFrames**; contra **Remotion** é 25,0 ÷ 7,2 = **≈ 3,5×**. O "até 5×" do gancho cita os dois, mas o número é do mais lento.
- Hardware do teste é um **chip Apple de alto desempenho (GPU integrada unificada)**, 720p, 6 cenas — nada que se compare com uma GTX 750 de 4 GB, 16 GB de RAM, 8 núcleos do projeto. Em GPU antiga, o ganho pode ser menor, nulo ou negativo (encode e copia de textura limitam).
- Os "0,4 s" iguais nas 3 barras (22,3 s) são o início do contador animado; a raea para em 7,2 s (24 s) enquanto as outras seguem até 25,0 e 34,5 s: a animação **dramatiza** a espera (a barra do concorrente continua enchendo depois do vencedor parar).

## Prós
- Renderiza **direto na GPU, sem navegador** (menos RAM que Remotion/Chromium; fim do "PC trava").
- Escrita em código (React/TypeScript) → o agente (Claude Code) já sabe gerar; mesmo fluxo do Remotion.
- Escopo maior que vídeo: animação, **cena 3D** e jogo (útil para vídeos 3D tipo 90/91).
- Instala **skills** em `~\.claude\skills` (o agente aprende a usar sem prompt manual).
- Gratuito (FSL-1.1 = uso livre para uso próprio; vira Apache/MIT depois de 2 anos). Dá para usar na loja X-GO, mas **não** para revender como produto concorrente da ferramenta.

## Contras
- **v0.1.9, "Windows é o mais novo e menos testado"** (palavras do briefing): terá bugs, quedas, falta de recursos (filtros, fontes, áudio, codecs) em relação ao Remotion, já maduro neste projeto (`01-Ferramentas/27-Remotion`, estilos `src/editorial`, motor.mjs).
- Exige GPU **DirectX 12 ou Vulkan**; a GTX 750 (Maxwell 1ª geração, 2014) roda DX12 no nível mínimo e Vulkan só em drivers recentes, mas **não há garantia** de que os recursos usados (compute, texturas grandes, 4 GB de VRAM) funcionem. Vale testar antes de migrar qualquer coisa.
- 6 cenas 720p ≠ nossos vídeos (1080×1920, 60–90 s, texto/legenda pesada, ElevenLabs, mosaicos de prévia). Sem prova de qualidade de **tipografia, desfoque, sombras e legendas** que a `FOLHA-DE-ESTILO` exige.
- Duplica pipeline: o projeto inteiro (blocos, `produzir.py`, `motor.mjs`, agentes `produtor`/`designer`) está em Remotion. Trocar custa semanas; coexistir custa manutenção.
- ~670 MB entre motor e app + atualizações; sem ecossistema de templates/comunidade ainda.

## Riscos
1. **Instalador remoto `irm … | iex` executa um script da internet sem revisão e com os seus privilégios**: se o domínio/CDN for comprometido, vira execução arbitrária. Mitigação: baixar o `install.ps1` primeiro, **ler** (sem executar), conferir hash/assinatura e a fonte no GitHub; rodar em usuário sem admin e, melhor, em máquina virtual/pasta isolada; criar ponto de restauração.
2. **Escreve em `~\.claude\skills`** (a pasta de skills do Claude Code): código/prompt de terceiros passa a influenciar o agente, que tem acesso ao projeto, às chaves em `00-Sistema/08-Segredos/` e ao Instagram. Riscos: prompt-injection via skill, exfiltração. Mitigação: instalar em cópia do projeto; revisar cada `SKILL.md` antes de ativar; manter chaves fora do alcance durante o teste.
3. **Atualização diária** (o ciclo de releases): mudanças quebram renders; reprodutibilidade fraca. Mitigação: **fixar versão** (v0.1.9), desligar auto-update, guardar o binário em `00-Sistema/07-Cache/`.
4. **GPU antiga / driver**: falhas só em runtime (artefatos, crash, TDR do Windows). Um render de 90 s pode travar a máquina de trabalho.
5. **Licença FSL**: restringe uso comercial concorrente; checar o texto antes de embutir em produto da X-GO.
6. Alegações do vídeo = marketing do próprio autor do site; terceiros não verificaram.

## Recomendação
**Testar sem migrar**: o usuário instala em ambiente isolado (conta sem admin/VM), com versão fixada, lê o `install.ps1` antes, e roda 1 vídeo-piloto de 6 cenas 1080×1920 comparando tempo e qualidade com o Remotion **na GTX 750**. Só adote se (a) rodar sem travar, (b) ganhar ≥ 2× de tempo real e (c) igualar a qualidade tipográfica da `FOLHA-DE-ESTILO`. Até lá, mantenha Remotion como padrão; não troque nada no pipeline por causa do vídeo.
