# O QUE É UM FRAMEWORK — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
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
q.txt("preguiçoso\nde *propósito*", 0, x, y - 520, tam=96, tema=True)
q.traco("rede_preguica", .2, x - 150, y - 20, 440, lw=3, tema=True)
q.car("FRAMEWORK", p(0, "framework", d=-.25), x + 250, y - 230, tam=50, rot=8)
q.gif("073_robo_comedia_robo_no_sofa", p(0, "preguiçoso", d=-.2), x + 230, y + 290, 300, base="trabalho zero", tema=True)
seta(p(0, "framework", d=.1), [[x + 250, y - 140], [x + 250, y + 0], [x + 250, y + 90]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 sem framework: faz o tijolo
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("sem framework:\n*faz o tijolo*", t + .05, x, y - 500, tam=84, tema=True)
q.traco("tijolo_do_zero", t + .4, x - 170, y + 0, 480, lw=3, tema=True)
q.car("SEMANAS", p(1, "fabricando", d=-.2), x + 270, y - 200, tam=50, rot=-8)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "tijolo", d=-.2), 0, 1, 1.0, dy=100, d=2.6, e="lin")

# 2 com framework: casa de pé
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("com framework:\ncasa *de pé*", t + .05, x, y - 500, tam=84, tema=True)
q.traco("casa_pronta", t + .4, x - 200, y + 10, 460, lw=3, tema=True)
q.txt("fundação", p(2, "fundação", d=-.1), x + 280, y - 250, tam=56, tema=True)
q.txt("paredes", p(2, "paredes", d=-.1), x + 280, y - 120, tam=56, tema=True)
q.txt("*encanamento*", p(2, "encanamento", d=-.1), x + 260, y + 10, tam=56, tema=True)
q.gif("114_engracado_macaco_apresentando_filhote", p(2, "pintar", d=-.3), x + 250, y + 330, 280, base="casa pronta!", tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "fundação", d=-.1), 0, 2, 1.0, dy=100, d=3.2, e="lin")

# 3 exemplo real: login
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("exemplo: *login*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("login_encaixe", t + .4, x - 200, y - 20, 460, lw=3, tema=True)
q.num("semanas", p(3, "semanas", d=-.15), x + 260, y - 260, tam=70, cor=R)
q.txt("*Django* · *Laravel*", p(3, "Django", d=-.1), x + 20, y + 400, tam=60, tema=True)
q.txt("já vem pronto", p(3, "pronto", d=-.2), x + 250, y + 270, tam=50)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "Django", d=-.3), 1, 2, 1.0, dy=100, d=3.0, e="lin")

# 4 pegadinha: a planta é dele
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a *planta*\né dele", t + .05, x, y - 500, tam=92, tema=True)
q.traco("planta_banheiro", t + .4, x - 170, y - 10, 440, lw=3, tema=True)
q.car("BANHEIRO FIXO", p(4, "banheiro", d=-.2), x + 250, y + 230, tam=44, rot=-8)
q.gif("127_raiva_anime_emburrada", p(4, "cor", d=-.1), x + 290, y - 230, 240, base="eu queria aqui", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "parede", d=-.2), 1, 1, 1.0, dy=100, d=3.5, e="lin")

# 5 conclusão (revela) + CTA
tr = p(5, "Resumindo", d=-.1)
q.revela(tr, "que *tijolo* você\nainda fabrica?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
