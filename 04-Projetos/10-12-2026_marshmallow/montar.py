# 10/12/2026: marshmallow. Padrão 01 novo (chega_seta=True). 12 células, fio fino = tema=True.
# Rode da raiz:  python 04-Projetos/10-12-2026_marshmallow/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_ESPERA, M_DESESPERO, M_PACIENCIA, M_RAIVA = "016_reacao_homem_encarando_fundo_azul", "138_medo_ator_desesperado_no_escritorio", "034_desenho_senhor_de_olhos_fechados", "128_raiva_punho_fechado"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("1 doce, *15 minutos*", 0, x, y - 565, tam=90, tema=True)
q.foto("marshmallow", .3, x - 220, y - 100, 440, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("SOZINHA", .8, x + 280, y - 230, tam=58, rot=8)
q.num("4 anos", p(0, "quatro", d=-.1), x + 280, y - 30, tam=96, cor=B)
q.txt("dizem que previa\na *vida inteira*", p(0, "previa", d=-.1), x + 250, y + 150, tam=50)
q.gif(M_ESPERA, p(0, "sozinha", d=.1), x - 220, y + 340, 300, base="e aí?", tema=True)
seta(p(0, "previa", d=.5), [[x + 120, y + 230], [x + 20, y + 290], [x - 40, y + 330]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "sozinha"), E + "hit.wav", .14, dur=.5)

# 1 Stanford, Mischel e a regra
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Stanford, *anos 70*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("mischel", t + .5, x - 260, y - 220, 340, rot=-2, tema=True)
q.foto("stanford", p(1, "Universidade", d=-.1), x + 260, y - 240, 340, rot=3, tema=True)
q.txt("comer agora =\n*1 doce*", p(1, "agora", d=-.1), x - 260, y + 150, tam=54)
q.txt("esperar =\n*2 doces*", p(1, "dois", d=-.4), x + 260, y + 150, tam=54, cor=B)
q.add("elipse", p(1, "dois", d=.1), x + 260, y + 185, rx=230, ry=100, cor=R, lw=5, d=.9)
q.traco("ampulheta", p(1, "esperar", d=-.1), x, y + 390, 160, lw=3)
seta(p(1, "esperar", d=.0), [[x - 130, y + 200], [x - 40, y + 330], [x - 20, y + 400]], cor=B)
q.tag("Mischel, Ebbesen e Zeiss, 1972", p(1, "Mischel", d=.2), x, y + 560, tam=26)
q.som(p(1, "regra", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 3.0, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 o adulto sai: o show das crianças
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o adulto *sai*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("crianca_doce", t + .5, x - 240, y - 160, 400, rot=2, tema=True)
q.txt("cheira, lambe,\ntapa os *olhos*", p(2, "cheiram", d=-.1), x + 270, y - 300, tam=48)
q.txt("canta...", p(2, "cantam", d=-.2), x + 270, y - 90, tam=60, cor=B)
q.gif(M_DESESPERO, p(2, "show", d=-.3), x + 250, y + 230, 320, base="segura!", tema=True)
q.car("SHOW", p(2, "show", d=.1), x - 240, y + 330, tam=60, rot=-6)
seta(p(2, "cantam", d=.2), [[x + 270, y - 20], [x + 270, y + 50]], cor=B)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "tapam", d=-.3), 0, 2, 1.05, dy=90, d=2.0, e="lin")

# 3 seguimento: SAT, 94 jovens
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("anos *depois*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("prova", t + .5, x - 250, y - 200, 380, rot=-3, tema=True)
q.txt("quem esperou mais\nfoi melhor no *SAT*", p(3, "prova", d=-.1), x + 270, y - 330, tam=44)
q.num("94 jovens", p(3, "noventa", d=-.2), x + 260, y - 80, tam=84, cor=R)
q.add("elipse", p(3, "noventa", d=.2), x + 260, y - 40, rx=250, ry=85, cor=R, lw=5, d=.9)
q.traco("pessoa", p(3, "reencontrou", d=-.1), x - 250, y + 190, 170, lw=3)
q.txt("quase todos\nde *Stanford*", p(3, "Stanford", d=-.2), x + 20, y + 330, tam=52, tema=True)
seta(p(3, "quase", d=-.1), [[x + 150, y + 270], [x + 250, y + 200], [x + 270, y + 130]], cor=B)
q.tag("Shoda, Mischel e Peake, 1990", p(3, "noventa", d=.4), x, y + 560, tam=26)
q.car("SAT", p(3, "esperou", d=-.1), x - 290, y + 400, tam=50, rot=-7)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "noventa", d=-.5), 1, 2, 1.0, dy=90, d=2.0, e="lin")

# 4 a fama
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("paciência = *sucesso?*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("trofeu", t + .5, x - 250, y - 90, 170, rot=-2, tema=True)
q.car("FAMOSO", p(4, "fama", d=.0), x + 270, y - 280, tam=60, rot=7)
q.txt("mas calma...\ntem *reviravolta*", p(4, "calma", d=-.1), x + 260, y - 20, tam=52)
q.gif(M_PACIENCIA, p(4, "calma", d=.1), x - 240, y + 290, 280, base="calma", tema=True)
q.som(p(4, "fama", d=-.1), E + "hit.wav", .14, dur=.5)
seta(p(4, "reviravolta", d=-.2), [[x + 200, y + 70], [x + 80, y + 210], [x + 0, y + 300]])
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "calma", d=-.4), 1, 1, 1.0, dy=90, d=2.0, e="lin")

# 5 réplica de 2018
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("refizeram, *2018*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("p_catraca", t + .5, x - 250, y - 200, 400, rot=-2, tema=True)
q.num("918", p(5, "novecentas", d=-.2), x + 260, y - 280, tam=130, cor=B)
q.txt("crianças", p(5, "crianças", d=-.1), x + 260, y - 110, tam=48)
q.txt("efeito\n*÷ 2*", p(5, "metade", d=-.5), x + 260, y + 120, tam=76, tema=True)
q.add("elipse", p(5, "metade", d=-.2), x + 260, y + 130, rx=190, ry=130, cor=R, lw=5, d=.9)
q.traco("grafico", p(5, "efeito", d=-.1), x - 250, y + 250, 170, lw=3)
q.tag("Watts, Duncan e Quan, 2018 · Catraca Livre", p(5, "Watts", d=.3), x, y + 560, tam=26)
q.som(p(5, "metade", d=-.5), E + "impact.wav", .14, dur=.6)
q.car("REFEITO", p(5, "repetiram", d=-.1), x - 250, y + 440, tam=50, rot=6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "efeito", d=-.3), 1, 0, 1.0, dy=90, d=2.0, e="lin")

# 6 família e casa
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *casa* pesa", t + .05, x, y - 560, tam=100, tema=True)
q.traco("multidao", t + .5, x - 240, y - 170, 330, lw=3, tema=True)
q.txt("família", t + .9, x - 240, y + 40, tam=50)
q.num("-2/3", p(6, "terços", d=-.3), x + 270, y - 260, tam=120, cor=R)
q.add("elipse", p(6, "terços", d=.1), x + 270, y - 220, rx=200, ry=100, cor=R, lw=5, d=.9)
q.txt("família e casa\nentram na conta", p(6, "família", d=-.1), x + 270, y - 30, tam=44)
q.traco("dinheiro", p(6, "condição", d=-.3), x - 240, y + 230, 190, lw=3)
q.txt("esperar também\nera ter *condição*", p(6, "sinal", d=-.1), x + 20, y + 400, tam=52, tema=True)
seta(p(6, "condição", d=-.2), [[x - 240, y + 330], [x - 200, y + 380]], cor=B)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "Esperar", d=-.3), 2, 0, 1.0, dy=90, d=2.0, e="lin")

# 7 Kidd 2013: adulto confiável x furão
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o adulto *cumpre?*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("mindinho", t + .5, x - 250, y - 200, 380, rot=-3, tema=True)
q.num("12 min", p(7, "doze", d=-.15), x + 270, y - 300, tam=100, cor=B)
q.txt("cumpriu", p(7, "promessa", d=.0), x + 270, y - 150, tam=46, cor=B)
q.num("3 min", p(7, "três", d=-.15), x + 270, y + 20, tam=100, cor=R)
q.txt("furou", p(7, "furava", d=.0), x + 270, y + 190, tam=46, cor=R)
q.add("elipse", p(7, "três", d=.2), x + 270, y + 55, rx=210, ry=85, cor=R, lw=5, d=.9)
q.traco("relogio", p(7, "minutos", d=-.1), x - 250, y + 250, 170, lw=3)
q.tag("Kidd, Palmeri e Aslin, 2013 · Univ. de Rochester", p(7, "estudo", d=.2), x, y + 560, tam=26)
seta(p(7, "Com", d=1.0), [[x + 270, y - 120], [x + 330, y - 30], [x + 310, y - 5]], cor=B)
q.som(p(7, "três", d=-.2), E + "impact.wav", .14, dur=.6)
q.car("PROMESSA", p(7, "cumpria", d=-.1), x - 250, y + 440, tam=50, rot=-6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "doze", d=-.3), 2, 1, 1.0, dy=90, d=2.0, e="lin")

# 8 esperteza, não fraqueza
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("comer logo = *esperteza*", t + .05, x, y - 560, tam=74, tema=True)
q.txt("ninguém\ncumpre?", p(8, "ninguém", d=-.1), x - 240, y - 280, tam=64)
q.txt("*confiança*", p(8, "promete", d=-.1), x + 250, y - 280, tam=76, cor=B, tema=True)
q.txt("fraqueza", p(8, "fraqueza", d=-.1), x - 240, y + 40, tam=72)
q.add("xis", p(8, "fraqueza", d=.3), x - 240, y + 70, s=230, d=.7)
q.car("ESPERTEZA", p(8, "esperteza", d=-.1), x + 230, y + 120, tam=66, rot=-6)
q.traco("cadeado", p(8, "ninguém", d=.4), x + 250, y - 90, 170, lw=3)
q.som(p(8, "esperteza", d=-.15), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "fraqueza", d=-.5), 2, 2, 1.0, dy=90, d=2.0, e="lin")

# 9 como treinar
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("dá para *treinar*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("ampulheta", t + .5, x - 260, y - 160, 210, rot=3, tema=True)
q.txt("1 pensar em\n*outra coisa*", p(9, "outra", d=-.1), x + 270, y - 330, tam=46)
q.txt("2 *esconder*\no doce", p(9, "esconder", d=-.1), x + 270, y - 130, tam=46)
q.txt("3 um *plano*", p(9, "plano", d=-.1), x + 270, y + 40, tam=52, cor=B)
q.txt("se bater a vontade,\neu conto até *100*", p(9, "vontade", d=-.1), x - 120, y + 170, tam=46)
q.gif(M_RAIVA, p(9, "vontade", d=.2), x - 260, y + 360, 260, base="aguenta!", tema=True)
seta(p(9, "vontade", d=.3), [[x + 270, y + 90], [x + 200, y + 190], [x + 100, y + 250]], cor=B)
q.som(p(9, "plano", d=-.1), E + "impact.wav", .14, dur=.6)
q.car("RESPIRA", p(9, "respiro", d=-.1), x + 280, y + 400, tam=50, rot=7)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "esconder", d=-.3), 3, 2, 1.0, dy=90, d=2.0, e="lin")

# 10 conclusão = revela
tr = p(10, "confiança", d=-.5)
q.revela(tr, "paciência ou *confiança?*", tam=140)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
