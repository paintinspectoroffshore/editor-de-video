# A curva do esquecimento (Ebbinghaus) — PADRÃO 01, 30 s, 6 células + revela.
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


# 0 gancho: estudou 3 h, em 1 dia sobra 1/3
x, y = q.cel(0, 0)
q.txt("estudou *3 horas*?\nsobra *1/3*", 0, x, y - 530, tam=92, tema=True)
q.foto("estudante", .2, x - 150, y - 60, 600, tema=True)
q.car("ESQUECEU", p(0, "perdeu", d=-.25), x + 250, y - 240, tam=46, rot=8)
q.gif("024_reacao_olhar_vazio_camera", p(0, "dia", d=-.2), x + 250, y + 330, 290, tema=True)
seta(p(0, "perdeu", d=.1), [[x + 330, y - 160], [x + 340, y + 0], [x + 330, y + 120]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 Ebbinghaus mediu a memória
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Ebbinghaus, *1885*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("ebbinghaus", t + .4, x - 260, y - 60, 430, tema=True)
q.tag("Hermann Ebbinghaus", t + 1.0, x - 260, y + 250, tam=26)
q.txt("BAZ  KOF  LUM", p(1, "sílabas", d=-.1), x + 250, y - 150, tam=64, cor=B, tema=True)
q.txt("sílabas sem *sentido*", p(1, "sentido", d=-.1), x + 250, y + 20, tam=50)
seta(p(1, "mediu", d=-.1), [[x + 250, y + 90], [x + 250, y + 170], [x + 250, y + 250]], cor=B, lw=3)
q.num("?%", p(1, "sobrava", d=-.15), x + 250, y + 330, tam=130, cor=R)
q.tag("Über das Gedächtnis (1885)", t + 1.5, x, y + 560, tam=26)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "sentido", d=-.2), 0, 1, 1.0, dy=90, d=2.4, e="lin")

# 2 a curva: 58% / 1/3 / 1/4
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o que *sobra*", t + .05, x, y - 560, tam=96, tema=True)
q.lin(t + .35, [[x - 440, y - 330], [x - 440, y + 330], [x + 470, y + 330]], cor="grafite", lw=4, d=.6)
q.lin(p(2, "vinte", d=-.5), [[x - 440, y - 300], [x - 380, y - 130], [x - 330, y - 35], [x - 200, y + 60], [x - 80, y + 116],
                              [x + 80, y + 150], [x + 200, y + 172], [x + 330, y + 190]], cor=B, lw=5, d=3.2)
q.num("58%", p(2, "vinte", d=-.1), x - 270, y - 200, tam=120, cor=R)
q.num("1/3", p(2, "terço", d=-.1), x - 20, y + 20, tam=110, cor=R)
q.num("1/4", p(2, "quarto", d=-.1), x + 230, y + 80, tam=110, cor=R)
q.tag("20 min", p(2, "vinte", d=.1), x - 330, y + 365, tam=24)
q.tag("1 dia", p(2, "terço", d=.0), x - 80, y + 365, tam=24)
q.tag("6 dias", p(2, "quarto", d=.0), x + 200, y + 365, tam=24)
q.gif("038_desenho_rabisco_chorando", p(2, "quarto", d=.2), x + 300, y - 300, 260, tema=True)
q.tag("Ebbinghaus (1885) · Murre e Dros, PLOS ONE, 2015", t + 1.2, x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "dia", d=-.3), 0, 2, 1.0, dy=90, d=2.4, e="lin")

# 3 o truque: reestudar custa menos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o *truque*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("cerebro", t + .4, x - 250, y - 200, 330, cor=B, tema=True)
q.traco("relogio", p(3, "menos", d=-.4), x + 250, y - 180, 270, cor=R, tema=True)
q.txt("reestudar *antes*", p(3, "reestudar", d=-.1), x - 150, y + 60, tam=58)
q.txt("custa *menos tempo*", p(3, "menos", d=-.1), x + 150, y + 200, tam=58)
seta(p(3, "esquecer", d=0), [[x - 90, y - 200], [x + 20, y - 220], [x + 120, y - 190]], cor=B, lw=3)
q.car("MENOS TEMPO", p(3, "tempo", d=-.1), x, y + 330, tam=44, rot=-5)
q.tag("tempo economizado ao reaprender = método de Ebbinghaus", t + 1.2, x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90)

# 4 revise: 1 dia, 1 semana, 1 mês
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("revisão *espaçada*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("calendario", p(4, "dia", d=-.2), x - 340, y - 180, 230, cor=B, tema=True)
q.traco("calendario", p(4, "semana", d=-.2), x, y - 180, 230, cor=B, tema=True)
q.traco("calendario", p(4, "mês", d=-.2), x + 340, y - 180, 230, cor=B, tema=True)
q.txt("*1* dia", p(4, "dia", d=0), x - 340, y + 30, tam=62)
q.txt("*1* semana", p(4, "semana", d=0), x, y + 30, tam=62)
q.txt("*1* mês", p(4, "mês", d=0), x + 340, y + 30, tam=62)
seta(p(4, "semana", d=-.4), [[x - 220, y - 190], [x - 170, y - 200], [x - 130, y - 190]], cor=B)
seta(p(4, "mês", d=-.4), [[x + 120, y - 190], [x + 170, y - 200], [x + 210, y - 190]], cor=B)
q.gif("107_robo_danca_bando_de_robos_dancando", p(4, "mês", d=.1), x, y + 330, 330)
q.tag("regra prática de estudo, não é número de Ebbinghaus", t + 1.2, x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90)

# 5 conclusão (revela) + CTA
tr = p(5, "Esquecer", d=-.2)
q.revela(tr, "Revisar *amanhã* ou esquecer?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
