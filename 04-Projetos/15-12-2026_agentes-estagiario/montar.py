# O ESTAGIÁRIO PERFEITO — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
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


# 0 gancho: estagiário perfeito
x, y = q.cel(0, 0)
q.txt("o estagiário\n*perfeito*", 0, x, y - 500, tam=88, tema=True)
q.traco("estagiario_robo", .2, x - 170, y + 20, 470, lw=3, tema=True)
q.car("NÃO DORME", p(0, "dorme", d=-.2), x + 250, y - 250, tam=46, rot=8)
q.gif("234_trabalho_fingindo_ocupado", p(0, "defeito", d=-.1), x + 250, y + 330, 280, base="mas ninguém ensinou", tema=True)
seta(p(0, "cafe", d=.1), [[x + 250, y - 160], [x + 250, y - 40], [x + 250, y + 80]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o computador e o chefe
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quem aprendeu\nvirou *chefe*", t + .05, x, y - 500, tam=80, tema=True)
q.traco("computador_chefe", t + .4, x - 160, y + 10, 460, lw=3, tema=True)
q.car("VIROU CHEFE", p(1, "chefe", d=-.1), x + 250, y - 200, tam=44, rot=-7)
q.gif("022_reacao_piscando_sem_entender", p(1, "aprendeu", d=.2), x + 260, y + 330, 260, base="e quem não?", tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "usar", d=-.2), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 o que é agente
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("agente =\n*tarefa que se resolve*", t + .05, x, y - 500, tam=76, tema=True)
q.traco("tarefa_passos", t + .4, x, y - 30, 560, lw=3, tema=True)
q.txt("recebe", p(2, "tarefa", d=-.1), x - 215, y + 250, tam=44, tema=True)
q.txt("decide", p(2, "decide", d=-.1), x + 5, y + 250, tam=44)
q.txt("*entrega*", p(2, "entrega", d=-.1), x + 235, y + 250, tam=44, tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "decide", d=-.3), 0, 2, 1.0, dy=100, d=3.0, e="lin")

# 3 dado Gartner
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *Gartner* prevê", t + .05, x, y - 520, tam=88, tema=True)
q.traco("barras_5_40", t + .4, x - 200, y + 20, 440, lw=3, tema=True)
q.txt("2025", p(3, "cinco", d=-.4), x + 280, y - 270, tam=44, tema=True)
q.num("<5%", p(3, "cinco", d=-.2), x + 280, y - 130, tam=100, cor=B)
q.txt("fim de 2026", p(3, "quarenta", d=-.3), x + 280, y + 70, tam=44, tema=True)
q.num("40%", p(3, "quarenta", d=-.1), x + 280, y + 225, tam=140, cor=R, circ=p(3, "quarenta", d=.5))
q.tag("Gartner, ago/2025 · previsão", p(3, "quarenta", d=.4), x, y + 540, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "quarenta", d=-.4), 1, 2, 1.0, dy=100, d=3.2, e="lin")

# 4 ensinar
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("agente não nasce\n*obedecendo*", t + .05, x, y - 500, tam=78, tema=True)
q.traco("robo_aluno", t + .4, x - 150, y + 10, 460, lw=3, tema=True)
q.car("SEM TREINO", p(4, "treino", d=-.2), x + 250, y - 170, tam=44, rot=7)
q.gif("112_engracado_rato_sorrindo", p(4, "inventa", d=-.1), x + 260, y + 360, 260, base="inventou moda", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "regras", d=-.3), 1, 1, 1.0, dy=100, d=3.0, e="lin")

# 5 250 prontos
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agentes *prontos*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("caixa_agentes", t + .4, x - 150, y + 10, 440, lw=3, tema=True)
q.num("250", p(5, "duzentos", d=-.15), x + 270, y - 270, tam=160, cor=B, circ=p(5, "cinquenta", d=.4))
q.txt("abrir", p(5, "abrir", d=-.1), x + 270, y - 20, tam=52, tema=True)
q.txt("entender", p(5, "abrir", d=.5), x + 270, y + 110, tam=52)
q.txt("*adaptar*", p(5, "adaptar", d=-.1), x + 270, y + 240, tam=52, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "zero", d=-.3), 1, 0, 1.0, dy=100, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "equipe", d=-.2)
q.revela(tr, "chefe da equipe\nou *estagiário*?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "link", d=-.2))
