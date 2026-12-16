"""O paradoxo da escolha — estilo COLAGEM (ref. 102). python montar.py"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from colagem import Colagem
from PIL import Image

c = Colagem(__file__)
p = c.p
_pl, _n = c.plano, [0]
def _plano(t, papel=0, z=(1.0, 1.05), **k):
    a, b = z; _n[0] += 1; sg = 1 if _n[0] % 2 else -1
    return _pl(t, papel=papel, z=(a, a + (b - a) * 2.8), x=k.pop("x", (0, sg * 40)), y=k.pop("y", (0, -25)), **k)
c.plano = _plano
F = os.path.join(c.proj, "assets", "fotos")


def alt(src, w):
    im = Image.open(os.path.join(F, src)); return round(w * im.height / im.width)


def peca(src, t, x, y, w, rot0=None, linhas=None, lado="tl", cd=.15, pad=14, **k):
    """gravura + caixa de seleção que a segue + etiqueta de código"""
    k.setdefault("vz", .012)
    i = c.img(src, t, x, y, w, **k)
    if linhas:
        h = alt(src, w)
        c.caixa(t + .18, x, y, w + pad, h + pad, linhas, seguir=i, lado=lado, cd=cd + .18)
    return i


def fundo(papel=0, sol=(820, 520, 520), col=((0, 540, 1700), (5, 600, 1830)), folhas=True, seed=1):
    if sol: c.sol(*sol)
    for n, x, y in col: c.colina(n, x, y)
    c.folhas(n=9 if folhas else 6, seed=seed, vento=90)


def potes(t, cols, lin, x0, y0, w, passo=.04, dx=None, dy=None, cores=None, **k):
    dx = dx or w * 1.12; dy = dy or alt("geleia_pote.png", w) * 1.05; ids = []
    for j in range(lin):
        for i in range(cols):
            n = j * cols + i
            ids.append(c.img("geleia_pote.png", t + n * passo, x0 + i * dx, y0 + j * dy, w, cor=(cores or [0, 40, 80, 140, 200, 260, 310, 20])[n % 8] if n else 0, **{"entra": "pousa", "de": .3, **k}))
    return ids


FONTE_Y = 1405
def fonte(t, txt): c.etq(t, 540, FONTE_Y, [txt], tam=20, entra="corte")


# ===== CENA 0 · gancho (0–6,9 s) =====
c.plano(0, papel=0, z=(1.0, 1.05))
fundo()
c.som(0, "earshot/boom_grave.wav", .16)
peca("familia_tv.png", .05, 540, 1060, 820, mono=True, entra="sobe", de=.35, mov="balanca", amp=.5,
     linhas=["catalogo.rolar()", "títulos {0→4812}"], lado="tr", cdur=1.6)
c.palavra("PARE", .08, 540, 330, tam=250, som="earshot/hit.wav")

c.plano(p(0, "ter") - .03, papel=1, z=(1.04, 1.0))
fundo(sol=(260, 640, 480), col=((2, 540, 1720),), seed=2)
peca("homem_confuso.png", p(0, "ter"), 600, 980, 640, mono=True, entra="dir", mov="treme", amp=.35,
     linhas=["cerebro.escolher()", "opções {6→9999}"], lado="tl", cdur=1.2)
c.gif("177_surpresa_tartaruga_espantada", p(0, "infeliz"), 280, 560, 330, leg="eu na Netflix", rot=-5, entra="cresce")

c.plano(p(0, "salva") - .03, papel=2, z=(1.0, 1.08))
fundo(sol=(540, 820, 620), col=((3, 540, 1680), (1, 400, 1820)), seed=3)
c.faixa("Salva esse vídeo", p(0, "salva"), passo="aviso")
peca("geleia_pote.png", p(0, "prova") - .1, 540, 960, 460, entra="cresce", mov="flutua",
     linhas=["prova[0]", "geleia.carregar()"], lado="tr")

# ===== CENA 1 · o experimento (6,9–13,4 s) =====
t1 = c.cena(1)
c.plano(t1 - .02, papel=3, z=(1.0, 1.04))
fundo(sol=(800, 470, 440), col=((4, 540, 1760),), folhas=False)
c.faixa("Califórnia, ano 2000", t1 + .05, passo="passo 1")
c.img("mercearia.jpg", t1 + .1, 540, 860, 860, mono=True, rasg=3, entra="pousa", vz=.008)
c.etq(p(1, "dois") , 300, 520, ["experimento.iniciar()", "ano {1990→2000}"], cdur=.8)
c.etq(p(1, "pesquisadores"), 760, 1210, ["pesquisadores", "mesa.montar()"])
fonte(t1 + .3, "Iyengar e Lepper · 2000")

c.plano(p(1, "mesa") - .03, papel=0, z=(1.06, 1.0))
fundo(sol=(540, 420, 520), col=((6, 540, 1760),), folhas=False)
ids = potes(p(1, "mesa"), 6, 4, 180, 560, 120, passo=.045)
c.caixa(p(1, "vinte") , 540, 830, 860, 640, ["mesa.grande", "sabores {0→24}"], lado="tl", cdur=1.0, cd=.0)
c.som(p(1, "mesa"), "earshot/papel.wav", .1)

c.plano(p(1, "outros") - .03, papel=1, z=(1.0, 1.05))
fundo(sol=(260, 520, 460), col=((7, 540, 1760), (0, 700, 1860)), seed=4)
potes(p(1, "outros"), 3, 2, 300, 760, 210, passo=.06)
c.caixa(p(1, "seis"), 540, 900, 760, 560, ["mesa.pequena", "sabores {24→6}"], lado="tl", cdur=.6, cd=0)

# ===== CENA 2 · 60 % param, 3 % compram (13,4–18,8 s) =====
t2 = c.cena(2)
c.plano(t2 - .02, papel=2, z=(1.0, 1.04))
fundo(sol=(840, 420, 400), col=((1, 540, 1760),), seed=5)
potes(t2, 6, 2, 180, 420, 120, passo=.02, entra="corte")
peca("mulher_compras.jpg", t2 + .1, 330, 1060, 500, mono=True, rasg=5, entra="esq", vx=18, pad=40,
     linhas=["cliente.parar()", "x {-420→0}"], lado="tr", cdur=.5)
c.barra("pararam", p(2, "sessenta") - .4, 790, 1180, n=10, ate0=6, dur=.9, fmt="{0→60}%")
c.palavra("60%", p(2, "sessenta"), 800, 950, tam=190)

c.plano(p(2, "mas") - .03, papel=3, z=(1.08, 1.0))
fundo(sol=(300, 560, 520), col=((5, 540, 1760),), folhas=False)
c.img("geleia_pote.png", p(2, "mas"), 700, 1030, 300, cor=140, entra="corte", mov="balanca")
c.palavra("3%", p(2, "três"), 540, 620, tam=330, som="earshot/hit.wav")
c.caixa(p(2, "provou"), 700, 1030, 330, alt("geleia_pote.png", 300) + 30, ["compras / provaram", "{60→3}%"], lado="bl", cdur=.7)
c.xis(p(2, "comprou"), 700, 1030, 260)
fonte(p(2, "mas") + .2, "Iyengar e Lepper · 2000")

# ===== CENA 3 · 30 %, dez vezes (18,8–23,5 s) =====
t3 = c.cena(3)
c.plano(t3 - .02, papel=0, z=(1.0, 1.05))
fundo(sol=(800, 560, 480), col=((2, 540, 1760), (6, 400, 1860)), seed=6)
pj = potes(t3, 3, 2, 300, 720, 210, passo=.0, entra="corte")
c.palavra("30%", p(3, "trinta"), 540, 330, tam=250, som="earshot/hit.wav")
c.barra("levaram o pote", p(3, "levaram"), 540, 1320, n=10, ate0=3, dur=.6, fmt="{0→30}%")

c.plano(p(3, "dez") - .03, papel=1, z=(1.05, 1.0))
fundo(sol=(540, 760, 600), col=((3, 540, 1760),), seed=7)
c.palavra("10×", p(3, "dez"), 540, 560, tam=320, som="earshot/impact.wav")
c.etq(p(3, "mais"), 290, 960, ["24 sabores", "compra 3%"])
c.etq(p(3, "vendas"), 790, 960, ["6 sabores", "compra 30%"])
c.linha(p(3, "vendas") + .2, [[420, 1000], [540, 1060], [660, 1000]])
c.img("geleia_pote.png", p(3, "menos"), 540, 1220, 220, cor=260, entra="cresce", mov="pulsa")

# ===== CENA 4 · Barry Schwartz, pedágio (23,5–29,1 s) =====
t4 = c.cena(4)
c.plano(t4 - .02, papel=2, z=(1.0, 1.06))
fundo(sol=(760, 760, 560), col=((0, 540, 1760),), seed=8)
peca("barry_schwartz.png", t4 + .05, 400, 1180, 420, mono=True, entra="sobe", mov="balanca", amp=.4,
     linhas=["barry.schwartz", "psicólogo"], lado="tl")
c.tag("O PARADOXO DA ESCOLHA", p(4, "paradoxo") - .2, 760, 560, sup="livro · 2004", tam=62, w=520, fio=420)

c.plano(p(4, "cada") - .03, papel=3, z=(1.0, 1.05))
fundo(sol=(540, 620, 700), col=((4, 540, 1760),), folhas=False)
peca("cerebro.png", p(4, "cada"), 560, 760, 560, mono=True, entra="cresce", mov="pulsa",
     linhas=["cerebro.energia", "{100→12}%"], lado="tl", cdur=1.6)
peca("pedagio.jpg", p(4, "pedágio") - .1, 330, 1210, 420, mono=True, entra="esq",
     linhas=["pedagio.cobrar()", "+{1→24} decisões"], lado="br", cdur=.8)
c.som(p(4, "pedágio"), "earshot/tick.wav", .12)

# ===== CENA 5 · comparar tudo com tudo, fantasma (29,1–35 s) =====
t5 = c.cena(5)
c.plano(t5 - .02, papel=0, z=(1.0, 1.04))
fundo(sol=(540, 860, 520), col=((7, 540, 1780),), folhas=False)
import math
cx, cy, R = 540, 860, 330
pts = [(round(cx + R * math.cos(a * math.pi / 4 - math.pi / 2)), round(cy + R * math.sin(a * math.pi / 4 - math.pi / 2))) for a in range(8)]
for k, (x, y) in enumerate(pts): c.img("geleia_pote.png", t5 + k * .05, x, y, 110, cor=[0, 40, 80, 140, 200, 260, 310, 20][k], entra="pousa", de=.3)
tl = p(5, "comparar")
pares = [(a, b) for a in range(8) for b in range(a + 1, 8)]
for n, (a, b) in enumerate(pares): c.linha(tl + n * .045, [list(pts[a]), list(pts[b])], lw=2, d=.25)
c.etq(tl + .1, 540, 380, ["comparar(tudo, tudo)", "24 opções = {0→276} pares"], tam=28, cdur=1.4)

c.plano(p(5, "opção") - .03, papel=1, z=(1.06, 1.0))
fundo(sol=(820, 460, 440), col=((5, 540, 1760),), seed=9)
c.img("fantasma.jpg", p(5, "opção"), 540, 740, 540, mono=True, rasg=7, entra="pousa", mov="flutua")
c.nota("e se a outra\nfosse melhor?", p(5, "se") - .1, 600, 1290, w=560, cps=30)
c.gif("210_confuso_boneco_olhando_para_tras", p(5, "fantasma"), 830, 420, 300, rot=6, entra="cresce")
c.som(p(5, "fantasma"), "earshot/whoosh_soft.wav", .1)

# ===== CENA 6 · maximizador × satisfeito (35–40,9 s) =====
t6 = c.cena(6)
c.plano(t6 - .02, papel=2, z=(1.0, 1.05))
fundo(sol=(820, 600, 440), col=((6, 540, 1760),), folhas=False)
c.faixa("Maximizador", t6 + .05, passo="tipo 1")
peca("detetive_lupa.png", t6 + .1, 520, 1040, 560, mono=True, entra="esq", mov="anda", vx=25,
     linhas=["maximizador.buscar()", "opções vistas {0→24}"], lado="tr", cdur=2.2)
c.etq(p(6, "melhor"), 790, 560, ["aceita", "só o melhor"])

c.plano(p(6, "satisfeitos") - .03, papel=3, z=(1.05, 1.0))
fundo(sol=(760, 760, 560), col=((2, 540, 1760), (1, 700, 1860)), seed=10)
c.faixa("Satisfeito", p(6, "satisfeitos"), passo="tipo 2")
peca("rede.png", p(6, "satisfeitos") + .1, 540, 1060, 860, mono=True, entra="pousa", mov="balanca", amp=.5,
     linhas=["satisfeito.aceitar()", "bom o suficiente ✔"], lado="tl")
c.barra("sono", p(6, "dormem"), 790, 560, n=10, ate0=10, dur=.8, fmt="{0→100}%")
c.som(p(6, "dormem"), "earshot/success.wav", .1)

# ===== CENA 7 · formandos (40,9–46,9 s) =====
t7 = c.cena(7)
c.plano(t7 - .02, papel=0, z=(1.0, 1.05))
fundo(sol=(260, 560, 460), col=((3, 540, 1760),), seed=11)
c.faixa("Estudo com formandos", t7 + .05, passo="2006")
peca("formandos.png", t7 + .1, 540, 1080, 820, mono=True, entra="sobe", mov="balanca", amp=.3,
     linhas=["maximizadores", "salário +{0→20}%"], lado="tl", cd=p(7, "vinte") - t7 - .3, cdur=.8)
c.img("dinheiro.png", p(7, "salários"), 800, 540, 300, entra="desce", mov="flutua", vr=8)
c.palavra("+20%", p(7, "vinte"), 330, 560, tam=180, som="earshot/hit.wav")

c.plano(p(7, "ficaram") - .03, papel=1, z=(1.06, 1.0))
fundo(sol=(540, 600, 520), col=((7, 540, 1760),), folhas=False)
c.gif("153_dor_senhor_sorriso_de_dor", p(7, "ficaram"), 540, 760, 560, leg="salário ótimo, alma nem tanto", tleg=30, entra="cresce")
c.barra("satisfação no emprego", p(7, "menos"), 540, 1240, n=10, de0=8, ate0=3, dur=.8, fmt="{80→30}")
fonte(p(7, "ficaram") + .2, "Iyengar, Wells e Schwartz · 2006")

# ===== CENA 8 · reviravolta (46,9–51,6 s) =====
t8 = c.cena(8)
c.som(t8 - .9, "earshot/riser.wav", .1)
c.plano(t8 - .02, papel=2, z=(1.0, 1.06), r=(0, -2))
c.sol(540, 1100, 520)
c.colina(0, 540, 230, rot=180); c.colina(4, 380, 120, rot=180)
c.palavra("REVIRAVOLTA", t8 + .05, 540, 820, tam=150, rot=-4, som="earshot/sting.wav")
c.gif("176_surpresa_maos_na_boca", p(8, "uma") - .4, 540, 1210, 360, rot=-3, entra="cresce")
c.folhas(n=6, seed=12, vento=-60)

c.plano(p(8, "cinquenta") - .03, papel=3, z=(1.0, 1.04))
fundo(sol=(820, 520, 420), col=((5, 540, 1760),), folhas=False)
peca("detetive_lupa.png", p(8, "cinquenta"), 330, 1020, 440, mono=True, entra="esq", mov="balanca",
     linhas=["revisão", "experimentos {0→50}"], lado="tr", cdur=.9)
c.barra("efeito médio", p(8, "efeito"), 760, 660, n=10, de0=10, ate0=0, dur=.9, fmt="")
c.palavra("≈ 0", p(8, "zero"), 760, 960, tam=230, som="earshot/hit.wav")
fonte(p(8, "cinquenta") + .2, "Scheibehenne e colegas · 2010")

# ===== CENA 9 · quando pesa (51,6–58,6 s) =====
t9 = c.cena(9)
c.plano(t9 - .02, papel=0, z=(1.0, 1.04))
fundo(sol=(820, 460, 400), col=((1, 540, 1760),), folhas=False)
c.faixa("Quando o excesso pesa", t9 + .05, passo="3 sinais")
for k, (w, txt) in enumerate([("difícil", "1. escolha difícil"), ("parecem", "2. opções parecidas"), ("nem", "3. não sabe o que quer")]):
    c.nota(txt, p(9, w) - .15, 540, 560 + k * 250, w=720, cps=40, tam=40, seed=k, entra="esq" if k % 2 else "dir", mov="flutua", rot=(-2, 2, -1)[k])
c.palavra("✔ 3 de 3", p(9, "quer"), 700, 1300, tam=90, rot=-6, som="earshot/hit.wav")
fonte(t9 + .3, "Chernev e colegas · 2015")

c.plano(p(9, "ou") - .03, papel=1, z=(1.05, 1.0))
fundo(sol=(540, 700, 540), col=((6, 540, 1760),), seed=13)
peca("telefone.png", p(9, "cardápio") - .1, 330, 1080, 380, mono=True, entra="esq", mov="treme", amp=.25,
     linhas=["delivery.abrir()", "restaurantes {0→312}"], lado="tr", cdur=1.0)
peca("despertador.png", p(9, "onze") - .15, 800, 1120, 260, mono=True, entra="cresce", mov="treme", amp=.4,
     linhas=["hora", "{22→23}:00"], lado="tl", cdur=.5)
c.gif("206_confuso_mulher_fazendo_contas", p(9, "ou") , 540, 560, 400, leg="eu às 23h", rot=-4, entra="cresce")
c.som(p(9, "onze"), "earshot/relogio.wav", .08)

# ===== CENA 10 · conclusão (58,6–66,2 s) =====
t10 = c.cena(10)
c.plano(t10 - .02, papel=2, z=(1.0, 1.05))
fundo(sol=(760, 640, 500), col=((2, 540, 1760),), seed=14)
peca("casal_campo.png", t10 + .05, 480, 1120, 420, mono=True, entra="pousa", mov="anda", vx=-12,
     linhas=["liberdade", "vilã? não"], lado="tr")
c.palavra("LIBERDADE", p(10, "liberdade"), 540, 420, tam=150)
c.palavra("SEM CRITÉRIO", p(10, "sem"), 540, 640, tam=120, rot=3, cor="#2F2A22", som="earshot/hit.wav")
c.xis(p(10, "critério") + .1, 540, 640, 230)

c.plano(p(10, "decida") - .07, papel=3, z=(1.0, 1.05))
fundo(sol=(260, 520, 460), col=((3, 540, 1760), (0, 400, 1860)), folhas=False)
c.tag("BOM O SUFICIENTE", p(10, "decida") + .1, 560, 860, sup="1 critério", sub="decida antes de olhar", tam=78, w=600, fio=260)
c.caixa(p(10, "opções") , 560, 900, 660, 400, ["criterio.definir()", "antes: sim"], lado="bl")

c.plano(p(10, "liberdade", 2) - .03, papel=0, z=(1.0, 1.07))
c.sol(540, 1160, 640, vy=-60)
c.colina(1, 540, 1640); c.colina(5, 540, 1780)
c.img("casal_campo.png", p(10, "liberdade", 2), 540, 1280, 300, mono=True, entra="corte", mov="anda", vy=-8, vz=-.03)
c.palavra("PAZ", p(10, "paz"), 540, 520, tam=280, som="earshot/success.wav")
c.etq(p(10, "volta"), 540, 800, ["liberdade + critério", "paz {0→100}%"], cdur=.8)
c.folhas(n=9, seed=15)

# ===== CENA 11 · CTA (66,2–72,3 s) =====
t11 = c.cena(11)
c.plano(t11 - .02, papel=1, z=(1.0, 1.04))
fundo(sol=(540, 700, 600), col=((4, 540, 1760), (6, 700, 1860)), seed=16)
c.faixa("Liberdade com critério", t11 + .05, passo="conclusão")
c.cta(p(11, "segue") - .3, y=1050)
c.palavra("SEGUE", p(11, "segue"), 540, 1290, tam=120, rot=-3)
c.etq(p(11, "todo"), 540, 640, ["well.postar()", "todo dia: sim"])
c.etq(p(11, "evoluir"), 300, 470, ["evoluir()", "{0→100}%"], cdur=.8)
c.etq(p(11, "aprender"), 790, 520, ["aprender()", "{0→100}%"], cdur=.8)
c.img("geleia_pote.png", p(11, "novo") - .3, 860, 820, 150, cor=200, entra="cresce", mov="flutua", vr=12)

c.salvar()
