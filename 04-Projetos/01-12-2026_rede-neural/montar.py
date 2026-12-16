# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_rede-neural/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("o neurônio\ne o seu *EX*", -2, x, y - 560, tam=110)
q.imp("p_bateria.jpg", -1, x - 250, y - 110, 430, rot=-3, leg="Marinha dos EUA, 1958*", tl=36)
q.foto("cachorro", -1, x + 270, y - 60, 430, rot=3)
q.add("cartao", p(0, "anunciou", d=-.3), x - 225, y + 330, w=520, pad=26, tam=50, titulo="ela ia…", ct=R, rot=-2, linhas=["andar", "falar", "ter consciência"])
q.car("EM 1958", p(0, "1958", d=-.1), x + 270, y + 180, tam=72, rot=-5)
q.gif("198_confuso_cachorro_com_interrogacao", p(0, "consciência", d=-.2), x + 285, y + 385, 400, base="já agora?")
q.tag("New York Times, 08/07/1958 · *foto ilustrativa", p(0, "máquina"), x, y + 552, tam=28)
q.cam(0, 0, 0, 1.1, dy=-110, rot=-1); q.cam(p(0, "máquina", d=-.3), 0, 0, 1.02, d=.9, dy=110, rot=.5)

# 1 demonstração
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("na *demonstração*", t + .05, x, y - 560, tam=105, vel=32)
q.imp("p_ibm704.jpg", t + .35, x - 250, y - 190, 430, rot=-2, leg="IBM, anos 50", tl=36)
q.num(50, p(1, "50", d=-.15), x + 270, y - 400, suf="", tam=200, cor=R, d=.4)
q.txt("tentativas", p(1, "tentativas", d=-.15), x + 270, y - 180, tam=80, vel=26)
q.foto("placa", p(1, "esquerda", d=-.2), x + 145, y + 60, 200)
q.foto("placa", p(1, "direita", d=-.2), x + 375, y + 60, 200, esp=True)
q.txt("*aprendeu!*", p(1, "aprendeu", d=-.1), x - 250, y + 50, tam=76, vel=26)
q.imp("p_volante.jpg", p(1, "Já", d=-.2), x - 245, y + 325, 400, rot=-2, leg="“é à direita, né?”", tl=40)
q.balao("a outra\ndireita!", p(1, "motorista", d=-.25), x + 290, y + 330, tam=72, rabo="20%")
q.tag("Universidade Cornell · cartões marcados à esquerda ou à direita", p(1, "distinguir"), x, y + 552, tam=28)
q.cam(t, 0, 1, 1.03, dy=-130, rot=.5); q.cam(p(1, "aprendeu", d=-.2), 0, 1, 1.03, dy=100, rot=-.5)

# 2 perceptron
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*PERCEPTRON*", t + .05, x, y - 560, tam=120, vel=26)
q.imp("p_mark.jpg", t + .3, x, y - 90, 660, rot=-1, leg="Mark I, a versão em máquina", tl=40)
q.imp("p_gatod.jpg", p(2, "avô", d=-.1), x - 255, y + 385, 400, rot=-3, leg="o neto", tl=42)
q.car("VOVÔ DA IA", p(2, "avô"), x + 255, y + 375, tam=62, rot=-6)
q.txt("ideia *simples*", p(2, "ideia", d=-.1), x + 265, y + 470, tam=66, vel=26)
q.cam(t, 0, 2, 1.03, dy=-120, rot=-.5); q.cam(p(2, "redes", d=-.2), 0, 2, 1.0, dy=90, rot=.5)

# 3 neurônio artificial
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("1 neurônio *artificial*", t + .05, x, y - 560, tam=84, vel=34)
for k, (n, w_) in enumerate([("3", "× 2"), ("1", "× 5"), ("4", "× −1")]):
    yy = y - 330 + k * 165; tk = p(3, "recebe", d=-.1) + k * .18
    box(tk, x - 420, yy, 150, 120, lw=8, d=.25); q.txt(n, tk + .05, x - 420, yy - 55, tam=92, vel=20)
    q.lin(p(3, "peso", d=-.1) + k * .15, [[x - 335, yy], [x - 10, y - 165 + (k - 1) * 45]], cor=B, lw=8, d=.3)
    q.txt(w_, p(3, "peso", d=0) + k * .15, x - 190, yy - 95 + (0, 20, 55)[k], tam=64, cor=R, vel=20)
box(p(3, "soma", d=-.25), x + 110, y - 165, 220, 260, lw=10, hach="#c9b48a", d=.3)
q.txt("soma\n= 7", p(3, "soma", d=-.15), x + 110, y - 255, tam=80, vel=24)
q.lin(p(3, "decide", d=-.1), [[x + 230, y - 165], [x + 300, y - 165]], cor=R, lw=12, seta=True, d=.3)
q.txt("passa?", p(3, "decide", d=0), x + 420, y - 220, tam=62, cor=R, vel=22)
q.tag("exemplo simplificado nosso", p(3, "números"), x - 230, y + 100, tam=30)
q.foto("balanca", p(3, "peso", d=.1), x - 260, y + 355, 400, rot=-3)
q.imp("p_neuronio.jpg", p(3, "decide", d=.1), x + 250, y + 350, 320, rot=3, leg="o de verdade", tl=38)
q.cam(t, 1, 2, 1.0, dy=-110, rot=.4); q.cam(p(3, "soma", d=-.3), 1, 2, 1.0, dy=60, rot=-.4)

# 4a a festa
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("você vai na *festa*?", t + .05, x, y - 560, tam=96, vel=34)
q.imp("p_festa.jpg", t + .35, x - 245, y - 200, 450, rot=-2, leg="a festa", tl=40)
q.gif("221_comemoracao_danca_em_festa", t + .6, x + 290, y - 165, 255)
q.foto("pizza", p(4, "comida", d=-.2), x - 350, y + 220, 310, rot=-4)
q.txt("*+10*", p(4, "dez", d=-.2), x - 350, y + 400, tam=120, cor=B, vel=14)
q.imp("p_presente.jpg", p(4, "amigo", d=-.2), x - 10, y + 180, 190, rot=2, leg="amigo secreto", tl=30)
q.txt("−3", p(4, "três", d=-.2), x - 10, y + 400, tam=110, cor=R, vel=14)
q.foto("peso", p(4, "ex", d=-.2), x + 350, y + 190, 270, rot=4)
q.txt("*−1000*", p(4, "mil", d=-.2), x + 350, y + 400, tam=110, cor=R, vel=14)
q.tag("seu ex vai", p(4, "ex", d=-.1), x + 350, y + 30, tam=40)
q.tag("exemplo nosso", p(4, "dez"), x, y + 545, tam=28)
q.cam(t, 1, 1, 1.03, d=.6, dy=-130, rot=-.4); q.cam(p(4, "comida", d=-.3), 1, 1, 1.02, dy=110, rot=.4)

# 4b soma tudo
x, y = q.cel(1, 0); t1 = p(4, "Soma", d=-.35)
q.txt("10 − 3 − 1000 =", t1, x, y - 560, tam=96, vel=50)
q.txt("*−993*", p(4, "tudo", d=-.2), x, y - 430, tam=180, vel=22)
q.imp("p_sofa.jpg", t1 + .35, x - 235, y + 50, 500, rot=-2, leg="sua noite", tl=42)
q.foto("bigode", p(4, "Fica", d=-.2), x + 280, y + 20, 420, rot=3)
q.car("FICA EM CASA", p(4, "casa", d=-.1), x - 20, y + 400, tam=100, rot=-5)
q.cam(t1, 1, 0, 1.04, d=.5, dy=-110, rot=.4); q.cam(p(4, "casa", d=-.1), 1, 0, 1.02, d=.6, dy=60, rot=-.5)

# 5a camadas
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("agora em *camadas*", t + .05, x, y - 560, tam=96, vel=34)
XS = [-380, -125, 125, 380]; NS = [3, 4, 4, 1]
pos = [[(x + cx, y - 200 + (k - (n - 1) / 2) * 112) for k in range(n)] for cx, n in zip(XS, NS)]
for c in range(3):
    for a in pos[c]:
        for b in pos[c + 1]: q.lin(t + .9 + c * .2, [[a[0] + 45, a[1]], [b[0] - 45, b[1]]], cor=G, lw=3, d=.3)
for c in range(4):
    for a in pos[c]: box(t + .3 + c * .15, a[0], a[1], 80, 80, lw=8, hach=("#9fb7e0", "#c9b48a", "#c9b48a", "#e0a39f")[c], d=.2)
q.imp("p_bordas.jpg", p(5, "bordas", d=-.3), x - 250, y + 265, 410, rot=-2, leg="1º: bordas", tl=44)

for k, (dx, dy, w, h) in enumerate([(160, 190, 150, 200), (370, 190, 150, 200), (265, 400, 240, 110)]):
    box(p(5, "formas", d=-.3) + k * .12, x + dx, y + dy, w, h, lw=9, hach=("#9fb7e0", "#9fb7e0", "#e0a39f")[k], d=.2)
q.txt("2º: *formas*", p(5, "formas", d=-.2), x + 265, y + 470, tam=60, vel=26)
q.tag("simplificado", t + 1, x - 400, y + 545, tam=28)
q.cam(t, 2, 0, 1.03, d=.6, dy=-140, rot=.4); q.cam(p(5, "bordas", d=-.4), 2, 0, 1.02, dy=110, rot=-.4)
# 5b gato
x, y = q.cel(2, 1); t1 = p(5, "última", d=-.3)
q.txt("a última diz:", t1, x, y - 560, tam=96, vel=40)
q.txt("*GATO*", p(5, "gato", d=-.2), x, y - 440, tam=190, vel=22)
q.imp("p_gatob.jpg", t1 + .25, x - 245, y + 30, 480, rot=-2, leg="entrada", tl=42)
q.foto("gatoc", p(5, "gato", d=-.1), x + 260, y - 30, 480, rot=2)
q.gif("111_engracado_gato_andando_em_pe", p(5, "gato", d=.05), x + 270, y + 360, 270, base="descobriram")
q.cam(t1, 2, 1, 1.02, d=.5, dy=-40, rot=.4)

# 6 erro volta
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("*errou?* volta", t + .05, x, y - 560, tam=115, vel=30)
for k, (nm, cx) in enumerate([("entrada", -340), ("meio", 0), ("saída", 340)]):
    box(t + .25 + k * .1, x + cx, y - 300, 250, 130, lw=9, hach=("#9fb7e0", "#c9b48a", "#e0a39f")[k], d=.25)
    q.txt(nm, t + .3 + k * .1, x + cx, y - 338, tam=56, vel=26)
q.lin(p(6, "volta", d=-.1), [[x + 340, y - 210], [x + 340, y - 150], [x + 20, y - 150]], cor=R, lw=12, seta=True, d=.45)
q.lin(p(6, "frente", d=-.2), [[x - 20, y - 150], [x - 340, y - 150], [x - 340, y - 210]], cor=R, lw=12, seta=True, d=.45)
q.txt("ajusta *cada peso*", p(6, "ajusta", d=-.1), x, y - 120, tam=84, vel=34)
q.imp("p_reuniao.jpg", p(6, "volta", d=-.1), x - 245, y + 190, 500, rot=-2, leg="reunião de feedback", tl=38)
q.gif("213_vergonha_grupo_mao_na_testa", p(6, "feedback", d=-.2), x + 270, y + 165, 430, base="a nossa")
q.car("SÓ ESSA FUNCIONA", p(6, "funciona", d=-.25), x, y + 465, tam=70, rot=-3)
q.tag("retropropagação · Google para Desenvolvedores", p(6, "ajusta"), x, y + 548, tam=28)
q.cam(t, 2, 2, 1.03, d=.6, dy=-150, rot=-.4); q.cam(p(6, "ajusta", d=-.2), 2, 2, 1.01, dy=90, rot=.4)

# 7 ninguém escreveu
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("a regra do *gato*", t + .05, x, y - 560, tam=105, vel=34)
q.add("cartao", t + .35, x - 240, y - 215, w=490, pad=32, tam=52, titulo="regra do gato", ct=R, rot=-2, linhas=["(ninguém", "escreveu)"])
q.gif("187_rindo_gato_apontando_e_rindo", p(7, "ninguém", d=-.1), x + 270, y - 190, 400)
q.txt("ficou nos *pesos*", p(7, "espalhada", d=-.3), x, y + 60, tam=92, vel=30)
for k, n in enumerate(["0,82", "−1,3", "0,07", "2,41", "−0,5", "1,18", "0,33", "−2,2"]):
    xx, yy = x - 370 + (k % 4) * 245, y + 230 + (k // 4) * 95
    q.txt(n, p(7, "escreveu", d=-.1) + k * .22, xx, yy, tam=66, cor=(B, G, R)[k % 3], vel=20)

q.tag("números ilustrativos", p(7, "pesos", d=-.2), x, y + 480, tam=32)
q.cam(t, 3, 2, 1.03, d=.6, dy=-130, rot=.4); q.cam(p(7, "espalhada", d=-.35), 3, 2, 1.03, dy=70, rot=-.4)

# 8a cérebro
x, y = q.cel(3, 1); t = q.ini[8]
q.txt("igual ao *cérebro*?", t + .05, x, y - 560, tam=100, vel=34)
q.imp("p_cerebro.jpg", t + .35, x - 255, y - 195, 360, rot=-2, leg="o seu (modelo)", tl=40)
q.car("SÓ INSPIRADA", p(8, "inspirada", d=-.1), x + 258, y - 330, tam=54, rot=-5)
q.num(86, p(8, "86", d=-.15), x + 260, y - 220, suf=" bi", tam=170, cor=R, d=.4)
q.txt("de neurônios", p(8, "neurônios", d=-.15), x + 260, y - 20, tam=72, vel=26)
q.foto("suzana", p(8, "conta", d=-.35), x - 250, y + 335, 255)
q.txt("Suzana\nHerculano-\nHouzel", p(8, "Suzana", d=-.1), x + 230, y + 120, tam=86, vel=28)
q.tag("neurocientista · artigo de 2009", p(8, "Suzana", d=.3), x + 225, y + 455, tam=28)
q.cam(t, 3, 1, 1.03, d=.6, dy=-130, rot=-.4); q.cam(p(8, "conta", d=-.1), 3, 1, 1.02, dy=100, rot=.4)
# 8b 20 watts
x, y = q.cel(3, 0); t1 = p(8, "gasta", d=-.35)
q.txt("e gasta uns", t1, x, y - 560, tam=90, vel=40)
q.num(20, p(8, "20", d=-.15), x, y - 450, suf=" watts", tam=170, cor=R, d=.3)
q.imp("p_lamp.jpg", t1 + .3, x - 300, y + 50, 300, rot=-2, leg="lâmpada fraca", tl=38)
q.conversa("Seu cérebro, 3h", [("ele", "lembra do ex?", p(8, "ainda", d=-.25)), ("eu", "são só 20 watts", p(8, "lembrar", d=.3))], p(8, "20", d=-.1), x + 230, y - 50, 520)

q.tag("estimativa · Instituto de Padrões e Tecnologia dos EUA", p(8, "watts"), x, y + 570, tam=28)
q.imp("p_cama.jpg", p(8, "ainda", d=-.3), x + 240, y + 375, 340, rot=2, leg="3h da manhã", tl=38)
q.car("EX: −1000", p(8, "ex", d=-.3), x - 280, y + 440, tam=64, rot=-6)
q.cam(t1, 3, 0, 1.03, d=.5, dy=-120, rot=.4); q.cam(p(8, "ainda", d=-.2), 3, 0, 1.02, d=.7, dy=80, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "o neurônio e o *EX*", tam=210)
q.salvar(cta=p(9, "segue", d=-.1))
