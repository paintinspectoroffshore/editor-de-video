---
name: copiar-motion
description: ESTILO 115 COPIA MOTION. Copiar um vídeo de MOTION GRAPHICS de referência (ilustração vetorial, diagrama técnico, corte transversal, artigo animado, interface, câmera contínua) cena a cena EM CÓDIGO, medindo cada quadro contra a referência até ficar igual, com legenda palavra a palavra, câmera, animações, transições e sons nos mesmos tempos. Use SEMPRE que o dono mandar uma referência de vídeo e pedir "faz igual", "copia esse vídeo", "recria essa animação", "mesmo estilo gráfico", "estilo 115", "copia motion", ou um tema novo "no estilo da ref. 2 / diagrama técnico escuro". Para vídeo de CLIPES REAIS (vlog, cortes, música) use `copiar-referencia`; para 3D realista use `motion-3d-por-referencia`.
---

> **Pediu para COPIAR ou deixar igual à referência?** Comece pela skill `refinar-copia` (`Modo: fidelidade`: aqui o mundo da referência É o pedido). Esta skill é o motor vetorial.

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Copiar motion (estilo 115) — referência → vídeo igual

Antes: skill `fluxo-trabalho`. Comando: `python -I 00-Sistema/01-Bin/copiamotion.py` (`--help`). Motor: `01-Ferramentas/11-CopiaMotion/motor/` (render determinístico, `comum.js`, `kit.js`). DNA e demo: `02-Referencias/02-Catalogo/04-Motion-Graphics/115_copia-motion-diagrama-tecnico/`. Exemplo completo validado: `01-Ferramentas/11-CopiaMotion/exemplos/ref2/` (A dedo/tecla 70, B artigo 89, C pilha 81, D tema novo).
**Regra de ouro: medir em números e folhas (1 imagem), nunca assistir; cada correção vem de um conselho do medidor.**

## 0. Antes (30 s)
- Link ou arquivo da referência. Sem, peça 1 vez.
- **Direitos:** é cópia de material de terceiros = estudo. Avise em 1 linha. **Nunca Hermes/publicar sem OK explícito.** Voz da ref. não se copia (usa voz Well ou nenhuma).
- Decidir: é **motion vetorial** (este método)? Clipe real → `copiar-referencia`. 3D realista → `motion-3d-por-referencia` (e entra aqui como `<video>`/PNG).

## 1. Dissecar (≈1–2 min, automático)
```
python -I 00-Sistema/01-Bin/copiamotion.py novo <slug> <url|ref.mp4>
```
Cria `04-Projetos/DD-MM-AAAA_<slug>/` e imprime: formato/fps/duração, cortes secos, **fala com tempo de cada palavra** (Whisper), picos de som grave (<150 Hz = impacto/whoosh) e agudo (>5 kHz = clique/tique), sugestão de fronteiras de cena (corte seco ou pausa da fala). Leia **só** `dissecar/mapa.jpg` (1 quadro/s).

## 2. Dividir em cenas e medir o movimento
- Uma cena = um trecho de 3–6 s com o mesmo "mundo" (a câmera contínua não corta: divida pela fala).
- `movimento <slug> <t0> <t1>` → folha a 10 q/s: leia entrada de cada elemento, contagens (ex.: % 0→36→46→47 a cada 0,1 s), trajeto da câmera, quando cada coisa some.
- `quadro <slug> <t> x0 y0 x1 y1` → recorte em tamanho real: leia texto exato, fonte, cores, texturas, ícones.
- Anote no topo do `<CENA>.js` (comentário curto) o que mediu.

## 3. Escrever a cena
```
python -I 00-Sistema/01-Bin/copiamotion.py cena <slug> A <ini> <dur>
```
Gera `A.js` com a legenda já montada (palavras do Whisper, entrando 0,3 s antes) e registra 6 instantes de medida em `cenas.json`.
- **Mundo em coordenadas fixas + câmera** `CAM = [[t, zoom, x, y], …]` (zoom/travelling contínuos com ease). Meça 2–3 pontos de referência no quadro para achar zoom e posição.
- **Peças prontas no `kit.js`** (use antes de desenhar do zero): `fundoGrade`, `fundoBokeh`, `cronometro`, `rotulo` (fio fino + bolinha), `painelDados` (% contando em 0,3 s, linha nova verde), `pilha` (camadas isométricas com passada verde, achata), `caixa` (cubo isométrico com brilho), `fichas` (palavras uma a uma), `painelDecisao`, `contador`. Peça nova útil → acrescente ao kit.
- Camadas da página: `fundo`, `cena` (mundo com câmera), `ui` (presa na tela), `vin` (vinheta), `cap` (legenda).
- Avatar/apresentador da ref.: **não** copiar; marque a área em `cenas.json` → `"av": [x0, y0, x1, y1]` (frações) para o medidor ignorar.
- Formato 16:9/4:5: `"_formato": [L, A]` em `cenas.json` (o `novo` já grava o da ref.).

## 4. Medir → corrigir → medir (o motor do "igual")
```
python -I 00-Sistema/01-Bin/copiamotion.py medir <slug> A
```
Nota por instante = 55% estilo (composição 4×6, cor Lab, textura, nitidez) + 45% estrutura (SSIM). Leia a folha `saida/A_MEDIDA.jpg` (ref | cópia | diferença: vermelho = nosso mais claro, azul = mais escuro) e os conselhos:
| Conselho | Ação |
|---|---|
| `zona X clara/escura demais` | objeto fora do lugar ou grande demais nessa zona (veja a folha) |
| `pôr mais detalhe` / `tirar detalhe` | microdetalhes (hachura, pinos, trilhas, células) |
| `mais desfocado que a ref.` | aumente o desfoque de lente (objeto perto da câmera) |
| `escurecer/clarear`, `saturar` | cor da peça dominante |
Metas: **interface/diagrama ≥ 80**, ilustração pintada ≥ 70. Pare quando 2 rodadas seguidas não subirem; diga o limite.

## 5. Som, render e entrega
```
python -I 00-Sistema/01-Bin/copiamotion.py video <slug> A      # fps da ref.
python -I 00-Sistema/01-Bin/copiamotion.py som <slug> A        # efeitos nos picos da ref. (ou som.json) + trilha −30 dB, −16 LUFS
python -I 00-Sistema/01-Bin/copiamotion.py lado <slug> A       # ref | cópia com som da ref. (conferir sincronia)
python -I 00-Sistema/01-Bin/copiamotion.py juntar <slug>       # todas as cenas → <slug>_final.mp4 e <slug>_lado_final.mp4
```
- `som.json` opcional: `{"A": [[0.08, "impacto.mp3", -10], [1.0, "click.wav", -6]]}` (tempo da cena, arquivo de `00-Sistema/03-Assets/09-Sfx`, dB). O efeito é alinhado pelo ataque. Efeito curtinho (tick 30 ms) some na mistura: use `click.wav`.
- **Prévia antes do render**: mande a folha `_MEDIDA.jpg` (ou 4–6 quadros) e espere OK; depois render em segundo plano.
- Entrega: `SendUserFile` com `_lado_final.mp4` + `_final.mp4` + tabela de notas por cena + o que ficou diferente.

## 6. Tema novo no estilo copiado (IDENTIDADE PRÓPRIA, regra do dono 13/12/2026)
**Copia-se a LINGUAGEM (câmera contínua, corte transversal, fio fino + rótulo, legenda, ritmo, sons), NUNCA os objetos.** Prévia montada só com peças do kit foi REPROVADA ("ridícula, genérica, repetiu o projeto anterior").
- Cada tema ganha um MUNDO desenhado do zero: personagem/equipamento específico do assunto, em corte, com microdetalhes (parafusos, cabos, texturas, sombras, luz), como o dedo e o notebook da ref. 2.
- Fundo novo por projeto (nunca `fundoGrade`/`fundoBokeh` de novo sem pedido); objetos do tema com forma própria (ex.: agente de IA = robô estagiário com cabeça em corte: chip, engrenagens, aquário de memória curta, gaveta de memória longa, lupa/terminal/plugue).
- Kit só para INTERFACE (legenda, painel de dados, rótulo, cronômetro) e mesmo assim com texto e dado do tema.
- Antes de mandar a prévia: conferir que nenhum objeto/fundo repete o projeto anterior.
Fluxo: `padrao01.py novo/voz` (voz Well) → `<CENA>.js` com o mundo desenhado → `render.mjs quadros` → mosaico → OK → `video` + som (`som.json`) + narração.

## 7. Armadilhas que já custaram tempo
- **id repetido mata a legenda**: um `<linearGradient id="cap">` roubou o `getElementById('cap')`. Ids de SVG nunca `fundo/cena/ui/vin/cap`.
- Legenda da ref. entra ~0,3–0,4 s antes do Whisper: o `cena` já adianta; confira na folha.
- Adivinhar ângulo/forma piora a nota: meça com recorte (`quadro`) ou máscara de cor.
- Objeto que "sobe" na ref. pode subir reto e não no próprio eixo: confira na folha de `movimento`.
- `drawtext` do ffmpeg quebra neste PC: texto sempre no HTML/SVG.
- Textura pintada à mão (pele, células) não passa de ~70 em código: gere a pintura (ChatGPT) e anime por código por cima.
- Render ~1 min por 3 s de cena a 60 q/s; rode em segundo plano e **um render por vez**.
