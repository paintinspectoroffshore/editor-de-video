# Padrão 01 com figuras em PIXEL ART (pixelar.py, Noto Emoji). Rode: python padrao01.py previa futuro-30-anos
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
F_CTA = 5
_k = -1


def cena(f, titulo, tam=110, meio=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36)
    if f: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)


def px(nome, tt, xx, yy, w, rot=0):  # figura pixel: sem polaroid, giro leve
    q.foto(nome, tt, xx, yy, w, rot=rot)


# 0 gancho
cena(0, "daqui a *30 anos*?", 120, meio=p(0, "gênios", d=-.3))
px("bola", -1, x - 260, y - 220, 340, rot=-3)
px("idoso", .35, x + 270, y - 280, 320, rot=4)
q.balao("eu em 2056", .6, x + 240, y - 60, tam=56, rabo="70%")
q.txt("2026 → *2056*", p(0, "trinta", d=-.2), x, y + 120, tam=120, centro=True, vel=30)
px("cabeca", p(0, "cravaram", d=-.3), x - 270, y + 400, 240, rot=-4)
q.car("JÁ CRAVARAM", p(0, "cravaram", d=-.1), x + 200, y + 380, tam=60, rot=-6)
# 1 Hassabis
cena(1, "curar *todas* as doenças", meio=p(1, "dez", d=-.4))
q.tag("Demis Hassabis · Google DeepMind · Nobel", t + .3, x, y - 430, tam=42, rot=-1.5, ima=AZ)
px("dna", t + .4, x - 270, y - 180, 300, rot=-4)
px("pilula", p(1, "curar", d=-.2), x + 260, y - 180, 280, rot=8)
px("cientista", p(1, "inteligência", d=-.1), x, y - 170, 250)
q.txt("em uns", p(1, "dez", d=-.3), x, y + 50, tam=56, centro=True)
q.num(10, p(1, "dez", d=-.1), x, y + 190, suf=" anos", tam=150, cor=R, d=.25)
q.txt("(estimativa dele)", p(1, "anos", d=.2), x, y + 340, tam=44, centro=True, cor="cinza")
q.tag("60 Minutes (CBS) e Olhar Digital · 2025", p(1, "anos", d=.3), x, y + 515, tam=28)
# 2 Musk
cena(2, "mais *robô* que gente", meio=p(2, "quarenta", d=-.4))
q.tag("Elon Musk · Tesla e SpaceX", t + .3, x, y - 430, tam=46, rot=2, ima=CZ)
for k in range(3):
    px("robo", p(2, "robôs", d=-.25 + k * .15), x - 330 + k * 330, y - 190, 260, rot=(-1) ** k * 4)
px("idoso", p(2, "gente", d=-.1), x - 300, y + 200, 200, rot=-6)
q.txt("robôs *>* humanos", p(2, "gente", d=.1), x + 140, y + 130, tam=72, centro=True, vel=30)
q.txt("*2040*", p(2, "quarenta", d=-.2), x + 140, y + 300, tam=150, vel=20)
q.tag("Olhar Digital, 30/10/2024", p(2, "quarenta", d=.4), x, y + 515, tam=28)
# 3 Kurzweil
cena(3, "*2045*: viramos máquina", meio=p(3, "toma", d=-.3))
q.tag("Ray Kurzweil · futurista, ex-Google", t + .3, x, y - 430, tam=42, rot=-2, ima=AM)
px("cerebro", p(3, "gente", d=-.2), x - 280, y - 200, 320, rot=-3)
q.lin(p(3, "funde", d=-.2), [[x - 90, y - 200], [x + 90, y - 200]], lw=9, seta=True, d=.3, cor=R)
px("nuvem", p(3, "máquinas", d=-.3), x + 290, y - 200, 330, rot=3)
q.txt("cérebro ligado à *nuvem*", p(3, "máquinas"), x, y - 20, tam=56, centro=True, vel=40)
for k in range(3):
    px("pilula", p(3, "cem", d=-.3 + k * .12), x - 360 + k * 150, y + 260, 170, rot=-30 + k * 30)
q.num(100, p(3, "cem", d=-.1), x + 200, y + 190, tam=130, cor=R, d=.25)
q.txt("suplementos por dia", p(3, "suplementos", d=.1), x + 200, y + 320, tam=46, centro=True)
q.tag("Xataka Brasil e PBS", p(3, "chegar", d=.2), x, y + 515, tam=28)
# 4 Gates
cena(4, "e o *humano*?", meio=p(4, "qual", d=-.4))
q.tag("Bill Gates · Microsoft", t + .3, x, y - 395, tam=48, rot=1.5, ima=CZ)
px("sofa", p(4, "humanos", d=-.2), x - 250, y - 150, 380, rot=-2)
px("dormindo", p(4, "necessários", d=-.2), x + 290, y - 230, 260, rot=6)
q.txt("não *necessário*\npra maioria das coisas", p(4, "necessários"), x, y + 60, tam=60, centro=True, vel=40)
q.balao("qual chega primeiro?", p(4, "qual", d=-.1), x - 80, y + 300, tam=62, rabo="80%")
px("rindo", p(4, "primeiro", d=.1), x + 320, y + 290, 190, rot=8)
q.tag("The Tonight Show (NBC) · fev/2025", p(4, "coisas", d=.2), x, y + 515, tam=28)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "o futuro *já começou*", tam=230)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=45.0)
