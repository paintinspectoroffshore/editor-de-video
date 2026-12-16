# Padrão 01 mesclado: fotos reais + memes + figuras PIXEL ART (pixelar.py v2, paleta da ref.). Rode: python padrao01.py previa dia-em-2050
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


# 0 acordar
cena(0, "um dia em *2050*", 120, meio=p(0, "musk", d=-.3))
q.foto("despertador", -1, x - 300, y - 290, 270, rot=-6, bug=.2)
q.car("07:00", .3, x - 300, y - 50, tam=84, rot=-5)
q.foto("optimus", p(0, "robô", d=-.25), x + 310, y - 10, 220, rot=2)
q.gif("042_desenho_robozinho_acenando", p(0, "acorda", d=-.2), x - 290, y + 300, 300, rot=-3, topo="bom dia, humano")
q.tag("Elon Musk · Tesla", p(0, "musk", d=-.1), x - 40, y + 130, tam=48, rot=2, ima=CZ)
q.txt("mais robô que gente\nem *2040*", p(0, "gente", d=-.1), x + 150, y + 370, tam=54, centro=True, vel=40)
q.tag("Olhar Digital, 30/10/2024", p(0, "quarenta", d=.3), x, y + 515, tam=28)
# 1 check-up
cena(1, "check-up por *IA*", meio=p(1, "curar", d=-.3))
q.foto("cafe", t + .35, x - 310, y - 330, 250, rot=-4)
q.foto("estetoscopio", p(1, "inteligência", d=-.1), x - 30, y - 300, 250, rot=5)
q.foto("hassabis", p(1, "hassabis", d=-.25), x + 300, y - 190, 300, rot=3)
q.tag("Demis Hassabis · Google DeepMind · Nobel", p(1, "hassabis"), x - 40, y - 10, tam=40, rot=-1.5, ima=AZ)
q.txt("curar *todas* as doenças", p(1, "curar", d=-.1), x, y + 140, tam=70, centro=True, vel=40)
q.foto("coracao", p(1, "doenças", d=-.3), x - 320, y + 340, 210, rot=-5)
q.gif("150_susto_lingua_para_fora_arco_iris", p(1, "doenças", d=.1), x + 260, y + 340, 300, rot=3)
q.tag("60 Minutes (CBS) e Olhar Digital · 2025", p(1, "doenças", d=.4), x, y + 515, tam=28)
# 2 trabalho
cena(2, "e o *trabalho*?", meio=p(2, "reunião", d=-.3))
q.foto("laptop", t + .35, x - 280, y - 280, 340, rot=-3)
q.foto("gates", p(2, "gates", d=-.25), x + 290, y - 200, 300, rot=3)
q.car("DISPENSADO", p(2, "necessário", d=-.1), x - 220, y - 160, tam=56, rot=-9)
q.txt("não *necessário* pra\nmaioria das coisas", p(2, "necessário"), x, y + 60, tam=58, centro=True, vel=40)
q.gif("226_trabalho_cachorro_deitado_com_notebook", p(2, "reunião", d=-.2), x - 250, y + 340, 330, rot=-3, base="reunião em 2050")
q.foto("drink", p(2, "quiser", d=-.2), x + 230, y + 330, 170, rot=8)
q.foto("oculos", p(2, "quiser", d=.1), x + 390, y + 380, 170, rot=-6)
q.tag("The Tonight Show (NBC) · fev/2025", p(2, "quiser", d=.4), x, y + 515, tam=28)
# 3 cérebro na nuvem
cena(3, "pensou, a *nuvem* respondeu", meio=p(3, "trinta", d=-.4))
q.foto("lampada", p(3, "pensa", d=-.2), x - 320, y - 300, 230, rot=-5)
q.lin(p(3, "nuvem", d=-.3), [[x - 190, y - 300], [x - 60, y - 300]], lw=8, seta=True, d=.3, cor=R)
q.foto("globo", p(3, "nuvem", d=-.1), x + 40, y - 300, 240, rot=4)
q.foto("kurzweil", p(3, "kurzweil", d=-.25), x + 330, y - 170, 270, rot=3)
q.tag("Ray Kurzweil · futurista", p(3, "kurzweil"), x + 220, y + 20, tam=36, rot=2, ima=AM)
q.txt("cérebro ligado à *internet*", p(3, "cérebro", d=-.1), x - 120, y + 140, tam=56, centro=True, vel=40)
q.txt("nos *anos 2030*", p(3, "trinta", d=-.2), x + 170, y + 290, tam=84, centro=True, vel=30)
q.gif("043_desenho_cabeca_3d_olhando", p(3, "internet", d=-.1), x - 300, y + 390, 250, rot=-3)
q.tag("Xataka Brasil e PC Gamer", p(3, "trinta", d=.4), x, y + 515, tam=28)
# 4 150 anos
cena(4, "você aos *150*", meio=p(4, "qual", d=-.4))
q.foto("bolo", t + .35, x - 290, y - 280, 290, rot=-4)
q.num(150, p(4, "cento", d=-.1), x + 160, y - 300, suf=" anos", tam=140, cor=R, d=.3)
q.foto("idosa", p(4, "cinquenta", d=.1), x - 300, y + 70, 230, rot=5)
q.foto("amodei", p(4, "dario", d=-.25), x + 270, y + 40, 250, rot=-3)
q.tag("Dario Amodei · Anthropic", p(4, "dario"), x + 200, y + 230, tam=38, rot=2, ima=CZ)
q.foto("ampulheta", p(4, "possível", d=-.2), x - 330, y + 340, 170, rot=-8)
q.balao("qual você quer primeiro?", p(4, "qual", d=-.1), x + 70, y + 380, tam=58, rabo="15%")
q.tag("ensaio Machines of Loving Grace · out/2024", p(4, "primeiro", d=.2), x, y + 515, tam=26)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "o futuro é *logo ali*", tam=230)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=45.0)
