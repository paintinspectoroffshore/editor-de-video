# 10/12/2026: padrão 01 novo (chega_seta=True), 30 s, 6 células. Paradoxo do avô.
# Rode da raiz:  python 04-Projetos/10-12-2026_paradoxo-avo/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_SUOR, M_CONF, M_PISCA = "244_e_suor_frio", "207_confuso_chefe_encarando", "026_reacao_moca_piscando"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("e se seu avô\n*não casasse*?", 0, x, y - 540, tam=92, tema=True)
q.foto("noivos", .3, x, y - 130, 760, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.add("xis", p(0, "impedisse", d=.1), x, y - 130, s=300, d=.7)
q.car("VOCÊ SOME?", p(0, "nasceria", d=-.1), x + 250, y + 120, tam=66, rot=7)
q.gif(M_SUOR, p(0, "nasceria", d=.2), x - 250, y + 340, 300, base="será?", tema=True)
q.traco("relogio", p(0, "voltasse", d=-.1), x + 300, y + 340, 170, lw=3)
seta(p(0, "avô", d=.2), [[x - 90, y + 250], [x + 10, y + 300], [x + 130, y + 330]], cor=B)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "impedisse"), E + "hit.wav", .14, dur=.5)

# 1 o galho: pai e você somem
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *galho* que\nvocê serra", t + .05, x, y - 520, tam=86, tema=True)
q.traco("pessoa", t + .5, x - 340, y - 160, 200, lw=3, cor=B)
q.traco("pessoa", p(1, "pai", d=-.25), x, y - 160, 200, lw=3, cor=B)
q.traco("pessoa", p(1, "você", d=-.2), x + 340, y - 160, 200, lw=3, cor=B)
q.txt("avô", t + .6, x - 340, y + 10, tam=44)
q.txt("pai", p(1, "pai", d=-.2), x, y + 10, tam=44)
q.txt("você", p(1, "você", d=-.15), x + 340, y + 10, tam=44)
seta(p(1, "pai", d=-.4), [[x - 240, y - 160], [x - 170, y - 160], [x - 110, y - 160]], cor=B)
q.add("xis", p(1, "nasce", d=.1), x, y - 160, s=200, d=.6)
q.add("xis", p(1, "você", d=.2), x + 340, y - 160, s=200, d=.6)
q.gif(M_CONF, p(1, "voltou", d=-.2), x - 260, y + 330, 290, base="quem voltou?", tema=True)
q.foto("relogio", p(1, "galho", d=-.3), x + 270, y + 320, 330, rot=3, tema=True)
q.som(p(1, "nasce", d=.1), E + "impact.wav", .14, dur=.6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=2.4, e="lin")

# 2 saída 1: Novikov, linha única
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("saída 1: *uma* linha", t + .05, x, y - 540, tam=88, tema=True)
q.foto("relogio", t + .5, x - 250, y - 220, 330, rot=-3, tema=True)
q.lin(p(2, "linha", d=-.2), [[x - 440, y + 60], [x + 450, y + 60]], cor=B, lw=6, d=1.0, seta=True)
q.txt("linha do tempo *única*", p(2, "única", d=-.1) if False else p(2, "linha", d=.2), x + 20, y + 140, tam=48)
q.car("NÃO MUDA", p(2, "errado", d=-.2), x + 260, y - 200, tam=64, rot=-6)
q.add("elipse", p(2, "história", d=-.2), x - 20, y + 60, rx=300, ry=90, cor=R, lw=5, d=.9)
q.txt("já era a\n*história*", p(2, "história", d=.1), x, y + 340, tam=62)
q.tag("Igor Novikov · princípio da autoconsistência", p(2, "Novikov", d=.3), x, y + 560, tam=26)
q.som(p(2, "errado", d=-.15), E + "hit.wav", .14, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "errado", d=-.5), 0, 2, 1.05, dy=90, d=2.0, e="lin")

# 3 saída 2: Deutsch, universos paralelos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("saída 2: *universos*", t + .05, x, y - 540, tam=88, tema=True)
q.traco("globo", t + .5, x - 280, y - 150, 300, lw=3, cor=B)
q.txt("o seu", p(3, "intacto", d=-.2), x - 280, y + 60, tam=48, cor=B)
q.traco("globo", p(3, "paralelos", d=-.2), x + 280, y - 150, 300, lw=3, cor=R)
q.txt("outro", p(3, "outro", d=-.1), x + 280, y + 60, tam=48)
seta(p(3, "muda", d=-.2), [[x - 120, y - 150], [x + 10, y - 190], [x + 120, y - 150]])
q.num("2 mundos", p(3, "paralelos", d=.2), x, y + 160, tam=70, cor=B)
q.gif(M_PISCA, p(3, "intacto", d=-.1), x, y + 410, 240, base="tudo certo!", tema=True)
q.tag("David Deutsch · 1991 · hipótese", p(3, "Deutsch", d=.3), x, y + 560, tam=26)
q.som(p(3, "muda", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "muda", d=-.5), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 passado hipótese, futuro real
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("passado: *hipótese*", t + .05, x, y - 540, tam=84, tema=True)
q.txt("futuro: *real*", p(4, "futuro", d=-.2), x, y - 380, tam=84, cor=B)
q.foto("krikalev", p(4, "Krikalev", d=-.3), x - 270, y - 40, 300, rot=-2, tema=True)
q.foto("iss", p(4, "órbita", d=-.5), x + 260, y - 120, 400, rot=2, tema=True)
q.num("803 dias", p(4, "oitocentos", d=-.1), x + 250, y + 20, tam=80, cor=B)
q.num("+0,02 s", p(4, "centésimos", d=-.5), x + 250, y + 210, tam=96, cor=R)
q.add("elipse", p(4, "centésimos", d=-.1), x + 250, y + 240, rx=240, ry=85, cor=R, lw=5, d=.9)
q.txt("viajou ao\n*futuro*", p(4, "segundo", d=-.9), x - 270, y + 330, tam=56)
q.tag("Sergei Krikalev · estação espacial Mir · relatividade", p(4, "Krikalev", d=.3), x, y + 560, tam=26)
seta(p(4, "órbita", d=.2), [[x - 40, y + 140], [x + 40, y + 220], [x + 90, y + 260]], cor=B)
q.som(p(4, "centésimos", d=-.5), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "oitocentos", d=-.4), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 conclusão = revela
tr = p(5, "futuro", d=-.5)
q.revela(tr, "futuro *já visitamos*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
