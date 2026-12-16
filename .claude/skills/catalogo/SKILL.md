---
name: catalogo
description: Estudar Reels de referência (links do Instagram/TikTok), extrair o DNA visual, ampliar o catálogo 02-Referencias/02-Catalogo, ou transformar um modelo do catálogo em estilo novo no Remotion.
---

> **Pediu para COPIAR ou deixar igual à referência?** Comece pela skill `refinar-copia` (`Modo: fidelidade`: aqui o mundo da referência É o pedido).

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

> **Copiar/recriar ou dissecar um vídeo específico?** Comece pela skill `copiar-referencia` (`referencia.py mapa/sobrepor/conferir`, rápido). Esta skill é para catalogar e criar estilo novo (BIBLIOTECA).

# Catálogo de estilos e DNA visual

## Estrutura (lei)
**Uma referência = uma pasta** `02-Referencias/02-Catalogo/NN_nome-do-estilo/`: `REF.md` (nome registrado, descrição, link, tipo, o que pegar) + `frame.jpg` + `quadros.jpg` (8 quadros em 1 imagem) e, quando houver, `DNA.md`, `transcricao.txt`, `video.mp4`. Índice único: `02-Referencias/02-Catalogo/00-Indices/INDICE.md`. Ver rápido: `02-Referencias/03-Frames/NN_nome.jpg` (1 imagem por estilo).
**Nunca nome de perfil** (pasta, REF.md, DNA, índice, transcrição, link). Cada estilo tem **nome registrado** único, curto, visual (`fundo-elemento-assinatura`, ex.: `dark-celular-metricas-grafico`). Para criar com base num estilo: ache por número ou nome, leia `REF.md` + `DNA.md` + `frame.jpg`. Folhas: `_FOLHA-DE-CONTATO-N.jpg`.
Tipos: `visual` (estilo) · `base do DNA` (ref01–ref11 = 62–72, guardam MP4) · `viral` (Reel do garimpo para estudar roteiro/gancho; vem da `PESQUISA`).

## A. Estudar links que o usuário mandou (o caminho mais barato)
```
python -I 00-Sistema/01-Bin/catalogar.py baixar  02-Referencias/_lote <link> <link> ...
python -I 00-Sistema/01-Bin/catalogar.py revisar 02-Referencias/_lote
```
- O `revisar` gera `_revisao_*.jpg` (1 linha por vídeo: 8 frames, código, duração, cortes, paleta) e `_dna_auto.json`. **Olhe só os `_revisao_*.jpg`**.
- `escolhas.txt`: `NN|arquivo_sem_ext|fração|nome-do-estilo` (`NN` = `auto` pega o próximo número). `catalogar.py salvar 02-Referencias/_lote escolhas.txt` cria as pastas, a linha no `INDICE.md`, a imagem em `02-Referencias/03-Frames` e a folha nova. Depois edite a descrição no `REF.md`.
- Escreva o `DNA.md` **dentro da pasta de cada referência** (formato de `51_*/DNA.md`: paleta hex, tipografia, layout, legenda, movimento, **áudio dos 3 s iniciais**, gancho, como recriar). Padrões do lote inteiro: `02-Referencias/02-Catalogo/00-Indices/_PADROES-<faixa>.md`.
- Referência avulsa (ex.: viral do garimpo): `catalogar.py nova auto <nome-do-estilo> viral <link> NN-VIDEO.mp4 NN-ROTEIRO.txt NN-QUADROS.jpg` (move os arquivos para a pasta nova).
- `salvar` já roda `detalhar`: grava em cada pasta `transcricao.txt` (fala com tempo), `quadros-detalhe-N.jpg` (24/48 quadros com tempo), `_tecnico.txt` (volume dos 3 s, cortes duros). Com isso o `DNA.md` sai **sem reabrir o vídeo**: delegue ao agente `analista` em lotes de 5–7 pastas, um por vez, modelo no `83_documentario-01/DNA.md`.
- Ao terminar os DNAs: `catalogar.py fechar 02-Referencias/_lote 02-Referencias/_lote/escolhas.txt` apaga vídeos e json (só se toda pasta tiver `DNA.md`). Nunca grave @ de perfil (a descrição do `info.json` e a tela trazem).
- **Limpeza obrigatória**: links em `02-Referencias/02-Catalogo/00-Indices/_LINKS-LOTES.md` e **apague `02-Referencias/_lote`**. Do lote ficam só as pastas do catálogo.
- Carrossel (`/p/`): o yt-dlp baixa cada slide como um vídeo. Escolha um slide como frame e conte o carrossel como 1 modelo.
- Para cores de destaque que a paleta automática não pega, filtre os pixels saturados (veja o histórico do lote 51–59).

## B. Achar modelos novos sozinho
- O Instagram do usuário fica logado no Chrome; use o **Claude in Chrome**. Abra `instagram.com/<perfil>/reels/` e colete os links com `[...document.querySelectorAll('a[href*="/reel/"]')]`. Não use as APIs internas: são bloqueadas.
- Faça tudo em um `browser_batch`, com 8 perfis por lote. Use no máximo 2 vídeos por perfil e marque **TH** quando aparecer pessoa falando.
- O TikTok pede CAPTCHA, e você **nunca** resolve CAPTCHA.

## C. Criar um estilo novo a partir de um número do catálogo
1. Leia o `DNA.md` da pasta (ou crie). Se precisar de detalhe, gere frames extras com o ffmpeg.
2. **Inspire-se, não copie:** nunca reutilize arte, personagem, logo ou texto da referência. Recrie a gramática visual com a identidade da X-GO.
3. Crie `01-Ferramentas/27-Remotion/src/<estilo>/` com `tema.ts`, `blocos.tsx` e `Video<Estilo>.tsx`, seguindo `src/editorial/` como modelo. Registre em `src/Root.tsx` com `calculateMetadata`. Fontes: só os pesos usados e `subsets: ["latin","latin-ext"]`, porque carregar tudo deixa o render lento.
4. Valide com `npx tsc --noEmit`. Faça um roteiro-teste de 2–3 cenas, rode `produzir.py previa` e mostre o `_MOSAICO.jpg`.
5. Documente: uma seção nova na `FOLHA-DE-ESTILO.md` e a lista "Estilos implementados" na skill `reel`.

## D. Aprender um estilo novo = BIBLIOTECA quadro a quadro (regra de 04/12/2026, obrigatória)
Quando o usuário mandar um link "para aprender o estilo" (vídeo que vai virar modelo de produção), o DNA.md **não basta**: monte a **BIBLIOTECA** da referência, para que qualquer agente recrie o vídeo igual sem abrir o original. Modelo pronto: `02-Referencias/02-Catalogo/06-Dark-Neon-Tech/101_dark-particulas-matrix-legenda-fina/BIBLIOTECA/LEIA.md`.
1. Abrir o link no Chrome do usuário (Claude in Chrome) para ver curtidas/legenda; baixar e salvar com `catalogar.py baixar → revisar → salvar` (seção A; `auto` já aceita número ≥ 100).
2. `python -I 00-Sistema/01-Bin/dissecar.py <video.mp4> <pasta_ref>` (~1,5 min p/ 70 s): gera `BIBLIOTECA/` com `cenas.json` (cenas, câmera, paleta hex), `dados.json` (15 qps: movimento, zoom, pan, giro, luz), `movimento.png`, `transicoes/Tnn.jpg` (12 quadros seguidos por troca), `texturas.jpg` (recortes 1:1), `legenda.json` (ritmo).
3. Olhar, 1 imagem por vez: `quadros-detalhe-*.jpg` → `transicoes/` (só as trocas-chave) → `texturas.jpg` → `movimento.png`. Fazer `elementos.jpg` com recortes ampliados de cada peça (etiqueta, moldura, legenda, ícones) em resolução cheia.
4. Escrever `BIBLIOTECA/LEIA.md` com as 13 seções do modelo 101: DNA em 1 frase · números · **câmera** · **personagens (aparência, expressão e como a expressão se move)** · elementos · **movimentos e transições quadro a quadro (com duração)** · **cor, luz e textura** · tipografia · legenda · som · roteiro cena a cena (tempo · etiqueta · visual · fala) · como recriar no Remotion · **checklist de conferência**. Marcar "medido" (script) × "visto" (quadro); nunca inventar o que não foi medido nem visto.
5. Revisar a biblioteca contra os quadros (cada linha do roteiro cena a cena confere com um quadro de `quadros-detalhe`) e rodar `dissecar.py conferir <video_ref> <pasta_ref>` (autoteste: tudo ✅).
6. Ao produzir no estilo: ler `BIBLIOTECA/LEIA.md` + `elementos.jpg` antes de qualquer código; antes de mostrar a prévia/final, rodar `dissecar.py conferir <nosso.mp4> <pasta_ref>` e marcar o checklist da §13. ⚠️ = corrigir antes de mostrar ao usuário.
7. Limpeza: `catalogar.py fechar`, apagar `02-Referencias/_lote` e `.tmp-agente/`. Fica só a pasta da referência (com `BIBLIOTECA/`).
Prioridade nos estudos: **movimento, expressões, movimento de câmera, cor e textura**. Economia: números vêm do script; olhos só nas folhas e recortes.

## Técnicas de motion (refs externas)
Índice das técnicas de repos de referência (status ✅/🟢/🟡/🔴) em `02-Referencias/01-Docs/01-Estilo-e-Direcao/TECNICAS-MOTION.md`; frames `M01–M18` em `02-Referencias/03-Frames/`. Consulte antes de criar estilo novo para reaproveitar componente.
