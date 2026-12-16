# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/29-11-2026_simulacao/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
# 0-1 gancho
x, y = q.cel(0, 0)
q.txt("posso provar que\nvocê vive em uma", -2, x, y - 560, tam=100)
q.txt("*simulação*", p(0, "uma", d=-.1), x, y - 335, tam=170, vel=22)
q.foto("gatocara", -1, x - 20, y + 180, 330, bug=p(0, "simulação"), bugDur=.8)
q.balao("eu já sabia", p(1, "duvida", d=.1), x + 300, y - 60, tam=62, rabo="12%")
q.tag("discorda até o final", p(1, "discordar"), x, y + 540, tam=54, ima="#d9321f")
q.cam(0, 0, 0, 1.2, dy=-120, rot=-1.4); q.cam(.3, 0, 0, 1.02, d=2); q.cam(2.6, 0, 0, 1.08, dx=40, dy=80, rot=1)
# 2 Bostrom
x, y = q.cel(0, 1); t = q.ini[2]
q.foto("bostrom", t + .5, x - 120, y - 260, 640, rot=-1)
q.txt("2003", p(2, "2003"), x + 340, y - 530, tam=120, cor="azul", vel=14)
q.tag("Nick Bostrom · Oxford", p(2, "nick"), x - 120, y + 55, tam=54)
q.imp("p_bostrom.jpg", p(2, "bomba"), x + 170, y + 340, 500, rot=3, leg="artigo original, 2003", tl=28, ima="#d9321f")
q.txt("uma é\n*verdade*", p(2, "três"), x - 310, y + 260, tam=92)
q.cam(t, 0, 1, 1.02, dy=-60, rot=-.8); q.cam(p(2, "soltou"), 0, 1, 1.0, dy=40, rot=.7)
# 3 três opções
x, y = q.cel(0, 2); t = q.ini[3]
for k, (w, s) in enumerate((("um", "acaba antes"), ("dois", "não quer"), ("três", "já estamos dentro"))):
    yy = y - 400 + k * 360; tt = p(3, w)
    q.txt(str(k + 1), t + .4 + k * .25, x - 440, yy - 90, tam=180, cor="azul")
    q.txt("*%s*" % s if k == 2 else s, tt + .35, x - 340 if k < 2 else x - 160, yy + 60, tam=78 if k < 2 else 66, centro=False, vel=36)
    if k < 2: q.lin(tt + .1, [[x - 480, yy + 185], [x + 480, yy + 182]], cor="cinza", lw=4, dash=True, d=.4)
q.add("desenho", p(3, "acaba"), x + 330, y - 420, src="explosao", w=240, cor="vermelho", lw=6)
q.foto("homem3g", p(3, "consegue"), x + 400, y - 30, 100); q.balao("preguiça", p(3, "não"), x + 200, y - 110, tam=52, rabo="70%")
q.foto("nao", p(3, "gente"), x - 290, y + 390, 170, bug=p(3, "dentro"))
q.add("elipse", p(3, "dentro"), x + 150, y + 420, rx=340, ry=90, d=.5)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(3, "três"), 0, 2, 1.04, dy=90, rot=-.8)
# 4 Musk
x, y = q.cel(1, 2); t = q.ini[4]
q.foto("muskcar", t + .35, x - 200, y - 190, 470, rot=-3, bug=p(4, "original"))
q.tag("Elon Musk", p(4, "musk"), x - 210, y + 200, tam=62)
q.imp("p_musk.jpg", p(4, "longe"), x + 290, y - 270, 330, rot=4, leg="2025, com motosserra", tl=26)
q.num(1, p(4, "uma"), x, y + 290, suf=" em bilhões", tam=140, cor="vermelho", d=.2)
q.txt("de ser a realidade original", p(4, "original"), x, y + 440, tam=62)
q.tag("Code Conference, 2016 · caricatura: DonkeyHotey", p(4, "bilhões"), x, y + 555, tam=30)
q.balao("confia", p(4, "bilhões", d=.1), x + 260, y + 130, tam=64, rabo="15%")
q.cam(t, 1, 2, 1.03, dy=-80, rot=.8); q.cam(p(4, "chance"), 1, 2, 1.0, dy=20)
# 5 Pong -> hoje
x, y = q.cel(1, 1); t = q.ini[5]
q.txt("o motivo?", p(5, "motivo"), x, y - 560, tam=96)
q.foto("pong", p(5, "1972"), x - 255, y - 120, 400, rot=-2)
q.txt("1972", p(5, "1972", d=.2), x - 255, y + 180, tam=110, cor="azul", vel=14)
q.txt("2 riscos e\n1 bolinha", p(5, "dois"), x - 255, y + 310, tam=74)
q.lin(p(5, "hoje"), [[x - 70, y + 240], [x + 120, y + 240]], lw=9, seta=True, d=.35)
q.foto("gatopc", p(5, "hoje"), x + 255, y - 120, 400, rot=2)
q.txt("hoje", p(5, "hoje", d=.2), x + 255, y + 180, tam=110, cor="vermelho", vel=14)
q.balao("é real?", p(5, "real"), x + 280, y + 455, tam=62, rabo="20%", rot=3)
q.cam(t, 1, 1, 1.0); q.cam(p(5, "dois"), 1, 1, 1.04, dx=-40, rot=-.8); q.cam(p(5, "hoje"), 1, 1, 1.03, dx=30, dy=20, rot=.8)
# 6 quem aposta
x, y = q.cel(1, 0); t = q.ini[6]
q.foto("chalmers", t + .4, x - 300, y - 270, 230)
q.tag("David Chalmers", p(6, "chalmers"), x - 280, y + 25, tam=42)
q.num(25, p(6, "25%"), x - 280, y + 75, suf="%", pre="≥ ", tam=120, d=.5)
q.foto("tyson", t + 1.5, x + 250, y - 270, 480)
q.tag("Neil deGrasse Tyson", p(6, "tyson"), x + 250, y + 25, tam=42)
q.num(50, p(6, "50%"), x + 250, y + 75, suf="%", tam=120, de=25, d=.5)
q.lin(p(6, "astrônomo"), [[x - 460, y + 235], [x + 460, y + 232]], lw=5, cor="cinza", dash=True, d=.4)
q.txt("Columbia: quase meio a meio", p(6, "columbia"), x, y + 260, tam=60)
q.add("caixa", p(6, "conta"), x - 420, y + 355, w=400, h=90, hach="#1f4fc4", d=.4); q.add("caixa", p(6, "conta", d=.2), x - 20, y + 355, w=440, h=90, hach="#d9321f", d=.4)
q.txt("simulação", p(6, "meio"), x - 220, y + 455, tam=56, cor="azul"); q.txt("realidade", p(6, "meio", 2), x + 200, y + 455, tam=56, cor="vermelho")
q.tag("fontes: Reality+ · Scientific American", p(6, "meio"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dx=-20, dy=-60); q.cam(p(6, "neil"), 1, 0, 1.02, dx=20, dy=-60, rot=.8); q.cam(p(6, "astrônomo"), 1, 0, 1.0, dy=40, rot=-.6)
# 7 sinais
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("repara nos *sinais*", p(7, "repara"), x, y - 560, tam=96)
q.add("cota", p(7, "luz"), x - 420, y - 290, x2=x + 420, y2=y - 290, d=.7)
q.txt("luz: 299.792 km/s", p(7, "velocidade"), x, y - 430, tam=84, cor="azul")
q.tag("limite de processador?", p(7, "processador", d=-.2), x, y - 190, tam=50, rot=-2)
q.foto("gatosusto", p(7, "partícula"), x - 260, y + 240, 400, rot=-3, bug=p(7, "muda"), bugDur=1)
q.balao("não olha!", p(7, "medida"), x + 80, y - 30, tam=64, rabo="8%")
for k in range(6): q.add("ima", p(7, "partícula") + .15 + k * .12, x + 120 + (k % 3) * 130, y + 170 + (k // 3) * 110, cor="#1f4fc4", s=46, **({"ate": p(7, "carrega")} if k % 2 else {}))
q.txt("só carrega o\nque você *olha*", p(7, "carrega"), x + 245, y + 360, tam=62)
q.cam(t, 2, 0, 1.0, dy=-90, rot=.6); q.cam(p(7, "partícula"), 2, 0, 1.02, dy=70, rot=-.8)
# 8 gravidade
x, y = q.cel(2, 1); t = q.ini[8]
q.imp("p_vopson.jpg", t + .4, x - 190, y - 310, 560, rot=-2, leg="Melvin Vopson · AIP Advances, 2025", tl=28)
q.txt("2025", p(8, "2025"), x + 350, y - 550, tam=110, cor="azul", vel=14)
q.foto("pombo", p(8, "gravidade"), x + 330, y + 10, 370, rot=2)
q.balao("gravidade?\nnem ligo", p(8, "gravidade", d=.35), x + 330, y - 320, tam=50, rabo="40%")
for dx in (-1, 1): q.lin(p(8, "compactando") + .1, [[x - 200 + dx * 280, y + 320], [x - 200 + dx * 130, y + 320]], lw=10, seta=True, cor="azul", d=.3)
q.tag("universo.zip", p(8, "compactando"), x - 200, y + 190, tam=72, ima="#1f4fc4")
q.txt("*dados*", p(8, "dados"), x - 200, y + 370, tam=150)
q.cam(t, 2, 1, 1.02, dy=-70, rot=-.6); q.cam(p(8, "gravidade"), 2, 1, 1.0, dy=10, rot=.6)
# 9 agentes
x, y = q.cel(2, 2); t = q.ini[9]
q.foto("robo", p(9, "inteligência"), x - 310, y - 300, 290, rot=-3)
q.txt("a IA\n*acelera*", p(9, "acelera"), x + 190, y - 540, tam=130)
q.imp("p_small.jpg", p(9, "2023"), x + 210, y - 70, 470, rot=3, leg="Stanford e Google, 2023", tl=28)
for k in range(25): q.add("ima", p(9, "25") + k * .05, x - 440 + (k % 5) * 80, y + 60 + (k // 5) * 80, cor=["#33353b", "#1f4fc4"][k % 2], s=56)
q.som(p(9, "25"), "tick.wav", .15)
q.txt("25 agentes", p(9, "agentes"), x - 270, y + 455, tam=76, cor="azul")
q.balao("festa hoje!", p(9, "festa"), x + 190, y + 225, tam=68, rabo="20%")
q.balao("bora!", p(9, "convite"), x + 370, y + 360, tam=56, rabo="60%", rot=4)
q.balao("vem comigo?", p(9, "marcaram"), x + 170, y + 480, tam=50, rabo="20%", rot=-4)
q.cam(t, 2, 2, 1.0, dy=-100, rot=.6); q.cam(p(9, "25"), 2, 2, 1.0, dy=60, rot=-.6)
# 10 Genie
x, y = q.cel(3, 2); t = q.ini[10]
q.imp("p_genie.jpg", t + .35, x, y - 220, 640, rot=-1.5, leg="Genie 3 · Google DeepMind, 2025", tl=30, ima="#1f4fc4")
q.tag("1 frase", p(10, "frase"), x - 280, y + 260, tam=66)
q.lin(p(10, "frase") + .2, [[x - 120, y + 260], [x + 20, y + 260]], lw=9, seta=True, d=.3)
q.txt("*mundo inteiro*", p(10, "frase", d=.15), x + 270, y + 220, tam=60, vel=40)
q.car("TEMPO REAL", p(10, "tempo"), x + 20, y + 440, tam=104, rot=-4, cor="azul")
q.cam(t, 3, 2, 1.02, dy=-70); q.cam(p(10, "partir"), 3, 2, 1.0, dy=20, rot=.7)
# 11 bilhões de mundos
x, y = q.cel(3, 1); t = q.ini[11]
q.lin(t + .2, [[x - 440, y - 420], [x + 450, y - 424]], lw=8, seta=True, d=.8)
for dx, s, tt in ((-370, "Pong", p(11, "pong")), (-110, "hoje", p(11, "aqui")), (290, "+1.000 anos", p(11, "mil"))): q.txt(s, tt, x + dx, y - 400, tam=62, cor="azul")
q.foto("pong", p(11, "pong"), x - 370, y - 520, 130); q.foto("gatopc", p(11, "aqui"), x - 110, y - 520, 120); q.txt("*???*", p(11, "mil"), x + 280, y - 555, tam=100)
for k in range(30):  # mundos
    q.add("caixa", p(11, "imagina") + k * .05, x - 430 + (k % 6) * 150, y - 250 + (k // 6) * 92, w=104, h=64, cor="vermelho" if k == 20 else "azul", lw=4, d=.2)
q.add("elipse", p(11, "original"), x - 78, y + 58, rx=100, ry=66, d=.4)
q.tag("bilhões de mundos falsos", p(11, "falsos"), x, y + 270, tam=48)
q.txt("e você está justo\nno *original*?", p(11, "chance"), x, y + 335, tam=96)
q.cam(t, 3, 1, 1.0, dy=-100, rot=-.6); q.cam(p(11, "bilhões"), 3, 1, 1.0, dy=20, rot=.5)
# 12 provar
x, y = q.cel(3, 0); t = q.ini[12]
q.txt("ninguém *provou*", p(12, "ninguém"), x, y - 560, tam=108)
q.imp("p_ubc.jpg", p(12, "estudo"), x - 190, y - 180, 500, rot=-2, leg="UBC Okanagan, out/2025", tl=28)
q.car("IMPOSSÍVEL?", p(12, "impossível"), x + 210, y - 190, tam=68, rot=-10)
q.foto("gatobully", p(12, "mas"), x + 280, y + 310, 330, rot=2, bug=p(12, "diria"), bugDur=.6)
q.balao("é o que uma\nsimulação diria", p(12, "simulação"), x - 190, y + 310, tam=68, rabo="75%")
q.cam(t, 3, 0, 1.02, dy=-100, rot=.6); q.cam(p(12, "mas"), 3, 0, 1.03, dy=90, rot=-.8)
# 13 revelação
q.revela(q.ini[13] - .1, "você é *jogador* ou *NPC*?", tam=220)
q.salvar(cta=p(13, "segue", d=-.1))
