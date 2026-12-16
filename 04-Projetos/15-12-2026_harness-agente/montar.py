# HARNESS DE UM AGENTE — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
# Modelo oficial (copiado pelo `padrao01.py novo`). Origem: 04-Projetos/10-12-2026_clever-hans/montar.py.
# Troque textos, palavras-âncora de p(cena, "palavra"), fotos (assets/fotos), memes (memes.py) e receitas 3D (q.obj).
# TRAÇO FINO PADRÃO (12/12/2026, dono): toda cena tem 1+ desenho q.traco(nome, t, x, y, w, lw=3) multicolorido (sem cor=)
# que conta a história da fala; falta o objeto? crie em 01-Ferramentas/27-Remotion/src/quadro/finos_N.ts (helpers finos_base).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Mais longo: aumente células e quadro.H (skill quadro).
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


# 0 gancho
x, y = q.cel(0, 0)
q.txt("genial e\n*travada*", 0, x, y - 520, tam=100, tema=True)
q.traco("genio_sem_porta", .2, x - 170, y - 20, 420, lw=3, tema=True)
q.car("SEM MÃOS", p(0, "email", d=-.25), x + 260, y - 200, tam=50, rot=8)
q.gif("098_robo_tombo_atlas_abrindo_porta", p(0, "sozinha", d=-.2), x + 240, y + 270, 300, base="cadê a porta?", tema=True)
seta(p(0, "email", d=.1), [[x + 250, y - 90], [x + 250, y + 40], [x + 250, y + 110]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o quê: arreio
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *harness*", t + .05, x, y - 560, tam=104, tema=True)
q.traco("cavalo_arreio", t + .4, x - 220, y - 60, 480, lw=3, tema=True)
q.gif("081_robo_ia_androide_gesticulando", p(1, "arreio", d=-.1), x + 290, y - 130, 250, base="explicando", tema=True)
q.txt("tudo em volta\ndo *modelo*", p(1, "modelo", d=-.2), x + 20, y + 330, tam=70, tema=True)
seta(p(1, "modelo", d=.1), [[x - 40, y + 190], [x - 40, y + 240]], cor=B)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "Tudo", d=-.1), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 instruções
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("1. *instruções*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("prancheta_regras", t + .4, x - 250, y - 40, 420, lw=3, tema=True)
q.txt("*cargo*", p(2, "cargo", d=-.1), x + 230, y - 260, tam=66, tema=True)
q.txt("objetivo", p(2, "objetivo", d=-.1), x + 230, y - 120, tam=66, tema=True)
q.txt("*regras*", p(2, "regras", d=-.1), x + 230, y + 20, tam=66, tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "objetivo", d=-.2), 0, 2, 1.0, dy=100, d=3.2, e="lin")

# 3 ferramentas + memória
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("2. *ferramentas*", t + .05, x, y - 560, tam=92, tema=True)
q.traco("garra_ferramentas", t + .4, x - 220, y - 20, 460, lw=3, tema=True)
q.txt("as *mãos*", p(3, "mãos", d=-.2), x + 260, y - 330, tam=64, tema=True)
q.txt("e a *memória*", p(3, "memória", d=-.2), x + 250, y + 330, tam=64, tema=True)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "memória", d=-.3), 1, 2, 1.0, dy=100, d=3.0, e="lin")

# 4 loop com freio
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("3. loop com *freio*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("loop_freio", t + .4, x - 220, y - 40, 460, lw=3, tema=True)
q.car("SÓ COM OK", p(4, "ok", d=-.2), x + 250, y - 250, tam=52, rot=-8)
q.gif("066_robo_filme_robo_correndo", p(4, "gastar", d=-.1), x + 250, y + 290, 280, base="calma aí", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "confere", d=-.2), 1, 1, 1.0, dy=100, d=3.5, e="lin")

# 5 conclusão (revela) + CTA
tr = p(5, "agente", d=-.1)
q.revela(tr, "qual *arreio* você\nvai montar?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "link", d=-.2))
