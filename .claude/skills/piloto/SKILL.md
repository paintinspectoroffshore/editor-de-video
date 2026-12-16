---
name: piloto
description: Piloto automático de conteúdo do @well.free, de ponta a ponta. Pesquisa o nicho, escolhe a pauta, escreve o roteiro, produz um Reel ou carrossel, entrega ao Hermes, que pede o ok no app e publica. Use em rodadas agendadas, quando o usuário disser "piloto", "rodada", "post automático", ou pedir para pesquisar, criar e postar sem a participação dele.
---

<!-- direcao-de-arte -->
> **Direção de arte primeiro (obrigatório desde 16/12/2026).** Antes de desenhar, modelar ou animar, carregue a skill `direcao-de-arte` e preencha o `DESIGN.md` do projeto (`python 00-Sistema/01-Bin/design_check.py novo <slug>`). O estilo/referência desta skill dá **só o LOOK** (traço, paleta, textura, câmera, ritmo, tipografia). **Cenário, objetos, personagens, ações, luz, clima, piadas e pontes nascem do tema e do roteiro, fala por fala.** Nunca reaproveite o mundo da demo, do atlas ou do card (os objetos, o cenário, o personagem dele) num tema novo. Os renders e o `enviar.py` recusam sem `DESIGN.md` conferido, prancha (`previa/_PRANCHA.jpg`) e `Prancha conferida: sim`.

# Piloto automático (prioridades: qualidade > velocidade > economia de tokens)

**Estilo padrão = PADRÃO 01 (Quadro de briefing).** Usuário não disse o estilo → use ele, sem perguntar e sem mostrar catálogo. Só muda se ele pedir outro pelo nome ou número. Skill `quadro`.

Referência completa, com as fontes validadas: `02-Referencias/01-Docs/03-Processo-e-Operacao/AUTOMACAO.md`. Abra o arquivo só se travar.

## 0. Fila primeiro (custa ~0 tokens)
```
python 00-Sistema/01-Bin/enviar.py status   # fila do Hermes: aguardando, agendado, ajustar
```
- Se aparecer `ajustar` com `pedido`: aplique o pedido no projeto, refaça só a etapa afetada, envie de novo (substitui a anterior) e encerre a rodada.
- Se já houver 2 em `aguardando`, não produza mais nada. Encerre.

## 1. Pesquisa (só leia o arquivo-resumo)
- Com a API configurada, rode `python 00-Sistema/01-Bin/insta.py pesquisa` e leia **apenas** `04-Projetos/_pesquisa/<hoje>.md` (top 20).
- Uma vez por semana, rode também `insta.py desempenho 12` e anote 1 aprendizado em `02-Referencias/01-Docs/03-Processo-e-Operacao/MELHORIA-CONTINUA.md`.
- Sem a API: agente `garimpeiro` (Haiku) faz no máximo 3 buscas no Google pelo Chrome do usuário, filtradas para a "última semana", e devolve até 10 linhas (tema, data visível de até 7 dias, link). A pauta você escolhe.
- Fatos do tema escolhido: agente `pesquisador` (Sonnet) → leia só o `PESQUISA.md`.
- Nunca invente métrica, link ou data. Use 2 fontes para cada fato que for ao ar.

## 2. Pauta
- Escolha **1** tema e registre-o em `04-Projetos/_pesquisa/PAUTAS.md` (crie se não existir) com data, formato e motivo (o post da pesquisa que provou interesse).
- O tema precisa ter as três coisas:
  - prova de interesse (pesquisa ou desempenho);
  - aderência ao `00-Sistema/nicho.json`;
  - fonte verificável.
- Formato:
  - **Reel** se o tema pede demonstração ou movimento.
  - **Carrossel** se o tema é lista, passo a passo ou dado.
  - Alterne Reel e carrossel conforme `nicho.json.frequencia`.

## 3. Roteiro (regras validadas, sem exceção)
- **Gancho** em até 3 s. Pode ser número, contraste ou dor. Não comece com "Eu".
- Escreva 3 opções de gancho de `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/GANCHOS.md` adaptadas ao tema, marque a recomendada e use-a (as outras vão no `ROTEIRO.md`).
- **2 pontos** no máximo. Uma ideia por cena ou por slide.
- **Retenção** é o que o algoritmo mede (tempo assistido, envios por alcance, curtidas por alcance). Para isso:
  - dê o motivo para ficar até o fim já no início;
  - feche com motivo para **mandar a alguém** ("manda pra quem…").
- Todo número falado ou escrito aparece na tela com a fonte.
- **Legenda** espelha o roteiro:
  - os primeiros 125 caracteres são o gancho;
  - CTA de seguir @well.free;
  - **no máximo 5 hashtags**.
- **Palavra de comentário** (1 palavra, MAIÚSCULA) só se existir mesmo o que entregar.
- **Reel:** siga a skill `quadro` (PADRÃO 01, voz Well).
- **Carrossel:** de 7 a 10 slides em `carrossel.json`, com tipos capa, texto, lista, dado, imagem e cta. O slide 1 é o gancho, de 5 a 8 palavras. O último é o CTA (salvar, seguir, comentar).
- **Porta de qualidade:** dê nota a si mesmo e só siga com **≥ 90/100**:
  - fontes e precisão: 30;
  - gancho e estrutura: 25;
  - clareza e duração: 20;
  - voz do @well.free: 15;
  - CTA e legenda: 10.

## 4. Produção (1 comando por formato; olhe só os mosaicos)
- **Reel:**
  1. `padrao01.py novo <slug>`, roteiro e montagem (skill `quadro`).
  2. `padrao01.py voz <slug>` e `padrao01.py previa <slug>`, depois confira o mosaico.
  3. `padrao01.py entrega <slug>`, depois confira a linha CHECAGEM e `_FINAL.jpg`.
- **Carrossel:**
  1. `produzir.py carrossel-novo <slug>` cria `05-Carrosseis/<data>_<slug>/`. Escreva o `carrossel.json` e ponha as imagens em `assets/`.
  2. `produzir.py carrossel <slug>`, depois confira `05-Carrosseis/<data>_<slug>/_MOSAICO.jpg`. Os slides ficam em `slides/`.
- Uma rodada de correção no máximo. Se ainda estiver ruim, simplifique o layout em vez de insistir.
- Rode `eleven.py saldo`. Abaixo de 20%, avise no resumo da rodada.

## 5. Entrega ao Hermes (aprovação e publicação são lá)
- Legenda em `legenda.txt` ou `LEGENDA.md` (só texto, até 5 hashtags, sem fontes nem créditos). Vídeo de repositório: `link.txt` na pasta + "Comenta NOME que eu te envio o link no direct"; o `enviar.py` liga a resposta no Direct. Se ele avisar "PERGUNTE AO DONO" (sem link), registre no resumo da rodada.
- `enviar.py reel <slug>` (Reel de TESTE) ou `enviar.py carrossel <slug>`. `--normal` e `--story` só se o usuário pedir. `--ensaio` confere sem enviar.
- **Encerre a rodada.** O Hermes avisa no app, agenda e publica com o `ok` do dono. Nunca publique por `insta.py` o que está na fila.

## Economia de tokens
- Leia só os resumos que os scripts imprimem e 1 imagem por etapa (os mosaicos).
- Copie a estrutura do último `roteiro.json` ou `carrossel.json` em vez de reler a documentação.
- Pesquisas pesadas vão para um subagente barato, que devolve só a conclusão.
