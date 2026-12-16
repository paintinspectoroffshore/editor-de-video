"""O cérebro é uma prisão? — estilo COLAGEM (ref. 102) com FUNDO do quadro branco (ref. 87). python montar.py"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from colagem import Colagem
from PIL import Image

c = Colagem(__file__, fundo="quadro")
p = c.p
_pl, _n = c.plano, [0]
def _plano(t, papel=0, z=(1.0, 1.02), **k):
    a, b = z; _n[0] += 1; sg = 1 if _n[0] % 2 else -1
    return _pl(t, papel=papel, z=(a, a + (b - a) * 2.8), x=k.pop("x", (0, sg * 15)), y=k.pop("y", (0, -10)), **k)
c.plano = _plano
F = os.path.join(c.proj, "assets", "fotos")
_pp = [0]
def pl(t, **k):
    _pp[0] = (_pp[0] + 1) % 4; return c.plano(t, papel=_pp[0], **k)


def alt(src, w):
    im = Image.open(os.path.join(F, src)); return round(w * im.height / im.width)


def peca(src, t, x, y, w, linhas=None, lado="tl", cd=.15, pad=14, **k):
    """gravura + caixa de seleção que a segue + etiqueta de código"""
    k.setdefault("vz", .012)
    i = c.img(src, t, x, y, w, **k)
    if linhas: c.caixa(t + .18, x, y, w + pad, alt(src, w) + pad, linhas, seguir=i, lado=lado, cd=cd + .18)
    return i


FONTE_Y = 1405
def fonte(t, txt): c.etq(t, 540, FONTE_Y, [txt], tam=20, entra="corte")


# ===== CENA 0 · gancho: cérebro na gaiola =====
c.plano(0, papel=0, z=(1.0, 1.02))
c.som(0, "earshot/boom_grave.wav", .16)
c.sol(540, 1000, 620)
c.img("gaiola.png", .05, 540, 980, 700, mono=True, entra="desce", de=.35, mov="balanca", amp=.4)
peca("cerebro.png", .1, 540, 1060, 380, mono=True, entra="cresce", mov="pulsa",
     linhas=["cerebro.ver()", "cores vistas {9→0}"], lado="tr", cdur=1.4)
c.palavra("NUNCA VIU", .08, 540, 260, tam=160, som="earshot/hit.wav")
c.palavra("UMA COR", p(0, "cor"), 540, 410, tam=140, rot=-3, cor="#2F2A22")
c.etq(p(0, "trancado"), 820, 1300, ["caixa.escura", "luz {100→0}%"], cdur=.8)
c.folhas(n=6, seed=1, vento=80)

pl(p(0, "salva") - .03, z=(1.03, 1.0))
c.faixa("Salva esse vídeo", p(0, "salva"), passo="aviso")
peca("homem_vintage.png", p(0, "salva") + .1, 540, 1000, 520, mono=True, entra="sobe", mov="balanca", amp=.4,
     linhas=["caixa.dono", "você ✔"], lado="tr", cd=p(0, "você") - p(0, "salva") - .3, cdur=.4)
c.palavra("É VOCÊ", p(0, "você"), 540, 420, tam=170, rot=-4, som="earshot/hit.wav")

# ===== CENA 1 · só sinais elétricos =====
t1 = c.cena(1)
pl(t1 - .02)
c.sol(540, 860, 560)
peca("cranio.png", t1 + .05, 540, 860, 600, mono=True, entra="cresce", mov="pulsa",
     linhas=["cranio.dentro", "luz: 0 · som: 0"], lado="tl", cdur=.5)
c.etq(p(1, "sinais"), 820, 420, ["entrada", "sinal.eletrico ⚡"], cdur=.6)
c.linha(p(1, "sinais") + .2, [[760, 470], [700, 600], [660, 680]])
c.etq(p(1, "inventa"), 260, 1300, ["cerebro.inventar()", "modo: sozinho"])

pl(p(1, "cor") - .05, z=(1.03, 1.0))
c.palavra("COR", p(1, "cor"), 300, 520, tam=170, rot=-5)
c.palavra("SOM", p(1, "som"), 760, 760, tam=170, rot=4, cor="#2F2A22")
c.nota("e o cheiro\ndo café ☕", p(1, "cheiro") - .1, 540, 1120, w=560, cps=30)
c.etq(p(1, "café"), 780, 1300, ["café.cheirar()", "inventado {0→100}%"], cdur=.6)

# ===== CENA 2 · alucinação controlada =====
t2 = c.cena(2)
pl(t2 - .02)
c.sol(300, 600, 460)
peca("homem_vintage.png", t2 + .05, 380, 1060, 560, mono=True, entra="sobe", mov="balanca", amp=.4,
     linhas=["percepcao.gerar()", "modo: alucinação"], lado="tl", cdur=1.0)
c.tag("ALUCINAÇÃO CONTROLADA", p(2, "alucinação") - .2, 760, 420, sup="Anil Seth · 2021", tam=54, w=520, fio=380)
fonte(t2 + .3, "Anil Seth · Being You (2021)")

pl(p(2, "quando") - .03, z=(1.03, 1.0))
c.etq(p(2, "quando") + .05, 300, 420, ["todos.concordam()", "realidade ✔"])
c.palavra("REALIDADE", p(2, "realidade"), 540, 640, tam=140, som="earshot/hit.wav")
c.gif("022_reacao_piscando_sem_entender", p(2, "não"), 540, 1060, 420, leg="azul ou dourado?", rot=4, entra="cresce")
c.xis(p(2, "azul") + .1, 540, 640, 260)
fonte(p(2, "vestido"), "o vestido · Current Biology 2015")

# ===== CENA 3 · janela minúscula: 380–750 nm =====
t3 = c.cena(3)
pl(t3 - .02)
c.faixa("A janela da cela", t3 + .05, passo="passo 2")
peca("olho.png", t3 + .1, 540, 820, 420, mono=True, entra="cresce", mov="pulsa",
     linhas=["olho.janela", "tamanho: minúsculo"], lado="tr", cdur=.6)
c.etq(p(3, "luz"), 300, 1180, ["luz.visivel", "faixa estreita"], cdur=.6)
fonte(t3 + .3, "NASA · Luz visível")

pl(p(3, "trezentos") - .03, z=(1.03, 1.0))
c.palavra("380", p(3, "trezentos"), 300, 560, tam=210, som="earshot/hit.wav")
c.palavra("750 nm", p(3, "setecentos"), 680, 860, tam=170, rot=-3, cor="#2F2A22")
c.linha(p(3, "setecentos") + .1, [[380, 680], [520, 760], [600, 800]])
c.barra("o que o olho pega", p(3, "nanômetros") - .3, 540, 1160, n=10, ate0=1, dur=.6, fmt="{0→1}/10")

# ===== CENA 4 · cada bicho, uma janela =====
t4 = c.cena(4)
pl(t4 - .02, z=(1.0, 1.015))
c.faixa("Cada bicho, uma janela", t4 + .05, passo="passo 3")
peca("abelha.png", p(4, "abelha"), 290, 560, 300, mono=True, entra="esq", mov="flutua",
     linhas=["abelha.ver()", "ultravioleta ✔"], lado="tr", cdur=.5)
peca("cobra.png", p(4, "cobra"), 790, 760, 380, mono=True, entra="dir", mov="balanca",
     linhas=["cobra.ver()", "calor ✔"], lado="tl", cdur=.5)
peca("morcego.png", p(4, "morcego"), 330, 1000, 420, mono=True, entra="desce", mov="flutua",
     linhas=["morcego.ver()", "som ✔"], lado="tr", cdur=.5)
peca("olho.png", p(4, "você"), 780, 1180, 280, mono=True, entra="cresce", mov="pulsa",
     linhas=["voce.cones", "cones {0→3}"], lado="tl", cdur=.6)
c.linha(p(4, "você") + .2, [[440, 600], [600, 720]])
c.linha(p(4, "você") + .3, [[500, 1000], [640, 1140]])
c.gif("169_inteligente_meu_genio_assusta", p(4, "orgulhoso"), 560, 1290, 230, rot=-5, entra="cresce")

# ===== CENA 5 · camarão louva-a-deus =====
t5 = c.cena(5)
pl(t5 - .02)
c.sol(760, 620, 480)
peca("camarao.png", t5 + .05, 540, 860, 760, mono=True, entra="dir", mov="balanca", amp=.4,
     linhas=["camarao.receptores", "cor {3→16}"], lado="tl", cd=p(5, "dezesseis") - t5 - .3, cdur=.7)
c.palavra("16", p(5, "dezesseis"), 300, 420, tam=260, som="earshot/hit.wav")
c.etq(p(5, "dezesseis") + .3, 790, 1220, ["você", "receptores: 3"])

pl(p(5, "num") - .03, z=(1.03, 1.0))
c.tag("SEPAROU COR PIOR", p(5, "separou") - .1, 540, 520, sup="estudo · 2014", sub="16 sensores < 3 cones", tam=66, w=560, fio=300)
c.img("camarao.png", p(5, "num"), 540, 1040, 520, mono=True, entra="corte", mov="treme", amp=.3)
c.barra("acerto de cor", p(5, "pior"), 540, 1300, n=10, de0=9, ate0=3, dur=.7, fmt="")
fonte(p(5, "num") + .2, "Thoen e colegas · Science 2014")

# ===== CENA 6 · o gargalo: 1 bilhão → 10 =====
t6 = c.cena(6)
pl(t6 - .02, z=(1.03, 1.0))
c.sol(760, 860, 480)
peca("cerebro.png", t6 + .05, 380, 880, 460, mono=True, entra="cresce", mov="treme", amp=.3,
     linhas=["consciencia.banda", "bits/s {1000000000→10}"], lado="tr", cd=p(6, "consciência") - t6 - .3, cdur=1.6)
c.palavra("GARGALO", t6 + .1, 540, 300, tam=150, som="earshot/hit.wav")
c.palavra("1.000.000.000", p(6, "bilhão"), 540, 470, tam=120)

pl(p(6, "consciência") - .4, z=(1.0, 1.02))
c.barra("sentidos (bits/s)", p(6, "consciência") - .3, 540, 420, n=10, ate0=10, dur=.4, fmt="{0→100}%")
c.palavra("10", p(6, "dez"), 400, 820, tam=320, rot=-4, som="earshot/impact.wav")
c.gif("133_medo_gato_olhos_arregalados", p(6, "processa"), 760, 1120, 300, leg="eu com 10 bits", rot=4, entra="cresce")
fonte(p(6, "consciência"), "Zheng e Meister · Neuron 2024")

# ===== CENA 7 · ponto cego =====
t7 = c.cena(7)
pl(t7 - .02)
c.etq(t7 + .1, 300, 400, ["cerebro.cortar()", "cerebro.preencher()"], cdur=.6)
c.palavra("CORTA", p(7, "corta"), 700, 420, tam=150, rot=-4)
c.palavra("PREENCHE", p(7, "preenche"), 560, 620, tam=130, rot=3, cor="#2F2A22")
peca("olho.png", p(7, "cada"), 540, 1030, 460, mono=True, entra="cresce", mov="pulsa",
     linhas=["ponto.cego", "buraco: escondido ✔"], lado="tr", cdur=.6)
c.xis(p(7, "buraco"), 540, 1030, 160)

# ===== CENA 8 · Hoffman: ícones =====
t8 = c.cena(8)
pl(t8 - .02)
c.tag("A GENTE VÊ ÍCONES", t8 + .1, 560, 480, sup="Donald Hoffman · 2019", sub="não a realidade", tam=64, w=600, fio=320)
c.gif("035_desenho_pessoa_oculos_vr", p(8, "ícones"), 540, 1030, 440, leg="eu vendo a realidade", rot=-3, entra="cresce")
fonte(t8 + .3, "Donald Hoffman · The Case Against Reality (2019)")

pl(p(8, "pastinha") - .05, z=(1.03, 1.0))
c.nota("📁 a pastinha\nnão é o arquivo", p(8, "pastinha"), 540, 560, w=620, cps=30)
c.etq(p(8, "arquivo") + .2, 300, 900, ["pasta.abrir()", "realidade: oculta"])
c.palavra("NÃO MORRER", p(8, "morrer") - .2, 540, 1150, tam=130, rot=-3, som="earshot/hit.wav")
c.etq(p(8, "ajuda"), 790, 920, ["percepcao.meta", "sobreviver ✔"])

# ===== CENA 9 · caverna de Platão =====
t9 = c.cena(9)
pl(t9 - .02)
c.faixa("A caverna de Platão", t9 + .05, passo="~380 a.C.")
c.img("caverna_platao.jpg", t9 + .1, 540, 780, 900, mono=True, rasg=3, entra="pousa", vz=.008)
c.etq(p(9, "caverna", 2) - .4, 330, 1130, ["sombra.parede", "realidade? {sim→não}"], cdur=1.0)
peca("cranio.png", p(9, "pesa"), 760, 1190, 360, mono=True, entra="dir", mov="balanca",
     linhas=["caverna.peso", "≈ 1,4 kg"], lado="tl", cdur=.7)
fonte(t9 + .3, "Platão · A República, livro VII")

# ===== CENA 10 · janelas + pergunta =====
t10 = c.cena(10)
c.som(t10 - .7, "earshot/riser.wav", .1)
pl(t10 - .02)
c.sol(380, 900, 540)
peca("telescopio.png", t10 + .05, 380, 900, 540, mono=True, entra="esq", mov="balanca", amp=.3,
     linhas=["janela.abrir()", "telescópio ✔"], lado="tr", cdur=.8)
c.etq(p(10, "câmera"), 800, 640, ["camera.termica", "calor: visível ✔"], cdur=.6)
c.palavra("MAS", t10 + .05, 760, 330, tam=170, rot=-4, som="earshot/sting.wav")

pl(p(10, "gente") - .03, z=(1.0, 1.03))
c.palavra("JANELAS", p(10, "janelas"), 540, 300, tam=170, som="earshot/hit.wav")
c.img("gaiola.png", p(10, "gente"), 540, 880, 560, mono=True, entra="corte", mov="balanca", amp=.3)
c.etq(p(10, "cela"), 820, 640, ["cela.sair()", "não · janela.abrir() ✔"], cdur=.5)
c.nota("o que você está\ndeixando de ver?", p(10, "que") - .1, 600, 1300, w=600, cps=30)

# ===== CENA 11 · CTA =====
t11 = c.cena(11)
pl(t11 - .02)
c.faixa("Abra mais janelas", t11 + .05, passo="conclusão")
c.cta(p(11, "segue") - .3, y=1050)
c.palavra("SEGUE", p(11, "segue"), 540, 1290, tam=120, rot=-3)
c.etq(p(11, "todo"), 540, 640, ["well.postar()", "todo dia: sim"])
c.etq(p(11, "evoluir"), 300, 470, ["evoluir()", "{0→100}%"], cdur=.8)
c.etq(p(11, "aprender"), 790, 520, ["aprender()", "{0→100}%"], cdur=.8)
c.img("cerebro.png", p(11, "novo") - .3, 860, 820, 170, mono=True, entra="cresce", mov="flutua", vr=12)

c.salvar()
