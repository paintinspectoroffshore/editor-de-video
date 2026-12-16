# A fábrica que contrata mais robôs e mais gente — PADRÃO 01 (doodles finos). Modelo: robo-carreira-curriculo.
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
q.txt("contrata *robô*\ne contrata *gente*", 0, x, y - 560, tam=88, tema=True)
q.traco("fabrica", .25, x - 200, y - 10, 430, lw=3, tema=True)
q.car("PARECE CONTRADIÇÃO", p(0, "contradição", d=-.1), x + 210, y - 250, tam=40, rot=-8)
q.gif("094_robo_real_robo_peito_azul", p(0, "gente", d=-.1), x + 250, y + 320, 300, tema=True)
seta(p(0, "Fórum", d=-.1), [[x + 80, y + 140], [x + 150, y + 220], [x + 210, y + 270]])
q.tag("Fórum Econômico Mundial · jan/2025", p(0, "projeta", d=.1), x - 190, y + 470, tam=26)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 calculadora e contador
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a *calculadora*\ne o contador", t + .05, x, y - 540, tam=90, tema=True)
q.traco("calculadora", t + .4, x - 250, y - 20, 380, lw=3, tema=True)
q.txt("somar:\n*sumiu*", p(1, "somar", d=-.1), x + 230, y - 250, tam=70)
q.add("xis", p(1, "somar", d=.3), x + 230, y - 250, w=240, cor=R, lw=5, d=.6)
q.txt("analisar:\n*ficou*", p(1, "analisar", d=-.1), x + 230, y + 60, tam=70)
q.ok(p(1, "analisar", d=.3), x + 440, y + 60)
q.car("TAREFA ≠ PROFISSÃO", p(1, "contador", d=.4), x - 150, y + 400, tam=40, rot=-5)
seta(p(1, "somar", d=-.2), [[x - 20, y - 150], [x + 80, y - 230], [x + 120, y - 250]], cor=B)
q.cam(t, 0, 1, 1.0, dy=-60); q.cam(p(1, "Sumiu", d=-.3), 0, 1, 1.0, dy=70, d=2.4, e="lin")

# 2 números WEF
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o saldo\né *positivo*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("engrenagem", t + .4, x - 290, y - 40, 300, lw=3, tema=True)
q.imp("p_agbr.jpg", p(2, "relatório", d=-.1), x + 170, y - 120, 560, rot=2, tema=True)
q.tag("Agência Brasil · jan/2025", p(2, "relatório", d=.3), x + 170, y + 80, tam=24)
q.car("FUTURE OF JOBS 2025", t + 2.0, x - 250, y - 330, tam=34, rot=-5)
q.num("+170 mi", p(2, "cento", d=-.1), x - 300, y + 220, tam=90, cor="verde")
q.num("−92 mi", p(2, "noventa", d=-.1), x + 150, y + 220, tam=90, cor=R)
q.num("= +78 mi", p(2, "Saldo", d=-.1), x + 20, y + 400, tam=120, cor=B)
q.add("elipse", p(2, "Saldo", d=.3), x + 20, y + 410, rx=250, ry=80, cor=B, lw=5, d=.8)
q.tag("empregos até 2030 · projeção", p(2, "Saldo", d=.5), x + 20, y + 540, tam=26)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(2, "noventa", d=-.3), 0, 2, 1.0, dy=70, d=2.4, e="lin")

# 3 o que some
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o que *some*:\ntarefa repetida", t + .05, x, y - 540, tam=80, tema=True)
q.traco("braco_robo", t + .4, x - 270, y - 20, 360, lw=3, tema=True)
q.car("PROJEÇÃO, NÃO GARANTIA", p(3, "garantia", d=-.1), x + 190, y - 280, tam=36, rot=5)
q.tag("mais de mil empresas ouvidas", p(3, "mil", d=.1), x + 190, y - 210, tam=26)
q.txt("caixa de banco", p(3, "caixa", d=-.1), x + 190, y + 20, tam=54)
q.txt("digitador de dados", p(3, "digitador", d=-.1), x + 190, y + 150, tam=54)
q.add("xis", p(3, "digitador", d=.4), x + 190, y + 95, w=420, cor=R, lw=5, d=.7)
q.gif("087_robo_real_robo_maos_trabalhando", p(3, "Tarefa", d=-.1), x + 250, y + 420, 270, tema=True)
q.cam(t, 1, 2, 1.0, dy=-60); q.cam(p(3, "garantia", d=-.3), 1, 2, 1.0, dy=70, d=2.4, e="lin")

# 4 o que nasce
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o que *nasce*:\ngente pro robô", t + .05, x, y - 540, tam=80, tema=True)
q.traco("foguete", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.txt("supervisiona", p(4, "supervisiona", d=-.1), x + 190, y - 270, tam=50)
q.ok(p(4, "supervisiona", d=.3), x + 480, y - 270)
q.txt("conserta", p(4, "conserta", d=-.1), x + 190, y - 150, tam=50)
q.ok(p(4, "conserta", d=.3), x + 480, y - 150)
q.txt("confere", p(4, "confere", d=-.1), x + 190, y - 30, tam=50)
q.ok(p(4, "confere", d=.3), x + 480, y - 30)
q.tag("WEF: dados e IA crescem", p(4, "dados", d=.1), x + 190, y + 80, tam=24)
q.gif("095_robo_real_robo_em_oficina", p(4, "dados", d=.2), x + 200, y + 390, 280, tema=True)
q.car("CRESCE EM DADOS E IA", p(4, "inteligência", d=-.1), x - 230, y + 340, tam=34, rot=-5)
q.cam(t, 1, 1, 1.0, dy=-60); q.cam(p(4, "conserta", d=-.3), 1, 1, 1.0, dy=70, d=2.4, e="lin")

# 5 habilidades mudam
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o preço:\naprender *de novo*", t + .05, x, y - 540, tam=82, tema=True)
q.traco("ampulheta", t + .4, x - 250, y - 20, 330, lw=3, tema=True)
q.num("39%", p(5, "trinta", d=-.1), x + 220, y - 130, tam=190, cor=R)
q.add("elipse", p(5, "trinta", d=.3), x + 220, y - 80, rx=210, ry=105, cor=R, lw=5, d=.8)
q.txt("das *habilidades*\nvão mudar até 2030", p(5, "habilidades", d=-.1), x + 210, y + 190, tam=48)
q.tag("Fórum Econômico Mundial · via Exame", p(5, "habilidades", d=.4), x + 210, y + 330, tam=26)
q.car("QUEM APRENDE, FICA", p(5, "trinta", d=2.2), x - 200, y + 330, tam=36, rot=-5)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "aprender", d=-.3), 1, 0, 1.0, dy=70, d=2.4, e="lin")

# 6 pergunta pessoal
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("qual parte do meu\ntrabalho é *repetida*?", t + .05, x, y - 540, tam=76, tema=True)
q.traco("bussola", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.car("REPETIDO → MÁQUINA", p(6, "máquina", d=-.1), x + 190, y - 150, tam=44, rot=-5)
q.car("JULGAMENTO → VOCÊ", p(6, "julgamento", d=-.1), x + 190, y + 20, tam=44, rot=5)
seta(p(6, "máquina", d=.3), [[x + 80, y - 100], [x + 20, y - 60], [x - 60, y - 40]], cor=B)
q.gif("101_robo_danca_atlas_correndo_ginasio", p(6, "Invista", d=-.1), x + 230, y + 330, 270, tema=True)
q.cam(t, 2, 0, 1.0, dy=-60); q.cam(p(6, "máquina", d=-.3), 2, 0, 1.0, dy=70, d=2.4, e="lin")

# 7 conclusão (revela) + CTA
tr = p(7, "transforma", d=-.3)
q.revela(tr, "tarefa some,\nprofissão *se transforma*", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(8, "segue", d=-.1))
