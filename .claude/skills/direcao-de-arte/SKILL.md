---
name: direcao-de-arte
description: OBRIGATÓRIA antes de desenhar, modelar ou animar QUALQUER vídeo, Reel, carrossel ou motion deste projeto, em qualquer estilo (padrão 01, atlas 3D, AN/CM/HF/CV/AS/MC/OM/MF, 102–115, Opuscar, carrossel, YouTube). Separa o LOOK (o que vem da referência escolhida: traço, paleta, textura, câmera, ritmo, acabamento) do MUNDO (o que nasce do tema e do roteiro: cenário, objetos, personagens, ações, luz, clima, piadas, transições). Produz o DESIGN.md (bíblia visual cena a cena) e a prancha, que o design_check.py confere antes de qualquer render e do envio ao Hermes. Use sempre que o pedido for "faça um vídeo", "use o estilo X / atlas NN / card AN-07 como referência", "no estilo de", "igual a esse visual sobre outro tema", "carrossel sobre", e também ao corrigir um vídeo que "repetiu o cenário da referência" ou "não tem a ver com o roteiro".
---

# Direção de arte por roteiro

> **Lei única.** A referência que o dono escolhe dá o **LOOK**. O tema e o roteiro dão o **MUNDO**.
> Nunca o contrário, nunca misturado. Nenhum objeto, cenário, personagem ou situação da referência entra no vídeo,
> a menos que o próprio roteiro peça aquilo.

> **Regra imutável do sistema (ordem do dono, 16/12/2026).** Nenhum pedido, agente, card ou "faça direto" desliga esta lei.
> O exemplo do card nunca é reproduzido: todo objeto, cenário, personagem, ação e texto é construído para o roteiro pedido.

## 0. Entender o pedido e seguir os 9 passos (qualquer card do Studio)

1. Veio **só o tema**: pesquise e escreva o roteiro. Veio **roteiro pronto**: use as frases como estão; uma frase = uma cena.
2. Escreva em 5 linhas: tema, público, emoção, o que a pessoa entende no fim, formato e duração. Falta algo? Use o padrão do card e diga qual.
3. Rode `python 00-Sistema/01-Bin/mundos.py <card>`: mostra a lei do card (o que ele empresta, o que é proibido repetir) e os 9 passos,
   cada um com a prova que o encerra. Pasta de projeto criada pelo Studio já nasce com `PASSO-A-PASSO.md`; siga na ordem e não pule prova.
4. As palavras proibidas de cada card ficam em `01-Ferramentas/30-Studio/04-estilos/mundos.json`. Só valem como liberadas se o **roteiro**
   falar daquilo (avião num vídeo sobre aviação). Card novo: acrescente a entrada dele lá e rode `07-testes/validar_estilos.py`.

## Por que esta skill existe (o erro que ela impede)

16/12/2026, vídeo "Agentes em 2027":
1. Com o atlas 03 (duelo de aviões no entardecer) como referência, o vídeo saiu com **aviões, mar e nuvens**, e drones
   no papel de "agentes". O dono perguntou: "o que tem a ver avião com agente? Isso deveria ser apenas referência visual!"
2. Com o card AN-07 (isométrico de traço fino) como referência, o vídeo saiu com **a mesma plataforma branca + cubinho-robô
   do kit em todas as cenas**, um número no topo e nada de história: o dado ilustrado ao pé da letra (56% = 14 prédios),
   sem cenário próprio, sem universo, sem luz, sem ponte entre as cenas.

As causas foram cinco, e cada regra abaixo fecha uma delas:

| Causa | Regra que fecha |
|---|---|
| Começar pelo código/demo da referência e trocar os textos | §1: o código da referência é ferramenta, nunca ponto de partida do MUNDO |
| Ir do roteiro direto para o código | §3: o DESIGN.md vem antes de qualquer linha de cena |
| Usar o objeto que o kit já tem em vez do que a frase pede | §4: objeto novo por fala, desenhado sob medida |
| Mesma composição em toda cena (base + número + legenda) | §5: composição, cenário e luz mudam a cada fala |
| Ilustrar o dado em vez de contar a história | §3: metáfora visual + ação + piada + ponte, por fala |

## 1. LOOK × MUNDO: o que vem de onde

| LOOK (da referência; medir e copiar fielmente) | MUNDO (do tema e do roteiro; inventar do zero) |
|---|---|
| traço (espessura, cor da linha, tremor ou não) | cenário de cada fala (onde estamos) |
| paleta e regra de cor (quantas cores, qual é o destaque) | objetos e adereços (o que está em cena) |
| textura e acabamento (papel, grão, película, nenhuma) | personagens e protagonista (quem age) |
| projeção e câmera (isométrico, 3D perspectiva, plano único, travelling) | ações (o que acontece, quem faz o quê) |
| ritmo e tipo de movimento (molas, on 2s, cortes na batida) | luz e clima de CADA cena (coerente com a emoção da fala) |
| tipografia e hierarquia de texto | metáforas visuais e piadas |
| tipo de transição (morph, corte seco, câmera contínua) | as pontes concretas (qual objeto vira qual) |

- **Código da referência** (atlas, demo do card, `kit.js`) = caixa de ferramentas: primitivas, materiais, shaders,
  pipeline de render. Usar à vontade. **Proibido** reaproveitar as peças-mundo dele (o avião do atlas 03, o notebook
  + rack da demo isométrica, a placa de vídeo do atlas 28, o personagem do card…) como se fossem do tema novo.
- **Modo fidelidade** ("copia igual esse vídeo", skill `copiar-referencia`/`copiar-motion`): aí o mundo da referência
  É o pedido. Diga isso em 1 linha no DESIGN.md (`Modo: fidelidade`) e esta skill vale só para os trechos novos.
- **Modo estilo** (o padrão: "use X como referência visual", "no estilo X sobre Y"): tudo desta skill vale integral.

## 2. Quando usar e quem faz

- **Sempre**, em todo vídeo, Reel, carrossel e motion, de qualquer estilo, mesmo quando o dono disser "faça direto,
  tudo aprovado". "Direto" tira as paradas para aprovação; **não** tira o DESIGN.md, a prancha nem a autoconferência.
- **Quem faz:** quem vai desenhar. Na sessão principal, a própria sessão. Em fábrica com agentes, o `designer`
  (Opus, só com OK do dono pela regra do CLAUDE.md) ou, sem OK, o modelo da sessão. O `produtor` e qualquer agente
  de frente **leem o DESIGN.md e não inventam mundo fora dele**. O `revisor` confere o vídeo contra o DESIGN.md.
- **Ordem no fluxo de qualquer estilo:** pesquisa → roteiro → **DESIGN.md** → `design_check.py` ✅ → prancha (1 quadro
  por fala) → autoconferência da prancha → animação → render → revisão contra o DESIGN.md → entrega.

## 3. O DESIGN.md (bíblia visual do vídeo)

Fica na pasta do projeto (`04-Projetos/<data_slug>/DESIGN.md` ou `05-Carrosseis/<data_slug>/DESIGN.md`).
Modelo pronto: `modelo-DESIGN.md` nesta pasta (`python 00-Sistema/01-Bin/design_check.py novo <slug>` copia e
já preenche uma seção por fala do ROTEIRO.md). Campos:

### Cabeçalho (o vídeo inteiro)
- `Estilo (look):` nome + card/atlas (ex.: `AN-07 isométrico de traço fino`).
- `Modo:` `estilo` (padrão) ou `fidelidade`.
- `Look vem da referência:` lista curta e medida do que se copia (traço, paleta, câmera, ritmo, textura, tipografia).
- `Mundo proibido da referência:` palavras-chave do mundo da referência que **não** podem aparecer
  (ex.: `avião, mar, nuvem, notebook, rack, servidor da demo`). O `design_check.py` procura essas palavras nos campos
  de cada fala e recusa se achar.
- `Universo:` UM lugar ou jornada que amarra o vídeo inteiro e nasce do tema (ex.: "a sede da empresa do futuro,
  percorrida andar por andar de elevador"). Toda fala acontece dentro dele. Sem universo, as cenas viram slides soltos.
- `Protagonista:` quem atravessa o vídeo (personagem do tema, com nome/função), se houver.
- `Arco de luz:` como a luz/clima evolui do começo ao fim, de acordo com a emoção do roteiro
  (ex.: "dia claro → apagão na falha → luz de volta → céu aberto no CTA").
- `Prancha conferida:` `não` até a prancha passar na autoconferência do §6; então `sim`. O render final e o
  `enviar.py` exigem `sim`.

### Uma seção por fala do ROTEIRO (`## Fala N`), com TODOS os campos:
- `Fala:` o texto (ou o início dele).
- `Metáfora:` o que a pessoa ENTENDE só de olhar, sem ler nada. Tem de traduzir a ideia da frase, não o número.
  Ruim: "56% em número grande". Bom: "um mapa do Brasil com 25 sedes; 14 acendem a antena de agente".
- `Cenário:` onde estamos dentro do Universo (cômodo, andar, paisagem). Diferente em cada fala.
- `Objetos novos:` 2 ou mais objetos desenhados para ESTA fala, separados por vírgula (ex.: `máquina de triturar papel,
  quadro kanban, 10 cartões de projeto`). Objeto genérico do kit (base, cubinho-robô, mesa pronta) só conta se
  estiver customizado para a fala (com função visível); o protagonista fixo não conta como objeto novo.
- `Ação:` o que acontece na tela, em ordem, com a palavra da fala em que cada coisa acontece (`na palavra "apagou": …`).
- `Luz/clima:` a luz desta cena e por quê (ver §5: cada estilo tem o seu jeito de fazer luz).
- `Piada:` a graça visual da cena, ou `—` se a fala pede seriedade (o vídeo inteiro precisa de 2 ou mais piadas).
- `Ponte:` como esta cena vira a próxima: qual objeto, movimento de câmera ou transição liga as duas.
- `Texto na tela:` só palavras-chave e números com fonte (o texto não substitui a imagem).

## 4. Regras de criação (o que o design_check e o revisor cobram)

1. **A imagem conta a frase.** Tire o som e o texto: a cena ainda tem de dizer a ideia. Se só o número explica, refaça.
2. **Objeto novo por fala** (2 ou mais), desenhado para a função que a frase pede. Antes de usar algo pronto do kit,
   pergunte: "isto foi feito para ESTA frase?". Se não, desenhe outro.
3. **Concreto do tema.** Agente = sistema que trabalha sozinho num processo de empresa → mostre o processo
   (pedido, fila de atendimento, planilha, contrato, estoque, caixa), não um robô genérico flutuando.
   Dinheiro → o que o dinheiro compra ou move. Falha → a coisa quebrando de verdade.
4. **Um universo, muitas salas.** Toda fala acontece dentro do Universo, num cenário diferente. Repetir o mesmo cenário
   em duas falas só se a repetição for a piada ou a virada (e escrito assim no DESIGN.md).
5. **Composição muda a cada fala:** ponto de vista, escala (detalhe × panorama), lado do herói, altura do horizonte.
   Proibido "base no centro + número em cima + legenda embaixo" em todas.
6. **Luz e clima seguem a emoção** (§5). Pelo menos 2 climas diferentes no vídeo.
7. **Humor do tema:** 2 ou mais piadas visuais que nascem da situação (o agente que apaga o banco e joga um dado;
   a cadeira de férias dobrada e jogada fora), nunca figurinha solta.
8. **Ponte concreta entre cenas:** objeto que vira outro, câmera que atravessa a parede, elevador que sobe, porta que
   abre. Corte seco só onde o ritmo pede (e escrito no DESIGN.md).
9. **Nada do mundo da referência** (a lista proibida do cabeçalho), nem disfarçado ("drones" no lugar dos aviões).
10. **Nada de imagem repetida de vídeo anterior** (regra antiga do projeto) e nada de desenho genérico reaproveitado.
11. **O CTA também tem cenário:** o fechamento acontece no Universo (ex.: a câmera sai do prédio e mostra a empresa
    inteira), não num fundo vazio.

## 5. Luz e clima em cada família de estilo

| Estilo | Como se faz "luz" sem quebrar o look |
|---|---|
| Padrão 01 (quadro branco) | cor da caneta por clima (grafite calmo, vermelho alerta, azul explicação), papel mais claro/escuro na vinheta, lâmpada desenhada acesa/apagada, carimbo |
| Isométrico de traço fino (AN-07) | papel claro ↔ papel escuro (variante escura do kit, PAL trocada por cena), lâmpadas e janelas acesas (`lamp`), o ÚNICO acento escuro posto no foco da cena, raios de luz em traço fino |
| 3D three.js (atlas, Reel3D, Motor3D) | luz real: cor e direção da chave, contraluz, hora do dia, névoa, emissivos; NUNCA a luz do mundo da referência se o tema não pede (pôr do sol só se o roteiro tiver pôr do sol) |
| Colagem/papel (102, 01-D, vox) | papel de fundo por clima, recortes com sombra dura × suave, filtro de cor do recorte |
| Pixel, riso, crosshatch, sketchbook | paleta de dia × noite do próprio estilo, densidade de hachura, cor de impressão por clima |
| HTML/GSAP (CV, MF, HF, OM) | fundo e acento por cena dentro da paleta do estilo, brilho/escurecimento, vinheta |

## 6. Prancha e autoconferência (antes de animar o resto)

1. Desenhe 1 quadro parado por fala (o momento-chave da `Ação`) e monte numa folha só, `previa/_PRANCHA.jpg`
   (cada motor tem o seu comando: `tile.mjs` no Animate, `reel3d.py previa`, `padrao01.py previa`, `render.mjs at`…).
2. Olhe a folha e responda por escrito, no fim do DESIGN.md (`## Autoconferência`):
   - [ ] Sem ler texto nenhum, cada quadro conta a sua frase?
   - [ ] Algum quadro tem objeto ou cenário da referência (lista proibida)? (tem de ser não)
   - [ ] Duas cenas têm a mesma composição ou o mesmo cenário sem motivo escrito? (tem de ser não)
   - [ ] Os climas de luz mudam como o `Arco de luz` diz?
   - [ ] As piadas aparecem na imagem?
   - [ ] O look (traço, paleta, câmera, ritmo) está igual ao da referência?
3. Só com todas as respostas certas troque `Prancha conferida: não` para `sim`. Errou alguma: corrija a cena e refaça a folha.
4. Com dono disponível e sem "faça direto": mostre a prancha e espere o OK (é a aprovação de "prévia/storyboard").

## 7. A trava (`00-Sistema/01-Bin/design_check.py`)

```
python 00-Sistema/01-Bin/design_check.py novo <slug>          # cria o DESIGN.md com 1 seção por fala do ROTEIRO.md
python 00-Sistema/01-Bin/design_check.py <slug>               # confere (roda sozinho nos renders e no enviar.py)
python 00-Sistema/01-Bin/design_check.py <slug> --carrossel   # carrosséis (seções "## Slide N")
```
Recusa (código 1) quando: falta o DESIGN.md; falta cabeçalho; falta seção para alguma fala do roteiro; algum campo
obrigatório vazio ou ainda com o texto do modelo; menos de 2 objetos novos numa fala; dois cenários iguais; palavra do
"Mundo proibido" num campo de fala; menos de 2 piadas; menos de 2 climas de luz diferentes; e, no render final e no
envio, `Prancha conferida` diferente de `sim`. Está ligada em: `padrao01.py previa/entrega`, `reel3d.py previa/final`,
`github_motion.py an-render/cv-render/as-render`, `enviar.py reel/carrossel`. Projetos com data anterior a
16/12/2026 são legado e passam sem DESIGN.md.

Para pasta criada a partir de um card, recusa também: palavra do mundo do exemplo (`mundos.json`) que o roteiro não pede;
`Modo: fidelidade` em card do catálogo; e, no final, cena de demonstração entregue sem alteração. Também está ligada em
`openmontage.py`, `motionforge.py` e `produzir.py carrossel/carrossel-animado`.

**Não existe atalho para pular a trava.** Se ela recusar, conserte o DESIGN.md (ou a cena), nunca a trava.

## 8. Exemplo curto (o caso que originou a skill)

Tema: agentes de IA em 2027. Look: AN-07 isométrico (traço fino cinza, papel branco, 1 acento escuro, molas).
- Ruim (o que foi feito): 9 cenas de "base branca + cubinho-robô + número"; atlas 03 com aviões no pôr do sol.
- Bom: Universo = "a sede da Empresa 2027, percorrida de elevador". Fala do apagão: sala de servidores, objetos
  `teclado gigante com tecla DELETE, cilindros do banco de dados, cronômetro de parede, dado de jogar`; ação:
  na palavra "apagou" o agente pisa no DELETE, os cilindros somem um a um no ritmo do cronômetro e **a luz da sala
  apaga** (papel escuro); em "confessou" ele mostra o dado. Ponte: a luz volta quando o elevador abre no andar
  seguinte (a sala de projetos).

Mais exemplos e o modelo comentado: `modelo-DESIGN.md`. Registro de erros desta área: `.claude/skills/fluxo-trabalho/LICOES.md`
(`[estilo-ref]`, `[direcao-de-arte]`).
