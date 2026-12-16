# Padrão 01 (modelo: vídeo 89). Padrões mentais x programas de PC. Rode da raiz.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def img(nome, t, x, y, w, **k):
    if os.path.exists(os.path.join(A, "assets", "fotos", nome + ".png")):
        q.foto(nome, t, x, y, w, **k)
    else:
        q.imp(nome + ".jpg", t, x, y, w, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("tem *programa*\nrodando em você", 0, x, y - 575, tam=96)
img("computador", .2, x - 250, y + 0, 250, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("2º PLANO", .6, x + 280, y - 260, tam=64, rot=9)
q.gif("130_raiva_boneco_surtando_no_computador", .9, x + 270, y + 20, 320)
seta(p(0, "sem", d=-.2), [[x + 20, y + 40], [x + 130, y + 130], [x + 240, y + 190]])
q.txt("você nem\n*abriu*", p(0, "sem", d=-.1), x + 270, y + 210, tam=70)
q.add("elipse", p(0, "abrir", d=.05), x + 270, y + 290, rx=210, ry=110, cor=R, lw=7, d=.35)
q.car("SALVA ESSE", p(0, "salva", d=-.05), x - 230, y + 330, tam=68, rot=-7)
q.cam(0, 0, 0, 1.25, dx=-190, dy=-280, d=.01); q.cam(.35, 0, 0, 1.0, dy=-90, d=.25)
q.cam(.9, 0, 0, 1.16, dx=-170, dy=-160, d=.2); q.cam(1.7, 0, 0, 1.16, dx=190, dy=-140, d=.2)
q.cam(2.5, 0, 0, 1.0, dy=70, d=.25)

# 1 gatilho → executa; 43%
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("padrão *mental*", t + .05, x, y - 560, tam=104)
img("despertador_novo", p(1, "gatilho", d=-.35), x - 300, y - 280, 280, rot=-4, tema=True)
q.txt("*gatilho*", p(1, "gatilho"), x - 300, y - 90, tam=62)
seta(p(1, "executa", d=-.3), [[x - 120, y - 280], [x + 40, y - 300], [x + 130, y - 280]])
q.add("cartao", p(1, "executa", d=-.1), x + 320, y - 260, w=360, pad=26, tam=34, titulo="executa()", ct=B, rot=2,
      linhas=["roda sozinho,", "sem perguntar"])
q.barras([("no automático (hábito)", 43, "vermelho", p(1, "quatro", d=-.15)), ("o resto", 57, "grafite", p(1, "cada"))],
         p(1, "quatro", d=-.15), x, y + 50, w=900, suf="%", tam=52)
q.som(p(1, "quatro"), E + "hit.wav", .13, dur=.6)
q.car("NO AUTOMÁTICO", p(1, "dez", d=-.1), x + 150, y + 450, tam=66, rot=-6)
q.cam(p(1, "quatro", d=-.1), 0, 1, 1.16, dx=-160, dy=190, d=.22); q.cam(p(1, "dez", d=-.1), 0, 1, 1.1, dx=150, dy=240, d=.22)
q.cam(p(1, "ações", d=-.1), 0, 1, 1.0, dy=80, d=.22)
q.tag("Wood et al., 2002 · universitários, autorrelato", p(1, "estudo"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "num", d=-.2), 0, 1, 1.0, dy=80)

# 2 Kahneman e Dweck
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("dos *livros*", t + .05, x, y - 560, tam=104)
img("kahneman", t + .3, x - 290, y - 230, 330, rot=-3, tema=True)
q.txt("Kahneman", t + .45, x - 290, y + 0, tam=48)
seta(p(2, "chama", d=-.1), [[x - 100, y - 240], [x + 20, y - 260], [x + 90, y - 250]], cor=B, lw=6)
q.add("cartao", p(2, "sistema", d=-.3), x + 300, y - 240, w=380, pad=26, tam=32, titulo="Sistema 1", ct=R, rot=2,
      linhas=["rápido, automático", "Rápido e Devagar"])
img("dweck", p(2, "dweck", d=-.25), x - 290, y + 270, 300, rot=3, tema=True)
q.txt("Dweck: mente *fixa*", p(2, "dweck"), x + 230, y + 130, tam=50)
q.marca("não nasci", p(2, "fixa", d=-.1), x + 230, y + 250, depois=" pra isso", em=p(2, "nasci"), tam=58)
q.car("TRAVOU", p(2, "isso", d=-.35), x + 250, y + 380, tam=60, rot=-7)
q.cam(p(2, "isso", d=-.35), 0, 2, 1.14, dx=170, dy=120, d=.25)
q.tag("Mindset: efeito fraco em meta-análises", p(2, "isso", d=-.2), x + 170, y + 500, tam=30)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "dweck", d=-.3), 0, 2, 1.0, dy=80)

# 3 tudo ou nada
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("bug: *tudo ou nada*", t + .05, x, y - 560, tam=90)
q.imp("p_distorcoes.jpg", t + .3, x, y - 255, 700, rot=0, tema=True)
q.grifo(p(3, "lista", d=-.1), x - 334, y - 134, 608, h=26)
q.grifo(p(3, "lista", d=.3), x - 334, y - 110, 622, h=26)
img("lixeira", p(3, "errou", d=-.3), x - 270, y + 190, 330, rot=-3, tema=True)
seta(p(3, "deletou", d=-.3), [[x + 40, y + 120], [x - 60, y + 90], [x - 120, y + 130]])
q.txt("errou *1 vez*", p(3, "errou", d=-.1), x + 260, y + 80, tam=64)
q.car("DIA DELETADO", p(3, "deletou", d=-.05), x + 240, y + 250, tam=54, rot=-6)
q.gif("121_engracado_gato_chorando_no_computador", p(3, "dia", d=-.2), x + 260, y + 430, 250)
q.som(p(3, "deletou"), E + "impact.wav", .14, dur=.6)
q.tag("Tua Saúde · terapia cognitiva", p(3, "terapia"), x - 230, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "tudo", d=-.3), 1, 2, 1.0, dy=80)

# 4 catastrofização
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("bug: *catástrofe*", t + .05, x, y - 560, tam=94)
img("chefe", t + .3, x - 250, y - 190, 400, rot=-2, tema=True)
q.conversa("Chefe", [("ele", "oi", p(4, "oi", d=-.1))], p(4, "chefe", d=-.2), x + 270, y - 250, 420)
seta(p(4, "já", d=-.2), [[x + 270, y - 80], [x + 270, y + 20], [x + 250, y + 100]])
q.car("DEMITIDO?!", p(4, "demitido", d=-.1), x + 195, y + 220, tam=72, rot=-8)
q.gif("120_engracado_guaxinim_girando", p(4, "vê", d=-.2), x - 260, y + 270, 340, base="sua cabeça")
q.som(p(4, "demitido"), E + "sting.wav", .14, dur=.7)
q.tag("irmão do bug: “ler mente”", p(4, "demitido", d=.2), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "você", d=-.3), 1, 1, 1.0, dy=70)

# 5 checar provas
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("atualização *1*", t + .05, x, y - 560, tam=100)
img("lupa", t + .25, x, y - 260, 380, rot=-4, tema=True)
q.marca("provas", p(5, "cheque", d=-.1), x, y + 0, antes="cheque as ", em=p(5, "provas"), tam=84)
seta(p(5, "provas"), [[x - 80, y + 120], [x - 220, y + 170], [x - 250, y + 240]], cor=B, lw=6, d=.25)
seta(p(5, "provas", d=.1), [[x + 80, y + 120], [x + 220, y + 170], [x + 250, y + 240]], lw=6, d=.25)
q.add("cartao", p(5, "desse", d=-.1), x - 260, y + 350, w=380, pad=24, tam=32, titulo="a favor", ct=B, rot=-2, linhas=["o que é fato?"])
q.add("cartao", p(5, "pensamento", d=-.1), x + 260, y + 350, w=380, pad=24, tam=32, titulo="contra", ct=R, rot=2, linhas=["o que desmente?"])
q.tag("reestruturação cognitiva (TCC)", p(5, "provas"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "provas", d=-.1), 1, 0, 1.0, dy=80)

# 6 se-então + gatilho
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("atualização *2*", t + .05, x, y - 560, tam=100)
q.add("cartao", p(6, "comando", d=-.3), x - 220, y - 320, w=520, pad=30, tam=42, titulo="SE der 7h", ct=B, rot=-2,
      linhas=["ENTÃO calço", "o tênis"], tema=True)
img("tenis", p(6, "calço", d=-.25), x + 290, y - 230, 360, rot=4, tema=True)
seta(p(6, "então", d=-.2), [[x - 60, y - 130], [x + 40, y - 50], [x + 150, y - 60]])
q.txt("e mude o\n*gatilho*", p(6, "mude", d=-.2), x - 240, y + 80, tam=80)
seta(p(6, "gatilho", d=-.2), [[x - 30, y + 190], [x + 80, y + 200], [x + 150, y + 200]], cor=B, lw=6, d=.25)
q.txt("ambiente\n*novo*", p(6, "gatilho"), x + 300, y + 120, tam=64)
q.tag("exemplo nosso · Gollwitzer & Sheeran, 2006", p(6, "se"), x, y + 560, tam=28)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "mude", d=-.3), 2, 0, 1.0, dy=70)

# 7 21 é mito, 66 em média
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("*21 dias?* mito", t + .05, x, y - 560, tam=104)
q.imp("p_21dias.jpg", t + .3, x, y - 240, 700, rot=0, tema=True)
q.grifo(p(7, "sessenta", d=-.1), x + 152, y - 160, 106, h=34)
q.barras([("o mito", 21, "grafite", t + .45), ("o estudo (média)", 66, "vermelho", p(7, "sessenta", d=-.15))],
         t + .45, x, y + 15, w=900, suf=" dias", tam=56)
q.car("MITO", p(7, "mito", d=-.05), x + 110, y + 90, tam=60, rot=-9)
q.som(p(7, "sessenta"), E + "impact.wav", .14, dur=.6)
q.gif("161_interessante_explosao_mental", p(7, "média", d=-.2), x - 290, y + 460, 230)
q.tag("Lally, 2009 · de 18 a 254 dias", p(7, "estudo"), x + 160, y + 450, tam=32)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "sessenta", d=-.4), 2, 1, 1.0, dy=60)

# 8 pergunta final (2ª metade da fala 7)
x, y = q.cel(2, 2); t = p(7, "qual", d=-.2)
q.txt("qual *bug*\nvocê corrige\n*primeiro?*", t, x, y - 480, tam=118)
for k, nome in enumerate(("tudo ou nada", "catástrofe", "mente fixa")):
    yy = y + 50 + k * 140
    q.add("caixa", p(7, "bug", d=-.1) + k * .12, x - 320, yy, w=80, h=80, lw=6, d=.2)
    q.txt(nome, p(7, "bug") + k * .12, x - 200, yy - 5, tam=66, centro=False)
q.add("elipse", p(7, "primeiro"), x - 280, y + 90, rx=90, ry=80, cor=R, lw=7, d=.3)
q.cam(t, 2, 2, 1.0, d=.45)

q.revela(p(7, "primeiro", d=.55), "qual *bug* você corrige?", tam=210)
q.salvar(cta=p(8, "segue", d=-.1))
