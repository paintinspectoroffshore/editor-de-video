# TÍTULO DO VÍDEO — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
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


# 0 gancho (3 s): frase de impacto + objeto/foto + carimbo; câmera só desliza
x, y = q.cel(0, 0)
q.txt("frase de\n*impacto*", 0, x, y - 575, tam=92, tema=True)
q.obj("pessoa", .2, x - 180, y - 80, 480, tema=True)                       # receita 3D (receitas3d.ts)
q.car("CARIMBO", p(0, "palavra", d=-.25), x + 280, y - 260, tam=46, rot=8)
q.gif("NOME_DO_MEME", p(0, "palavra", d=-.2), x + 250, y + 300, 290, base="legenda do meme", tema=True)
seta(p(0, "palavra", d=.1), [[x + 230, y - 140], [x + 230, y + 0], [x + 240, y + 120]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o quê (analogia do dia a dia)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("título da *cena*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("foto.jpg", t + .4, x - 230, y - 230, 420, rot=-2, tema=True)      # foto em assets/fotos
q.tag("fonte · ano", t + 1.0, x - 230, y - 50, tam=24)
q.traco("lupa_doc", t + .6, x + 250, y - 60, 300, lw=3)                # TRAÇO FINO colorido (1 por cena, sem cor=)
q.num("13", p(1, "palavra", d=-.15), x - 230, y + 200, tam=150, cor=R)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "palavra", d=-.2), 0, 1, 1.0, dy=90, d=3.0, e="lin")

# 2 como / prova (número na tela + fonte + elipse no dado-chave)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *prova*", t + .05, x, y - 560, tam=86, tema=True)
q.num("89%", p(2, "palavra", d=-.15), x - 220, y + 170, tam=140, cor=B, circ=p(2, "palavra", d=.25))  # círculo medido, ao redor
q.tag("fonte do número", p(2, "palavra", d=.1), x, y + 560, tam=26)
q.traco("ampulheta", t + .5, x + 260, y - 220, 300, lw=3)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "palavra", d=-.3), 0, 2, 1.0, dy=90, d=2.4, e="lin")

# 3 consequência
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *consequência*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("escada", t + .4, x - 230, y - 60, 340, lw=3, tema=True)
q.cam(t, 1, 2, 1.0, dy=-90)

# 4 virada / exemplo atual
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("hoje", t + .05, x, y - 560, tam=96, tema=True)
q.traco("celular", t + .4, x - 230, y - 60, 320, lw=3, tema=True)
q.cam(t, 1, 1, 1.0, dy=-90)

# 5 conclusão / pergunta (revela) + CTA
tr = p(5, "palavra", d=-.2)
q.revela(tr, "pergunta ou *conclusão*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
