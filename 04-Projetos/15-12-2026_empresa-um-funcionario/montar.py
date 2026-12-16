# A empresa de um funcionário só — PADRÃO 01 (15/12/2026).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def cena(i, r, c, titulo, tam=96):
    x, y = q.cel(r, c)
    q.txt(titulo, q.ini[i] + .05, x, y - 560, tam=tam, tema=True)
    return x, y, q.ini[i]


def camera(i, r, c, palavra):
    q.cam(q.ini[i], r, c, 1.0, dy=-90)
    q.cam(p(i, palavra, d=-.2), r, c, 1.06, dy=90, d=4.0, e="lin")


# 0 gancho
x, y = q.cel(0, 0)
q.txt("empresa de *1 bilhão*\ncom 1 funcionário", 0, x, y - 575, tam=84, tema=True)
q.traco("chapeus_empilhados", .15, x - 250, y - 90, 480, lw=4, tema=True)
q.gif("226_trabalho_cachorro_deitado_com_notebook", .5, x + 260, y - 160, 400, base="o RH", tema=True)
q.car("É VOCÊ", p(0, "chefe", d=-.15), x + 270, y + 180, tam=66, rot=8)
q.num("1", p(0, "só", d=-.15), x, y + 330, tam=160, cor=R, circ=p(0, "só", d=.2))
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 a aposta
x, y, t = cena(1, 0, 1, "a *aposta*")
q.imp("p_exame.jpg", t + .35, x, y - 330, 960, rot=-1.5, tema=True)
q.tag("Exame · outubro de 2026", t + .8, x, y - 170, tam=26)
q.traco("aposta_fichas", t + .6, x - 270, y + 90, 360, lw=3, tema=True)
q.num("2026", p(1, "apostou", d=.3), x + 230, y + 20, tam=150, cor=B, circ=p(1, "apostou", d=.7))
q.txt("70 a 80% de chance", p(1, "chance", d=-.4), x + 200, y + 260, tam=58, cor=R)
q.car("FALTAM 16 DIAS", p(1, "Faltam", d=-.1), x, y + 440, tam=62, rot=-5)
camera(1, 0, 1, "chance")

# 2 departamentos
x, y, t = cena(2, 0, 2, "você *decide*")
q.traco("organograma_um", t + .35, x, y - 130, 560, lw=4, tema=True)
q.tag("atende", p(2, "atende", d=-.1), x - 340, y + 210, tam=44)
q.tag("vende", p(2, "vende", d=-.1), x, y + 210, tam=44)
q.tag("faz as contas", p(2, "contas", d=-.4), x + 320, y + 210, tam=44)
q.gif("072_robo_comedia_robo_na_reuniao", p(2, "departamento", d=-.1), x, y + 420, 340, base="reunião de equipe", tema=True)
camera(2, 0, 2, "atende")

# 3 chatbot x agente
x, y, t = cena(3, 1, 2, "chatbot *fala*, agente *faz*", 72)
q.traco("receita_panela", t + .35, x, y - 130, 540, lw=4, tema=True)
q.tag("chatbot", t + .8, x - 270, y + 145, tam=40)
q.tag("agente", p(3, "Agente", d=-.1), x + 250, y + 145, tam=40)
q.txt("1. recebe a *meta*", p(3, "meta", d=-.2), x, y + 250, tam=56)
q.txt("2. usa *ferramentas*", p(3, "ferramentas", d=-.3), x, y + 375, tam=56)
q.txt("3. *confere* o resultado", p(3, "confere", d=-.2), x, y + 500, tam=56)
q.tag("OpenAI · Anthropic", p(3, "confere", d=.2), x, y + 145, tam=22)
camera(3, 1, 2, "cozinha")

# 4 a vaga
x, y, t = cena(4, 1, 1, "escreva a *vaga*")
q.traco("cracha_vaga", t + .3, x - 270, y - 100, 440, lw=4, tema=True)
q.txt("*cargo*", p(4, "cargo", d=-.15), x + 200, y - 260, tam=80)
q.txt("*objetivo*", p(4, "objetivo", d=-.15), x + 200, y - 100, tam=80)
q.txt("*regras*", p(4, "regras", d=-.15), x + 200, y + 60, tam=80)
q.txt('ex.: "responda o cliente\nem até 5 minutos"', p(4, "objetivo", d=.2), x, y + 330, tam=60, cor=B)
camera(4, 1, 1, "objetivo")

# 5 ferramentas e memória
x, y, t = cena(5, 1, 0, "dê *ferramentas*")
q.traco("cinto_ferramentas", t + .3, x, y - 130, 540, lw=4, tema=True)
q.tag("e-mail", p(5, "email", d=-.1), x - 290, y + 180, tam=40)
q.tag("planilha", p(5, "planilha", d=-.1), x, y + 180, tam=40)
q.tag("agenda", p(5, "agenda", d=-.1), x + 290, y + 180, tam=40)
q.txt("+ *memória*", p(5, "memória", d=-.3), x, y + 340, tam=100)
camera(5, 1, 0, "planilha")

# 6 limite
x, y, t = cena(6, 2, 0, "ponha *limite*")
q.traco("cancela_ok", t + .3, x, y - 140, 500, lw=4, tema=True)
q.car("GASTAR", p(6, "gastar", d=-.15), x - 320, y + 230, tam=52, rot=-7)
q.car("APAGAR", p(6, "apagar", d=-.15), x, y + 260, tam=52, rot=4)
q.car("ASSINAR", p(6, "assinar", d=-.15), x + 320, y + 230, tam=52, rot=-4)
q.txt("só com o seu *ok*", p(6, "ok", d=-.3), x, y + 420, tam=76)
camera(6, 2, 0, "gastar")

# 7 qualidades e defeito
x, y, t = cena(7, 2, 1, "o *currículo* dele")
q.traco("turno_madrugada", t + .3, x - 260, y - 190, 440, lw=4, tema=True)
q.gif("225_trabalho_homem_digitando_furioso", p(7, "dorme", d=-.2), x + 260, y - 200, 420, base="3h da manhã", tema=True)
q.txt("✔ não dorme", p(7, "dorme", d=-.1), x, y + 50, tam=66, cor=B)
q.txt("✔ não reclama", p(7, "reclama", d=-.2), x, y + 190, tam=66, cor=B)
q.txt("✔ repete mil vezes", p(7, "repete", d=-.1), x, y + 330, tam=66, cor=B)
q.txt("✘ *erra confiante*", p(7, "Defeito", d=-.1), x - 130, y + 470, tam=72)
q.gif("187_rindo_gato_apontando_e_rindo", p(7, "confiança", d=-.3), x + 380, y + 500, 210, tema=True)
camera(7, 2, 1, "reclama")

# 8 Medvi
x, y, t = cena(8, 2, 2, "já tem quem *tentou*", 84)
q.imp("p_neofeed.jpg", t + .35, x, y - 340, 960, rot=1.5, tema=True)
q.tag("NeoFeed · outubro de 2026", t + .8, x, y - 190, tam=26)
q.num("US$ 401 mi", p(8, "milhões", d=-.7), x - 120, y + 20, tam=120, cor=B)
q.txt("em vendas em 2025 · 2 pessoas", p(8, "milhões", d=.1), x, y + 150, tam=50)
q.traco("carta_alerta", p(8, "alerta", d=-.3), x - 230, y + 370, 340, lw=3, tema=True)
q.gif("121_engracado_gato_chorando_no_computador", p(8, "alerta", d=.1), x + 250, y + 370, 320, base="alerta da FDA", tema=True)
q.tag("FDA · fevereiro de 2026 · propaganda enganosa", p(8, "saúde", d=-.1), x, y + 560, tam=26)
camera(8, 2, 2, "milhões")

# 9 conclusão (revela) + 10 CTA
tr = p(9, "Empresa", d=-.2)
q.revela(tr, "quem você\n*contrata* primeiro?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
x, y = q.cel(1, 1)
q.salvar(cta=p(10, "segue", d=-.1))
