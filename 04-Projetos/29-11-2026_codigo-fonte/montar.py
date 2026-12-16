# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/29-11-2026_codigo-fonte/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"


def botao(t, x, y, nome, pos, tam=58):
    """controle deslizante: nome, trilho, faixa boa no meio e o botão"""
    q.txt(nome, t, x - 450, y - 78, tam=tam, centro=False, vel=44)
    q.lin(t + .1, [[x - 440, y + 22], [x + 440, y + 20]], lw=9, d=.35)
    q.lin(t + .35, [[x - 60, y + 22], [x + 60, y + 21]], cor="azul", lw=26, d=.2)
    q.add("ima", t + .5, x + pos, y + 20, s=56, cor="#d9321f")


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("o universo tem\n*código-fonte*?", -2, x, y - 575, tam=100)
q.imp("p_nebulosa.jpg", -1, x - 40, y - 45, 680, rot=-2, leg="Nebulosa Carina, telescópio Webb", tl=28, ima="#d9321f")
q.foto("computador", .15, x - 60, y + 410, 450, rot=2)
q.car("universo.exe", p(0, "programar", d=-.2), x + 120, y + 225, tam=74, rot=-6)
q.cam(0, 0, 0, 1.14, dy=-110, rot=-1.2); q.cam(.4, 0, 0, 1.0, d=2.0, dy=-5)
# 1 o pedido
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *pedido*", t + .05, x - 250, y - 560, tam=110, vel=40)
q.imp("p_estrela.jpg", t + .35, x - 310, y - 210, 330, rot=-3, leg="o Sol, NASA/SDO", tl=26)
q.imp("p_terra.jpg", p(1, "planetas"), x + 60, y - 230, 320, rot=2, leg="a Terra, Apollo 8", tl=26)
q.foto("gato", p(1, "seres"), x + 360, y - 190, 290, rot=3)
q.tag("criatura inteligente?", p(1, "inteligentes"), x + 230, y + 30, tam=46)
q.gif("071_robo_comedia_robo_pensando", p(1, "ela"), x - 250, y + 300, 400)
q.balao("poderia fornecer\nmais detalhes?", p(1, "poderia", d=-.1), x + 250, y + 250, tam=56, rabo="8%")
q.txt("projeto complexo", p(1, "projeto"), x + 240, y + 400, tam=66, vel=34)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "ela", d=-.2), 0, 1, 1.0, dy=50, rot=-.6)
# 2 ajuste fino
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("vivemos em\n*regras* exatas", t + .05, x, y - 570, tam=100, vel=36)
q.imp("p_galaxia.jpg", t + .35, x, y - 75, 480, rot=-2, leg="Galáxia de Andrômeda", tl=28)
q.txt("AJUSTE FINO", p(2, "ajuste", d=-.1), x, y + 200, tam=150, cor=R, vel=22)
q.txt("do universo", p(2, "universo"), x, y + 360, tam=92, vel=26)
q.lin(p(2, "universo", d=.3), [[x - 420, y + 480], [x + 420, y + 472]], cor=R, lw=11, d=.3)
q.cam(t, 0, 2, 1.0, dy=-90, rot=-.5); q.cam(p(2, "existe"), 0, 2, 1.0, dy=60, rot=.5)
# 3 painel
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("leis, constantes\ne *início*", t + .05, x, y - 570, tam=96, vel=38)
q.imp("p_mesa.jpg", t + .35, x, y - 120, 690, rot=1.5)
q.txt("dentro de limites", p(3, "limites"), x, y + 85, tam=78, cor=B, vel=30)
for k, (w, s, o) in enumerate((("painel", "gravidade", 0), ("configurações", "força nuclear", 15), ("vários", "constante cosmológica", 12))):
    botao(p(3, w), x, y + 265 + k * 125, s, o, tam=38)
q.tag("analogia, sem escala", p(3, "botões"), x + 290, y + 590, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(3, "imagine"), 1, 2, 1.0, dy=60, rot=-.4)
# 4 gravidade
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*gravidade*", t + .05, x, y - 570, tam=120, vel=30)
q.lin(t + .2, [[x - 440, y - 380], [x + 440, y - 384]], lw=9, d=.3); q.lin(t + .4, [[x - 60, y - 382], [x + 60, y - 382]], cor="azul", lw=26, d=.2)
q.add("ima", t + .4, x + 260, y - 382, s=80, cor="#d9321f")
q.txt("mais forte", p(4, "forte"), x + 250, y - 330, tam=64, cor=R, vel=34)
q.imp("p_estrela.jpg", p(4, "menores"), x - 260, y - 110, 260, rot=-3, leg="estrela pequena", tl=24)
q.txt("menores e\nde vida curta", p(4, "vida"), x + 190, y - 190, tam=84, vel=30)
q.lin(p(4, "bem", d=-.1), [[x - 450, y + 90], [x + 450, y + 86]], cor="cinza", dash=True, lw=5, d=.3)
q.txt("bem mais fraca", p(4, "fraca", d=-.4), x - 200, y + 130, tam=70, cor=B, vel=34)
for k, (w, s) in enumerate((("galáxias", "galáxias"), ("estrelas", "estrelas"), ("planetas", "planetas"))):
    tt = p(4, w, n=2 if w == "estrelas" else 1)
    q.txt(s, tt, x - 170, y + 250 + k * 85, tam=78, vel=40); q.add("xis", tt + .3, x - 400, y + 290 + k * 85, s=56, lw=10, d=.2)
q.foto("astronauta", p(4, "nem"), x + 300, y + 330, 330, rot=8)
q.balao("cadê tudo?", p(4, "formariam", d=-.3), x + 250, y + 170, tam=48, rabo="60%")
q.tag("Enciclopédia de Filosofia de Stanford, 2026", p(4, "planetas"), x - 150, y + 555, tam=30)
q.cam(t, 1, 1, 1.0, dy=-100, rot=-.5); q.cam(p(4, "bem", d=-.2), 1, 1, 1.0, dy=60, rot=.5)
# 5 carbono
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("força *nuclear*", t + .05, x, y - 570, tam=112, vel=34)
q.lin(t + .3, [[x - 440, y - 370], [x + 440, y - 374]], lw=9, d=.3); q.lin(t + .5, [[x - 60, y - 372], [x + 60, y - 372]], cor="azul", lw=26, d=.2)
q.add("ima", t + .5, x - 230, y - 372, s=80, cor="#d9321f")
q.add("caixa", p(5, "carbono", d=-.3), x - 250, y - 250, w=330, h=360, lw=10, hach="#b9b6ae", d=.5)
q.txt("C", p(5, "carbono"), x - 85, y - 220, tam=230, cor=R, vel=10); q.txt("carbono, 6", p(5, "carbono", d=.2), x - 85, y + 10, tam=60)
q.imp("p_leao.jpg", t + .6, x + 290, y - 70, 310, rot=4, leg="feito de carbono", tl=26)
q.gif("022_reacao_piscando_sem_entender", p(5, "nossa", d=-.2), x - 200, y + 350, 430)
q.car("SEM VOCÊ", p(5, "prejudicada", d=-.1), x + 205, y + 420, tam=82, rot=-6)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5); q.cam(p(5, "existência"), 1, 0, 1.0, dy=50, rot=-.5)
# 6-7 vácuo e imposto
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("energia do *vácuo*", t + .05, x, y - 570, tam=108, vel=34)
q.imp("p_wiki.jpg", t + .35, x - 150, y - 225, 600, rot=-1.5, leg="Wikipédia em português: Constante cosmológica", tl=24)
q.tag("teoria", p(6, "teoria"), x + 385, y - 370, tam=50, rot=3); q.tag("observado", p(6, "observado"), x + 355, y - 60, tam=42, rot=-3)
q.add("cota", p(6, "errar"), x + 385, y - 310, x2=x + 385, y2=y - 115, d=.4)
q.txt("10^120", p(6, "fator", d=-.2), x - 200, y + 70, tam=160, cor=R, vel=14)
q.txt("mais de *120*\nordens de\nmagnitude", p(6, "ordens"), x + 310, y + 60, tam=56, vel=40)
q.tag("Stanford: de 10^50 a 10^123, conforme o cálculo", p(6, "cálculo"), x - 150, y + 270, tam=26)
q.foto("calculadora", q.ini[7] + .05, x - 350, y + 450, 160, rot=-6)
q.gif("001_reacao_rapaz_cara_de_choro", p(7, "reclamando"), x + 300, y + 420, 380)
q.txt("1 casa\n*decimal*", p(7, "casa"), x - 80, y + 320, tam=90, vel=24); q.tag("IRPF", p(7, "imposto"), x - 60, y + 545, tam=36, rot=-3)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5); q.cam(p(6, "ordens", d=-.2), 2, 0, 1.0, dy=20, rot=.5); q.cam(q.ini[7] - .1, 2, 0, 1.0, dy=70, rot=-.4)
# 8 Lloyd
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("Seth Lloyd, *MIT*", t + .05, x - 60, y - 570, tam=104, vel=36)
q.tag("2002", p(8, "2002"), x + 330, y - 420, tam=60, rot=4)
q.add("caixa", t + .3, x - 450, y - 400, w=820, h=330, lw=8, d=.5)
q.txt("*capacidade computacional*\ndo universo", t + .5, x - 40, y - 375, tam=62, vel=46)
q.txt("artigo na revista da Sociedade\nAmericana de Física", t + 1.2, x - 40, y - 205, tam=44, vel=50)
q.txt("no máximo *10^120*\noperações", p(8, "máximo", d=.1), x, y - 40, tam=98, vel=30)
q.foto("computador", p(8, "isso"), x - 265, y + 385, 380, rot=-3)
q.add("xis", p(8, "computador", d=.1), x - 265, y + 385, s=210, lw=18, d=.35)
q.txt("não prova\nsimulação", p(8, "significa"), x + 255, y + 210, tam=80, cor=R, vel=30)
q.txt("mas dá para\n*estudar* assim", p(8, "estudar", d=-.3), x + 255, y + 420, tam=68, vel=30)
q.cam(t, 2, 1, 1.0, dy=-90, rot=.5); q.cam(p(8, "isso", d=-.2), 2, 1, 1.0, dy=60, rot=-.5)
# 9 por quê
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("*por quê?*", t + .05, x - 170, y - 570, tam=140, vel=26)
q.gif("080_robo_ia_robozinho_curioso", t + .35, x + 290, y - 230, 380)
q.imp("p_botoes.jpg", t + .5, x - 270, y - 220, 420, rot=-3, leg="quem ajustou?", tl=28)
for k, (w, s) in enumerate((("sorte", "sorte?"), ("múltiplos", "múltiplos universos?"), ("leis", "leis mais profundas?"), ("projeto", "projeto intencional?"))):
    yy = y + 20 + k * 125
    q.add("caixa", p(9, w), x - 450, yy, w=70, h=70, lw=7, d=.2); q.txt(s, p(9, w), x - 340, yy - 12, tam=72, centro=False, vel=40, cor=(G, B, G, R)[k])
q.tag("hipóteses da Enciclopédia de Stanford", p(9, "intencional"), x + 150, y + 555, tam=30)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(9, "sorte", d=-.2), 2, 2, 1.0, dy=50, rot=.5)
# 10 Logos
x, y = q.cel(3, 2); t = q.ini[10]
q.txt("João 1:3", t + .05, x - 200, y - 570, tam=124, cor=B, vel=28)
q.foto("biblia", t + .35, x, y - 225, 660, rot=-2)
q.txt("todas as coisas,\npelo *Verbo*", p(10, "todas"), x, y - 30, tam=92, vel=34)
q.txt("LOGOS", p(10, "logos", d=-.1), x - 170, y + 190, tam=200, cor=R, vel=14)
q.tag("palavra", p(10, "palavra"), x + 330, y + 235, tam=62, rot=3); q.tag("razão", p(10, "razão"), x + 330, y + 350, tam=62, rot=-3)
q.txt("é comparação,\nnão programação", p(10, "programação", d=-.5), x, y + 430, tam=76, vel=36)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5); q.cam(p(10, "grego", d=-.2), 3, 2, 1.0, dy=60, rot=-.5)
# 11 mundos virtuais
x, y = q.cel(3, 1); t = q.ini[11]
q.txt("nós *criamos* mundos", t + .05, x, y - 570, tam=92, vel=40)
q.foto("computador", t + .35, x - 190, y - 200, 540, rot=-2)
q.foto("robo1", p(11, "inteligências"), x + 320, y - 210, 260, rot=5)
q.txt("sem saber de onde vêm\nas regras do *nosso*", p(11, "tentamos"), x, y + 120, tam=84, vel=36)
q.imp("p_nebulosa.jpg", p(11, "origem"), x - 60, y + 455, 320, rot=2)
q.txt("?", p(11, "regras"), x + 330, y + 290, tam=280, cor=R, vel=8)
q.cam(t, 3, 1, 1.0, dy=-90, rot=-.5); q.cam(p(11, "enquanto"), 3, 1, 1.0, dy=60, rot=.5)
# 12 pergunta
x, y = q.cel(3, 0); t = q.ini[12]
q.txt("programador\ncósmico?", t + .05, x - 160, y - 570, tam=104, vel=36)
q.car("NÃO PROVADO", p(12, "demonstrar", d=-.1), x + 60, y - 270, tam=84, rot=-6)
q.foto("astronauta", t + .35, x - 330, y - 130, 330, rot=-8)
q.imp("p_galaxia.jpg", t + .6, x + 240, y - 30, 420, rot=3)
q.txt("descobrindo *leis*", p(12, "descobrindo"), x, y + 190, tam=100, cor=B, vel=30)
q.txt("ou lendo uma\n*linguagem*?", p(12, "aprendendo"), x, y + 330, tam=124, vel=24)
q.cam(t, 3, 0, 1.0, dy=-90, rot=.5); q.cam(p(12, "fica", d=-.2), 3, 0, 1.0, dy=60, rot=-.5)
# 13 revelação + CTA
q.revela(q.ini[13] - .1, "*leis* ou *linguagem*?", tam=270)
q.salvar(cta=p(13, "segue", d=-.1))
