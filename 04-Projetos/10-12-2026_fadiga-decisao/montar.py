# Padrão 01 (chega_seta) · fadiga de decisão · 12 falas, 4 linhas × 3 colunas
# Proporção fixa por cena: 1 foto intuitiva + 1–2 traços finos + meme em 5 cenas (0, 2, 5, 7, 9). Nada repetido nos vídeos 145–150.
# Rode da raiz:  python 04-Projetos/10-12-2026_fadiga-decisao/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_JUIZ, M_CABECA, M_GENIO, M_NAVERDADE, M_DANCA = "025_reacao_olhar_de_reprovacao", "158_dor_enxaqueca", "172_inteligente_genio_absoluto", "174_inteligente_gato_de_oculos_corrigindo", "104_robo_danca_atlas_dancando_pose"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: a hora do julgamento
x, y = q.cel(0, 0)
q.txt("sua sorte depende\nda *hora*", 0, x, y - 520, tam=82, tema=True)
q.imp("tribunal_vazio.jpg", .3, x - 220, y - 40, 420, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.traco("relogio", p(0, "almoço", d=-.2), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("sol", p(0, "manhã", d=-.2), x + 290, y + 20, 160, lw=3)
q.car("ANTES DO\nALMOÇO", p(0, "almoço", d=-.1), x + 240, y + 200, tam=42, rot=7)
q.gif(M_JUIZ, p(0, "soltavam", d=-.1), x - 200, y + 330, 260, tema=True)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "Israel"), E + "hit.wav", .14, dur=.5)

# 1 fadiga de decisão
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a fadiga de *decisão*", t + .05, x, y - 560, tam=84, tema=True)
q.imp("bocejo.jpg", t + .5, x - 220, y - 150, 400, rot=2, tema=True)
q.traco("bateria", p(1, "energia", d=-.3), x + 290, y - 200, 200, lw=3, cor=R)
q.traco("cerebro", p(1, "mental", d=-.2), x + 290, y + 40, 170, lw=3)
q.txt("cada escolha\n*gasta* um pouco", p(1, "escolha", d=-.1), x - 220, y + 250, tam=44)
q.car("BATERIA\nNO FIM", p(1, "gasta", d=-.1), x + 240, y + 280, tam=44, rot=-6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 mais de mil decisões
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("mais de *mil* decisões", t + .05, x, y - 560, tam=82, tema=True)
q.imp("pilha_processos.jpg", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("calendario", p(2, "sessão", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("grafico", p(2, "terços", d=-.3), x + 290, y + 40, 170, lw=3, cor=R)
q.num("2 em 3", p(2, "terços", d=-.2), x - 210, y + 210, tam=96, cor=B)
q.add("elipse", p(2, "terços", d=.2), x - 210, y + 245, rx=250, ry=90, cor=R, lw=5, d=.9)
q.gif(M_CABECA, p(2, "decisões", d=-.1), x + 230, y + 310, 250, tema=True)
q.som(p(2, "terços", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "pedidos", d=-.4), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 cai até zero, volta no lanche
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("cai até *zero*\ne volta", t + .05, x, y - 530, tam=82, tema=True)
q.imp("prato_almoco.jpg", t + .5, x - 230, y - 160, 380, rot=2, tema=True)
q.traco("prato", p(3, "lanche", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("check", p(3, "voltava", d=-.2), x + 290, y + 40, 150, lw=4)
q.num("0%", p(3, "zero", d=-.2), x - 200, y + 210, tam=100, cor=R)
q.txt("depois do lanche:\n*lá em cima*", p(3, "cima", d=-.5), x + 80, y + 330, tam=38)
q.som(p(3, "despencava", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "lanche", d=-.5), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 o caminho mais fácil
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o caminho mais *fácil*", t + .05, x, y - 560, tam=82, tema=True)
q.imp("bifurcacao.jpg", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("engrenagem", p(4, "cérebro", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("cadeado", p(4, "fácil", d=-.3), x + 290, y + 40, 150, lw=3, cor=R)
q.car("NÃO.\nOU O DE SEMPRE", p(4, "sempre", d=-.3), x + 200, y + 270, tam=38, rot=6)
q.txt("cansado, escolhe\no *atalho*", p(4, "cansado", d=-.1), x - 220, y + 250, tam=44)
q.som(p(4, "fácil", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "sempre", d=-.5), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 Obama e Jobs
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("menos escolhas *bobas*", t + .05, x, y - 560, tam=80, tema=True)
q.imp("terno_azul.jpg", t + .5, x - 250, y - 150, 300, rot=-3, tema=True)
q.traco("gola_alta", p(5, "Jobs", d=-.3), x + 250, y - 140, 280, lw=4, cor=R, tema=True)
q.traco("pessoa", p(5, "Obama", d=-.2), x - 250, y + 160, 130, lw=3, cor=R)
q.traco("trofeu", p(5, "grandes", d=-.4), x + 250, y + 150, 130, lw=3)
q.gif(M_GENIO, p(5, "grandes", d=-.1), x - 20, y + 340, 250, tema=True)
q.tag("Obama · Vanity Fair, 2012", p(5, "Obama", d=.3), x - 250, y + 260, tam=26)
q.car("ENERGIA PARA AS GRANDES", p(5, "energia", d=-.2), x + 20, y + 230, tam=34, rot=-4)
q.som(p(5, "Jobs", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "escolhas", d=-.5), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 doce no caixa
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o doce no *caixa*", t + .05, x, y - 560, tam=92, tema=True)
q.traco("doce", t + .5, x - 230, y - 120, 340, lw=4, cor=R, tema=True)
q.traco("dinheiro", p(6, "caixa", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("alvo", p(6, "mercado", d=-.3), x + 290, y + 40, 150, lw=3)
q.car("DEPOIS DE MIL\nESCOLHAS: CEDE", p(6, "cede", d=-.3), x + 200, y + 270, tam=34, rot=-5)
q.txt("o mercado\n*sabe*", p(6, "sabe", d=-.1), x - 220, y + 250, tam=50)
q.som(p(6, "cede", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "cede", d=-.6), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 estudo contestado
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("mas foi *contestado*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("quadro_graficos.jpg", t + .5, x - 230, y - 160, 380, rot=-2, tema=True)
q.traco("lupa", p(7, "contestaram", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("interrogacao", p(7, "ordem", d=-.3), x + 290, y + 30, 150, lw=3)
q.gif(M_NAVERDADE, p(7, "contestaram", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("a *ordem* dos\ncasos explica\nparte", p(7, "casos", d=-.2), x - 220, y + 250, tam=36)
q.car("SÓ A ORDEM?", p(7, "explicar", d=-.3), x + 230, y + 110, tam=44, rot=6)
q.som(p(7, "contestaram", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "casos", d=-.5), 2, 1, 1.0, dy=90, d=1.8, e="lin")

# 8 decidir cansado ainda é má ideia
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("cansado, com fome,\ncom sono", t + .05, x, y - 530, tam=76, tema=True)
q.imp("dormindo_mesa.jpg", t + .5, x - 230, y - 160, 380, rot=2, tema=True)
q.traco("balao", p(8, "decidir", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("relogio", p(8, "sono", d=-.3), x + 290, y + 40, 150, lw=3, cor=R)
q.car("MÁ IDEIA", p(8, "má", d=-.2), x + 230, y + 270, tam=60, rot=-6)
q.add("xis", p(8, "má", d=.4), x - 230, y - 160, s=200, d=.7)
q.som(p(8, "má", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "sono", d=-.5), 2, 2, 1.0, dy=90, d=1.6, e="lin")

# 9 como se proteger
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("o resto no *automático*", t + .05, x, y - 560, tam=80, tema=True)
q.traco("cabide", t + .5, x - 230, y - 130, 340, lw=4, cor=B, tema=True)
q.traco("lampada", p(9, "importante", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("livro", p(9, "cardápio", d=-.3), x + 290, y + 40, 160, lw=3)
q.gif(M_DANCA, p(9, "automático", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("importante *cedo*", p(9, "cedo", d=-.2), x - 220, y + 250, tam=46)
q.som(p(9, "automático", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "automático", d=-.5), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "hoje", d=-.5)
q.revela(tr, "o que deixar no *automático*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
