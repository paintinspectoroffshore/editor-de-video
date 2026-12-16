# APOCALIPSE NÃO É FIM DO MUNDO — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
# Lote 4 (Jesus × tecnologia), vídeo 1. ≤40 s: 6 células + revela.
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


# 0 gancho: apocalipse ≠ fim do mundo
x, y = q.cel(0, 0)
q.txt("APOCALIPSE\nnão é *fim do mundo*", 0, x, y - 560, tam=84, tema=True)
q.obj("globo", .2, x - 200, y - 60, 440, tema=True)
q.add("xis", p(0, "mundo", d=-.1), x - 200, y - 60, s=300)
q.car("O CONTRÁRIO", p(0, "contrário", d=-.25), x + 250, y + 230, tam=50, rot=-8)
seta(p(0, "contrário", d=-.1), [[x + 20, y + 40], [x + 120, y + 150], [x + 170, y + 200]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o quê: apokálypsis = tirar o véu (analogia: lençol do fantasma)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("apokálypsis =\n*tirar o véu*", t + .05, x, y - 575, tam=82, tema=True)
q.foto("veu", t + .35, x - 260, y - 90, 380, tema=True)
q.tag("grego: apo (tirar) + kalýpto (cobrir)", p(1, "véu", d=.1), x + 200, y - 330, tam=26)
q.gif("149_susto_policial_e_esqueletos", p(1, "fantasma", d=-.25), x + 260, y + 180, 360, base="era só um lençol", tema=True)
seta(p(1, "fantasma", d=.2), [[x - 40, y - 100], [x + 60, y - 20], [x + 90, y + 40]])
q.tag("Dicio · léxico grego Strong G602", p(1, "embaixo", d=-.3), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "fantasma", d=-.2), 0, 1, 1.0, dy=90, d=2.4, e="lin")

# 2 prova: Ap 1:1 começa com "Revelação"
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o livro *começa assim*", t + .05, x, y - 560, tam=86, tema=True)
q.foto("patmos", t + .35, x - 260, y - 160, 340, tema=True)
q.add("cartao", p(2, "revelação", d=-.15), x + 250, y - 220, w=440, tam=38, titulo="Apocalipse 1:1", ct="vermelho", linhas=["“Revelação de", "Jesus Cristo…”"], rot=2)
q.tag("destruir", p(2, "destruir", d=-.1), x - 200, y + 260, tam=64, risca=p(2, "destruir", d=.35))
q.car("MOSTRAR", p(2, "mostrar", d=-.25), x + 220, y + 260, tam=58, rot=6)
seta(p(2, "mostrar", d=-.2), [[x - 40, y + 260], [x + 60, y + 260]], lw=4)
q.tag("Apocalipse 1:1 · escrito em Patmos, ~95 d.C.", p(2, "mostrar", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "destruir", d=-.3), 0, 2, 1.0, dy=90, d=2.4, e="lin")

# 3 hoje: 300 curtidas > cônjuge
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a máquina *puxa o lençol*", t + .05, x, y - 560, tam=84, tema=True)
q.obj("celular", t + .35, x - 260, y - 200, 340, tema=True)
q.num("300", p(3, "trezentas", d=-.15), x + 180, y - 300, tam=160, cor=R)
q.tag("curtidas", p(3, "curtidas", d=-.1), x + 180, y - 70, tam=34)
q.imp("casal.jpg", p(3, "dorme", d=-.3), x - 220, y + 230, 400, rot=-2, tema=True)
q.gif("176_surpresa_maos_na_boca", p(3, "dorme", d=.1), x + 250, y + 250, 320, base="ele me conhece?")
seta(p(3, "conhece", d=-.1), [[x + 120, y - 20], [x + 40, y + 60], [x - 40, y + 110]], lw=4)
q.car("MELHOR QUE\nO CÔNJUGE", p(3, "conhece", d=-.2), x + 280, y - 20, tam=34, rot=-6)
q.tag("PNAS · Univ. Stanford e Cambridge · 2015", p(3, "dorme", d=.3), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "dorme", d=-.35), 1, 2, 1.0, dy=90, d=2.4, e="lin")

# 4 prova BR: megavazamento 223 milhões de CPFs
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o lençol *arrancado*", t + .05, x, y - 560, tam=90, tema=True)
q.imp("p_cpf.jpg", t + .35, x - 180, y - 230, 560, rot=-1, tema=True)
q.car("ARRANCADO", p(4, "vazaram", d=-.1), x + 330, y - 380, tam=48, rot=8)
q.num("223 mi", p(4, "duzentos", d=-.1), x - 160, y + 170, tam=140, cor=R, circ=p(4, "cpfs", d=.15))
q.tag("de CPFs vazados · jan/2021", p(4, "cpfs", d=-.1), x - 160, y + 370, tam=30)
q.car("+ CPF QUE GENTE VIVA", p(4, "mais", d=-.2), x + 200, y + 460, tam=40, rot=-4)
q.tag("Olhar Digital · Tecnoblog · jan/2021", p(4, "vivo", d=.1), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "mais", d=-.3), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("apocalipse = *ser visto*", t + .05, x, y - 560, tam=86, tema=True)
q.tag("o mundo acabar", p(5, "acabar", d=-.2), x, y - 300, tam=70, risca=p(5, "acabar", d=.3))
q.obj("cadeado", p(5, "visto", d=-.4), x - 200, y + 120, 380, tema=True)
q.gif("144_medo_esponja_na_janela", p(5, "visto", d=-.1), x + 230, y + 150, 340, base="todo mundo vendo", tema=True)
q.som(p(5, "visto", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.6, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "lençol", d=-.3)
q.revela(tr, "e o *seu lençol*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "segue", d=-.1))
