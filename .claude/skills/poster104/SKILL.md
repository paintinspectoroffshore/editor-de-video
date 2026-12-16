---
name: poster104
description: Estilo 104 PÔSTER SUÍÇO (círculo vermelho + figura recortada em P&B + texto cinético fino/negrito, alternando pôster de papel e tela preta). Use quando o usuário pedir "estilo 104", "pôster suíço", "círculo vermelho", "igual ao do buraco negro", "igual ao do Pinterest", ou clicar no card 104 do X-GO Studio. Do tema ao MP4 com voz Well, fotos reais P&B, movimento SUAVE e LENTO, conferência contra a referência e envio ao Hermes.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Estilo 104 · Pôster suíço (do tema ao MP4)

Antes: skill `fluxo-trabalho`. **Não leia** `VideoPoster104.tsx` nem `poster104.py` inteiros: tudo o que precisa está aqui.
DNA e números da referência: `02-Referencias/02-Catalogo/09-Poster-Editorial/104_poster-suico-circulo-vermelho-recorte/BIBLIOTECA/LEIA.md` (§1, §5, §13 bastam). Vídeo modelo: `06-Videos-Prontos/158-buraco-negro-poster.mp4`; `montar.py` modelo: `04-Projetos/11-12-2026_buraco-negro-poster/montar.py` (20 linhas, leia inteiro).

## Linha de produção (5 comandos)
```
python 00-Sistema/01-Bin/poster104.py novo <slug>          # pasta + ROTEIRO.md + montar.py modelo + avatar
(escreva ROTEIRO.md: 6–8 falas curtas + CTA fixo do Well; aprovação do roteiro)
python 00-Sistema/01-Bin/padrao01.py voz <slug>            # voz Well (tempo 1.32, CTA 1.15) -> tempo de cada palavra
python 00-Sistema/01-Bin/fotos.py viavel <proj>/_busca.json <proj>/_cand nome="busca em inglês" ...   # olhe só _candidatas.jpg
python 00-Sistema/01-Bin/fotos.py baixar <proj>/_busca.json <proj>/_orig nome:i ...  &&  python -I 00-Sistema/01-Bin/recortar.py <proj>/_orig <proj>/assets/fotos nome ...
python 00-Sistema/01-Bin/poster104.py previa <slug>        # montar + tsc + mosaico (1 quadro por plano); aprovação da prévia
python 00-Sistema/01-Bin/poster104.py entrega <slug>       # render + −14 LUFS + ritmo + conferir contra a ref. 104 + Hermes
```
Fotos: faça direto (5 min). Não delegue ao `fotografo` para ≤ 10 fotos (11/12/2026: o agente levou 35 min). Apague `_s.png` gerados pelo recortar; fotos de 3000 px travam o render: o recortar já reduz a 1100 px.
LEGENDA.md (≤ 600 caracteres, sem fontes, 5 hashtags) antes do `entrega`, senão o Hermes não recebe.

## montar.py (1 linha por plano; o TEXTO sai sozinho)
```python
s = Poster(__file__); p = s.p          # p(cena, "palavra", n=1, d=-.08) = início da palavra (exata primeiro; "e" ≠ "Einstein")
s.plano(0, "abertura", figura="astronauta.png")
s.plano(p(1, "ele", d=-.13), "retangulo", entra="empurrao", card="foto_colorida.png", gigante="espaço", grade=True)
s.plano(p(2, "se", d=-.08), "planetas", topo="terra.png", base="sol.png", sai="soco")
s.salvar(fim=<duração da voz + 1 s>)
```
Receitas: `abertura` (figura no círculo + pontilhado + QR + barras) · `retangulo` (bloco vermelho, card colorido no canto, funil `grade`, palavra gigante borrada) · `planetas` (preto, dois astros nas bordas) · `orbita` (disco preto + foto orbitando) · `pedestal` (silhueta preta no pedestal) · `circulo` (figura P&B grande no círculo; `selo=`, `extra=`, `estica=` p/ espaguetificar) · `hud` (preto, badge DESCUBRA verde-limão, figura, `gigante=`) · `gigante` (preto, palavra cinza enorme rolando, figura opcional) · `cta` (avatar no círculo) · `marca` (@well.free no círculo) · `assinatura` (preto, nome no centro).
Opções em qualquer plano: `entra="empurrao"|"corte"`, `sai="soco"`, `fonte_txt="fonte: NASA"`, `ty=` (altura do texto), `tam=`, `cam=dict(z=[a,b], x=[a,b])`.
Texto: as palavras do plano viram frases de ~1,3 s (linha fina pequena em cima + 1–2 palavras em negrito embaixo), aparecem palavra a palavra e se recentram. Não escreva o texto à mão.

## MOVIMENTO SUAVE E LENTO (regra do dono, 11/12/2026: "transições muito rápidas")
O motor já vem no ritmo suave (`SUAVE` no topo de `VideoPoster104.tsx`). **Não acelere**:
- **Câmera:** deriva lenta, 110 px/s, com aceleração e freio (ease in-out); zoom de 1,03 a 1,10 no plano todo. Nada de pan acima de 150 px/s.
- **Trocas de plano:** empurrão lateral em **0,45 s** (blur leve), zoom-soco em **0,40 s** (escala até 2,6×, giro 4°). No máximo **3 empurrões e 1 soco** por vídeo; o resto é corte seco no fim da frase.
- **Peças:** entram em **0,6 s** com ease-out (nada surge em 1–3 quadros); figura sobe 50 px e cresce 5 % em 3 s.
- **Texto:** frase sobe em 0,4 s; cada palavra acende em 0,25 s.
- **Palavra gigante:** rola a 130–170 px/s; planetas giram 4–5°/s; órbita 90°/s.
- **Duração de plano:** 1,6–2,4 s (um pouco mais longo que a ref. 1,3–1,8 s). Plano com mais de 3 frases: divida.
- Se o dono pedir "igual/seco como a referência": troque os valores de `SUAVE` pelos do comentário (entra .27, pan 280, soco .17, empurrão .17).

## Regras visuais (checklist antes de mostrar)
- Vermelho é a única cor (o card colorido pequeno é a exceção). Figuras sempre P&B recortadas (o filtro já é automático).
- Alterna claro/preto: o `salvar()` imprime "claro N %" (alvo 45–55 %).
- Texto nunca sai da tela (ele anda só 30 % da câmera); olhe o mosaico.
- Fotos reais, nunca de filmes/marcas; fonte de todo número na tela (`fonte_txt`).
- Gancho forte nos 3 s, sem pedido; CTA fixo do Well no fim (receitas `cta` → `gigante` → `marca` → `assinatura`).
- `entrega` trava se cor/luz/duração das cenas saírem da ref. (⚠️). Movimento e "legenda" aparecem só como informação (ritmo suave é mais lento de propósito; a "legenda" do dissecar mede a faixa errada para este estilo).
- No fim: `python 00-Sistema/01-Bin/eleven.py saldo` e resumo em lista.
