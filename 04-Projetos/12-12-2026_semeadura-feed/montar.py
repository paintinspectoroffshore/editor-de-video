# SEMEADURA E FEED — PADRÃO 01 (lote 5, vídeo 2). Imagem única: a SEMENTE / o regador.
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
q.txt("o seu feed\né uma *lavoura*", 0, x, y - 575, tam=86, tema=True)
q.traco("celular_lavoura", .1, x - 220, y - 50, 340, lw=3, tema=True)
q.car("LEI DA SEMEADURA", .5, x + 190, y - 300, tam=44, rot=-7)
q.traco("regador", .7, x + 250, y - 40, 270, lw=3, tema=True)
q.gif("005_reacao_colegas_rindo_notebook", .6, x + 40, y + 330, 320, base="colhi o quê?!", tema=True)
q.traco("semente_play", 1.7, x - 310, y + 230, 210, lw=3)
q.car("TODO DIA", 2.3, x + 250, y + 190, tam=46, rot=6)
q.som(1.7, E + "impact.wav", .1, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.5, 0, 0, 1.22, dy=180, d=1.1); q.cam(2.7, 0, 0, 1.0, d=.6)
seta(1.5, [[x - 230, y + 110], [x - 170, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Gl 6:7
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Paulo *escreveu*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("semeador.jpg", t + .35, x - 50, y - 190, 600, rot=-2, tema=True)
q.car("SEMEOU, CEIFOU", p(1, "semear", d=-.2), x + 30, y + 240, tam=52, rot=-4)
q.traco("semente_play", p(1, "homem", d=-.2), x - 290, y + 330, 190, lw=3)
q.tag("Gálatas 6:7 · Bíblia (Almeida Revista e Atualizada)", p(1, "ceifará", d=-.2), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "semear", d=-.3), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 YouTube 70%
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("no *YouTube*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("youtube.jpg", t + .35, x - 90, y - 220, 560, rot=2, tema=True)
q.num("70%", p(2, "setenta", d=-.2), x + 170, y + 150, tam=150, cor=R, circ=p(2, "assiste", d=-.1))
q.traco("funil", p(2, "mais", d=-.2), x - 290, y + 190, 220, lw=3)
q.car("RECOMENDAÇÃO", p(2, "recomendação", d=-.3), x + 40, y + 390, tam=50, rot=-5)
q.tag("Neal Mohan, chefe de produto do YouTube, CES 2018", p(2, "vem", d=-.1), x, y + 560, tam=24)
q.som(p(2, "setenta", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "mais", d=-.2), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 WSJ TikTok
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("os *robôs*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_tiktok.jpg", t + .35, x + 60, y - 230, 560, rot=-1, tema=True)
q.obj("robo", p(3, "robôs", d=-.1), x - 290, y + 100, 240)
q.traco("pessoa_bolha", p(3, "horas", d=-.3), x + 320, y + 150, 210, lw=3)
q.gif("121_engracado_gato_chorando_no_computador", p(3, "aplicativo", d=-.3), x - 40, y + 340, 270, base="só mais um…")
q.car("100 ROBÔS", p(3, "prendia", d=-.2), x + 270, y + 370, tam=60, rot=-8)
q.tag("The Wall Street Journal, investigação com contas-robô, 2021 (o TikTok contesta)", p(3, "prendia", d=.1), x, y + 560, tam=23)
q.som(p(3, "prendia", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "soltou", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 cada vídeo é semente
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("cada *play*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("broto.jpg", t + .35, x - 110, y - 210, 560, rot=1, tema=True)
q.traco("regador", p(4, "assiste", d=-.2), x + 300, y + 100, 260, lw=3)
q.car("É SEMENTE", p(4, "semente", d=-.3), x + 20, y + 300, tam=58, rot=-5)
q.tag("play", p(4, "assiste", d=.1), x - 290, y + 440, tam=40)
seta(p(4, "fim", d=-.2), [[x - 220, y + 440], [x - 150, y + 420], [x - 80, y + 440]], cor=B)
q.tag("mais do mesmo", p(4, "semente", d=.2), x + 120, y + 450, tam=40)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "assiste", d=-.2), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("escolha a\n*semente*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("trigo.jpg", t + .3, x - 170, y - 80, 400, rot=-2, tema=True)
q.tag("o que colhe", p(5, "colhe", d=-.2), x + 240, y - 300, tam=40, risca=p(5, "planta", d=-.2))
q.car("O QUE PLANTA", p(5, "planta", d=-.1), x + 230, y - 60, tam=48, rot=-6)
q.traco("arvore", p(5, "escolhe", d=-.2), x + 250, y + 240, 260, lw=3)
q.som(p(5, "planta", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "plantou", d=-.5)
q.revela(tr, "o que você *plantou* hoje?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
