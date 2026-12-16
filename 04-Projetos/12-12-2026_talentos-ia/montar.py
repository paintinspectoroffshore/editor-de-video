# TALENTOS E IA — PADRÃO 01 (lote 5, vídeo 4). Imagem única: a MOEDA enterrada.
# Modelo: 04-Projetos/12-12-2026_tesouro-internet-apaga/montar.py.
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


# 0 gancho
x, y = q.cel(0, 0)
q.txt("quem *não*\narriscou", 0, x, y - 575, tam=96, tema=True)
q.obj("moedas", .1, x - 220, y - 60, 330)
q.car("PERDEU TUDO", .5, x + 230, y - 300, tam=52, rot=-8)
q.traco("moeda_enterrada", .7, x + 260, y - 80, 250, lw=3, tema=True)
q.gif("146_susto_homem_apavorado_gesticulando", .6, x + 40, y + 330, 320, base="logo eu?!", tema=True)
q.traco("pa_cova", 1.7, x - 310, y + 230, 200, lw=3)
q.gif("140_medo_streamer_assustado", 1.9, x + 290, y + 220, 190, base="por medo", tema=True)
q.som(1.7, E + "impact.wav", .1, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.5, 0, 0, 1.22, dy=180, d=1.1); q.cam(2.7, 0, 0, 1.0, d=.6)
seta(1.5, [[x - 220, y + 120], [x - 170, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mt 25
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Jesus *contou*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("talentos.jpg", t + .35, x - 60, y - 190, 600, rot=-2, tema=True)
q.car("ENTERROU POR MEDO", p(1, "medo", d=-.3), x + 20, y + 240, tam=46, rot=-4)
q.traco("moeda_enterrada", p(1, "enterrou", d=-.2), x - 290, y + 340, 210, lw=3)
q.tag("Mateus 25:14-30 · Bíblia (Almeida Revista e Atualizada)", p(1, "tirou", d=-.2), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "servo", d=-.2), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 Harvard/BCG
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("em *Harvard*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("consultores.jpg", t + .35, x - 70, y - 230, 600, rot=2, tema=True)
q.num("25%", p(2, "vinte", d=-.2), x - 230, y + 150, tam=140, cor=B, circ=p(2, "rápido", d=-.1))
q.tag("mais rápido", p(2, "rápido", d=-.2), x - 230, y + 330, tam=36)
q.num("40%", p(2, "quarenta", d=-.2), x + 250, y + 150, tam=140, cor=R, circ=p(2, "qualidade", d=-.1))
q.tag("mais qualidade", p(2, "qualidade", d=-.2), x + 250, y + 330, tam=36)
q.traco("moeda_broto", p(2, "inteligência", d=-.2), x + 300, y - 400, 180, lw=3)
q.tag("Harvard Business School + BCG, 758 consultores, 2023", p(2, "com", d=-.1), x, y + 560, tam=24)
q.som(p(2, "vinte", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "consultores", d=-.2), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 abaixo da média
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("quem mais\n*cresceu*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("barras_talento", t + .35, x - 180, y - 140, 380, lw=3, tema=True)
q.tag("estava abaixo da média", p(3, "abaixo", d=-.2), x + 190, y - 30, tam=36)
q.num("+43%", p(3, "quarenta", d=-.3), x + 30, y + 200, tam=170, cor=R, circ=p(3, "três", d=.2))
q.gif("070_robo_comedia_robo_toca_aqui", p(3, "cresceu", d=-.3), x + 300, y + 400, 230, base="toca aqui")
q.num("+17%", p(3, "três", d=.4), x - 260, y + 385, tam=80, cor=B)
q.tag("quem já estava acima", p(3, "três", d=.5), x - 240, y + 520, tam=28)
q.tag("Harvard + BCG, 2023", p(3, "melhorou" if False else "média", d=.3), x + 220, y + 560, tam=24)
q.som(p(3, "quarenta", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "quem", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 enterrar hoje
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*enterrar*\nhoje", t + .05, x, y - 560, tam=104, tema=True)
q.imp("medo.jpg", t + .35, x - 100, y - 150, 520, rot=1, tema=True)
q.traco("pa_cova", p(4, "medo", d=-.2), x + 310, y + 100, 240, lw=3)
q.car("MEDO DE APRENDER", p(4, "aprender", d=-.3), x + 20, y + 320, tam=46, rot=-5)
q.tag("a ferramenta", p(4, "ferramenta", d=-.2), x + 200, y + 440, tam=40)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "talento", d=-.2), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("não usar é\n*escolher*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("moedas.jpg", t + .3, x - 170, y - 80, 400, rot=-2, tema=True)
q.car("A MAIS CARA", p(5, "cara", d=-.3), x + 220, y - 60, tam=54, rot=-6)
q.traco("moeda_broto", p(5, "escolha", d=-.2), x + 240, y + 240, 270, lw=3)
q.som(p(5, "cara", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "enterrando", d=-.6)
q.revela(tr, "o que você tá *enterrando*?", tam=106)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
