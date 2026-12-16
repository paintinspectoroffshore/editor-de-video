# O RELÓGIO DE EINSTEIN NO GPS — PADRÃO 01. Série 5 · vídeo 2 (14/12/2026).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"

# 0 gancho
x, y = q.cel(0, 0)
q.txt("GPS sem\n*Einstein*", 0, x, y - 575, tam=108, tema=True)
q.obj("satelite_nav", .15, x - 90, y - 90, 820, h=500, tema=True)
q.foto("einstein", .5, x + 340, y + 270, 340, tema=True)
q.car("ERRA KM!", p(0, "erraria", d=-.2), x + 310, y + 10, tam=58, rot=7)
q.gif("175_surpresa_homem_chocado_maos_na_cabeca", .9, x - 340, y + 250, 370, tema=True)
q.traco("pino_errado", 1.4, x - 0, y + 280, 280, lw=3)
q.txt("o culpado: um *relógio*", p(0, "culpado", d=-.2), x, y + 455, tam=62)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.cam(0, 0, 0, 1.45, dy=-230, d=.02)
q.cam(.05, 0, 0, 1.0, dy=40, d=2.9, e="lin")
q.cam(3.0, 0, 0, 1.07, dy=100, d=1.6, e="lin")

# 1 satélites com relógio
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*relógios* no céu", t + .05, x, y - 560, tam=92, tema=True)
q.traco("orbitas_gps", t + .35, x - 200, y - 150, 520, lw=3, tema=True)
q.num("20.200 km", p(1, "vinte", d=-.2), x + 290, y - 390, tam=80, cor=B)
q.imp("satelite.jpg", p(1, "satélites", d=-.1), x + 280, y - 80, 390, rot=3, tema=True)
q.tag("satélite GPS · foto oficial", p(1, "satélites", d=.3), x + 270, y + 130, tam=24)
q.imp("relogio.jpg", p(1, "atômicos", d=-.2), x - 270, y + 290, 370, rot=-3, tema=True)
q.tag("relógio atômico · NIST", p(1, "atômicos", d=.3), x - 270, y + 480, tam=24)
q.car("QUE HORAS SÃO?", p(1, "grita", d=-.1), x + 250, y + 330, tam=50, rot=5)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "carregam", d=-.2), 0, 1, 1.07, dy=80, d=4.0, e="lin")

# 2 tempo do sinal vira distância
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("tempo vira *distância*", t + .05, x, y - 560, tam=80, tema=True)
q.traco("sinal_cronometro", t + .35, x - 160, y - 150, 540, lw=3, tema=True)
q.txt("quanto\n*demorou?*", p(2, "quanto", d=-.2), x + 320, y - 310, tam=60, tema=True)
q.gif("206_confuso_mulher_fazendo_contas", p(2, "tempo", d=-.1), x + 330, y - 20, 290, tema=True)
q.txt("tempo ×\nvelocidade\nda *luz*", p(2, "vezes", d=-.2), x - 280, y + 290, tam=62, tema=True)
q.num("300 mil km/s", p(2, "luz", d=-.2), x + 230, y + 230, tam=76, cor=B, circ=p(2, "luz", d=.2))
q.car("= DISTÂNCIA", p(2, "distância", d=-.2), x + 210, y + 410, tam=62, rot=-6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "mede", d=-.2), 0, 2, 1.07, dy=80, d=3.5, e="lin")

# 3 quatro satélites; um milionésimo = 300 m
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*4* satélites", t + .05, x, y - 560, tam=100, tema=True)
q.traco("quatro_circulos", t + .35, x - 200, y - 150, 500, lw=3, tema=True)
q.txt("você está\n*aqui*", p(3, "onde", d=-.2), x + 320, y - 230, tam=62, tema=True)
q.num("1 milionésimo", p(3, "um", n=1, d=-.2), x - 210, y + 200, tam=72, cor=B)
q.txt("de segundo de erro", p(3, "segundo", d=-.2), x - 210, y + 350, tam=46)
q.num("300 m", p(3, "trezentos", d=-.2), x + 310, y + 360, tam=130, cor=R, circ=p(3, "metros", d=-.1))
q.som(p(3, "trezentos", d=-.1), E + "slide.wav", .14, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "descobre", d=-.2), 1, 2, 1.07, dy=80, d=5.0, e="lin")

# 4 velocidade: -7
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("efeito 1: *velocidade*", t + .05, x, y - 560, tam=78, tema=True)
q.traco("velocimetro_lento", t + .35, x - 220, y - 200, 460, lw=3, tema=True)
q.gif("177_surpresa_tartaruga_espantada", p(4, "lento", d=-.4), x + 300, y - 180, 290, tema=True)
q.num("14.000 km/h", p(4, "catorze", d=-.2), x - 200, y + 160, tam=90, cor=B, circ=p(4, "hora", d=-.1))
q.txt("corre muito,\ntempo *lento*", p(4, "corre", d=-.1), x - 250, y + 380, tam=54)
q.num("-7", p(4, "sete", d=-.2), x + 290, y + 240, tam=170, cor=R, circ=p(4, "milionésimos", d=-.1))
q.tag("milionésimos de segundo por dia", p(4, "milionésimos"), x + 230, y + 445, tam=26)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "voa", d=-.2), 1, 1, 1.07, dy=80, d=6.0, e="lin")

# 5 gravidade: +45
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("efeito 2: *gravidade*", t + .05, x, y - 560, tam=78, tema=True)
q.traco("poco_gravidade", t + .35, x - 190, y - 170, 520, lw=3, tema=True)
q.gif("208_confuso_homem_e_formulas", p(5, "gravidade", n=1, d=-.2), x + 320, y - 240, 310, tema=True)
q.txt("lá em cima\nela é *fraca*", p(5, "fraca", d=-.3), x + 310, y + 0, tam=56)
q.txt("tempo\n*mais rápido*", p(5, "rápido", d=-.3), x - 250, y + 270, tam=60, tema=True)
q.num("+45", p(5, "quarenta", d=-.2), x + 220, y + 280, tam=190, cor=B, circ=p(5, "cinco", d=-.1))
q.tag("Ohio State University", p(5, "quarenta", d=.3), x - 250, y + 450, tam=26)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "fraca", d=-.2), 1, 0, 1.07, dy=80, d=5.0, e="lin")

# 6 saldo
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o *saldo*", t + .05, x, y - 565, tam=96, tema=True)
q.traco("gangorra_tempo", t + .35, x - 30, y - 190, 500, lw=3, tema=True)
q.num("45 - 7", p(6, "trinta", d=-.4), x - 270, y + 130, tam=90, cor=B)
q.num("+38", p(6, "trinta", d=-.1), x + 210, y + 130, tam=180, cor=R, circ=p(6, "oito", d=.1))
q.txt("milionésimos de segundo\n*todo santo dia*", p(6, "milionésimos", d=-.2), x, y + 375, tam=48)
q.tag("Rev. Brasileira de Geomática · 2024", p(6, "segundo"), x, y + 500, tam=22)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "milionésimos", d=-.3), 2, 0, 1.08, dy=80, d=3.0, e="lin")

# 7 quanto isso vale
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("parece *nada*?", t + .05, x, y - 565, tam=96, tema=True)
q.traco("regua_erro", t + .35, x - 200, y - 170, 500, lw=3, tema=True)
q.gif("161_interessante_explosao_mental", p(7, "luz", d=-.3), x + 310, y - 220, 310, tema=True)
q.num("~11 km", p(7, "onze", d=-.2), x - 140, y + 90, tam=190, cor=R, circ=p(7, "quilômetros", d=.1))
q.txt("de erro na distância, *por dia*", p(7, "erro", d=-.2), x - 40, y + 370, tam=50)
q.car("E ACUMULA", p(7, "acumulando", d=-.3), x + 330, y + 140, tam=50, rot=-7)
q.tag("Physics Today · sem correção", p(7, "distância"), x, y + 490, tam=26)
q.som(p(7, "onze", d=-.3), E + "riser.wav", .12, dur=1.0)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "velocidade", d=-.2), 2, 1, 1.07, dy=80, d=4.0, e="lin")

# 8 a solução
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("a *solução*", t + .05, x, y - 565, tam=96, tema=True)
q.traco("ajuste_fabrica", t + .35, x - 210, y - 180, 460, lw=3, tema=True)
q.imp("foguete.jpg", p(8, "fábrica", d=-.2), x + 300, y - 270, 320, rot=4, tema=True)
q.tag("lançamento de um GPS III", p(8, "fábrica", d=.3), x + 290, y - 100, tam=24)
q.txt("sai *mais lento*\nde propósito", p(8, "propositalmente", d=-.2), x + 260, y + 60, tam=58, tema=True)
q.num("10,22999999543", p(8, "lento", d=-.1), x, y + 260, tam=86, cor=B)
q.tag("MHz no lugar de 10,23 · especificação do GPS", p(8, "lento", d=.3), x, y + 385, tam=26)
q.car("BATE CERTO ✔", p(8, "bate", d=-.2), x + 190, y + 480, tam=54, rot=4)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "relógio", d=-.2), 2, 2, 1.08, dy=80, d=4.0, e="lin")

# 9 conclusão + pergunta (revela) + CTA
tr = p(9, "ou", d=-.1)
q.revela(tr, "Einstein era\n*só teoria?*", tam=170)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
W, H = quadro.W, quadro.H
q.C.append(dict(t=round(tr + 1.9, 3), d=2.2, x=W / 2, y=H / 2 - 380, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 4.2, 3), d=2.4, x=W / 2, y=H / 2 + 480, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 6.8, 3), d=2.4, x=W / 2, y=H / 2 - 100, z=round(q.z_rev * 1.22, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(10, "segue", d=-.1))
