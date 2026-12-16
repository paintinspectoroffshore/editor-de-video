# 10/12/2026: padrão 01 (chega_seta) · Perdoar setenta vezes sete.
# Rode da raiz:  python 04-Projetos/10-12-2026_perdoar-setenta-vezes-sete/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_PACIENCIA, M_CONTA, M_ENJOO = "034_desenho_senhor_de_olhos_fechados", "170_inteligente_calculos_200_qi", "246_emoji_enjoado"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("perdoar\n*sete vezes*?", 0, x, y - 520, tam=90, tema=True)
q.foto("pedro", .3, x - 230, y - 30, 420, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.num("7×", .5, x + 270, y - 160, tam=140, cor=B)
q.car("SÓ SETE?", .9, x - 100, y + 150, tam=46, rot=-8)
q.add("xis", p(0, "muito", d=-.5), x + 270, y - 130, s=200, d=.7)
q.car("70×7", p(0, "setenta", d=-.15), x + 270, y + 110, tam=96, rot=-7)
q.gif(M_PACIENCIA, p(0, "achou", d=-.35), x - 230, y + 400, 300, base="paciência", tema=True)
seta(p(0, "Jesus", d=.1), [[x + 260, y - 40], [x + 250, y + 30], [x + 240, y + 70]], cor=B)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "setenta", d=-.1), E + "hit.wav", .14, dur=.5)

# 1 sem contar
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("sem *contar*", t + .05, x, y - 560, tam=104, tema=True)
q.num("70 × 7", t + .45, x - 250, y - 250, tam=120, cor=R, tema=True)
q.tag("490? 77? sem contar", p(1, "grego", d=.3), x - 250, y - 60, tam=30)
q.traco("calendario", p(1, "contar", d=-.4), x + 260, y - 220, 230, lw=3)
q.add("xis", p(1, "contar", d=.1), x + 260, y - 220, s=220, d=.7)
q.gif(M_CONTA, p(1, "contar", d=-.2), x - 250, y + 230, 230)
q.txt("perdão *sem contador*", p(1, "contador", d=-.25), x + 240, y + 270, tam=46)
q.add("elipse", p(1, "contador", d=.25), x + 240, y + 300, rx=250, ry=90, cor=R, lw=5, d=.9)
seta(p(1, "contador", d=-.5), [[x - 100, y + 240], [x + 20, y + 270], [x + 100, y + 280]], cor=B)
q.tag("Mateus 18:22 · grego hebdomekontakis hepta (Blue Letter Bible)", p(1, "grego", d=.5), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.8, 0, 1, 1.0, dx=30, dy=90, d=2.0, e="lin")

# 2 o que perdoar não é
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("perdoar *não é*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("servo", t + .5, x - 230, y - 110, 430, rot=-3, tema=True)
q.txt("esquecer", p(2, "esquecer", d=-.3), x + 280, y - 360, tam=58)
q.add("xis", p(2, "esquecer", d=.15), x + 280, y - 360, s=170, d=.6)
q.txt("aceitar abuso", p(2, "abuso", d=-.5), x + 280, y - 190, tam=54)
q.add("xis", p(2, "abuso", d=.1), x + 280, y - 190, s=170, d=.6)
q.traco("cadeado", p(2, "soltar", d=-.3), x - 230, y + 270, 190, lw=3)
q.txt("soltar a *dívida*", p(2, "soltar", d=-.15), x + 270, y + 110, tam=58)
q.ok(p(2, "dívida", d=.1), x + 270, y + 190)
q.car("LIVRE", p(2, "dívida", d=.3), x + 270, y + 340, tam=52, rot=6)
seta(p(2, "soltar", d=-.4), [[x - 130, y + 270], [x + 30, y + 220], [x + 110, y + 180]], cor=B)
q.tag("Mt 18:23-35 · Claude Vignon · APA e Greater Good (Berkeley)", p(2, "abuso", d=.6), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "soltar", d=-.4), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 veneno
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("rancor é *veneno*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("veneno", t + .5, x - 260, y - 120, 290, rot=-3, tema=True)
q.car("VENENO", p(3, "veneno", d=-.1), x + 270, y - 300, tam=60, rot=7)
q.txt("você *bebe*", p(3, "tomar", d=-.1), x + 260, y - 110, tam=56)
q.txt("o outro\n*morre*?", p(3, "morrer", d=-.3), x + 260, y + 60, tam=56)
q.add("xis", p(3, "morrer", d=.3), x + 260, y + 90, s=230, d=.7)
q.gif(M_ENJOO, p(3, "ditado", d=-.5), x - 260, y + 330, 260, tema=True)
q.txt("diz o *ditado*", p(3, "ditado", d=-.1), x + 260, y + 330, tam=50)
seta(p(3, "esperando", d=-.2), [[x - 150, y + 60], [x - 20, y + 20], [x + 110, y + 30]])
q.som(p(3, "veneno", d=-.05), E + "impact.wav", .14, dur=.6)
q.tag("ditado de autor desconhecido (Quote Investigator)", p(3, "ditado", d=.5), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "esperando", d=-.4), 1, 2, 1.0, dy=90, d=1.6, e="lin")

# 4 estudo
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o corpo *sente*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("pressao", t + .5, x - 250, y - 200, 400, rot=-2, tema=True)
q.num("71 pessoas", p(4, "estudo", d=-.1), x + 270, y - 330, tam=70, cor=R)
q.tag("Witvliet, Ludwig e Vander Laan · Psychological Science, 2001", p(4, "estudo", d=.4), x, y + 560, tam=24)
q.txt("remoer mágoa:\ncoração e pressão *sobem*", p(4, "remoer", d=-.1), x + 250, y - 60, tam=40)
q.add("elipse", p(4, "pressão", d=.15), x + 250, y - 40, rx=285, ry=110, cor=R, lw=5, d=.9)
q.txt("imaginar perdão:\n*acalma*", p(4, "Imaginar", d=-.1), x - 250, y + 230, tam=50, cor=B)
q.ok(p(4, "acalmou", d=-.1), x + 180, y + 290)
q.txt("estudo de laboratório,\nefeito imediato", p(4, "acalmou", d=.2), x + 260, y + 280, tam=34)
seta(p(4, "Imaginar", d=-.3), [[x + 270, y + 70], [x + 150, y + 150], [x - 20, y + 220]], cor=B)
q.car("SOBE!", p(4, "acelerou", d=-.1), x - 260, y + 80, tam=50, rot=-6)
q.gif("142_medo_sapo_roendo_unhas", p(4, "coração", d=-.2), x + 280, y + 440, 190)
q.som(p(4, "pressão", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "Imaginar", d=-.4), 1, 1, 1.0, dy=90, d=1.6, e="lin")

# 5 conclusão = revela
tr = p(5, "destranca", d=-.5)
q.revela(tr, "perdoar *destranca*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
