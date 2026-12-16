# SÓ PENSAR POSITIVO — PADRÃO 01 (lote 5, vídeo 6). Imagem única: o GRÃO DE MOSTARDA que se planta.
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
q.txt("só *pensar*\npositivo?", 0, x, y - 575, tam=92, tema=True)
q.obj("cerebro", .1, x - 230, y - 60, 280)
q.car("CUIDADO", .5, x + 250, y - 300, tam=58, rot=-8)
q.traco("escada", .7, x + 260, y - 30, 230, lw=3, tema=True)
q.gif("171_inteligente_cerebro_carregando", 1.2, x + 30, y + 330, 300, base="manifestando...", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.car("SERÁ?", 1.9, x - 290, y + 330, tam=60, rot=10)
q.traco("foguete", 2.3, x + 340, y + 330, 200, lw=3)
q.som(1.9, E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mt 17:20
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("um grão de\n*mostarda*", t + .05, x, y - 555, tam=92, tema=True)
q.imp("mostarda.jpg", t + .35, x - 90, y - 140, 540, rot=-2, tema=True)
q.car("MATEUS 17:20", p(1, "fé", d=-.2), x + 270, y - 10, tam=44, rot=8)
q.tag("não se imagina", p(1, "imagina", d=-.3), x - 200, y + 200, tam=44, risca=p(1, "imagina", d=.2))
q.tag("se planta", p(1, "planta", d=-.3), x + 150, y + 300, tam=54)
q.traco("muda", p(1, "planta", d=-.2), x + 340, y + 130, 200, lw=3)
q.tag("Mateus 17:20 · Bíblia", p(1, "planta", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "fé", d=-.1), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 Oettingen
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ela *testou*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("sonhando.jpg", t + .35, x - 60, y - 220, 600, rot=1, tema=True)
q.car("NOVA YORK", p(2, "Universidade", d=-.2), x + 260, y - 20, tam=44, rot=7)
q.traco("balanca_justica", p(2, "sucesso", d=-.2), x - 320, y + 160, 220, lw=3)
q.car("SÓ SONHANDO", p(2, "fantasiava", d=-.3), x - 60, y + 10, tam=60, rot=-7)
q.som(p(2, "fantasiava", d=-.2), E + "impact.wav", .13, dur=.5)
q.tag("menos peso perdido", p(2, "peso", d=-.4), x + 90, y + 150, tam=44)
q.tag("menos dinheiro ganho", p(2, "ganhando", d=-.3), x + 90, y + 270, tam=44)
q.gif("215_vergonha_ator_revirando_olhos", p(2, "menos", d=-.2), x - 120, y + 390, 240, base="só vibes")
q.tag("Gabriele Oettingen, Universidade de Nova York", p(2, "ganhando", d=.2), x, y + 560, tam=24)
q.som(p(2, "peso", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "testou", d=-.1), 0, 2, 1.06, dy=100, d=4.5, e="lin")

# 3 o cérebro comemora cedo
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("festa *antes*\n*da hora*", t + .05, x, y - 555, tam=90, tema=True)
q.imp("festa.jpg", t + .35, x + 40, y - 180, 600, rot=-1, tema=True)
q.traco("foguete", p(3, "comemora", d=-.2), x - 310, y + 200, 220, lw=3)
q.car("ESFORÇO DESLIGADO", p(3, "desliga", d=-.2), x + 90, y + 230, tam=46, rot=-5)
q.tag("sensação de já ter conseguido", p(3, "esforço", d=-.2), x + 40, y + 420, tam=40)
q.cam(t, 1, 2, 1.0, dy=-60, d=3.0, e="lin")

# 4 o método
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o que *funciona*", t + .05, x, y - 560, tam=94, tema=True)
q.imp("plano.jpg", t + .35, x - 80, y - 230, 600, rot=1, tema=True)
q.tag("1 · desejo", p(4, "desejar", d=-.3), x - 260, y + 90, tam=50)
q.tag("2 · obstáculo", p(4, "obstáculo", d=-.3), x - 30, y + 230, tam=50)
q.tag("3 · plano", p(4, "plano", d=-.3), x + 210, y + 370, tam=54)
q.traco("bussola", p(4, "achar", d=-.2), x + 320, y + 80, 200, lw=3)
q.tag("método WOOP, de Oettingen", p(4, "plano", d=.1), x, y + 560, tam=24)
q.som(p(4, "plano", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "achar", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 a IA
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a IA vira\n*o plano*", t + .05, x, y - 555, tam=94, tema=True)
q.obj("ia", t + .3, x - 190, y - 140, 320)
q.traco("robo", p(5, "ajuda", d=-.3), x + 260, y - 200, 240, lw=3)
q.tag("desejo", p(5, "desejo", d=-.3), x - 220, y + 200, tam=50)
seta(p(5, "em", d=-.2), [[x - 90, y + 200], [x + 20, y + 200], [x + 80, y + 260]])
q.tag("primeiro passo", p(5, "passo", d=-.4), x + 160, y + 330, tam=50)
q.gif("231_trabalho_pronto_com_motosserra", p(5, "passo", d=0), x - 200, y + 410, 240, base="bora")
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "transforma", d=-.1), 1, 0, 1.06, dy=90, d=3.5, e="lin")

# 6 desfecho (revela) + CTA
tr = p(6, "Fé", d=-.1)
q.revela(tr, "o que você vai *plantar*?", tam=118)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
