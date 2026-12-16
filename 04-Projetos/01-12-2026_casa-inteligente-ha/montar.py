# Padrão 01 (Quadro), 7 células + revela. Rode da raiz: python 04-Projetos/01-12-2026_casa-inteligente-ha/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "HOME ASSISTANT", 6, 7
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


# 0 cinco apps
cena(0, "5 apps pra *1 lâmpada*?", 100, p(0, "acender", d=-.3))
q.imp("p_celular.jpg", t + .35, x - 190, y - 200, 560, rot=-2, ima=VM)
q.imp("p_lampada.jpg", p(0, "lâmpada", d=-.3), x + 330, y - 250, 320, rot=5)
for k, s in enumerate(("app da lâmpada", "app da tomada", "app do ar", "app da câmera")):
    q.tag(s, p(0, "cinco", d=-.1 + k * .25), x - 270, y + 90 + k * 115, tam=46, rot=(-1) ** k * 2, ima=(AZ, VM, VD, AM)[k])
q.gif("205_confuso_muito_confuso", p(0, "acender", d=-.2), x + 290, y + 300, 380, rot=2)
# 1 Home Assistant
cena(1, "conheça o *Home Assistant*", 96, p(1, "populares", d=-.5))
q.imp("p_github.jpg", t + .35, x, y - 190, 900, rot=-1.5, ima=VM)
q.tag("código aberto", p(1, "código", d=-.2), x - 250, y + 230, tam=58, rot=-2, ima=VD)
q.car("TOP DO GITHUB", p(1, "populares", d=-.2), x + 210, y + 320, tam=60, rot=-5)
q.txt("um dos mais *populares*\ndo planeta", p(1, "planeta", d=-.4), x, y + 440, tam=62, vel=40)
# 2 painel só
cena(2, "tudo num *painel só*", 110, p(2, "câmera", d=-.3))
q.imp("p_ha.jpg", t + .35, x + 230, y - 160, 560, rot=2, leg="demonstração oficial", tl=26, ima=AZ)
for k, (w, s) in enumerate((("lâmpada", "lâmpada"), ("tomada", "tomada"), ("câmera", "câmera"), ("cafeteira", "cafeteira"))):
    q.tag(s, p(2, w, d=-.2), x - 330, y - 400 + k * 120, tam=50, rot=(-1) ** k * 2, ima=(AM, AZ, VM, CZ)[k])
q.txt("de *marcas diferentes*", p(2, "marcas", d=-.2), x, y + 200, tam=80, vel=36)
q.car("1 PAINEL SÓ", p(2, "painel", d=-.2), x, y + 400, tam=96, rot=-4)
# 3 sem nuvem
cena(3, "funciona *sem internet*", 100, p(3, "caiu", d=-.4))
q.txt("roda na *sua casa*", t + .35, x - 200, y - 390, tam=74, vel=36)
q.txt("nuvem", p(3, "nuvem", d=-.1), x + 300, y - 400, tam=96)
q.add("xis", p(3, "nuvem", d=.25), x + 300, y - 345, s=120, lw=12, d=.2)
q.imp("p_ha2.jpg", p(3, "casa", d=-.1), x - 230, y - 20, 480, rot=-2, ima=VM)
q.gif("018_reacao_mulher_surpresa", p(3, "caiu", d=-.1), x + 280, y + 0, 340, rot=2, topo="caiu a internet")
q.car("A LUZ ACENDE", p(3, "acende", d=-.2), x, y + 400, tam=100, rot=-3)
# 4 rotinas
cena(4, "a casa *obedece*", 110, p(4, "chegou", d=-.3))
q.txt("saiu", t + .35, x - 270, y - 420, tam=96, cor=B)
q.tag("tudo desliga", p(4, "desliga", d=-.2), x - 270, y - 270, tam=54, rot=-2, ima=VM)
q.txt("chegou", p(4, "chegou", d=-.1), x + 270, y - 420, tam=96, cor=R)
q.tag("luz acende", p(4, "luz", d=-.2), x + 270, y - 270, tam=54, rot=2, ima=AM)
q.tag("ar gelando", p(4, "gelando", d=-.4), x + 270, y - 160, tam=54, rot=-2, ima=AZ)
q.lin(t + .5, [[x, y - 420], [x + 4, y - 120]], lw=8, d=.4)
q.conversa("Casa", [("ele", "Bem-vindo! Ar em 21 °C", p(4, "gelando", d=-.2)), ("eu", "casa, eu te amo", p(4, "gelando", d=.6))], p(4, "chegou", d=.2), x, y + 140, 600)
# 5 dois milhões
cena(5, "quem já *usa*", 110, p(5, "graça", d=-.4))
q.num(2, p(5, "dois", d=-.15), x, y - 420, pre="+ de ", suf=" milhões", tam=130, cor=R, d=.5)
q.txt("de casas", p(5, "casas", d=-.1), x, y - 220, tam=90, vel=30)
q.car("DE GRAÇA", p(5, "graça", d=-.25), x - 120, y + 40, tam=90, rot=-6)
q.gif("006_reacao_amigos_comemorando", p(5, "graça", d=.05), x + 280, y + 330, 340, rot=2)
q.tag("estimativa da Open Home Foundation, 2025", t + .6, x, y + 550, tam=30)
# 6 comenta
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(120, int(1000 / (.8 * len(NOME)))), rot=-3)
q.conversa("Comentários", [("eu", NOME, p(F_COM, "comenta", d=.6)), ("ele", "Te mandei o link no direct!", p(F_COM, "link", d=.1))], t + .35, x, y - 60, 640)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *HOME ASSISTANT*", tam=230)
q.C[-1]["z"] = .32
a, b = q.cel(2, 1); q.imp("p_github.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 2); q.imp("p_ha.jpg", tr + .6, a, b - 150, 700, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
