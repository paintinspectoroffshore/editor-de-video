# Padrão 01 (DNA do vídeo 01) · Dissonância cognitiva: o cérebro se engana pra aliviar o desconforto.
# Rode da raiz:  python 04-Projetos/09-12-2026_dissonancia-cognitiva/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_RAPOSA, M_MUNDO, M_GENIO, M_LADO = "019_reacao_nao_me_importo", "002_reacao_steve_olhar_triste", "169_inteligente_meu_genio_assusta", "014_reacao_moca_olhando_de_lado"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("o cérebro *mente*", 0, x, y - 575, tam=92, tema=True)
q.traco("pessoa", .3, x - 170, y - 110, 380, lw=3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("TÁ TUDO BEM", p(0, "mal", d=-.2), x - 220, y + 380, tam=56, rot=-5)
q.traco("cerebro", p(0, "cérebro", d=-.3), x + 280, y + 150, 260, lw=3, cor=R)
q.balao("eu QUERIA mesmo!", p(0, "mente", d=-.2), x + 250, y - 330, tema=True)
seta(p(0, "mente", d=.1), [[x - 60, y + 330], [x + 60, y + 330], [x + 150, y + 290]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "nome"), E + "hit.wav", .14, dur=.5)

# 1 raposa e uvas
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a *raposa* e as uvas", t + .05, x, y - 560, tam=92, tema=True)
q.foto("raposa", t + .35, x - 250, y - 190, 400, rot=-2, tema=True)
q.foto("uvas", p(1, "uvas", d=-.2), x + 270, y - 290, 300, rot=3, tema=True)
q.txt("\"estavam *verdes*\"", p(1, "verdes", d=-.2), x + 250, y + 10, tam=48)
q.gif(M_RAPOSA, p(1, "paz", d=-.5), x + 250, y + 250, 300, base="nem queria mesmo")
seta(p(1, "alcançou", d=-.3), [[x - 90, y + 40], [x - 160, y + 130], [x - 200, y + 200]])
q.txt("sem uva,\n*com paz*", p(1, "paz", d=-.2), x - 200, y + 330, tam=44, cor=B)
q.tag("fábula de Esopo, recontada por La Fontaine", p(1, "raposa"), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 definição + fumante
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *dissonância*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("cigarro", t + .35, x - 200, y - 150, 380, rot=-2, tema=True)
q.add("cartao", p(2, "pensar", d=-.1), x + 270, y - 280, w=420, pad=26, tam=32, titulo="DESCONFORTO", ct=R, rot=2,
      linhas=["penso: faz mal", "faço: fumo"])
q.add("elipse", p(2, "desconforto", d=.1), x + 270, y - 280, rx=250, ry=130, cor=R, lw=5, d=.4)
q.car("TODO MUNDO MORRE", p(2, "morre", d=-.2), x - 150, y + 200, tam=48, rot=-4)
seta(p(2, "fumante", d=-.3), [[x + 150, y - 20], [x + 90, y + 90], [x + 20, y + 150]], cor=B, lw=3)
q.txt("desculpa *alivia*", p(2, "morre", d=.2), x + 120, y + 340, tam=46)
q.tag("Festinger · Teoria da Dissonância Cognitiva, 1957", p(2, "dissonância"), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "fumante", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 Festinger e a seita
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a seita do *fim*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("pessoa", t + .35, x - 230, y - 160, 330, lw=3, tema=True)
q.num("1954", p(3, "mil", d=-.1), x + 260, y - 270, tam=130, cor=R)
q.add("elipse", p(3, "mil", d=.3), x + 260, y - 250, rx=190, ry=100, cor=R, lw=5, d=.4)
q.traco("calendario", p(3, "dezembro", d=-.6), x + 270, y + 120, 260, lw=3, tema=True)
q.txt("Leon *Festinger*", p(3, "Festinger", d=-.1), x - 230, y + 50, tam=40, cor=B)
q.tag("Festinger, Riecken e Schachter · \"Quando a profecia falha\", 1956", p(3, "seita"), x, y + 560, tam=22)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "seita", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 o mundo não acabou
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o mundo *não acabou*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("disco", t + .35, x - 230, y - 160, 400, rot=-2, tema=True)
q.car("NADA ACONTECEU", p(4, "acabou", d=-.1), x + 230, y - 330, tam=40, rot=7)
q.gif(M_MUNDO, p(4, "acabou", d=.2), x + 270, y - 50, 320, base="e agora?", tema=True)
q.add("xis", p(4, "desistir", d=.1), x - 100, y + 260, s=70)
q.txt("desistir? *nem pensar*", p(4, "desistir", d=-.2), x - 40, y + 380, tam=44, cor=B)
seta(p(4, "normal", d=-.3), [[x - 160, y + 120], [x - 130, y + 190], [x - 110, y + 230]], cor=B, lw=3)
q.tag("espera do fim: 21 de dezembro de 1954", p(4, "dia"), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "normal", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 líder: a fé salvou
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a fé *salvou* o mundo", t + .05, x, y - 560, tam=88, tema=True)
q.traco("multidao", t + .35, x - 220, y - 150, 400, lw=3, tema=True)
q.add("cartao", p(5, "líder", d=-.1), x + 270, y - 260, w=400, pad=24, tam=32, titulo="DESCULPA NOVA", ct=R, rot=2,
      linhas=["\"nossa fé", "salvou todos\""])
q.car("MAIS CONVENCIDOS", p(5, "convencidos", d=-.1), x - 200, y + 270, tam=46, rot=-5)
seta(p(5, "convencidos", d=-.3), [[x + 100, y + 20], [x + 140, y + 100], [x + 130, y + 180]])
q.txt("saíram *espalhando*", p(5, "espalhando", d=-.2), x + 110, y + 390, tam=46, cor=B)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "convencidos", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 por quê: admitir dói
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("admitir *dói*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("espelho", t + .35, x - 220, y - 150, 380, rot=-3, tema=True)
q.add("cartao", p(6, "erro", d=-.2), x + 270, y - 280, w=380, pad=24, tam=32, titulo="OPÇÕES", ct=B, rot=2,
      linhas=["1. admitir erro: dói", "2. inventar desculpa: fácil"])
q.gif(M_GENIO, p(6, "desculpa", d=-.3), x + 250, y + 140, 300, tema=True)
q.car("ESCOLHE A DESCULPA", p(6, "escolhe", d=-.2), x - 150, y + 300, tam=44, rot=-4)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "sempre", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 experimento do dólar
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("1 dólar *ou* 20", t + .05, x, y - 560, tam=100, tema=True)
q.foto("dolar", t + .35, x - 230, y - 150, 420, rot=-2, tema=True)
q.num("1959", p(7, "Cinco", d=-.1), x + 270, y - 300, tam=110, cor=R)
q.add("cartao", p(7, "tarefa", d=-.1), x + 20, y + 230, w=620, pad=24, tam=32, titulo="TAREFA CHATA", ct=B, rot=1,
      linhas=["mentir: \"foi divertida\"", "pago: US$ 1 ou US$ 20"])
q.car("DE GRAÇA OU CARO", p(7, "vinte", d=-.1), x - 180, y + 430, tam=44, rot=-4)
q.tag("Festinger e Carlsmith · Journal of Abnormal and Social Psychology, 1959", p(7, "pagou"), x, y + 560, tam=20)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "tarefa", d=-.5), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 quem ganhou 1 dólar mudou de opinião
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("só 1 dólar: *gostou*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("tarefa", t + .35, x - 220, y - 150, 360, rot=-4, tema=True)
q.num("US$ 1", p(8, "dólar", d=-.3), x + 260, y - 260, tam=130, cor=R)
q.add("elipse", p(8, "dólar", d=.1), x + 260, y - 240, rx=200, ry=105, cor=R, lw=5, d=.4)
seta(p(8, "legal", d=-.3), [[x + 200, y - 100], [x + 130, y + 20], [x + 60, y + 110]], cor=B, lw=3)
q.txt("20 dólares:\ndesculpa pronta", p(8, "desculpa", d=-.5), x - 220, y + 230, tam=42, cor=B)
q.txt("sem desculpa,\n*muda a opinião*", p(8, "opinião", d=-.2), x + 150, y + 410, tam=46)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "boa", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 como perceber
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("como *perceber*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("pensando", t + .35, x - 230, y - 150, 380, rot=-2, tema=True)
q.add("cartao", p(9, "faz", d=-.3), x + 260, y - 270, w=420, pad=24, tam=32, titulo="ALERTA", ct=R, rot=2,
      linhas=["\"todo mundo faz\"", "\"nem era pra mim\""])
q.gif(M_LADO, p(9, "pare", d=-.2), x + 250, y + 90, 280, tema=True)
q.add("elipse", p(9, "culpa", d=-.2), x - 20, y + 340, rx=330, ry=90, cor=R, lw=5, d=.4)
q.txt("mudei de ideia ou\n*aliviei a culpa?*", p(9, "ideia", d=-.3), x - 20, y + 340, tam=40)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "pare", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "qual", d=-.2)
q.revela(tr, "qual uva você chama de *verde*?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
