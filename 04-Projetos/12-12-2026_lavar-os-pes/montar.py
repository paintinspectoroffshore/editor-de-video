# LAVAR OS PÉS — PADRÃO 01 (lote Jesus × tecnologia, vídeo 6). Imagem única: a BACIA e a TOALHA (cuidar).
# Modelo: 04-Projetos/12-12-2026_primeiros-ultimos-ia/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
# Ritmo: 2º q.cam de cada cena começa cedo e dura >= 4 s (sem trecho morto).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho (4+ itens em 0–3 s): o emprego à prova de IA = o da última ceia
x, y = q.cel(0, 0)
q.txt("o emprego\n*à prova de IA*", 0, x, y - 575, tam=88, tema=True)
q.traco("bacia_jarro", .1, x - 200, y - 40, 420, lw=3, tema=True)
q.car("À PROVA DE IA", .5, x + 250, y - 280, tam=48, rot=-8)
q.obj("chip", .8, x + 300, y + 20, 240)
q.gif("182_surpresa_bichinho_amarelo_boquiaberto", 1.2, x + 230, y + 330, 290, base="na última ceia?", tema=True)
seta(1.6, [[x - 40, y + 220], [x + 30, y + 300], [x + 80, y + 330]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 o gesto: bacia, toalha, serviço de escravo, "façam o mesmo" (Jo 13)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("bacia e *toalha*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("lava_pes.png", t + .35, x - 170, y - 150, 600, rot=-2, tema=True)
q.car("JOÃO 13", p(1, "discípulos", d=-.2), x + 320, y - 400, tam=46, rot=8)
q.tag("serviço de escravo", p(1, "escravo", d=-.2), x - 190, y + 300, tam=44)
q.traco("mao", p(1, "pegou", d=-.1), x + 330, y + 120, 220, lw=3)
q.car("FAÇAM O MESMO", p(1, "mandou", d=-.1), x + 160, y + 420, tam=50, rot=-5)
q.tag("João 13:4-15 · Bíblia (Almeida Revista e Atualizada)", p(1, "mesmo", d=-.2), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "toalha", d=-.1), 0, 1, 1.05, dy=100, d=4.0, e="lin")

# 2 prova global: WEF, enfermeiros e cuidadores entre os que mais crescem até 2030
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("cuidar *cresce*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_wef.jpg", t + .35, x - 120, y - 250, 600, rot=1, tema=True)
q.tag("enfermeiros", p(2, "enfermeiros", d=-.1), x - 260, y + 80, tam=48)
q.tag("cuidadores", p(2, "cuidadores", d=-.1), x - 260, y + 180, tam=48)
q.car("ENTRE OS QUE MAIS CRESCEM", p(2, "crescem", d=-.15), x, y + 330, tam=40, rot=-4)
q.num("2030", p(2, "trinta", d=-.3), x + 290, y + 110, tam=110, cor=B, circ=p(2, "trinta", d=.1))
q.traco("maleta", p(2, "fórum", d=-.1), x + 400, y - 300, 170, lw=3)
q.tag("Fórum Econômico Mundial · Future of Jobs 2025 · InfoMoney", p(2, "trinta", d=.1), x, y + 560, tam=22)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "mundial", d=-.1), 0, 2, 1.05, dy=100, d=4.0, e="lin")

# 3 por que no Brasil: 32 milhões com 60+
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("no Brasil", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_ibge.jpg", t + .35, x + 140, y - 250, 560, rot=-1, tema=True)
q.num("32 mi", p(3, "trinta", d=-.2), x - 160, y + 120, tam=150, cor=R, circ=p(3, "milhões", d=.1))
q.tag("pessoas com 60+", p(3, "sessenta", d=-.2), x - 160, y + 330, tam=40)
q.traco("casa", p(3, "brasil", d=.1), x - 380, y - 250, 200, lw=3)
q.tag("IBGE · Censo 2022", p(3, "sessenta", d=.1), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "brasil", d=.1), 1, 2, 1.06, dy=100, d=3.6, e="lin")

# 4 virada: robô no asilo japonês, mais cuidadores, não menos
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("robô no *asilo*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("robo_asilo.png", t + .35, x - 200, y - 230, 480, rot=-2, tema=True)
q.imp("cuidadora.png", p(4, "contrataram", d=-.3), x + 220, y - 40, 420, rot=3)
q.num("+28%", p(4, "mais", d=-.1), x - 200, y + 200, tam=130, cor=R, circ=p(4, "menos", d=-.1))
q.tag("cuidadores", p(4, "cuidadores", d=-.1), x - 200, y + 380, tam=40)
q.gif("196_confuso_homem_sem_entender", p(4, "menos", d=-.2), x + 260, y + 330, 260, base="não era pra substituir?")
q.traco("braco_robo", p(4, "japão", d=-.1), x + 400, y - 380, 160, lw=3)
q.tag("Universidade Stanford, 2026 (1 estudo) · MIT Technology Review, 2023", p(4, "menos", d=.1), x, y + 560, tam=22)
q.som(p(4, "mais", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "stanford", d=-.2), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho: a máquina vai fazer quase tudo, menos se importar
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("menos *se importar*", t + .05, x, y - 560, tam=90, tema=True)
q.traco("coracao_chip", t + .35, x - 220, y - 200, 380, lw=3, tema=True)
q.tag("quase tudo ✓", p(5, "tudo", d=-.2), x + 250, y - 260, tam=50)
q.car("SE IMPORTAR", p(5, "importar", d=-.2), x + 230, y - 60, tam=60, rot=-6)
q.traco("bacia_jarro", p(5, "menos", d=-.1), x, y + 280, 300, lw=3)
q.som(p(5, "importar", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA (a câmera do CTA anda sozinha)
tr = p(6, "lavar", d=-.3)
q.revela(tr, "quem vai *lavar os seus pés*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
