# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/04-12-2026_data-centers/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho: a nuvem é um galpão
x, y = q.cel(0, 0); t = 0
q.txt("a nuvem é um\n*galpão*", -2, x, y - 575, tam=94)
q.foto("nuvem", -1, x - 250, y - 250, 400, rot=-2)
q.car("NÃO", p(0, "nuvem", d=.1), x - 250, y - 250, tam=96, rot=-8)
q.imp("galpao.jpg", p(0, "galpão", d=-.3), x + 170, y + 20, 600, rot=2, leg="data center por dentro", tl=24)
q.gif("184_rindo_streamer_prendendo_riso", p(0, "barulhento", d=-.2), x - 300, y + 330, 320, topo="cadê a nuvem?", base="é um galpão")
q.txt("fundo do *mar*\ne o *espaço*", p(0, "mar", d=-.3), x + 250, y + 440, tam=58)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "barulhento", d=-.3), 0, 0, 1.0, dy=60, rot=.6)
# 1 o que é + 1,5% da luz
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("data center = *?*", t + .05, x, y - 560, tam=104, vel=30)
q.foto("servidor", t + .35, x - 280, y - 200, 340, rot=-3)
q.txt("milhares de\ncomputadores\n*ligados 24 h*", p(1, "milhares"), x + 230, y - 250, tam=58)
q.imp("p_iea.jpg", p(1, "2024", d=-.2), x - 230, y + 230, 440, rot=-2, leg="Olhar Digital, 04/2025", tl=24)
q.txt("*1,5%*\nda luz\ndo mundo", p(1, "gastaram"), x + 280, y + 200, tam=80)
q.tag("IEA · 415 TWh em 2024", p(1, "mundo"), x, y + 560, tam=30)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "2024", d=-.2), 0, 1, 1.0, dy=60, rot=-.6)
# 2 onde estão
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("onde *eles* moram", t + .05, x, y - 560, tam=100, vel=30)
q.imp("virginia.jpg", t + .35, x - 230, y - 250, 500, rot=-2, leg="Ashburn, Virgínia (EUA)", tl=24)
q.tag("maior polo do planeta", p(2, "polo"), x - 230, y - 20, tam=34, ima="#d9321f")
q.txt("Irlanda: *22%*\nda luz do país", p(2, "irlanda", d=-.1), x + 280, y - 300, tam=56)
q.tag("CSO 2024 · 23% em 2025", p(2, "energia"), x + 280, y - 160, tam=28, rot=2)
q.imp("saopaulo.jpg", p(2, "brasil", d=-.2), x + 220, y + 250, 460, rot=3, leg="São Paulo", tl=24)
q.txt("a maior parte\ndo *Brasil*", p(2, "paulo", d=-.2), x - 290, y + 250, tam=56)
q.tag("TeleGeography · CSO · DC Byte/JLL", p(2, "paulo"), x, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "brasil", d=-.2), 0, 2, 1.0, dy=60, rot=.6)
# 3 calor: Natick
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("inimigo: *calor*", t + .05, x, y - 560, tam=104, vel=30)
q.imp("p_natick.jpg", t + .35, x - 180, y - 190, 470, rot=-1.5, leg="Canaltech · Project Natick", tl=24)
q.num(864, p(3, "864", d=-.2), x + 300, y + 90, tam=120, cor=R, d=.3)
q.tag("servidores no mar · 2018", p(3, "servidores"), x + 280, y + 240, tam=32)
q.gif("195_rindo_jogador_fazendo_careta", p(3, "afundou", d=-.1), x - 280, y + 250, 330, topo="esfriar o PC", base="jogando no mar")
q.txt("falhas: *1/8*\nda terra", p(3, "oito", d=-.2), x + 280, y + 380, tam=58)
q.tag("estudo da própria Microsoft", p(3, "terra"), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "864", d=-.2), 1, 2, 1.0, dy=60, rot=-.5)
# 4 China submarina
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a *China* foi além", t + .05, x, y - 560, tam=104, vel=30)
q.imp("p_xangai.jpg", t + .35, x, y - 100, 420, rot=1.5, leg="Olhar Digital, 06/2026", tl=24)
q.txt("submarino *comercial*:\nHainan (2023) e Xangai (2025)", p(4, "submarino", d=-.2), x, y + 330, tam=50)
q.tag("Xangai: eólica offshore · alegação chinesa de 1º", p(4, "hainan"), x, y + 560, tam=28)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "submarino", d=-.2), 1, 1, 1.0, dy=60, rot=.5)
# 5 espaço: Starcloud
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("rumo ao *espaço*", t + .05, x, y - 560, tam=104, vel=30)
q.foto("satelite", t + .35, x - 280, y - 170, 320, rot=-4)
q.imp("p_starcloud.jpg", p(5, "starcloud", d=-.2), x + 210, y - 150, 520, rot=2, leg="Olhar Digital, 12/2025", tl=24)
q.foto("h100", p(5, "chip", d=-.1), x - 260, y + 200, 320, rot=3)
q.tag("chip Nvidia (ilustração)", p(5, "órbita"), x - 260, y + 360, tam=30)
q.balao("treinou lendo\nShakespeare", p(5, "treinou", d=-.1), x + 230, y + 300, tam=46, rabo="20%")
q.tag("relato da empresa · nov/2025", p(5, "cima"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "chip", d=-.2), 1, 0, 1.0, dy=60, rot=-.5)
# 6 Google 2027 e por que o espaço
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("Google: *2027*", t + .05, x, y - 560, tam=104, vel=30)
q.imp("p_google.jpg", t + .35, x - 190, y - 190, 440, rot=-2, leg="Teletime, 10/2026", tl=24)
q.tag("protótipo já em órbita", p(6, "testar"), x + 300, y - 340, tam=30, rot=3)
q.imp("sol.jpg", p(6, "sol", d=-.2), x - 300, y + 200, 300, rot=-3, leg="o Sol (NASA)", tl=24)
q.txt("sol *o dia todo*", p(6, "sol"), x + 200, y + 40, tam=54)
q.txt("frio *de graça*", p(6, "frio"), x + 200, y + 150, tam=54)
q.gif("025_reacao_olhar_de_reprovacao", p(6, "vizinho", d=-.2), x + 200, y + 390, 290, topo="vizinho", base="sem reclamar")
q.tag("argumento de Google e Starcloud, não provado em escala", p(6, "reclamando"), x, y + 560, tam=26)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "sol", d=-.3), 2, 0, 1.0, dy=60, rot=.5)
# 7 a pressa: Stargate
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("por que a *pressa*?", t + .05, x, y - 560, tam=100, vel=30)
q.foto("abilene", t + .35, x - 260, y - 230, 420, rot=-3)
q.tag("Sam Altman, OpenAI", t + .6, x - 260, y - 20, tam=30)
q.txt("mais data center\n= *IA mais forte*", p(7, "treina", d=-.1), x + 250, y - 250, tam=50)
q.num(500, p(7, "500", d=-.2), x, y + 140, pre="US$ ", suf=" bi", tam=140, cor=R, d=.3)
q.tag("Stargate · OpenAI, SoftBank e Oracle · jan/2025", p(7, "stargate"), x, y + 320, tam=30)
q.tag("compromisso, não gasto feito", p(7, "dólares"), x, y + 560, tam=30)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "stargate", d=-.2), 2, 1, 1.0, dy=60, rot=-.5)
# 8 EUA x China
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*EUA* x China", t + .05, x, y - 560, tam=104, vel=30)
q.txt("EUA: *~75%*", t + .35, x - 120, y - 330, tam=90)
q.lin(p(8, "força", d=-.2), [[x - 420, y - 180], [x + 260, y - 180]], cor=R, lw=50, d=.6)
q.txt("China: ~10%", p(8, "china", d=-.1), x - 160, y - 20, tam=70, cor=B)
q.lin(p(8, "china"), [[x - 420, y + 100], [x - 330, y + 100]], cor=G, lw=50, d=.3)
q.foto("h100", p(8, "chips", d=-.2), x + 250, y + 320, 300, rot=4)
q.car("BLOQUEADO", p(8, "melhores", d=-.1), x + 250, y + 320, tam=58, rot=-8)
q.tag("Epoch AI, 2026 · 72% desde 2022, 78% do novo", p(8, "força"), x, y + 560, tam=28)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "china", d=-.2), 2, 2, 1.0, dy=60, rot=.5)
# 9 nuclear
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("a conta da *luz*", t + .05, x, y - 560, tam=104, vel=30)
q.imp("tmi.jpg", t + .35, x - 170, y - 190, 460, rot=-1.5, leg="Three Mile Island (EUA)", tl=24)
q.txt("acidente\nem *1979*", p(9, "acidente", d=-.1), x + 300, y + 200, tam=60)
q.gif("135_medo_caveira_encarando", p(9, "famosa", d=-.2), x - 260, y + 310, 320, topo="religar", base="a usina do acidente")
q.tag("Microsoft, contrato de 20 anos · meta 2027 (CBS)", p(9, "island"), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(9, "famosa", d=-.2), 3, 2, 1.0, dy=60, rot=-.5)
# 10 a pergunta
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("quem manda no *céu*?", t + .05, x, y - 560, tam=96, vel=30)
q.foto("satelite", t + .35, x - 250, y - 150, 300, rot=5)
q.txt("IA nascida\nem *órbita*", p(10, "órbita", d=-.2), x + 250, y - 200, tam=62)
q.balao("ganha a corrida?", p(10, "corrida", d=-.3), x, y + 250, tam=72, rabo="50%")
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(10, "manda", d=-.1), 3, 1, 1.0, dy=60, rot=.5)
# 11 revelação + CTA
q.revela(q.ini[11] - .1, "quem manda no *céu*?", tam=240)
q.salvar(cta=p(11, "segue", d=-.1))
