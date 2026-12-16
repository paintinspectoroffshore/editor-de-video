# O cavalo que lia gente (efeito Clever Hans) — PADRÃO 01 + OBJETOS 3D (11/12/2026).
# Modelo: 04-Projetos/10-12-2026_psicologia-reversa-01/montar.py. Objetos 3D novos, cada um uma vez.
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


# 0 gancho: o cavalo que acertava contas e não sabia somar
x, y = q.cel(0, 0)
q.txt("o cavalo que\n*fazia contas*", 0, x, y - 575, tam=92, tema=True)
q.obj("cavalo", .2, x - 180, y - 80, 480, tema=True)
q.car("NÃO SABIA\nSOMAR", p(0, "somar", d=-.25), x + 280, y - 260, tam=46, rot=8)
q.gif("209_confuso_coala_fazendo_contas", p(0, "matemática", d=-.2), x + 250, y + 300, 290, base="gênio da matemática?", tema=True)
seta(p(0, "somar", d=.1), [[x + 230, y - 140], [x + 230, y + 0], [x + 240, y + 120]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 Berlim, 1904: o casco e os 13 especialistas
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Berlim, *1904*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("hans.jpg", t + .4, x - 230, y - 230, 420, rot=-2, tema=True)
q.tag("Hans e Wilhelm von Osten · domínio público", t + 1.0, x - 230, y - 50, tam=24)
q.obj("quadro_negro", p(1, "casco", d=-.3), x + 260, y - 220, 380, args={"txt": "2 + 3 = ?"})
q.txt("batia o *casco*\naté a resposta", p(1, "casco", d=0), x + 250, y + 20, tam=48)
q.num("13", p(1, "treze", d=-.15), x - 230, y + 200, tam=150, cor=R)
q.txt("especialistas", p(1, "especialistas", d=-.1), x - 230, y + 400, tam=48)
q.car("SEM TRUQUE", p(1, "truque", d=-.1), x + 250, y + 300, tam=52, rot=-6)
seta(p(1, "truque", d=.2), [[x - 90, y + 260], [x + 20, y + 290], [x + 90, y + 300]], cor=B)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "casco", d=-.2), 0, 1, 1.0, dy=90, d=3.0, e="lin")

# 2 a prova de Pfungst: 89% → 6%
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a prova de *Pfungst*", t + .05, x, y - 560, tam=86, tema=True)
q.obj("documento", t + .4, x - 250, y - 230, 360, tema=True)
q.tag("Oskar Pfungst, 1907 · relatório", t + 1.0, x - 250, y - 50, tam=26)
q.txt("escondeu quem\n*perguntava*", p(2, "escondeu", d=-.1), x + 250, y - 300, tam=50)
q.num("89%", p(2, "89%", d=-.15), x - 220, y + 170, tam=140, cor=B)
q.txt("vendo a pessoa", p(2, "89%", d=.1), x - 220, y + 360, tam=40)
q.num("6%", p(2, "6%", d=-.15), x + 250, y + 170, tam=140, cor=R)
q.txt("sem ver", p(2, "6%", d=.1), x + 250, y + 360, tam=40)
q.add("elipse", p(2, "6%", d=.25), x + 250, y + 230, rx=150, ry=95, cor=R, lw=5, d=.8)
seta(p(2, "6%", d=-.1), [[x - 60, y + 230], [x + 30, y + 240], [x + 110, y + 230]])
q.tag("89% (50 de 56) × 6% (2 de 35) · Pfungst, 1907", p(2, "caiu", d=.1), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "acerto", d=-.3), 0, 2, 1.0, dy=90, d=2.4, e="lin")

# 3 ele lia gente
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("ele lia *gente*", t + .05, x, y - 560, tam=96, tema=True)
q.obj("olho", t + .4, x - 240, y - 220, 380, tema=True)
q.txt("não lia\n*números*", p(3, "números", d=-.2), x + 250, y - 330, tam=56)
q.txt("quem perguntava\n*relaxava*", p(3, "relaxava", d=-.2), x + 240, y - 60, tam=50)
q.gif("014_reacao_moca_olhando_de_lado", p(3, "relaxava", d=-.1), x - 230, y + 280, 300, base="lendo você", tema=True)
q.txt("e ele *parava*", p(3, "parava", d=-.15), x + 250, y + 260, tam=58, cor=R)
seta(p(3, "parava", d=.1), [[x + 250, y + 30], [x + 260, y + 130], [x + 250, y + 220]], cor=B)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "relaxava", d=-.3), 1, 2, 1.0, dy=90, d=2.4, e="lin")

# 4 um Hans na IA (2019)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("um Hans na *IA*", t + .05, x, y - 560, tam=96, tema=True)
q.obj("chip", t + .4, x - 250, y - 250, 360, tema=True)
q.num("2019", t + .2, x + 260, y - 360, tam=96, cor=B)
q.txt("achava *cavalo*\npela marca ©", p(4, "marca", d=-.4), x + 250, y - 150, tam=50)
q.obj("carro", p(4, "cavalo", d=-.3), x - 230, y + 200, 360)
q.car("© = CAVALO?", p(4, "canto", d=-.1), x - 230, y + 420, tam=44, rot=-5)
q.gif("196_confuso_homem_sem_entender", p(4, "foto", d=-.4), x + 250, y + 260, 290, base="isso é um cavalo?", tema=True)
q.tag("Lapuschkin et al., Nature Communications, 2019", p(4, "cientistas", d=.2), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "reconhecia", d=-.3), 1, 1, 1.0, dy=90, d=2.4, e="lin")

# 5 pergunta + revela
tr = p(5, "IA", d=-.2)
q.revela(tr, "te entende ou *lê a sua cara*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
