# Padrão 01 (DNA do vídeo 01) · A matemática da felicidade (estudo de Harvard).
# Rode da raiz:  python 04-Projetos/09-12-2026_matematica-felicidade/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_DIN, M_AMIGOS, M_CEL, M_UAU = "243_e_cara_de_dinheiro", "006_reacao_amigos_comemorando", "181_surpresa_cachorro_olhando_celular", "182_surpresa_bichinho_amarelo_boquiaberto"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("*85 anos* de dados", 0, x, y - 575, tam=92, tema=True)
q.foto("harvard", .3, x - 120, y - 60, 560, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.balao("adivinha?", .45, x + 290, y - 320)
q.car("HARVARD", .7, x + 250, y + 150, tam=54, rot=8)
seta(p(0, "vida", d=-.3), [[x + 100, y + 250], [x - 50, y + 300], [x - 170, y + 330]])
q.txt("o que faz uma\nvida *boa*?", p(0, "vida", d=-.2), x + 20, y + 380, tam=50)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "oitenta"), E + "hit.wav", .14, dur=.5)

# 1 1938, 724 jovens
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("começou em *1938*", t + .05, x, y - 560, tam=94, tema=True)
q.foto("harvard", t + .35, x - 260, y - 180, 360, rot=-3, tema=True)
q.num("724", p(1, "jovens", d=-.5), x + 250, y - 300, tam=130, cor=R)
q.add("elipse", p(1, "jovens", d=-.2), x + 250, y - 250, rx=190, ry=95, cor=R, lw=5, d=.4)
q.add("cartao", p(1, "ricos", d=-.2), x + 20, y + 130, w=460, pad=26, tam=36, titulo="OS JOVENS", ct=R, rot=-2,
      linhas=["268 de Harvard", "456 de Boston (pobres)"])
seta(p(1, "pobres", d=-.3), [[x - 160, y + 20], [x - 190, y + 100], [x - 120, y + 160]], cor=B, lw=3)
q.tag("Harvard Study of Adult Development, desde 1938 · Harvard Gazette", p(1, "Harvard"), x, y + 560, tam=24)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 anotaram tudo
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("anotaram *tudo*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("prancheta", t + .35, x - 250, y - 160, 300, rot=-3, tema=True)
for k, w in enumerate(["trabalho", "saúde", "casamento"]):
    q.txt(w, p(2, w, d=-.1), x + 260, y - 300 + k * 110, tam=48, cor=B)
q.foto("familia", p(2, "filhos", d=-.4), x - 60, y + 250, 420, rot=2, tema=True)
q.txt("até os *filhos*", p(2, "filhos", d=-.1), x + 280, y + 200, tam=48)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "filhos", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 não foi dinheiro
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("dinheiro ou *fama*?", t + .05, x, y - 560, tam=90, tema=True)
q.foto("dinheiro", t + .35, x - 160, y - 160, 480, rot=-2, tema=True)
q.add("xis", p(3, "errou", d=-.1), x - 160, y - 160, s=210)
q.car("SPOILER", p(3, "spoiler", d=-.1), x + 260, y - 330, tam=52, rot=8)
q.gif(M_DIN, p(3, "feio", d=-.3), x - 260, y + 300, 280, base="não foi", tema=True)
q.txt("não foi\n*isso*", p(3, "errou", d=.0), x + 220, y + 270, tam=70)
q.som(p(3, "spoiler", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "feio", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 relacionamentos
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("os *relacionamentos*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("amigos", t + .35, x - 100, y - 180, 520, rot=2, tema=True)
q.num("#1", p(4, "mais", d=-.1), x + 300, y + 100, tam=140, cor=R)
q.add("elipse", p(4, "qualidade", d=.0), x + 300, y + 150, rx=150, ry=110, cor=R, lw=5, d=.4)
q.gif(M_AMIGOS, p(4, "qualidade", d=-.4), x - 260, y + 300, 300, tema=True)
q.txt("qualidade\n*importa*", p(4, "qualidade", d=-.1), x + 50, y + 400, tam=48)
q.car("O MAIS FORTE", p(4, "previu", d=.1), x + 250, y - 20, tam=40, rot=-6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "relacionamentos", d=-.3), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 50 anos → 80 anos, melhor que colesterol
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("dos *50* aos *80*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("coracao", t + .35, x - 250, y - 170, 320, rot=-3, tema=True)
q.num("50", p(5, "cinquenta", d=-.15), x + 240, y - 330, tam=110, cor=B)
seta(p(5, "oitenta", d=-.45), [[x + 240, y - 240], [x + 240, y - 160]], cor=B, lw=3)
q.num("80", p(5, "oitenta", d=-.15), x + 240, y - 60, tam=110, cor=R)
q.add("elipse", p(5, "oitenta", d=.1), x + 240, y - 10, rx=170, ry=90, cor=R, lw=5, d=.4)
q.gif(M_UAU, p(5, "colesterol", d=-.5), x - 270, y + 320, 280, base="melhor que colesterol", tema=True)
q.txt("bons laços >\ncolesterol *baixo*", p(5, "colesterol", d=-.1), x + 200, y + 260, tam=46)
q.tag("Robert Waldinger · estudo de Harvard (TED, 2015)", p(5, "saudável"), x, y + 560, tam=26)
q.car("BONS LAÇOS", p(5, "saudável", d=.3), x + 250, y + 100, tam=40, rot=-6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "colesterol", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 solidão = fumar
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *solidão* pesa", t + .05, x, y - 560, tam=96, tema=True)
q.foto("sozinho", t + .35, x - 150, y - 170, 480, rot=-2, tema=True)
q.num("148", p(6, "estudos", d=-.4), x + 300, y - 330, tam=100, cor=R)
q.txt("estudos", p(6, "estudos", d=-.1), x + 300, y - 120, tam=42)
q.foto("cigarro", p(6, "fumar", d=-.4), x + 200, y + 220, 300, rot=4, tema=True)
q.txt("isolamento =\nrisco *parecido*", p(6, "isolamento", d=-.1), x - 230, y + 250, tam=46)
q.add("elipse", p(6, "fumar", d=.1), x + 200, y + 260, rx=210, ry=100, cor=R, lw=5, d=.4)
q.tag("Holt-Lunstad et al. · PLoS Medicine, 2010 · associação", p(6, "estudos"), x, y + 560, tam=26)
q.car("SOLIDÃO FAZ MAL", p(6, "risco", d=-.1), x - 220, y + 400, tam=40, rot=6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "fumar", d=-.5), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 sua mãe tinha razão
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("sua mãe tinha *razão*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("telefone", t + .35, x - 200, y - 160, 420, rot=-2, tema=True)
q.car("LIGA!", p(7, "liga", d=-.1), x + 270, y - 250, tam=62, rot=8)
q.gif(M_CEL, p(7, "amigos", d=-.4), x + 250, y + 90, 300, base="liga pra mim", tema=True)
seta(p(7, "amigos", d=-.3), [[x - 120, y + 100], [x - 40, y + 200], [x + 40, y + 260]])
q.txt("liga pros *amigos*", p(7, "amigos", d=-.1), x - 80, y + 340, tam=56)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "amigos", d=-.5), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 nota de 0 a 10
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("como se mede? *nota*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("escada", t + .35, x - 150, y - 170, 400, rot=-2, tema=True)
q.num("0 a 10", p(8, "zero", d=-.2), x + 260, y - 300, tam=100, cor=R)
q.add("elipse", p(8, "dez", d=.1), x + 260, y - 250, rx=230, ry=95, cor=R, lw=5, d=.4)
q.txt("dê uma nota\npra sua vida", p(8, "nota", d=-.1), x + 250, y + 40, tam=46)
seta(p(8, "dez", d=-.3), [[x - 120, y + 60], [x - 40, y + 170], [x + 20, y + 250]], cor=B, lw=3)
q.tag("escada de Cantril · Gallup World Poll / Relatório Mundial da Felicidade", p(8, "pesquisas"), x, y + 560, tam=22)
q.car("0 A 10", p(8, "pesquisas", d=.2), x - 250, y + 330, tam=44, rot=-6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "dez", d=-.5), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 dinheiro ajuda, conversa compra mais
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("a conta é *simples*", t + .05, x, y - 560, tam=90, tema=True)
q.foto("dinheiro", t + .35, x - 250, y - 160, 330, rot=-3, tema=True)
q.txt("dinheiro\n*ajuda*", p(9, "ajuda", d=-.1), x + 250, y - 200, tam=56)
q.traco("pessoa", p(9, "conversa", d=-.3), x + 250, y + 40, 200, lw=3)
q.txt("conversa\n*boa*", p(9, "conversa", d=-.1), x - 250, y + 150, tam=56)
seta(p(9, "difícil", d=-.35), [[x - 150, y + 250], [x - 20, y + 300], [x + 100, y + 320]])
q.car("DIFÍCIL DE FAZER", p(9, "difícil", d=-.1), x + 40, y + 420, tam=44, rot=-5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "difícil", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "última", d=-.2)
q.revela(tr, "quando foi a última *ligação*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
