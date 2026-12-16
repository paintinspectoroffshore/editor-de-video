# O SAMARITANO E O ALGORITMO — PADRÃO 01 (lote Jesus × tecnologia, vídeo 9). Imagem única: a ESTRADA (passa reto × para).
# Modelo: 04-Projetos/12-12-2026_tesouro-internet-apaga/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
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


# 0 gancho (4+ itens em 0–3 s): o algoritmo jamais te mostraria o bom samaritano
x, y = q.cel(0, 0)
q.txt("o feed\n*esconderia*", 0, x, y - 575, tam=96, tema=True)
q.obj("celular", .1, x - 220, y - 60, 260)
q.car("FORA DO FEED", .5, x + 240, y - 300, tam=50, rot=-8)
q.traco("mao", .7, x + 270, y - 40, 230, lw=3, tema=True)
q.gif("207_confuso_chefe_encarando", 1.2, x + 40, y + 330, 300, base="quem é esse?", tema=True)
seta(1.5, [[x - 220, y + 120], [x - 150, y + 260], [x - 120, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 a parábola: passam reto, para o estranho desprezado
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quem *parou*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("samaritano.jpg", t + .35, x - 170, y - 90, 400, rot=-2, tema=True)
q.tag("sacerdote", p(1, "sacerdote", d=-.1), x + 300, y - 340, tam=44, risca=p(1, "reto", d=.1))
q.tag("levita", p(1, "levita", d=-.1), x + 300, y - 220, tam=44, risca=p(1, "levita", d=.5))
q.car("O SAMARITANO ✓", p(1, "samaritano", d=-.2), x + 230, y - 60, tam=46, rot=-6)
q.traco("pessoa", p(1, "assaltado", d=-.1), x + 330, y + 200, 200, lw=3)
q.gif("216_vergonha_boneco_ninja_azul", p(1, "reto", d=-.3), x - 270, y + 390, 240, base="passa reto")
q.tag("o estranho desprezado", p(1, "desprezava", d=-.5), x + 210, y + 440, tam=36)
q.tag("Lucas 10:30-37 · Bíblia (Almeida)", p(1, "desprezava", d=.1), x, y + 560, tam=26)
q.som(p(1, "samaritano", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "sacerdote", d=-.1), 0, 1, 1.08, dy=120, d=6.0, e="lin")

# 2 hoje: o feed mostra quem pensa igual (Meta, metade)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o feed *de hoje*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_bolha.jpg", t + .35, x - 80, y - 330, 640, rot=1, tema=True)
q.num("50%", p(2, "metade", d=-.2), x - 240, y + 140, tam=140, cor=R, circ=p(2, "igual", d=-.2))
q.traco("multidao", p(2, "pensa", d=-.4), x + 280, y + 140, 260, lw=3)
q.car("PENSA IGUAL", p(2, "igual", d=-.2), x + 200, y + 360, tam=50, rot=-5)
q.tag("Meta + revista Nature, jul/2023 (usuários dos EUA)", p(2, "igual", d=.1), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "meta", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 Princeton: com pressa, 10% × 63%
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("com *pressa*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("pressa.jpg", t + .35, x + 120, y - 250, 520, rot=-1, tema=True)
q.add("cartao", p(3, "princeton", d=-.1), x - 300, y - 300, w=380, titulo="Princeton, 1973", linhas=["estudantes de teologia", "homem caído no caminho"], tam=28)
q.num("10%", p(3, "dez", d=-.2), x - 230, y + 150, tam=140, cor=R, circ=p(3, "pararam", d=-.1))
q.num("63%", p(3, "sessenta", d=-.2), x + 230, y + 150, tam=110, cor=B)
q.tag("com pressa", p(3, "dez", d=-.1), x - 230, y + 360, tam=38)
q.tag("sem pressa", p(3, "sessenta", d=-.1), x + 230, y + 300, tam=38)
q.traco("relogio", p(3, "pressa", d=-.1), x + 400, y - 420, 150, lw=3)
q.tag("Darley e Batson, Universidade de Princeton, 1973", p(3, "três", d=.1), x, y + 560, tam=26)
q.som(p(3, "dez", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "teologia", d=-.1), 1, 2, 1.07, dy=110, d=5.0, e="lin")

# 4 a rolagem infinita é a pressa perfeita
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("pressa *perfeita*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("rolagem.jpg", t + .3, x - 180, y - 80, 330, rot=2, tema=True)
q.traco("celular", p(4, "rolagem", d=-.1), x + 320, y - 200, 200, lw=3)
q.car("ROLA, ROLA, ROLA", p(4, "infinita", d=-.1), x + 160, y + 280, tam=46, rot=-5)
q.som(p(4, "perfeita", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-60, d=2.4, e="lin")

# 5 desfecho: seu próximo não está no seu feed
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("fora *do feed*", t + .05, x, y - 560, tam=100, tema=True)
q.traco("ovelha", t + .3, x - 220, y - 200, 320, lw=3, tema=True)
q.tag("seu feed", p(5, "feed", d=-.2), x + 240, y - 280, tam=44, risca=p(5, "fora", d=-.2))
q.car("SEU PRÓXIMO", p(5, "próximo", d=-.2), x + 220, y - 60, tam=54, rot=-6)
q.traco("coracao_chip", p(5, "fora", d=-.2), x + 260, y + 260, 220, lw=3)
q.som(p(5, "fora", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "quando", d=-.2)
q.revela(tr, "quando você *parou*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
