# MODO TURBO 24 H — padrão 01 sobre o ÁUDIO ORIGINAL do Reel (voz_original.py gera áudio, tempos e cenas).
# Cada frase falada vira desenho + foto/meme + texto, com humor.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=4, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 "Vamos pra cima... modo turbo, modo pro ativado, 24 horas"
x, y = q.cel(0, 0)
q.txt("vamos\n*pra cima!*", 0, x, y - 575, tam=108, tema=True)
q.traco("carro_turbo", .15, x - 140, y - 80, 500, lw=3, tema=True)
q.car("MODO TURBO", p(0, "turbo", d=-.2), x + 260, y - 260, tam=48, rot=8)
q.car("PRO: ATIVADO ✔", p(0, "ativado", d=-.2), x + 230, y - 70, tam=40, rot=-6)
q.num("24h", p(0, "24", d=-.1), x - 250, y + 300, tam=190, cor=R, circ=p(0, "horas"))
q.gif("101_robo_danca_atlas_correndo_ginasio", p(0, "pra", d=.1), x + 240, y + 300, 360, base="eu daqui pra frente", tema=True)
seta(p(0, "modo", d=.1), [[x + 130, y + 30], [x + 180, y + 90], [x + 200, y + 150]])
q.som(0, E + "boom_grave.wav", .14, dur=.6)
q.car("ATENÇÃO!", .7, x - 250, y + 110, tam=56, rot=-12)
q.som(.7, E + "boom_grave.wav", .12, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.4, 0, 0, 1.35, dx=160, dy=200, d=.6); q.cam(2.2, 0, 0, 1.35, dx=-160, dy=-240, d=.5); q.cam(2.8, 0, 0, 1.0, d=.5)
q.cam(3.8, 0, 0, 1.06, dy=110, d=1.6, e="lin")

# 1 "você quer descansar? Descanso você, que o modo não quer"
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quer\n*descansar?*", t + .05, x, y - 570, tam=100, tema=True)
q.imp("travesseiro.jpg", t + .4, x - 250, y - 110, 400, rot=-3, leg="o sonho", tema=True)
q.traco("cama_interditada", p(1, "descansar", d=-.1), x + 260, y - 180, 360, lw=3)
q.gif("028_reacao_cantor_cansado", p(1, "Descanso", d=-.1), x - 250, y + 320, 320, base="eu, sem dormir", tema=True)
q.car("O MODO NÃO QUER", p(1, "modo", d=-.15), x + 220, y + 240, tam=44, rot=-8)
seta(p(1, "modo", d=.2), [[x + 20, y - 40], [x + 120, y + 60], [x + 190, y + 140]])
q.som(p(1, "modo", d=-.15), E + "boom_grave.wav", .12, dur=.5)
q.cam(t, 0, 1, 1.0, dy=-80); q.cam(p(1, "Descanso", d=-.2), 0, 1, 1.04, dy=90, d=3.0, e="lin")

# 2 "tô no modo só reiniciando, entendeu?"
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("modo só\n*reiniciando*", t + .05, x, y - 570, tam=100, tema=True)
q.traco("cabeca_reiniciando", t + .35, x - 180, y - 90, 520, lw=3, tema=True)
q.add("caixa", p(2, "modo", d=-.2), x + 250, y - 90, w=420, h=80)
q.add("caixa", p(2, "só", d=-.1), x + 80, y - 90, w=50, h=56, hach=True, cor=R)
q.num("3%", p(2, "reiniciando", d=-.15), x + 250, y + 90, tam=190, cor=R, circ=p(2, "entendeu"))
q.tag("carregando o cérebro...", p(2, "reiniciando", d=.1), x + 250, y + 340, tam=36)
q.txt("entendeu? 🧠", p(2, "entendeu", d=-.1), x - 240, y + 330, tam=84)
q.cam(t, 0, 2, 1.0, dy=-80); q.cam(p(2, "modo", d=-.2), 0, 2, 1.05, dy=80, d=3.0, e="lin")

# 3 "nós só coloca lá, reiniciar, quer o que? Rápido"
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("aperta o\n*reiniciar*", t + .05, x, y - 570, tam=100, tema=True)
q.traco("botao_reiniciar", t + .35, x - 230, y - 160, 420, lw=3, tema=True)
q.foto("cronometro", p(3, "quer", d=-.2), x + 260, y - 180, 300, rot=8, tema=True)
q.txt("*RÁPIDO!*", p(3, "Rápido", d=-.1), x - 230, y + 130, tam=130)
q.gif("228_trabalho_cachorrinho_no_teclado", p(3, "reiniciar", d=-.1), x + 230, y + 310, 380, base="suporte 24h", tema=True)
seta(p(3, "reiniciar", d=.2), [[x - 40, y - 130], [x + 30, y - 170], [x + 100, y - 180]])
q.cam(t, 1, 2, 1.0, dy=-80); q.cam(p(3, "reiniciar", d=-.2), 1, 2, 1.05, dy=90, d=2.6, e="lin")

# 4 "se desligar, meu amigo, já era, já perdeu"
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("se\n*desligar...*", t + .05, x, y - 570, tam=100, tema=True)
q.foto("tomada", t + .35, x - 240, y - 190, 370, rot=-6, tema=True)
q.traco("lapide_desligou", p(4, "amigo", d=-.2), x + 250, y - 140, 400, lw=3, tema=True)
q.txt("já era", p(4, "era", d=-.2), x - 250, y + 40, tam=90)
q.gif("003_reacao_homem_gritando", p(4, "já", d=-.1), x - 240, y + 320, 330, base="eu no 1% de bateria", tema=True)
q.car("JÁ PERDEU", p(4, "perdeu", d=-.15), x + 240, y + 290, tam=64, rot=9)
seta(p(4, "desligar", d=.1), [[x - 60, y - 210], [x + 10, y - 230], [x + 80, y - 190]])
q.som(p(4, "perdeu", d=-.15), E + "boom_grave.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-80); q.cam(p(4, "amigo", d=-.2), 1, 1, 1.05, dy=90, d=2.6, e="lin")

# 5 "24 horas sem parar, não aguenta... vai pra reserva"
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("24 horas\n*sem parar*", t + .05, x, y - 570, tam=100, tema=True)
q.gif("155_dor_senhor_dois_joinhas", p(5, "24", d=-.1), x - 250, y - 110, 350, base="tudo ótimo", tema=True)
q.num("24/7", p(5, "horas", d=-.1), x + 260, y - 170, tam=120, cor=B, circ=p(5, "parar", d=-.2))
q.txt("não aguenta?", p(5, "aguenta", d=-.3), x, y + 100, tam=86)
q.traco("banco_reserva", p(5, "se", d=-.1), x + 270, y + 360, 340, lw=3, tema=True)
q.imp("reservas.jpg", p(5, "vai", d=-.2), x - 240, y + 370, 400, rot=3, leg="você, se cochilar", tema=True)
seta(p(5, "reserva", d=-.1), [[x + 40, y + 260], [x + 10, y + 240], [x - 30, y + 260]])
q.cam(t, 1, 0, 1.0, dy=-80); q.cam(p(5, "aguenta", d=-.4), 1, 0, 1.05, dy=90, d=2.8, e="lin")

# 6 "aqui é só pros titular... entendeu ou não?"
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("aqui é só\n*os titular*", t + .05, x, y - 570, tam=100, tema=True)
q.traco("camisa_titular", t + .35, x - 250, y - 160, 420, lw=3, tema=True)
q.foto("comemora", p(6, "titular", d=-.2), x + 250, y - 160, 400, rot=4, tema=True)
q.car("TITULAR ATIVO", p(6, "ativo", d=-.2), x + 120, y + 80, tam=56, rot=-7)
q.gif("222_comemoracao_jogador_comemorando", p(6, "É", d=-.1), x - 250, y + 320, 340, base="eu escalado", tema=True)
q.txt("entendeu\n*ou não?*", p(6, "ou", d=-.6), x + 240, y + 260, tam=90)
seta(p(6, "pros", d=.1), [[x - 40, y - 170], [x + 10, y - 200], [x + 60, y - 170]])
q.cam(t, 2, 0, 1.0, dy=-80); q.cam(p(6, "titular", d=-.2), 2, 0, 1.05, dy=90, d=2.6, e="lin")

q.car("CONVOCADO ✔", p(6, "ativo", d=.9), x - 10, y + 490, tam=52, rot=6)

q.cam(p(6, "ativo", d=.3), 2, 0, 1.2, dx=-120, dy=160, d=.7)
q.cam(p(6, "ativo", d=1.4), 2, 0, 1.12, dx=130, dy=200, d=.6)

# revela (sem CTA, ordem do dono)
tr = p(6, "não", d=.5)
q.revela(tr, "titular ou *reserva?*", tam=150, d=1.2)
q.som(tr + .1, E + "sting.wav", .12, dur=.7)
q.salvar(capa_ms=int((tr + 1.7) * 1000))
