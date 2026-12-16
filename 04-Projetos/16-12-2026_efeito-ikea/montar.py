# O EFEITO IKEA — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Universo: museu de obras tortas feitas em casa. Traços finos novos em finos_28.ts.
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


# 0 gancho: a estante torta como obra-prima de museu, grande; 6 itens nos 3 s; câmera recua devagar
x, y = q.cel(0, 0)
q.txt("ela é *torta*.\ne você *ama*", 0, x, y - 505, tam=88, tema=True)
q.traco("estante_museu", .25, x - 110, y + 95, 760, lw=3, tema=True)
q.imp("museu.jpg", .9, x + 385, y - 120, 260, rot=3, tema=True)
q.car("OBRA-PRIMA", p(0, "estante", d=-.1), x - 330, y + 480, tam=40, rot=-6)
q.traco("parafuso_inocente", p(0, "ama", d=-.1), x + 330, y + 110, 190, lw=3)
q.tag("o parafuso que sobrou", p(0, "ama", d=.2), x + 330, y + 290, tam=28)
q.gif("112_engracado_rato_sorrindo", p(0, "torta", d=-.1), x + 330, y + 450, 220)
seta(p(0, "trabalho", d=.1), [[x + 250, y + 180], [x + 190, y + 160]])
q.som(p(2, "vinte", d=-.1), E + "sting.wav", .1, dur=.6)
q.car("PROIBIDO TOCAR", p(0, "Você", n=2, d=-.05), x - 390, y - 150, tam=34, rot=-8)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-100, -170, 1.22), ate=(90, 60, .96))

# 1 laboratório: sapo amassado ao lado de guardanapo usado (ache a diferença)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *sapinho* de papel", t + .05, x, y - 560, tam=88, tema=True)
q.traco("sapo_amassado", t + .35, x - 235, y - 160, 570, lw=3, tema=True)
q.traco("guardanapo_usado", p(1, "guardanapo", d=-.1), x + 235, y - 160, 570, lw=3)
q.imp("guardanapo.jpg", p(1, "guardanapo", d=.15), x + 230, y + 290, 380, rot=-2)
q.txt("qual é *qual*?", p(1, "cara", d=-.1), x - 230, y + 190, tam=66, cor=R)
q.car("ACHE A DIFERENÇA", p(1, "cara", d=.2), x - 230, y + 370, tam=34, rot=-5)
q.tag("Norton, Mochon e Ariely, Harvard", t + .9, x + 120, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "dobrar", d=-.1), 0, 1, 1.05, dy=100, d=4.0, e="lin")

# 2 leilão: plaquinha de 5 centavos × plaquinha de 23
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("mesmo sapo, *outro preço*", t + .05, x, y - 560, tam=70, tema=True)
q.traco("placa_cinco", p(2, "cinco", d=-.2), x - 260, y - 160, 470, lw=3, tema=True)
q.txt("US$ 0,05", p(2, "cinco", d=-.05), x - 260, y - 140, tam=56, cor=B, solto=True)
q.tag("só olhou", p(2, "olhou", d=0), x - 260, y + 85, tam=30)
q.traco("placa_vinte_tres", p(2, "vinte", d=-.2), x + 215, y - 120, 600, lw=3, tema=True)
q.txt("US$ 0,23", p(2, "vinte", d=-.05), x + 215, y - 188, tam=78, cor=R, solto=True)
q.car("BARATINHO", p(2, "Quem", n=2, d=-.2), x - 250, y + 200, tam=34, rot=-6)
q.tag("dobrou o próprio sapo", p(2, "dobrou", d=0), x + 200, y + 200, tam=30)
q.tag("centavos de DÓLAR", p(2, "centavos", d=0), x - 40, y + 560, tam=30)
q.gif("180_surpresa_gato_boquiaberto", p(2, "próprio", d=-.1), x - 250, y + 400, 330, tema=True)
seta(p(2, "dobrou", d=.1), [[x - 120, y - 140], [x - 50, y - 150]])
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "centavos", d=-.2), 0, 2, 1.07, dy=100, d=4.6, e="lin")

# 3 vitrine de honra: especialista US$ 0,27; pai coruja babando no sapo torto
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("quase o *especialista*", t + .05, x, y - 560, tam=76, tema=True)
q.traco("coruja_pai", t + .4, x - 175, y - 80, 700, lw=3, tema=True)
q.txt("especialista\n*US$ 0,27*", p(3, "especialista", d=-.1), x + 310, y - 280, tam=52, solto=True)
q.txt("dobrou em casa\nUS$ 0,23", p(3, "preço", d=.1), x + 310, y - 60, tam=44, cor=B, solto=True)
q.car("QUASE EMPATE", p(3, "Quase", d=.5), x + 310, y + 110, tam=36, rot=6)
q.gif("114_engracado_macaco_apresentando_filhote", p(3, "coruja", d=-.1), x + 270, y + 400, 360, tema=True)
q.tag("Norton, Mochon e Ariely, Harvard", t + 1.0, x - 100, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "especialista", d=-.2), 1, 2, 1.05, dy=100, d=3.4, e="lin")

# 4 o nome do efeito: suor vira carinho vira preço
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("suor vira *carinho*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("abraco_estante", t + .4, x, y - 30, 820, lw=3, tema=True)
q.car("O EFEITO IKEA", p(4, "IKEA", d=-.1), x - 190, y + 390, tam=50, rot=-4)
q.tag("preço sobe", p(4, "preço", d=-.05), x + 300, y + 190, tam=32)
q.tag("a loja do móvel que você monta em casa", p(4, "loja", d=.1), x + 20, y + 520, tam=28)
seta(p(4, "suor", d=.1), [[x - 230, y - 250], [x - 150, y - 300]])
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "suor", d=-.1), 1, 1, 1.05, dy=100, d=3.6, e="lin")

# 5 a condição: terminar. Caixa pela metade, parafusos soltos
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("tem que *terminar*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("caixa_metade", t + .3, x - 140, y - 90, 700, lw=3, tema=True)
q.imp("caixas.jpg", p(5, "montagem", d=-.15), x + 340, y - 240, 330, rot=2)
q.gif("203_confuso_caranguejo_desorientado", p(5, "parou", d=-.1), x + 330, y + 90, 300)
q.txt("menos da *metade*", p(5, "metade", d=-.1), x - 130, y + 300, tam=64, cor=R)
q.tag("teste com caixas IKEA", p(5, "montagem", d=.1), x - 130, y + 470, tam=34)
seta(p(5, "meio", d=.1), [[x + 20, y + 170], [x + 60, y + 240]])
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "parou", d=-.3), 1, 0, 1.05, dy=100, d=4.0, e="lin")

# 6 pergunta (revela) + 7 CTA: câmera contínua na revela (2 movimentos lentos)
tr = p(6, "Então", d=-.2)
q.revela(tr, "boa ideia, ou só *trabalho*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
zr = q.z_rev * 1.22
q.C.append(dict(t=round(tr + 1.9, 3), d=3.6, x=quadro.W / 2 - 70, y=1350, z=round(zr, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 5.6, 3), d=3.6, x=quadro.W / 2 + 70, y=1900, z=round(zr, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "segue", d=-.1))
