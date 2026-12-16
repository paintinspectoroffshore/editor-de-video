# Navio de Teseu: ainda é você? (padrão 01 = DNA do vídeo 01 blockchain-caderno; 12 células, conclusão = revela)
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_MENINA, M_BONECO, M_IRONIA, M_EXPLOSAO = "199_confuso_menina_confusa", "210_confuso_boneco_olhando_para_tras", "179_surpresa_que_chocante", "161_interessante_explosao_mental"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    """seta de fluxo FINA (causa → resultado)"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def cams(k, r, c, palavra):
    q.cam(q.ini[k], r, c, 1.0, dy=-90); q.cam(p(k, palavra, d=-.3), r, c, 1.0, dy=90)


# 0 gancho: troque todas as peças... ainda é o mesmo navio?
x, y = q.cel(0, 0); t = 0
q.txt("o mesmo\n*navio*?", 0, x, y - 575, tam=92, tema=True)
q.foto("navio", .3, x - 230, y - 110, 420, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("MESMO NAVIO?", .7, x + 270, y - 150, tam=50, rot=8)
q.traco("engrenagem", p(0, "peças", d=-.2), x + 300, y + 110, 200, lw=3)
seta(p(0, "uma", d=-.2), [[x + 200, y + 200], [x + 60, y + 270], [x - 70, y + 290]])
q.traco("bloco", p(0, "uma", d=-.1), x - 250, y + 320, 230, lw=3, tema=True)
q.txt("peça por\n*peça*", p(0, "uma", d=.3), x + 260, y + 300, tam=62)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "mesmo"), E + "hit.wav", .14, dur=.5)

# 1 machado do vovô: troca cabo e lâmina, continua do vovô
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *machado* do vovô", t + .05, x, y - 560, tam=94, tema=True)
q.foto("machado", t + .35, x - 250, y - 230, 420, rot=-2, tema=True)
q.add("cartao", p(1, "cabo", d=-.1), x + 260, y - 290, w=420, pad=26, tam=34, titulo="TROCADO", ct=R, rot=2,
      linhas=["cabo: novo", "lâmina: nova"])
q.add("xis", p(1, "lâmina", d=.1), x - 250, y - 230, s=170)
q.som(p(1, "cabo"), E + "whoosh.wav", .12, dur=.5)
seta(p(1, "todo", d=-.3), [[x + 140, y + 130], [x + 20, y + 200], [x - 90, y + 240]])
q.gif(M_MENINA, p(1, "todo", d=-.2), x - 260, y + 320, 330, base="ainda é do vovô?", tema=True)
q.txt("o *mesmo*\nmachado?", p(1, "chama", d=-.1), x + 270, y + 290, tam=62)
q.tag("exemplo nosso · peça trocada, nome igual", p(1, "chama"), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 Plutarco: Atenas guardava o navio de Teseu (~2 mil anos)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*Plutarco* e o navio", t + .05, x, y - 560, tam=90, tema=True)
q.foto("plutarco", t + .35, x - 250, y - 160, 380, rot=-2, tema=True)
q.num("2 mil", p(2, "dois", d=-.15), x + 250, y - 340, tam=120, cor=R)
q.add("elipse", p(2, "mil", d=.1), x + 250, y - 280, rx=250, ry=110, cor=R, lw=5, d=.4)
q.txt("anos de dúvida", p(2, "mil", d=.2), x + 250, y - 130, tam=44)
q.som(p(2, "dois", d=-.15), E + "impact.wav", .14, dur=.6)
seta(p(2, "Atenas", d=-.3), [[x + 250, y - 40], [x + 250, y + 40], [x + 220, y + 110]], cor=B)
q.foto("navio", p(2, "Teseu", d=-.4), x + 150, y + 290, 330, rot=3, tema=True)
q.txt("Atenas guardava\no navio de *Teseu*", p(2, "Atenas"), x - 250, y + 290, tam=44)
q.tag("Plutarco, Vida de Teseu · século I", p(2, "Teseu"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "Atenas", d=-.3), 0, 2, 1.0, dy=90)

# 3 tábua velha sai, tábua nova entra, nenhuma original
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("tábua *velha*, tábua *nova*", t + .05, x, y - 560, tam=74, tema=True)
q.foto("navio", t + .35, x - 250, y - 230, 420, rot=2, esp=True, tema=True)
q.tag("tábua velha", p(3, "apodrecia", d=-.2), x + 270, y - 330, tam=40, risca=p(3, "nova", d=-.2))
q.txt("tábua *nova*", p(3, "nova", d=-.1), x + 270, y - 250, tam=50)
q.num("0", p(3, "nenhuma", d=-.15), x + 270, y - 60, tam=170, cor=R)
q.add("elipse", p(3, "original", d=-.1), x + 270, y - 20, rx=190, ry=130, cor=R, lw=5, d=.35)
q.txt("tábuas originais", p(3, "original", d=.1), x + 270, y + 215, tam=40)
q.car("SÓ NOVAS", p(3, "tempo", d=-.1), x - 250, y - 20, tam=44, rot=-6)
q.som(p(3, "nenhuma", d=-.15), E + "impact.wav", .14, dur=.6)
seta(p(3, "tempo", d=-.35), [[x + 130, y + 190], [x + 20, y + 240], [x - 90, y + 270]])
q.gif(M_BONECO, p(3, "tempo", d=-.2), x - 260, y + 330, 330, base="sobrou alguma?", tema=True)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "nenhuma", d=-.3), 1, 2, 1.0, dy=90)

# 4 filósofos discutem: mesmo ou outro?
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*mesmo* ou *outro*?", t + .05, x, y - 560, tam=100, tema=True)
q.traco("multidao", t + .35, x - 230, y - 130, 360, lw=3, tema=True)
q.balao("é o mesmo!", p(4, "mesmo", d=-.1), x + 280, y - 300)
q.balao("é outro!", p(4, "outro", d=-.1), x + 280, y - 90)
q.add("elipse", p(4, "nome", d=-.1), x - 230, y + 230, rx=300, ry=110, cor=R, lw=5, d=.4)
q.txt("o *nome* muda?", p(4, "nome", d=.1), x - 230, y + 230, tam=52)
seta(p(4, "primeiro", d=-.35), [[x + 100, y + 230], [x + 190, y + 260], [x + 270, y + 280]], cor=B)
q.foto("navio", p(4, "primeiro", d=-.2), x + 280, y + 330, 300, rot=-3, tema=True)
q.car("DEBATE", p(4, "filósofos", d=.0), x - 250, y + 20, tam=46, rot=-8)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "nome", d=-.3), 1, 1, 1.0, dy=90)

# 5 Hobbes: as tábuas velhas montam outro navio, são dois
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("Hobbes: *dois* navios", t + .05, x, y - 560, tam=88, tema=True)
q.foto("hobbes", t + .35, x - 260, y - 230, 380, rot=-2, tema=True)
q.txt("navio *A*\ntábuas novas", p(5, "Hobbes", d=.2), x + 270, y - 380, tam=44)
q.txt("navio *B*\ntábuas velhas", p(5, "velhas", d=-.1), x + 270, y - 150, tam=44)
seta(p(5, "velhas", d=.1), [[x + 270, y - 80], [x + 270, y - 10]], cor=B, lw=3)
q.add("cota", p(5, "dois", d=-.1), x - 440, y + 30, x2=x - 80, y2=y + 30, ext=25)
q.txt("*2* navios", p(5, "dois", d=.1), x - 260, y + 60, tam=44, cor=B)
q.car("QUAL É O\nVERDADEIRO?", p(5, "verdadeiro", d=-.1), x, y + 300, tam=60, rot=-6)
q.som(p(5, "verdadeiro", d=-.1), E + "sting.wav", .14, dur=.7)
q.tag("Thomas Hobbes · De Corpore, 1655", p(5, "Hobbes"), x, y + 560, tam=26)
q.car("OUTRO NAVIO", p(5, "Agora", d=-.1), x + 270, y + 70, tam=40, rot=5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "dois", d=-.3), 1, 0, 1.0, dy=90)

# 6 vassoura do Trigger
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *vassoura* do Trigger", t + .05, x, y - 560, tam=84, tema=True)
q.foto("vassoura", t + .35, x - 250, y - 230, 380, rot=-2, tema=True)
q.add("cartao", p(6, "dezessete", d=-.1), x + 270, y - 290, w=440, pad=26, tam=34, titulo="VASSOURA", ct=R, rot=2,
      linhas=["17 cabeças novas", "14 cabos novos"])
q.txt("\"a mesma há\n*20 anos*\"", p(6, "vinte", d=-.1), x + 270, y + 10, tam=56)
seta(p(6, "dezessete", d=.2), [[x + 130, y + 130], [x + 20, y + 200], [x - 90, y + 240]])
q.gif(M_IRONIA, p(6, "catorze", d=-.2), x - 260, y + 320, 330, base="claro, a mesma", tema=True)
q.som(p(6, "dezessete"), E + "tick.wav", .12, dur=.3)
q.tag("série britânica de humor · fala do personagem", p(6, "série"), x, y + 560, tam=26)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "dezessete", d=-.3), 2, 0, 1.0, dy=90)

# 7 corpo: células do intestino se renovam em dias
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("seu corpo faz *igual*", t + .05, x, y - 560, tam=88, tema=True)
q.foto("celulas", t + .35, x - 250, y - 230, 420, rot=2, tema=True)
q.traco("pessoa", p(7, "corpo", d=-.1), x + 280, y - 250, 260, lw=3)
q.add("elipse", p(7, "intestino", d=-.1), x + 280, y - 150, rx=130, ry=110, cor=R, lw=5, d=.35)
seta(p(7, "células", d=-.3), [[x + 150, y - 60], [x + 20, y + 40], [x - 60, y + 120]])
q.txt("intestino:\n*poucos dias*", p(7, "dias", d=-.2), x + 250, y + 120, tam=56)
q.traco("relogio", p(7, "dias", d=-.1), x - 250, y + 330, 200, lw=3, tema=True)
q.som(p(7, "dias", d=-.2), E + "whoosh.wav", .12, dur=.5)
q.tag("renovação do epitélio intestinal · estimativa", p(7, "intestino"), x, y + 560, tam=26)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "intestino", d=-.3), 2, 1, 1.0, dy=90)

# 8 estudo de 2005: média < 10 anos; alguns neurônios ficam
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("células de *10 anos*", t + .05, x, y - 560, tam=96, tema=True)
q.num("~10 anos", p(8, "dez", d=-.15), x - 200, y - 360, tam=110, cor=R)
q.add("elipse", p(8, "dez", d=.1), x - 200, y - 310, rx=280, ry=110, cor=R, lw=5, d=.4)
q.txt("idade média\ndas células", p(8, "média", d=-.1), x - 200, y - 150, tam=44)
q.foto("neuronio", p(8, "neurônios", d=-.4), x + 250, y - 80, 360, rot=-2, tema=True)
q.txt("alguns neurônios\n*ficam*", p(8, "ficam"), x + 250, y + 150, tam=44)
q.som(p(8, "dez", d=-.15), E + "impact.wav", .14, dur=.6)
seta(p(8, "ficam", d=-.2), [[x - 40, y + 230], [x - 120, y + 260], [x - 200, y + 280]], cor=B)
q.gif(M_EXPLOSAO, p(8, "vida", d=-.3), x - 260, y + 340, 320, base="sou outro?!", tema=True)
q.tag("Spalding et al., Cell, 2005 · estimativa", p(8, "estudo"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "média", d=-.3), 2, 2, 1.0, dy=90)

# 9 Locke: a memória costura tudo
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("a *memória* costura", t + .05, x, y - 560, tam=100, tema=True)
q.foto("locke", t + .35, x - 250, y - 230, 360, rot=-2, tema=True)
q.foto("album", p(9, "lembra", d=-.4), x + 260, y - 160, 330, rot=3, tema=True)
q.txt("Locke:\no que te mantém\n*você* é a memória", p(9, "Locke", d=.2), x - 250, y + 100, tam=42)
q.traco("cerebro", p(9, "memória", d=-.1), x + 260, y + 170, 220, lw=3, cor=R)
seta(p(9, "ontem", d=-.3), [[x + 130, y + 40], [x + 190, y + 100], [x + 230, y + 130]])
q.som(p(9, "memória", d=-.1), E + "hit.wav", .14, dur=.5)
q.tag("John Locke · Ensaio sobre o Entendimento Humano, 1690", p(9, "Locke"), x, y + 560, tam=26)
q.car("A MEMÓRIA", p(9, "isso", d=-.1), x + 20, y + 380, tam=46, rot=6)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "memória", d=-.3), 3, 2, 1.0, dy=90)

# 10 conclusão = revela
tr = p(10, "quem", d=-.2)
q.revela(tr, "quem é *você*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
