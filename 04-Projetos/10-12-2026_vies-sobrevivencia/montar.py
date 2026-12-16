# Padrão 01 (chega_seta) · viés da sobrevivência (aviões de Wald) · 12 falas, 4 linhas × 3 colunas
# Proporção fixa por cena: 1 foto intuitiva + 1–2 traços finos + meme em 5 cenas (0, 3, 5, 7, 9). Nada repetido nos vídeos 145–148.
# Rode da raiz:  python 04-Projetos/10-12-2026_vies-sobrevivencia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_CHOQUE, M_CONTE, M_BOCA, M_SORRISO, M_JULGA = "178_surpresa_gata_chocada", "163_interessante_gato_apoiado_na_mesa", "180_surpresa_gato_boquiaberto", "112_engracado_rato_sorrindo", "008_reacao_mulher_olhar_julgando"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: blindar onde tem buraco?
x, y = q.cel(0, 0)
q.txt("blindar onde\n*não* tem furo", 0, x, y - 520, tam=88, tema=True)
q.foto("bombardeiro", .3, x - 220, y - 60, 420, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.traco("aviao", p(0, "aviões", d=-.1), x + 290, y - 200, 220, lw=3, cor=R)
q.traco("alvo", p(0, "buracos", d=-.1), x + 290, y + 30, 170, lw=3)
q.car("BLINDAR\nAQUI?", p(0, "blindar", d=.0), x + 250, y + 210, tam=44, rot=7)
q.gif(M_CHOQUE, p(0, "errado", d=-.3), x - 200, y + 330, 260, tema=True)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "matemático"), E + "hit.wav", .14, dur=.5)

# 1 furos nas asas, cauda e corpo
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("cheios de *furos*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("chapa_furos.jpg", t + .5, x - 220, y - 150, 400, rot=2, tema=True)
q.traco("grafico", p(1, "missões", d=-.3), x + 290, y - 200, 200, lw=3)
q.traco("relogio", p(1, "asas", d=-.1), x + 290, y + 20, 150, lw=3, cor=R)
q.txt("asas · cauda ·\n*corpo*", p(1, "cauda", d=-.2), x - 220, y + 230, tam=48)
q.car("PARECE\nÓBVIO", p(1, "óbvio", d=-.2), x + 250, y + 270, tam=50, rot=-6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 Abraham Wald
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("Abraham *Wald*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("wald.jpg", t + .5, x - 230, y - 170, 360, rot=-2, tema=True)
q.traco("livro", p(2, "Columbia", d=-.3), x + 290, y - 200, 190, lw=3)
q.txt("matemático da\n*Columbia*", p(2, "Columbia", d=.0), x + 250, y - 20, tam=40)
q.traco("interrogacao", p(2, "pergunta", d=-.2), x - 230, y + 290, 160, lw=3, cor=R)
q.car("CADÊ OS QUE\nNÃO VOLTARAM?", p(2, "cadê", d=-.2), x + 190, y + 270, tam=40, rot=6)
q.tag("relato clássico · Mangel e Samaniego, 1984", p(2, "Wald", d=.4), x - 100, y + 440, tam=26)
q.som(p(2, "cadê", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "cadê", d=-.3), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 os que caíram
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("os que *caíram*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("pista_vazia.jpg", t + .5, x - 230, y - 190, 400, rot=2, tema=True)
q.traco("elo_quebrado", p(3, "caído", d=-.4), x + 290, y - 200, 200, lw=3, cor=R)
q.txt("só analisaram\nquem *voltou*", p(3, "sobreviveram", d=-.4), x - 230, y + 130, tam=44)
q.gif(M_CONTE, p(3, "ninguém", d=-.1), x + 230, y + 300, 270, tema=True)
q.add("xis", p(3, "ninguém", d=.3), x + 290, y - 200, s=190, d=.7)
q.car("SÓ OS QUE VOLTARAM", p(3, "analisou", d=-.1), x + 210, y - 20, tam=34, rot=6)
q.som(p(3, "caído", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "sobreviveram", d=-.4), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 onde há buraco o avião aguenta
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o perigo está\nno *vazio*", t + .05, x, y - 530, tam=84, tema=True)
q.foto("motor_aviao", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("engrenagem", p(4, "motor", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.car("SEM FURO =\nSEM VOLTA", p(4, "perigo", d=-.2), x + 240, y + 20, tam=40, rot=6)
q.txt("furo = avião\n*aguentou*", p(4, "aguenta", d=-.2), x - 230, y + 240, tam=48)
seta(p(4, "motor", d=.0), [[x - 100, y + 330], [x + 20, y + 360], [x + 120, y + 340]], cor=B)
q.som(p(4, "motor", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "motor", d=-.5), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 blindar onde não há furo
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("blindar o *vazio*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("escudo", t + .5, x - 230, y - 150, 340, lw=4, cor=B, tema=True)
q.traco("alvo", p(5, "blindar", d=-.2), x + 290, y - 200, 190, lw=3)
q.traco("cadeado", p(5, "furo", d=-.1), x + 290, y + 60, 150, lw=3, cor=R)
q.gif(M_BOCA, p(5, "erro", d=-.2), x - 200, y + 330, 260, tema=True)
q.car("VIÉS DA\nSOBREVIVÊNCIA", p(5, "sobrevivência", d=-.3), x + 230, y + 260, tam=36, rot=-6)
q.add("elipse", p(5, "sobrevivência", d=.1), x + 230, y + 270, rx=250, ry=100, cor=R, lw=5, d=.9)
q.som(p(5, "sobrevivência", d=-.2), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "erro", d=-.5), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 você só vê quem chegou
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("só vê quem *chegou*", t + .05, x, y - 560, tam=92, tema=True)
q.foto("aviao_pousando", t + .5, x - 230, y - 170, 380, rot=2, tema=True)
q.traco("check", p(6, "chegou", d=-.3), x + 290, y - 200, 190, lw=4, cor=R)
q.traco("pessoa", p(6, "história", d=-.3), x + 290, y + 60, 170, lw=3)
q.txt("quem caiu\n*não conta*\na história", p(6, "caiu", d=-.2), x - 220, y + 260, tam=44)
q.som(p(6, "caiu", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "caiu", d=-.5), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 Gates, Jobs, Zuckerberg
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("largou a faculdade\ne ficou *bilionário*", t + .05, x, y - 540, tam=66, tema=True)
q.foto("capelo", t + .5, x - 230, y - 170, 360, rot=-3, tema=True)
q.traco("trofeu", p(7, "bilionários", d=-.3), x + 290, y - 200, 200, lw=3, cor=R)
q.traco("dinheiro", p(7, "enriquece", d=-.3), x + 290, y + 40, 170, lw=3)
q.gif(M_SORRISO, p(7, "enriquece", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("Gates · Jobs ·\nZuckerberg", p(7, "Zuckerberg", d=-.2), x - 220, y + 230, tam=40)
q.som(p(7, "bilionários", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "enriquece", d=-.5), 2, 1, 1.0, dy=90, d=1.8, e="lin")

# 8 milhares que quebraram
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("os *milhares* que\nquebraram", t + .05, x, y - 530, tam=76, tema=True)
q.imp("loja_fechada.jpg", t + .5, x - 230, y - 60, 300, rot=2, tema=True)
q.traco("lixeira", p(8, "quebraram", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("multidao", p(8, "milhares", d=-.3), x + 290, y + 40, 190, lw=3)
q.car("OS AVIÕES QUE\nNÃO VOLTARAM", p(8, "voltaram", d=-.2), x + 210, y + 300, tam=38, rot=-5)
q.txt("ninguém\n*lembra*", p(8, "lembra", d=-.2), x - 220, y + 250, tam=50)
q.som(p(8, "ninguém", d=-.1), E + "hit.wav", .12, dur=.5)
q.som(p(8, "voltaram", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "voltaram", d=-.5), 2, 2, 1.0, dy=90, d=1.6, e="lin")

# 9 desconfie
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("cadê os que\n*falharam*?", t + .05, x, y - 530, tam=84, tema=True)
q.imp("pegadas.jpg", t + .5, x - 230, y - 100, 340, rot=-2, tema=True)
q.traco("lupa", p(9, "desconfie", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("lampada", p(9, "igual", d=-.2), x + 290, y + 40, 150, lw=3)
q.gif(M_JULGA, p(9, "sucesso", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("toda história de\n*sucesso*", p(9, "sucesso", d=-.1), x - 220, y + 240, tam=42)
q.car("SÓ VÊ O TOPO", p(9, "tentaram", d=-.2), x + 200, y + 100, tam=40, rot=-6)
q.som(p(9, "tentaram", d=-.1), E + "impact.wav", .12, dur=.5)
q.som(p(9, "cadê", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "cadê", d=-.5), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "vendo", d=-.5)
q.revela(tr, "quem você *não* está vendo?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
