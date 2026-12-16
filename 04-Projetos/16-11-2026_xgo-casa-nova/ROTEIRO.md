# X-GO ganhou uma casa nova — roteiro (16/11/2026)

**Tese:** meu agente de IA saiu do WhatsApp/Telegram e ganhou um app só dele — e o app é grátis.
**Formato:** história em 1ª pessoa, **estilo entrevista**: uma pergunta aparece escrita na tela (como se um entrevistador perguntasse) e o Well responde na voz. Nada de tom de propaganda.
**Arco:** novidade (casa nova) → curiosidade ("no fim eu conto quanto paguei") → aprendizado (o que ele faz) → prêmio (é grátis).
**Duração:** ~185 palavras ≈ 65–70 s.
**Voz:** a sua (clonada, igual ao vídeo anterior). **Estilo:** `Traco` (mesmo do vídeo anterior: fundo claro, traço fino, Lobo, celulares flutuando com as telas reais).
**Sem:** VPS, servidor, terminal, comando, instalação.

## Ganchos (de `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/GANCHOS.md`)

| Opção | Gancho do compilado | Fala | Visual 0–3 s |
|---|---|---|---|
| A **(recomendada)** | #12 Você é o personagem (virado para a 1ª pessoa) | "Eu dei um nome pro meu agente de IA: X-GO. E ele acabou de se mudar." | Lobo com crachá "X-GO" segurando uma caixa de mudança; título "ELE SE MUDOU" |
| B | #13 Dor + "a culpa não é sua" | "Meu assistente mais inteligente vivia perdido no meio do grupo da família." | Celular com bolhas de grupo empilhando; o Lobo some no meio delas |
| C | #18 Último/primeiro | "A primeira coisa que eu faço de manhã não é abrir o WhatsApp. É falar com o X-GO." | Ícone do WhatsApp riscado → Lobo acenando no celular |

Por que A: é pessoal (o nome que você deu), cria curiosidade em 3 s ("se mudou pra onde?") e o resto do vídeo responde.

## Roteiro

| # | bloco | pergunta na tela | narração (sua voz) | na tela |
|---|---|---|---|---|
| 1 | Gancho | — | Eu dei um nome pro meu agente de IA: X-GO. E ele acabou de se mudar. | Lobo com crachá "X-GO" + caixa de mudança · "ELE SE MUDOU" |
| 2 | Antes | "ONDE ELE MORAVA?" | Ele é um Hermes. Eu falava com ele no WhatsApp e no Telegram. Funcionava… mas no meio de grupo, áudio e figurinha. | ícones WhatsApp + Telegram; bolhas misturadas caindo em volta do Lobo |
| 3 | Virada + curiosidade | "E AÍ?" | Até que eu conheci um app feito só pra ele. E no final eu te conto quanto paguei. | celular com o Lobo acendendo (`tour.mp4`) · selo "?" piscando no canto |
| 4 | Aprendizado · chat | "O QUE MUDOU NA PRÁTICA?" | Agora eu abro o app e pergunto: quanto gastei esse mês? Ele responde com os números, conta por conta. | `chat.mp4` · rótulo "CHAT" |
| 5 | Finanças | — | E já monta o painel das minhas finanças, com extrato e saldo. | `financas.mp4` |
| 6 | Instagram | "ELE CUIDA DO INSTAGRAM?" | Cuida. Acompanha o meu Instagram. E quando alguém comenta uma palavra, ele manda a mensagem sozinho. | `insta.mp4` → `fluxo.mp4` · chips "COMENTOU → RECEBEU" |
| 7 | Aprendizado · equipe | — | O que eu aprendi: um agente não precisa trabalhar sozinho. Tem vinte e três prontos: vendedor, suporte, secretária, pesquisador. | `bots.mp4` · **23 agentes prontos** [app X-GO 0.30.0] |
| 8 | Memória | "ELE LEMBRA DAS COISAS?" | Lembra. Tudo que o X-GO sabe tá ali: memória, rotinas e setenta e oito habilidades. | `agente.mp4` · **78 skills** [app X-GO 0.30.0] |
| 9 | Novidade | — | E o que mais me surpreendeu: o app é meu. Eu mudo as telas do meu jeito. Ou peço pro X-GO mudar por mim. | `modular.mp4` + balão do Lobo "muda pra mim?" |
| 10 | Confiança | — | Ele até controla a casa e o celular. Mas só faz se eu aprovar. | `casa.mp4` → `celular.mp4`, zoom no botão Aprovar |
| 11 | **Prêmio** | "E QUANTO VOCÊ PAGOU?" | Nada. O app é grátis. | "GRÁTIS" gigante (acento laranja) + Lobo comemorando |
| 12 | CTA | — | Comenta AGENTE que eu te mando o link. E segue o @well.free pra ver o que mais ele aprende. | "AGENTE" gigante + seta · card @well.free "Seguir" |

## Números e fontes (todo número falado aparece na tela)
| Número | Cena | Fonte |
|---|---|---|
| 23 agentes prontos | 7 | tela "Novo agente" (`bots.mp4`), app X-GO 0.30.0 — já usado e conferido no vídeo de 16/11 |
| 78 habilidades (skills) | 8 | tela "Agente" (`agente.mp4`), app X-GO 0.30.0 — contagem da sua instalação |
| grátis | 11 | informação sua (dono do app) |

## Voz — o que foi corrigido
- **"IA"** passa a ser lida como **"í á"**. Testei agora com a sua voz: o Whisper ouviu "IA" certinho (antes engasgava).
- **"X-GO"** → "Éxi Gol" (pedido do Well, 16/11); **"Hermes"** → "Érmes" (no vídeo anterior saiu "Ernest"; no teste saiu "Hermes" certo).
- Pausas cortadas no máximo em 0,1 s e conferência automática (`ouvir`) antes de te mandar a prévia.
- CTA volta a ser **"Comenta AGENTE"** (pedido do Well); a palavra aparece gigante na tela.
- Voz mais rápida e dinâmica: `tempo` 1.15 → 1.25, `stability` 0.28 → 0.24.

## Atenção
- Cena 4: borrar **só o valor total** no chat; os valores do extrato (cena 5) ficam.
- Lobo redesenhado: mais amigável, desenhado à mão, com expressões (pedido do Well).

## Legenda do post
Meu agente de IA se chama X-GO. Ele morava no meu WhatsApp e no Telegram… até ganhar um app só dele.
Agora ele cuida das minhas finanças, do Instagram, lembra de tudo e ainda deixa eu mudar as telas do meu jeito. E o app é grátis.

Comenta AGENTE que eu te mando o link.

#inteligenciaartificial #agenteia #automacao #produtividade #appgratis
