---
name: multi-estilos
description: ESTILO 117 VÁRIOS ESTILOS EM UM VÍDEO SÓ. Reel 9:16 em 2 ou 3 atos, cada ato num look diferente (palco escuro tipo keynote, objeto 3D desmontado em estúdio, planta azul desenhada à mão), com um protagonista e uma cor que atravessam todos, pontes entre os atos e CTA "clique no link da bio". Use quando o dono pedir "vários estilos em um só", "mistura de estilos", "3 estilos no mesmo vídeo", "estilo 117", "igual ao vaga dos agentes", ou mandar 2+ referências visuais para um vídeo só.
---

# Vários estilos em um vídeo só (117)

Antes: skills `fluxo-trabalho` e `direcao-de-arte`. Comando: `python 00-Sistema/01-Bin/multi117.py`. Motor: `01-Ferramentas/24-Reel3D` (looks em `src/looks/`, modelos em `modelos/multi117/`).
Vídeo-modelo: `06-Videos-Prontos/212-vaga-dos-agentes-v2.mp4`; código em `04-Projetos/16-12-2026_vaga-dos-agentes/`. **Copie o acabamento, nunca o mundo dele** (cadeira, crachás, gavetas, chave, executivos).

## 1. A regra que segura tudo
Muda o look, **não muda a história**. Três coisas atravessam todos os atos:
1. **Um protagonista** (objeto do tema) que aparece em cada look: em interface, em 3D, em desenho técnico.
2. **Uma cor de acento** (`--acento`), só no que importa.
3. **Uma ponte com motivo** em cada troca: o objeto do fim de um ato é o começo do outro.
Sem protagonista que funcione nos três, o tema pede um estilo só: avise.

## 2. Qual look para qual função
| Look | Função no roteiro | Melhor para | Tamanho |
|---|---|---|---|
| `palco` (Opuscar 67) | gancho, personagens, "o que está acontecendo" | marcas, telas, listas, número grande | 3–5 falas |
| `oficina` (Opuscar 46) | "por que / como funciona" | desmontar o protagonista em peças; 1 por vídeo | 2–4 falas |
| `planta` (Opuscar 44) | previsão, passo a passo, conclusão, CTA | cotas, esquema, lista, organograma | 3–6 falas |
A ordem é livre. Ordem padrão: palco → oficina → planta. Não troque de look a cada frase: mínimo 2 falas por ato.

## 3. Passo a passo
1. Pesquisa (2 fontes por número) e `ROTEIRO.md` (skill `quadro`/`reel`), com `tempo: 1.15` (**voz normal**, pedido do dono; 1.28+ ficou rápida demais). 10–12 falas ≈ 70–90 s. Marque os atos com `<!-- Ato 1 · Palco -->`. Mostre o roteiro ao dono, salvo "direto".
2. `multi117.py novo <slug> --atos palco:4,oficina:3,planta:5 --acento "#FF6B3D"` (a soma tem de bater com as falas). 1ª vez cria a pasta; com o ROTEIRO.md escrito, cria `cena.js`, `cena_ato1..N.js` e o `DESIGN.md`.
3. Preencha o `DESIGN.md` fala a fala.
4. `voz <slug>`: 1 vez, gasta crédito. Mudou o texto? Grave antes de animar.
5. Troque os exemplos de `cena_ato*.js` pelo mundo do DESIGN.md. **Toda ação nasce de `cue(fala, 'palavra')`** (fala começa em 0): mudou a voz, a animação se ajusta sozinha.
6. `previa <slug> t1 t2…` → conserte tudo de uma vez → `prancha <slug>` → autoconferência → `Prancha conferida: sim`.
7. `final <slug>` em segundo plano (~2,5 min para 87 s) → conferir `_FINAL.jpg`, −14 LUFS, voz × imagem.
8. `LEGENDA.md` → `enviar.py reel <slug>` **só com OK do dono** → saldo ElevenLabs no resumo.

## 4. Ferramentas (já prontas; leia só o arquivo do look que for usar)
- **Comuns (`B`)**: `T` texto, `RR` caixa, `L` linha, `bola`, `brilho`, `grad`, `em` (posição/escala/giro), `salto` (entrada), `icone(g, nome, x, y, tam, {redondo})` com arquivos de `assets/img` listados em `imagens`.
- **palco (`L`)**: `fundo`, `janela`, `varre`, `cursor`, `cara`, `vinheta`, `trocas(cenas, ori, i0)`.
- **oficina**: `mat.*`, `mm/cx/ci/G/tex/parafuso/caixaMacia`, `explode(t, ordem, abre, fecha)`, `etiqueta`, `titulo`, `luz(t, {intimo, alerta})`, `cam(chaves, t)`. Objeto bom = skill `objeto-3d-realista`.
- **planta**: `D` (traço que se desenha), `E` (letra de mão), `cota`, `balao`, `hachura`, `solo`, `titulo`, `folhaDe({quadros, pecas, cta…})`, `papelao`, `assina` (botão do link + assinatura + @).
- Cada ato devolve `{ sobre, nota?, estado?, cam? }`. `nota(t, i)` = fonte do número ou aviso "modelo ilustrativo", sob a legenda.

## 5. Acabamento que o dono cobrou (não repetir o erro)
- **Marca citada = avatar oficial exato**, baixado da App Store, site ou GitHub oficial, com a origem em `assets/img/FONTES.md`. Nada de símbolo inventado.
- **Celular e aparelhos realistas**: moldura metálica, botões, ilha da câmera, barra de status, notificação, reflexo no vidro.
- **Nada atravessa texto** (linha sob carimbo, brilho atrás da legenda). Legenda sempre legível: y 1540; título até y 320; fonte do número em y 1640.
- Nome falado = nome escrito (grave "Dots", não "Dot").
- **CTA:** "clica no link da bio e…" com o benefício concreto + botão de acento. Confirme com o dono para onde o link leva.
- Ilustração sem escala leva aviso na tela. Previsão leva fonte e ano.

## 6. Look novo
Pedido com outra referência (Opuscar, atlas, vídeo do dono): meça a referência (`copiar-referencia`), crie `src/looks/<nome>.js` (devolve `plano`, `nota`, `chega`/`cai`, `sai` e as ferramentas, **sem objeto nenhum do tema**), registre em `LOOKS` (`atos.js`), desenhe a legenda dele em `base.js` e crie `modelos/multi117/<nome>.js`. Teste com o áudio de um vídeo pronto, sem gastar crédito.

## 7. Reprovado na hora
Atos que parecem três vídeos colados · protagonista que some num ato · corte seco entre looks · duas cores de acento · trecho parado · mundo do vídeo-modelo reaproveitado · tela em inglês.
