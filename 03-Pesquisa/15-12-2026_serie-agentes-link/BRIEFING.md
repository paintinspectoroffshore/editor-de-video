# Série "Agentes → link na bio" (3 vídeos de 40 s) — briefing único

Pedido do dono (15/12/2026): 3 vídeos de ~40 s, temas diferentes sobre agentes de IA, **exatamente iguais ao vídeo 203** (`04-Projetos/15-12-2026_agentes-estagiario/`: copie o `montar.py` e o `ROTEIRO.md` dele como modelo: mesma estrutura de 8 falas, 6 células + `revela` + CTA, mesmos tamanhos, câmera, fio, carimbos, memes em cartão), mudando **só** as palavras, os desenhos, os memes e a trilha. **Gancho forte que leva ao link na bio** (cria uma curiosidade cuja resposta está no link; **sem pedir nada na abertura**, regra de 09/12/2026 vale). Gere vídeos excepcionais.

## Estrutura de falas (como no 203, ~140 palavras, `tempo: 1.34`, `duracaoMax: 44`)
1. Gancho com humor + curiosidade (resposta fica "no link da bio").
2. Analogia do dia a dia.
3. O que o agente faz nesse tema (recebe tarefa, decide, entrega).
4. **Dado com fonte real** (confira na fonte; fonte BR na tela; previsão/estimativa dita como tal).
5. Problema/pegadinha (agente precisa ser ensinado, ou o erro comum), humor.
6. **"Boa notícia: ninguém começa do zero. Existem 250 agentes prontos pra abrir e adaptar"** (mesma ideia do 203; reescreva as palavras para casar com o tema, mantendo "250" e "prontos").
7. Conclusão em pergunta com duas opções (vira o título da `revela`, como "chefe da equipe ou estagiário?").
8. CTA exato: **"Quer aprender a criar os seus? Vai no link da bio."** (sem o CTA fixo do Well Machado, como no 203).

## Regras
- **NÃO falar "X-GO"** nem mostrar nome/URL da loja na tela. Falar que a pessoa precisa **aprender a desenvolver e criar os próprios agentes/funcionários**. Sem preços. 250 agentes (a página lista 248; usar 250, pedido do dono).
- Tom: humor, didático, calmo. Não parecer propaganda: comece pensando/explicando e desenvolva.
- **Trilha diferente em cada vídeo e diferente da do 203** (`synthwave_sun-in-your-eyes.mp3`). Em `00-Sistema/03-Assets/07-Musica` só há essa e `hiphop_never-going-broke.mp3`; use o hip hop em um vídeo e traga trilha livre nova (agente `sonoplasta`, licença livre, registre em `TRILHA.md`) para os outros. Volume baixo como nos outros (`volumeTrilha .05`).
- **Imagens únicas por vídeo:** 6 desenhos finos NOVOS em `01-Ferramentas/27-Remotion/src/quadro/finos_N.ts` (próximo número livre; registrar em `tracos_finos.ts`, `npx tsc --noEmit`), 3 memes que ainda não foram usados (`memes.py listar`; sem texto em inglês embutido, o `montar.py` avisa), nada repetido de vídeos anteriores. Aviso `AVISO repetido` se corrige antes da prévia.
- **Voz (regra de 15/12/2026):** conta ElevenLabs **01** (padrão), voz Well clonada da gravação real, versão sem chiado: `XGO_VOZ_ID=FAxiPqQCIlZQejVFTD1d` (também em `00-Sistema/08-Segredos/vozes.json`, chave `well_real_ds`). `ELEVEN_CONTA` não definido = 01. Ajustes: `stability .6`, `similarity_boost .8`. O S ficou forte nos clones: após gerar `audio/narracao.wav`, aplicar `ffmpeg -af "deesser=i=0.9:m=0.7:f=0.5,equalizer=f=7000:t=q:w=1.2:g=-3"` (os tempos das palavras não mudam). Se o `entrega` regenerar a voz e perder o filtro, ponha o de-esser no pipeline (`produzir.py`, por env `XGO_DEESSER=1`) em vez de refazer à mão. Confira `voz.log`: a linha deve dizer motor eleven (nunca edge-tts); se disser edge, pare e avise.
- Fluxo: `padrao01.py novo <slug>` → ROTEIRO.md → `voz` (segundo plano) → desenhos + `montar.py` → `previa` (olhe só `_MOSAICO.jpg`, corrija avisos) → LEGENDA.md (≤600 caracteres, sem fontes, "Link na bio.", 3–5 hashtags) → `entrega` (segundo plano; envia ao Hermes em modo teste, **não publique**) → `eleven.py saldo` e informe o saldo da **conta 01**.
- Roteiro: o dono aprovou antecipadamente ("gere os vídeos"); não pare para pedir aprovação de roteiro/prévia. Mande o MP4 final com `SendUserFile`.
- Aviso de ritmo não segura o envio, mas tente evitar: carimbo/câmera nos trechos parados e gancho com energia.

## Temas (um por vídeo)
1. **Finanças / cobrança:** o dinheiro que você já vendeu e esquece de cobrar. Agente que lembra, cobra e concilia. Dado real de inadimplência/atraso de pagamento de pequenos negócios no Brasil (Serasa, SEBRAE ou similar; confira).
2. **Vendas / atendimento no WhatsApp:** lead que esfria em minutos. Agente que responde na hora, qualifica e agenda. Dado real sobre tempo de resposta x conversão ou uso de WhatsApp por empresas no Brasil (confira a fonte; estudo antigo = diga o ano).
3. **Tempo do dono / rotina:** tarefas repetitivas que comem o dia. Agente que organiza agenda, e-mail e relatórios. Dado real sobre tempo gasto em tarefas repetitivas/e-mail (McKinsey, Microsoft Work Trend ou similar; confira).

Slugs sugeridos: `agentes-cobranca`, `agentes-whatsapp`, `agentes-rotina`. Numeração de saída segue a fila de `06-Videos-Prontos`.
