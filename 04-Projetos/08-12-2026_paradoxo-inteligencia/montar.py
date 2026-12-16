# Padrão 01 · O paradoxo da inteligência. Rode: python 04-Projetos/08-12-2026_paradoxo-inteligencia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_SEILA, M_GAROA, M_LIVRO, M_NAOSABE = "198_confuso_cachorro_com_interrogacao", "215_vergonha_ator_revirando_olhos", "219_vergonha_boneco_celular_facepalm", "037_desenho_cara_de_paisagem"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def cena(i, r, c, titulo, tam=100):
    x, y = q.cel(r, c); t = q.ini[i]
    q.txt(titulo, t + .05, x, y - 560, tam=tam)
    return x, y, t


def duas(r, c, t, quando):
    q.cam(t, r, c, 1.0, dy=-90); q.cam(quando, r, c, 1.0, dy=90)


# 0 GANCHO: você vê só 5%
x, y = q.cel(0, 0)
q.txt("você vê *só 5%*", 0, x, y - 575, tam=104)
q.som(0, E + "boom_grave.wav", .18, dur=.7)
q.imp("galaxias.jpg", .12, x, y - 190, 500, rot=-2)
q.txt("Sol", p(0, "sol", d=-.15), x - 380, y + 140, tam=70)
q.txt("você", p(0, "seu", d=-.6), x - 160, y + 140, tam=70)
q.add("cartao", p(0, "boleto", d=-.2), x + 250, y + 150, w=420, pad=24, tam=38, titulo="BOLETO", ct=R, rot=4, linhas=["vence hoje", "(parte dos 5%)"])
seta(p(0, "cinco", d=-.4), [[x - 330, y + 150], [x - 360, y + 240], [x - 300, y + 300]])
q.txt("*5%*", p(0, "cinco", d=-.15), x - 160, y + 330, tam=170)
q.add("elipse", p(0, "cento", d=.1), x - 160, y + 330, rx=200, ry=120, cor=R, lw=8, d=.4)
q.car("SALVA ESSA", p(0, "salva", d=-.1), x + 230, y + 420, tam=52, rot=-6)
q.tag("NASA · TecMundo (estimativa atual)", p(0, "universo"), x, y + 560, tam=28)
q.som(p(0, "cinco", d=-.15), E + "hit.wav", .14, dur=.5)
q.cam(0, 0, 0, 1.3, dx=-180, dy=-300, d=.01); q.cam(.3, 0, 0, 1.0, dy=-90, d=.22)
q.cam(p(0, "sol", d=-.3), 0, 0, 1.12, dx=-150, dy=60, d=.25)
q.cam(p(0, "cinco", d=-.4), 0, 0, 1.0, dy=70, d=.25)

# 1 matéria escura = sei lá
x, y, t = cena(1, 0, 1, "os outros *95%*", tam=104)
q.txt("matéria escura\n*27%*", p(1, "matéria", d=-.2), x - 260, y - 330, tam=60)
q.txt("energia escura\n*68%*", p(1, "energia", d=-.2), x + 270, y - 330, tam=60)
q.add("cota", p(1, "energia", d=.3), x - 450, y - 180, x2=x + 450, y2=y - 180, ext=26)
q.foto("gato_confuso", p(1, "jeito", d=-.3), x - 250, y + 170, 340, rot=-3, tema=True)
seta(p(1, "cientista", d=-.2), [[x + 20, y + 20], [x + 130, y - 20], [x + 220, y + 20]])
q.car("SEI LÁ", p(1, "lá", d=-.15), x + 240, y + 90, tam=100, rot=-9)
q.gif(M_SEILA, p(1, "lá", d=.1), x + 260, y + 340, 300)
q.tag("NASA, building blocks of the universe", p(1, "resto"), x, y + 560, tam=28)
q.som(p(1, "lá", d=-.15), E + "sting.wav", .13, dur=.7)
duas(0, 1, t, p(1, "jeito", d=-.4))

# 2 a ilha do conhecimento
x, y, t = cena(2, 0, 2, "a *ilha* do saber", tam=100)
q.foto("gleiser", t + .35, x - 310, y - 200, 290, rot=-3, tema=True)
q.imp("ilha.jpg", p(2, "ilha", d=-.2), x + 220, y - 270, 520, rot=3)
q.add("elipse", p(2, "cresce", d=-.2), x - 100, y + 180, rx=130, ry=80, cor=B, lw=8, d=.4)
q.add("elipse", p(2, "maior", d=-.2), x - 100, y + 180, rx=330, ry=210, cor=R, lw=8, d=.6)
q.txt("saber", p(2, "cresce"), x - 100, y + 180, tam=56)
seta(p(2, "praia", d=-.2), [[x + 130, y + 40], [x + 240, y - 10], [x + 330, y + 50]])
q.txt("praia do\n*desconhecido*", p(2, "praia"), x + 320, y + 180, tam=48)
q.car("CRESCE JUNTO", p(2, "desconhecido", d=-.2), x + 200, y + 430, tam=52, rot=-7)
q.tag("Marcelo Gleiser, A Ilha do Conhecimento (2014) · paráfrase", p(2, "marcelo"), x, y + 560, tam=26)
duas(0, 2, t, p(2, "cresce", d=-.5))

# 3 as duas nuvens de Kelvin
x, y, t = cena(3, 1, 2, "duas *nuvens*", tam=110)
q.foto("kelvin", t + .35, x - 290, y - 210, 340, rot=-3, tema=True)
q.foto("nuvens", p(3, "nuvens", d=-.2), x + 240, y - 280, 460, rot=3)
q.car("1900", p(3, "kelvin", d=-.1), x - 290, y - 10, tam=60, rot=-8)
seta(p(3, "relatividade", d=-.4), [[x + 120, y - 100], [x - 80, y + 0], [x - 220, y + 120]])
q.txt("relatividade", p(3, "relatividade", d=-.15), x - 250, y + 190, tam=64)
seta(p(3, "quântica", d=-.4), [[x + 260, y - 90], [x + 300, y + 30], [x + 260, y + 120]], cor=B)
q.txt("física\n*quântica*", p(3, "quântica", d=-.15), x + 270, y + 220, tam=64)
q.gif(M_GAROA, p(3, "garoa", d=-.3), x - 80, y + 390, 260, base="que garoa!")
q.tag("a frase “a física acabou” NÃO é dele · Wikiquote, arXiv", p(3, "avisou"), x, y + 560, tam=26)
q.som(p(3, "relatividade", d=-.15), E + "boom_grave.wav", .12, dur=.7)
duas(1, 2, t, p(3, "relatividade", d=-.6))

# 4 tensão de Hubble
x, y, t = cena(4, 1, 1, "67 ou *73*?", tam=110)
q.imp("p_meteored.jpg", t + .35, x, y - 300, 720, rot=-2)
q.txt("universo\nbebê", p(4, "jeitos", d=-.2), x - 270, y - 40, tam=52)
q.txt("universo\nvizinho", p(4, "jeitos", d=.2), x + 270, y - 40, tam=52)
q.txt("67", p(4, "sessenta", d=-.15), x - 270, y + 160, tam=170, cor=B)
q.txt("*73*", p(4, "setenta", d=-.15), x + 270, y + 160, tam=170)
q.add("xis", p(4, "setenta", d=.3), x, y + 160, s=120)
q.add("cota", p(4, "setenta", d=.5), x - 270, y + 320, x2=x + 270, y2=y + 320, ext=26)
q.car("NÃO BATE", p(4, "setenta", d=.6), x, y + 420, tam=60, rot=-7)
q.tag("km/s por megaparsec · NASA, Meteored · abril/2026", p(4, "velocidade"), x, y + 560, tam=26)
q.som(p(4, "setenta", d=-.15), E + "hit.wav", .13, dur=.5)
duas(1, 1, t, p(4, "sessenta", d=-.6))

# 5 James Webb
x, y, t = cena(5, 1, 0, "aí veio o *Webb*", tam=100)
q.foto("webb", t + .35, x - 250, y - 190, 320, rot=-3, tema=True)
q.car("NASA", p(5, "telescópio"), x + 330, y - 290, tam=60, rot=8)
seta(p(5, "galáxia", d=-.4), [[x + 90, y - 170], [x + 230, y - 100], [x + 250, y + 0]])
q.txt("galáxia\n*cedo demais*", p(5, "galáxia", d=-.15), x + 220, y + 30, tam=68)
q.txt("*280 mi*", p(5, "duzentos", d=-.15), x - 220, y + 250, tam=120)
q.add("cota", p(5, "anos", d=-.2), x - 450, y + 360, x2=x + 40, y2=y + 360, ext=26)
q.txt("anos após o Big Bang", p(5, "bang", d=-.4), x - 200, y + 455, tam=44)
q.car("NÃO ERA ESPERADA", p(5, "bang"), x + 230, y + 320, tam=40, rot=-8)
q.tag("galáxia MoM-z14 · Correio Braziliense, 2025", p(5, "james"), x, y + 560, tam=28)
duas(1, 0, t, p(5, "duzentos", d=-.5))

# 6 energia escura enfraquecendo?
x, y, t = cena(6, 2, 0, "o mistério *muda*", tam=100)
q.imp("p_terra.jpg", t + .35, x, y - 290, 720, rot=2)
q.lin(p(6, "talvez", d=-.2), [[x - 400, y + 20], [x - 200, y + 40], [x, y + 90], [x + 180, y + 170], [x + 380, y + 280]], cor=B, lw=9, d=.9, seta=True)
q.txt("energia escura", p(6, "energia", d=-.15), x - 240, y - 60, tam=56)
q.txt("*enfraquecendo?*", p(6, "enfraquecendo", d=-.15), x - 160, y + 260, tam=72)
q.car("SÓ INDÍCIO", p(6, "enfraquecendo", d=.3), x + 260, y + 70, tam=54, rot=-9)
q.txt("nem o mistério\nfica parado", p(6, "nem", d=-.1), x, y + 420, tam=54)
q.tag("DESI 2024–2025 · Terra, Revista Fórum", p(6, "escura"), x, y + 580, tam=24)
duas(2, 0, t, p(6, "enfraquecendo", d=-.5))

# 7 artigos por minuto
x, y, t = cena(7, 2, 1, "papel *demais*", tam=110)
q.foto("livros", t + .35, x - 280, y - 200, 380, rot=-3, tema=True)
q.txt("*~3 mi*\nartigos/ano", p(7, "milhões", d=-.4), x + 240, y - 300, tam=84)
seta(p(7, "cinco", d=-.4), [[x + 240, y - 120], [x + 280, y - 40], [x + 240, y + 20]])
q.txt("*5 por minuto*", p(7, "cinco", d=-.15), x + 210, y + 110, tam=70)
q.add("elipse", p(7, "minuto", d=.1), x + 210, y + 110, rx=300, ry=80, cor=R, lw=7, d=.4)
q.gif(M_LIVRO, p(7, "livro", d=-.8), x + 120, y + 360, 320, base="e o seu livro?")
q.car("PÁGINA 12", p(7, "livro", d=-.1), x - 280, y + 250, tam=56, rot=-8)
q.tag("Pesquisa FAPESP (2023) · por minuto: conta nossa", p(7, "artigos"), x, y + 560, tam=26)
q.som(p(7, "cinco", d=-.15), E + "tick.wav", .15, dur=.3)
duas(2, 1, t, p(7, "cinco", d=-.5))

# 8 a cor do universo
x, y, t = cena(8, 2, 2, "até a *cor*", tam=110)
q.imp("p_canaltech.jpg", t + .35, x, y - 300, 700, rot=-2)
q.txt("verde", p(8, "verde", d=-.15), x - 270, y + 0, tam=90)
q.add("xis", p(8, "erro", d=-.1), x - 270, y + 0, s=170)
seta(p(8, "média", d=-.4), [[x - 100, y + 20], [x + 20, y + 60], [x + 80, y + 130]])
q.foto("cafe", p(8, "bege", d=-.3), x + 260, y + 200, 400, rot=4)
q.txt("*bege*\ncafé com leite", p(8, "café", d=-.2), x - 230, y + 270, tam=70)
q.car("ERRO NO PROGRAMA", p(8, "programa", d=-.1), x - 200, y + 450, tam=42, rot=-6)
q.tag("Canaltech · estudo de 200 mil galáxias, 2002", p(8, "universo"), x, y + 560, tam=28)
q.som(p(8, "erro", d=-.1), E + "sting.wav", .12, dur=.6)
duas(2, 2, t, p(8, "média", d=-.6))

# 9 Ig Nobel
x, y, t = cena(9, 3, 2, "quem não sabe\n*que não sabe*", tam=88)
q.foto("trofeu", t + .35, x - 300, y - 140, 340, rot=-5, tema=True)
q.add("cartao", p(9, "dunningkruger", d=-.2), x + 210, y - 200, w=540, pad=26, tam=40, titulo="efeito Dunning-Kruger", ct=R, rot=2,
      linhas=["quem vai pior", "tende a se achar", "melhor (1999)"])
seta(p(9, "ganhou", d=-.3), [[x + 180, y - 20], [x + 90, y + 70], [x - 40, y + 110]])
q.car("IG NOBEL 2000", p(9, "nobel", d=-.15), x - 170, y + 160, tam=66, rot=-8)
q.gif(M_NAOSABE, p(9, "oscar", d=-.2), x + 250, y + 320, 320, base="eu sei tudo")
q.tag("PsicoUSP · Improbable Research (há críticas ao efeito)", p(9, "estudo"), x, y + 560, tam=26)
q.som(p(9, "nobel", d=-.15), E + "hit.wav", .13, dur=.5)
duas(3, 2, t, p(9, "ganhou", d=-.5))

# 10 perguntas melhores
x, y, t = cena(10, 3, 1, "saber mais =\n*perguntar melhor*", tam=96)
q.txt("resposta", p(10, "saber", d=.3), x - 280, y - 180, tam=70)
seta(p(10, "achar", d=-.3), [[x - 130, y - 150], [x, y - 120], [x + 90, y - 70]])
q.txt("*novas dúvidas*", p(10, "perguntas", d=-.15), x + 200, y + 0, tam=72)
q.add("elipse", p(10, "melhores", d=-.1), x + 200, y + 0, rx=300, ry=90, cor=R, lw=7, d=.4)
q.balao("qual é a sua? 👇", p(10, "qual", d=-.2), x, y + 270)
q.tag("o paradoxo: a ilha cresce, a praia também", p(10, "saber"), x, y + 560, tam=28)
duas(3, 1, t, p(10, "qual", d=-.5))

q.revela(p(10, "conta", d=.25), "qual é a sua\n*pergunta*?", tam=120)
q.salvar(cta=p(11, "segue", d=-.1))
