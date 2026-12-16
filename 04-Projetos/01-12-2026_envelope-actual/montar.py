# Padrão 01 (Quadro), 7 células + revela. Rode da raiz: python 04-Projetos/01-12-2026_envelope-actual/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "ACTUAL", 5, 6
_k = -1


def cena(f, titulo, tam=110, meio=None, t0=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f] if t0 is None else t0; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f or t0 else -2, x, y - 570, tam=tam, vel=36)
    if f or t0: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)


# 0 sumiço
cena(0, "o *sumiço* do salário", 110, p(0, "levou", d=-.5))
q.foto("cel_banco", t + .35, x - 290, y - 40, 300, rot=-3)
q.foto("cel_banco2", p(0, "some", d=-.3), x - 290, y - 40, 300, rot=-3)
q.imp("p_carteira.jpg", p(0, "some", d=.1), x + 260, y - 280, 420, rot=4)
q.gif("203_confuso_caranguejo_desorientado", p(0, "levou", d=-.3), x + 260, y + 120, 340, rot=-2, topo="cadê?")
q.car("QUEM LEVOU?", p(0, "levou", d=-.1), x + 120, y + 440, tam=84, rot=-5)
# 1 sem emprego
cena(1, "dinheiro *sem emprego*", 104, p(1, "dinheiro", d=-.4))
q.txt("não é (só)\nquanto você *ganha*", t + .35, x - 230, y - 400, tam=58, vel=40)
q.gif("233_trabalho_preciso_desse_emprego", p(1, "ganha", d=-.1), x + 290, y - 220, 360, rot=3)
q.txt("seu dinheiro\n*não tem emprego*", p(1, "emprego", d=-.5), x, y + 160, tam=96, vel=34)
q.tag("e vai embora atrás de qualquer boleto", p(1, "emprego", d=.3), x, y + 520, tam=38, rot=-1.5, ima=VM)
# 2a método
cena(2, "o método do *envelope*", 110, p(2, "função", d=-.4))
q.imp("p_envelope.jpg", t + .35, x - 230, y - 200, 480, rot=-2, leg="envelope de 1907, Rijksmuseum", tl=24, ima=VM)
q.txt("cada real\nganha uma\n*função*", p(2, "real", d=-.2), x + 270, y - 400, tam=74, vel=36)
q.tag("só o que já está na conta", p(2, "conta", d=-.3), x, y + 150, tam=50, rot=2, ima=AZ)
q.car("ACTUAL BUDGET", p(2, "actual", d=-.1), x, y + 330, tam=80, rot=-4)
# 2b envelopes
cena(2, "*aluguel*, mercado, lazer", 96, t0=p(2, "aluguel", d=-.3))
for k, (w, s, v, cor) in enumerate((("aluguel", "aluguel", "R$ 1.200", AZ), ("mercado", "mercado", "R$ 700", VD), ("lazer", "lazer", "R$ 300", AM))):
    tt = p(2, w, d=-.2); xx = x - 340 + k * 340
    q.add("caixa", tt, xx - 150, y - 400, w=300, h=190, lw=8, d=.35)
    q.txt(s, tt + .1, xx, y - 380, tam=56); q.txt(v, tt + .25, xx, y - 300, tam=50, cor=R)
q.imp("p_actual.jpg", t + .35, x, y + 120, 760, rot=1.5, leg="tela do Actual Budget (exemplo)", tl=24, ima=VM)
# 3 estourou
cena(3, "*estourou* o lazer?", 110, p(3, "pagar", d=-.6))
q.gif("158_dor_enxaqueca", t + .35, x - 250, y - 230, 360, rot=-2)
q.add("caixa", p(3, "lazer", d=-.2), x + 60, y - 420, w=430, h=150, lw=8, d=.35)
q.txt("lazer: *−R$ 80*", p(3, "lazer", d=0), x + 275, y - 395, tam=54)
q.txt("mercado", p(3, "envelope", d=-.4), x + 275, y - 90, tam=60, cor=B)
q.lin(p(3, "envelope", d=-.1), [[x + 275, y - 120], [x + 275, y - 250]], lw=9, seta=True, d=.3, cor=R)
q.txt("você vê na hora\n*o que deixou de pagar*", p(3, "hora", d=-.2), x, y + 180, tam=72, vel=40)
# 4 estrelas
cena(4, "feito por *gente de verdade*", 92, p(4, "graça", d=-.6))
q.imp("p_github.jpg", t + .35, x, y - 190, 900, rot=-1.5, ima=VM)
q.tag("centenas de colaboradores", p(4, "centenas", d=-.2), x - 170, y + 230, tam=46, rot=-2, ima=AZ)
q.tag("grátis", p(4, "graça", d=-.2), x + 340, y + 230, tam=56, rot=2, ima=VD)
q.txt("seus dados *no seu aparelho*", p(4, "aparelho", d=-.5), x, y + 380, tam=60, vel=40)
# 5 comenta (sem celular: carimbo + balão + meme)
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(150, int(1000 / (.8 * len(NOME)))), rot=-3)
q.balao("te envio o link\nno direct", p(F_COM, "envio", d=-.1), x - 230, y - 60, tam=54, rabo="20%")
q.gif("032_desenho_esqueleto_dancando", p(F_COM, "link", d=-.2), x + 280, y + 0, 320, rot=3, topo="orçamento em dia")
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *ACTUAL*", tam=250)
q.C[-1]["z"] = .32
a, b = q.cel(2, 1); q.imp("p_github.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 2); q.imp("p_actual.jpg", tr + .6, a, b - 150, 820, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
