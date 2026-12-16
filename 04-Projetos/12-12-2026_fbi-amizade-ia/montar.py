# A FÓRMULA DA AMIZADE — PADRÃO 01 (lote 6, vídeo 3). Imagem única: QUATRO PEÇAS × UMA AMIZADE.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from PIL import Image
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "080_robo_ia_robozinho_curioso", "082_robo_ia_robo_pepper", "117_engracado_gatinho_na_coberta"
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


def fecho(palavra, titulo, n=1, d=.5):
    tr = p(11, palavra, n=n, d=d)
    q.revela(tr, titulo, tam=108)
    q.som(tr + .1, E + "sting.wav", .14, dur=.7)
    for _w, _z, _x in (("porque", 1.09, 1500), ("algo", 1.0, 1650)):
        q.C.append(dict(t=p(12, _w, d=-.2), d=1.6, x=_x, y=2610, z=q.z_rev * _z, r=0, i=0))
    q.salvar(cta=p(12, "segue", d=-.1))

blocos3d = {"pecas": [
    {"f": "caixa", "t": [0.8, 0.6, 0.8], "p": [-0.43, 0.3, 0], "m": "vermelho", "raio": .06, "anim": "cai"},
    {"f": "caixa", "t": [0.8, 0.6, 0.8], "p": [0.43, 0.3, 0], "m": "azul", "raio": .06, "anim": "cai", "ordem": .5},
    {"f": "caixa", "t": [0.8, 0.6, 0.8], "p": [-0.3, 0.92, 0], "r": [0, 12, 0], "m": "amarelo", "raio": .06, "anim": "cai", "ordem": 1},
    {"f": "caixa", "t": [0.8, 0.6, 0.8], "p": [0.1, 1.54, 0], "r": [0, -10, 0], "m": "rosa", "raio": .06, "anim": "cai", "ordem": 1.5},
]}
x, y = q.cel(0, 0)
q.txt("a fórmula\ndo *FBI*", 0, x, y - 565, tam=96, tema=True)
q.obj("quatro_blocos", .1, x - 230, y - 90, 340, receita=blocos3d, el=22)
q.traco("distintivo_fbi", .5, x + 280, y - 100, 250, lw=3)
q.car("GOSTAR DE VOCÊ", p(0, "gostar", d=-.3), x + 190, y + 100, tam=50, rot=-8)
q.gif(M1, .9, x - 150, y + 330, 340, base="quer ser meu amigo?", tema=True)
q.lin(1.3, [[x - 250, y + 80], [x - 330, y + 200], [x - 260, y + 290]], cor=R, lw=3, d=.8, seta=True)
q.car("A IA CUMPRE", p(0, "inteligência", d=-.2), x + 260, y + 340, tam=52, rot=8)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-230, -320, 1.22), ate=(170, 130, .98))
for _t in (.4, 1.5, 2.3): q.som(_t, E + "impact.wav", .10, dur=.4)

x, y, t = cena(1, 0, 1, "o *livro*", tam=110, pal="Persuasão")
foto("livro_fbi.jpg", t + .3, x - 200, y - 150, 340, rot=-3, tema=True)
foto("fbi.jpg", p(1, "FBI", d=-.4), x + 190, y - 180, 380, h=330, rot=2)
q.traco("segredo_boca", p(1, "amizade", d=-.2), x + 260, y + 120, 250, lw=3)
q.tag("Jack Schafer · ex-agente", p(1, "Schafer", d=-.1), x - 40, y + 240, tam=46)
q.car("4 COISAS", p(1, "quatro", d=-.2), x - 30, y + 390, tam=80, rot=-5)
q.tag("Manual de Persuasão do FBI, 2015", p(1, "constrói", d=0), x, y + 560, tam=24)
baque(p(1, "quatro"))

x, y, t = cena(2, 0, 2, "*1* e *2*", tam=120, pal="Frequência")
q.traco("dois_perto", t + .3, x - 180, y - 160, 340, lw=3, tema=True)
q.car("PROXIMIDADE", p(2, "Proximidade", d=-.1), x + 160, y - 80, tam=56, rot=6)
q.tag("estar perto", p(2, "perto", d=-.1), x + 190, y + 60, tam=46)
q.traco("agenda_repete", p(2, "Frequência", d=-.2), x - 190, y + 260, 310, lw=3)
q.car("FREQUÊNCIA", p(2, "Frequência", d=0), x + 170, y + 230, tam=56, rot=-6)
q.tag("aparecer muitas vezes", p(2, "vezes", d=-.1), x + 110, y + 380, tam=40)

x, y, t = cena(3, 1, 2, "*3* e *4*", tam=120, pal="Intensidade")
q.traco("cronometro_80", t + .3, x - 220, y - 140, 290, lw=3, tema=True)
q.car("DURAÇÃO", p(3, "Duração", d=-.1), x + 150, y - 160, tam=62, rot=6)
q.tag("ficar mais tempo", p(3, "tempo", d=-.1), x + 170, y - 30, tam=46)
q.traco("chama_forte", p(3, "Intensidade", d=-.2), x - 220, y + 260, 250, lw=3)
q.car("INTENSIDADE", p(3, "Intensidade", d=0), x + 150, y + 200, tam=62, rot=-6)
q.tag("atender o que você precisa", p(3, "precisa", d=-.1), x + 90, y + 370, tam=40)
baque(p(3, "Intensidade"))

x, y, t = cena(4, 1, 1, "o *alvo*", tam=110, pal="diplomata")
foto("mercado.jpg", t + .3, x - 40, y - 160, 600, rot=-2, tema=True)
q.traco("sombra_banco", p(4, "diplomata", d=-.2), x - 270, y + 220, 260, lw=3)
q.car("SEM PUXAR ASSUNTO", p(4, "puxar", d=-.3), x + 90, y + 260, tam=46, rot=-5)
q.tag("só aparecia no caminho", p(4, "aparecia", d=-.1), x + 110, y + 400, tam=42)
q.tag("relato contado no livro", p(4, "assunto", d=0), x, y + 560, tam=24)

x, y, t = cena(5, 1, 0, "devagar *ele* chega", tam=82, pal="apresentou")
q.traco("cesta_mercado", t + .3, x - 220, y - 140, 320, lw=3, tema=True)
q.tag("voltou várias vezes", p(5, "vezes", d=-.2), x + 150, y - 200, tam=42)
q.tag("ficou mais tempo", p(5, "tempo", d=-.2), x + 170, y - 70, tam=42)
q.car("SE APRESENTOU", p(5, "apresentou", d=-.2), x + 130, y + 90, tam=54, rot=-6)
foto("amigos.jpg", p(5, "Viraram", d=-.3), x + 10, y + 320, 480, h=330, rot=2)
q.car("CONHECIDOS", p(5, "conhecidos", d=-.1), x - 190, y + 470, tam=52, rot=7)

x, y, t = cena(6, 2, 0, "agora o *celular*", tam=86, pal="perto")
q.traco("celular_cola", t + .3, x - 190, y - 100, 380, lw=3, tema=True)
q.tag("sempre perto", p(6, "perto", d=-.2), x + 210, y - 170, tam=50)
q.tag("responde toda hora", p(6, "responde", d=-.2), x + 190, y - 30, tam=44)
q.tag("nunca vai embora", p(6, "nunca", d=-.2), x + 200, y + 110, tam=44)
foto("conversa_noite.jpg", p(6, "celular", d=.1), x - 140, y + 320, 380, h=300, rot=-3)
q.gif(M2, p(6, "embora", d=-.4), x + 230, y + 340, 300)

x, y, t = cena(7, 2, 1, "Character *AI*", tam=96, pal="oitenta")
q.traco("lupa_quem", t + .3, x + 250, y - 170, 240, lw=3, tema=True)
q.num("80 min", p(7, "oitenta", d=-.2), x - 60, y + 30, tam=170, cor=R, circ=p(7, "minutos", d=.1))
q.tag("por dia, em média", p(7, "dia", d=-.1), x - 60, y + 270, tam=52)
q.car("SEGUNDO A EMPRESA", p(7, "empresa", d=-.2), x + 20, y + 390, tam=48, rot=-5)
q.tag("the-decoder, agosto de 2025", p(7, "média", d=0), x, y + 560, tam=24)
baque(p(7, "oitenta"))

x, y, t = cena(8, 2, 2, "no *Brasil*", tam=110, pal="cinquenta")
foto("print_cnn.png", t + .3, x, y - 170, 720, h=400, rot=1, tema=True)
q.num("58%", p(8, "cinquenta", d=-.2), x - 180, y + 210, tam=160, cor=B, circ=p(8, "cento", d=.1))
q.traco("coracao_programado", p(8, "inteligência", d=-.2), x + 260, y + 190, 230, lw=3)
q.car("NUNCA DISSERAM", p(8, "nunca", d=-.2), x + 20, y + 410, tam=54, rot=-5)
q.tag("Instituto Locomotiva e CNN Brasil, 2026", p(8, "algo", d=0), x, y + 560, tam=24)

x, y, t = cena(9, 3, 2, "a *pergunta*", tam=110, pal="ganha")
q.traco("xicaras_dois", p(9, "todo", d=-.2), x + 200, y + 260, 260, lw=3)
q.traco("olho_conta", t + .3, x - 160, y - 150, 330, lw=3, tema=True)
q.car("QUEM GANHA?", p(9, "ganha", d=-.2), x + 180, y - 130, tam=72, rot=-7)
q.tag("se eu voltar todo dia", p(9, "voltar", d=-.1), x + 30, y + 80, tam=52)
baque(p(9, "ganha"))

x, y, t = cena(10, 3, 1, "um *café*", tam=120, pal="café")
q.traco("cafe_dois", t + .3, x, y - 130, 440, lw=3, tema=True)
q.gif(M3, p(10, "verdade", d=-.2), x - 200, y + 280, 320)
q.car("SEM NOTIFICAÇÃO", p(10, "notificação", d=-.2), x + 140, y + 330, tam=48, rot=6)
q.tag("com alguém de verdade", p(10, "alguém", d=-.1), x, y + 500, tam=44)

x, y, t = cena(11, 3, 0, "amizade *real*", tam=104, pal="prender")
q.traco("amigos_livres", t + .3, x, y - 110, 440, lw=3, tema=True)
q.car("SEM PROGRAMAÇÃO", p(11, "programada", d=-.2), x, y + 270, tam=58, rot=-5)
fecho("quem", "amizade de verdade não é *programada* pra prender", n=1, d=-.1)
