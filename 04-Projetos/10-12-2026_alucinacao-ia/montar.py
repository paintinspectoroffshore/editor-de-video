# Padrão 01 (chega_seta) · alucinação da IA · 12 falas, 4 linhas × 3 colunas
# Regra do dono (10/12/2026): nada repetido (foto, meme, traço) e MUITOS traços finos, cada um diferente.
# Rode da raiz:  python 04-Projetos/10-12-2026_alucinacao-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_ABSURDO, M_ZOACAO, M_TESTA, M_PLANO = "217_vergonha_falam_qualquer_coisa", "187_rindo_gato_apontando_e_rindo", "213_vergonha_grupo_mao_na_testa", "116_engracado_gato_esfregando_as_patas"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: seis processos que nunca existiram
x, y = q.cel(0, 0)
q.txt("seis processos\n*inventados*", 0, x, y - 520, tam=90, tema=True)
q.foto("martelo_juiz", .3, x - 240, y - 60, 380, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("6 CASOS FALSOS", .8, x + 250, y - 230, tam=50, rot=8)
q.traco("balanca", p(0, "tribunal", d=-.3), x + 260, y + 20, 230, lw=3)
q.traco("martelo", p(0, "existiram", d=-.1), x - 240, y + 330, 170, lw=3, cor=R)
q.txt("*ninguém* viu\nesses casos", p(0, "existiram", d=.2), x + 250, y + 310, tam=44)
seta(p(0, "inventou", d=-.3), [[x - 120, y + 330], [x + 30, y + 330], [x + 110, y + 320]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "seis"), E + "hit.wav", .14, dur=.5)

# 1 perguntou ao ChatGPT
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("veio *tudo* pronto", t + .05, x, y - 560, tam=92, tema=True)
q.traco("pessoa", t + .5, x - 270, y - 200, 220, lw=3, tema=True)
q.traco("balao", p(1, "ChatGPT", d=-.2), x + 150, y - 200, 270, lw=3, tema=True)
q.txt("juiz\nnúmero\ncitação", p(1, "juiz", d=-.1), x + 150, y - 190, tam=34)
q.car("TUDO\nMENTIRA", p(1, "mentira", d=-.2), x + 290, y + 60, tam=48, rot=7)
q.gif(M_ABSURDO, p(1, "mentira", d=-.1), x - 250, y + 270, 300, tema=True)
q.traco("lupa", p(1, "número", d=.1), x - 270, y + 40, 130, lw=3, cor=R)
q.som(p(1, "mentira", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 alucinação
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *alucinação*", t + .05, x, y - 560, tam=100, tema=True)
q.traco("nuvem", t + .4, x - 250, y - 190, 280, lw=3, tema=True)
q.traco("interrogacao", p(2, "inventa", d=-.3), x + 260, y - 170, 190, lw=3, cor=R)
q.txt("inventa", p(2, "inventa", d=-.05), x - 250, y + 30, tam=54)
q.txt("e fala com\n*confiança total*", p(2, "confiança", d=-.4), x + 150, y + 230, tam=56)
q.add("elipse", p(2, "confiança", d=.2), x + 150, y + 255, rx=290, ry=110, cor=R, lw=5, d=.9)
q.num("100%", p(2, "mundo", d=-.4), x - 250, y + 340, tam=96, cor=B)
q.som(p(2, "confiança", d=-.15), E + "hit.wav", .14, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "mundo", d=-.5), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 autocompletar
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("um *autocompletar*\ngigante", t + .05, x, y - 520, tam=80, tema=True)
q.traco("teclado", t + .5, x - 220, y - 130, 330, lw=3, tema=True)
q.traco("chip", p(3, "gigante", d=-.3), x + 290, y - 150, 190, lw=3)
q.txt("não guarda\n*fatos*", p(3, "fatos", d=-.3), x - 250, y + 190, tam=56)
q.add("xis", p(3, "fatos", d=.2), x - 250, y + 215, s=190, d=.7)
q.txt("Oi, tudo\n*bem*?", p(3, "celular", d=-.1), x + 260, y + 130, tam=50)
q.tag("igual o do celular", p(3, "celular", d=.3), x + 260, y + 290, tam=26)
seta(p(3, "celular", d=-.3), [[x + 170, y + 60], [x + 220, y + 20], [x + 260, y - 20]], cor=B)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "celular", d=-.4), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 próxima palavra provável
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a próxima palavra\n*mais provável*", t + .05, x, y - 540, tam=76, tema=True)
q.traco("grafico", t + .5, x - 250, y - 160, 260, lw=3, tema=True)
q.txt("gato", p(4, "provável", d=-.15), x + 260, y - 300, tam=50, cor=B)
q.num("70%", p(4, "provável", d=.1), x + 260, y - 190, tam=70, cor=R)
q.txt("cachorro", p(4, "provável", d=.4), x + 260, y - 60, tam=40)
q.num("12%", p(4, "provável", d=.6), x + 260, y + 50, tam=60, cor=B)
q.traco("lampada", p(4, "manda", d=-.4), x - 250, y + 250, 170, lw=3, cor=R)
q.car("SOOU BONITO?\nENTÃO MANDA", p(4, "manda", d=-.2), x + 190, y + 300, tam=40, rot=-5)
q.add("elipse", p(4, "provável", d=.3), x + 260, y - 180, rx=190, ry=85, cor=R, lw=5, d=.9)
q.som(p(4, "manda", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "mesmo", d=-.5), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 papagaio e aluno
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("papagaio *esperto*", t + .05, x, y - 560, tam=90, tema=True)
q.foto("papagaio", t + .5, x - 250, y - 190, 340, rot=-3, tema=True)
q.foto("prova", p(5, "aluno", d=-.5), x + 260, y - 160, 340, rot=3, tema=True)
q.traco("livro", p(5, "estudou", d=-.3), x + 270, y + 140, 160, lw=3)
q.add("xis", p(5, "estudou", d=.2), x + 270, y + 140, s=150, d=.7)
q.txt("frase bonita,\n*zero* entendimento", p(5, "bonita", d=-.1), x - 240, y + 130, tam=44)
q.txt("prova inteira\n*inventada*", p(5, "prova", d=.2), x - 100, y + 360, tam=52)
seta(p(5, "inteira", d=-.2), [[x - 260, y + 230], [x - 230, y + 290], [x - 190, y + 330]], cor=B)
q.som(p(5, "aluno", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "prova", d=-.5), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 Google e o telescópio
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o erro de *bilhões*", t + .05, x, y - 560, tam=90, tema=True)
q.foto("webb", t + .5, x - 240, y - 180, 380, rot=-2, tema=True)
q.traco("cifrao", p(6, "cem", d=-.5), x + 290, y - 260, 170, lw=3, cor=R)
q.num("~US$ 100 bi", p(6, "cem", d=-.1), x + 250, y - 110, tam=64, cor=R)
q.traco("relogio", p(6, "propaganda", d=-.2), x + 300, y + 60, 150, lw=3)
q.tag("Google · Bard · fev. 2023", p(6, "Google", d=.3), x - 240, y + 40, tam=26)
q.gif(M_ZOACAO, p(6, "perdeu", d=-.3), x - 220, y + 300, 270, tema=True)
q.car("ERROU\nNA PROPAGANDA", p(6, "errou", d=-.1), x + 250, y + 290, tam=40, rot=6)
q.car("OPS!", p(6, "errou", d=.4), x + 310, y + 170, tam=44, rot=-8)
q.som(p(6, "perdeu", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "perdeu", d=-.5), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 multa do advogado
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("e o advogado?", t + .05, x, y - 560, tam=96, tema=True)
q.num("US$ 5.000", p(7, "cinco", d=-.2), x, y - 220, tam=112, cor=R)
q.add("elipse", p(7, "cinco", d=.2), x, y - 180, rx=330, ry=100, cor=R, lw=5, d=.9)
q.traco("dinheiro", p(7, "multa", d=-.3), x - 260, y + 90, 210, lw=3, tema=True)
q.gif(M_TESTA, p(7, "multa", d=-.1), x + 250, y + 150, 290, tema=True)
q.tag("multa · Mata v. Avianca · 2023", p(7, "multa", d=.3), x, y + 440, tam=26)
q.som(p(7, "cinco", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "multa", d=-.4), 2, 1, 1.0, dy=90, d=1.6, e="lin")

# 8 Air Canada
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("a regra *inventada*", t + .05, x, y - 560, tam=90, tema=True)
q.foto("aviao_ac", t + .5, x - 230, y - 180, 400, rot=-2, tema=True)
q.traco("bandeira", p(8, "reembolso", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("calendario", p(8, "mandou", d=-.3), x + 290, y + 40, 150, lw=3)
q.txt("a empresa\n*pagou*", p(8, "pagar", d=-.2), x - 230, y + 130, tam=56)
q.car("CULPA DE\nQUEM USA", p(8, "culpa", d=-.1), x + 230, y + 290, tam=44, rot=-6)
q.tag("Air Canada · 2024", p(8, "Air", d=.3), x - 230, y + 340, tam=26)
seta(p(8, "regra", d=-.1), [[x - 100, y + 60], [x - 20, y + 110], [x + 20, y + 130]])
q.car("JUSTIÇA\nMANDOU PAGAR", p(8, "justiça", d=-.1), x + 250, y + 120, tam=36, rot=5)
q.som(p(8, "culpa", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "culpa", d=-.5), 2, 2, 1.0, dy=90, d=1.8, e="lin")

# 9 estagiário brilhante e mentiroso
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("estagiário *brilhante*\ne mentiroso", t + .05, x, y - 530, tam=70, tema=True)
q.foto("biblioteca", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("caderno", p(9, "rascunho", d=-.3), x + 290, y - 200, 190, lw=3)
q.txt("*rascunho*  ok", p(9, "rascunho", d=.0), x + 290, y - 40, tam=36, cor=B)
q.traco("lupa", p(9, "fonte", d=-.3), x + 290, y + 130, 170, lw=3, cor=R)
q.txt("peça a *fonte*", p(9, "fonte", d=-.1), x - 230, y + 70, tam=52)
q.gif(M_PLANO, p(9, "confira", d=-.3), x - 200, y + 340, 240, tema=True)
q.car("PÉSSIMO PARA\nA VERDADE", p(9, "péssimo", d=-.1), x + 230, y + 330, tam=36, rot=-5)
q.som(p(9, "péssimo", d=-.1), E + "impact.wav", .12, dur=.5)
q.som(p(9, "fonte", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "fonte", d=-.5), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "conferiu", d=-.5)
q.revela(tr, "quando foi que você *conferiu*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
