# A PORTA PREMIADA (Monty Hall) — PADRÃO 01. Série 5 · vídeo 1 (14/12/2026).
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
q.txt("3 portas\n1 *prêmio*", 0, x, y - 575, tam=104, tema=True)
q.obj("portas_premio", .15, x, y - 25, 880, h=560, tema=True)
q.car("TROCAR DOBRA!", p(0, "dobra", d=-.2), x + 150, y - 300, tam=54, rot=7)
q.gif("251_emoji_caca_niquel", p(0, "um"), x + 310, y + 340, 260, tema=True)
q.foto("carro", p(0, "trocar", d=.1), x - 170, y + 535, 440)
q.foto("bode", p(0, "sua", d=.1), x - 325, y - 230, 250)
q.lin(p(0, "chance"), [[x - 340, y + 446], [x - 150, y + 456], [x + 40, y + 440]], cor=R, lw=9, d=.5)
q.txt("quase ninguém\n*troca*", p(0, "quase"), x - 150, y + 270, tam=74)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
# pouso com recuo contínuo: o quadro inteiro se mexe nos 3 primeiros s
q.cam(0, 0, 0, 1.3, dy=-170, d=.02)
q.cam(.05, 0, 0, 1.0, dy=60, d=2.9, e="lin")
q.cam(3.0, 0, 0, 1.06, dy=120, d=1.2, e="lin")

# 1 o jogo
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *jogo*", t + .05, x, y - 560, tam=104, tema=True)
q.traco("tres_portas", t + .35, x, y - 150, 480, lw=3, tema=True)
q.foto("carro", p(1, "carro", d=-.2), x - 260, y + 210, 470, tema=True)
q.tag("1 carro", p(1, "carro", d=.2), x - 260, y + 410, tam=34)
q.foto("bode", p(1, "bode", d=-.5), x + 270, y + 230, 360, tema=True)
q.tag("2 bodes", p(1, "bode"), x + 270, y + 490, tam=34)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "porta", d=-.2), 0, 1, 1.07, dy=100, d=4.0, e="lin")

# 2 o apresentador sabe
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ele *sabe*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("monty", t + .35, x - 260, y - 190, 390, rot=-3, tema=True)
q.tag("Monty Hall · programa dos EUA", t + .8, x - 230, y + 110, tam=26)
q.txt("você: porta *1*", p(2, "um", d=-.2), x + 260, y - 340, tam=62)
q.traco("porta_bode", p(2, "abre", d=-.2), x + 240, y + 60, 420, lw=3, tema=True)
q.car("BODE!", p(2, "bode", d=-.2), x + 270, y + 380, tam=80, rot=-8)
q.som(p(2, "abre", d=-.1), E + "slide.wav", .14, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "apresentador", d=-.2), 0, 2, 1.07, dy=100, d=4.0, e="lin")

# 3 trocar? meio a meio?
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("fica ou *troca*?", t + .05, x, y - 560, tam=104, tema=True)
q.traco("troca_portas", t + .35, x - 200, y - 180, 430, lw=3, tema=True)
q.gif("199_confuso_menina_confusa", p(3, "parece", d=-.3), x + 290, y - 100, 320, tema=True)
q.num("50%", p(3, "meio", d=-.2), x - 180, y + 190, tam=170, cor=B, fio=False)
q.add("xis", p(3, "não", d=-.1), x - 180, y + 190, s=150, lw=14, d=.25, fio=False)
q.car("NÃO É", p(3, "não"), x + 220, y + 320, tam=84, rot=8, fio=False)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "quer", d=-.2), 1, 2, 1.07, dy=100, d=4.0, e="lin")

# 4 primeira escolha: 1 em 3
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("sua *primeira* escolha", t + .05, x, y - 560, tam=80, tema=True)
q.traco("fatias_terco", t + .35, x - 210, y - 170, 470, lw=3, tema=True)
q.num("1/3", p(4, "uma", d=-.2), x + 280, y - 300, tam=150, cor=R, circ=p(4, "três", d=-.1))
q.txt("acerta", p(4, "acerta"), x + 280, y - 60, tam=60)
q.num("2/3", p(4, "outras", d=-.2), x - 240, y + 210, tam=170, cor=B, circ=p(4, "carro", d=-.1))
q.txt("o carro está\ndo *outro lado*", p(4, "carro", d=-.1), x + 270, y + 190, tam=58)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "acerta", d=-.2), 1, 1, 1.07, dy=100, d=4.0, e="lin")

# 5 placar
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o *placar*", t + .05, x, y - 560, tam=104, tema=True)
q.traco("balanca_chance", t + .35, x, y - 150, 460, lw=3, tema=True)
q.barras([("ficar: 1 em 3", 33, "vermelho", p(5, "fica", d=-.1)), ("trocar: 2 em 3", 67, "azul", p(5, "troca", d=-.1))],
         t + .6, x, y + 110, w=880, suf="%", tam=50)
q.car("O DOBRO", p(5, "dois", d=-.1), x + 260, y + 450, tam=70, rot=-7)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "fica", d=-.2), 1, 0, 1.07, dy=100, d=3.5, e="lin")

# 6 cem portas
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("e com *100 portas*?", t + .05, x, y - 560, tam=92, tema=True)
q.traco("cem_portas", p(6, "imagine", d=-.2), x - 160, y - 100, 640, lw=3, tema=True)
q.gif("202_confuso_filhote_com_duvida", p(6, "engoliu", d=-.2), x + 350, y - 300, 240, tema=True)
q.num("98", p(6, "noventa", d=-.2), x + 340, y + 10, tam=150, cor=R, circ=p(6, "oito", d=.1))
q.tag("abertas, todas com bode", p(6, "todas"), x + 290, y + 225, tam=26)
q.foto("bode", p(6, "bode", d=-.2), x - 290, y + 390, 240, esp=True)
q.car("TROCA, NÉ?", p(6, "vai", d=-.1), x + 160, y + 390, tam=72, rot=6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "imagine", d=-.1), 2, 0, 1.08, dy=100, d=5.0, e="lin")

# 7 Marilyn e as cartas
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("*1990*: a briga", t + .05, x, y - 560, tam=100, tema=True)
q.foto("plateia", t + .35, x - 345, y - 200, 230, rot=-3, tema=True)
q.txt("Marilyn\n*vos Savant*", p(7, "marilyn", d=-.2), x + 0, y - 360, tam=72, tema=True)
q.tag("colunista da revista Parade", p(7, "savant", d=.2), x + 0, y - 150, tam=28)
q.traco("caixa_cartas", p(7, "explicou"), x + 370, y - 220, 270, lw=3, tema=True)
q.imp("cartas.jpg", p(7, "cartas", d=-.2), x - 260, y + 250, 420, rot=3, tema=True)
q.num("10 mil", p(7, "cartas", d=.1), x + 250, y + 15, tam=130, cor=B, circ=p(7, "cartas", d=.6))
q.tag("cartas · revista Parade", p(7, "cartas", d=.3), x + 250, y + 185, tam=28)
q.traco("doutor_errado", p(7, "doutores", d=-.2), x + 70, y + 405, 220, lw=3)
q.gif("121_engracado_gato_chorando_no_computador", p(7, "errados", d=-.3), x + 370, y + 405, 230, base="os doutores agora", tema=True)
q.car("ELA ESTAVA CERTA", p(7, "errados"), x - 120, y + 500, tam=54, rot=-5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "explicou", d=-.2), 2, 1, 1.07, dy=100, d=6.0, e="lin")

# 8 o segredo
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("o *segredo*", t + .05, x, y - 560, tam=104, tema=True)
q.traco("porta_dica", t + .35, x - 180, y - 190, 500, lw=3, tema=True)
q.txt("ele não abre\n*qualquer* porta", p(8, "apresentador", d=-.2), x + 250, y - 320, tam=58)
q.txt("*informação*\nnova", p(8, "informação", d=-.2), x + 270, y - 40, tam=90, tema=True)
q.traco("tres_copos", p(8, "salva", d=-.2), x - 250, y + 300, 420, lw=3, tema=True)
q.car("SALVA E TESTA", p(8, "testa", d=-.1), x + 230, y + 340, tam=56, rot=6)
q.cam(t, 2, 2, 1.0, dy=-90)
q.cam(p(8, "apresentador", d=-.2), 2, 2, 1.16, dx=60, dy=-120, d=1.7, e="lin")
q.cam(p(8, "informação", d=-.5), 2, 2, 1.0, dy=120, d=1.6)
q.cam(p(8, "testa", d=-.1), 2, 2, 1.14, dx=-50, dy=190, d=1.5, e="lin")

# 9 pergunta (revela) + CTA
tr = p(9, "quando", d=-.3)
q.revela(tr, "chegou dado novo:\nvocê *troca de porta*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
W, H = quadro.W, quadro.H
q.C.append(dict(t=round(tr + 1.9, 3), d=2.2, x=W / 2, y=H / 2 - 380, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 4.2, 3), d=2.4, x=W / 2, y=H / 2 + 480, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(10, "segue", d=-.1))
