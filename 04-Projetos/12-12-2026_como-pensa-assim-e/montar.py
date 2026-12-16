# COMO PENSA, ASSIM É — PADRÃO 01 (lote 5, vídeo 3). Imagem única: o CÉREBRO que muda de forma.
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
q.txt("você *vira*\no que pensa", 0, x, y - 575, tam=92, tema=True)
q.traco("cabeca_semente", .1, x - 220, y - 50, 360, lw=3, tema=True)
q.car("A BÍBLIA DISSE ANTES", .5, x + 170, y - 300, tam=40, rot=-7)
q.traco("cerebro_muda", .7, x + 260, y - 10, 300, lw=3, tema=True)
q.gif("022_reacao_piscando_sem_entender", .6, x + 40, y + 330, 320, base="eu sou o quê?", tema=True)
q.traco("trilha_mato", 1.7, x - 310, y + 230, 220, lw=3)
q.gif("108_engracado_cabelo_maluco_com_cafe", 1.9, x + 270, y + 180, 250, base="treino", tema=True)
q.som(1.7, E + "impact.wav", .1, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.5, 0, 0, 1.22, dy=180, d=1.1); q.cam(2.7, 0, 0, 1.0, d=.6)
seta(1.5, [[x - 220, y + 130], [x - 170, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Pv 23:7
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*Provérbios*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("biblia.jpg", t + .35, x - 60, y - 190, 600, rot=-2, tema=True)
q.car("ASSIM ELE É", p(1, "assim", d=-.3), x + 30, y + 240, tam=56, rot=-4)
q.traco("cabeca_semente", p(1, "homem", d=-.2), x + 330, y + 330, 190, lw=3)
q.tag("Provérbios 23:7 · Bíblia (Almeida Corrigida Fiel)", p(1, "alma", d=-.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "homem", d=-.3), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 taxistas
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("os *taxistas*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("taxi_londres.jpg", t + .35, x - 70, y - 210, 580, rot=2, tema=True)
q.traco("volante", p(2, "decoram", d=-.2), x - 310, y + 180, 220, lw=3)
q.car("A PROVA", p(2, "cidade", d=-.3), x + 190, y + 150, tam=58, rot=5)
q.traco("cerebro_muda", p(2, "área", d=-.2), x - 20, y + 370, 300, lw=3)
q.tag("antes: igual", p(2, "cérebro", d=-.2), x - 290, y + 420, tam=34)
seta(p(2, "passou", d=-.1), [[x - 290, y + 360], [x - 250, y + 300], [x - 180, y + 320]], cor=B)
q.car("CRESCEU", p(2, "cresceu", d=-.3), x + 270, y + 370, tam=58, rot=-6)
q.tag("Woollett e Maguire, University College London, Current Biology, 2011", p(2, "memória", d=-.1), x, y + 570, tam=23)
q.som(p(2, "cresceu", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "londres", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 IA treinada
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *IA* também", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_dados.jpg", t + .35, x + 60, y - 230, 600, rot=-1, tema=True)
q.traco("chip_dados", p(3, "parecida", d=-.2), x - 280, y + 130, 280, lw=3)
q.gif("071_robo_comedia_robo_pensando", p(3, "vira", d=-.3), x + 230, y + 260, 280, base="tô aprendendo")
q.car("TREINADA", p(3, "treinada", d=-.3), x - 100, y + 380, tam=52, rot=-5)
q.tag("modelos aprendem padrões dos dados de treino", p(3, "treinada", d=.1), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "parecida", d=-.3), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 você é igual
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("seu *treino*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("p_academia.jpg", t + .35, x - 110, y - 220, 560, rot=1, tema=True)
q.traco("trilha_mato", p(4, "cada", d=-.2), x + 300, y + 100, 240, lw=3)
q.tag("pensamento repetido", p(4, "repetido", d=-.3), x - 130, y + 220, tam=42)
q.car("É TREINO", p(4, "treino", d=-.3), x + 130, y + 370, tam=58, rot=-5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "igual", d=-.2), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("muda de\n*forma*", t + .05, x, y - 560, tam=104, tema=True)
q.traco("cerebro_muda", t + .3, x - 180, y - 80, 420, lw=3, tema=True)
seta(p(5, "muda", d=-.2), [[x + 30, y - 100], [x + 150, y - 160], [x + 270, y - 90]], cor=B)
q.car("CONFORME O USO", p(5, "conforme", d=-.2), x + 140, y + 160, tam=46, rot=-5)
q.traco("trilha_mato", p(5, "faz", d=-.2), x - 190, y + 310, 230, lw=3)
q.som(p(5, "forma", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "treinando", d=-.5)
q.revela(tr, "você tá *treinando* quem?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
