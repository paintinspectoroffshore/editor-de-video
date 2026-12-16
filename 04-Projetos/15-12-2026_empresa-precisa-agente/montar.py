# TODA EMPRESA VAI PRECISAR DE UM AGENTE — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
# Modelo oficial (copiado pelo `padrao01.py novo`). Origem: 04-Projetos/10-12-2026_clever-hans/montar.py.
# Troque textos, palavras-âncora de p(cena, "palavra"), fotos (assets/fotos), memes (memes.py) e receitas 3D (q.obj).
# TRAÇO FINO PADRÃO (12/12/2026, dono): toda cena tem 1+ desenho q.traco(nome, t, x, y, w, lw=3) multicolorido (sem cor=)
# que conta a história da fala; falta o objeto? crie em 01-Ferramentas/27-Remotion/src/quadro/finos_N.ts (helpers finos_base).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Mais longo: aumente células e quadro.H (skill quadro).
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


# 0 gancho (dor)
x, y = q.cel(0, 0)
q.txt("o funcionário\nque *nunca dorme*", 0, x, y - 500, tam=88, tema=True)
q.traco("dorme_vs_robo", .2, x - 160, y + 0, 470, lw=3, tema=True)
q.car("CONCORRENTE", p(0, "concorrente", d=-.2), x + 240, y - 250, tam=46, rot=8)
q.gif("091_robo_real_atlas_olhando", p(0, "contratar", d=-.1), x + 250, y + 330, 280, base="e você?", tema=True)
seta(p(0, "nunca", d=.1), [[x + 250, y - 160], [x + 250, y - 40], [x + 250, y + 80]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 o que é um agente
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("agente não só\nresponde: *executa*", t + .05, x, y - 500, tam=80, tema=True)
q.traco("agente_executa", t + .4, x - 190, y + 10, 460, lw=3, tema=True)
q.txt("atende", p(1, "atende", d=-.1), x + 290, y - 120, tam=54, tema=True)
q.txt("organiza", p(1, "organiza", d=-.1), x + 290, y + 20, tam=54, tema=True)
q.txt("*cobra*", p(1, "cobra", d=-.1), x + 290, y + 160, tam=54, tema=True)
q.gif("067_robo_filme_robos_carregando_caixas", p(1, "executa", d=-.1), x + 250, y + 380, 250, base="trabalhando", tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "atende", d=-.2), 0, 1, 1.0, dy=100, d=3.5, e="lin")

# 2 dor do dono
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o dono que\n*apaga incêndio*", t + .05, x, y - 500, tam=84, tema=True)
q.traco("dono_madrugada", t + .4, x - 190, y + 10, 440, lw=3, tema=True)
q.car("VENDA PERDIDA", p(2, "perde", d=-.2), x + 240, y - 220, tam=46, rot=-8)
q.gif("015_reacao_bico_de_chateada", p(2, "esquecer", d=-.1), x + 260, y + 330, 260, base="respondi só hoje", tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "perde", d=-.3), 0, 2, 1.0, dy=100, d=3.2, e="lin")

# 3 futuro
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("não é moda:\né *futuro*", t + .05, x, y - 500, tam=92, tema=True)
q.traco("predio_robos", t + .4, x - 200, y + 10, 420, lw=3, tema=True)
q.num("2027", p(3, "toda", d=-.2), x + 270, y - 150, tam=130, cor=R, circ=p(3, "empresa", d=.3))
q.car("QUEM ATRASA, CORRE", p(3, "chegar", d=-.1), x + 20, y + 330, tam=40, rot=-5)
q.tag("previsão nossa", p(3, "empresa", d=.2), x + 270, y + 20, tam=30)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "tarde", d=-.4), 1, 2, 1.0, dy=100, d=3.0, e="lin")

# 4 a oferta: 248 agentes
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("X-GO *Agentes*", t + .05, x, y - 540, tam=96, tema=True)
q.traco("equipe_grade", t + .4, x - 130, y - 20, 420, lw=3, tema=True)
q.num("248", p(4, "duzentos", d=-.15), x + 290, y - 300, tam=150, cor=B)
q.txt("atendimento", p(4, "atendimento", d=-.1), x + 270, y + 20, tam=52, tema=True)
q.txt("*vendas*", p(4, "vendas", d=-.1), x + 270, y + 145, tam=52, tema=True)
q.txt("finanças", p(4, "finanças", d=-.1), x + 270, y + 270, tam=52, tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "atendimento", d=-.3), 1, 1, 1.0, dy=100, d=3.0, e="lin")

# 5 na sua máquina
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("na *sua* máquina", t + .05, x, y - 540, tam=96, tema=True)
q.traco("servidor_x_maquina", t + .4, x - 150, y - 10, 440, lw=3, tema=True)
q.car("SEM SERVIDOR ALUGADO", p(5, "servidor", d=-.1), x + 20, y + 250, tam=40, rot=-4)
q.txt("baixa, instala, *opera*", p(5, "instalador", d=-.2), x + 20, y + 400, tam=56, tema=True)
q.tag("xgoos.com.br/agentes", p(5, "operar", d=0), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "instalador", d=-.3), 1, 0, 1.0, dy=100, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "equipe", d=-.2)
q.revela(tr, "sua empresa já tem\n*equipe de agentes*?", tam=110)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "link", d=-.2))
