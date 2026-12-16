# O seu chefe agora é um robô que nunca dorme — PADRÃO 01 (doodles finos novos). Modelo: padrao01_montar.py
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
q.txt("seu chefe\nnão tem *rosto*", 0, x, y - 575, tam=92, tema=True)
q.traco("robo", .25, x - 130, y - 40, 470, lw=3, tema=True)
q.car("24 HORAS", p(0, "almoça", d=-.1), x + 300, y - 300, tam=46, rot=8)
q.gif("089_robo_real_robo_verde_em_pe", p(0, "aplicativo", d=-.2), x + 250, y + 330, 280, base="bom dia, você caiu", tema=True)
seta(p(0, "mede", d=.1), [[x + 140, y - 200], [x + 230, y - 60], [x + 250, y + 120]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o quê (analogia fiscal de prova)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("gerente\n*algorítmico*", t + .05, x, y - 540, tam=96, tema=True)
q.traco("prancheta", t + .4, x - 200, y - 60, 400, lw=3, tema=True)
q.tag("fiscal de prova", p(1, "fiscal", d=-.1), x + 250, y - 250, tam=34)
q.num("1 s", p(1, "segundo", d=-.1), x + 280, y + 130, tam=130, cor=B)
seta(p(1, "questão", d=-.3), [[x + 80, y + 330], [x + 200, y + 400], [x + 330, y + 400]], cor=B)
q.cam(t, 0, 1, 1.0, dy=-60); q.cam(p(1, "segundo", d=-.2), 0, 1, 1.0, dy=70, d=2.4, e="lin")

# 2 Amazon
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *Amazon* conta\no minuto parado", t + .05, x, y - 540, tam=80, tema=True)
q.traco("ampulheta", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.imp("p_amazon.jpg", p(2, "vazados", d=-.1), x + 150, y - 60, 560, rot=2, tema=True)
q.tag("Canaltech · 2019", p(2, "vazados", d=.3), x + 150, y + 160, tam=26)
q.car("A EMPRESA NEGA", p(2, "nega", d=-.1), x + 20, y + 370, tam=40, rot=-5)
q.gif("086_robo_real_braco_robotico", p(2, "minuto", d=.1), x - 290, y + 330, 300, tema=True)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(2, "nega", d=-.3), 0, 2, 1.0, dy=70, d=2.4, e="lin")

# 3 Brasil: IBGE
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("e no *Brasil*?", t + .05, x, y - 560, tam=96, tema=True)
q.traco("celular", t + .4, x - 300, y - 40, 300, lw=3, tema=True)
q.imp("p_ibge.jpg", p(3, "IBGE", d=-.1), x + 160, y - 120, 520, rot=-2, tema=True)
q.tag("IBGE · Agência Brasil · 2025", p(3, "IBGE", d=.3), x + 160, y + 70, tam=26)
q.num("1,7 mi", p(3, "milhão", d=-.15), x - 220, y + 300, tam=150, cor=R)
q.add("elipse", p(3, "milhão", d=.25), x - 220, y + 350, rx=210, ry=100, cor=R, lw=5, d=.8)
q.num("+25%", p(3, "vinte", d=-.1), x + 320, y + 330, tam=110, cor=B)
q.cam(t, 1, 2, 1.0, dy=-60); q.cam(p(3, "milhão", d=-.3), 1, 2, 1.0, dy=70, d=2.4, e="lin")

# 4 horas
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("mais *horas*,\nquase o mesmo pagamento", t + .05, x, y - 560, tam=72, tema=True)
q.traco("cidade", t + .4, x - 100, y - 90, 460, lw=3, tema=True)
q.num("44,8 h", p(4, "quarenta", d=-.15), x - 250, y + 280, tam=120, cor=R)
q.num("39,3 h", p(4, "trinta", d=-.15), x + 250, y + 280, tam=120, cor=B)
q.tag("por aplicativo", p(4, "quarenta", d=.4), x - 250, y + 440, tam=28)
q.tag("demais ocupados", p(4, "trinta", d=.4), x + 250, y + 440, tam=28)
q.car("SÓ +4% DE RENDA", p(4, "Ganham", d=-.1), x + 230, y - 330, tam=38, rot=6)
q.tag("IBGE · Agência Brasil · 2025", t + 1.2, x, y + 560, tam=26)
q.gif("097_robo_real_robo_testando_equilibrio", p(4, "Ganham", d=.3), x - 300, y - 250, 270)
q.cam(t, 1, 1, 1.0, dy=-60); q.cam(p(4, "trinta", d=-.3), 1, 1, 1.0, dy=70, d=2.4, e="lin")

# 5 Fairwork
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("10 apps avaliados:\n*8 tiraram zero*", t + .05, x, y - 540, tam=80, tema=True)
q.traco("lupa_doc", t + .4, x - 280, y - 20, 330, lw=3, tema=True)
q.imp("p_fairwork.jpg", p(5, "universidades", d=-.1), x + 150, y - 40, 540, rot=2, tema=True)
q.tag("Fairwork Brasil · UFRGS · 2025", p(5, "universidades", d=.3), x + 150, y + 160, tam=26)
q.num("8/10", p(5, "Oito", d=-.1), x - 250, y + 300, tam=150, cor=R)
q.add("xis", p(5, "zero", d=-.1), x - 250, y + 300, w=240, cor=R, lw=5, d=.6)
q.car("EMPRESAS CONTESTAM", p(5, "contestam", d=-.1), x + 200, y + 370, tam=36, rot=-5)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "zero", d=-.3), 1, 0, 1.0, dy=70, d=2.4, e="lin")

# 6 Europa + pedido
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("na *Europa*,\nhumano decide", t + .05, x, y - 540, tam=84, tema=True)
q.traco("balanca_justica", t + .4, x - 250, y - 20, 330, lw=3, tema=True)
q.imp("bandeira_ue.jpg", p(6, "Europa", d=.1), x + 170, y - 10, 480, rot=-2, tema=True)
q.tag("Diretiva da UE 2024/2831", p(6, "lei", d=.2), x + 170, y + 170, tam=26)
q.car("SALVA", p(6, "Salva", d=-.05), x - 20, y + 360, tam=60, rot=-6)
q.foto("callcenter", p(6, "robô", d=-.1), x + 360, y + 400, 260)
q.car("HUMANO NO COMANDO", p(6, "robô", d=.5), x - 230, y + 270, tam=34, rot=5)
q.cam(t, 2, 0, 1.0, dy=-60); q.cam(p(6, "robô", d=-.3), 2, 0, 1.0, dy=70, d=2.4, e="lin")

# 7 conclusão (revela) + CTA
tr = p(7, "chefe", d=-.2)
q.revela(tr, "você aceitaria um\nchefe *sem rosto*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(8, "segue", d=-.1))
