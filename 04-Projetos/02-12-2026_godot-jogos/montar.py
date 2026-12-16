# Padrão 01 (Quadro), 5 células + revela. Rode da raiz: python 04-Projetos/02-12-2026_godot-jogos/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "GODOT", 4, 5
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


def fonte(s, tt):
    q.tag(s, tt, x, y + 520, tam=28, rot=0, ima=CZ)


# 0 gancho: 8 milhões, feito de graça
cena(0, "feito *de graça*", 116, p(0, "gratuito", d=-.7))
q.imp("p_buckshot.jpg", t + .35, x - 100, y - 150, 720, rot=-2, leg="Buckshot Roulette", tl=24, ima=VM)
q.car("8 MILHÕES", p(0, "milhões", d=-.15), x + 180, y + 170, tam=70, rot=-6)
q.tag("de cópias vendidas", p(0, "cópias", d=-.1), x + 180, y + 280, tam=44, rot=2, ima=AZ)
q.gif("178_surpresa_gata_chocada", p(0, "gratuito", d=-.35), x - 280, y + 330, 300, rot=-3, topo="de graça?!")
q.txt("num programa\n*gratuito*", p(0, "programa", d=-.1), x + 230, y + 400, tam=44, vel=40)
fonte("fonte: KitGuru · dez/2025", p(0, "milhões", d=.1))
# 1 o que é
cena(1, "conheça o *Godot*", 112, p(1, "estrelas", d=-.9))
q.imp("p_godot.jpg", t + .35, x - 240, y - 227, 480, rot=-2, leg="site oficial", tl=22, ima=AZ)
q.imp("p_editor.jpg", p(1, "motor", d=-.15), x + 240, y - 250, 500, rot=2, leg="o editor do Godot", tl=22, ima=VM)
for k, w in enumerate(("2D", "3D")):
    q.tag(w, p(1, "2d", d=-.1 + k * .3), x - 400 + k * 180, y + 0, tam=60, rot=(-1) ** k * 4, ima=(VD, AM)[k])
q.tag("código aberto", p(1, "aberto", d=-.2), x + 240, y - 10, tam=46, rot=-2, ima=VD)
q.imp("p_github.jpg", p(1, "estrelas", d=-.7), x - 250, y + 285, 300, rot=-1.5, ima=AZ)
q.num(121, p(1, "estrelas", d=-.5), x + 220, y + 250, suf=" mil", tam=110, cor=R, d=.5)
q.txt("estrelas", p(1, "estrelas", d=-.1), x + 220, y + 380, tam=50)
fonte("fonte: GitHub · 02/12/2026", p(1, "github", d=-.1))
# 2 sem licença, 100% seu
cena(2, "o jogo é *100% seu*", 110, p(2, "cem", d=-.5))
q.imp("p_licenca.jpg", t + .35, x, y - 215, 840, rot=1.5, leg="licença MIT, nas perguntas frequentes", tl=22, ima=VM)
for k, (w, s) in enumerate((("licença", "licença paga"), ("royalties", "royalties"))):
    tt = p(2, w, d=-.2)
    q.tag(s, tt, x - 260, y + 120 + k * 130, tam=56, rot=(-1) ** k * 2, ima=CZ)
    q.add("xis", tt + .25, x - 260, y + 160 + k * 130, s=90, lw=11, d=.2)
q.num(100, p(2, "cem", d=-.15), x + 280, y + 110, suf="%", tam=140, cor=R, d=.5)
q.txt("seu", p(2, "seu", d=-.2), x + 280, y + 240, tam=80)
q.gif("044_danca_breakdance", p(2, "seu", d=.05), x + 280, y + 410, 180, rot=-2, topo="R$ 0 de taxa")
fonte("fonte: godotengine.org · licença MIT", p(2, "licença", d=.1))
# 3 Unity cobrou, Godot dobrou
cena(3, "fugiram da *Unity*", 116, p(3, "slay", d=-.6))
q.imp("p_unity.jpg", t + .35, x - 170, y - 210, 600, rot=-2, ima=VM)
q.gif("186_rindo_cachorro_apontando_e_rindo", p(3, "cobrar", d=-.1), x + 340, y - 300, 280, rot=4, topo="taxa por instalação")
q.txt("Godot *dobrou*\nde usuários", p(3, "dobrou", d=-.2), x - 230, y + 70, tam=62, vel=40)
q.num(2, p(3, "dobrou", d=-.1), x + 330, y + 40, suf="x", tam=120, cor=R, d=.4)
q.imp("p_slay.jpg", p(3, "slay", d=-.2), x + 170, y + 335, 480, rot=2, ima=AZ)
q.tag("Slay the Spire 2 migrou", p(3, "migrou", d=-.2), x - 270, y + 330, tam=34, rot=-3, ima=VM)
fonte("fontes: Adrenaline · PC Gamer · Game World Observer", p(3, "dobrou", d=.2))
# 4 comenta
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(150, int(940 / (.8 * len(NOME)))), rot=-3)
q.tag("link no seu direct", p(F_COM, "link", d=-.3), x - 190, y - 120, tam=54, rot=-2, ima=VM)
q.lin(p(F_COM, "link", d=.1), [[x - 20, y - 90], [x + 140, y + 10]], lw=9, seta=True, d=.3, cor=R)
q.imp("p_godot.jpg", p(F_COM, "envio", d=-.2), x + 200, y + 180, 560, rot=3, ima=AZ)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *GODOT*", tam=250)
q.C[-1]["z"] = .32
a, b = q.cel(1, 0); q.imp("p_editor.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 1); q.imp("p_buckshot.jpg", tr + .6, a, b - 150, 820, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
