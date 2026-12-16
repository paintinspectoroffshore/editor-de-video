# ELE NUNCA PUBLICOU UMA LINHA — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
# Lote 4 (Jesus × tecnologia), vídeo 2. ≤40 s: 6 células + revela. Metáfora única: escrever no chão × escrever em gente.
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


# 0 gancho: o mais influente nunca publicou
x, y = q.cel(0, 0)
q.txt("nunca publicou\n*uma linha*", 0, x, y - 560, tam=88, tema=True)
q.obj("documento", .15, x - 200, y - 40, 420, tema=True)
q.car("0 POSTS", .45, x + 250, y - 250, tam=58, rot=-8)
q.tag("o mais influente da história", p(0, "influente", d=-.1), x + 230, y + 230, tam=34)
seta(p(0, "publicou", d=-.1), [[x + 230, y + 190], [x + 60, y + 100], [x - 20, y + 60]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.traco("pergaminho", .9, x + 260, y - 20, 220, lw=3)
q.deslize(0, 0, 0, 3.5)

# 1 virada: só escreveu no chão (Jo 8:6)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("só escreveu\n*no chão*", t + .05, x, y - 575, tam=84, tema=True)
q.imp("brueghel.jpg", t + .35, x - 150, y - 120, 640, rot=-2, tema=True)
q.add("elipse", p(1, "dedo", d=-.1), x - 300, y + 20, rx=150, ry=90, cor=R, lw=5, d=.7)
q.car("JOÃO 8:6", p(1, "chão", d=-.2), x + 310, y - 380, tam=46, rot=8)
q.gif("197_confuso_interrogacoes", p(1, "ninguém", d=-.25), x + 250, y + 300, 340, base="escreveu o quê?", tema=True)
seta(p(1, "ninguém", d=-.1), [[x - 280, y + 120], [x - 100, y + 260], [x + 50, y + 300]])
q.tag("João 8:6-8 · Bíblia · pintura de Brueghel, o Jovem", p(1, "quê", d=-.2), x, y + 560, tam=24)
q.traco("mao", p(1, "dedo", d=-.2), x - 330, y + 330, 220, lw=3)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "ninguém", d=-.3), 0, 1, 1.0, dy=90, d=2.2, e="lin")

# 2 prova: ficou em gente → 2,3 bi
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ficou *em gente*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("multidao.jpg", t + .35, x - 180, y - 200, 560, rot=2, tema=True)
q.tag("no chão", p(2, "chão", d=-.1), x + 330, y - 360, tam=52, risca=p(2, "chão", d=.3))
q.car("DE VIDA\nEM VIDA", p(2, "vida", d=-.2), x + 320, y - 120, tam=44, rot=-6)
q.num("2,3 bi", p(2, "bilhões", d=-.15), x - 60, y + 210, tam=150, cor=R)
q.tag("de cristãos no mundo", p(2, "pessoas", d=-.1), x - 60, y + 420, tam=32)
q.obj("multidao", p(2, "bilhões", d=.1), x + 360, y + 230, 280)
seta(p(2, "vida", d=.1), [[x + 320, y - 30], [x + 250, y + 80], [x + 160, y + 170]], lw=4)
q.tag("Pew Research · jun/2025 (dado de 2020)", p(2, "pessoas", d=.2), x, y + 560, tam=24)
q.traco("pomba", p(2, "vida", d=.3), x + 410, y + 450, 170, lw=3)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "dois", d=-.3), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 contraste: 100 bi por dia e o vento leva
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a gente: *o contrário*", t + .05, x, y - 560, tam=84, tema=True)
q.imp("p_zap.jpg", t + .35, x - 130, y - 290, 700, rot=-1, tema=True)
q.num("100 bi", p(3, "cem", d=-.1), x + 280, y - 70, tam=120, cor=R)
q.tag("mensagens por dia", p(3, "dia", d=-.1), x + 280, y + 95, tam=30)
q.imp("vento.jpg", p(3, "vento", d=-.3), x - 300, y + 230, 300, rot=3, tema=True)
q.num("38%", p(3, "quatro", d=-.1), x + 120, y + 210, tam=110, cor=R)
q.tag("das páginas de 2013 sumiram", p(3, "páginas", d=-.1), x + 160, y + 360, tam=28)
seta(p(3, "vento", d=.1), [[x - 140, y + 230], [x - 60, y + 220], [x + 0, y + 215]], lw=4)
q.som(p(3, "sumiram", d=-.1), E + "impact.wav", .1, dur=.4)
q.tag("Meta via Olhar Digital · Pew Research via Canaltech · mai/2024", p(3, "sumiram", d=.2), x, y + 560, tam=22)
q.traco("envelope", p(3, "mensagens", d=-.2), x + 400, y - 300, 180, lw=3)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "vento", d=-.3), 1, 2, 1.0, dy=90, d=2.4, e="lin")

# 4 agravante: metade já é IA
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("nem somos *nós*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("p_ia.jpg", t + .35, x - 100, y - 340, 760, rot=1, tema=True)
q.obj("ia", p(4, "inteligência", d=-.5), x - 290, y + 100, 320)
q.num("~50%", p(4, "metade", d=-.1), x + 180, y - 40, tam=130, cor=R)
q.tag("dos artigos novos em inglês", p(4, "inglês", d=-.1), x + 180, y + 125, tam=28)
q.gif("224_trabalho_sapo_na_maquina_de_escrever", p(4, "escrevendo", d=-.2), x + 250, y + 320, 340, base="escrevendo por você", tema=True)
seta(p(4, "sai", d=-.1), [[x + 60, y + 90], [x - 40, y + 110], [x - 120, y + 110]], lw=4)
q.tag("Graphite 2025 via Canaltech · out/2025", p(4, "artificial", d=.1), x, y + 560, tam=24)
q.traco("notebook", p(4, "escrevendo", d=-.1), x - 300, y + 390, 220, lw=3)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "metade", d=-.2), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("influência = *vida*", t + .05, x, y - 560, tam=92, tema=True)
q.tag("volume", p(5, "volume", d=-.2), x, y - 330, tam=90, risca=p(5, "volume", d=.25))
q.obj("pessoa", p(5, "vida", d=-.4), x - 200, y + 140, 360, tema=True)
q.car("VIDA", p(5, "vida", d=-.1), x + 230, y + 100, tam=80, rot=-6)
q.gif("210_confuso_boneco_olhando_para_tras", p(5, "então", d=.1), x + 250, y + 360, 300, base="eu e meus 3 mil posts")
q.som(p(5, "vida", d=-.1), E + "impact.wav", .12, dur=.5)
q.traco("lamparina", p(5, "vida", d=-.3), x + 390, y - 160, 200, lw=3)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.4, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "chão", d=-.3)
q.revela(tr, "no chão ou *em alguém*?", tam=140)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "segue", d=-.1))
