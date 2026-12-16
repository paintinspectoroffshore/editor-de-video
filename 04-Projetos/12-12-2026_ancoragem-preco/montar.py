# QUEM JOGA O PRIMEIRO NÚMERO — PADRÃO 01 (lote 6, vídeo 2). Imagem única: ÂNCORA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from PIL import Image
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "243_e_cara_de_dinheiro", "236_e_carrinho", "242_e_explodindo"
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
    q.salvar(cta=p(12, "segue", d=-.1))

roleta3d = {"pecas": [
    {"f": "cilindro", "t": [0.95, 0.16], "p": [0, 1.15, 0], "r": [90, 0, 0], "m": "branco", "anim": "cresce"},
    {"f": "toro", "t": [0.95, 0.07], "p": [0, 1.15, 0.08], "m": "amarelo", "anim": "cresce", "ordem": .5},
    {"f": "caixa", "t": [0.08, 1.7, 0.05], "p": [0, 1.15, 0.11], "r": [0, 0, 30], "m": "vermelho", "anim": "cresce", "ordem": 1},
    {"f": "caixa", "t": [0.08, 1.7, 0.05], "p": [0, 1.15, 0.11], "r": [0, 0, 90], "m": "azul", "anim": "cresce", "ordem": 1.2},
    {"f": "caixa", "t": [0.08, 1.7, 0.05], "p": [0, 1.15, 0.11], "r": [0, 0, 150], "m": "vermelho", "anim": "cresce", "ordem": 1.4},
    {"f": "cone", "t": [0.14, 0.36], "p": [0, 2.3, 0.15], "r": [180, 0, 0], "m": "vermelho", "anim": "cai", "ordem": 2},
    {"f": "caixa", "t": [0.9, 0.14, 0.5], "p": [0, 0.07, 0], "m": "madeira", "anim": "sobe"},
]}
x, y = q.cel(0, 0)
q.txt("o *primeiro*\nnúmero", 0, x, y - 565, tam=96, tema=True)
q.obj("roda_da_fortuna", .1, x - 240, y - 90, 400, receita=roleta3d, el=8, az=6)
q.traco("ancora_preco", .5, x + 280, y - 90, 260, lw=3)
q.car("10 OU 65?", p(0, "roleta", d=-.3), x + 240, y + 90, tam=58, rot=-8)
q.gif(M1, .9, x - 150, y + 330, 340, base="eu escolhi sozinho", tema=True)
q.lin(1.3, [[x - 250, y + 80], [x - 330, y + 200], [x - 260, y + 290]], cor=R, lw=3, d=.8, seta=True)
q.car("AS LOJAS SABEM", p(0, "lojas", d=-.2), x + 210, y + 330, tam=52, rot=8)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-230, -320, 1.22), ate=(170, 130, .98))
for _t in (.4, 1.5, 2.3): q.som(_t, E + "impact.wav", .10, dur=.4)

x, y, t = cena(1, 0, 1, "*1974*", tam=130, pal="giraram")
foto("roleta.jpg", t + .3, x - 90, y - 160, 560, rot=-2, tema=True)
q.traco("roda_sorte", p(1, "roda", d=-.2), x + 310, y + 100, 220, lw=3)
q.tag("Amos Tversky", p(1, "Tversky", d=-.1), x - 230, y + 190, tam=46)
q.tag("Daniel Kahneman", p(1, "Kahneman", d=-.1), x + 30, y + 300, tam=46)
q.tag("Science, 1974", p(1, "pessoas", d=0), x, y + 560, tam=24)

x, y, t = cena(2, 0, 2, "roda *viciada*", pal="viciada")
q.traco("funil_numero", t + .3, x - 240, y - 150, 300, lw=3, tema=True)
q.num("10", p(2, "dez", d=-.15), x + 190, y - 140, tam=150, cor=B, circ=p(2, "dez", d=.2))
q.num("65", p(2, "sessenta", d=-.15), x + 190, y + 190, tam=150, cor=R, circ=p(2, "cinco", d=.1))
q.car("SÓ ESSES DOIS", p(2, "parava", d=-.1), x - 170, y + 390, tam=54, rot=-6)

x, y, t = cena(3, 1, 2, "a *pergunta*", pal="africanos")
foto("onu.jpg", t + .3, x - 40, y - 180, 580, rot=1, tema=True)
q.traco("porcento_balanca", p(3, "porcentagem", d=-.2), x - 260, y + 210, 240, lw=3)
q.car("% DA ÁFRICA NA ONU?", p(3, "africanos", d=-.3), x + 80, y + 250, tam=50, rot=-4)
q.tag("chute, sem consultar", p(3, "ONU", d=0), x + 100, y + 420, tam=40)

x, y, t = cena(4, 1, 1, "o *chute*", pal="sessenta")
q.traco("balao_primeiro", t + .3, x, y - 210, 330, lw=3, tema=True)
q.num("25%", p(4, "vinte", d=-.15), x - 240, y + 150, tam=140, cor=B, circ=p(4, "cinco", d=.1))
q.tag("viu 10", p(4, "dez", d=-.2), x - 240, y + 370, tam=46)
q.num("45%", p(4, "quarenta", d=-.15), x + 240, y + 150, tam=140, cor=R, circ=p(4, "cinco", n=3, d=.1))
q.tag("viu 65", p(4, "sessenta", d=-.2), x + 240, y + 370, tam=46)
q.tag("medianas do estudo original", p(4, "quarenta", d=.3), x, y + 560, tam=24)
baque(p(4, "quarenta"))

x, y, t = cena(5, 1, 0, "*ancoragem*", tam=110, pal="Rápido")
q.traco("olho_preco", t + .3, x - 190, y - 150, 340, lw=3, tema=True)
foto("livro_rd_mesa.jpg", p(5, "Rápido", d=-.5), x + 200, y - 120, 300, h=400, rot=4)
q.car("PURO SORTEIO", p(5, "sorteio", d=-.2), x - 180, y + 200, tam=62, rot=-7)
q.tag("o 1º número puxa a resposta", p(5, "puxou", d=0), x, y + 390, tam=44)
baque(p(5, "sorteio"))

x, y, t = cena(6, 2, 0, "na *loja*", tam=110, pal="roleta")
q.traco("etiqueta_cortada", t + .3, x - 230, y - 140, 340, lw=3, tema=True)
q.num("R$ 999", p(6, "novecentos", d=-.15), x + 180, y - 200, tam=100, cor=R)
q.car("ROLETA", p(6, "roleta", d=-.1), x + 240, y - 40, tam=58, rot=8)
q.num("R$ 499", p(6, "quatrocentos", d=-.15), x + 180, y + 150, tam=130, cor=B, circ=p(6, "quatrocentos", d=.6))
q.gif(M2, p(6, "presente", d=-.3), x - 260, y + 340, 280, tema=True)
q.tag("parece presente", p(6, "presente", d=0), x + 190, y + 390, tam=46)

x, y, t = cena(7, 2, 1, "Black *Friday*", pal="Procon")
foto("black_friday.jpg", t + .3, x - 190, y - 170, 420, rot=-2, tema=True)
foto("print_procon.png", p(7, "Procon", d=-.3), x + 190, y - 130, 400, h=420, rot=2)
q.traco("vitrine_rapida", p(7, "Friday", d=0), x - 260, y + 200, 250, lw=3)
q.num("168", p(7, "cento", d=-.15), x + 90, y + 180, tam=150, cor=R, circ=p(7, "oito", d=.1))
q.car("DESCONTO MAQUIADO", p(7, "desconto", d=-.2), x + 40, y + 360, tam=50, rot=-5)
q.tag("Procon-SP, parcial até 27/11/2025 · Olhar Digital", p(7, "queixas", d=0), x, y + 560, tam=24)
baque(p(7, "maquiado"))

x, y, t = cena(8, 2, 2, "o *algoritmo*", pal="inteligência")
q.traco("algoritmo_sobe", t + .3, x - 150, y - 130, 420, lw=3, tema=True)
q.num("23%", p(8, "vinte", d=-.15), x + 250, y + 100, tam=140, cor=R, circ=p(8, "três", d=.2))
q.tag("mesmo item, preço diferente", p(8, "item", d=-.1), x - 90, y + 270, tam=40)
q.car("TESTE NOS EUA", p(8, "Estados", d=-.2), x - 220, y + 390, tam=50, rot=-6)
q.tag("Consumer Reports e CBS · Instacart, 2025", p(8, "cento", d=0), x, y + 560, tam=24)

x, y, t = cena(9, 3, 2, "a *defesa*", tam=110, pal="antes")
q.traco("caderno_teto", t + .3, x - 160, y - 110, 430, lw=3, tema=True)
q.car("TETO", p(9, "máximo", d=-.2), x + 260, y - 140, tam=90, rot=-8)
q.tag("escreva ANTES", p(9, "antes", d=0), x + 210, y + 80, tam=50)
q.tag("antes de abrir o app", p(9, "aplicativo", d=-.1), x, y + 390, tam=46)
baque(p(9, "máximo"))

x, y, t = cena(10, 3, 1, "passou? *âncora*", tam=96, pal="promoção")
q.traco("escudo_nota", t + .3, x - 80, y - 140, 400, lw=3, tema=True)
q.gif(M3, p(10, "teto", d=-.2), x + 250, y + 210, 300)
q.car("NÃO É PROMOÇÃO", p(10, "promoção", d=-.2), x - 110, y + 260, tam=58, rot=-6)
q.car("É ÂNCORA", p(10, "âncora", d=-.2), x - 100, y + 410, tam=80, rot=5)
baque(p(10, "âncora"))

x, y, t = cena(11, 3, 0, "quem *escolheu*?", pal="número")
q.traco("relogio_ancora", t + .3, x - 190, y - 80, 320, lw=3, tema=True)
q.car("O PRIMEIRO NÚMERO", p(11, "primeiro", d=-.2), x + 90, y + 240, tam=54, rot=-5)
fecho("número", "quem joga o 1º número escolhe a sua *resposta*", n=2, d=.3)
