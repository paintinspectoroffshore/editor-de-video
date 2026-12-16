# PLACEBO, FÉ E IA — PADRÃO 01 (lote 5, vídeo 1). Imagem única: a PÍLULA.
# Modelo: 04-Projetos/12-12-2026_tesouro-internet-apaga/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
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


# 0 gancho (4+ itens em 0–3 s)
x, y = q.cel(0, 0)
q.txt("cura de\n*mentira*?", 0, x, y - 575, tam=96, tema=True)
q.obj("pilula", .1, x - 220, y - 60, 320)
q.car("DE VERDADE", .5, x + 240, y - 300, tam=52, rot=-8)
q.traco("pilula_acucar", .7, x + 260, y - 20, 290, lw=3, tema=True)
q.gif("007_reacao_olhar_desconfiado", .6, x + 40, y + 330, 320, base="é açúcar?!", tema=True)
q.traco("interrogacao", 1.7, x - 310, y + 230, 200, lw=3)
q.car("SÓ AÇÚCAR", 2.3, x + 250, y + 190, tam=46, rot=6)
q.som(1.7, E + "impact.wav", .1, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.5, 0, 0, 1.22, dy=180, d=1.1); q.cam(2.7, 0, 0, 1.0, d=.6)
seta(1.5, [[x - 220, y + 120], [x - 170, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mc 5:34
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Jesus *disse*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("jesus_cura.jpg", t + .35, x - 60, y - 190, 500, rot=-2, tema=True)
q.car("A TUA FÉ TE SALVOU", p(1, "fé", d=-.2), x + 20, y + 240, tam=48, rot=-4)
q.traco("pergaminho", p(1, "mulher", d=-.2), x + 330, y + 330, 190, lw=3)
q.tag("Marcos 5:34 · Bíblia (Almeida Revista e Atualizada)", p(1, "salvou", d=-.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "mulher", d=-.1), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 Beecher 1955
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*1955*", t + .05, x, y - 560, tam=120, tema=True)
q.imp("pilulas.jpg", t + .35, x - 150, y - 150, 370, rot=2, tema=True)
q.num("1 em 3", p(2, "terço", d=-.3), x + 130, y + 160, tam=130, cor=B, circ=p(2, "melhorava", d=.1))
q.traco("lupa_doc", p(2, "médico", d=-.2), x - 320, y + 190, 220, lw=3)
q.car("COM AÇÚCAR", p(2, "mentira", d=-.2), x + 90, y + 380, tam=52, rot=-5)
q.tag("H. Beecher, JAMA, 1955 (35%, número contestado em 1997)", p(2, "remédio", d=.1), x, y + 560, tam=22)
q.som(p(2, "terço", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "médico", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 Harvard 2010: sabendo
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("eles *sabiam*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("harvard.jpg", t + .35, x + 60, y - 200, 580, rot=-1, tema=True)
q.tag("frasco escrito: PLACEBO", p(3, "açúcar", d=-.3), x - 130, y + 120, tam=44)
q.traco("pilula_acucar", p(3, "pacientes", d=-.2), x + 320, y + 180, 230, lw=3)
q.car("MELHORARAM", p(3, "melhoraram", d=-.2), x - 80, y + 340, tam=58, rot=-5)
q.num("59%", p(3, "melhoraram", d=.3), x + 150, y + 440, tam=90, cor=R)
q.tag("sem pílula: 35%", p(3, "mesmo", d=.1), x - 190, y + 450, tam=34)
q.tag("com a pílula", p(3, "mesmo", d=.2), x + 150, y + 585, tam=28)
seta(p(3, "mesmo", d=.3), [[x - 60, y + 450], [x - 10, y + 430], [x + 50, y + 442]], cor=B)
q.tag("Kaptchuk, Harvard, PLoS One, 2010 (80 pacientes, intestino irritável)", p(3, "mesmo", d=-.1), x, y + 660, tam=21)
q.som(p(3, "melhoraram", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "sabiam", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 MIT 2023
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("e o *robô*?", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_chatbot.jpg", t + .35, x - 100, y - 220, 560, rot=1, tema=True)
q.traco("robo", p(4, "ouviu", d=-.2), x + 320, y - 60, 220, lw=3)
q.gif("042_desenho_robozinho_acenando", p(4, "importava", d=-.3), x + 250, y + 250, 260, base="me importo :)")
q.car("MESMO ROBÔ", p(4, "mesmo", d=-.2), x - 190, y + 250, tam=50, rot=-5)
q.tag("Pataranutaporn et al., MIT, Nature Machine Intelligence, 2023 · 310 pessoas", p(4, "compreensivo", d=-.2), x, y + 560, tam=22)
q.som(p(4, "mesmo", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "quem", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("esperar *muda*", t + .05, x, y - 560, tam=100, tema=True)
q.obj("cerebro", t + .3, x - 220, y - 100, 340)
q.tag("o que você espera", p(5, "espera", d=-.2), x + 220, y - 290, tam=38)
seta(p(5, "muda", d=-.1), [[x + 220, y - 230], [x + 240, y - 130], [x + 220, y - 30]], cor=B)
q.car("O QUE VOCÊ RECEBE", p(5, "recebe", d=-.3), x + 80, y + 180, tam=46, rot=-5)
q.traco("pilula_acucar", p(5, "você", d=-.2), x - 250, y + 320, 210, lw=3)
seta(p(5, "recebe", d=-.2), [[x - 130, y + 330], [x - 20, y + 360], [x + 60, y + 260]], cor=R)
q.som(p(5, "muda", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "esperando", d=-.6)
q.revela(tr, "o que *você* tá esperando?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
