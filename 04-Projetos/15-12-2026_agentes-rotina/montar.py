# O DIA QUE SUMIU — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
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


# 0 gancho: dia inteiro e nada do que importava
x, y = q.cel(0, 0)
q.txt("o dia\n*sumiu*", 0, x, y - 500, tam=96, tema=True)
q.traco("dia_sumiu", .2, x - 170, y + 20, 470, lw=3, tema=True)
q.car("NADA FEITO", p(0, "nada", d=-.2), x + 250, y - 250, tam=46, rot=8)
q.gif("013_reacao_moca_decepcionada", p(0, "culpa", d=-.2), x + 250, y + 330, 280, base="e o importante?", tema=True)
seta(p(0, "dorme", d=-.3), [[x + 250, y - 160], [x + 250, y - 40], [x + 250, y + 80]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.cam(0, 0, 0, 1.3, dy=-170, d=.02)
q.cam(.05, 0, 0, 1.0, dy=60, d=2.9, e="lin")
q.cam(3.0, 0, 0, 1.06, dy=120, d=1.2, e="lin")

# 1 cozinhar com telefone tocando
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("telefone\n*tocando*", t + .05, x, y - 500, tam=80, tema=True)
q.traco("panela_telefone", t + .4, x - 160, y + 10, 460, lw=3, tema=True)
q.car("PUXA DE NOVO", p(1, "puxa", d=-.1), x + 250, y - 200, tam=44, rot=-7)
q.gif("027_reacao_casal_entediado", p(1, "panela", d=.2), x + 260, y + 330, 260, base="de novo?", tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "mexe", d=-.2), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 o que é agente: assistente que cuida do chato
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("agente =\n*assistente do chato*", t + .05, x, y - 500, tam=72, tema=True)
q.traco("assistente_pauta", t + .4, x, y - 30, 560, lw=3, tema=True)
q.txt("e-mail", p(2, "lê", d=-.1), x - 255, y + 250, tam=40, tema=True)
q.txt("agenda", p(2, "agenda", d=-.2), x + 5, y + 250, tam=40)
q.txt("*relatório*", p(2, "relatório", d=-.2), x + 265, y + 250, tam=40, tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "agenda", d=-.3), 0, 2, 1.0, dy=100, d=3.0, e="lin")

# 3 dado Microsoft 2025
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *Microsoft* mediu", t + .05, x, y - 520, tam=84, tema=True)
q.traco("pings_2min", t + .4, x - 200, y + 20, 440, lw=3, tema=True)
q.txt("interrompido a cada", p(3, "usa", d=-.3), x + 280, y - 250, tam=40, tema=True)
q.num("2 min", p(3, "dois", d=1.0), x + 280, y - 100, tam=130, cor=R, circ=p(3, "minutos", d=.2))
q.txt("reunião, e-mail, chat", p(3, "reunião", d=-.2), x + 280, y + 110, tam=40, tema=True)
q.car("PESQUISA DE 2025", p(3, "vinte", d=-.1), x - 230, y - 270, tam=44, rot=-8)
q.tag("Microsoft, relatório do trabalho 2025 · 31 mil pessoas", p(3, "mensagem", d=-.2), x, y + 540, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "mediu", d=-.2), 1, 2, 1.06, dx=60, dy=40, d=1.6, e="lin"); q.cam(p(3, "interrompido", d=-.4), 1, 2, 1.0, dy=100, d=3.2, e="lin")

# 4 agente sem treino vira estagiário atrapalhado
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("sem treino =\n*estagiário trapalhão*", t + .05, x, y - 500, tam=66, tema=True)
q.traco("estagiario_trapalhao", t + .4, x - 150, y + 10, 460, lw=3, tema=True)
q.car("2 REUNIÕES", p(4, "reunião", d=-.2), x + 250, y - 170, tam=44, rot=7)
q.gif("037_desenho_cara_de_paisagem", p(4, "piada", d=-.5), x + 260, y + 360, 260, base="foi sem querer", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "reunião", d=-.3), 1, 1, 1.0, dy=100, d=3.0, e="lin")

# 5 250 prontos
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agentes *prontos*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("catalogo_prontos", t + .4, x - 150, y + 10, 440, lw=3, tema=True)
q.num("250", p(5, "duzentos", d=-.15), x + 270, y - 270, tam=160, cor=B, circ=p(5, "cinquenta", d=.4))
q.txt("abrir", p(5, "abrir", d=-.1), x + 270, y - 20, tam=52, tema=True)
q.txt("entender", p(5, "abrir", d=.5), x + 270, y + 110, tam=52)
q.txt("*adaptar*", p(5, "adaptar", d=-.1), x + 270, y + 240, tam=52, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "zero", d=-.3), 1, 0, 1.0, dy=100, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "cria", d=-.2)
q.revela(tr, "recupera as horas\nou *apaga incêndio*?", tam=104)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
W, H = quadro.W, quadro.H
q.C.append(dict(t=round(tr + 1.6, 3), d=2.0, x=W / 2, y=H / 2 - 380, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 3.6, 3), d=2.2, x=W / 2, y=H / 2 + 480, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "link", d=-.2))
