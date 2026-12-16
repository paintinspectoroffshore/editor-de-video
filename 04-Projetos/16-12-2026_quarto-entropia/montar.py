# A LEI DA BAGUNÇA — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Universo: a fuga de uma meia pelo quarto. Traços finos novos em finos_29.ts.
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


# 0 gancho: o quarto em caos sob carimbo oficial, grande; 6 itens nos 3 s; câmera recua devagar
x, y = q.cel(0, 0)
q.txt("não é *bagunça*.\né *física*", 0, x, y - 505, tam=88, tema=True)
q.traco("quarto_caos", .25, x - 110, y + 95, 760, lw=3, tema=True)
q.imp("quarto.jpg", .8, x + 385, y - 120, 270, rot=3, tema=True)
q.car("DENTRO DA LEI", p(0, "está", d=-.1), x - 300, y + 490, tam=40, rot=-6)
q.gif("111_engracado_gato_andando_em_pe", p(0, "não", d=-.1), x + 340, y + 360, 210, tema=True)
q.tag("a meia solitária", p(0, "bagunçado", d=.2), x + 70, y + 540, tam=28)
seta(p(0, "Ele", d=.1), [[x + 230, y + 200], [x + 190, y + 170]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-100, -170, 1.22), ate=(90, 60, .96))

# 1 gaveta × quarto inteiro (analogia da meia)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a *meia* e a gaveta", t + .05, x, y - 560, tam=84, tema=True)
q.traco("gaveta_certa", t + .35, x - 250, y - 130, 520, lw=3, tema=True)
q.txt("*1* lugar", p(1, "um", d=-.1), x - 250, y + 150, tam=76, cor=B, solto=True)
q.traco("meia_fuga", p(1, "Bagunçada", d=-.2), x + 235, y - 130, 600, lw=3, tema=True)
q.txt("o quarto *inteiro*", p(1, "inteiro", d=-.4), x + 235, y + 160, tam=62, solto=True)
q.tag("analogia", t + .9, x, y + 400, tam=36)
q.car("SÓ AQUI", p(1, "gaveta", d=-.1), x - 250, y + 310, tam=36, rot=-5)
q.tag("a meia fugiu pela janela", p(1, "quarto", d=.1), x + 235, y + 330, tam=28)
seta(p(1, "tem", d=0), [[x - 40, y - 110], [x + 20, y - 120]])
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "lugar", d=-.1), 0, 1, 1.05, dy=100, d=3.6, e="lin")

# 2 muitos jeitos de errar × 1 de acertar
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("jeitos de *errar*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("placa_jeitos", t + .35, x - 120, y - 80, 700, lw=3, tema=True)
q.txt("1 jeito *certo*", p(2, "certo", d=-.2), x + 335, y - 330, tam=48, cor="verde", solto=True)
q.txt("mil jeitos\nde *bagunçar*", p(2, "errado", d=-.1), x + 300, y + 60, tam=44, solto=True)
q.car("ENTROPIA", p(2, "entropia", d=-.05), x - 260, y + 330, tam=58, rot=-5)
q.tag("mais jeitos de errar = entropia alta", p(2, "medida", d=.1), x - 40, y + 540, tam=28)
q.gif("008_reacao_mulher_olhar_julgando", p(2, "Existem", d=0), x + 330, y + 380, 250)
seta(p(2, "medida", d=.2), [[x - 250, y + 270], [x - 250, y + 220]])
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "dar", n=2, d=-.1), 0, 2, 1.06, dy=100, d=3.8, e="lin")

# 3 o baralho: 52! com 68 algarismos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*52* cartas", t + .05, x, y - 560, tam=88, tema=True)
q.traco("cartas_caixinha", t + .35, x - 100, y + 150, 600, lw=3, tema=True)
q.txt("8,07 × 10", p(3, "sessenta", d=-.1), x - 20, y - 400, tam=84, cor=R, solto=True)
q.txt("67", p(3, "sessenta", d=-.1), x + 195, y - 455, tam=40, cor=R, solto=True)
q.tag("68 algarismos", p(3, "algarismos", d=-.1), x, y - 270, tam=34)
q.gif("206_confuso_mulher_fazendo_contas", p(3, "número", d=-.2), x + 330, y + 170, 250)
q.car("SÓ UMA É A CERTA", p(3, "caixinha", d=-.2), x - 250, y + 400, tam=36, rot=-5)
q.tag("52! · Só Matemática", t + 1.0, x + 20, y + 560, tam=26)
seta(p(3, "Só", d=.1), [[x - 20, y + 300], [x - 100, y + 250]])
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "oito", d=-.2), 1, 2, 1.05, dy=100, d=4.2, e="lin")

# 4 ovo vira omelete; omelete nunca vira ovo
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("omelete *não volta*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("omelete_volta", t + .35, x - 120, y - 60, 740, lw=3, tema=True)
q.imp("omelete.jpg", p(4, "omelete", d=-.15), x + 340, y - 260, 320, rot=2)
q.txt("ovo → omelete", p(4, "vira", d=-.1), x - 130, y + 270, tam=56, cor=B, solto=True)
q.txt("omelete → ovo", p(4, "nunca", d=-.1), x - 130, y + 400, tam=56, solto=True)
q.add("xis", p(4, "ovo", n=2, d=-.1), x + 250, y + 430, s=110, lw=12, d=.25)
q.tag("como a xícara quebrada: BBC, em O Povo", t + 1.0, x, y + 560, tam=26)
seta(p(4, "vira", d=.1), [[x - 330, y + 230], [x - 250, y + 190]])
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "omelete", n=2, d=-.1), 1, 1, 1.05, dy=100, d=3.2, e="lin")

# 5 a seta do tempo: mão única (ajuda a explicar, não explica tudo)
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o tempo em *mão única*", t + .05, x, y - 560, tam=76, tema=True)
q.traco("placa_mao_unica", t + .3, x - 80, y - 90, 760, lw=3, tema=True)
q.txt("ontem", p(5, "tempo", d=-.1), x - 300, y + 90, tam=52, solto=True)
q.txt("amanhã", p(5, "frente", d=-.1), x + 130, y + 90, tam=52, cor=B, solto=True)
q.txt("*ajuda* a explicar", p(5, "ajuda", d=-.1), x, y + 300, tam=64)
q.tag("uma peça do quebra-cabeça, não a resposta toda", p(5, "explicar", d=.1), x, y + 430, tam=28)
q.tag("BBC Future, em Correio Braziliense, 2022", t + 1.0, x, y + 560, tam=26)
seta(p(5, "mão", d=.1), [[x - 250, y + 200], [x - 190, y + 240]])
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "por", d=-.3), 1, 0, 1.05, dy=100, d=3.0, e="lin")

# 6 desfecho (revela) + 7 CTA: câmera recua e a mãe espera na porta diante da fórmula
tr = p(6, "Dá", d=-.2)
q.revela(tr, "arrumar custa *energia*", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.traco("mae_porta", p(6, "Agora", d=-.6), quadro.W / 2 - 270, 2985, 500, lw=3)
q.txt("S = k log W", p(6, "mãe", d=-.9), quadro.W / 2 + 190, 2800, tam=96, cor=B, solto=True)
q.tag("a fórmula da entropia", p(6, "mãe", d=-.7), quadro.W / 2 + 190, 2940, tam=32)
q.C.append(dict(t=round(p(6, "Agora", d=-.6), 3), d=1.5, x=quadro.W / 2 - 80, y=2450, z=.78, r=0, i=0, e="lin"))
q.C.append(dict(t=round(p(7, "Meu", d=0), 3), d=1.6, x=quadro.W / 2, y=quadro.H / 2 + 40, z=round(q.z_rev * 1.22, 3), r=0, i=0))
q.salvar(cta=p(7, "segue", d=-.1))
