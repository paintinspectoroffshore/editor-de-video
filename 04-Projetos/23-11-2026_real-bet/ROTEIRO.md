estilo: Observacao
serie: OBSERVAÇÃO Nº 01
perfil: @well.free
voz: well
estilovoz: apresentador
tempo: 1.2
duracaoMax: 130
destaques: bets, Tigrinho, 62, 22, risco, sistema, probabilidade, odd, lucro, eu quero

1. O governo federal proibiu as bets no Brasil, dias antes da eleição. E o brasileiro perdeu 62 bilhões de reais nelas em um ano.
→ recorte img="recortes/01-agencia-gov-bets-proibidas.jpg" fonte="Agência Gov · 25/09/2026" w=940 y=470 rot=-2 em=0 | numero valor=62.5 prefixo="R$ " sufixo=" bi" casas=1 rotulo="perdidos pelas famílias em 2025" fonte="Comsefaz · Agência Brasil · estimativa" y=1010 em=@62
⚙ fundo={"video":"stock/17398.mp4","escuro":0.55}

2. Tem quem diga que o governo acertou. Tem quem diga que errou feio. Mas a história é maior do que isso.
→ postit texto="acertou?" x=290 y=520 rot=-4 em=@acertou | postit texto="errou feio?" x=790 y=720 rot=5 em=@errou | etiqueta texto="a história é maior" y=1150 em=@maior
⚙ fundo={"video":"stock/46820.mp4","escuro":0.6}

3. Milhões de brasileiros perdem dinheiro todo dia: no Tigrinho, nos cassinos online e nas bets esportivas.
→ lista titulo="onde o dinheiro some" itens=[{"t":"Tigrinho","em":"@Tigrinho"},{"t":"Cassino online","em":"@cassinos"},{"t":"Bets esportivas","em":"@bets"}] y=820
⚙ fundo={"video":"stock/49370.mp4","escuro":0.55}

4. A bet esportiva é um pouco diferente. Ela tem probabilidade, estatística, dado. Mas isso não prova que seja ética, nem eficiente, nem correta.
→ etiqueta texto="probabilidade · estatística · dado" y=700 em=@probabilidade | carimbo texto="DADO ≠ ÉTICA" cor="#D7263D" y=1000 em=@Mas
⚙ fundo={"video":"stock/12234.mp4","escuro":0.55}

5. Observe comigo. Em 2023, a Operação Penalidade Máxima mostrou jogadores pagos para forçar cartão, expulsão e pênalti. Três condenados, com penas de até 22 anos.
→ etiqueta texto="Operação Penalidade Máxima · MP-GO" y=560 em=@Observe | numero valor=22 sufixo=" anos" rotulo="pena de até" fonte="Jornal Opção · ago/2025" y=980 em=@22
⚙ fundo={"video":"stock/47687.mp4","escuro":0.6}

6. E o caso do Bruno Henrique, do Flamengo: um cartão amarelo suspeito julgado no STJD. Doze jogos de suspensão. No recurso, só multa de 100 mil reais.
→ recorte img="recortes/06-dgabc-bruno-henrique-multa.jpg" fonte="Diário do Grande ABC · 13/11/2025" w=980 y=520 rot=1.5 em=0 | lista titulo="STJD" itens=[{"t":"set/2025: 12 jogos","em":"@Doze"},{"t":"nov/2025: multa R$ 100 mil","em":"@multa"}] y=1000 w=860
⚙ fundo={"video":"stock/736.mp4","escuro":0.6}

7. A medida provisória ainda precisa ser votada no Congresso. Mas o apostador continua exposto.
→ recorte img="recortes/08-focus-mp-prorrogada-60-dias.jpg" fonte="Focus Gaming News" w=940 y=560 rot=-1.5 em=0 | etiqueta texto="MP 1.394 · ainda sem votação" y=1000 em=@votada
⚙ fundo={"video":"stock/38480.mp4","escuro":0.6}

8. Só que o brasileiro ama futebol. O time no fim de semana, a final, a resenha com os amigos, aquela fezinha.
→ postit texto="a fezinha com os amigos" x=760 y=640 rot=-4 em=@fezinha
⚙ fundo={"videos":["stock/9585.mp4","stock/44599.mp4"],"troca":2.6,"escuro":0.35} legenda=base

9. A gente não está mandando ninguém apostar. O risco é real, e é pior para quem não tem informação.
→ carimbo texto="NÃO É CONVITE" cor="#D7263D" y=620 em=@ninguém | postit texto="o risco é real" x=300 y=980 rot=4 em=@risco
⚙ fundo=mesa

10. Agora pensa: e se, antes de cada jogo, você tivesse um sistema quantitativo para medir o risco?
→ mascote pose=pensando y=860 em=0 | postit texto="e se…?" x=800 y=360 rot=5 em=@e | etiqueta texto="sistema quantitativo" y=1230 em=@sistema
⚙ fundo=mesa

11. É esse sistema que eu quero te mostrar. Ele calcula a probabilidade de cada resultado, em mais de 150 mercados.
→ monitor src="app/03_previsao.mp4" y=600 w=980 em=0 rotulo="previsão ao vivo" | numero valor=150 prefixo="+" rotulo="mercados por jogo" fonte="documentação do sistema" y=1120 em=@150
⚙ fundo=mesa

12. Compara a odd justa com a odd da casa e mostra se existe valor ou não.
→ monitor src="app/09_comparador_odds.mp4" y=600 w=980 em=0 rotulo="comparador de odds" | etiqueta texto="odd justa × odd da casa" y=1120 em=@odd
⚙ fundo=mesa

13. Estatísticas dos últimos jogos, confronto direto, escalações, árbitro e jogo ao vivo, tudo na mesma tela.
→ monitor src="app/04_numeros_confronto.mp4" y=600 w=980 em=0 rotulo="estatísticas do jogo" | etiqueta texto="jogos · confronto · escalações" y=1120 em=@últimos
⚙ fundo=mesa

14. Ele só mostra tendência com acerto real validado no histórico.
→ monitor src="app/07_tendencias.mp4" y=600 w=980 em=0 rotulo="tendências validadas" | carimbo texto="VALIDADO NO HISTÓRICO" cor="verde" y=1120 em=@validado
⚙ fundo=mesa

15. E derruba mito: apostar contra o time cansado? Os dados mostram que dá errado.
→ monitor src="app/08_estrategias_banca.mp4" y=600 w=980 em=0 rotulo="mitos testados" | numero valor=-11 sufixo=" p.p." rotulo="apostar contra o time cansado" fonte="validação histórica do sistema · 365 dias" y=1010 corpo=170 em=@cansado
⚙ fundo=mesa

16. Tem gestão de banca, com limite por aposta e stop-loss, para você ver o risco antes de decidir.
→ monitor src="app/08_estrategias_banca.mp4" inicio=4.5 y=600 w=980 em=0 rotulo="gestão de banca" | etiqueta texto="limite por aposta · stop-loss" y=1120 em=@limite
⚙ fundo=mesa

17. Para quem não sabe analisar, ele organiza. Para quem já tem experiência, é uma segunda opinião com número.
→ monitor src="app/01_visao_geral.mp4" y=600 w=980 em=0 rotulo="visão geral" | postit texto="quem não sabe analisar" x=300 y=1120 rot=-4 em=@organiza | postit texto="quem já tem experiência" x=790 y=1220 rot=4 em=@experiência
⚙ fundo=mesa

18. E nenhum sistema garante lucro. Este aqui mostra o risco, não promete ganho.
→ carimbo texto="SEM GARANTIA DE LUCRO" cor="#D7263D" y=780 em=@garante | etiqueta texto="+18 · jogue com responsabilidade" y=1100 em=@risco
⚙ fundo=mesa

19. O custo é baixíssimo e está ao alcance de qualquer um. Roda direto no seu computador ou por assinatura.
→ mascote pose=celular y=860 em=0 | etiqueta texto="no seu computador · ou por assinatura" y=1180 em=@computador
⚙ fundo=mesa

20. Quer conhecer? Comenta "eu quero" aqui embaixo e eu te mando os detalhes.
→ etiqueta texto="comenta: eu quero" y=900 em=@Comenta cursor=true
⚙ fundo=preto

21. E segue o @well.free. Observação Nº 01 encerrada.
→ seguir nome="Well Machado" perfil="@well.free" posts="22" seguidores="13 mil" seguindo="592" bio="dados antes da emoção" titulo="OBSERVAÇÃO Nº 01 · ENCERRADA" selo="VOCÊ CHEGOU CEDO ✓" em=0
⚙ fundo=preto
