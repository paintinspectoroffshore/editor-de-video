# 10/12/2026: morcego-consciencia. Padrão 01 novo (chega_seta=True). 12 células, fio fino = tema=True.
# Rode da raiz:  python 04-Projetos/10-12-2026_morcego-consciencia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_CONF, M_ESTRANHO, M_ANALISA, M_FACEPALM = "022_reacao_piscando_sem_entender", "043_desenho_cabeca_3d_olhando", "009_reacao_loira_analisando", "036_desenho_mao_no_rosto_amarelo"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("*ser* um morcego?", 0, x, y - 565, tam=92, tema=True)
q.foto("morcego", .3, x - 200, y - 90, 460, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("SONAR", .8, x + 290, y - 250, tam=60, rot=8)
q.txt("você sabe *tudo*\ndo sonar", p(0, "tudo", d=-.1), x + 260, y - 60, tam=50)
q.gif(M_CONF, p(0, "ideia", d=-.1), x - 230, y + 350, 300, base="como é?", tema=True)
q.txt("e não faz\n*ideia*", p(0, "ideia", d=.0), x + 260, y + 260, tam=54, cor=B)
seta(p(0, "mesmo", d=.0), [[x + 250, y + 40], [x + 270, y + 110], [x + 260, y + 190]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "ideia"), E + "hit.wav", .14, dur=.5)

# 1 Nagel 1974
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Nagel, *1974*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("nagel", t + .5, x - 250, y - 200, 340, rot=-2, tema=True)
q.txt("como é *ser*\num morcego?", p(1, "perguntou", d=-.1), x + 270, y - 270, tam=50)
q.car("NÃO É PIADA", p(1, "piada", d=-.2), x + 260, y - 20, tam=48, rot=7)
q.num("1974", p(1, "setenta", d=-.2), x - 250, y + 190, tam=110, cor=B)
q.traco("pessoa", p(1, "filósofo", d=-.1), x + 260, y + 250, 170, lw=3)
seta(p(1, "perguntou", d=.2), [[x + 270, y - 190], [x + 280, y - 130], [x + 270, y - 90]], cor=B)
q.tag("Nagel, The Philosophical Review, 1974", p(1, "Nagel", d=.2), x, y + 560, tam=26)
q.som(p(1, "morcego", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 3.0, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 ecolocalização
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("grita e *ouve o eco*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("ferradura", t + .5, x - 250, y - 190, 380, rot=-2, tema=True)
q.txt("som que a gente\n*não ouve*", p(2, "ouve", d=-.1), x + 270, y - 320, tam=44)
q.foto("inseto", p(2, "inseto", d=-.2), x + 270, y - 60, 250, rot=3, tema=True)
q.num("200/s", p(2, "duzentos", d=-.2), x - 250, y + 190, tam=120, cor=R)
q.add("elipse", p(2, "duzentos", d=.2), x - 250, y + 225, rx=210, ry=95, cor=R, lw=5, d=.9)
q.txt("gritos por\n*segundo*", p(2, "segundo", d=-.2), x + 250, y + 230, tam=46)
q.tag("Britannica · National Geographic Brasil", p(2, "gritos", d=.3), x, y + 560, tam=26)
q.som(p(2, "duzentos", d=-.2), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "inseto", d=-.3), 0, 2, 1.0, dy=90, d=2.0, e="lin")

# 3 a ciência explica
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a ciência *explica*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("engrenagem", t + .5, x - 250, y - 170, 250, lw=3, tema=True)
q.txt("ondas · nervos ·\n*cérebro*", p(3, "ondas", d=-.1), x + 270, y - 280, tam=46, cor=B)
q.car("MAS", p(3, "Só", d=-.1), x + 280, y - 60, tam=64, rot=6)
q.txt("como é *sentir*?", p(3, "sentir", d=-.2), x + 20, y + 170, tam=64, tema=True)
q.add("xis", p(3, "sentir", d=.5), x + 20, y + 200, s=130, d=.7)
q.gif(M_ESTRANHO, p(3, "sentir", d=.1), x + 250, y + 390, 260, base="hum", tema=True)
seta(p(3, "ondas", d=.4), [[x + 250, y - 200], [x + 140, y - 90], [x + 40, y + 60]], cor=B)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "sentir", d=-.6), 1, 2, 1.0, dy=90, d=2.0, e="lin")

# 4 chocolate
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o gosto do *chocolate*", t + .05, x, y - 560, tam=78, tema=True)
q.foto("chocolate", t + .5, x - 250, y - 150, 360, rot=-3, tema=True)
q.txt("cacau + açúcar", p(4, "cacau", d=-.1), x + 270, y - 300, tam=50, cor=B)
q.traco("pessoa", p(4, "nunca", d=-.2), x + 270, y - 90, 200, lw=3)
q.txt("nunca provou", p(4, "provou", d=-.2), x + 270, y + 70, tam=44)
q.txt("segue sem saber\no *gosto*", p(4, "segue", d=-.1), x - 120, y + 250, tam=54, tema=True)
q.add("xis", p(4, "saber", d=.3), x - 120, y + 275, s=120, d=.7)
seta(p(4, "descreve", d=.2), [[x + 270, y - 240], [x + 290, y - 170], [x + 280, y - 130]], cor=B)
q.car("SEM GOSTO", p(4, "segue", d=.3), x + 260, y + 420, tam=48, rot=-6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "descreve", d=-.3), 1, 1, 1.0, dy=90, d=2.0, e="lin")

# 5 problema difícil
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o problema *difícil*", t + .05, x, y - 560, tam=92, tema=True)
q.txt("fácil: como o\ncérebro *funciona*", t + .5, x - 230, y - 250, tam=46, cor=B, tema=True)
q.txt("difícil: por que\nnós *sentimos*?", p(5, "experiência", d=-.6), x + 230, y - 20, tam=48, tema=True)
q.add("elipse", p(5, "experiência", d=-.3), x + 230, y + 10, rx=270, ry=105, cor=R, lw=5, d=.9)
q.traco("lampada", p(5, "aí", d=-.2), x - 230, y + 190, 190, lw=3)
q.car("QUALIA", p(5, "experiência", d=.1), x - 250, y + 430, tam=56, rot=-6)
q.tag("David Chalmers, 1995", p(5, "Chalmers", d=.2), x, y + 560, tam=26)
seta(p(5, "difícil", d=.3), [[x - 120, y - 150], [x + 20, y - 110], [x + 100, y - 80]], cor=B)
q.som(p(5, "experiência", d=-.3), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "Chalmers", d=-.3), 1, 0, 1.0, dy=90, d=2.0, e="lin")

# 6 o vermelho
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o seu *vermelho*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("maca", t + .5, x - 250, y - 190, 330, rot=2, tema=True)
q.txt("o meu\nvermelho", p(6, "Nós", d=.3), x + 270, y - 300, tam=50)
q.txt("o seu\nvermelho", p(6, "maçã", d=.3), x + 270, y - 90, tam=50, cor=B)
q.num("=?", p(6, "igual", d=-.3), x + 20, y + 220, tam=150, cor=R, tema=True)
q.add("elipse", p(6, "igual", d=.1), x + 20, y + 245, rx=200, ry=120, cor=R, lw=5, d=.9)
q.car("MESMO?", p(6, "ninguém", d=.0), x - 270, y + 330, tam=56, rot=-7)
q.tag("espectro invertido (Locke) · experimento mental", p(6, "prova", d=.2), x, y + 560, tam=26)
seta(p(6, "prova", d=.0), [[x + 270, y - 10], [x + 200, y + 70], [x + 130, y + 150]], cor=B)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "ninguém", d=-.4), 2, 0, 1.0, dy=90, d=2.0, e="lin")

# 7 Mary
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a cientista *Mary*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("arcoiris", t + .5, x - 250, y - 190, 380, rot=-3, tema=True)
q.txt("sabe *tudo*\nde cores", p(7, "tudo", d=-.1), x + 270, y - 320, tam=48)
q.car("PRETO E BRANCO", p(7, "preto", d=-.1), x + 270, y - 100, tam=40, rot=6)
q.txt("ver *vermelho*", p(7, "Ao", d=.0), x + 260, y + 60, tam=56, cor=R, tema=True)
q.gif(M_ANALISA, p(7, "aprende", d=-.1), x - 240, y + 330, 300, base="aprende algo?", tema=True)
q.tag("Frank Jackson, 1982 · experimento mental", p(7, "Jackson", d=.2), x, y + 560, tam=26)
seta(p(7, "vermelho", d=.1), [[x + 260, y + 120], [x + 200, y + 200], [x + 120, y + 270]])
q.car("APRENDE?", p(7, "algo", d=-.1), x + 270, y + 400, tam=52, rot=-6)
q.som(p(7, "novo", d=-.3), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "vermelho", d=-.5), 2, 1, 1.0, dy=90, d=2.0, e="lin")

# 8 86 bilhões de neurônios
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*86 bilhões* de neurônios", t + .05, x, y - 560, tam=70, tema=True)
q.foto("cerebro", t + .5, x - 240, y - 120, 360, rot=2, tema=True)
q.num("86 bi", p(8, "oitenta", d=-.2), x + 270, y - 260, tam=130, cor=B)
q.add("elipse", p(8, "oitenta", d=.2), x + 270, y - 225, rx=210, ry=95, cor=R, lw=5, d=.9)
q.txt("o mapa não é\na *sensação*", p(8, "mapa", d=-.1), x + 260, y + 10, tam=46, tema=True)
q.traco("pessoa", p(8, "você", d=-.3), x - 240, y + 290, 190, lw=3)
q.car("SER VOCÊ", p(8, "ser", d=.0), x + 260, y + 280, tam=50, rot=7)
q.tag("Pesquisa FAPESP · estimativa, 2009", p(8, "cerca", d=.2), x, y + 560, tam=26)
seta(p(8, "mapa", d=.3), [[x + 260, y + 90], [x + 250, y + 170], [x + 250, y + 220]])
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "mapa", d=-.4), 2, 2, 1.0, dy=90, d=2.0, e="lin")

# 9 debate
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("isso é *debate*", t + .05, x, y - 560, tam=100, tema=True)
q.car("SEM CONSENSO", p(9, "debate", d=.0), x - 220, y - 270, tam=52, rot=-5)
q.traco("multidao", p(9, "Dennett", d=-.4), x + 260, y - 240, 260, lw=3, tema=True)
q.txt("Dennett\n*discorda*", p(9, "Dennett", d=.0), x - 220, y - 30, tam=62, tema=True)
q.txt("experiência\n*privada*?", p(9, "privada", d=-.2), x + 250, y + 120, tam=48, cor=B)
q.gif(M_FACEPALM, p(9, "discorda", d=.4), x - 240, y + 300, 270, base="os filósofos", tema=True)
q.tag("Dennett, 1988 · debate filosófico", p(9, "Daniel", d=.2), x, y + 560, tam=26)
seta(p(9, "Dennett", d=.4), [[x - 100, y + 30], [x + 80, y + 70], [x + 170, y + 100]], cor=B)
q.som(p(9, "debate", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "discorda", d=-.4), 3, 2, 1.0, dy=90, d=2.0, e="lin")

# 10 conclusão = revela
tr = p(10, "sentir", d=-.2)
q.revela(tr, "como é ser *você?*", tam=140)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
