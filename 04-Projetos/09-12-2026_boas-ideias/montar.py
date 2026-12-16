# TESTE 09/12/2026 v2: padrão 01 + Quadro(chega_seta=True).
# FIO GROSSO (tema=True) = roteiro principal: título, imagem, meme. Setas finas = só observações.
# Rode da raiz:  python 04-Projetos/09-12-2026_boas-ideias/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_GENIO, M_RISO, M_MENTE = "169_inteligente_meu_genio_assusta", "185_rindo_rindo_com_a_mao_na_boca", "242_e_explodindo"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("ideia não é\num *estalo*", 0, x, y - 565, tam=96, tema=True)
q.foto("lampada", .3, x - 230, y - 120, 380, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("ESTALO?", .8, x + 270, y - 210, tam=58, rot=8)
q.add("xis", p(0, "estalo", d=.1), x - 230, y - 120, s=180, d=.7)
q.txt("grande ideia\n*demora*", p(0, "Nenhuma", d=1.3), x + 270, y + 60, tam=58)
q.gif(M_GENIO, p(0, "genialidade", d=-.3), x - 230, y + 330, 300, base="meu gênio!", tema=True)
seta(p(0, "Nenhuma", d=1.8), [[x + 200, y + 150], [x + 110, y + 250], [x + 10, y + 320]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "estalo"), E + "hit.wav", .14, dur=.5)

# 1 palpite lento
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o palpite *lento*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("johnson", t + .5, x - 250, y - 240, 360, rot=-2, tema=True)
q.foto("ampulheta", p(1, "guardada", d=-.5), x + 260, y - 160, 240, rot=3, tema=True)
q.num("anos", p(1, "anos", d=-.15), x + 260, y + 110, tam=96, cor=R)
q.add("elipse", p(1, "anos", d=.2), x + 260, y + 150, rx=180, ry=80, cor=R, lw=5, d=.8)
q.traco("lampada", p(1, "pequena", d=-.35), x - 250, y + 190, 150, lw=3)
q.txt("ideia *pequena*", p(1, "pequena", d=-.1), x - 250, y + 370, tam=44)
q.txt("esperando a\n*peça* que falta", p(1, "peça", d=-.2), x + 260, y + 350, tam=52)
seta(p(1, "esperando", d=-.3), [[x - 150, y + 250], [x - 20, y + 310], [x + 90, y + 340]], cor=B)
q.som(p(1, "anos", d=-.15), E + "impact.wav", .14, dur=.6)
q.tag("Steven Johnson, 2010 · palpite lento = slow hunch", p(1, "Steven", d=.2), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 lego: ideias que se encaixam
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ideias se *encaixam*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("lego", t + .5, x - 230, y - 100, 400, rot=-3, tema=True)
q.traco("lampada", p(2, "ideia", d=.05), x + 270, y - 380, 130, lw=3)
q.txt("+", p(2, "outra", d=-.4), x + 270, y - 190, tam=70, cor=B)
q.traco("lampada", p(2, "outra", d=-.05), x + 270, y + 0, 130, lw=3, cor=R)
q.add("elipse", p(2, "encaixam", d=-.2), x - 230, y - 90, rx=270, ry=200, cor=R, lw=5, d=.9)
q.car("ENCAIXOU!", p(2, "encaixam", d=.1), x + 270, y + 150, tam=54, rot=-6)
q.txt("duas peças\nde *lego*", p(2, "lego", d=-.1), x - 230, y + 330, tam=56)
q.som(p(2, "encaixam", d=-.05), E + "hit.wav", .14, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "lego", d=-.3), 0, 2, 1.05, dy=90, d=1.6, e="lin")

# 3 cafés e conversas
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("cafés e *conversas*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("cafe", t + .5, x - 250, y - 230, 400, rot=2, tema=True)
q.txt("gente *diferente*", p(3, "diferente", d=-.2), x + 260, y - 340, tam=50)
q.num("1 + 1 > 2", p(3, "pedaços", d=-.3), x + 260, y - 170, tam=90, cor=B)
q.add("elipse", p(3, "pedaços", d=.1), x + 260, y - 130, rx=230, ry=85, cor=R, lw=5, d=.9)
q.traco("multidao", p(3, "conversas", d=-.1), x - 250, y + 140, 200, lw=3)
q.gif(M_RISO, p(3, "trocando", d=-.2), x + 250, y + 310, 290, base="troca de ideia", tema=True)
seta(p(3, "trocando", d=-.4), [[x - 130, y + 220], [x - 10, y + 290], [x + 90, y + 320]], cor=B)
q.txt("ideia vai e\n*volta*", p(3, "pedaços", d=.3), x - 250, y + 400, tam=48)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "trocando", d=-.4), 1, 2, 1.0, dy=90, d=1.6, e="lin")

# 4 Darwin e o caderno
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("Darwin e o *caderno*", t + .05, x, y - 560, tam=82, tema=True)
q.foto("darwin", t + .5, x - 250, y - 170, 350, rot=-2, tema=True)
q.foto("caderno", p(4, "cadernos", d=-.4), x + 260, y - 250, 330, rot=4, tema=True)
q.tag("cadernos · Darwin Online", p(4, "cadernos", d=.3), x + 260, y - 60, tam=26)
q.txt("anotou *tudo*", p(4, "tudo", d=-.15), x + 260, y + 60, tam=60)
q.add("elipse", p(4, "tudo", d=.2), x + 260, y + 90, rx=200, ry=75, cor=R, lw=5, d=.9)
q.gif(M_MENTE, p(4, "enxergou", d=-.3), x - 250, y + 340, 260)
q.txt("viu a\n*evolução*", p(4, "evolução", d=-.15), x + 260, y + 340, tam=60)
seta(p(4, "relendo", d=-.3), [[x + 150, y + 160], [x + 20, y + 250], [x - 60, y + 300]])
q.som(p(4, "evolução", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "relendo", d=-.4), 1, 1, 1.0, dy=90, d=1.6, e="lin")

# 5 conclusão = revela
tr = p(5, "conexão", d=-.5)
q.revela(tr, "boa ideia é *conexão*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(6, "segue", d=-.1))
