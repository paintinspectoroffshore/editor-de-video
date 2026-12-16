# Padrão 01 (vídeo 89) · Ormuz: o mar virou sangue x as 7 taças de Apocalipse 16.
# Fio: checklist das taças — cada taça → seta → prova real → ✔ vermelho. Rode: python 04-Projetos/07-12-2026_hormuz-mar-sangue/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_NORMAL, M_CALOR, M_NOJO = "155_dor_senhor_dois_joinhas", "245_emoji_derretendo", "246_emoji_enjoado"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    """seta de fluxo à caneta (ponta no fim)"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def ok(t, x, y, s=1.0):
    """✔ vermelho à caneta: taça marcada"""
    q.lin(t, [[x - 40 * s, y], [x - 8 * s, y + 38 * s], [x + 55 * s, y - 50 * s]], cor=R, lw=int(11 * s), d=.25)
    q.som(t + .05, E + "tick.wav", .14, dur=.3)


def verso(t, x, y, ref, linhas, w=470, rot=-2, **k):
    q.add("cartao", t, x, y, w=w, pad=24, tam=32, titulo=ref, ct=R, rot=rot, linhas=linhas, **k)


# 0 GANCHO: Ap 16:3 → o que o Irã postou
x, y = q.cel(0, 0); t = 0
q.txt("o mar virou *sangue*", 0, x, y - 575, tam=92)
q.som(0, E + "boom_grave.wav", .18, dur=.7)
verso(.12, x - 250, y - 330, "Apocalipse 16:3", ["“o mar se tornou", "em sangue”"], w=440, tema=True)
q.foto("ormuz_mar", .3, x + 120, y + 60, 620, rot=2, tema=True)
q.car("AP 16:3", .9, x - 330, y - 110, tam=58, rot=-10)
seta(p(0, "olha", d=-.3), [[x - 250, y - 200], [x - 180, y - 120], [x - 110, y - 60]])
q.add("elipse", p(0, "irã", d=-.1), x + 120, y + 120, rx=300, ry=120, cor=R, lw=7, d=.4)
q.txt("Irã · *esta semana*", p(0, "postou", d=-.2), x + 120, y + 420, tam=56)
q.tag("Bíblia, Almeida Atualizada · vídeo divulgado em 2/12/2026", p(0, "semana"), x, y + 560, tam=26)
q.cam(0, 0, 0, 1.3, dx=-220, dy=-320, d=.01); q.cam(.3, 0, 0, 1.0, dy=-90, d=.22)
q.cam(.95, 0, 0, 1.18, dx=-200, dy=-150, d=.2); q.cam(1.7, 0, 0, 1.18, dx=160, dy=120, d=.2)
q.cam(2.5, 0, 0, 1.08, dx=-60, dy=60, d=.2); q.cam(p(0, "postou", d=-.4), 0, 0, 1.0, dy=90)

# 1 Ilha de Ormuz · 1 em 5 barris · "dia comum de chuva"
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Ilha de *Ormuz*", t + .05, x, y - 560, tam=104)
q.foto("ormuz_mapa", t + .35, x - 250, y - 230, 440, rot=-2, tema=True)
q.imp("p_imirante.jpg", p(1, "barris", d=-.4), x + 280, y - 255, 320, rot=3)
q.txt("1 em 5", p(1, "cinco", d=-.15), x + 270, y - 10, tam=96, cor=B)
q.add("cota", p(1, "petróleo", d=-.2), x + 90, y + 70, x2=x + 450, y2=y + 70, ext=26)
q.txt("barris de petróleo\ndo *mundo*", p(1, "mundo", d=-.2), x + 270, y + 160, tam=40)
seta(p(1, "embaixada", d=-.3), [[x - 250, y - 20], [x - 260, y + 80], [x - 230, y + 150]], cor=B, lw=6)
q.add("cartao", p(1, "embaixada", d=-.1), x - 240, y + 230, w=470, pad=24, tam=34, titulo="embaixada do Irã", ct=R, rot=-1,
      linhas=["“um dia comum", "de chuva”"])
q.gif(M_NORMAL, p(1, "comum", d=-.2), x + 300, y + 400, 240, base="tudo normal aqui")
q.tag("CNN Brasil (dados EIA) · Imirante e A Gazeta, 03/12/2026", p(1, "petróleo"), x, y + 560, tam=26)
q.som(p(1, "cinco", d=-.15), E + "hit.wav", .12, dur=.5)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "embaixada", d=-.4), 0, 1, 1.0, dy=80)

q.car("ESTREITO", p(1, "estreito", d=-.1), x - 200, y - 140, tam=44, rot=-8)
q.cam(p(1, "estreito", d=-.2), 0, 1, 1.15, dx=-200, dy=-150, d=.4); q.cam(p(1, "barris", d=-.3), 0, 1, 1.0, dy=-90, d=.4)

# 2 as 7 taças (checklist) · a 2ª já marcada
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("as *7 taças*", t + .05, x, y - 560, tam=110)
q.foto("tacas", t + .35, x + 400, y - 310, 150, tema=True)
q.som(t + .05, E + "riser.wav", .12, dur=1.2)
NOMES = ["terra", "mar", "rios", "sol", "trevas", "Eufrates", "terremoto"]
for k in range(7):
    cx = x - 465 + k * 155
    q.add("caixa", p(2, "sete", d=-.2) + k * .06, cx - 62, y - 20, w=124, h=124, lw=5, d=.15)
    q.txt(str(k + 1), p(2, "sete", d=-.15) + k * .06, cx, y + 30, tam=60, cor=R if k == 1 else None)
    q.txt(NOMES[k], p(2, "sete", d=0) + k * .06, cx, y + 175 + (k % 2) * 55, tam=22)
ok(p(2, "taças", d=.2), x - 465 + 155, y + 40, 1.3)
seta(p(2, "outras", d=-.3), [[x - 120, y + 220], [x, y + 280], [x + 120, y + 310]])
q.txt("no *noticiário*", p(2, "noticiário", d=-.25), x + 170, y + 380, tam=66)
q.tag("Apocalipse 16 · Almeida Atualizada", p(2, "taças"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "outras", d=-.4), 0, 2, 1.0, dy=80)


def taca(cena, r, c, n, tit, ref, linhas, foto, quando, fonte, imp=False, rot=2):
    x, y = q.cel(r, c); t = q.ini[cena]
    q.txt(tit, t + .05, x, y - 560, tam=96)
    verso(t + .3, x - 260, y - 360, ref, linhas, w=430, tema=True)
    q.txt(f"{n}ª", t + .3, x + 330, y - 390, tam=120, cor=R)
    seta(p(cena, quando, d=-.35), [[x - 260, y - 250], [x - 200, y - 170], [x - 120, y - 110]])
    (q.imp if imp else q.foto)(foto, p(cena, quando, d=-.25), x + 40, y + 60, 560, rot=rot)
    q.tag(fonte, p(cena, quando, d=.2), x, y + 560, tam=26)
    q.som(p(cena, quando, d=-.25), E + "whoosh.wav", .1, dur=.5)
    q.cam(t, r, c, 1.0, dy=-90); q.cam(p(cena, quando, d=-.3), r, c, 1.0, dy=80)
    return x, y


# 3 3ª taça: rios → canal Sarandí
x, y = taca(3, 1, 2, 3, "*rios* de sangue", "Apocalipse 16:4", ["“nos rios… e se", "tornaram em sangue”"],
            "p_sarandi.jpg", "canal", "Canal Sarandí, Avellaneda (AR), 06/02/2025 · Olhar Digital", imp=True)
q.add("elipse", p(3, "amanheceu", d=.1), x + 40, y + 80, rx=290, ry=80, cor=R, lw=7, d=.4)
q.txt("Grande *Buenos Aires*", p(3, "buenos", d=-.2), x + 40, y + 400, tam=54)
ok(p(3, "aires", d=.5), x + 400, y + 380, 1.2)

q.txt("Avellaneda · *fev/2025*", p(3, "2025", d=-.1), x - 150, y + 270, tam=38)
q.cam(p(3, "2025", d=-.2), 1, 2, 1.15, dx=40, dy=120, d=.35)
q.som(p(3, "amanheceu", d=.1), E + "hit.wav", .12, dur=.5)

# 4 4ª taça: sol → mês mais quente
x, y = taca(4, 1, 1, 4, "o sol *queima*", "Apocalipse 16:8", ["“abrasasse os homens", "com fogo”"],
            "calor", "novembro", "Copernicus (preliminar) · Diário de Pernambuco, dez/2026")
q.txt("+2,05 °C", p(4, "graus", d=-.2), x - 130, y + 380, tam=110, cor=R)
q.add("elipse", p(4, "graus", d=.3), x - 130, y + 380, rx=300, ry=95, cor=R, lw=7, d=.4)
q.gif(M_CALOR, p(4, "quente", d=-.2), x + 360, y + 330, 260, base="nós em novembro")
q.car("1ª VEZ", p(4, "primeira", d=-.1), x + 330, y - 120, tam=60, rot=8)
ok(p(4, "primeira", d=.3), x - 420, y + 250, 1.1)

q.add("elipse", p(4, "quente", d=-.1), x + 40, y + 80, rx=210, ry=95, cor=R, lw=7, d=.35)
q.cam(p(4, "medido", d=-.2), 1, 1, 1.15, dx=40, dy=120, d=.35)

# 5 5ª taça: trevas → eclipse na Espanha
x, y = taca(5, 1, 0, 5, "*trevas*", "Apocalipse 16:10", ["“o seu reino", "se fez tenebroso”"],
            "eclipse", "noite", "Eclipse total, 12/08/2026 · Olhar Digital, IGN · foto: eclipse de 2024")
q.add("cota", p(5, "eclipse", d=-.1), x - 300, y + 330, x2=x + 300, y2=y + 330, ext=26)
q.txt("1905 → *2026*", p(5, "total", d=0), x, y + 290, tam=58, cor=B)
q.txt("1º total na Espanha em 121 anos", p(5, "1905", d=.2), x, y + 420, tam=30)
ok(p(5, "1905", d=.5), x + 440, y + 330, 1.1)

q.add("elipse", p(5, "espanha", d=-.1), x + 40, y + 60, rx=300, ry=210, cor=R, lw=7, d=.4)
q.car("O DIA VIROU NOITE", p(5, "virou", d=-.1), x + 230, y - 130, tam=40, rot=8)
q.cam(p(5, "primeiro", d=-.1), 1, 0, 1.14, dx=40, dy=60, d=.6)
q.cam(p(5, "total", d=0), 1, 0, 1.1, dx=0, dy=300, d=.5); q.som(p(5, "total"), E + "whoosh_soft.wav", .1, dur=.5)

# 6 6ª taça: Eufrates seca → 8%
x, y = taca(6, 2, 0, 6, "o Eufrates *seca*", "Apocalipse 16:12", ["“a sua água", "secou-se”"],
            "eufrates", "eufrates", "Iraque, 2025 · Al Jazeera, Khaleej Times (trad. nossa) · satélite NASA")
q.txt("8%", p(6, "oito", d=-.15), x - 250, y + 380, tam=150, cor=R)
q.add("elipse", p(6, "cento", d=.1), x - 250, y + 385, rx=170, ry=100, cor=R, lw=7, d=.35)
q.txt("das represas\ndo *Iraque*", p(6, "represas", d=-.1), x + 160, y + 380, tam=46)
ok(p(6, "cento", d=.4), x + 420, y + 330, 1.1)
q.som(p(6, "oito", d=-.15), E + "impact.wav", .14, dur=.6)

q.car("MAIS BAIXO EM DÉCADAS", p(6, "bateu", d=-.1), x + 220, y - 130, tam=36, rot=-6)
q.cam(p(6, "nível", d=-.1), 2, 0, 1.12, dx=40, dy=40, d=.6); q.cam(p(6, "represas", d=-.2), 2, 0, 1.12, dx=-160, dy=300, d=.5)

# 7 7ª taça: grande terremoto → Kamchatka 8,8
x, y = taca(7, 2, 1, 7, "grande *terremoto*", "Apocalipse 16:18", ["“um grande terremoto,", "qual nunca houvera”"],
            "terremoto", "rússia", "Kamchatka, 30/07/2025 · Olhar Digital, Band · foto: Mianmar 2025")
q.txt("8,8", p(7, "oito", d=-.15), x - 260, y + 380, tam=150, cor=R)
q.car("MAIOR DESDE 2011", p(7, "forte", d=-.1), x + 200, y + 380, tam=50, rot=-7)
ok(p(7, "planeta", d=.3), x + 440, y + 250, 1.1)
q.som(p(7, "oito", d=-.15), E + "boom_grave.wav", .14, dur=.8)
q.cam(p(7, "forte", d=-.1), 2, 1, 1.1, dx=0, dy=280, d=.2)

# 8 a ciência: chuva → hematita → mar vermelho · tem morador que come
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("a *ciência* explica", t + .05, x, y - 560, tam=100)
q.foto("hematita", t + .35, x - 260, y - 260, 420, rot=-2, tema=True)
q.txt("ferro\n(*hematita*)", p(8, "ferro", d=-.2), x + 250, y - 360, tam=56)
seta(p(8, "chuva", d=-.3), [[x - 40, y - 230], [x + 100, y - 180], [x + 200, y - 110]], cor=B, lw=6)
q.txt("chuva → terra → *mar*", p(8, "arrasta", d=-.2), x + 200, y - 60, tam=44)
q.txt("poluição", p(8, "mar", d=.1), x - 260, y + 80, tam=52)
q.add("xis", p(8, "mar", d=.3), x - 260, y + 80, s=120)
q.gif(M_NOJO, p(8, "come", d=-.3), x + 230, y + 300, 320, base="tem gente que come")
q.tag("NSC Total · CNN · Atlas Obscura (trad. nossa)", p(8, "ferro"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "morador", d=-.4), 2, 2, 1.0, dy=80)

q.add("elipse", p(8, "vermelha", d=-.1), x - 260, y - 200, rx=220, ry=90, cor=R, lw=7, d=.4)
q.cam(p(8, "ferro", d=-.2), 2, 2, 1.15, dx=-160, dy=-200, d=.5)

# 9 Lucas 21:11 · vários lugares, sinais do céu
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("Jesus *avisou*", t + .05, x, y - 560, tam=104)
verso(t + .35, x, y - 290, "Lucas 21:11", ["“em vários lugares, grandes terremotos…", "e grandes sinais do céu”"], w=760, rot=-1, tema=True)
q.traco("globo", p(9, "vários", d=-.3), x - 250, y + 170, 260, lw=5)
for k, (lx, ly) in enumerate([(-380, 100), (-160, 60), (-300, 280), (-120, 230)]):
    q.add("elipse", p(9, "lugares", d=-.1) + k * .08, x + lx + 20, y + ly, rx=26, ry=26, cor=R, lw=6, d=.15)
seta(p(9, "sinais", d=-.3), [[x - 80, y + 170], [x + 60, y + 190], [x + 160, y + 220]])
q.txt("6 de 7\n*marcadas*", p(9, "céu", d=-.2), x + 280, y + 260, tam=66)
q.tag("Bíblia, Almeida Atualizada", p(9, "lucas"), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "vários", d=-.4), 3, 2, 1.0, dy=80)

# 10 coincidência ou aviso? comenta aí
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("coincidência\nou *aviso*?", t + .05, x, y - 480, tam=110)
q.som(t + .05, E + "sting.wav", .14, dur=.7)
q.balao("comenta aí 👇", p(10, "comenta", d=-.2), x, y + 120)
q.tag("cada caso tem causa natural conhecida · o paralelo é leitura bíblica", p(10, "comenta"), x, y + 560, tam=24)
q.cam(t, 3, 1, 1.0, dy=-90)

q.revela(p(10, "acha", d=.15), "coincidência\nou *aviso*?", tam=200)
q.salvar(cta=p(11, "segue", d=-.1))
