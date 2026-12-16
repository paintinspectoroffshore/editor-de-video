# Padrão 01 (DNA do vídeo 01) · A sala chinesa (Searle x teste de Turing).
# Rode da raiz:  python 04-Projetos/09-12-2026_sala-chinesa/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_ROBO, M_DUVIDA, M_SEINAO, M_VOCE = "076_robo_comedia_entao_sou_um_robo", "009_reacao_loira_analisando", "029_reacao_homem_desconfiado", "049_robo_filme_eu_robo_voce_consegue"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("não sabe *chinês*", 0, x, y - 575, tam=96, tema=True)
q.foto("chines", .3, x - 100, y - 60, 560, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.balao("como assim?", .45, x + 290, y - 320)
q.car("SALA TRANCADA", .7, x + 230, y + 170, tam=46, rot=8)
seta(p(0, "inteligência", d=-.3), [[x + 100, y + 270], [x - 50, y + 310], [x - 170, y + 340]])
q.txt("a IA entende\no que *diz*?", p(0, "inteligência", d=-.2), x + 20, y + 400, tam=50)
q.car("SEM PISTA", 4.3, x + 330, y + 20, tam=36, rot=7)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "nada"), E + "hit.wav", .14, dur=.5)

# 1 Turing 1950
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o teste de *Turing*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("turing", t + .35, x - 260, y - 120, 230, rot=-3, tema=True)
q.num("1950", p(1, "1950", d=-.2), x + 250, y - 300, tam=120, cor=R)
q.add("elipse", p(1, "1950", d=.1), x + 250, y - 250, rx=190, ry=90, cor=R, lw=5, d=.4)
q.add("cartao", p(1, "texto", d=-.2), x + 20, y + 130, w=460, pad=26, tam=36, titulo="CONVERSA POR TEXTO", ct=R, rot=-2,
      linhas=["uma pessoa", "uma máquina"])
seta(p(1, "passou", d=-.3), [[x - 160, y + 300], [x - 60, y + 340], [x + 60, y + 340]], cor=B, lw=3)
q.txt("não sabe quem é quem?\n*passou*", p(1, "passou", d=-.1), x + 20, y + 405, tam=40)
q.tag("Alan Turing, \"Computing Machinery and Intelligence\", Mind, 1950", p(1, "Turing"), x, y + 560, tam=24)
q.car("EMPATE?", 11.2, x + 300, y + 460, tam=36, rot=-6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 Searle 1980 sala trancada
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *sala* trancada", t + .05, x, y - 560, tam=100, tema=True)
q.foto("searle", t + .35, x - 250, y - 170, 330, rot=-3, tema=True)
q.num("1980", p(2, "1980", d=-.2), x + 260, y - 340, tam=110, cor=R)
q.txt("John *Searle*", p(2, "Searle", d=-.1), x + 260, y - 150, tam=48)
q.traco("cadeado", p(2, "trancada", d=-.3), x + 250, y + 70, 220, lw=3)
q.txt("ele *não sabe*\nchinês", p(2, "chinês", d=-.5), x - 150, y + 250, tam=54)
q.car("SÓ ELE DENTRO", p(2, "dentro", d=-.1), x + 40, y + 440, tam=40, rot=-5)
q.car("TRANCADA", 17.0, x - 330, y + 400, tam=36, rot=-7)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "dentro", d=-.6), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 fresta, símbolos, livro de regras
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o livro de *regras*", t + .05, x, y - 560, tam=92, tema=True)
q.traco("caderno", t + .35, x - 180, y - 160, 380, lw=3, tema=True)
q.txt("符 号 *字*", p(3, "símbolos", d=-.2), x + 270, y - 330, tam=70, cor=R)
q.txt("entra *papel*", p(3, "fresta", d=-.1), x + 250, y - 165, tam=44)
seta(p(3, "regras", d=-.3), [[x + 220, y - 140], [x + 120, y - 80], [x + 30, y - 20]])
q.add("cartao", p(3, "devolva", d=-.4), x + 20, y + 200, w=480, pad=26, tam=36, titulo="SE VIER ISTO", ct=R, rot=2,
      linhas=["devolva aquilo", "sem saber o porquê"])
q.car("OBEDECE", 23.5, x - 300, y + 470, tam=36, rot=6)
q.som(p(3, "fresta", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "devolva", d=-.7), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 resposta pela fresta, chinês acha que é fluente
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o chinês *jura*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("conversa", t + .35, x - 100, y - 180, 520, rot=2, tema=True)
q.gif(M_DUVIDA, p(4, "jura", d=-.4), x - 250, y + 300, 300, base="que fluente!", tema=True)
q.add("elipse", p(4, "fluente", d=.0), x + 280, y + 120, rx=180, ry=100, cor=R, lw=5, d=.4)
q.txt("parece\n*fluente*", p(4, "fluente", d=-.2), x + 280, y + 120, tam=52)
q.car("ENGANOU", p(4, "fluente", d=.3), x + 260, y + 330, tam=44, rot=-6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "jura", d=-.3), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 receita do bolo
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("ninguém *entendeu*", t + .05, x, y - 560, tam=94, tema=True)
q.foto("bolo", t + .35, x - 240, y - 170, 340, rot=-3, tema=True)
q.add("xis", p(5, "nunca", d=-.1), x - 240, y - 170, s=200)
q.txt("receita\n*decorada*", p(5, "receita", d=-.1), x + 240, y - 270, tam=54)
seta(p(5, "provado", d=-.5), [[x + 200, y - 180], [x + 120, y - 60], [x + 60, y + 20]], cor=B, lw=3)
q.gif(M_SEINAO, p(5, "provado", d=-.4), x - 250, y + 300, 300, base="nunca provou", tema=True)
q.txt("sem *sabor*,\nsem entender", p(5, "provado", d=-.1), x + 180, y + 230, tam=42)
q.car("SEM SENTIDO", p(5, "ninguém", d=.2), x + 250, y - 30, tam=40, rot=6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "provado", d=-.5), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 conclusão de Searle
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("regras *não* são sentido", t + .05, x, y - 560, tam=80, tema=True)
q.add("cartao", p(6, "Conclusão", d=-.1), x - 200, y - 90, w=420, pad=24, tam=40, titulo="SÍMBOLOS", ct=B, rot=-3, linhas=["só formas", "e regras"])
q.add("cartao", p(6, "significam", d=-.5), x + 250, y + 40, w=420, pad=24, tam=40, titulo="SIGNIFICADO", ct=R, rot=3, linhas=["entender", "o que quer dizer"])
q.add("xis", p(6, "significam", d=-.1), x + 250, y + 40, s=260)
seta(p(6, "entender", d=-.4), [[x - 60, y - 20], [x + 20, y + 40], [x + 60, y + 50]])
q.traco("chip", p(6, "regras", d=-.2), x - 220, y + 270, 220, lw=3)
q.tag("Searle, \"Minds, Brains, and Programs\", Behavioral and Brain Sciences, 1980", p(6, "Searle"), x, y + 560, tam=22)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "entender", d=-.5), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 GPT-4.5 73%
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("e hoje? *73%*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("ucsd", t + .35, x - 220, y - 170, 400, rot=-2, tema=True)
q.num("73%", p(7, "setenta", d=-.1), x + 270, y - 300, tam=140, cor=R)
q.add("elipse", p(7, "conversas", d=-.1), x + 270, y - 250, rx=190, ry=100, cor=R, lw=5, d=.4)
q.foto("robo", p(7, "foi", d=-.2), x - 60, y + 230, 380, rot=2, tema=True)
q.gif(M_ROBO, p(7, "humano", d=-.2), x + 270, y + 200, 280, base="sou humano", tema=True)
q.car("TOMADO POR HUMANO", p(7, "humano", d=.1), x + 20, y + 470, tam=40, rot=-4)
q.tag("UC San Diego (Jones & Bergen), 2025 · pré-impresso, com instrução de personalidade", p(7, "estudo"), x, y + 565, tam=20)
q.car("SEM PROVA", 41.6, x + 330, y + 20, tam=34, rot=6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "humano", d=-.5), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 críticos: a sala inteira entende?
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("a briga *continua*", t + .05, x, y - 560, tam=94, tema=True)
q.foto("sala", t + .35, x - 200, y - 120, 330, rot=-2, tema=True)
q.txt("passou no teste", p(8, "passar", d=-.1), x + 260, y - 300, tam=44, cor=B)
q.txt("= tem alguém\n*aí dentro*?", p(8, "aí", d=-.2), x + 250, y - 170, tam=48)
q.add("xis", p(8, "aí", d=.3), x + 250, y - 120, s=180)
q.gif("008_reacao_mulher_olhar_julgando", p(8, "críticos", d=-.3), x - 250, y + 300, 280, base="e a sala inteira?", tema=True)
seta(p(8, "inteira", d=-.4), [[x - 100, y + 200], [x + 20, y + 230], [x + 130, y + 260]], cor=B, lw=3)
q.txt("a sala toda\n*entende*?", p(8, "inteira", d=-.1), x + 220, y + 320, tam=50)
q.car("SEM VENCEDOR", p(8, "briga", d=.1), x + 240, y + 480, tam=40, rot=5)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "inteira", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 e o seu cérebro?
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("e o seu *cérebro*?", t + .05, x, y - 560, tam=94, tema=True)
q.foto("cerebro", t + .35, x - 220, y - 160, 400, rot=-3, tema=True)
q.txt("neurônios\nseguem *regras*", p(9, "neurônios", d=-.1), x + 250, y - 270, tam=46)
q.traco("engrenagem", p(9, "química", d=-.3), x + 260, y - 20, 200, lw=3)
q.txt("química", p(9, "química", d=-.1), x + 260, y + 120, tam=44, cor=B)
seta(p(9, "significado", d=-.4), [[x - 150, y + 120], [x - 60, y + 220], [x + 20, y + 280]])
q.car("ONDE NASCE?", p(9, "significado", d=-.1), x + 40, y + 400, tam=40, rot=-4)
q.gif(M_VOCE, p(9, "onde", d=-.3), x - 270, y + 330, 260, base="e você?", tema=True)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "significado", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "entendeu", d=-.3)
q.revela(tr, "*entendeu* ou só mexeu em *símbolos*?", tam=118)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
