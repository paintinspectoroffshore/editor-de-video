# O GOLPE QUER O SEU MEDO — PADRÃO 01 (lote 6, vídeo 5). Imagem única: PERDA QUE PESA O DOBRO.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from PIL import Image
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "139_medo_mulher_gritando_no_cinema", "244_e_suor_frio", "240_e_monoculo"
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

caneca3d = {"pecas": [
    {"f": "torno", "pts": [[0, 0], [0.55, 0], [0.62, 0.08], [0.64, 1.3], [0.58, 1.32], [0.56, 0.16], [0, 0.14]], "p": [0, 0, 0], "m": "vermelho", "anim": "sobe"},
    {"f": "toro", "t": [0.34, 0.09], "p": [0.66, 0.68, 0], "m": "vermelho", "anim": "cresce", "ordem": 1},
    {"f": "cilindro", "t": [0.55, 0.04], "p": [0, 1.12, 0], "m": "madeira", "anim": "cai", "ordem": 2},
]}
x, y = q.cel(0, 0)
q.txt("perder dói\n*o dobro*", 0, x, y - 565, tam=96, tema=True)
q.obj("caneca_da_perda", .1, x - 240, y - 100, 360, receita=caneca3d, el=24)
q.traco("balanca_dor", .5, x + 270, y - 100, 270, lw=3)
q.car("R$ 100", p(0, "cem", d=-.2), x + 230, y + 90, tam=64, rot=-8)
q.gif(M1, .9, x - 150, y + 330, 340, base="meu dinheiro!", tema=True)
q.lin(1.3, [[x - 250, y + 80], [x - 330, y + 200], [x - 260, y + 290]], cor=R, lw=3, d=.8, seta=True)
q.car("GOLPISTA SABE", p(0, "golpistas", d=-.2), x + 270, y + 270, tam=44, rot=8)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-230, -320, 1.22), ate=(170, 130, .98))
for _t in (.4, 1.5, 2.3): q.som(_t, E + "impact.wav", .10, dur=.4)

x, y, t = cena(1, 0, 1, "*1979*", tam=130, pal="perda")
foto("livro_rd_perda.jpg", t + .3, x + 200, y - 120, 320, rot=3)
q.traco("grafico_dobro", p(1, "perda", d=-.3), x - 210, y - 90, 370, lw=3)
q.tag("Kahneman e Tversky", p(1, "Kahneman", d=-.1), x - 80, y + 210, tam=48)
q.car("PERDA > GANHO", p(1, "mais", d=-.2), x + 60, y + 370, tam=62, rot=-5)
q.tag("Teoria da Perspectiva, 1979", p(1, "ganho", d=0), x, y + 560, tam=24)
baque(p(1, "pesa"))

x, y, t = cena(2, 0, 2, "o *teste*", tam=110, pal="caneca")
q.traco("turma_canecas", t + .3, x, y - 110, 500, lw=3, tema=True)
foto("caneca.jpg", p(2, "caneca", d=-.2), x - 160, y + 250, 340, h=300, rot=-3)
q.car("METADE GANHOU", p(2, "metade", d=-.2), x + 190, y + 260, tam=48, rot=7)
q.tag("alunos da turma", p(2, "alunos", d=-.1), x + 180, y + 390, tam=44)

x, y, t = cena(3, 1, 2, "o *dono*", tam=120, pal="cinco")
q.traco("mao_segura", t + .3, x + 150, y - 100, 360, lw=3)
q.num("US$ 5,25", p(3, "cinco", d=-.2), x - 60, y + 170, tam=130, cor=R, circ=p(3, "cinco", n=2, d=.2))
q.tag("preço pra vender", p(3, "vendia", d=-.1), x + 130, y + 380, tam=44)
q.car("É MINHA!", p(3, "ganhou", d=-.2), x - 220, y - 160, tam=72, rot=9)
q.tag("Kahneman, Knetsch e Thaler, 1990", p(3, "média", d=0), x, y + 560, tam=24)
baque(p(3, "cinco"))

x, y, t = cena(4, 1, 1, "o *comprador*", tam=104, pal="dobro")
q.traco("etiqueta_dois_precos", t + .3, x, y - 130, 460, lw=3, tema=True)
q.num("US$ 2,50", p(4, "dois", d=-.2), x - 170, y + 190, tam=110, cor=B)
q.car("DOBRO", p(4, "dobro", d=-.2), x + 260, y + 120, tam=90, rot=-8)
q.tag("só por ser sua", p(4, "sua", d=-.1), x, y + 410, tam=52)
baque(p(4, "dobro"))

x, y, t = cena(5, 1, 0, "o *medo*", tam=120, pal="bloqueada")
q.traco("sino_bloqueio", t + .3, x - 160, y - 130, 370, lw=3, tema=True)
foto("ligacao.jpg", p(5, "medo", d=-.2), x + 210, y - 80, 300, h=400, rot=3)
q.car("CONTA BLOQUEADA", p(5, "bloqueada", d=-.3), x - 70, y + 230, tam=54, rot=-6)
q.car("AGORA!", p(5, "agora", d=-.2), x + 150, y + 370, tam=80, rot=8)
baque(p(5, "bloqueada"))

x, y, t = cena(6, 2, 0, "voz *clonada*", tam=100, pal="segundos")
q.traco("voz_copiada", t + .3, x, y - 140, 500, lw=3, tema=True)
q.traco("fone_mascara", p(6, "segundos", d=-.2), x - 230, y + 220, 270, lw=3)
q.car("POUCOS SEGUNDOS", p(6, "segundos", d=0), x + 130, y + 190, tam=50, rot=-5)
q.gif(M2, p(6, "família", d=-.4), x + 150, y + 370, 280)
q.tag("Kaspersky · Olhar Digital, 2025", p(6, "imitar", d=0), x, y + 560, tam=24)

x, y, t = cena(7, 2, 1, "no *Brasil*", tam=110, pal="vinte")
foto("print_datafolha.png", t + .3, x, y - 180, 700, h=380, rot=1, tema=True)
q.num("26 mi", p(7, "vinte", d=-.2), x - 170, y + 210, tam=160, cor=R, circ=p(7, "milhões", d=.1))
q.traco("multidao_golpe", p(7, "brasileiros", d=-.2), x + 230, y + 200, 280, lw=3)
q.tag("golpe por internet ou celular em 12 meses", p(7, "golpe", d=0), x, y + 420, tam=34)
q.tag("Datafolha e Fórum de Segurança, março de 2026", p(7, "ano", d=0), x, y + 560, tam=24)
baque(p(7, "milhões"))

x, y, t = cena(8, 2, 2, "falsa *central*", tam=100, pal="cento")
q.traco("headset_falso", t + .3, x - 190, y - 100, 360, lw=3, tema=True)
q.num("139 mil", p(8, "cento", d=-.2), x + 40, y + 170, tam=160, cor=B, circ=p(8, "mil", d=.2))
q.tag("relatos em 6 meses", p(8, "seis", d=-.1), x, y + 390, tam=50)
q.tag("Febraban, 1º semestre de 2025", p(8, "Febraban", d=0), x, y + 560, tam=24)
q.car("É GOLPE", p(8, "central", d=-.2), x + 210, y - 130, tam=66, rot=8)

x, y, t = cena(9, 3, 2, "a *regra*", tam=120, pal="ligue")
q.traco("pausa_respira", t + .3, x - 200, y - 110, 340, lw=3, tema=True)
q.car("DESLIGUE", p(9, "desligue", d=-.2), x + 180, y - 150, tam=66, rot=-6)
q.car("RESPIRE", p(9, "respire", d=-.2), x + 180, y + 40, tam=66, rot=5)
q.car("LIGUE VOCÊ", p(9, "ligue", d=-.2), x + 40, y + 260, tam=72, rot=-4)
q.tag("no número oficial", p(9, "oficial", d=-.3), x, y + 420, tam=52)
baque(p(9, "desligue"))

x, y, t = cena(10, 3, 1, "palavra *secreta*", tam=92, pal="secreta")
q.traco("chave_familia", t + .3, x, y - 110, 440, lw=3, tema=True)
q.car("BANCO NÃO PEDE SENHA", p(10, "senha", d=-.3), x, y + 190, tam=46, rot=-4)
q.gif(M3, p(10, "combine", d=-.2), x - 170, y + 370, 290)
q.tag("com a família", p(10, "família", d=-.1), x + 200, y + 360, tam=48)

x, y, t = cena(11, 3, 0, "quer o *medo*", tam=104, pal="medo")
q.traco("anzol_medo", t + .3, x, y - 110, 440, lw=3, tema=True)
q.car("NÃO É O DINHEIRO", p(11, "dinheiro", d=-.2), x, y + 270, tam=60, rot=-5)
fecho("casa", "o golpe quer o seu *medo*. quem precisa ouvir?", n=1, d=-.5)
