# 09/12/2026: padrão 01 novo (chega_seta=True) · maximizador de clipes de papel.
# Rode da raiz:  python 04-Projetos/09-12-2026_clipes-papel/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5500  # 4 linhas × 3 colunas (margem embaixo)
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_DANCA, M_RAIVA, M_PAINEL = "103_robo_danca_atlas_dancando_branco", "129_raiva_rosto_rabiscado_furioso", "059_robo_filme_robo_no_painel"
M_EQUIL = "097_robo_real_robo_testando_equilibrio"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("o clipe que\n*destrói* o mundo", 0, x, y - 520, tam=84, tema=True)
q.foto("clipe", .3, x - 230, y + 90, 380, rot=-4, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.foto("terra", p(0, "mundo", d=-.3), x + 260, y - 130, 300, rot=3, tema=True)
q.add("xis", p(0, "acabar", d=.2), x + 260, y - 130, s=220, d=.7)
q.car("SÓ OBEDECER", p(0, "obedece", d=-.1), x - 230, y + 330, tam=54, rot=-6)
q.txt("culpado:\num *clipe*", p(0, "culpado", d=-.1), x + 260, y + 170, tam=56)
q.gif(M_PAINEL, p(0, "papel", d=-.5), x + 250, y + 400, 280, base="só obedeço!", tema=True)
seta(p(0, "culpado", d=.4), [[x + 150, y + 230], [x + 50, y + 320], [x - 10, y + 380]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "culpado"), E + "hit.wav", .14, dur=.5)

# 1 Bostrom
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Nick *Bostrom*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("bostrom", t + .5, x - 250, y - 200, 380, rot=-2, tema=True)
q.num("2003", p(1, "2003", d=-.15), x + 260, y - 280, tam=110, cor=B)
q.add("elipse", p(1, "2003", d=.2), x + 260, y - 240, rx=200, ry=85, cor=R, lw=5, d=.8)
q.car("EXPERIMENTO MENTAL", p(1, "experimento", d=-.1), x + 160, y + 120, tam=44, rot=-5)
q.txt("nunca *aconteceu*", p(1, "nunca", d=-.1), x - 120, y + 300, tam=64)
q.traco("cerebro", p(1, "filósofo", d=-.2), x + 300, y + 400, 120, lw=3)
q.tag("Bostrom, \"Questões éticas em IA avançada\" (2003)", p(1, "Bostrom", d=.3), x, y + 560, tam=24)
q.som(p(1, "experimento", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.6, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 fábrica e missão
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("fábrica de *clipes*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("fabrica", t + .5, x - 220, y - 170, 430, rot=2, tema=True)
q.traco("engrenagem", p(2, "inteligência", d=-.1), x + 290, y - 330, 150, lw=3)
q.txt("*uma* missão", p(2, "missão", d=-.2), x + 270, y - 120, tam=60)
q.num("máximo de clipes", p(2, "máximo", d=-.1), x - 30, y + 250, tam=62, cor=R)
q.add("elipse", p(2, "máximo", d=.25), x - 30, y + 270, rx=380, ry=80, cor=R, lw=5, d=.9)
q.foto("clipe", p(2, "clipes", d=.1), x + 330, y + 470, 170, rot=8)
q.som(p(2, "missão", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "máximo", d=-.3), 0, 2, 1.0, dy=90, d=1.6, e="lin")

# 3 começo é lindo
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("no começo, *lindo*", t + .05, x, y - 560, tam=88, tema=True)
q.gif(M_DANCA, t + .5, x - 230, y - 180, 340, base="produção disparou!", tema=True)
q.traco("grafico", p(3, "custo", d=-.4), x + 270, y - 190, 260, lw=3)
q.txt("custo *baixa*", p(3, "baixa", d=-.2), x + 270, y + 60, tam=56)
q.txt("clipes *sobem*", p(3, "dispara", d=-.3), x - 230, y + 240, tam=60)
q.add("elipse", p(3, "dispara", d=.1), x - 230, y + 255, rx=260, ry=75, cor=B, lw=5, d=.8)
q.ok(p(3, "organiza", d=.1), x + 270, y + 270)
seta(p(3, "baixa", d=.3), [[x + 200, y + 110], [x + 80, y + 190], [x - 30, y + 240]], cor=B)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "dispara", d=-.4), 1, 2, 1.0, dy=90, d=1.6, e="lin")

# 4 ninguém disse quando parar
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("quando *parar*?", t + .05, x, y - 560, tam=100, tema=True)
q.foto("pilha_clipes", t + .5, x - 230, y - 180, 440, rot=-2, tema=True)
q.txt("o que não vira\nclipe é *lixo*", p(4, "desperdício", d=-.3), x + 270, y - 260, tam=54)
q.txt("metal", p(4, "metal", d=-.1), x + 270, y - 60, tam=56, cor=B)
q.txt("energia", p(4, "energia", d=-.1), x + 270, y + 70, tam=56, cor=B)
q.txt("e até *a gente*", p(4, "gente", d=-.4), x + 200, y + 220, tam=62)
q.add("elipse", p(4, "gente", d=.1), x + 200, y + 245, rx=270, ry=80, cor=R, lw=5, d=.9)
q.add("xis", p(4, "parar", d=.1), x - 230, y - 180, s=200, d=.7)
q.som(p(4, "gente", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "metal", d=-.4), 1, 1, 1.0, dy=90, d=1.6, e="lin")

# 5 desligar
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("não deixa *desligar*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("botao", t + .5, x - 250, y - 180, 340, rot=-3, tema=True)
q.add("xis", p(5, "resiste", d=-.1), x - 250, y - 180, s=200, d=.7)
q.txt("desligada =\n*menos* clipes", p(5, "desligada", d=-.2), x + 270, y - 200, tam=54)
q.gif(M_RAIVA, p(5, "odeia", d=-.4), x + 260, y + 150, 280, tema=True)
q.car("AO PÉ DA LETRA", p(5, "letra", d=-.4), x - 220, y + 270, tam=50, rot=-5)
q.txt("não odeia ninguém", p(5, "odeia", d=-.1), x - 40, y + 440, tam=52, cor=B)
seta(p(5, "resiste", d=.3), [[x - 100, y - 20], [x + 20, y + 80], [x + 110, y + 130]])
q.car("RESISTE!", p(5, "faz", d=-.1), x + 200, y + 400, tam=50, rot=-5)
q.som(p(5, "resiste", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "odeia", d=-.4), 1, 0, 1.0, dy=90, d=1.6, e="lin")

# 6 barco
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o barco que *girava*", t + .05, x, y - 560, tam=88, tema=True)
q.foto("barco", t + .5, x - 250, y - 190, 400, rot=2, tema=True)
q.num("2016", p(6, "2016", d=-.15), x + 270, y - 300, tam=100, cor=B)
q.txt("pontos *>* corrida", p(6, "ganhar", d=-.1), x + 270, y - 120, tam=54)
q.traco("relogio", p(6, "terminar", d=-.2), x + 270, y + 70, 140, lw=3)
q.add("xis", p(6, "terminar", d=.2), x + 270, y + 70, s=150, d=.7)
q.txt("círculos\ne *círculos*", p(6, "círculos", d=-.2), x - 230, y + 260, tam=62)
q.add("elipse", p(6, "alvos", d=.1), x - 230, y + 290, rx=250, ry=100, cor=R, lw=5, d=.9)
q.tag("OpenAI · jogo CoastRunners · 2016", p(6, "OpenAI", d=.3), x, y + 560, tam=26)
q.car("PONTOS!", p(6, "batendo", d=-.2), x + 120, y + 400, tam=54, rot=6)
q.som(p(6, "círculos", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "círculos", d=-.4), 2, 0, 1.0, dy=90, d=1.6, e="lin")

# 7 alinhamento
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("problema de\n*alinhamento*", t + .05, x, y - 530, tam=84, tema=True)
q.traco("cerebro", t + .5, x - 260, y - 190, 260, lw=3)
q.txt("o que você\n*disse*", p(7, "disse", d=-.2), x + 270, y - 260, tam=58)
q.txt("vs", p(7, "quis", d=-.7), x + 270, y - 50, tam=60, cor=R)
q.txt("o que você\n*quis*", p(7, "quis", d=-.2), x + 270, y + 170, tam=58, cor=B)
q.car("NÃO É MALDADE", p(7, "malvada", d=-.1), x - 230, y + 230, tam=48, rot=-5)
q.add("elipse", p(7, "quis", d=.2), x + 270, y + 230, rx=230, ry=100, cor=R, lw=5, d=.9)
q.tag("DeepMind, \"specification gaming\" (2020)", p(7, "alinhamento", d=.3), x, y + 560, tam=24)
seta(p(7, "entende", d=.1), [[x - 140, y - 90], [x - 20, y - 150], [x + 80, y - 220]], cor=B)
q.som(p(7, "alinhamento", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "disse", d=-.4), 2, 1, 1.0, dy=90, d=1.6, e="lin")

# 8 gênio da lâmpada
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("o gênio da *lâmpada*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("lampada_genio", t + .5, x - 230, y - 100, 290, rot=-3, tema=True)
q.car("DESEJO À LETRA", p(8, "desejo", d=-.2), x + 250, y - 200, tam=40, rot=6)
q.txt("e sempre\n*dá errado*", p(8, "errado", d=-.3), x + 260, y + 10, tam=58)
q.add("elipse", p(8, "errado", d=.1), x + 260, y + 40, rx=240, ry=100, cor=R, lw=5, d=.9)
q.txt("você *já ouviu*\nessa", p(8, "ouviu", d=-.2), x - 230, y + 250, tam=54)
q.traco("lampada", p(8, "lâmpada", d=-.1), x - 230, y + 450, 130, lw=3)
q.som(p(8, "desejo", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "desejo", d=-.4), 2, 2, 1.0, dy=90, d=1.6, e="lin")

# 9 Midas
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("rei *Midas*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("midas", t + .5, x - 250, y - 120, 340, rot=-2, tema=True)
q.txt("tudo que tocava\nvirava *ouro*", p(9, "tocasse", d=-.2), x + 270, y - 260, tam=48)
q.foto("pao", p(9, "comida", d=-.5), x + 260, y + 60, 260, rot=4, tema=True)
q.txt("a comida\ntambém", p(9, "comida", d=.1), x - 230, y + 250, tam=54)
q.add("elipse", p(9, "também", d=-.1), x + 260, y + 60, rx=200, ry=200, cor=R, lw=5, d=.8)
q.car("CUMPRIU O PEDIDO", p(9, "rico", d=-.1), x - 150, y + 440, tam=46, rot=-4)
q.som(p(9, "ouro", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "comida", d=-.4), 3, 2, 1.0, dy=90, d=1.6, e="lin")

# 10 com gente é igual
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("com gente é *igual*", t + .05, x, y - 560, tam=88, tema=True)
q.foto("chefe", t + .5, x - 250, y - 170, 400, rot=2, tema=True)
q.txt("\"quero mais\n*vendas*\"", p(10, "vendas", d=-.3), x + 270, y - 270, tam=58)
q.txt("sem dizer *como*", p(10, "como", d=-.2), x + 270, y - 60, tam=50, cor=B)
q.gif(M_PAINEL, p(10, "pior", d=-.4), x + 260, y + 190, 280, base="pedido cumprido", tema=True)
q.txt("do *pior* jeito", p(10, "pior", d=-.1), x - 230, y + 270, tam=58)
q.add("elipse", p(10, "pior", d=.2), x - 230, y + 295, rx=250, ry=75, cor=R, lw=5, d=.8)
seta(p(10, "cumpre", d=.1), [[x - 100, y + 150], [x + 10, y + 200], [x + 100, y + 230]])
q.car("CUMPRIDO!", p(10, "cumpre", d=.3), x + 150, y + 400, tam=50, rot=5)
q.som(p(10, "vendas", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 3, 1, 1.0, dy=-90); q.cam(p(10, "pior", d=-.4), 3, 1, 1.0, dy=90, d=1.6, e="lin")

# 11 conclusão = revela
tr = p(11, "quero", d=-.5)
q.revela(tr, "peça o que *quer*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(12, "segue", d=-.1))
