# Padrão 01 (DNA do vídeo 01) · Buraco negro: espaguetificação, horizonte, Hawking e paradoxo da informação.
# Rode da raiz:  python 04-Projetos/09-12-2026_buraco-negro/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_SUSTO, M_CALMO, M_GENIO, M_CONF = "146_susto_homem_apavorado_gesticulando", "034_desenho_senhor_de_olhos_fechados", "172_inteligente_genio_absoluto", "197_confuso_interrogacoes"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("você vira *macarrão*", 0, x, y - 575, tam=84, tema=True)
q.foto("astronauta", .3, x - 150, y - 90, 540, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.gif(M_SUSTO, p(0, "macarrão", d=-.3), x + 300, y - 330, 300, tema=True)
q.foto("macarrao", p(0, "macarrão", d=-.2), x + 150, y + 220, 380, rot=4, tema=True)
q.car("ESPAGUETIFICAÇÃO", p(0, "espaguetificação", d=-.2), x - 150, y + 420, tam=44, rot=-5)
seta(p(0, "científico", d=-.3), [[x - 100, y + 120], [x, y + 190], [x + 40, y + 230]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "científico"), E + "hit.wav", .14, dur=.5)

# 1 gravidade puxa mais quem está perto
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("puxa quem está *perto*", t + .05, x, y - 560, tam=72, tema=True)
q.traco("pessoa", t + .35, x - 220, y - 60, 330, lw=3)
q.txt("pés: puxão *forte*", p(1, "pés", d=-.1), x + 250, y + 200, tam=44)
q.txt("cabeça: *fraco*", p(1, "cabeça", d=-.1), x + 250, y - 300, tam=44, cor=B)
seta(p(1, "pés", d=-.3), [[x + 100, y + 240], [x - 20, y + 270], [x - 120, y + 250]])
seta(p(1, "cabeça", d=-.3), [[x + 100, y - 250], [x - 20, y - 260], [x - 120, y - 230]], cor=B, lw=3)
q.num("esticou", p(1, "pizza", d=-.2), x + 20, y + 440, tam=64, cor=R)
q.car("MASSA DE PIZZA", p(1, "pizza", d=.1), x + 250, y + 60, tam=40, rot=-6)
q.tag("tração de maré · NASA", p(1, "gravidade"), x, y + 560, tam=24)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 horizonte de eventos
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("horizonte de *eventos*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("sol", t + .35, x - 200, y - 150, 360, rot=-3, tema=True)
q.num("3 km", p(2, "três", d=-.2), x + 270, y - 300, tam=120, cor=R)
q.add("elipse", p(2, "quilômetros", d=-.2), x + 270, y - 250, rx=190, ry=95, cor=R, lw=5, d=.4)
q.txt("nem a *luz* sai", p(2, "luz", d=-.1), x - 130, y + 230, tam=60)
seta(p(2, "Sol", d=-.3), [[x - 200, y + 40], [x - 190, y + 120], [x - 170, y + 180]], cor=B, lw=3)
q.car("SEM VOLTA", p(2, "luz", d=.3), x + 250, y + 150, tam=56, rot=8)
q.tag("raio do Sol como buraco negro ≈ 3 km · Olhar Digital", p(2, "Sol"), x, y + 560, tam=22)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "luz", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 pequeno x gigante
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("pequeno ou *gigante*?", t + .05, x, y - 560, tam=84, tema=True)
q.foto("galaxia", t + .35, x - 100, y - 200, 520, rot=-2, tema=True)
q.car("PEGADINHA", p(3, "Pegadinha", d=-.1), x + 280, y - 330, tam=48, rot=8)
q.add("cartao", p(3, "pequenos", d=-.2), x - 180, y + 190, w=420, pad=24, tam=34, titulo="PEQUENO", ct=R, rot=-2,
      linhas=["vira macarrão", "antes da borda"])
q.add("cartao", p(3, "gigantes", d=-.2), x + 230, y + 330, w=420, pad=24, tam=34, titulo="GIGANTE", ct=B, rot=2,
      linhas=["atravessa", "quase inteiro"])
seta(p(3, "inteiro", d=-.35), [[x - 180, y + 300], [x - 80, y + 360], [x + 10, y + 380]], cor=B, lw=3)
q.tag("centro da Via Láctea · ESO · CNN Brasil", p(3, "galáxia"), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "gigantes", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 de fora congela, por dentro nada
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("de fora, o tempo *congela*", t + .05, x, y - 560, tam=74, tema=True)
q.foto("relogio", t + .35, x - 240, y - 60, 300, rot=-2, tema=True)
q.txt("de fora:\n*congela*", p(4, "congelar", d=-.1), x + 250, y - 260, tam=54)
q.gif(M_CALMO, p(4, "nada", d=-.4), x + 240, y + 130, 300, base="tudo ótimo", tema=True)
q.txt("por dentro:\n*nada demais*", p(4, "nada", d=-.1), x - 220, y + 270, tam=50, cor=B)
seta(p(4, "cruzar", d=-.3), [[x - 90, y + 330], [x, y + 350], [x + 60, y + 330]], cor=B, lw=3)
q.car("RELATIVIDADE", p(4, "cruzar", d=.2), x - 230, y + 440, tam=38, rot=-5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "nada", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 primeira foto real
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a *primeira foto*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("m87", t + .35, x - 150, y - 170, 400, rot=-3, tema=True)
q.num("2019", p(5, "dezenove", d=-.15), x + 270, y - 330, tam=110, cor=R)
q.num("55 mi", p(5, "cinquenta", d=-.15), x + 250, y + 40, tam=96, cor=B)
q.txt("anos-luz", p(5, "milhões", d=.0), x + 250, y + 140, tam=44)
q.add("elipse", p(5, "anel", d=.1), x - 150, y - 170, rx=230, ry=230, cor=R, lw=5, d=.4)
q.foto("sgra", p(5, "anel", d=-.3), x - 100, y + 330, 280, rot=3, tema=True)
q.car("FOTO REAL", t + 2.8, x + 250, y + 330, tam=44, rot=6)
q.tag("M87* · Event Horizon Telescope / ESO · Jornal da USP", p(5, "foto"), x, y + 560, tam=22)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "anel", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 Hawking 1974
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("Hawking: ele *vaza*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("hawking", t + .35, x - 200, y - 120, 440, tema=True)
q.num("1974", p(6, "setenta", d=-.3), x + 270, y - 330, tam=110, cor=R)
q.txt("brilho\n*fraquinho*", p(6, "brilho", d=-.1), x + 260, y - 100, tam=54)
q.traco("lampada", p(6, "brilho", d=.1), x + 270, y + 120, 200, lw=3, cor=R)
q.txt("e *evapora*", p(6, "evaporam", d=-.1), x + 20, y + 400, tam=70)
seta(p(6, "evaporam", d=-.3), [[x - 120, y + 300], [x - 60, y + 340], [x - 20, y + 370]])
q.car("BRILHO TÉRMICO", t + 3.0, x - 200, y + 480, tam=34, rot=-5)
q.tag("radiação Hawking · Olhar Digital · TecMundo", p(6, "Hawking"), x, y + 560, tam=24)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "evaporam", d=-.5), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 paradoxo da informação
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("paradoxo da *informação*", t + .05, x, y - 560, tam=76, tema=True)
q.traco("cadeado", t + .35, x - 220, y - 130, 260, lw=3)
q.txt("informação não\npode *sumir*", p(7, "quântica", d=-.1), x + 230, y - 250, tam=50)
q.num("?", p(7, "engoliu", d=-.3), x + 260, y + 50, tam=170, cor=R)
q.gif(M_CONF, p(7, "paradoxo", d=-.4), x - 220, y + 270, 300, tema=True)
q.txt("e o que ele\n*engoliu*?", p(7, "engoliu", d=-.1), x + 230, y + 330, tam=52)
q.car("PARADOXO", p(7, "paradoxo", d=.2), x + 230, y + 480, tam=46, rot=-5)
q.car("CONTRA A FÍSICA", t + 3.0, x - 200, y + 520, tam=34, rot=4)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "paradoxo", d=-.6), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 a aposta
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("a *aposta*", t + .05, x, y - 560, tam=110, tema=True)
q.foto("enciclopedia", t + .35, x - 220, y - 130, 360, rot=-4, tema=True)
q.num("2004", p(8, "quatro", d=-.2), x + 270, y - 320, tam=110, cor=R)
q.foto("preskill", p(8, "mudou", d=-.1), x + 250, y + 40, 280, rot=3, tema=True)
q.txt("John Preskill\n*ganhou*", p(8, "enciclopédia", d=-.2), x + 250, y + 260, tam=40, cor=B)
q.txt("enciclopédia de\n*beisebol*", p(8, "beisebol", d=-.2), x - 220, y + 110, tam=46)
q.gif(M_GENIO, p(8, "gênio", d=-.4), x - 200, y + 420, 260, base="até gênio perde", tema=True)
q.car("PERDEU", p(8, "perde", d=-.1), x + 240, y + 400, tam=50, rot=8)
q.tag("Caltech (Preskill) · APS News · 21/07/2004", p(8, "apostou"), x, y + 560, tam=24)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "beisebol", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 hipótese: cinzas do livro
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("as cinzas do *livro*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("caderno", t + .35, x - 220, y - 130, 300, lw=3)
q.car("HIPÓTESE", p(9, "hipótese", d=-.1), x + 260, y - 300, tam=60, rot=8)
q.txt("informação escapa\nna *radiação*", p(9, "radiação", d=-.1), x + 230, y + 20, tam=46)
seta(p(9, "cinzas", d=-.35), [[x - 200, y + 120], [x - 120, y + 230], [x - 20, y + 290]])
q.txt("ler as *cinzas*", p(9, "cinzas", d=-.1), x - 40, y + 360, tam=56)
q.tag("hipótese sem prova · ilhas de entropia, 2019 (arXiv 1910.11077)", p(9, "mais"), x, y + 560, tam=22)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "cinzas", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "pergunta", d=-.2)
q.revela(tr, "pra onde vai o que ele *engoliu*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
