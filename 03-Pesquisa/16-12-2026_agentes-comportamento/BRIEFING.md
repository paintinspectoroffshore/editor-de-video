# Série "Como o agente se comporta" (16/12/2026) · ficha comum

5 Reels de até 40 s, PADRÃO 01, um por sessão e uma sessão de cada vez. O dono aprovou os temas e mandou fazer tudo sem parada de aprovação; `DESIGN.md`, prancha e autoconferência continuam obrigatórios.

| # | Slug | Imagem única |
|---|---|---|
| 1 | agente-dois-chefes | o bilhete |
| 2 | agente-no-espaco | os dois educados na porta |
| 3 | festa-dos-agentes | o convite que passa de mão em mão |
| 4 | primeira-oferta | o tomate da primeira banca |
| 5 | agente-em-panico | a ferramenta esquecida |

## Regra do dono: NADA repetido
Imagens, traços finos, 3D, sons, memes, citações, dados e casos: tudo inédito, em relação aos vídeos antigos e entre os 5.
- **Trilha:** `trilha: unica` (o `sons.py` compõe uma para o tema). Não troque por arquivo de `assets/musica`.
- **Efeitos:** o `sons.py` já varia os gravados; escolha uma combinação diferente da dos vídeos anteriores da série (veja os `q.som` dos `montar.py` deles).
- **Memes:** 2 a 4, só os marcados "nunca usado" em `memes.py listar`. Veja 1 quadro de cada: sem texto em inglês e sem personagem de estúdio ou marca conhecida.
- **Traços finos:** novos, no próximo `finos_N.ts` livre. Todo `AVISO repetido` se corrige antes da prévia.
- **Fotos:** livres e novas. Sem figurinha de emoji. Robô genérico, cérebro, relógio e celular flutuando estão proibidos: já cansaram.

## Passos
1. Skills `fluxo-trabalho`, `quadro` e `direcao-de-arte`. Formato: 7 falas + CTA, `quadro.H = 3250`, 6 células + `revela`.
2. `ROTEIRO.md` está pronto e revisado: não mude as falas. Se passar de 40 s, corte a menor palavra que não trunque a frase e registre lá. Cumpra tudo o que a seção **Fontes** manda conferir ou dizer na tela; se uma fonte não sustentar a fala, ajuste a fala ao que a fonte diz e avise no final.
3. `design_check.py novo <slug>`, `DESIGN.md` completo, `design_check.py <slug>` sem erro.
4. Voz Well (conta 01): teste a pronúncia das palavras estrangeiras com `eleven.py pronuncia` e só depois `padrao01.py voz`.
5. `montar.py`, `npx tsc --noEmit`, `padrao01.py previa`, prancha conferida de verdade e então `Prancha conferida: sim`.
6. `LEGENDA.md`: até 600 caracteres, sem fontes nem créditos, 3 a 5 hashtags.
7. `padrao01.py entrega <slug> --sem-enviar`; olhe `_FINAL.jpg`, duração (máx. 40 s), som e ritmo; corrija; depois `enviar.py reel <slug>` (Reel de TESTE) e confirme em `enviar.py status`. Envio ao app autorizado. **Não publique no Instagram.**
8. `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/BANCO-DE-IDEIAS.md`: marque ✅ com o número do vídeo na tabela "Lote 7". Apague só os temporários que você criou.

## Erros já pagos
- Desenho principal grande, entrando junto com o título; nunca célula quase vazia nem desenho miúdo (a piada precisa ser vista no celular).
- Texto dentro do balão/etiqueta, sem vazar nem truncar; balão nunca vazio; expoente colado no número.
- Gancho: 4 ou mais itens nos 3 primeiros segundos, com recuo de câmera.
- Fecho: 2 movimentos de câmera na `revela` (`q.C.append`), sem final parado e sem carimbo solto por cima das fotos.
- Exemplos de `montar.py`: `04-Projetos/16-12-2026_efeito-ikea/` e `16-12-2026_quarto-entropia/` (copie só a estrutura, nunca desenhos ou fotos).

## Não faça
Commit, push, publicação, mexer em `quadro.py`, `VideoQuadro.tsx`, `padrao01.py` ou projetos dos outros. Outra sessão pode estar renderizando: a trava `render.lock` organiza a fila; espere e nunca a apague. Não encerre o turno com tarefa em segundo plano pendente.

## Mensagem final
Caminho do MP4, duração, número do post e horário sugerido, avisos de ritmo que sobraram, créditos ElevenLabs, memes e trilha usados, o que não foi verificado.

## Lições do vídeo 1 (valem do 2 ao 5)
- Só traço fica pálido: **4 a 6 fotos reais recortadas** por vídeo, bem-humoradas, espalhadas pelas células, além dos traços. Uma consulta por vez no Openverse; falhou, use Wikimedia Commons.
- Quase não há meme "nunca usado": complete o humor com 1 ou 2 **clipes reais** engraçados do `stock.py` (`q.clipe`, mudo no cartão), nunca usados antes.
- Gancho: foto real grande + desenho quase pronto + carimbo cedo, tudo antes de 2 s.
- Nenhuma etiqueta em cima de desenho, nenhum carimbo entrando antes do desenho dele.
- As falas 6 e 7 dividem a última célula: reserve espaço, ou use o título da `revela` para a 7.
- Toda foto, clipe e legenda precisa aparecer INTEIRA na tela durante a fala dela (confira com `previa_em.py` no instante da fala, não só no quadro aberto). Clipe do Mixkit: confira a licença na página antes de usar.

## Lições do vídeo 2
- Nenhuma anotação de produção na tela (saiu "balão: carregando…"). Texto do balão vai dentro do balão; placa desenhada nunca em branco.
- Foto não pode sugerir fato falso (fumaça de lançamento cortada parecia explosão).
- Etiqueta não repete a fala; ela acrescenta dado, fonte ou piada. Número na tela usa o termo exato da fonte.
- Imagem real em TODAS as células, inclusive 4, 5 e 6. Nada cortado na borda no 1º quadro.
- Antes de entregar, olhe o MP4 no instante de cada fala (1 mosaico), não só o `_FINAL.jpg`.

## Já usados na série (não repetir)
- Vídeo 1: homem de chapéu de costas, envelope aéreo, retrato antigo de homem barbudo, molho de chaves, clipe Mixkit 4508, `finos_30.ts`.
- Vídeo 2: foguete no lançamento, sonda Deep Space 1, disquete, gravura de dois homens de cartola, pilha de papelada, botão vermelho, clipe Mixkit 25575, `finos_31.ts`.
