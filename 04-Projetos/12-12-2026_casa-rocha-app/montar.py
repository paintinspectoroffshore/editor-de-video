# A CASA NA ROCHA × O APP — PADRÃO 01 (lote 5, vídeo 10). Imagem única: a CASA.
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
q.txt("sua vida\n*num app*?", 0, x, y - 575, tam=96, tema=True)
q.obj("predio", .1, x - 230, y - 60, 280)
q.car("NA AREIA", .5, x + 250, y - 300, tam=56, rot=-8)
q.traco("casa_na_rocha", .7, x + 260, y - 30, 250, lw=3, tema=True)
q.gif("156_dor_senhor_e_casa_pegando_fogo", .9, x + 30, y + 330, 430, base="tá tudo bem", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.car("CUIDADO", 1.9, x - 290, y + 330, tam=60, rot=10)
q.traco("temporal", 2.3, x + 340, y + 330, 200, lw=3)
q.som(1.9, E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mt 7
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("na *rocha*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("casa_rocha.jpg", t + .35, x - 90, y - 200, 600, rot=-2, tema=True)
q.car("MATEUS 7:24", p(1, "ouve", d=-.2), x + 270, y - 10, tam=44, rot=8)
q.tag("ouve e pratica", p(1, "pratica", d=-.3), x - 200, y + 220, tam=50)
q.traco("casa_na_rocha", p(1, "constrói", d=-.2), x + 300, y + 220, 230, lw=3)
q.car("A CASA FICA", p(1, "fica", d=-.4), x - 40, y + 390, tam=56, rot=-5)
q.tag("Mateus 7:24-27 · Bíblia", p(1, "fica", d=0), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "quem", d=-.1), 0, 1, 1.06, dy=110, d=4.5, e="lin")

# 2 Google aposentou
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o *Google*\naposentou", t + .05, x, y - 555, tam=92, tema=True)
q.imp("google_sede.jpg", t + .35, x - 60, y - 160, 370, rot=1, tema=True)
q.num("290+", p(2, "duzentos", d=-.3), x - 220, y + 170, tam=140, cor=R, circ=p(2, "produtos", d=0))
q.traco("lapide", p(2, "produtos", d=-.2), x + 300, y + 150, 200, lw=3)
q.car("MUDANÇA!", p(2, "mudar", d=-.5), x + 60, y + 370, tam=56, rot=-5)
q.tag("Cemitério do Google, lista pública · Tecnoblog", p(2, "mudar", d=0), x, y + 560, tam=24)
q.som(p(2, "duzentos", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "aposentou", d=-.1), 0, 2, 1.06, dy=100, d=4.5, e="lin")

# 3 a IA erra
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a IA *erra*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("bbc.jpg", t + .35, x + 60, y - 210, 600, rot=-1, tema=True)
q.traco("jornal", p(3, "estudo", d=-.2), x - 310, y + 190, 220, lw=3)
q.num("45%", p(3, "metade", d=-.4), x + 90, y + 190, tam=160, cor=R, circ=p(3, "notícias", d=0))
q.tag("problema importante", p(3, "problema", d=-.3), x + 40, y + 390, tam=40)
q.gif("232_trabalho_erros_aconteceram", p(3, "importante", d=-.2), x - 290, y + 430, 190)
q.tag("União Europeia de Radiodifusão e BBC, 2025", p(3, "importante", d=0), x, y + 560, tam=24)
q.som(p(3, "metade", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "estudo", d=-.1), 1, 2, 1.06, dy=100, d=5.0, e="lin")

# 4 muda, fecha, engana
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("é *areia*", t + .05, x, y - 560, tam=110, tema=True)
q.imp("castelo_areia.jpg", t + .3, x - 60, y - 200, 600, rot=1, tema=True)
q.tag("muda", p(4, "muda", d=-.3), x - 260, y + 210, tam=54)
q.tag("fecha", p(4, "fecha", d=-.3), x, y + 310, tam=54)
q.tag("se engana", p(4, "engana", d=-.4), x + 240, y + 410, tam=54)
q.traco("porta_fechada", t + .9, x + 320, y + 150, 190, lw=3)
q.cam(t, 1, 1, 1.0, dy=-60, d=2.0, e="lin")

# 5 a rocha
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a *rocha*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("rocha.jpg", t + .3, x - 80, y - 200, 600, rot=-2, tema=True)
q.tag("o que você sabe fazer", p(5, "sabe", d=-.3), x - 120, y + 220, tam=46)
q.tag("quem você é", p(5, "quem", d=-.2), x + 130, y + 350, tam=54)
q.traco("alicerce", p(5, "fazer", d=-.2), x + 320, y + 150, 200, lw=3)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.5, e="lin")

# 6 desfecho (revela) + CTA
tr = p(6, "tecnologia", d=-.4)
q.revela(tr, "telhado, *nunca fundação*", tam=112)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
for _t, _txt, _r, _c, _dx, _dy in [(6.6, "SEM AREIA", 0, 1, 250, 100), (11.2, "APAGOU", 0, 2, 270, 60), (26.8, "SUA BASE", 1, 0, -200, 470)]:
    q.car(_txt, _t, q.cel(_r, _c)[0] + _dx, q.cel(_r, _c)[1] + _dy, tam=72, rot=-8)
    q.som(_t + .05, E + "impact.wav", .12, dur=.5)
q.salvar(cta=p(7, "nome", d=-.1))
