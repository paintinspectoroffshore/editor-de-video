# Padrão 01 (DNA do vídeo 01) · A civilização invisível.
# Rode da raiz:  python 04-Projetos/09-12-2026_civilizacao-invisivel/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950  # 9 células; a conclusão é a revela
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_ET, M_SUSP, M_CONF, M_ESPERA = "227_trabalho_alien_na_obra", "200_confuso_mulher_desconfiada_de_perto", "204_confuso_confusao_visivel", "016_reacao_homem_encarando_fundo_azul"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("o que a gente\n*não vê*", 0, x, y - 520, tam=84, tema=True)
q.foto("galaxia", .3, x - 130, y - 90, 560, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.balao("tá vendo?", .45, x + 290, y - 250)
q.car("INVISÍVEL", .7, x + 280, y - 40, tam=54, rot=8)
q.gif(M_ET, p(0, "tecnologia", d=-.3), x - 250, y + 330, 300, base="ET ligou?", tema=True)
seta(p(0, "enxergar", d=-.35), [[x - 100, y + 250], [x + 60, y + 280], [x + 170, y + 300]])
q.txt("tecnologia\n*invisível*", p(0, "enxergar", d=-.2), x + 270, y + 330, tam=56)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "avançada"), E + "hit.wav", .14, dur=.5)

# 1 formiga e a internet
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a *formiga*", t + .05, x, y - 560, tam=112, tema=True)
q.foto("formiga", t + .35, x - 230, y - 180, 330, rot=-6, tema=True)
q.traco("globo", p(1, "internet", d=-.35), x + 260, y - 250, 200, lw=3)
q.txt("*internet*", p(1, "internet", d=-.1), x + 260, y - 90, tam=50)
seta(p(1, "passa", d=-.3), [[x + 200, y - 70], [x + 60, y + 60], [x - 100, y + 130]], cor=B, lw=3)
q.txt("nem\n*sonha*", p(1, "sonha", d=-.2), x - 230, y + 280, tam=70)
q.add("xis", p(1, "nem", d=.1), x - 230, y - 180, s=1.0 and 120)
q.car("NÓS?", p(1, "sonha", d=.2), x + 250, y + 230, tam=54, rot=6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 rádio há cem anos
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("procurando com *rádio*", t + .05, x, y - 560, tam=80, tema=True)
q.foto("radio", t + .35, x - 220, y - 180, 380, rot=-2, tema=True)
q.num("+100 anos", p(2, "cem", d=-.15), x + 240, y - 280, tam=88, cor=R)
q.add("elipse", p(2, "cem", d=.1), x + 240, y - 230, rx=290, ry=100, cor=R, lw=5, d=.4)
q.foto("antena", p(2, "anos", d=-.3), x - 20, y + 260, 450, rot=2, tema=True)
q.txt("só isso", p(2, "pouco", d=-.1), x + 250, y + 90, tam=48, cor=B)
q.tag("rádio e TV existem há pouco mais de 100 anos", p(2, "rádio"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "anos", d=-.4), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 sinais: 100 anos-luz numa galáxia de 100 mil
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("um *sussurro*", t + .05, x, y - 560, tam=108, tema=True)
q.foto("estadio", t + .35, x - 150, y - 160, 560, rot=-2, tema=True)
q.num("100 anos-luz", p(3, "sinais", d=-.1), x + 20, y + 130, tam=70, cor=R)
q.num("100 mil", p(3, "galáxia", d=-.15), x + 20, y + 270, tam=70, cor=B)
q.add("elipse", p(3, "sussurro", d=-.1), x - 150, y - 90, rx=120, ry=60, cor=R, lw=5, d=.4)
q.txt("estádio\n*lotado*", p(3, "lotado", d=-.2), x + 330, y - 180, tam=46)
q.tag("NASA/SETI · galáxia ~100 mil anos-luz de largura", p(3, "galáxia"), x, y + 560, tam=26)
q.car("PEQUENO DEMAIS", p(3, "lotado", d=.3), x + 280, y + 40, tam=40, rot=-6)
q.som(p(3, "sussurro", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "sussurro", d=-.4), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 quanto mais avançado, mais silencioso
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("mais avançado,\nmais *quieto*", t + .05, x, y - 520, tam=80, tema=True)
q.foto("fibra", t + .35, x - 230, y - 110, 250, rot=-3, tema=True)
q.add("xis", p(4, "antena", d=.1), x + 250, y - 200, s=130)
q.txt("antena", p(4, "antena", d=-.2), x + 250, y - 200, tam=48)
seta(p(4, "cabo", d=-.3), [[x + 200, y - 120], [x + 60, y - 40], [x - 20, y + 20]], cor=B, lw=3)
q.car("SILÊNCIO", p(4, "silencioso", d=-.1), x + 260, y + 120, tam=52, rot=-7)
q.txt("nosso barulho\n*está sumindo*", p(4, "sumindo", d=-.3), x - 100, y + 330, tam=54)
q.gif(M_CONF, p(4, "sumindo", d=-.5), x + 280, y + 330, 220, tema=False)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "silencioso", d=-.4), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 Kardashev
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("escala de *Kardashev*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("kardashev", t + .35, x - 250, y - 120, 290, rot=-3, tema=True)
q.num("1964", p(5, "1964", d=-.15), x + 250, y - 360, tam=110, cor=R)
q.add("elipse", p(5, "1964", d=.1), x + 250, y - 310, rx=210, ry=90, cor=R, lw=5, d=.4)
for k in range(3):
    q.txt(["tipo I", "tipo II", "tipo III"][k], p(5, "energia", d=-.15) + k * .25, x + 250, y - 170 + k * 110, tam=50, cor=B)
q.txt("nós: *< tipo I*", p(5, "tipo", d=.2), x - 100, y + 300, tam=56)
q.tag("Nikolai Kardashev, 1964 · escala por energia usada", p(5, "energia"), x, y + 560, tam=26)
q.car("TIPO 0,7", p(5, "tipo", d=.45), x + 270, y + 250, tam=40, rot=6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "energia", d=-.4), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 Dyson e a estrela que piscou
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("esfera de *Dyson*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("dyson", t + .35, x - 150, y - 170, 500, rot=-2, tema=True)
q.num("2015", p(6, "2015", d=-.15), x + 300, y - 330, tam=90, cor=R)
q.car("ALIENS?!", p(6, "alienígenas", d=-.1), x + 290, y - 150, tam=48, rot=8)
q.gif(M_SUSP, p(6, "poeira", d=-.4), x - 270, y + 330, 300, base="era poeira", tema=True)
q.add("xis", p(6, "poeira", d=.1), x + 290, y - 150, s=110)
q.txt("era\n*poeira*", p(6, "poeira", d=-.1), x + 250, y + 300, tam=64)
q.tag("Freeman Dyson, 1960 · Tabby 2015: explicação mais aceita = poeira", p(6, "estrela"), x, y + 560, tam=24)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "poeira", d=-.5), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 Fermi: cadê todo mundo?
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o paradoxo de *Fermi*", t + .05, x, y - 560, tam=86, tema=True)
q.foto("fermi", t + .35, x - 250, y - 160, 300, rot=-3, tema=True)
q.gif(M_CONF, p(7, "cadê", d=-.3), x + 260, y - 130, 320, base="cadê todo mundo?", tema=True)
q.num("1950", p(7, "paradoxo", d=.0), x + 260, y + 130, tam=80, cor=R)
seta(p(7, "galáxia", d=-.3), [[x - 120, y + 120], [x - 10, y + 220], [x + 90, y + 280]])
q.txt("tanta galáxia", p(7, "galáxia", d=-.1), x - 120, y + 320, tam=52)
q.car("SEM RESPOSTA", p(7, "todo", d=-.1), x + 270, y + 330, tam=40, rot=-6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "cadê", d=-.4), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 hipóteses
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("3 *hipóteses*", t + .05, x, y - 560, tam=108, tema=True)
q.foto("telescopio", t + .35, x - 100, y - 160, 480, rot=2, tema=True)
q.txt("1 · estão *longe*", p(8, "longe", d=-.1), x - 20, y + 130, tam=50)
q.txt("2 · estão *quietos*", p(8, "quietos", d=-.1), x - 20, y + 245, tam=50)
q.txt("3 · não sabemos *olhar*", p(8, "olhar", d=-.1), x - 20, y + 360, tam=50)
q.car("SEM RESPOSTA", p(8, "ciência", d=-.1), x + 250, y - 330, tam=44, rot=7)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "olhar", d=-.5), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 conclusão = revela
tr = p(9, "silêncio", d=-.2)
q.revela(tr, "rádio na estação *errada*?", tam=140)
x, y = q.cel(1, 1)
q.gif(M_ESPERA, tr + 1.4, x, y, 280, fio=False)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(10, "segue", d=-.1))
