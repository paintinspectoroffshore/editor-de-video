estilo: Observacao
serie: ALERTA MPOX
perfil: @well.free
voz: well
estilovoz: apresentador
tempo: 1.3
duracaoMax: 140
destaques: mpox, alerta, 420, cinco, 5, vacina, sintomas, lesões, calma, @well.free, controlado
pronuncia: mpox=empóx; PrEP=prép; CD4=cê dê quatro; clado Ib=clado i bê; OMS=ó ême ésse; HIV=agá i vê

1. Atenção! Se você mora no estado do Rio de Janeiro, ou em Rio das Ostras, você precisa assistir a esse vídeo.
→ carimbo texto="ALERTA · MPOX" cor="#D7263D" y=700 em=@Atenção corpo=84 | etiqueta texto="Rio de Janeiro · Rio das Ostras" y=1020 em=@Rio
⚙ fundo={"video":"stock/yt12.mp4","escuro":0.5} transicao=preto

2. O estado do Rio já tem mais de quatrocentos casos confirmados de mpox em dois mil e vinte e seis, e uma morte. O Brasil passa de mil casos.
→ numero valor=420 prefixo="+" rotulo="casos confirmados no RJ" fonte="SES-RJ, via Eco Notícias RJ · 20/11/2026" y=640 em=@quatrocentos | recorte img="recortes/r04-cnn1099.jpg" fonte="CNN Brasil · 15/11/2026" w=900 y=1100 rot=-1.5 em=@Brasil
⚙ fundo={"video":"stock/4401.mp4","escuro":0.6}

3. E Rio das Ostras entra nesse mapa. São cinco casos confirmados este ano: três em maio e dois confirmados em dezesseis de novembro.
→ recorte img="recortes/r01-prefeitura.jpg" fonte="Prefeitura de Rio das Ostras · 19/11/2026" w=940 y=520 rot=1.5 em=0 | numero valor=5 rotulo="casos confirmados em 2026" fonte="Prefeitura de Rio das Ostras" y=1030 em=@cinco
⚙ fundo={"video":"stock/yt05.mp4","escuro":0.72,"desfoque":9}

4. O boletim da prefeitura mostra: dois mil e vinte e dois, um caso confirmado. Dois mil e vinte e três, vinte e quatro, vinte e cinco, nenhum. E dois mil e vinte e seis, cinco confirmados. Seis notificações, uma descartada.
→ grafico modo=colunas titulo="Casos por ano · Rio das Ostras" sub="primeiros sintomas" itens=[{"rotulo":"2022","a":1,"b":1,"em":"@vinte"},{"rotulo":"2023","a":0,"b":4,"em":"@Dois"},{"rotulo":"2024","a":0,"b":3,"em":"@vinte"},{"rotulo":"2025","a":0,"b":2,"em":"@vinte"},{"rotulo":"2026","a":5,"b":1,"destaque":true,"em":"@seis"}] legA="confirmados" legB="descartados" fonte="Boletim Epidemiológico 17/2026 · e-SUS SINAN · dados de 16/11/2026" y=760 w=960 h=760 em=0
⚙ fundo=mural-vazio

5. Os cinco confirmados são adultos entre vinte e quarenta e nove anos, todos homens. Quatro se declaram pardos e um, preto.
→ grafico modo=barras titulo="Confirmados por faixa etária" sufixo="" itens=[{"rotulo":"20 a 24","valor":1,"em":"@vinte"},{"rotulo":"30 a 34","valor":2,"destaque":true,"em":"@homens"},{"rotulo":"35 a 39","valor":1,"em":"@Quatro"},{"rotulo":"45 a 49","valor":1,"em":"@Quatro"}] fonte="Boletim Epidemiológico 17/2026 · N=5" y=700 w=940 em=0
⚙ fundo=mural-vazio

6. Na região, Niterói tem vinte e seis casos, São Gonçalo vinte e dois e Maricá dois. Campos dos Goytacazes confirmou um. Cabo Frio atendeu um paciente de outra cidade.
→ grafico modo=barras titulo="Casos confirmados na região" itens=[{"rotulo":"Niterói","valor":26,"em":"@Niterói"},{"rotulo":"São Gonçalo","valor":22,"em":"@São"},{"rotulo":"Maricá","valor":2,"em":"@Maricá"},{"rotulo":"Campos","valor":1,"em":"@Campos"},{"rotulo":"Cabo Frio *","valor":1,"em":"@Cabo"}] nota="* paciente de outra cidade" fonte="SES-RJ via Eco Notícias RJ · Folha dos Lagos · 19–20/11/2026" y=700 w=940 em=0
⚙ fundo={"video":"stock/yt02.mp4","escuro":0.65}

7. Mas o que é o mpox? É uma doença causada por um vírus da família dos poxvírus, parente da varíola. Um tipo, o clado Ib, já foi encontrado em amostras no Brasil, segundo a Fiocruz.
→ virus modo=particulas rotulos=[{"t":"envelope","em":"@família","lado":"dir"},{"t":"núcleo com DNA","em":"@parente","lado":"esq"},{"t":"túbulos","em":"@clado","lado":"dir"}] kicker="ESQUEMA · MODELO ILUSTRATIVO, FORMA APROXIMADA" y=820 em=0 | recorte img="recortes/r05-cnnvariante.jpg" fonte="CNN Brasil · 13/11/2026" w=640 x=300 y=1500 rot=-2 em=@Fiocruz
⚙ fundo=preto legenda=base

8. Como ele se espalha? Por contato direto com as lesões ou fluidos de quem está infectado. Por objetos, como toalha e roupa de cama. E em contato próximo e prolongado, por secreções respiratórias.
→ virus modo=contagio rotulos=[{"t":"contato direto com lesões","em":"@contato"},{"t":"toalha · roupa de cama","em":"@objetos"},{"t":"contato próximo e prolongado","em":"@próximo"}] kicker="ESQUEMA · ROTAS DE TRANSMISSÃO (Min. Saúde)" y=800 em=0
⚙ fundo=preto

9. No corpo, são de três a dezesseis dias sem sintoma. Depois vêm febre, dor no corpo e ínguas. Aí aparece uma mancha, que vira elevação, depois bolha com líquido, e por fim crosta. Só para de transmitir quando cicatriza. A maioria melhora em duas a quatro semanas.
→ virus modo=corpo rotulos=[{"t":"dia 0 · contato","em":0},{"t":"incubação · 3 a 16 dias","em":"@três"},{"t":"febre · dor · ínguas","em":"@febre"},{"t":"mancha","em":"@mancha"},{"t":"elevação","em":"@elevação"},{"t":"bolha com líquido","em":"@bolha"},{"t":"crosta · cicatriza","em":"@crosta"}] kicker="ESQUEMA · FASES DA LESÃO (Min. Saúde)" y=780 em=0
⚙ fundo=preto

10. Para se proteger: evite contato direto com quem tem suspeita ou confirmação. Não divida toalha, roupa ou lençol. Lave as mãos e limpe as superfícies. Com sintomas, procure uma unidade de saúde.
→ lista titulo="como se proteger" itens=[{"t":"evitar contato direto","em":"@evite"},{"t":"não dividir toalha e roupa","em":"@divida"},{"t":"lavar as mãos","em":"@Lave"},{"t":"sintomas: ir à unidade de saúde","em":"@sintomas"}] y=700 w=900
⚙ fundo={"video":"stock/33096.mp4","escuro":0.55}

11. E a vacina? O SUS não vacina em massa. A prioridade é para pessoas com HIV e CD4 abaixo de cem, e para quem teve contato de risco, entre dezoito e quarenta e nove anos. Rio das Ostras aplica a vacina nesse grupo prioritário e aguarda o estado liberar para outros.
→ lista titulo="vacina mpox · 2 doses" itens=[{"t":"HIV com CD4 abaixo de 100","em":"@HIV"},{"t":"contato de risco · 18 a 49 anos","em":"@contato"},{"t":"Rio das Ostras: grupo prioritário","em":"@Rio"}] y=640 w=900 | etiqueta texto="fonte: Prefeitura de Rio das Ostras · 19/11/2026" y=1130 em=@aplica
⚙ fundo={"video":"stock/32072.mp4","escuro":0.55}

12. Calma. Não é motivo de pânico. A OMS aponta letalidade de zero vírgula cinco por cento nos casos confirmados de julho. No Brasil, uma morte em mais de mil casos, de uma pessoa com imunidade baixa. Em Rio das Ostras, a situação segue pequena e acompanhada de perto. Informação é a melhor proteção.
→ numero valor=0.5 sufixo="%" casas=1 rotulo="letalidade · casos de julho/2026" fonte="OMS, relatório de situação nº 69 · 14/09/2026" y=680 em=@zero | carimbo texto="SOB VIGILÂNCIA" cor="verde" y=1130 em=@Calma
⚙ fundo={"video":"stock/11850.mp4","escuro":0.65}

13. Os tempos estão estranhos. Para se manter informado, segue o @well.free.
→ seguir nome="Well Machado" perfil="@well.free" posts="22" seguidores="13 mil" seguindo="592" bio="dados antes da emoção" titulo="ALERTA MPOX · ENCERRADO" selo="VOCÊ CHEGOU CEDO ✓" em=0
⚙ fundo=preto
