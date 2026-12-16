# O CLIENTE QUE ESFRIOU — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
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


# 0 gancho: zap chamando e dono no banho
x, y = q.cel(0, 0)
q.txt("alguém\n*chamou*", 0, x, y - 500, tam=88, tema=True)
q.traco("zap_chuveiro", .2, x - 170, y + 20, 470, lw=3, tema=True)
q.car("NO BANHO", p(0, "banho", d=-.2), x + 250, y - 250, tam=46, rot=8)
q.gif("031_reacao_rapaz_neon_parado", p(0, "vizinho", d=-.2), x + 250, y + 330, 280, base="e aí?", tema=True)
seta(p(0, "comprando", d=.1), [[x + 250, y - 160], [x + 250, y - 40], [x + 250, y + 80]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.cam(0, 0, 0, 1.3, dy=-170, d=.02)
q.cam(.05, 0, 0, 1.0, dy=60, d=2.9, e="lin")
q.cam(3.0, 0, 0, 1.06, dy=120, d=1.2, e="lin")

# 1 loja sem ninguém no balcão
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("balcão\n*vazio*", t + .05, x, y - 500, tam=80, tema=True)
q.traco("balcao_vazio", t + .4, x - 160, y + 10, 460, lw=3, tema=True)
q.car("MEIA VOLTA", p(1, "meia", d=-.1), x + 250, y - 200, tam=44, rot=-7)
q.gif("142_medo_sapo_roendo_unhas", p(1, "espera", d=.2), x + 260, y + 330, 260, base="1 minutinho", tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "minutinho", d=-.2), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 o que é agente: funcionário no balcão
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("agente =\n*funcionário no balcão*", t + .05, x, y - 500, tam=72, tema=True)
q.traco("agente_balcao", t + .4, x, y - 30, 560, lw=3, tema=True)
q.txt("responde", p(2, "responde", d=-.2), x - 255, y + 250, tam=40, tema=True)
q.txt("pergunta", p(2, "pergunta", d=-.1), x + 5, y + 250, tam=40)
q.txt("*marca*", p(2, "marca", d=-.2), x + 265, y + 250, tam=40, tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "pergunta", d=-.3), 0, 2, 1.0, dy=100, d=3.0, e="lin")

# 3 dado Ramper
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *Ramper* ouviu", t + .05, x, y - 520, tam=88, tema=True)
q.traco("doze_de_cem", t + .4, x - 200, y + 20, 440, lw=3, tema=True)
q.txt("empresas brasileiras", p(3, "brasileiras", d=-.5), x + 280, y - 270, tam=40, tema=True)
q.num("1.900", p(3, "novecentas", d=-.3), x + 280, y - 130, tam=120, cor=B, circ=p(3, "empresas", d=-.1))
q.txt("respondem em até 10 min", p(3, "respondem", d=-.3), x + 280, y + 70, tam=40, tema=True)
q.num("12%", p(3, "doze", d=-.1), x + 280, y + 225, tam=130, cor=R, circ=p(3, "cento", d=.5))
q.car("PESQUISA DE 2022", p(3, "dois", d=-.1), x - 230, y - 270, tam=44, rot=-8)
q.tag("Ramper, 2022 · 1.900 empresas brasileiras", p(3, "cento", d=.1), x, y + 540, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "ouviu", d=-.2), 1, 2, 1.06, dx=60, dy=40, d=1.6, e="lin"); q.cam(p(3, "doze", d=-.4), 1, 2, 1.0, dy=100, d=3.2, e="lin")

# 4 agente solto promete desconto
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("agente solto\n*fala demais*", t + .05, x, y - 500, tam=78, tema=True)
q.traco("desconto_solto", t + .4, x - 150, y + 10, 460, lw=3, tema=True)
q.car("DESCONTO FALSO", p(4, "desconto", d=-.2), x + 250, y - 170, tam=44, rot=7)
q.gif("146_susto_homem_apavorado_gesticulando", p(4, "cobrar", d=-.5), x + 260, y + 360, 260, base="eu prometi isso?!", tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "ensinar", d=-.3), 1, 1, 1.0, dy=100, d=3.0, e="lin")

# 5 250 prontos
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agentes *prontos*", t + .05, x, y - 540, tam=92, tema=True)
q.traco("gaveta_robos", t + .4, x - 150, y + 10, 440, lw=3, tema=True)
q.num("250", p(5, "duzentos", d=-.15), x + 270, y - 270, tam=160, cor=B, circ=p(5, "cinquenta", d=.4))
q.txt("abrir", p(5, "abrir", d=-.1), x + 270, y - 20, tam=52, tema=True)
q.txt("entender", p(5, "abrir", d=.5), x + 270, y + 110, tam=52)
q.txt("*adaptar*", p(5, "adaptar", d=-.1), x + 270, y + 240, tam=52, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "zero", d=-.3), 1, 0, 1.0, dy=100, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "cria", d=-.2)
q.revela(tr, "atende em segundos\nou *deixa no vácuo*?", tam=104)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
W, H = quadro.W, quadro.H
q.C.append(dict(t=round(tr + 1.6, 3), d=2.0, x=W / 2, y=H / 2 - 380, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 3.6, 3), d=2.2, x=W / 2, y=H / 2 + 480, z=round(q.z_rev * 1.32, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "link", d=-.2))
