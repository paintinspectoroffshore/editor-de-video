# Sua casa já escuta tudo (e você deixou) — PADRÃO 01 (doodles finos). Modelo: carro-autonomo-dilema.
# 7 células (3 linhas × 3 colunas, H=3950) + revela + CTA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("um microfone\nligado *agora*", 0, x, y - 560, tam=88, tema=True)
q.traco("caixa_som", .25, x - 220, y - 10, 470, lw=3, tema=True)
q.car("ESCUTANDO", p(0, "microfone", d=-.1), x + 210, y - 250, tam=44, rot=-8)
q.gif("075_robo_comedia_robo_na_cozinha", p(0, "casa", d=-.1), x + 250, y + 320, 300, tema=True)
seta(p(0, "espera", d=.1), [[x + 60, y + 90], [x + 140, y + 190], [x + 200, y + 250]])
q.car("ACORDA SEM ELA", p(0, "acorda", d=-.1), x - 200, y + 340, tam=40, rot=5)
q.tag("assistente de voz · casa inteligente", p(0, "palavra", d=.1), x - 190, y + 500, tam=26)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 porteiro
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o aparelho é\num *porteiro*", t + .05, x, y - 540, tam=84, tema=True)
q.traco("orelha", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.txt("fica na porta\no dia todo", p(1, "porta", d=-.1), x + 190, y - 260, tam=50)
q.txt("só anota se ouve\no *seu nome*", p(1, "anota", d=-.2), x + 190, y - 70, tam=50)
q.imp("p_canaltech.jpg", p(1, "Amazon", d=-.1), x + 120, y + 190, 540, rot=-2, tema=True)
q.tag("segundo Amazon e Google · Canaltech", p(1, "Amazon", d=.4), x + 120, y + 345, tam=24)
q.car("SÓ DEPOIS DA PALAVRA", p(1, "nome", d=-.1), x - 250, y + 440, tam=34, rot=-5)
q.cam(t, 0, 1, 1.0, dy=-60); q.cam(p(1, "anota", d=-.3), 0, 1, 1.0, dy=70, d=2.4, e="lin")

# 2 o porteiro erra
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("só que o porteiro\n*erra*", t + .05, x, y - 540, tam=80, tema=True)
q.traco("lupa_doc", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.num("+1.000", p(2, "mil", d=-.2), x + 210, y - 250, tam=140, cor=R)
q.add("elipse", p(2, "mil", d=.3), x + 210, y - 230, rx=260, ry=90, cor=R, lw=5, d=.8)
q.txt("expressões que acordam\npor engano", p(2, "expressões", d=-.1), x + 200, y - 60, tam=44)
q.txt("\"election\" → *Alexa*", p(2, "election", d=-.2), x + 200, y + 95, tam=46)
q.txt("\"OK, cool\" → *Google*", p(2, "cool", d=-.2), x + 200, y + 200, tam=46)
q.tag("Bochum + Max Planck · jun/2020", p(2, "cool", d=.5), x + 200, y + 290, tam=24)
q.gif("023_reacao_piscada_fundo_verde", p(2, "Google", d=-.1), x - 250, y + 440, 250, tema=True)
q.car("ESTUDO ALEMÃO", t + 2.6, x - 250, y + 200, tam=34, rot=-6)
q.car("ACORDOU À TOA", t + 4.1, x + 200, y + 400, tam=36, rot=4)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(2, "election", d=-.3), 0, 2, 1.0, dy=70, d=2.4, e="lin")

# 3 nuvem + funcionários
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o que ele anota\nvai pra *nuvem*", t + .05, x, y - 540, tam=80, tema=True)
q.traco("wifi", t + .4, x - 270, y - 20, 340, lw=3, tema=True)
q.txt("Amazon", p(3, "Amazon", d=-.4), x + 190, y - 270, tam=50)
q.ok(p(3, "Amazon", d=.2), x + 480, y - 270)
q.txt("Google", p(3, "Google", d=-.4), x + 190, y - 150, tam=50)
q.ok(p(3, "Google", d=.2), x + 480, y - 150)
q.txt("Apple", p(3, "Apple", d=-.4), x + 190, y - 30, tam=50)
q.ok(p(3, "Apple", d=.2), x + 480, y - 30)
q.car("PESSOAS OUVIAM TRECHOS REAIS", p(3, "trechos", d=-.1), x + 160, y + 120, tam=32, rot=4)
q.tag("Guardian · VRT · Bloomberg (2019)", p(3, "reais", d=.2), x + 160, y + 230, tam=24)
q.gif("074_robo_comedia_robo_no_escritorio", p(3, "reais", d=-.1), x + 210, y + 420, 280, tema=True)
q.car("UMA AMOSTRA, DIZEM ELAS", t + 3.6, x - 250, y + 300, tam=32, rot=-5)
q.cam(t, 1, 2, 1.0, dy=-60); q.cam(p(3, "Apple", d=-.3), 1, 2, 1.0, dy=70, d=2.4, e="lin")

# 4 processos
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("deu *processo*", t + .05, x, y - 540, tam=90, tema=True)
q.traco("dinheiro", t + .4, x - 290, y - 20, 330, lw=3, tema=True)
q.imp("p_folha.jpg", p(4, "Apple", d=-.1), x + 190, y - 270, 540, rot=2, tema=True)
q.tag("Folha de Pernambuco · jan/2025", p(4, "Apple", d=.4), x + 190, y - 160, tam=24)
q.txt("Amazon: *US$ 25 mi* · 2023", p(4, "vinte", d=-.3), x + 190, y - 40, tam=42)
q.txt("Apple: *US$ 95 mi* · 2025", p(4, "noventa", d=-.3), x + 190, y + 65, tam=42)
q.txt("Google: *US$ 68 mi* · 2026", p(4, "sessenta", d=-.3), x + 190, y + 170, tam=42)
q.tag("DOJ · FTC · Forbes Brasil · TechCrunch", p(4, "sessenta", d=.6), x + 190, y + 260, tam=24)
q.car("APPLE E GOOGLE NEGAM ERRO", p(4, "admitir", d=-.2), x + 190, y + 370, tam=32, rot=-3)
q.car("SOMADOS: US$ 188 MI", t + 3.0, x - 230, y + 150, tam=32, rot=-5)
q.car("VOZ DE CRIANÇA GUARDADA", p(4, "criança", d=-.1), x - 250, y + 300, tam=30, rot=5)
q.cam(t, 1, 1, 1.0, dy=-60); q.cam(p(4, "Apple", d=-.3), 1, 1, 1.0, dy=70, d=2.4, e="lin")

# 5 três ajustes
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("*3 ajustes*\nem 1 minuto", t + .05, x, y - 540, tam=84, tema=True)
q.traco("botao_mudo", t + .4, x - 290, y - 20, 330, lw=3, tema=True)
q.txt("1  botão *mudo*", p(5, "botão", d=-.3), x + 190, y - 270, tam=48)
q.ok(p(5, "botão", d=.4), x + 480, y - 270)
q.txt("2  *apague* o histórico", p(5, "histórico", d=-.4), x + 190, y - 150, tam=44)
q.ok(p(5, "histórico", d=.4), x + 480, y - 150)
q.txt("3  desligue \"*melhorar*\"", p(5, "melhorar", d=-.4), x + 190, y - 30, tam=44)
q.ok(p(5, "melhorar", d=.5), x + 480, y - 30)
q.car("SEM INSTALAR NADA", t + 3.5, x + 160, y + 120, tam=36, rot=4)
q.gif("088_robo_real_robo_apontando", t + 2.2, x - 260, y + 330, 260, tema=True)
q.tag("Canaltech · TecMundo · Olhar Digital · Apple", p(5, "gravações", d=.0), x + 190, y + 400, tam=24)
q.som(t + .1, E + "riser.wav", .10, dur=1.2)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "histórico", d=-.3), 1, 0, 1.0, dy=70, d=2.4, e="lin")

# 6 LGPD + salva
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *LGPD* está\ndo seu lado", t + .05, x, y - 540, tam=84, tema=True)
q.traco("escudo", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.imp("p_lgpd.jpg", p(6, "LGPD", d=-.1), x + 210, y - 130, 440, rot=2, tema=True)
q.tag("Lei 13.709/2018 · art. 18 · Planalto", p(6, "LGPD", d=.4), x + 210, y + 10, tam=24)
q.txt("pedir pra *apagar*\né direito seu", p(6, "apagar", d=-.2), x + 190, y + 170, tam=54)
q.car("DIREITO SEU", p(6, "direito", d=-.1), x - 250, y + 250, tam=40, rot=-6)
q.car("SALVA PRA FAZER HOJE", p(6, "Salva", d=-.1), x + 0, y + 400, tam=48, rot=4)
q.cam(t, 2, 0, 1.0, dy=-60); q.cam(p(6, "direito", d=-.3), 2, 0, 1.0, dy=60, d=2.4, e="lin")

# 7 pergunta (revela) + CTA
tr = p(7, "Conforto", d=-.3)
q.revela(tr, "conforto ou\n*privacidade*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(8, "segue", d=-.1))
