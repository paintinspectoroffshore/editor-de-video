# TESOURO NA INTERNET — PADRÃO 01 (lote Jesus × tecnologia, vídeo 8). Imagem única: o BAÚ que enferruja.
# Modelo: 04-Projetos/12-12-2026_lavar-os-pes/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
# Ritmo: 1 item a cada ~2 s + 2º q.cam cedo (câmera lenta sozinha não conta como energia).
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


# 0 gancho (4+ itens em 0–3 s): a internet apaga mais rápido que a ferrugem
x, y = q.cel(0, 0)
q.txt("mais rápido que\n*a ferrugem*", 0, x, y - 575, tam=86, tema=True)
q.obj("servidor", .1, x - 230, y - 60, 280)
q.car("APAGADO", .5, x + 250, y - 300, tam=56, rot=-8)
q.traco("ampulheta", .7, x + 260, y - 30, 240, lw=3, tema=True)
q.gif("218_vergonha_mao_nos_olhos", 1.2, x + 30, y + 330, 300, base="minhas fotos?!", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Mt 6:19: traça e ferrugem
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Jesus *avisou*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("bau.jpg", t + .35, x - 120, y - 200, 600, rot=-2, tema=True)
q.car("MATEUS 6:19", p(1, "acumuleis", d=-.2), x + 300, y - 20, tam=44, rot=8)
q.tag("traça", p(1, "traça", d=-.2), x - 280, y + 240, tam=50)
q.tag("ferrugem", p(1, "ferrugem", d=-.2), x + 40, y + 240, tam=50)
q.traco("pergaminho", p(1, "terra", d=-.2), x + 330, y + 280, 200, lw=3)
q.tag("Mateus 6:19-20 · Bíblia (Almeida Revista e Atualizada)", p(1, "corroem", d=-.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "acumuleis", d=-.1), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 Orkut apagado
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o *Orkut*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_orkut.jpg", t + .35, x - 60, y - 230, 620, rot=1, tema=True)
q.traco("notebook", p(2, "fotos", d=-.2), x - 330, y + 150, 240, lw=3)
q.num("2016", p(2, "dezesseis", d=-.4), x + 220, y + 160, tam=120, cor=B, circ=p(2, "apagou", d=-.1))
q.car("APAGOU TUDO", p(2, "apagou", d=-.1), x + 60, y + 360, tam=52, rot=-5)
q.tag("Google, Orkut: dados apagados após set/2016 · Olhar Digital", p(2, "tudo", d=.1), x, y + 560, tam=22)
q.som(p(2, "apagou", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "geração", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 MySpace 50 milhões
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o *MySpace*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_myspace.jpg", t + .35, x + 80, y - 230, 600, rot=-1, tema=True)
q.num("50 mi", p(3, "cinquenta", d=-.2), x - 230, y + 140, tam=130, cor=R, circ=p(3, "músicas", d=.1))
q.traco("caixa_som", p(3, "músicas", d=-.2), x + 300, y + 160, 220, lw=3)
q.gif("215_vergonha_ator_revirando_olhos", p(3, "servidor", d=-.4), x + 40, y + 360, 260, base="foi mal aí")
q.tag("MySpace, mar/2019 (estimativa de Andy Baio) · Olhar Digital", p(3, "servidor", d=.1), x, y + 560, tam=22)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "perdeu", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 é com você: Google, 2 anos
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("e *as suas*?", t + .05, x, y - 560, tam=100, tema=True)
q.imp("p_google.jpg", t + .35, x - 90, y - 230, 600, rot=1, tema=True)
q.num("2 anos", p(4, "anos", d=-.3), x - 240, y + 140, tam=110, cor=B, circ=p(4, "conta", d=-.1))
q.traco("celular", p(4, "conta", d=-.2), x + 300, y + 120, 200, lw=3)
q.obj("relogio", p(4, "sem", d=-.1), x + 330, y - 380, 170)
q.car("FOTOS APAGADAS", p(4, "fotos", d=-.3), x + 40, y + 360, tam=48, rot=-5)
q.tag("Google, contas inativas, desde dez/2023 · Canaltech", p(4, "fotos", d=.1), x, y + 560, tam=24)
q.som(p(4, "apagar", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "dois", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho: o que você guarda some, o que você é fica
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o que *fica*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("album.jpg", t + .3, x - 190, y - 60, 380, rot=-2, tema=True)
q.tag("o que você guarda", p(5, "guarda", d=-.2), x + 240, y - 300, tam=40, risca=p(5, "some", d=.1))
q.car("O QUE VOCÊ É", p(5, "é", d=-.2), x + 230, y - 60, tam=50, rot=-6)
q.traco("coracao_chip", p(5, "outros", d=-.2), x + 260, y + 250, 240, lw=3)
q.som(p(5, "fica", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "tesouro", d=-.3)
q.revela(tr, "o seu tesouro *tá onde*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
