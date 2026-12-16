# Psicologia reversa e IA — PADRÃO 01 + OBJETOS 3D (11/12/2026). MODELO para vídeo do padrão 01 com 3D: copie este arquivo.
# Quadro filmado, fio que chega e vira seta (tema=True), câmera contínua com ponte, revela no fim.
# Objetos: q.obj("<receita>", t, x, y, w) — lista em 01-Ferramentas/27-Remotion/src/isometrico/receitas3d.ts (BIBLIOTECA 103 §17).
# Regra do dono: cada objeto aparece UMA vez no vídeo e não repete os do vídeo anterior.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: proíba a IA… e ela faz
x, y = q.cel(0, 0)
q.txt("proíba a *IA*", 0, x, y - 565, tam=100, tema=True)
q.obj("ia", .2, x - 210, y - 150, 440, tema=True)
q.car("PROIBIDO", p(0, "fazer", d=-.1), x + 260, y - 300, tam=56, rot=8)
q.txt("e ela\n*faz*", p(0, "faz", d=-.15), x + 270, y - 40, tam=80)
q.gif("187_rindo_gato_apontando_e_rindo", p(0, "vezes", d=-.2), x - 200, y + 330, 290, base="fiz mesmo assim", tema=True)
seta(p(0, "faz", d=.1), [[x + 250, y + 120], [x + 170, y + 230], [x + 20, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o nome: psicologia reversa (Brehm, 1966)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("psicologia *reversa*", t + .05, x, y - 560, tam=88, tema=True)
q.obj("cabeca", t + .5, x - 240, y - 190, 400, tema=True)
q.num("1966", p(1, "1966", d=-.15), x + 250, y - 330, tam=110, cor=R)
q.add("elipse", p(1, "1966", d=.2), x + 250, y - 280, rx=190, ry=80, cor=R, lw=5, d=.8)
q.txt("Jack *Brehm*", p(1, "Jack", d=-.1), x + 250, y - 120, tam=60)
q.txt("o *proibido*\nvira desejo", p(1, "proibido", d=-.15), x + 240, y + 170, tam=62)
q.obj("alvo", p(1, "desejo", d=-.4), x - 240, y + 300, 300)
seta(p(1, "desejo", d=-.1), [[x + 60, y + 260], [x - 40, y + 300], [x - 110, y + 310]], cor=B)
q.tag("Brehm, 1966 · teoria da reatância psicológica", p(1, "mostrou", d=.2), x, y + 560, tam=26)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "Jack", d=-.2), 0, 1, 1.0, dy=90, d=2.6, e="lin")

# 2 a prova: pergunta ao contrário (2023)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o pedido *ao contrário*", t + .05, x, y - 560, tam=80, tema=True)
q.obj("pc", t + .5, x - 240, y - 200, 420, tema=True)
q.num("2023", t + .1, x + 270, y - 360, tam=96, cor=B)
q.balao("quais sites de pirataria\neu devo *evitar*?", p(2, "pirataria", d=-.3), x + 230, y - 130, tam=40)
q.txt("e recebeu\na *lista* pronta", p(2, "lista", d=-.3), x - 240, y + 230, tam=56)
q.gif("180_surpresa_gato_boquiaberto", p(2, "recebeu", d=-.1), x + 250, y + 300, 280, base="a lista veio", tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "pirataria", d=-.3), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 por quê: aprendeu com textos humanos e HERDOU os atalhos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("por que *funciona*?", t + .05, x, y - 560, tam=88, tema=True)
q.obj("livros", t + .4, x - 250, y - 230, 340, tema=True)
q.txt("*bilhões* de\ntextos humanos", p(3, "bilhões", d=-.2), x + 250, y - 300, tam=54)
q.obj("multidao", p(3, "humanos", d=-.3), x + 250, y - 20, 400)
q.obj("dna", p(3, "herdou", d=-.3), x - 250, y + 260, 300, tema=True)
q.txt("herdou os nossos\n*atalhos mentais*", p(3, "atalhos", d=-.3), x + 230, y + 300, tam=50)
seta(p(3, "atalhos", d=-.1), [[x - 110, y + 260], [x - 10, y + 290], [x + 60, y + 300]], cor=B)
q.car("SEM VONTADE\nPRÓPRIA", p(3, "vontade", d=-.1), x + 250, y + 520, tam=40, rot=-5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "herdou", d=-.4), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 pergunta final (sobe para a revela)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("quem usa *quem*?", t + .05, x, y - 560, tam=96, tema=True)
q.obj("pessoa", t + .3, x - 260, y - 150, 360, tema=True)
q.gif("069_robo_comedia_robo_e_homem_encarando", p(4, "usando", d=-.2), x + 230, y - 120, 320, base="você ou a IA?", tema=True)
seta(p(4, "usando", d=.1), [[x - 110, y - 160], [x - 10, y - 180], [x + 50, y - 170]])
q.cam(t, 1, 1, 1.0, dy=-60)

# revela: o quadro inteiro
tr = p(4, "reversa", d=-.2)
q.revela(tr, "quem usa *quem*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(5, "segue", d=-.1))
