# Padrão 01 (DNA do vídeo 01) · Matéria escura e energia escura: 85% do universo é invisível.
# Rode da raiz:  python 04-Projetos/09-12-2026_materia-escura/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_SURPRESA, M_PISCA, M_SUSTO, M_GORILA = "018_reacao_mulher_surpresa", "022_reacao_piscando_sem_entender", "147_susto_streamer_pulando_da_cadeira", "167_inteligente_gorila_pensando"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("só *5%* é visível", 0, x, y - 575, tam=88, tema=True)
q.foto("galaxia", .3, x - 100, y - 90, 560, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.num("95%", 1.4, x + 290, y + 230, tam=130, cor=R)
q.car("INVISÍVEL", p(0, "invisível", d=-.2), x - 200, y + 380, tam=50, rot=-5)
q.gif(M_SURPRESA, p(0, "ninguém", d=-.3), x + 300, y - 330, 300, tema=True)
seta(p(0, "invisível", d=-.3), [[x - 60, y + 330], [x + 60, y + 330], [x + 150, y + 300]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "invisível"), E + "hit.wav", .14, dur=.5)

# 1 iceberg
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("só a *pontinha*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("iceberg", t + .35, x - 80, y - 90, 560, rot=-2, tema=True)
q.txt("o que você *vê*", p(1, "pontinha", d=-.1), x + 270, y - 330, tam=48)
q.txt("o resto: *escondido*", p(1, "Estrelas", d=-.1), x + 230, y + 290, tam=48, cor=B)
seta(p(1, "Estrelas", d=-.3), [[x + 150, y - 280], [x + 40, y - 230], [x - 60, y - 170]], cor=B, lw=3)
q.car("TUDO ISSO", p(1, "você", d=.1), x - 220, y + 400, tam=46, rot=-6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 as contas: 5 / 27 / 68
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("as *contas* do universo", t + .05, x, y - 560, tam=80, tema=True)
q.foto("planck", t + .35, x - 200, y - 190, 420, rot=-3, tema=True)
q.num("5%", p(2, "cinco", d=-.2), x + 300, y - 330, tam=100, cor=R)
q.txt("matéria *normal*", p(2, "normal", d=-.1), x + 300, y - 150, tam=34)
q.num("27%", p(2, "vinte", d=-.2), x - 220, y + 140, tam=120, cor=B)
q.txt("matéria *escura*", p(2, "matéria", d=.5), x - 220, y + 340, tam=40)
q.num("68%", p(2, "sessenta", d=-.2), x + 250, y + 140, tam=130, cor=R)
q.txt("energia *escura*", p(2, "energia", d=-.1), x + 250, y + 340, tam=40)
q.add("elipse", p(2, "sessenta", d=.1), x + 250, y + 150, rx=200, ry=100, cor=R, lw=5, d=.4)
q.tag("satélite Planck · ESA · NASA", p(2, "contas"), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "vinte", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 Zwicky: galáxias rápidas demais
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("rápidas *demais*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("coma", t + .35, x - 100, y - 190, 520, rot=-2, tema=True)
q.num("anos 1930", p(3, "trinta", d=-.2), x + 250, y + 120, tam=84, cor=R)
q.car("ZWICKY", p(3, "Zwicky", d=-.1), x - 230, y + 260, tam=56, rot=-5)
q.txt("massa\n*escondida*?", p(3, "escondida", d=-.2), x - 160, y + 330, tam=46)
seta(p(3, "girando", d=-.3), [[x + 130, y + 90], [x + 40, y - 10], [x - 20, y - 50]], cor=B, lw=3)
q.car("MASSA FALTANDO", t + 2.6, x + 290, y - 400, tam=34, rot=6)
q.car("ALGO FALTA", t + 3.6, x + 250, y + 330, tam=34, rot=-6)
q.tag("aglomerado de Coma · Fritz Zwicky · NASA", p(3, "Zwicky"), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "escondida", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 Vera Rubin: carrossel
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("Vera *Rubin*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("rubin", t + .35, x - 200, y - 130, 420, rot=-3, tema=True)
q.txt("borda gira igual\nao *centro*", p(4, "borda", d=-.1), x + 250, y - 300, tam=44)
q.traco("multidao", p(4, "carrossel", d=-.4), x + 240, y + 130, 280, lw=3, tema=True)
q.txt("deviam ser *jogadas longe*", p(4, "jogadas", d=-.1), x - 130, y + 330, tam=48, cor=B)
seta(p(4, "longe", d=-.3), [[x + 60, y + 190], [x + 140, y + 230], [x + 200, y + 280]], cor=B, lw=3)
q.car("ANOS 1970", t + 1.6, x - 250, y + 450, tam=40, rot=-5)
q.car("SEM MASSA EXTRA", t + 4.4, x + 250, y + 450, tam=34, rot=5)
q.car("MATÉRIA ESCURA", t + 5.2, x - 250, y - 330, tam=30, rot=-4)
q.tag("Vera Rubin · curvas de rotação · NASA · UFRJ", p(4, "Rubin"), x, y + 560, tam=22)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "borda", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 lente gravitacional
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a luz *entorta*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("lente", t + .35, x - 100, y - 130, 560, rot=-2, tema=True)
q.car("LENTE", p(5, "lente", d=-.1), x + 280, y - 330, tam=64, rot=8)
q.txt("arcos = galáxias\n*deformadas*", p(5, "deforma", d=-.1), x + 250, y + 150, tam=44)
q.add("elipse", p(5, "deforma", d=.1), x - 100, y - 130, rx=250, ry=200, cor=R, lw=5, d=.4)
q.txt("massa *invisível*", p(5, "invisível", d=-.1), x - 160, y + 330, tam=56, cor=B)
seta(p(5, "invisível", d=-.3), [[x - 120, y + 280], [x - 110, y + 180], [x - 100, y + 110]], cor=B, lw=3)
q.tag("lente gravitacional · Hubble · NASA/ESA", p(5, "Segunda"), x, y + 560, tam=24)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "lente", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 Aglomerado da Bala
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("Aglomerado da *Bala*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("bala", t + .35, x - 100, y - 130, 560, rot=-2, tema=True)
q.txt("*gás* ficou no meio", p(6, "gás", d=-.1), x + 230, y + 230, tam=44, cor=R)
q.txt("massa escura\n*passou direto*", p(6, "passou", d=-.1), x - 160, y + 340, tam=46, cor=B)
q.gif(M_SUSTO, p(6, "fantasma", d=-.4), x + 300, y - 330, 280, base="fantasma!", tema=True)
q.car("2006", t + 2.2, x - 250, y + 470, tam=44, rot=-5)
seta(p(6, "passou", d=-.3), [[x - 200, y + 280], [x - 120, y + 200], [x - 60, y + 130]], cor=B, lw=3)
q.tag("Aglomerado da Bala · Chandra/Hubble · NASA", p(6, "Bala"), x, y + 560, tam=24)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "gás", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 cola + nenhuma partícula
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a *cola* do cosmos", t + .05, x, y - 560, tam=88, tema=True)
q.traco("engrenagem", t + .35, x - 220, y - 120, 280, lw=3, tema=True)
q.txt("segura as\n*galáxias*", p(7, "galáxias", d=-.1), x + 250, y - 250, tam=46)
q.num("0", p(7, "ninguém", d=-.3), x + 270, y + 20, tam=190, cor=R)
q.txt("partículas *vistas*", p(7, "partícula", d=-.1), x + 250, y + 300, tam=40)
q.gif(M_PISCA, p(7, "partícula", d=-.4), x - 220, y + 270, 300, tema=True)
q.txt("detectores a\n*1 km* debaixo da terra", p(7, "quilômetro", d=-.1), x + 20, y + 440, tam=40, cor=B)
q.tag("LZ (Dakota do Sul) · XENONnT · sem detecção", p(7, "cola"), x, y + 560, tam=22)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "ninguém", d=-.6), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 energia escura: acelera
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("energia *escura*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("supernova", t + .35, x - 200, y - 120, 400, rot=-3, tema=True)
q.txt("universo cresce\ncada vez *mais rápido*", p(8, "rápido", d=-.2), x + 240, y - 250, tam=44)
q.traco("grafico", p(8, "cresce", d=-.1), x + 260, y + 90, 240, lw=3, cor=R)
q.num("2011", p(8, "onze", d=-.3), x - 200, y + 230, tam=110, cor=R)
q.car("NOBEL", p(8, "Nobel", d=-.1), x + 250, y + 360, tam=60, rot=8)
q.txt("de *Física*", p(8, "Nobel", d=.3), x - 200, y + 350, tam=48)
q.tag("Nobel de Física 2011 · supernovas · NASA", p(8, "energia"), x, y + 560, tam=24)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "rápido", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 DESI: indício
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("será que ela *enfraquece*?", t + .05, x, y - 560, tam=72, tema=True)
q.traco("globo", t + .35, x - 150, y - 130, 360, lw=3, tema=True)
q.num("2025", p(9, "vinte", d=-.3), x + 270, y - 330, tam=110, cor=R)
q.car("DESI", p(9, "DESI", d=-.1), x + 260, y - 100, tam=60, rot=6)
q.gif(M_GORILA, p(9, "enfraquecendo", d=-.4), x - 230, y + 250, 240, tema=True)
q.car("SÓ INDÍCIO", p(9, "indício", d=-.1), x + 150, y + 400, tam=56, rot=-5)
q.add("xis", p(9, "confirmado", d=-.1), x + 250, y + 150, w=150, cor=R, lw=7, d=.4)
q.txt("*não* confirmado", p(9, "confirmado", d=-.1), x + 250, y + 260, tam=40)
q.tag("DESI · Berkeley Lab · 2025 · menos de 5 sigma", p(9, "DESI"), x, y + 560, tam=22)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "enfraquecendo", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "pergunta", d=-.2)
q.revela(tr, "e se quase tudo for *invisível*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
