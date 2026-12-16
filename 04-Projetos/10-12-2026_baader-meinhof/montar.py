# Padrão 01 (chega_seta) · Baader-Meinhof · 12 falas, 4 linhas × 3 colunas
# Proporção fixa por cena (regra do dono 10/12): 1 foto intuitiva + 1–2 traços finos + meme em 5 cenas (0, 2, 5, 7, 9). Nada repetido.
# Rode da raiz:  python 04-Projetos/10-12-2026_baader-meinhof/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_DESCONF, M_NOME, M_RISO, M_NEGA, M_CONTE = "007_reacao_olhar_desconfiado", "182_surpresa_bichinho_amarelo_boquiaberto", "183_rindo_homem_segurando_o_riso", "011_reacao_dedo_negando_neon", "165_interessante_conte_me_mais"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: carro vermelho
x, y = q.cel(0, 0)
q.txt("só vejo\n*carro vermelho*", 0, x, y - 520, tam=90, tema=True)
q.foto("carro_vermelho", .3, x - 220, y - 60, 420, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.traco("carro", p(0, "carro", d=-.1), x + 280, y - 200, 220, lw=3, cor=R)
q.car("COINCIDÊNCIA?", p(0, "Coincidência", d=-.2), x + 250, y + 60, tam=44, rot=7)
q.gif(M_DESCONF, p(0, "Coincidência", d=.1), x + 230, y + 300, 270, tema=True)
q.txt("e agora\n*todo mundo* tem", p(0, "mundo", d=-.2), x - 230, y + 290, tam=44)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "vermelho"), E + "hit.wav", .14, dur=.5)

# 1 eles sempre estiveram lá
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("sempre estiveram *lá*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("rua_carros.jpg", t + .5, x - 220, y - 150, 420, rot=2, tema=True)
q.traco("cerebro", p(1, "cérebro", d=-.3), x + 290, y - 200, 220, lw=3, cor=R)
q.txt("mudou o\n*cérebro*", p(1, "mudou", d=-.1), x + 280, y + 20, tam=48)
q.txt("a rua é\na *mesma*", p(1, "sempre", d=-.1), x - 220, y + 250, tam=54)
seta(p(1, "mudou", d=-.3), [[x + 220, y + 110], [x + 120, y + 190], [x + 40, y + 250]], cor=B)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 o nome do efeito
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("efeito *Baader-Meinhof*", t + .05, x, y - 560, tam=72, tema=True)
q.imp("olho.jpg", t + .5, x - 230, y - 170, 360, rot=-2, tema=True)
q.traco("lupa", p(2, "ilusão", d=-.3), x + 290, y - 200, 200, lw=3)
q.car("ILUSÃO DE\nFREQUÊNCIA", p(2, "ilusão", d=-.1), x + 250, y + 20, tam=44, rot=-6)
q.gif(M_NOME, p(2, "nome", d=-.1), x + 230, y + 300, 270, tema=True)
q.txt("parece que\n*aumentou*", p(2, "frequência", d=-.1), x - 230, y + 230, tam=46)
q.som(p(2, "ilusão", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "frequência", d=-.3), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 cérebro joga fora
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("quase tudo vai pro *lixo*", t + .05, x, y - 560, tam=78, tema=True)
q.imp("multidao.jpg", t + .5, x - 230, y - 190, 400, rot=2, tema=True)
q.traco("funil", p(3, "informação", d=-.3), x + 290, y - 200, 200, lw=3, cor=B)
q.traco("lixeira", p(3, "lixo", d=-.3), x + 250, y + 120, 200, lw=3, cor=R)
q.txt("*milhares* de coisas\npor minuto", p(3, "tempo", d=-.1), x - 230, y + 130, tam=42)
q.add("xis", p(3, "lixo", d=.3), x + 250, y + 150, s=180, d=.7)
seta(p(3, "joga", d=-.2), [[x + 190, y - 90], [x + 220, y + 0], [x + 240, y + 40]])
q.som(p(3, "lixo", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "joga", d=-.4), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 só passa o que parece importante
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("só passa o *importante*", t + .05, x, y - 560, tam=80, tema=True)
q.foto("chave_carro", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("check", p(4, "importante", d=-.2), x + 290, y - 200, 190, lw=4, cor=R)
q.car("CARRO NOVO =\nIMPORTANTE", p(4, "virou", d=-.2), x + 240, y + 90, tam=38, rot=6)
q.txt("antes: *invisível*\nagora: *radar ligado*", p(4, "agora", d=-.2), x - 230, y + 240, tam=42)
seta(p(4, "importante", d=.3), [[x - 120, y + 20], [x - 20, y + 110], [x + 60, y + 140]], cor=B)
q.som(p(4, "virou", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "virou", d=-.4), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 palavra nova
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a palavra *nova*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("dicionario", t + .5, x - 230, y - 170, 380, rot=-3, tema=True)
q.traco("livro", p(5, "palavra", d=-.2), x + 290, y - 200, 200, lw=3)
q.txt("aprendeu hoje,\nvê *em todo lugar*", p(5, "lugar", d=-.4), x + 250, y + 40, tam=40)
q.gif(M_RISO, p(5, "tudo", d=-.2), x - 200, y + 310, 270, tema=True)
q.add("elipse", p(5, "lugar", d=.2), x + 250, y + 60, rx=270, ry=95, cor=R, lw=5, d=.9)
q.som(p(5, "nova", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "lugar", d=-.5), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 barriga de grávida
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("barrigas *por todo canto*", t + .05, x, y - 560, tam=74, tema=True)
q.foto("gravida", t + .5, x - 220, y - 160, 380, rot=2, tema=True)
q.traco("pessoa", p(6, "alguém", d=-.1), x + 290, y - 200, 200, lw=3, cor=R)
q.txt("*mesma* cidade,\n*outro* olhar", p(6, "passa", d=-.1), x - 220, y + 250, tam=46)
q.car("RADAR\nNOVO", p(6, "barriga", d=-.2), x + 250, y + 50, tam=46, rot=-7)
seta(p(6, "canto", d=-.4), [[x + 250, y + 150], [x + 200, y + 230], [x + 130, y + 280]], cor=B)
q.som(p(6, "barriga", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "barriga", d=-.4), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 pegadinha: viés de confirmação
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a *pegadinha*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("venda_olhos", t + .5, x - 230, y - 170, 360, rot=-2, tema=True)
q.traco("cadeado", p(7, "contraria", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.gif(M_NEGA, p(7, "contraria", d=.0), x + 230, y + 130, 270, tema=True)
q.txt("conta os *acertos*\nesquece os *erros*", p(7, "acertos", d=-.2), x - 220, y + 270, tam=40)
q.add("xis", p(7, "erros", d=.2), x - 220, y + 290, s=170, d=.7)
q.car("SÓ VÊ O QUE CONFIRMA", p(7, "parece", d=-.2), x + 200, y + 420, tam=34, rot=-5)
q.som(p(7, "parece", d=-.1), E + "impact.wav", .12, dur=.5)
q.som(p(7, "pegadinha", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "acertos", d=-.5), 2, 1, 1.0, dy=90, d=1.8, e="lin")

# 8 Zwicky, Stanford
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("quem *batizou*?", t + .05, x, y - 560, tam=96, tema=True)
q.imp("stanford.jpg", t + .5, x - 230, y - 170, 400, rot=-2, tema=True)
q.traco("calendario", p(8, "cinco", d=-.3), x + 290, y - 200, 190, lw=3)
q.num("2005", p(8, "cinco", d=-.1), x + 250, y + 20, tam=100, cor=B)
q.add("elipse", p(8, "cinco", d=.2), x + 250, y + 60, rx=200, ry=85, cor=R, lw=5, d=.9)
q.txt("Arnold *Zwicky*", p(8, "Zwicky", d=-.1), x - 230, y + 190, tam=56)
q.tag("linguista · Stanford · ilusão de frequência", p(8, "Stanford", d=.3), x - 150, y + 300, tam=26)
q.car("SÓ PASSARAM A REPARAR", p(8, "reparar", d=-.3), x + 200, y + 330, tam=34, rot=5)
q.som(p(8, "juravam", d=-.1), E + "hit.wav", .12, dur=.5)
q.som(p(8, "cinco", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "cinco", d=-.5), 2, 2, 1.0, dy=90, d=1.6, e="lin")

# 9 truque prático
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("diga o que *procurar*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("binoculos", t + .5, x - 230, y - 170, 380, rot=-3, tema=True)
q.traco("lampada", p(9, "achar", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.car("ELE\nACHA", p(9, "achar", d=-.1), x + 250, y + 40, tam=50, rot=6)
q.gif(M_CONTE, p(9, "procurar", d=.0), x + 220, y + 300, 270, tema=True)
q.txt("*foco* vira\nresultado", p(9, "cérebro", d=-.1), x - 230, y + 240, tam=44)
q.som(p(9, "achar", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "achar", d=-.5), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "olha", d=-.5)
q.revela(tr, "você mudou o que *olha*", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
