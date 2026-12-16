---
name: openmontage
description: OpenMontage (01-Ferramentas/20-OpenMontage) no projeto X-GO: 4 estilos prontos de motion graphics por json (OM-FLAT flat motion, OM-CLEAN limpo profissional com gráficos, OM-DIAGRAMA terminal/tutorial, OM-ANIME fotos com partículas) e as 13 linhas de produção do OpenMontage (explainer, documentary-montage, clip-factory, screen-demo, podcast-repurpose…). Use quando o usuário pedir "OpenMontage", um card OM-* do X-GO Studio, vídeo de gráficos/números/terminal rápido em json, ou uma linha de produção do OpenMontage.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

<!-- origem: github.com/openmontageinc/openmontage (AGPL-3.0), instalado em 11/12/2026; uso local, o código fica em 01-Ferramentas/20-OpenMontage (fora do git) -->

# OpenMontage no X-GO

Antes: skill `fluxo-trabalho`. Licença AGPL-3.0: uso local livre; **não** publique o código modificado como serviço sem abrir o fonte. Os vídeos gerados são nossos.

## Caminho rápido (estilos OM-*, sem chave paga)
```
python 00-Sistema/01-Bin/openmontage.py temas                      # 4 temas e para que servem
python 00-Sistema/01-Bin/openmontage.py novo <slug> <tema>         # 04-Projetos/<data>_<slug>/openmontage.json (copia o exemplo do tema)
(edite o json: textos em pt-BR, tempos batendo com a fala)
python 00-Sistema/01-Bin/openmontage.py render <slug>              # prévia em <pasta>/previa/openmontage.mp4 (9:16)
python 00-Sistema/01-Bin/openmontage.py entrega <slug>             # −14 LUFS → 06-Videos-Prontos/NN-<slug>.mp4 → Hermes
```
| Card | Tema | Bom para | Cenas que brilham |
|---|---|---|---|
| OM-FLAT | `flat-motion-graphics` | Reels rápidos, produto, antes/depois | `hero_title`, `stat_card`, `comparison` |
| OM-CLEAN | `clean-professional` | finanças, educação, dados | `bar_chart`, `line_chart`, `pie_chart`, `kpi_grid`, `callout` |
| OM-DIAGRAMA | `minimalist-diagram` | tutorial, instalação, código | `terminal_scene`, `progress_bar`, `text_card` |
| OM-ANIME | `anime-ghibli` | história, emoção | `anime_scene` (1–4 imagens, partículas `fireflies`/`petals`…, luz) |
Tela: o script desenha em 720×1280 e renderiza com `--scale 1.5` (sai 1080×1920 legível); título com palavras curtas (o `hero_title` já não quebra palavra no meio, mas palavra > 14 letras estoura a largura); `bar_chart`/`line_chart` ocupam o vertical; `pie_chart` ainda é horizontal (prefira barras ou `kpi_grid`). Render leva ~4 min (empacota a cada vez).
Todos os tipos de cena e campos: `01-Ferramentas/20-OpenMontage/remotion-composer/SCENE_TYPES.md` (só a tabela). Imagens/vídeos: caminho relativo à pasta do projeto; o script copia para `public/xgo/`.
Exemplos prontos (o que o Studio mostra): `02-Referencias/04-Colecoes/09-Openmontage/exemplos/OM-*.json` → `demos/OM-*.mp4` (`openmontage.py exemplos`).

## Voz, legenda e regras do projeto
- Voz Well: gere com `padrao01.py voz <slug>` (ou ElevenLabs pela skill `elevenlabs-tts`) e ponha no json `"audio": {"narration": {"src": "audio/voz.mp3"}}`; ajuste `in_seconds/out_seconds` pelos tempos das palavras. Sem voz = vídeo só com trilha.
- Tudo na tela em pt-BR; todo número com fonte; gancho forte nos 3 s, sem pedido; CTA do Well no fim (cena `hero_title` "Segue @well.free").
- Movimento: os temas `minimalist-diagram`/`anime-ghibli` já são lentos; no `flat-motion-graphics` deixe cada cena ≥ 2,5 s para não ficar corrido.

## Linhas de produção completas do OpenMontage (avançado)
Para vídeo longo, IA generativa (Veo/Kling/Sora/Flux), dublagem, cortes de podcast etc.: leia `01-Ferramentas/20-OpenMontage/AGENT_GUIDE.md` → `pipeline_defs/<linha>.yaml` → `skills/pipelines/<linha>/*-director.md`. Python das ferramentas: `01-Ferramentas/20-OpenMontage/.venv/Scripts/python`. Chaves: só no `.env` de `01-Ferramentas/20-OpenMontage/` colado pelo dono (nunca no chat). **Antes de qualquer geração paga, diga ferramenta, provedor e custo e espere o OK.**
Linhas: animated-explainer · animation · avatar-spokesperson · character-animation · cinematic · clip-factory · documentary-montage · hybrid · localization-dub · podcast-repurpose · screen-demo · talking-head.
Sem chave, prefira as nossas ferramentas (voz `eleven.py`/edge-tts, fotos `fotos.py`, cortes `cortes.py`).

## Reinstalar numa máquina nova
```
git clone --depth 1 https://github.com/openmontageinc/openmontage 01-Ferramentas/20-OpenMontage
cp -r 00-Sistema/02-Templates/openmontage-xgo/src/* 01-Ferramentas/20-OpenMontage/remotion-composer/src/   # ajustes X-GO: 9:16, título sem quebrar palavra, gráficos de barra/linha no vertical
cd 01-Ferramentas/20-OpenMontage/remotion-composer && npm install
cd .. && python -m venv .venv && .venv/Scripts/python -m pip install -r requirements.txt
```
