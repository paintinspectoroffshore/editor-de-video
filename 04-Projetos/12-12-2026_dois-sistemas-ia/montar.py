# A CONTINHA QUE DERRUBOU HARVARD — PADRÃO 01 (lote 6, vídeo 1). Imagem única: LEBRE (chute) × TARTARUGA (conta).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from PIL import Image
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "235_e_olhos", "027_reacao_casal_entediado", "230_trabalho_boneco_sinal_de_ok"
_imp = q.imp


def foto(src, t, x, y, w, h=380, **k):  # foto limitada em altura: não invade o título
    im = Image.open(os.path.join(q.F, src))
    _imp(src, t, x, y, min(w, int(h * im.width / im.height)), **k)


def cena(n, r, c, titulo, tam=96, dy=90, pal=None):
    x, y = q.cel(r, c); t = q.ini[n]
    q.txt(titulo, t + .05, x, y - 565, tam=tam, tema=True)
    q.cam(t, r, c, 1.0, dy=-90)
    if pal: q.cam(p(n, pal, d=-.1), r, c, 1.06, dy=dy, d=4.0, e="lin")
    return x, y, t


def baque(t): q.som(t, E + "impact.wav", .12, dur=.5)


bola3d = {"pecas": [
    {"f": "torno", "pts": [[0, 0], [0.12, 0.0], [0.13, 0.05], [0.06, 0.12], [0.07, 0.7], [0.17, 1.35], [0.2, 1.8], [0.17, 1.95], [0, 1.98]], "p": [-1.0, 0.22, -0.1], "r": [0, 0, -90], "m": "madeira", "anim": "cai"},
    {"f": "esfera", "t": [0.34], "p": [0.25, 0.34, 0.6], "m": "branco", "anim": "cai", "ordem": 1},
    {"f": "toro", "t": [0.345, 0.012], "p": [0.25, 0.34, 0.6], "r": [70, 25, 0], "m": "vermelho", "anim": "cresce", "ordem": 2},
]}

# 0 gancho
x, y = q.cel(0, 0)
q.txt("a *continha*\nde R$ 1,10", 0, x, y - 565, tam=92, tema=True)
q.obj("taco_e_bola", .1, x - 220, y - 130, 440, receita=bola3d, el=30)
q.traco("faculdade_colunas", .5, x + 280, y - 120, 260, lw=3)
q.car("HARVARD?", p(0, "Harvard", d=-.4), x + 250, y + 70, tam=58, rot=-8)
q.gif(M1, .9, x - 40, y + 330, 380, base="peraí...", tema=True)
q.lin(1.3, [[x - 250, y + 40], [x - 330, y + 180], [x - 260, y + 280]], cor=R, lw=3, d=.8, seta=True)
q.car("ERRARAM", p(0, "metade", d=0), x + 280, y + 300, tam=56, rot=9)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-230, -320, 1.22), ate=(170, 130, .98))
for _t in (.4, 1.5, 2.3): q.som(_t, E + "impact.wav", .10, dur=.4)

# 1 faz comigo
x, y, t = cena(1, 0, 1, "faz *comigo*", pal="bastão")
foto("bastao.jpg", t + .3, x - 90, y - 170, 600, rot=-2, tema=True)
q.traco("taco_bola", p(1, "bastão", d=0), x + 300, y + 60, 230, lw=3)
q.num("R$ 1,10", p(1, "real", d=-.2), x - 90, y + 290, tam=130, cor=B, circ=p(1, "dez", d=.1))
q.tag("os dois juntos", p(1, "dez", d=.2), x + 80, y + 480, tam=40)

# 2 a pergunta
x, y, t = cena(2, 0, 2, "quanto custa\na *bola*?", tam=88, pal="bola")
q.traco("conta_balanco", t + .4, x - 180, y - 130, 440, lw=3, tema=True)
q.tag("bastão = bola + R$ 1,00", p(2, "mais", d=-.2), x + 60, y + 170, tam=50)
q.car("BOLA = ?", p(2, "Quanto", d=-.1), x, y + 350, tam=90, rot=-5)
baque(p(2, "Quanto"))

# 3 errou
x, y, t = cena(3, 1, 2, "pensou *10*?", pal="bola")
q.traco("folha_chute", t + .3, x - 260, y - 150, 300, lw=3, tema=True)
q.car("ERROU", p(3, "Errou", d=-.15), x + 170, y - 250, tam=90, rot=-9)
baque(p(3, "Errou"))
q.num("R$ 0,05", p(3, "cinco", d=-.2), x + 130, y + 70, tam=120, cor=R, circ=p(3, "cinco", d=.3))
q.tag("bastão: R$ 1,05", p(3, "bastão", d=-.1), x + 100, y + 250, tam=50)
q.tag("0,05 + 1,05 = 1,10", p(3, "cinco", n=2, d=.2), x, y + 420, tam=46)

# 4 o teste
x, y, t = cena(4, 1, 1, "o *teste*", pal="Nobel")
foto("kahneman.jpg", t + .3, x - 250, y - 160, 330, rot=-2, tema=True)
foto("livro_rd.jpg", p(4, "Rápido", d=-.5), x + 180, y - 150, 300, rot=3)
q.traco("medalha_premio", p(4, "Nobel", d=-.2), x + 300, y + 210, 200, lw=3)
q.tag("Shane Frederick · 2005", p(4, "Shane", d=0), x - 130, y + 150, tam=40)
q.tag("Daniel Kahneman", p(4, "Kahneman", d=-.1), x - 190, y + 280, tam=40)
q.car("RÁPIDO E DEVAGAR", p(4, "Devagar", d=-.2), x - 20, y + 420, tam=52, rot=-4)
q.tag("Frederick, Journal of Economic Perspectives", p(4, "conta", d=.2), x, y + 560, tam=24)

# 5 sistema 1
x, y, t = cena(5, 1, 0, "Sistema *1*", tam=110, pal="rápido")
q.traco("lebre_veloz", t + .3, x - 40, y - 130, 520, lw=3, tema=True)
q.car("RÁPIDO", p(5, "rápido", d=-.2), x + 200, y + 190, tam=80, rot=-7)
q.tag("automático", p(5, "automático", d=-.2), x - 220, y + 200, tam=52)
q.tag("chuta antes de conferir", p(5, "chuta", d=-.2), x, y + 390, tam=48)
baque(p(5, "chuta"))

# 6 sistema 2
x, y, t = cena(6, 2, 0, "Sistema *2*", tam=110, pal="lento")
q.traco("tartaruga_calma", t + .3, x - 150, y - 150, 420, lw=3, tema=True)
q.car("LENTO", p(6, "lento", d=-.2), x + 260, y - 260, tam=72, rot=8)
q.tag("faz a conta", p(6, "conta", d=-.3), x - 210, y + 130, tam=50)
q.gif(M2, p(6, "preguiça", d=-.4), x + 130, y + 300, 360, tema=True)
q.car("PREGUIÇA", p(6, "preguiça", d=0), x - 230, y + 340, tam=56, rot=-9)

# 7 a IA no chute
x, y, t = cena(7, 2, 1, "a *IA* também", tam=96, pal="chute")
q.traco("robo_dardo", t + .3, x - 60, y - 130, 520, lw=3, tema=True)
q.car("NO CHUTE", p(7, "chute", d=-.2), x - 190, y + 210, tam=70, rot=-7)
q.tag("respondia na hora", p(7, "respondia", d=-.1), x + 110, y + 320, tam=48)
q.tag("errava conta difícil", p(7, "tropeçava", d=-.1), x, y + 450, tam=48)
baque(p(7, "tropeçava"))

# 8 pensa antes
x, y, t = cena(8, 2, 2, "pensar *antes*", pal="OpenAI")
foto("print_o1.png", t + .3, x - 10, y - 180, 720, h=420, rot=1, tema=True)
q.traco("maquina_demora", p(8, "pensa", d=-.2), x - 250, y + 190, 250, lw=3)
q.num("2024", p(8, "vinte", d=-.1), x + 150, y + 180, tam=130, cor=B, circ=p(8, "quatro", d=.2))
q.tag("modelo o1 · OpenAI", p(8, "modelo", d=0), x + 130, y + 380, tam=44)
q.tag("openai.com · set/2024", p(8, "antes", d=0), x, y + 560, tam=24)

# 9 13 -> 83
x, y, t = cena(9, 3, 2, "o *salto*", tam=110, pal="prova")
q.traco("barras_salto", t + .3, x - 170, y - 120, 400, lw=3, tema=True)
q.num("13%", p(9, "treze", d=-.15), x + 260, y - 200, tam=100, cor=R)
q.num("83%", p(9, "oitenta", d=-.15), x + 210, y + 100, tam=150, cor=B, circ=p(9, "três", d=.2))
q.gif(M3, p(9, "saltou", d=-.2), x - 100, y + 320, 330)
q.tag("prova de olimpíada de matemática", p(9, "olimpíada", d=0), x + 90, y + 470, tam=34)
q.tag("dado da própria OpenAI · 2024", p(9, "cento", d=-.2), x, y + 560, tam=24)

# 10 quando usar
x, y, t = cena(10, 3, 1, "qual *usar*?", tam=104, pal="Dinheiro")
q.traco("caminho_dois", t + .3, x, y - 190, 380, lw=3, tema=True)
q.tag("simples: rápido", p(10, "simples", d=-.3), x - 210, y + 100, tam=46)
q.tag("dinheiro", p(10, "Dinheiro", d=-.1), x - 270, y + 230, tam=44)
q.tag("contrato", p(10, "contrato", d=-.1), x + 20, y + 290, tam=44)
q.tag("briga", p(10, "briga", d=-.1), x + 270, y + 230, tam=44)
q.traco("freio_dedo", p(10, "chame", d=-.2), x - 260, y + 410, 200, lw=3)
q.car("PARE E CONFIRA", p(10, "pare", d=-.2), x + 100, y + 410, tam=56, rot=-5)
baque(p(10, "pare"))

# 11 fecho + pergunta
x, y, t = cena(11, 3, 0, "falta *você*", tam=110)
q.traco("relogio_pensa", t + .3, x - 60, y - 140, 440, lw=3, tema=True)
q.car("CAIU NOS 10?", p(11, "Você", n=2, d=-.1), x, y + 250, tam=80, rot=-6)

tr = p(11, "caiu", d=.5)
q.revela(tr, "a IA aprendeu a *desacelerar*. e você?", tam=108)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(12, "segue", d=-.1))
