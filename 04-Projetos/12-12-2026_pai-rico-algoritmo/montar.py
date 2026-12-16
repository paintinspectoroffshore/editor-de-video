# PAI RICO E O ALGORITMO — PADRÃO 01 (lote 6, vídeo 4). Imagem única: DONO DA MÁQUINA × PRODUTO DELA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from PIL import Image
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "028_reacao_cantor_cansado", "229_trabalho_trabalhadores_nos_trilhos", "010_reacao_garoto_triste"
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

porco3d = {"pecas": [
    {"f": "esfera", "t": [0.75], "p": [0, 0.95, 0], "m": "rosa", "anim": "cresce"},
    {"f": "cilindro", "t": [0.26, 0.24], "p": [0.75, 0.95, 0], "r": [0, 0, 90], "m": "rosa", "anim": "cai", "ordem": .6},
    {"f": "esfera", "t": [0.06], "p": [0.62, 1.25, 0.3], "m": "preto", "anim": "cresce", "ordem": 1},
    {"f": "cone", "t": [0.18, 0.3], "p": [0.3, 1.68, 0.32], "m": "rosa", "anim": "cai", "ordem": 1.1},
    {"f": "cone", "t": [0.18, 0.3], "p": [0.3, 1.68, -0.32], "m": "rosa", "anim": "cai", "ordem": 1.2},
    {"f": "cilindro", "t": [0.16, 0.34], "p": [-0.35, 0.18, 0.35], "m": "rosa", "anim": "sobe"},
    {"f": "cilindro", "t": [0.16, 0.34], "p": [0.35, 0.18, 0.35], "m": "rosa", "anim": "sobe"},
    {"f": "cilindro", "t": [0.16, 0.34], "p": [-0.35, 0.18, -0.35], "m": "rosa", "anim": "sobe"},
    {"f": "cilindro", "t": [0.16, 0.34], "p": [0.35, 0.18, -0.35], "m": "rosa", "anim": "sobe"},
    {"f": "cilindro", "t": [0.3, 0.07], "p": [0, 2.15, 0], "r": [90, 0, 0], "m": "amarelo", "anim": "cai", "ordem": 2},
]}
x, y = q.cel(0, 0)
q.txt("trabalho de\n*graça*?", 0, x, y - 565, tam=96, tema=True)
q.obj("porquinho_cofre", .1, x - 230, y - 90, 390, receita=porco3d, el=18, az=30)
q.traco("polegar_feed", .5, x + 280, y - 90, 250, lw=3)
q.car("PAI RICO", p(0, "Pai", d=-.2), x + 210, y + 100, tam=58, rot=-8)
q.gif(M1, .9, x - 150, y + 330, 340, base="cadê meu salário?", tema=True)
q.lin(1.3, [[x - 250, y + 80], [x - 330, y + 200], [x - 260, y + 290]], cor=R, lw=3, d=.8, seta=True)
q.car("REDES SOCIAIS", p(0, "redes", d=-.2), x + 240, y + 340, tam=50, rot=8)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-230, -320, 1.22), ate=(170, 130, .98))
for _t in (.4, 1.5, 2.3): q.som(_t, E + "impact.wav", .10, dur=.4)

x, y, t = cena(1, 0, 1, "*1997*", tam=130, pal="ensinou")
foto("livro_pairico.jpg", t + .3, x - 200, y - 150, 330, rot=-3, tema=True)
foto("kiyosaki.jpg", p(1, "Robert", d=-.4), x + 180, y - 150, 330, rot=2)
q.traco("escrita_regra", p(1, "regra", d=-.2), x + 200, y + 260, 280, lw=3)
q.tag("Robert Kiyosaki", p(1, "Kiyosaki", d=-.1), x - 160, y + 210, tam=48)
q.car("REGRA SIMPLES", p(1, "simples", d=-.2), x - 140, y + 370, tam=50, rot=-6)

x, y, t = cena(2, 0, 2, "ativo ou *passivo*?", tam=84, pal="Passivo")
q.traco("torneira_bolso", t + .3, x - 190, y - 140, 340, lw=3, tema=True)
q.car("ATIVO: ENTRA", p(2, "Ativo", d=-.1), x + 170, y - 150, tam=56, rot=6)
q.tag("põe dinheiro no bolso", p(2, "bolso", d=-.1), x + 160, y - 20, tam=40)
q.traco("bolso_furado", p(2, "Passivo", d=-.2), x + 190, y + 230, 300, lw=3)
q.car("PASSIVO: SAI", p(2, "Passivo", d=0), x - 180, y + 220, tam=56, rot=-6)
q.tag("tira dinheiro", p(2, "tira", d=-.1), x - 190, y + 370, tam=42)
baque(p(2, "Passivo"))

x, y, t = cena(3, 1, 2, "o seu *tempo*", tam=110, pal="três")
foto("rolando.jpg", t + .3, x - 40, y - 180, 560, h=380, rot=-2, tema=True)
q.num("3h37", p(3, "três", d=-.2), x - 130, y + 190, tam=160, cor=R, circ=p(3, "minutos", d=.1))
q.traco("esteira_rato", p(3, "redes", d=-.3), x + 260, y + 200, 240, lw=3)
q.tag("por dia em rede social", p(3, "dia", d=-.1), x - 90, y + 420, tam=44)
q.tag("Bain, Consumer Pulse, 2025", p(3, "brasileiro", d=0), x, y + 560, tam=24)

x, y, t = cena(4, 1, 1, "ativo de *quem*?", tam=92, pal="anúncio")
q.traco("ingresso_anuncio", t + .3, x, y - 140, 440, lw=3, tema=True)
q.tag("pra você: diversão", p(4, "diversão", d=-.2), x - 190, y + 150, tam=46)
q.car("É ATIVO DELES", p(4, "ativo", d=-.2), x + 70, y + 290, tam=72, rot=-6)
q.tag("o seu tempo", p(4, "tempo", d=-.1), x + 230, y + 120, tam=44)
q.gif(M2, p(4, "vende", d=-.4), x - 220, y + 390, 260)
baque(p(4, "ativo"))

x, y, t = cena(5, 1, 0, "a *Meta*", tam=120, pal="sessenta")
foto("meta.jpg", t + .3, x - 120, y - 170, 500, h=330, rot=-2, tema=True)
q.traco("cofre_gigante", p(5, "bilhões", d=-.2), x + 270, y - 90, 250, lw=3)
q.num("US$ 63 bi", p(5, "sessenta", d=-.2), x - 20, y + 180, tam=140, cor=B, circ=p(5, "dólares", d=.1))
q.tag("só de publicidade", p(5, "publicidade", d=-.1), x, y + 400, tam=48)
q.tag("Meta, resultados do 3º tri de 2026", p(5, "Meta", d=0), x, y + 560, tam=24)
baque(p(5, "bilhões"))

x, y, t = cena(6, 2, 0, "por *pessoa*", tam=110, pal="dezessete")
q.traco("globo_moedas", t + .3, x - 180, y - 120, 360, lw=3, tema=True)
q.num("US$ 17", p(6, "dezessete", d=-.2), x + 180, y - 40, tam=120, cor=R, circ=p(6, "dólares", d=.1))
q.tag("média mundial", p(6, "mundial", d=-.1), x + 180, y + 150, tam=48)
q.car("EM 3 MESES", p(6, "trimestre", d=-.3), x + 40, y + 340, tam=60, rot=-5)
q.tag("Meta, 3º tri de 2026, receita por usuário", p(6, "pessoa", d=0), x, y + 560, tam=24)

x, y, t = cena(7, 2, 1, "seu *salário*", tam=104, pal="centavo")
q.traco("holerite_zero", t + .3, x - 120, y - 110, 380, lw=3, tema=True)
q.car("R$ 0,00", p(7, "centavo", d=-.2), x + 200, y - 50, tam=90, rot=-8)
q.gif(M3, p(7, "Trabalha", d=-.2), x + 110, y + 270, 330)
q.tag("rolando a tela, de graça", p(7, "rolando", d=-.1), x, y + 470, tam=46)
baque(p(7, "centavo"))

x, y, t = cena(8, 2, 2, "vire o *jogo*", tam=104, pal="ativo")
q.traco("volante_dono", t + .3, x - 80, y - 110, 420, lw=3, tema=True)
q.car("A IA É SUA", p(8, "inteligência", d=-.2), x + 160, y + 260, tam=68, rot=-6)
q.tag("como um ativo seu", p(8, "ativo", d=-.1), x - 40, y + 420, tam=50)

x, y, t = cena(9, 3, 2, "um *agente*", tam=110, pal="WhatsApp")
foto("print_agente.png", t + .3, x - 10, y - 180, 720, h=380, rot=1, tema=True)
q.traco("robo_balcao", p(9, "responde", d=-.3), x - 250, y + 210, 260, lw=3)
q.traco("lua_vende", p(9, "dorme", d=-.3), x + 270, y + 200, 230, lw=3)
foto("lojinha.jpg", p(9, "agenda", d=-.3), x + 10, y + 270, 270, h=220, rot=-3)
q.car("ENQUANTO DORME", p(9, "enquanto", d=-.2), x, y + 450, tam=50, rot=-4)
q.tag("Meta Business Agent, 2026 · Canaltech", p(9, "existe", d=0), x, y + 560, tam=24)

x, y, t = cena(10, 3, 1, "comece *pequeno*", tam=92, pal="automatize")
q.traco("tarefa_lista", t + .3, x, y - 90, 440, lw=3, tema=True)
q.tag("1 tarefa repetida", p(10, "repetida", d=-.3), x - 190, y + 230, tam=46)
q.car("AUTOMATIZE", p(10, "automatize", d=-.2), x + 150, y + 300, tam=62, rot=-6)
q.tag("confira o resultado", p(10, "confira", d=-.1), x, y + 450, tam=46)

x, y, t = cena(11, 3, 0, "dono ou *produto*?", tam=88, pal="produto")
q.traco("dono_ou_peca", t + .3, x, y - 120, 440, lw=3, tema=True)
q.car("DONO", p(11, "dono", d=-.2), x - 190, y + 260, tam=72, rot=-7)
q.car("PRODUTO", p(11, "produto", d=-.2), x + 170, y + 310, tam=72, rot=7)
fecho("que", "o que trabalha por *você* enquanto dorme?", n=1, d=.0)
