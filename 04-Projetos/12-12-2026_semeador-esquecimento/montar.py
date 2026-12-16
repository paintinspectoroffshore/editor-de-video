# O SEMEADOR E O ESQUECIMENTO — PADRÃO 01 (lote 5, vídeo 9). Imagem única: o SOLO.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
from PIL import Image
_imp = q.imp


def _foto(src, t, x, y, w, **k):  # foto com altura ≤ 400: não invade o título
    im = Image.open(os.path.join(q.F, src))
    _imp(src, t, x, y + 25, min(w, int(400 * im.width / im.height)), **k)


q.imp = _foto


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("por que você\n*esquece tudo*?", 0, x, y - 575, tam=86, tema=True)
q.obj("nuvem", .1, x - 230, y - 60, 280)
q.car("SUMIU", .5, x + 250, y - 300, tam=64, rot=-8)
q.traco("videochamada", .7, x + 270, y - 30, 220, lw=3, tema=True)
q.gif("199_confuso_menina_confusa", .9, x + 30, y + 330, 420, base="vi onde?", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.gif("203_confuso_caranguejo_desorientado", 1.7, x - 310, y + 250, 320, tema=True)
q.car("DE NOVO?", 2.4, x - 260, y + 470, tam=60, rot=8)
q.traco("orelha", 2.3, x + 340, y + 330, 200, lw=3)
q.som(1.9, E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mt 13
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *semeador*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("semeador.jpg", t + .35, x - 130, y - 190, 400, rot=-2, tema=True)
q.car("MATEUS 13", p(1, "semente", d=-.3), x + 280, y - 20, tam=46, rot=8)
q.tag("no caminho", p(1, "caminho", d=-.3), x - 260, y + 210, tam=46)
q.tag("nas pedras", p(1, "pedras", d=-.3), x + 30, y + 300, tam=46)
q.tag("nos espinhos", p(1, "espinhos", d=-.3), x + 230, y + 410, tam=46)
q.traco("solo_semente", p(1, "parte", d=-.2), x - 260, y + 390, 230, lw=3)
q.tag("Mateus 13:3-8 · Bíblia", p(1, "espinhos", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "parte", d=-.1), 0, 1, 1.06, dy=110, d=4.5, e="lin")

# 2 espinhos
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("os *espinhos*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("espinhos.jpg", t + .35, x - 60, y - 210, 600, rot=1, tema=True)
q.traco("botao_mudo", p(2, "preocupações", d=-.3), x - 320, y + 190, 200, lw=3)
q.tag("preocupações do mundo", p(2, "preocupações", d=-.1), x + 90, y + 170, tam=42)
q.car("SUFOCAM", p(2, "sufocam", d=-.3), x + 60, y + 330, tam=64, rot=-6)
q.gif("207_confuso_chefe_encarando", p(2, "palavra", d=-.3), x + 290, y + 420, 200)
q.tag("Mateus 13:22 · Bíblia", p(2, "palavra", d=0), x, y + 560, tam=24)
q.som(p(2, "sufocam", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "disse", d=-.1), 0, 2, 1.06, dy=100, d=3.5, e="lin")

# 3 Ebbinghaus
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *curva*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("ebbinghaus.jpg", t + .35, x - 180, y - 190, 380, rot=-1, tema=True)
q.num("1885", p(3, "mil", d=-.1), x + 230, y - 300, tam=100, cor=B, circ=p(3, "cientista", d=0))
seta(p(3, "memória", d=-.2), [[x + 60, y - 120], [x + 130, y + 10], [x + 220, y + 60], [x + 380, y + 80]], d=1.4)
q.traco("cronometro", p(3, "hora", d=-.3), x + 260, y + 220, 200, lw=3)
q.car("METADE SUMIU", p(3, "metade", d=-.2), x - 40, y + 390, tam=58, rot=-5)
q.tag("Ebbinghaus (1885), sílabas sem sentido · Murre, 2015", p(3, "sumido", d=0), x, y + 560, tam=22)
q.som(p(3, "metade", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "cientista", d=-.1), 1, 2, 1.06, dy=100, d=5.0, e="lin")

# 4 asfalto
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o *feed*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("rolando.jpg", t + .35, x - 80, y - 210, 600, rot=1, tema=True)
q.traco("passaro", p(4, "semente", d=-.2), x + 290, y + 150, 220, lw=3)
q.tag("entra", p(4, "entra", d=-.3), x - 250, y + 230, tam=54)
q.tag("e voa", p(4, "voa", d=-.3), x, y + 340, tam=54, risca=p(4, "voa", d=.2))
q.gif("171_inteligente_cerebro_carregando", p(4, "asfalto", d=-.2), x + 240, y + 450, 180)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "jogar", d=-.1), 1, 1, 1.06, dy=100, d=3.0, e="lin")

# 5 terra boa
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("*terra boa*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("broto.jpg", t + .3, x - 80, y - 200, 600, rot=-2, tema=True)
q.tag("1 · parar", p(5, "parar", d=-.3), x - 270, y + 190, tam=50)
q.tag("2 · anotar", p(5, "anotar", d=-.3), x - 40, y + 300, tam=50)
q.tag("3 · praticar", p(5, "praticar", d=-.3), x + 210, y + 410, tam=50)
q.traco("solo_semente", p(5, "coisa", d=-.3), x + 320, y + 160, 200, lw=3)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 desfecho (revela) + CTA
tr = p(6, "semente", d=-.4)
q.revela(tr, "não falta semente. *falta terra*", tam=100)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
