# Padrão 01 · O mercado da atenção. Rode: python 04-Projetos/08-12-2026_mercado-atencao/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_SONO, M_GATO, M_DEDO, M_FAMILIA = "047_bicho_gato_no_chapeu", "171_inteligente_cerebro_carregando", "044_danca_breakdance", "126_raiva_homem_no_corredor"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def cena(i, r, c, titulo, tam=100):
    x, y = q.cel(r, c); t = q.ini[i]
    q.txt(titulo, t + .05, x, y - 560, tam=tam)
    return x, y, t


def duas(i, r, c, t, quando):
    q.cam(t, r, c, 1.0, dy=-90); q.cam(quando, r, c, 1.0, dy=90)


# 0 GANCHO: Netflix x travesseiro
x, y = q.cel(0, 0)
q.txt("seu *SONO* à venda", 0, x, y - 575, tam=96)
q.som(0, E + "boom_grave.wav", .18, dur=.7)
q.foto("travesseiro", .12, x + 210, y - 60, 480, rot=3, tema=True)
q.txt("NETFLIX\n*vs*", .3, x - 300, y - 360, tam=84)
q.car("CONCORRENTE", p(0, "concorrente", d=-.1), x - 280, y - 170, tam=50, rot=-9)
q.txt("HBO", p(0, "hbo", d=-.4), x - 300, y + 20, tam=96)
q.add("xis", p(0, "hbo", d=.05), x - 300, y + 20, s=170)
seta(p(0, "travesseiro", d=-.5), [[x - 300, y + 120], [x - 250, y + 260], [x - 60, y + 250]])
q.txt("o *travesseiro*", p(0, "travesseiro", d=-.15), x - 250, y + 370, tam=66)
q.add("elipse", p(0, "travesseiro", d=.1), x + 210, y - 40, rx=260, ry=170, cor=R, lw=8, d=.4)
q.car("SALVA ESSA", p(0, "salva", d=-.1), x + 200, y + 450, tam=52, rot=-6)
q.som(p(0, "travesseiro", d=-.15), E + "hit.wav", .14, dur=.5)
q.cam(0, 0, 0, 1.3, dx=-200, dy=-300, d=.01); q.cam(.3, 0, 0, 1.0, dy=-90, d=.22)
q.cam(p(0, "hbo", d=-.5), 0, 0, 1.12, dx=-150, dy=0, d=.25)
q.cam(p(0, "travesseiro", d=-.4), 0, 0, 1.0, dy=60, d=.25)

# 1 o chefe da Netflix
x, y, t = cena(1, 0, 1, "o *chefe* disse")
q.foto("hastings", t + .35, x - 270, y - 245, 430, rot=-2, tema=True)
q.imp("p_olhar_t.jpg", p(1, "netflix", d=-.2), x + 260, y - 270, 480, rot=3)
seta(p(1, "competindo", d=-.5), [[x - 270, y - 40], [x - 280, y + 40], [x - 240, y + 90]])
q.add("cartao", p(1, "competindo", d=-.2), x - 180, y + 190, w=600, pad=26, tam=40, titulo="Reed Hastings, 2017", ct=R, rot=-1,
      linhas=["“estamos competindo", "com o sono”"])
q.add("elipse", p(1, "sono", d=.05), x - 180, y + 220, rx=330, ry=130, cor=R, lw=7, d=.35)
q.gif(M_SONO, p(1, "briga", d=-.8), x + 300, y + 330, 300, base="o sono: oi?")
q.tag("Olhar Digital e CNBC · abril de 2017", p(1, "chefe"), x, y + 560, tam=28)
duas(1, 0, 1, t, p(1, "competindo", d=-.4))

q.car("2017", p(1, "sono", d=.5), x + 390, y - 80, tam=60, rot=9)
q.cam(p(1, "nem", d=-.1), 0, 1, 1.14, dx=120, dy=200, d=.3)

# 2 9h13 por dia → 140 dias
x, y, t = cena(2, 0, 2, "9h13 *por dia*", tam=110)
q.imp("celular_cama.jpg", t + .35, x, y - 235, 660, rot=-2)
q.car("BRASILEIRO", p(2, "brasileiro", d=-.1), x - 290, y - 440, tam=44, rot=-8)
seta(p(2, "cento", d=-.6), [[x - 380, y - 40], [x - 400, y + 50], [x - 330, y + 110]])
q.txt("*140* dias", p(2, "cento", d=-.15), x - 160, y + 140, tam=120)
q.add("cota", p(2, "ano", d=-.2), x - 430, y + 260, x2=x + 110, y2=y + 260, ext=26)
q.txt("por ano (conta nossa)", p(2, "ano"), x - 160, y + 355, tam=40)
q.foto("praia", p(2, "férias", d=-.2), x + 300, y + 190, 340, rot=4)
q.car("SEM PRAIA", p(2, "praia", d=-.1), x + 290, y + 380, tam=50, rot=-7)
q.tag("Bain Consumer Pulse, jan/2025 · internet em todas as telas", p(2, "internet"), x, y + 560, tam=26)
q.som(p(2, "cento", d=-.15), E + "hit.wav", .12, dur=.5)
duas(2, 0, 2, t, p(2, "cento", d=-.5))

# 3 quem paga? Meta
x, y, t = cena(3, 1, 2, "de graça? *quem paga?*", tam=86)
q.foto("zuck", t + .35, x - 280, y - 230, 420, rot=-2, tema=True)
seta(p(3, "meta", d=-.2), [[x - 50, y - 260], [x + 40, y - 300], [x + 120, y - 270]], cor=B, lw=6)
q.foto("dinheiro", p(3, "meta", d=-.1), x + 300, y - 240, 400, rot=4)
q.txt("*US$ 196 bi*", p(3, "cento", d=-.15), x, y + 105, tam=130)
q.add("cota", p(3, "dólares", d=-.2), x - 380, y + 240, x2=x + 380, y2=y + 240, ext=26)
q.txt("só com anúncio, em 2025", p(3, "anúncio", d=-.3), x, y + 345, tam=50)
q.car("97% DE TUDO", p(3, "anúncio", d=.1), x + 200, y + 455, tam=52, rot=-7)
q.tag("Meta, relatório anual 2025 (US$ 196,2 bi de US$ 201 bi)", p(3, "meta"), x, y + 560, tam=26)
q.som(p(3, "cento", d=-.15), E + "boom_grave.wav", .13, dur=.7)
duas(3, 1, 2, t, p(3, "cento", d=-.5))

# 4 Google e o gatinho
x, y, t = cena(4, 1, 1, "e o *Google*?", tam=110)
q.txt("quase\n*US$ 300 bi*", t + .35, x - 220, y - 340, tam=96, tema=True)
q.add("elipse", p(4, "bilhões", d=-.1), x - 220, y - 290, rx=300, ry=100, cor=R, lw=7, d=.4)
seta(p(4, "descobrir", d=-.3), [[x + 90, y - 260], [x + 230, y - 220], [x + 270, y - 130]])
q.foto("gatinho", p(4, "gatinho", d=-.4), x - 170, y + 60, 560, rot=-3)
q.gif(M_GATO, p(4, "segura", d=-.3), x + 320, y + 260, 330, base="só mais um vídeo")
q.car("TE SEGURA", p(4, "segura", d=.1), x - 220, y + 380, tam=54, rot=-8)
q.tag("Google 2025: US$ 294,7 bi em anúncios (Statista)", p(4, "google"), x, y + 560, tam=28)
duas(4, 1, 1, t, p(4, "gatinho", d=-.6))

# 5 Herbert Simon
x, y, t = cena(5, 1, 0, "ele *avisou* em 1971", tam=92)
q.foto("simon", t + .35, x - 300, y - 200, 340, rot=-3, tema=True)
seta(p(5, "informação", d=-.4), [[x - 100, y - 280], [x - 20, y - 300], [x + 40, y - 270]], cor=B, lw=6)
q.add("cartao", p(5, "informação", d=-.2), x + 250, y - 220, w=520, pad=26, tam=38, titulo="Herbert Simon", ct=R, rot=2,
      linhas=["“a riqueza de informação", "cria pobreza", "de atenção”"])
q.car("NOBEL 1978", p(5, "nobel", d=-.15), x - 230, y + 140, tam=56, rot=-9)
q.txt("a gente:", p(5, "gente", d=-.2), x - 260, y + 330, tam=60)
q.gif(M_DEDO, p(5, "dedão", d=-.4), x + 220, y + 270, 340, base="dedão atlético")
q.tag("ensaio de 1971 · Meio & Mensagem, TechRadar", p(5, "avisou"), x, y + 560, tam=28)
q.som(p(5, "nobel", d=-.15), E + "tick.wav", .15, dur=.3)
duas(5, 1, 0, t, p(5, "nobel", d=-.4))

# 6 rolagem infinita
x, y, t = cena(6, 2, 0, "rolagem *infinita*", tam=104)
q.foto("raskin", t + .35, x - 230, y - 270, 460, rot=-2, tema=True)
q.txt("Aza Raskin", p(6, "raskin", d=-.1), x - 230, y - 80, tam=50)
for k in range(3):
    seta(p(6, "rolagem", d=-.2) + k * .15, [[x + 300, y - 420 + k * 150], [x + 300, y - 310 + k * 150]], cor=B, lw=8, d=.2)
q.txt("∞", p(6, "infinita", d=-.1), x + 430, y - 270, tam=130, cor=B)
q.add("cartao", p(6, "cocaína", d=-.3), x - 100, y + 150, w=660, pad=26, tam=40, titulo="o próprio inventor, 2018", ct=R, rot=-1,
      linhas=["é como espalhar “cocaína", "comportamental” na tela"])
q.car("SE ARREPENDEU", p(6, "arrependeu", d=-.15), x + 100, y + 400, tam=62, rot=-8)
q.tag("BBC, via Oficina da Net · 2018", p(6, "criou"), x, y + 560, tam=28)
q.som(p(6, "arrependeu", d=-.15), E + "sting.wav", .13, dur=.7)
duas(6, 2, 0, t, p(6, "cocaína", d=-.5))

# 7 atenção encolhendo
x, y, t = cena(7, 2, 1, "atenção *encolhendo*", tam=98)
q.imp("p_gloria_t.jpg", t + .35, x, y - 290, 640, rot=-2)
q.txt("2 min 30", p(7, "minutos", d=-.4), x - 290, y + 50, tam=80, cor=B)
q.txt("em 2004", p(7, "minutos"), x - 290, y + 215, tam=40)
seta(p(7, "quarenta", d=-.4), [[x - 80, y + 90], [x + 30, y + 100], [x + 110, y + 130]])
q.txt("*47 s*", p(7, "quarenta", d=-.15), x + 290, y + 130, tam=170)
q.add("elipse", p(7, "segundos", d=-.1), x + 290, y + 150, rx=220, ry=120, cor=R, lw=8, d=.4)
q.add("cota", p(7, "segundos"), x - 430, y + 310, x2=x + 430, y2=y + 310, ext=26)
q.txt("atenção numa mesma tela", p(7, "segundos", d=.1), x, y + 420, tam=46)
q.tag("Gloria Mark, UC Irvine · média 2016–2020 · CNN Brasil", p(7, "gloria"), x, y + 560, tam=26)
q.som(p(7, "quarenta", d=-.15), E + "hit.wav", .13, dur=.5)
duas(7, 2, 1, t, p(7, "minutos", d=-.6))

q.car("MENOS DE 1 MIN", p(7, "segundos", d=.15), x - 200, y + 150, tam=44, rot=-7)
q.cam(p(7, "segundos", d=-.1), 2, 1, 1.15, dx=180, dy=180, d=.3)

# 8 interrupção
x, y, t = cena(8, 2, 2, "foi *interrompido*?", tam=100)
q.foto("relogio", t + .35, x - 300, y - 240, 360, rot=-5, tema=True)
seta(p(8, "vinte", d=-.4), [[x - 80, y - 270], [x + 20, y - 290], [x + 80, y - 260]])
q.txt("*~25 min*", p(8, "vinte", d=-.15), x + 270, y - 310, tam=100)
q.txt("pra voltar", p(8, "voltar", d=-.2), x + 270, y - 120, tam=52)
q.conversa("Grupo da família", [("ele", "BOM DIA!!! 🌞🌹", p(8, "obrigado", d=-.3)), ("ele", "olha esse vídeo", p(8, "grupo"))],
           p(8, "voltar"), x - 190, y + 200, 560)
q.gif(M_FAMILIA, p(8, "família", d=-.3), x + 320, y + 320, 280)
q.tag("Gloria Mark · CNN Brasil, Silicon Canals", p(8, "interrompido"), x, y + 560, tam=28)
duas(8, 2, 2, t, p(8, "obrigado", d=-.5))

# 9 a conta chegou
x, y, t = cena(9, 3, 2, "a *conta* chegou", tam=110)
q.foto("martelo", t + .35, x - 300, y - 300, 380, rot=-6, tema=True)
q.add("cartao", p(9, "júri", d=-.2), x + 220, y - 290, w=540, pad=26, tam=36, titulo="Los Angeles, mar/2026", ct=R, rot=2,
      linhas=["Meta e YouTube:", "negligentes", "(vão recorrer)"])
q.car("NEGLIGENTES", p(9, "negligentes", d=-.1), x - 160, y - 60, tam=58, rot=-8)
seta(p(9, "europa", d=-.4), [[x - 380, y - 20], [x - 420, y + 80], [x - 350, y + 150]])
q.imp("p_ue.jpg", p(9, "europa", d=-.2), x, y + 230, 820, rot=-1)
q.add("xis", p(9, "rolagem", d=-.1), x + 360, y + 420, s=110)
q.txt("desligar a rolagem?", p(9, "desligar", d=-.2), x - 80, y + 420, tam=52)
q.tag("CNBC, NPR · Agência Brasil, 10/07/2026 (preliminar)", p(9, "júri"), x, y + 560, tam=26)
q.som(p(9, "negligentes", d=-.1), E + "boom_grave.wav", .13, dur=.7)
duas(9, 3, 2, t, p(9, "europa", d=-.6))

# 10 o produto é o seu dia
x, y, t = cena(10, 3, 1, "o produto é\n*o seu dia*", tam=108)
q.txt("app: *R$ 0*", p(10, "graça", d=-.3), x - 240, y - 230, tam=80)
seta(p(10, "produto", d=-.3), [[x - 20, y - 220], [x + 90, y - 200], [x + 170, y - 140]])
q.txt("preço:\n*suas horas*", p(10, "dia", d=-.3), x + 250, y - 20, tam=72)
q.add("elipse", p(10, "dia", d=.1), x + 250, y + 20, rx=260, ry=140, cor=R, lw=7, d=.4)
q.balao("quantas horas deu o seu? 👇", p(10, "quantas", d=-.2), x, y + 300)
q.tag("Ajustes → Tempo de uso (iPhone) · Bem-estar digital (Android)", p(10, "horas"), x, y + 560, tam=26)
duas(10, 3, 1, t, p(10, "quantas", d=-.4))

q.revela(p(10, "comenta", d=.25), "o produto é\n*o seu dia*", tam=140)
q.salvar(cta=p(11, "segue", d=-.1))
