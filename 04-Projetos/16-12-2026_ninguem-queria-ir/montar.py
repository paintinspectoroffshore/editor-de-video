# NINGUÉM QUERIA IR — paradoxo de Abilene. PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Traços finos novos em finos_27.ts.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: quatro caras de velório num carro rumo a uma placa de 80 km
x, y = q.cel(0, 0)
q.txt("*ninguém*\nqueria ir", 0, x, y - 520, tam=100, tema=True)
q.traco("carro_lotado", .25, x - 170, y - 10, 540, lw=3, tema=True)
q.traco("placa_abilene", p(0, "oitenta", d=-.1), x + 300, y - 20, 300, lw=3)
q.tag("~80 km, só de ida", p(0, "quilômetros", d=.1), x + 300, y + 170, tam=34)
q.car("NINGUÉM", p(0, "nenhuma", d=-.2), x + 350, y - 290, tam=44, rot=8)
q.car("80 KM", p(0, "oitenta", d=-.15), x - 330, y - 270, tam=40, rot=-7)
q.gif("021_reacao_olhar_serio_no_carro", p(0, "viajaram", d=-.1), x - 150, y + 330, 330, tema=True)
seta(p(0, "viajaram", d=.1), [[x + 110, y - 20], [x + 190, y - 40]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 alpendre, calorão, dominó, sogro solta a ideia
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Texas, *calorão*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("domino.jpg", t + .4, x - 230, y - 250, 420, rot=-2, tema=True)
q.imp("alpendre.jpg", p(1, "dominó", d=-.2), x + 250, y - 90, 380, rot=3)
q.traco("alpendre_domino", t + .9, x - 200, y + 250, 340, lw=3)
q.balao("bora jantar\nem Abilene?", p(1, "bora", d=-.05), x + 250, y + 310, tam=56, rabo="20%")
q.tag("o sogro, claro", p(1, "sogro", d=.1), x - 230, y - 20, tam=26)
seta(p(1, "soltar", d=.1), [[x + 70, y + 130], [x + 120, y + 220]])
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "dominó", d=-.3), 0, 1, 1.05, dy=100, d=4.0, e="lin")

# 2 por fora claro, por dentro socorro: genro grande; nuvem e balão entram junto com a palavra
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("por fora × por *dentro*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("genro_corpo", t + .4, x, y - 10, 860, lw=3, tema=True)
q.traco("nuvem_socorro", p(2, "socorro", d=-.15), x, y - 10, 860, lw=3)
q.txt("socorro", p(2, "socorro", d=-.05), x - 190, y - 235, tam=66, cor=R, solto=True)
q.traco("balao_claro", p(2, "claro", d=-.15), x + 250, y - 44, 420, lw=3)
q.txt("claro!", p(2, "claro", d=-.05), x + 250, y - 60, tam=90, cor=B, solto=True)
q.balao("ótima ideia!", p(2, "ótima", d=-.05), x - 280, y + 420, tam=52, rabo="20%")
q.tag("relato do autor, adaptado", p(2, "por", n=2, d=.1), x + 200, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "socorro", d=-.3), 0, 2, 1.05, dy=100, d=3.4, e="lin")

# 3 estrada, poeira, prato ruim, moídos: tudo grande e junto
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *conta*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("estrada.jpg", t + .35, x - 250, y - 120, 400, rot=-2, tema=True)
q.traco("estrada_poeira", t + .8, x + 250, y - 190, 500, lw=3)
q.traco("prato_ruim", p(3, "comida", d=-.1), x + 230, y + 250, 540, lw=3)
q.tag("4 horas, ida e volta", p(3, "Quatro", d=.1), x - 250, y + 190, tam=30)
q.gif("028_reacao_cantor_cansado", p(3, "moídos", d=-.1), x - 250, y + 400, 300)
seta(p(3, "poeira", d=.1), [[x - 20, y - 130], [x + 50, y - 150]])
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "comida", d=-.3), 1, 2, 1.05, dy=100, d=3.4, e="lin")

# 4 confissão em cascata: cada "não" derruba uma pessoa; sobra o sogro
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a *cascata*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("conf_sogra", p(4, "confessa", d=-.1), x - 340, y - 180, 340, lw=3, tema=True)
q.traco("conf_genro", p(4, "genro", d=-.1), x, y - 180, 340, lw=3)
q.traco("conf_filha", p(4, "filha", d=-.1), x + 340, y - 180, 340, lw=3)
q.traco("sogro_ideia", p(4, "Nem", d=-.1), x, y + 250, 440, lw=3, tema=True)
q.txt("a ideia era *dele*", p(4, "ideia", d=-.1), x - 300, y + 290, tam=44, cor=R)
q.gif("004_reacao_homem_maos_na_cabeca", p(4, "ideia", d=-.05), x + 300, y + 420, 300, tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "genro", d=-.3), 1, 1, 1.05, dy=100, d=3.6, e="lin")

# 5 nome do fenômeno, reunião de segunda: desenho entra com o título
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a reunião de *segunda*", t + .05, x, y - 560, tam=80, tema=True)
q.traco("reuniao_velorio", t + .3, x, y - 40, 760, lw=3, tema=True)
q.car("PARADOXO DE ABILENE", p(5, "paradoxo", d=-.2), x + 190, y - 410, tam=38, rot=-5)
q.tag("Harvey, 1974", t + .9, x + 250, y + 300, tam=28)
q.imp("reuniao.jpg", p(5, "reunião", d=-.15), x - 200, y + 430, 340, rot=2)
q.gif("027_reacao_casal_entediado", p(5, "segunda", d=-.1), x + 280, y + 450, 270, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "concorda", d=-.3), 1, 0, 1.05, dy=100, d=4.0, e="lin")

# 6 pergunta (revela) + 7 CTA: câmera contínua na revela (2 movimentos lentos)
tr = p(6, "Então", d=-.2)
q.revela(tr, "alguém quer *mesmo* ir?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
zr = q.z_rev * 1.22
q.C.append(dict(t=round(tr + 1.9, 3), d=3.6, x=quadro.W / 2 - 70, y=1350, z=round(zr, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 5.6, 3), d=3.6, x=quadro.W / 2 + 70, y=1900, z=round(zr, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "segue", d=-.1))
