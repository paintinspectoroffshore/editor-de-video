# Gorila invisível: padrão 01 (chega_seta=True), 30 s, 6 células.
# Rode da raiz:  python 04-Projetos/10-12-2026_gorila-invisivel/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_GORILA, M_HA, M_GRITO, M_BOCA = "167_inteligente_gorila_pensando", "198_confuso_cachorro_com_interrogacao", "003_reacao_homem_gritando", "176_surpresa_maos_na_boca"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("o *gorila*\ninvisível", 0, x, y - 565, tam=96, tema=True)
q.foto("gorila", .3, x - 230, y - 90, 360, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("NÃO VIU?", .8, x + 270, y - 230, tam=58, rot=8)
q.num("46%", p(0, "Metade", d=.05), x + 270, y + 20, tam=120, cor=R)
q.add("elipse", p(0, "Metade", d=.3), x + 270, y + 50, rx=190, ry=95, cor=R, lw=5, d=.8)
q.txt("não\nviram", p(0, "pessoas", d=.1), x + 270, y + 230, tam=56)
q.gif(M_GORILA, p(0, "inteiro", d=-.5), x - 230, y + 400, 280, base="cadê ele?", tema=True)
seta(p(0, "gorila", d=.3), [[x + 160, y + 330], [x + 40, y + 410], [x - 30, y + 430]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "Metade"), E + "hit.wav", .14, dur=.5)

# 1 experimento: contar passes
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("conte os *passes*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("quadra", t + .5, x - 250, y - 190, 360, rot=-2, tema=True)
q.num("1999", p(1, "psicólogos", d=-.1), x + 260, y - 330, tam=100, cor=B)
q.txt("Simons e\n*Chabris*", p(1, "Simons", d=-.1), x + 260, y - 130, tam=54)
q.add("elipse", p(1, "branco", d=.0), x - 250, y - 190, rx=250, ry=240, cor=R, lw=5, d=.9)
q.txt("time de *branco*", p(1, "branco", d=-.1), x - 250, y + 140, tam=52)
q.car("GORILA: 9 s", p(1, "passes", d=.2), x + 260, y + 130, tam=44, rot=-6)
q.traco("pessoa", p(1, "pediram", d=-.2), x + 260, y + 360, 190, lw=3)
seta(p(1, "pediram", d=-.1), [[x + 160, y + 130], [x + 100, y + 220], [x + 100, y + 290]], cor=B)
q.tag("Simons e Chabris, 1999 · 46% não viram o gorila", p(1, "Simons", d=.3), x, y + 560, tam=26)
q.som(p(1, "passes", d=.1), E + "hit.wav", .14, dur=.5)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 cegueira por desatenção
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("cegueira por\n*desatenção*", t + .05, x, y - 555, tam=84, tema=True)
q.traco("cerebro", t + .4, x - 230, y - 120, 330, lw=3, tema=True)
q.txt("*foco* na bola", p(2, "bola", d=-.3), x + 270, y - 300, tam=52)
q.add("xis", p(2, "apaga", d=-.1), x + 270, y - 90, s=190, d=.7)
q.txt("o resto\n*some*", p(2, "resto", d=-.1), x + 270, y + 120, tam=56)
q.car("OLHA MAS\nNÃO VÊ", p(2, "cegueira", d=.1), x - 230, y + 200, tam=46, rot=-5)
q.gif(M_HA, p(2, "resto", d=.1), x + 270, y + 380, 270, base="hã?", tema=True)
seta(p(2, "foca", d=-.2), [[x - 90, y - 220], [x + 40, y - 290], [x + 120, y - 300]], cor=B)
q.som(p(2, "cegueira", d=-.05), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "cegueira", d=-.3), 0, 2, 1.05, dy=90, d=1.6, e="lin")

# 3 radiologistas
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("médicos também\nnão *viram*", t + .05, x, y - 555, tam=78, tema=True)
q.foto("tomografia", t + .5, x - 130, y - 150, 480, rot=2, tema=True)
q.num("83%", p(3, "radiologistas", d=-.3), x + 310, y + 90, tam=130, cor=R)
q.add("elipse", p(3, "radiologistas", d=.2), x + 310, y + 120, rx=190, ry=95, cor=R, lw=5, d=.9)
q.txt("20 de 24 médicos", p(3, "tomografia", d=-.6), x - 130, y + 140, tam=44)
q.gif(M_GRITO, p(3, "tomografia", d=-.1), x - 190, y + 380, 280, base="tinha gorila!", tema=True)
q.tag("Drew, Vo e Wolfe, 2013 · Psychological Science", p(3, "2013", d=.2), x, y + 560, tam=26)
seta(p(3, "tomografia", d=.1), [[x - 10, y + 230], [x + 90, y + 280], [x + 180, y + 220]])
q.som(p(3, "radiologistas", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "tomografia", d=-.4), 1, 2, 1.0, dy=90, d=1.6, e="lin")

# 4 testemunha e celular
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("jura que *viu*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("testemunha", t + .5, x - 290, y - 140, 250, rot=-3, tema=True)
q.foto("celular", p(4, "celular", d=-.5), x + 220, y - 250, 400, rot=3, tema=True)
q.txt("viu *tudo*", p(4, "jura", d=.3), x - 290, y + 130, tam=50)
q.add("xis", p(4, "erra", d=-.1), x - 290, y - 140, s=240, d=.7)
q.tag("Hyman, 2010 · celular: só 25% viram", p(4, "celular", d=.3), x + 220, y - 60, tam=26)
q.car("SEM VER", p(4, "rua", d=.0), x + 250, y + 80, tam=56, rot=-7)
q.gif(M_BOCA, p(4, "olha", d=-.1), x + 230, y + 340, 260)
q.txt("olha e\n*não vê*", p(4, "ver", d=-.1), x - 260, y + 360, tam=56)
seta(p(4, "erra", d=-.2), [[x - 200, y + 180], [x - 110, y + 260], [x - 100, y + 300]])
q.som(p(4, "erra", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "celular", d=-.4), 1, 1, 1.0, dy=90, d=1.6, e="lin")

# 5 conclusão = revela
tr = p(5, "procura", d=-.5)
q.revela(tr, "o cérebro só vê\no que *procura*", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
