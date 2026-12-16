# O AGENTE QUE TRAVOU NO ESPAÇO — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Universo: viagem de 1999 da sala de controle à sonda e de volta; a porta dos dois educados costura.
# Traços finos novos em finos_31.ts. Fala 7 divide a última célula (metade de baixo) e a revela abre em "botão".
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


# 0 gancho: sonda + balão "carregando…" + foto do foguete inteiro + carimbo 1999; tudo inteiro desde o 1º quadro
x, y = q.cel(0, 0)
q.txt("travou no *espaço*", 0, x, y - 540, tam=96, tema=True)
q.traco("sonda_motor", .05, x - 200, y + 10, 600, lw=3, tema=True)
q.balao("carregando…", .35, x - 90, y - 330)
q.imp("ds1_foguete.jpg", .12, x + 265, y + 90, 380, rot=3)
q.car("1999", .45, x + 260, y - 250, tam=70, rot=8)
q.tag("lançada em 24/10/1998", 1.3, x + 265, y + 330, tam=28)
seta(p(0, "travou", d=.1), [[x - 60, y + 330], [x - 120, y + 250]])
q.som(0, E + "riser.wav", .14, dur=1.6)
q.som(1.4, E + "estatica.wav", .08, dur=1.2)
q.deslize(0, 0, 0, 3.4, de=(0, -130, 1.07), ate=(70, 90, .9))

# 1 o objetivo entra, o plano sai pronto: técnico de 1999, disquete, café frio
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("plano *sozinho*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("tecnico_disquetes", t + .35, x - 280, y - 60, 480, lw=3, tema=True)
q.traco("plano_agente", p(1, "plano", d=-.4), x + 270, y - 60, 420, lw=3, tema=True)
q.tag("café frio", p(1, "objetivo", d=.1), x - 130, y + 190, tam=30, fio=False)
q.imp("disquetes.png", p(1, "objetivo", d=.5), x - 330, y + 400, 250, rot=-6)
q.imp("ds1_sonda.png", p(1, "Deep", d=.2), x + 10, y + 390, 250, rot=3)
q.tag("Deep Space One · NASA", p(1, "NASA", d=.1), x + 170, y + 560, tam=28)
q.tag("objetivo entra, plano sai", p(1, "plano", d=.1), x + 270, y + 190, tam=28, fio=False)
q.car("PLANO PRONTO", p(1, "montava", d=0), x + 350, y + 330, tam=32, rot=5)
seta(p(1, "sozinho", d=.1), [[x + 120, y + 450], [x + 190, y + 350]])
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "plano", d=-.2), 0, 1, 1.06, dy=100, d=3.8, e="lin")

# 2 o motor segue aceso: chave em "desliga", sem efeito
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("motor *não para*", t + .05, x, y - 560, tam=86, tema=True)
q.traco("motor_botao", t + .3, x - 190, y - 10, 560, lw=3, tema=True)
q.clipe("25575", t + .7, x + 130, y - 190, 400, 3.2, leg="e nada?", tema=True)
q.car("E NADA", p(2, "nada", d=-.1), x + 280, y + 220, tam=58, rot=-7)
q.tag("terça, 18/05/1999, 7h", t + 1.2, x - 170, y + 470, tam=32)
q.tag("o agente não mandou desligar", p(2, "parar", d=.1), x - 190, y + 540, tam=26, fio=False)
q.som(p(2, "nada", d=-.1), E + "alarme.wav", .09, dur=.9)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "parar", d=-.2), 0, 2, 1.05, dy=80, d=2.4, e="lin")

# 3 dois educados na porta
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("dois *educados*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("dois_educados_porta", t + .3, x, y - 110, 620, lw=3, tema=True)
q.tag("parte A", p(3, "Duas", d=.2), x - 300, y + 190, tam=34)
q.tag("parte B", p(3, "outra", d=.1), x + 300, y + 190, tam=34)
q.tag("passa você", p(3, "passa", d=-.1), x - 250, y - 400, tam=34, fio=False)
q.tag("não, passa você", p(3, "Não", d=-.1), x + 250, y - 400, tam=34, fio=False)
q.car("IMPASSE", p(3, "Não", d=.5), x, y + 215, tam=44, rot=-4)
q.imp("cartola.jpg", p(3, "programa", d=.2), x, y + 420, 560, rot=-2)
q.tag("artigo da equipe, 1999", p(3, "programa", d=.4), x, y + 585, tam=24, fio=False)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "educados", d=-.2), 1, 2, 1.06, dy=100, d=4.4, e="lin")

# 4 milhares de testes e o bug passou
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("testes *demais*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("pilha_testes_ok", t + .3, x - 190, y + 30, 680, lw=3, tema=True)
q.txt("~*3.000*\nexecuções\nem solo", p(4, "milhares", d=.1), x + 330, y - 200, tam=58, fio=False)
q.car("NUNCA ANTES", p(4, "nunca", d=-.1), x + 300, y + 130, tam=40, rot=6)
q.imp("papelada.jpg", p(4, "Terra", d=-.3), x + 330, y + 400, 260, rot=3)
q.tag("JPL, jun/1999", p(4, "Terra", d=.1), x - 190, y + 540, tam=28, fio=False)
q.som(p(4, "nunca", d=-.1), E + "glitch.wav", .1, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "testes", d=-.2), 1, 1, 1.05, dy=70, d=2.4, e="lin")

# 5 o conserto: plano novo, todos os objetivos (metade de cima da última célula)
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("plano *novo*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("sonda_saude", t + .35, x - 220, y - 190, 540, lw=3, tema=True)
q.txt("a nave nunca\n*correu perigo*", p(5, "defeito", d=0), x + 320, y - 300, tam=52, fio=False)
q.car("100%", p(5, "objetivos", d=-.2), x + 300, y - 40, tam=70, rot=-6)
q.tag("dos objetivos · JPL, jun/1999", p(5, "todos", d=0), x - 220, y + 30, tam=26, fio=False)
q.som(p(5, "todos", d=-.1), E + "success.wav", .12, dur=.8)
q.cam(t, 1, 0, 1.0, dy=-90)
q.cam(p(5, "plano", d=-.3), 1, 0, 1.07, dy=40, d=2.4, e="lin")

# 6 a regra: botão vermelho e a plaquinha escrita na fala (metade de baixo)
t6 = q.ini[6]
q.traco("botao_humano", p(5, "cumpriu", d=-.3), x - 170, y + 330, 520, lw=3)
q.imp("botao.png", p(5, "agente", d=0), x + 300, y + 420, 290, rot=-4)
q.txt("HUMANO\nFICA AQUI", p(6, "humano", d=0), x - 5, y + 169, tam=30, cor=R, fio=False)
q.cam(t6 + .1, 1, 0, 1.0, dy=300, d=1.6)

# revela + CTA
tr = p(6, "botão", d=-.2)
q.revela(tr, "mão no *botão*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
zr = q.z_rev * 1.22
q.C.append(dict(t=round(tr + 1.9, 3), d=3.6, x=quadro.W / 2 - 70, y=1350, z=round(zr, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 5.6, 3), d=3.6, x=quadro.W / 2 + 70, y=1900, z=round(zr, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "segue", d=-.1))
