# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/04-12-2026_btc-documentario/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho: o milhão do Satoshi
x, y = q.cel(0, 0); t = 0
q.txt("a carteira que\n*ninguém abre*", -2, x, y - 575, tam=94)
q.foto("satoshi", -1, x - 170, y + 60, 540, rot=-2)
q.tag("busto de Satoshi, Budapeste", .25, x - 150, y + 380, tam=30, rot=-1)
q.txt("~1,1 *milhão*\nde BTC", p(0, "milhão", d=-.3), x + 270, y - 360, tam=58)
q.tag("estimativa", p(0, "bitcoins"), x + 270, y - 220, tam=28, rot=2)
q.imp("genese.jpg", p(0, "2009"), x + 330, y + 100, 250, rot=4, leg="1º bloco: 03/01/2009", tl=24)
q.car("PARADOS", p(0, "parados", d=-.1), x - 170, y + 250, tam=84, rot=-7)
q.foto("quantico", p(0, "máquina", d=-.2), x + 300, y + 440, 220, rot=-5)
q.balao("ainda não existe", p(0, "existe", d=-.1), x - 10, y + 500, tam=50, rabo="85%")
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "máquina", d=-.3), 0, 0, 1.0, dy=60, rot=.6)
# 1 minerar = sorteio
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("minerar = *sorteio*", t + .05, x, y - 560, tam=104, vel=30)
q.imp("mineradora.jpg", t + .35, x - 80, y - 170, 660, rot=-1.5, leg="fazenda de mineração", tl=26)
q.foto("asic", p(1, "máquinas"), x + 320, y + 140, 330, rot=4)
q.tag("máquina mineradora", p(1, "máquinas", d=.3), x + 300, y + 330, tam=34)
q.balao("chuta, chuta, chuta…", p(1, "chutam"), x - 220, y + 140, tam=52, rabo="70%")
q.txt("00000000000000000*0a3f9c…*", p(1, "zeros", d=-.4), x - 80, y + 400, tam=54, cor=B, vel=40)
q.tag("o código premiado começa com zeros", p(1, "zeros", d=.2), x - 80, y + 490, tam=32)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "chutam", d=-.2), 0, 1, 1.0, dy=60, rot=-.6)
# 2 o prêmio e a torradeira
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*3,125 BTC* por bloco", t + .05, x, y - 560, tam=84, vel=30)
q.foto("moeda", t + .35, x - 300, y - 290, 290, rot=-5)
q.tag("desde abr/2024 · CoinGecko", t + .6, x - 270, y - 120, tam=28)
q.foto("torradeira", p(2, "torradeira", d=-.2), x + 250, y - 230, 380, rot=3)
q.tag("minerador caseiro", p(2, "caseiro"), x + 250, y - 50, tam=44, ima="#d9321f")
q.gif("179_surpresa_que_chocante", p(2, "ganhou"), x - 260, y + 270, 360, topo="a torradeira", base="ganhou o bloco")
q.num(190, p(2, "190", d=-.2), x + 220, y + 170, pre="US$ ", suf=" mil", tam=96, cor=R, d=.3)
q.txt("chance: 1 em 1.650 por ano", p(2, "dólares"), x + 220, y + 320, tam=38)
q.tag("The Block, 23/11/2026", p(2, "dólares"), x, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "novembro", d=-.2), 0, 2, 1.0, dy=60, rot=.6)
# 3 por que vale: 21 milhões
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("por que *vale*?", t + .05, x, y - 560, tam=110, vel=36)
q.imp("p_istoe.jpg", t + .35, x + 220, y - 300, 480, rot=3, leg="IstoÉ Dinheiro, 30/11/2026", tl=24)
q.num(21, p(3, "21", d=-.2), x - 290, y - 300, suf=" mi", tam=160, cor=R, d=.3)
q.txt("e nunca mais", p(3, "existir"), x - 290, y - 150, tam=52)
q.lin(p(3, "20", d=-.2), [[x - 420, y + 150], [x + 420, y + 150]], cor=G, lw=46, d=.3)
q.lin(p(3, "20"), [[x - 420, y + 150], [x + 385, y + 150]], cor=R, lw=46, d=1.0)
q.txt("~20,12 mi já saíram (95,8%)", p(3, "saíram", d=-.3), x, y + 270, tam=60, cor=B)
q.tag("blockchain.info, 04/12/2026", p(3, "saíram"), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "21", d=.2), 1, 2, 1.0, dy=60, rot=-.5)
# 4 as pizzas
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("2010: *2 pizzas*", t + .05, x, y - 560, tam=104, vel=30)
q.foto("pizza", t + .35, x - 260, y - 150, 430, rot=-3)
q.txt("10.000 BTC", p(4, "mil", d=-.2), x + 250, y - 330, tam=86, cor=R)
q.txt("pagos em\n2 pizzas", p(4, "pizzas"), x + 250, y - 190, tam=54)
q.txt("hoje ≈ *US$ 593 mi*", p(4, "593", d=-.2), x + 200, y + 40, tam=72)
q.gif("015_reacao_bico_de_chateada", p(4, "hoje", d=.3), x + 250, y + 330, 340, topo="2 pizzas", base="593 milhões")
q.tag("CoinDesk · cálculo a US$ 59 mil", p(4, "dólares"), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "hoje", d=-.2), 1, 1, 1.0, dy=60, rot=.5)
# 5 o cofre: 256 bits
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o *cofre*", t + .05, x, y - 560, tam=110, vel=30)
q.imp("cofre.jpg", t + .35, x - 330, y - 200, 300, rot=-2)
q.txt("chave de\n*256 bits*", p(5, "256", d=-.2), x + 190, y - 330, tam=80)
q.txt("115.792.089.237.316.195.423.570.985.\n008.687.907.853.269.984.665.640.564.\n039.457.584.007.913.129.639.936", p(5, "número"), x + 60, y + 70, tam=38, cor=G, vel=90)
q.num(78, p(5, "78", d=-.2), x + 170, y + 280, suf=" dígitos", tam=100, cor=R, d=.3)
q.car("IMPOSSÍVEL", p(5, "impossível", d=-.15), x - 200, y + 450, tam=72, rot=-6)
q.tag("2^256 combinações · cálculo", p(5, "chutar"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "número", d=-.2), 1, 0, 1.0, dy=60, rot=-.5)
# 6 e a IA?
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("e a *IA*?", t + .05, x, y - 560, tam=110, vel=30)
q.gif("051_robo_filme_exmachina_mascaras", t + .35, x - 230, y - 160, 400, topo="IA procurando", base="padrão no aleatório")
q.car("NÃO QUEBRA", p(6, "quebra", d=-.15), x + 250, y - 300, tam=66, rot=6)
q.txt("ela acha\n*padrão*", p(6, "acha"), x + 270, y - 60, tam=74)
q.txt("número aleatório =\n*sem padrão*", p(6, "aleatório", d=-.2), x, y + 260, tam=72)
q.tag("avaliação de especialistas, não estudo", p(6, "padrão"), x, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "aleatório", d=-.3), 2, 0, 1.0, dy=60, rot=.5)
# 7 o perigo quântico
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o perigo: *quântico*", t + .05, x, y - 560, tam=90, vel=30)
q.foto("quantico", t + .35, x - 330, y - 270, 290, rot=-4)
q.tag("chip quântico (IBM)", t + .6, x - 300, y - 90, tam=30)
q.imp("p_infomoney.jpg", p(7, "março", d=-.2), x + 170, y - 290, 600, rot=2, leg="InfoMoney/Reuters, 08/07/2026", tl=24)
q.txt("precisa: < *500 mil* qubits", p(7, "500", d=-.2), x, y + 100, tam=70)
q.txt("maior hoje: ~1.200", p(7, "maior", d=-.1), x, y + 240, tam=70, cor=B)
q.balao("falta muito", p(7, "uns", d=.4), x + 260, y + 390, tam=50, rabo="20%")
q.tag("Google Quantum AI, 31/03/2026 · conta teórica", p(7, "google"), x, y + 560, tam=30)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "500", d=-.3), 2, 1, 1.0, dy=60, rot=-.5)
# 8 25 a 35% expostos + Satoshi
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*25 a 35%* expostos", t + .05, x, y - 560, tam=100, vel=30)
q.imp("p_blocktrends.jpg", t + .35, x - 120, y - 230, 580, rot=-2, leg="Blocktrends, 06/05/2026", tl=24)
q.tag("estimativas", p(8, "estimativas"), x + 330, y - 70, tam=44, ima="#d9321f")
q.txt("chave pública\n*à mostra*", p(8, "chave", d=-.1), x - 250, y + 20, tam=60)
q.gif("012_reacao_rosto_em_preto_e_branco", p(8, "adivinha", d=-.1), x - 260, y + 330, 330, topo="adivinha", base="de quem é")
q.foto("satoshi", p(8, "satoshi", d=-.5), x + 260, y + 240, 340, rot=3)
q.tag("~1,1 mi BTC", p(8, "satoshi"), x + 260, y + 470, tam=44)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "incluindo", d=-.2), 2, 2, 1.0, dy=60, rot=.5)
# 9 trocar o cofre
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("trocar o *cofre*", t + .05, x, y - 560, tam=104, vel=30)
q.imp("p_bip.jpg", t + .35, x, y - 190, 600, rot=-1.5, leg="Blocktrends, 26/04/2026", tl=24)
q.txt("BIP-360: esconde a chave", p(9, "proposta", d=.2), x, y + 170, tam=58, cor=B)
q.txt("moeda de quem *sumiu*:\nninguém mexe", p(9, "ninguém", d=-.2), x, y + 340, tam=64)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(9, "problema", d=-.2), 3, 2, 1.0, dy=60, rot=-.5)
# 10 a pergunta
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("abre ou *congela*?", t + .05, x, y - 560, tam=104, vel=30)
q.foto("moeda", t + .35, x - 280, y - 230, 300, rot=-6)
q.txt("vs", p(10, "chegar"), x, y - 230, tam=110, cor=R)
q.foto("quantico", p(10, "quântico", d=-.1), x + 280, y - 230, 280, rot=5)
q.txt("o milhão do *Satoshi*", p(10, "milhão", d=-.1), x, y + 60, tam=72)
q.balao("você congelaria?", p(10, "congelaria", d=-.2), x, y + 300, tam=74, rabo="50%")
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(10, "ou", d=-.1), 3, 1, 1.0, dy=60, rot=.5)
# 11 revelação + CTA
q.revela(q.ini[11] - .1, "*abre* ou *congela*?", tam=250)
q.salvar(cta=p(11, "segue", d=-.1))
