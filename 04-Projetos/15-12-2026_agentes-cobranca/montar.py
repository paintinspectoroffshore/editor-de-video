# O DINHEIRO ESQUECIDO — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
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


# 0 gancho: dinheiro vendido e esquecido
x, y = q.cel(0, 0)
q.txt("o dinheiro\n*esquecido*", 0, x, y - 500, tam=88, tema=True)
q.traco("boleto_esquecido", .2, x - 170, y + 20, 470, lw=3, tema=True)
q.car("JÁ VENDIDO", p(0, "vendeu", d=-.2), x + 250, y - 250, tam=46, rot=8)
q.gif("218_vergonha_mao_nos_olhos", p(0, "vergonha", d=-.1), x + 250, y + 330, 280, base="cobrar? não olho", tema=True)
seta(p(0, "parado", d=.1), [[x + 250, y - 160], [x + 250, y - 40], [x + 250, y + 80]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o cobrador do bairro
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o cobrador\nque *lembra*", t + .05, x, y - 500, tam=80, tema=True)
q.traco("cobrador_mes", t + .4, x - 160, y + 10, 460, lw=3, tema=True)
q.car("TODO MÊS", p(1, "mes", d=-.1), x + 250, y - 200, tam=44, rot=-7)
q.gif("209_confuso_coala_fazendo_contas", p(1, "lembra", d=.2), x + 260, y + 330, 260, base="anotando tudo", tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "briga", d=-.2), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 o que é agente
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("agente =\n*cobra sem vergonha*", t + .05, x, y - 500, tam=72, tema=True)
q.traco("agente_cobra", t + .4, x, y - 30, 560, lw=3, tema=True)
q.txt("vê", p(2, "atrasou", d=-.2), x - 215, y + 250, tam=44, tema=True)
q.txt("escolhe", p(2, "escolhe", d=-.1), x + 5, y + 250, tam=44)
q.txt("*cobra*", p(2, "educado", d=-.2), x + 235, y + 250, tam=44, tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "escolhe", d=-.3), 0, 2, 1.0, dy=100, d=3.0, e="lin")

# 3 dado Serasa
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *Serasa* contou", t + .05, x, y - 520, tam=88, tema=True)
q.traco("lojinhas_vermelho", t + .4, x - 200, y + 20, 440, lw=3, tema=True)
q.txt("empresas no vermelho", p(3, "milhoes", d=-.4), x + 280, y - 270, tam=40, tema=True)
q.num("9,4 mi", p(3, "quatrocentos", d=-.3), x + 280, y - 130, tam=120, cor=R, circ=p(3, "setembro", d=-.1))
q.txt("pequenas", p(3, "pequenas", d=-.5), x + 280, y + 70, tam=44, tema=True)
q.num("9 em 10", p(3, "pequenas", d=-.1), x + 280, y + 225, tam=110, cor=B, circ=p(3, "pequenas", d=.5))
q.car("RECORDE", p(3, "recorde", d=-.3), x - 230, y - 270, tam=44, rot=-8)
q.tag("Serasa Experian, set/2026 · recorde", p(3, "recorde", d=.1), x, y + 540, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "vermelho", d=-.2), 1, 2, 1.06, dx=60, dy=40, d=1.6, e="lin"); q.cam(p(3, "setembro", d=-.4), 1, 2, 1.0, dy=100, d=3.2, e="lin")

# 4 ensinar
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("agente não nasce\n*educado*", t + .05, x, y - 500, tam=78, tema=True)
q.traco("cobra_quem_pagou", t + .4, x - 150, y + 10, 460, lw=3, tema=True)
q.car("SEM TREINO", p(4, "treino", d=-.2), x + 250, y - 170, tam=44, rot=7)
q.gif("232_trabalho_erros_aconteceram", p(4, "pagou", d=-.4), x + 260, y + 360, 260, base="já tinha pagado", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "hora", d=-.3), 1, 1, 1.0, dy=100, d=3.0, e="lin")

# 5 250 prontos
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agentes *prontos*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("estante_agentes", t + .4, x - 150, y + 10, 440, lw=3, tema=True)
q.num("250", p(5, "duzentos", d=-.15), x + 270, y - 270, tam=160, cor=B, circ=p(5, "cinquenta", d=.4))
q.txt("abrir", p(5, "abrir", d=-.1), x + 270, y - 20, tam=52, tema=True)
q.txt("entender", p(5, "abrir", d=.5), x + 270, y + 110, tam=52)
q.txt("*adaptar*", p(5, "adaptar", d=-.1), x + 270, y + 240, tam=52, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "zero", d=-.3), 1, 0, 1.0, dy=100, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "cria", d=-.2)
q.revela(tr, "recebe em dia\nou *com vergonha*?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "link", d=-.2))
