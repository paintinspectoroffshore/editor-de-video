# Padrão 01 (DNA do vídeo 01: seta fina + câmera contínua + ponte) · O paradoxo: máquinas espertas, gente preguiçosa.
# Rode da raiz:  python 04-Projetos/09-12-2026_paradoxo-maquinas-pensar/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950  # 3 linhas × 3 colunas (9 células); a conclusão é a revela
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_BOOM, M_GATO, M_MUSC, M_ROBO = "161_interessante_explosao_mental", "047_bicho_gato_no_chapeu", "247_emoji_musculo", "071_robo_comedia_robo_pensando"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("máquinas *espertas*", 0, x, y - 575, tam=92, tema=True)
q.foto("robo", .3, x - 230, y - 80, 400, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.balao("cadê o cérebro?", .45, x + 280, y - 360)
q.car("PARADOXO", .7, x + 270, y - 150, tam=54, rot=8)
q.foto("cerebro", p(0, "pensar", d=-.35), x + 250, y + 120, 300, rot=4, tema=True)
seta(p(0, "esquecemos", d=-.2), [[x + 100, y + 250], [x - 40, y + 300], [x - 150, y + 330]])
q.gif(M_BOOM, p(0, "esquecemos", d=-.1), x - 260, y + 360, 300, tema=True)
q.txt("quem *pensa*\npor você?", p(0, "ensinamos", d=-.1), x + 260, y + 390, tam=48)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "esquecemos"), E + "hit.wav", .14, dur=.5)

# 1 telefone da mãe
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o telefone da *mãe*", t + .05, x, y - 560, tam=94, tema=True)
q.foto("mae", t + .35, x - 250, y - 160, 380, rot=-2, tema=True)
q.add("cartao", p(1, "telefone", d=-.1), x + 260, y - 290, w=400, pad=26, tam=34, titulo="CONTATOS", ct=R, rot=2,
      linhas=["Mãe: ?", "Pai: ?"])
q.foto("celular", p(1, "celular", d=-.3), x + 250, y + 120, 340, rot=5, tema=True)
q.add("xis", p(1, "nem", d=.0), x - 250, y + 250, s=140)
q.txt("nem eu...", p(1, "nem", d=-.1), x - 250, y + 360, tam=62)
seta(p(1, "lembra", d=-.3), [[x + 110, y + 220], [x - 30, y + 290], [x - 120, y + 350]])
q.tag("exemplo nosso · quase ninguém decora número", p(1, "celular"), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 terceirização cognitiva
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("terceirização *cognitiva*", t + .05, x, y - 560, tam=70, tema=True)
q.foto("cerebro", t + .35, x - 250, y - 200, 330, rot=-2, tema=True)
q.traco("pessoa", p(2, "você", d=-.2), x + 260, y - 190, 220, lw=3)
seta(p(2, "memória", d=-.35), [[x + 90, y - 170], [x - 10, y - 20], [x - 120, y + 60]])
q.traco("chip", p(2, "máquina", d=-.1), x - 250, y + 160, 230, lw=3)
q.txt("cérebro\n*economiza*", p(2, "economiza", d=-.2), x + 250, y + 150, tam=60)
q.add("elipse", p(2, "esforço", d=.0), x + 250, y + 190, rx=270, ry=130, cor=R, lw=5, d=.4)
q.tag("conceito · cognitive offloading (Risko e Gilbert, 2016)", p(2, "esforço"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "economiza", d=-.3), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 2011 Science: efeito Google
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o efeito *Google*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("busca", t + .35, x - 250, y - 200, 380, rot=-2, tema=True)
q.num("2011", p(3, "2011", d=-.15), x + 250, y - 330, tam=130, cor=R)
q.add("elipse", p(3, "2011", d=.1), x + 250, y - 280, rx=230, ry=100, cor=R, lw=5, d=.4)
q.txt("revista *Science*", p(3, "science", d=-.1), x + 250, y - 85, tam=44)
q.gif(M_GATO, p(3, "lembra", d=-.3), x + 260, y + 160, 300, base="achei na internet", tema=True)
seta(p(3, "internet", d=-.3), [[x - 120, y - 20], [x - 190, y + 60], [x - 250, y + 150]])
q.txt("lembra *menos*", p(3, "menos", d=-.2), x - 250, y + 270, tam=64)
q.tag("Sparrow, Liu e Wegner · Science, 2011", p(3, "google"), x, y + 560, tam=26)
q.som(p(3, "2011", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "lembra", d=-.4), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 GPS
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("e o *GPS*?", t + .05, x, y - 560, tam=110, tema=True)
q.foto("gps", t + .35, x - 250, y - 200, 330, rot=2, tema=True)
q.num("2020", p(4, "2020", d=-.15), x + 250, y - 320, tam=120, cor=R)
q.txt("quem usa *mais*", p(4, "mais", d=-.1), x + 250, y - 130, tam=50)
q.add("xis", p(4, "pior", d=.1), x - 250, y + 250, s=150)
q.txt("pior memória\nde *navegação*", p(4, "navegação", d=-.2), x + 100, y + 250, tam=54)
seta(p(4, "pior", d=-.35), [[x - 170, y - 20], [x - 210, y + 100], [x - 240, y + 190]])
q.car("MENOS MEMÓRIA", p(4, "memória", d=-.1), x + 250, y + 60, tam=40, rot=-6)
q.tag("Dahmani e Bohbot · Scientific Reports, 2020 · associação", p(4, "pesquisa"), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "pior", d=-.4), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 academia: músculo parado encolhe
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a academia do *cérebro*", t + .05, x, y - 560, tam=74, tema=True)
q.foto("halteres", t + .35, x - 250, y - 200, 340, rot=-4, tema=True)
q.gif(M_MUSC, p(5, "músculo", d=-.2), x + 270, y - 150, 300, tema=True)
q.txt("parado\n*encolhe*", p(5, "encolhe", d=-.3), x + 260, y + 130, tam=64)
q.add("cota", p(5, "encolhe", d=-.2), x - 410, y + 120, x2=x - 110, y2=y + 120, ext=25)
q.txt("sem treino", p(5, "ninguém", d=-.1), x - 260, y + 100, tam=36, cor=B)
q.car("USE OU PERCA", p(5, "cérebro", d=-.1), x - 140, y + 330, tam=48, rot=-6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "encolhe", d=-.4), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 paradoxo
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o *paradoxo*", t + .05, x, y - 560, tam=112, tema=True)
q.foto("robo", t + .35, x + 250, y - 120, 300, rot=3, tema=True)
q.traco("grafico", p(6, "esperta", d=-.2), x - 250, y - 150, 300, lw=3)
q.txt("máquina\n*sobe*", p(6, "esperta", d=-.1), x - 250, y + 80, tam=56)
seta(p(6, "gente", d=-.35), [[x + 100, y + 80], [x + 190, y + 180], [x + 250, y + 260]], cor=B, lw=3)
q.foto("pensador", p(6, "preguiça", d=-.4), x + 250, y + 260, 260, rot=-2, tema=True)
q.txt("gente\n*desce*", p(6, "preguiça", d=-.1), x - 250, y + 300, tam=56)
q.add("xis", p(6, "preguiça", d=.15), x + 250, y + 260, s=130)
q.som(p(6, "paradoxo", d=-.2), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "gente", d=-.4), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 calculadora
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a *calculadora*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("calculadora", t + .35, x - 250, y - 200, 300, rot=-3, tema=True)
q.add("xis", p(7, "acabou", d=.0), x - 250, y - 120, s=150)
q.txt("matemática\n*sobreviveu*", p(7, "matemática", d=-.1), x + 250, y - 200, tam=50)
seta(p(7, "primeiro", d=-.35), [[x - 100, y + 60], [x + 20, y + 150], [x + 120, y + 220]], cor=B, lw=3)
q.txt("pensa *primeiro*", p(7, "pensa", d=-.1), x - 120, y + 300, tam=60)
q.txt("máquina *depois*", p(7, "depois", d=-.1), x + 200, y + 450, tam=50, cor=B)
q.car("SUPERPODER", p(7, "superpoder", d=-.1), x + 270, y + 140, tam=48, rot=7)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "primeiro", d=-.4), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 regra: 5 minutos sozinho
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("regra dos *5 min*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("relogio", t + .35, x - 250, y - 200, 300, rot=-3, tema=True)
q.num("5 min", p(8, "cinco", d=-.15), x + 250, y - 300, tam=130, cor=R)
q.add("elipse", p(8, "cinco", d=.1), x + 250, y - 250, rx=250, ry=105, cor=R, lw=5, d=.4)
q.txt("sozinho", p(8, "sozinho", d=-.1), x + 250, y - 70, tam=54)
seta(p(8, "depois", d=-.35), [[x - 100, y + 60], [x + 20, y + 160], [x + 140, y + 230]])
q.traco("cerebro", p(8, "inteligência", d=-.2), x + 250, y + 300, 210, lw=3)
q.txt("só depois: *IA*", p(8, "inteligência", d=-.1), x - 150, y + 350, tam=56)
q.tag("regra nossa · exemplo", p(8, "regra"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "depois", d=-.4), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 conclusão = revela
tr = p(9, "pergunta", d=-.2)
q.revela(tr, "você ainda quer *pensar*?", tam=150)
x, y = q.cel(1, 1)
q.gif(M_ROBO, tr + 1.4, x, y, 280, fio=False)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(10, "segue", d=-.1))
