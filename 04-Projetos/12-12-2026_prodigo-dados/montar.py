# O PAI NÃO PEDIU O EXTRATO — PADRÃO 01 (lote 5, vídeo 8). Imagem única: ABRAÇO × ARQUIVO.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
from PIL import Image
_imp = q.imp


def _foto(src, t, x, y, w, **k):  # foto com altura ≤ 400: não invade o título
    im = Image.open(os.path.join(q.F, src))
    _imp(src, t, x, y + 25, min(w, int(400 * im.width / im.height)), **k)


q.imp = _foto


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("sem pedir\n*o extrato*", 0, x, y - 575, tam=92, tema=True)
q.obj("pilha_caixas", .1, x - 230, y - 60, 280)
q.car("PERDOADO", .5, x + 250, y - 300, tam=56, rot=-8)
q.traco("arquivo_gaveta", .7, x + 260, y - 30, 240, lw=3, tema=True)
q.gif("193_rindo_gargalhada_de_corpo_todo", .9, x + 30, y + 330, 420, base="cadê a nota?", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.car("E AGORA?", 1.9, x - 290, y + 330, tam=60, rot=10)
q.traco("abraco", 2.3, x + 340, y + 330, 200, lw=3)
q.som(1.9, E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Lc 15
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o pai *correu*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("prodigo.jpg", t + .35, x - 110, y - 190, 400, rot=-2, tema=True)
q.car("LUCAS 15", p(1, "gastou", d=0), x + 290, y - 320, tam=46, rot=8)
q.tag("gastou tudo", p(1, "gastou", d=-.2), x - 250, y + 210, tam=44)
q.tag("discurso pronto", p(1, "discurso", d=-.3), x + 190, y + 260, tam=44)
q.traco("pomba", p(1, "correu", d=-.2), x + 330, y - 20, 200, lw=3)
q.car("ABRAÇOU", p(1, "abraçou", d=-.2), x + 20, y + 390, tam=60, rot=-5)
q.tag("Lucas 15:20-22 · Bíblia", p(1, "terminar", d=0), x, y + 560, tam=24)
q.som(p(1, "abraçou", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "gastou", d=-.1), 0, 1, 1.06, dy=100, d=5.0, e="lin")

# 2 a internet guarda
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a internet\n*guarda*", t + .05, x, y - 555, tam=94, tema=True)
q.imp("servidores.jpg", t + .35, x - 60, y - 180, 560, rot=1, tema=True)
q.traco("envelope", p(2, "busca", d=-.2), x - 320, y + 170, 220, lw=3)
q.tag("busca", p(2, "busca", d=-.2), x - 90, y + 140, tam=50)
q.tag("clique", p(2, "clique", d=-.2), x + 150, y + 220, tam=50)
q.tag("compra", p(2, "compra", d=-.2), x - 20, y + 330, tam=50)
q.gif("181_surpresa_cachorro_olhando_celular", p(2, "muitas", d=-.3), x + 290, y + 390, 220)
q.tag("Google, Minha atividade", p(2, "anos", d=0), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "contrário", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 Europa 2014
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("na *Europa*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("tribunal_ue.jpg", t + .35, x + 60, y - 210, 600, rot=-1, tema=True)
q.num("2014", p(3, "dois", d=-.2), x - 220, y + 150, tam=130, cor=B, circ=p(3, "quatorze", d=.1))
q.traco("escudo", p(3, "pedir", d=-.2), x + 300, y + 170, 210, lw=3)
q.car("ESCONDER LINKS", p(3, "esconda", d=-.3), x + 40, y + 360, tam=50, rot=-5)
q.tag("Tribunal de Justiça da União Europeia, 2014", p(3, "links", d=0), x, y + 560, tam=24)
q.som(p(3, "esconda", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "desde", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 Brasil STF
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("e no *Brasil*?", t + .05, x, y - 560, tam=100, tema=True)
q.imp("stf.jpg", t + .35, x - 80, y - 210, 600, rot=1, tema=True)
q.num("2021", p(4, "dois", d=-.2), x - 220, y + 150, tam=130, cor=R, circ=p(4, "um", d=.1))
q.traco("prancheta", p(4, "Supremo", d=-.2), x + 300, y + 130, 230, lw=3)
q.car("NÃO VALE", p(4, "não", d=-.3), x + 60, y + 360, tam=64, rot=-6)
q.tag("STF, Tema 786, fevereiro de 2021", p(4, "vale", d=0), x, y + 560, tam=24)
q.som(p(4, "não", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "decidiu", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 máquina × graça
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a *graça*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("abraco.jpg", t + .3, x - 90, y - 190, 600, rot=-2, tema=True)
q.traco("arquivo_gaveta", p(5, "lembra", d=-.2), x - 280, y + 230, 220, lw=3)
q.tag("lembra de tudo", p(5, "tudo", d=-.3), x - 210, y + 410, tam=40)
q.car("NÃO COBRA", p(5, "cobrar", d=-.4), x + 190, y + 250, tam=54, rot=-6)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 desfecho (revela) + CTA
tr = p(6, "guarda", d=-.4)
q.revela(tr, "o amor *escolhe esquecer*", tam=112)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.car("SEM SERMÃO", 5.9, q.cel(0, 1)[0] + 180, q.cel(0, 1)[1] + 90, tam=56, rot=7)
q.som(6.0, E + "impact.wav", .12, dur=.5)
q.car("SEM BOLETO", 26.0, q.cel(1, 0)[0] + 200, q.cel(1, 0)[1] + 440, tam=64, rot=-7)
q.som(26.1, E + "impact.wav", .12, dur=.5)
q.salvar(cta=p(7, "nome", d=-.1))
