# Seu currículo pode ser rejeitado antes de um humano ler — PADRÃO 01 (doodles finos). Modelo: robo-chefe-algoritmo.
# 7 células (3 linhas × 3 colunas, H=3950) + revela + CTA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("rejeitado em\n*segundos*", 0, x, y - 575, tam=100, tema=True)
q.traco("maleta", .25, x - 150, y - 20, 430, lw=3, tema=True)
q.car("REJEITADO", .5, x + 190, y - 230, tam=72, rot=-9)
q.gif("064_robo_filme_mulher_amordacada_tech", p(0, "humano", d=-.1), x + 250, y + 320, 300, base="sem resposta", tema=True)
seta(p(0, "ler", d=.1), [[x + 60, y + 120], [x + 150, y + 220], [x + 220, y + 270]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 peneira (ATS)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *ATS*\né uma peneira", t + .05, x, y - 540, tam=96, tema=True)
q.traco("funil", t + .4, x - 250, y - 20, 380, lw=3, tema=True)
q.foto("pilha_curriculos", p(1, "peneira", d=-.1), x + 210, y - 130, 420, tema=True)
q.num("82%", p(1, "oitenta", d=-.15), x + 220, y + 250, tam=150, cor=R)
q.add("elipse", p(1, "oitenta", d=.25), x + 220, y + 300, rx=190, ry=95, cor=R, lw=5, d=.8)
q.tag("empresas dos EUA · ResumeBuilder 2024", p(1, "oitenta", d=.5), x + 220, y + 450, tam=24)
q.tag("pesquisa autodeclarada de site de currículos", p(1, "oitenta", d=.9), x + 220, y + 490, tam=22)
q.car("SÓ PASSA QUEM COMBINA", p(1, "combina", d=-.1), x - 230, y + 300, tam=36, rot=-5)
seta(p(1, "feijão", d=-.2), [[x - 150, y + 130], [x - 190, y + 200], [x - 230, y + 240]], cor=B)
q.cam(t, 0, 1, 1.0, dy=-60); q.cam(p(1, "Estados", d=-.3), 0, 1, 1.0, dy=70, d=2.4, e="lin")

# 2 como (palavra-chave + 7 s)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("palavra da vaga\nvira *nota*", t + .05, x, y - 540, tam=84, tema=True)
q.traco("notebook", t + .4, x - 270, y - 20, 360, lw=3, tema=True)
q.imp("p_gupy.jpg", p(2, "compara", d=-.1), x + 160, y - 90, 540, rot=-2, tema=True)
q.tag("Gupy · triagem de currículos", p(2, "compara", d=.3), x + 160, y + 110, tam=26)
q.num("7 s", p(2, "sete", d=-.15), x - 230, y + 320, tam=150, cor=R)
q.tag("olhar humano · estudo Ladders 2018", p(2, "sete", d=.4), x + 120, y + 340, tam=26)
q.gif("056_robo_filme_robos_em_patrulha", p(2, "ordena", d=.1), x + 290, y + 440, 240)
q.car("A MÁQUINA LEU ANTES", 17.4, x - 190, y - 330, tam=34, rot=-5)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(2, "humano", d=-.3), 0, 2, 1.0, dy=70, d=2.4, e="lin")

# 3 Amazon
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a máquina *erra*", t + .05, x, y - 540, tam=96, tema=True)
q.traco("fabrica", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.imp("amazon_armazem.jpg", p(3, "Amazon", d=-.1), x + 160, y - 90, 540, rot=2, tema=True)
q.tag("Forbes Brasil · Reuters · 2018", p(3, "Amazon", d=.3), x + 160, y + 110, tam=26)
q.txt("*mulheres*", p(3, "mulheres", d=-.1), x - 200, y + 290, tam=86)
q.add("xis", p(3, "mulheres", d=.3), x - 200, y + 290, w=300, cor=R, lw=5, d=.6)
q.car("PROJETO ABANDONADO", p(3, "abandonou", d=-.1), x + 150, y + 400, tam=38, rot=-5)
q.cam(t, 1, 2, 1.0, dy=-60); q.cam(p(3, "copiou", d=-.3), 1, 2, 1.0, dy=70, d=2.4, e="lin")

# 4 Workday
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("processo contra\na *Workday*", t + .05, x, y - 540, tam=84, tema=True)
q.traco("relogio", t + .4, x - 270, y - 30, 320, lw=3, tema=True)
q.imp("tribunal.jpg", p(4, "processo", d=-.1), x + 160, y - 100, 520, rot=-2, tema=True)
q.tag("Holland & Knight · Proskauer · 2025", p(4, "processo", d=.3), x + 160, y + 100, tam=26)
q.num("40+", p(4, "quarenta", d=-.15), x - 230, y + 310, tam=160, cor=R)
q.car("AINDA SEM SENTENÇA", p(4, "sentença", d=-.2), x + 190, y + 330, tam=38, rot=5)
q.tag("a Workday contesta", p(4, "sentença", d=.4), x + 190, y + 420, tam=26)
q.cam(t, 1, 1, 1.0, dy=-60); q.cam(p(4, "acusa", d=-.3), 1, 1, 1.0, dy=70, d=2.4, e="lin")

# 5 três ajustes
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("3 ajustes que\n*passam*", t + .05, x, y - 540, tam=88, tema=True)
q.traco("escada", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.txt("1 · palavras da *vaga*", p(5, "Um", d=-.1), x + 190, y - 260, tam=50)
q.ok(p(5, "Um", d=.3), x + 480, y - 260)
q.txt("2 · formato *simples*", p(5, "Dois", d=-.1), x + 190, y - 120, tam=50)
q.ok(p(5, "Dois", d=.3), x + 480, y - 120)
q.txt("3 · títulos *clássicos*", p(5, "Três", d=-.1), x + 190, y + 20, tam=50)
q.ok(p(5, "Três", d=.3), x + 480, y + 20)
q.tag("Alura · Adobe · Univ. de Buffalo", p(5, "Três", d=.5), x + 190, y + 120, tam=26)
q.foto("laptop_curriculo", p(5, "tabelas", d=-.1), x + 90, y + 400, 300, tema=True)
q.car("SEM TABELA", p(5, "colunas", d=-.1), x + 330, y + 360, tam=40, rot=6)
q.car("ATS GOSTA DE SIMPLES", 41.2, x + 200, y + 220, tam=34, rot=-4)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "Dois", d=-.3), 1, 0, 1.0, dy=70, d=2.4, e="lin")

# 6 LGPD
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *LGPD*\nte protege", t + .05, x, y - 540, tam=96, tema=True)
q.traco("mao", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.imp("p_conjur.jpg", p(6, "LGPD", d=.1), x + 160, y - 90, 540, rot=2, tema=True)
q.tag("Lei 13.709, art. 20 · Conjur 2025", p(6, "revisão", d=.1), x + 160, y + 110, tam=26)
q.car("PEÇA REVISÃO", p(6, "revisão", d=-.1), x - 200, y + 310, tam=48, rot=-6)
q.cam(t, 2, 0, 1.0, dy=-60); q.cam(p(6, "máquina", d=-.3), 2, 0, 1.0, dy=70, d=2.4, e="lin")

# 7 conclusão (revela) + CTA
tr = p(7, "máquina", d=-.3)
q.revela(tr, "e se a máquina\nerrar *com você*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(8, "segue", d=-.1))
