# Padrão 01 (DNA do vídeo 01) · Por que Jesus ensinava em parábolas (narrativa e memória).
# Rode da raiz:  python 04-Projetos/09-12-2026_parabolas-jesus/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_DUVIDA, M_IDEIA, M_COALA, M_PENSA, M_RISO = "202_confuso_filhote_com_duvida", "166_inteligente_dedo_na_testa_cerebros", "209_confuso_coala_fazendo_contas", "212_vergonha_capitao_pensativo", "185_rindo_rindo_com_a_mao_na_boca"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: só histórias
x, y = q.cel(0, 0); t = 0
q.txt("só *histórias*", 0, x, y - 575, tam=100, tema=True)
q.foto("sermao", .3, x - 230, y - 90, 440, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("SEM SERMÃO", p(0, "sermão", d=-.2), x + 270, y - 330, tam=54, rot=8)
q.add("cartao", p(0, "Marcos", d=-.2), x + 260, y + 110, w=440, pad=24, tam=30, titulo="MARCOS 4:34", ct=B, rot=2,
      linhas=["nada ensinava", "sem parábola"])
seta(p(0, "contar", d=-.2), [[x + 80, y + 300], [x - 30, y + 330], [x - 130, y + 330]])
q.traco("pessoa", p(0, "contar", d=-.1), x - 250, y + 400, 140, lw=3)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "história"), E + "hit.wav", .14, dur=.5)

# 1 analogia: fórmula x filme
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("lista *vs* filme", t + .05, x, y - 560, tam=96, tema=True)
q.add("cartao", t + .35, x - 250, y - 220, w=400, pad=24, tam=32, titulo="FÓRMULA", ct=R, rot=-2,
      linhas=["x² + y = ?"], tema=True)
q.add("xis", p(1, "esquece", d=.1), x - 250, y - 190, s=190)
q.txt("filme\n*inteiro*", p(1, "filme", d=-.1), x + 270, y - 220, tam=60)
q.ok(p(1, "inteiro", d=-.1), x + 270, y - 90)
q.traco("cerebro", p(1, "cérebro", d=-.3), x - 230, y + 130, 260, lw=3, tema=True)
seta(p(1, "história", d=-.3), [[x - 90, y + 160], [x + 40, y + 190], [x + 140, y + 230]], cor=B, lw=3)
q.gif(M_COALA, p(1, "lista", d=-.3), x + 260, y + 310, 330, base="eu e a fórmula", tema=True)
q.txt("guarda *história*", p(1, "guarda", d=-.1), x - 230, y + 340, tam=52)
q.tag("exemplo nosso · o cérebro retém narrativa melhor que lista solta", p(1, "lista"), x, y + 560, tam=24)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 um terço: 4 histórias
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*4* histórias", t + .05, x, y - 560, tam=104, tema=True)
q.num("1/3", p(2, "terço", d=-.2), x - 250, y - 330, tam=150, cor=R)
q.add("elipse", p(2, "terço", d=.1), x - 250, y - 300, rx=190, ry=100, cor=R, lw=5, d=.4)
q.txt("dos ensinos\nregistrados", p(2, "ensinos", d=-.1), x - 250, y - 60, tam=40)
q.foto("sementes", p(2, "parábolas", d=-.3), x + 270, y - 200, 330, rot=3, tema=True)
q.add("cartao", p(2, "semeador", d=-.3), x, y + 200, w=700, pad=24, tam=32, titulo="AS 4 PARÁBOLAS", ct=B, rot=-1,
      linhas=["semeador · filho pródigo", "bom samaritano · grão de mostarda"])
q.car("PARÁBOLAS", p(2, "parábolas", d=-.1), x - 280, y + 450, tam=52, rot=-6)
q.tag("estudiosos · Wikipedia (Parábolas de Jesus) · bibliaon", p(2, "terço"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "semeador", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 semeador
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("que terra *eu sou*?", t + .05, x, y - 560, tam=92, tema=True)
q.foto("semeador", t + .35, x - 280, y - 20, 420, rot=-2, tema=True)
q.add("cartao", p(3, "pedra", d=-.3), x + 270, y - 270, w=400, pad=22, tam=30, titulo="TERRAS", ct=B, rot=2,
      linhas=["pedra", "espinhos", "terra boa"])
seta(p(3, "terra", d=-.2), [[x + 120, y + 10], [x + 150, y + 90], [x + 190, y + 150]])
q.txt("cada um\n*se pergunta*", p(3, "pergunta", d=-.3), x + 270, y + 215, tam=52)
q.gif(M_DUVIDA, p(3, "sou", d=-.3), x + 270, y + 450, 200, base="e eu?", tema=True)
q.tag("Marcos 4 · Almeida Revista e Corrigida / NVI · Millet, O Semeador, 1850", p(3, "semeador"), x, y + 560, tam=24)
q.som(p(3, "pedra", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "pergunta", d=-.6), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 filho pródigo
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o pai *corre*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("prodigo", t + .35, x - 280, y - 20, 380, rot=2, tema=True)
q.car("VERGONHA", p(4, "vergonha", d=-.1), x + 270, y - 330, tam=52, rot=8)
q.txt("volta\nsem nada", p(4, "tudo", d=-.2), x + 270, y - 150, tam=44)
seta(p(4, "longe", d=-.3), [[x + 160, y - 60], [x + 120, y + 70], [x + 60, y + 160]], cor=B, lw=3)
q.num("abraço", p(4, "abraçar", d=-.2), x + 270, y + 150, tam=84, cor=R)
q.add("elipse", p(4, "abraçar", d=.1), x + 270, y + 170, rx=190, ry=80, cor=R, lw=5, d=.4)
q.txt("perdão em\n*1 minuto*", p(4, "Rembrandt", d=-.1), x + 250, y + 360, tam=50)
q.tag("Lucas 15 · Rembrandt, O Regresso do Filho Pródigo, c. 1668 · Hermitage", p(4, "filho"), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "abraçar", d=-.6), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 bom samaritano
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("quem é meu *próximo*?", t + .05, x, y - 560, tam=84, tema=True)
q.foto("samaritano", t + .35, x - 280, y - 20, 400, rot=-2, tema=True)
q.balao("quem é o meu próximo?", p(5, "próximo", d=-.3), x + 230, y - 350)
q.car("SEM DEFINIÇÃO", p(5, "definição", d=-.1), x + 260, y - 120, tam=48, rot=-7)
q.add("xis", p(5, "definição", d=.1), x + 260, y - 120, s=150)
seta(p(5, "estrangeiro", d=-.3), [[x + 180, y + 80], [x + 110, y + 160], [x + 40, y + 200]])
q.txt("estrangeiro\n*ajudou*", p(5, "ajudar", d=-.3), x + 260, y + 250, tam=54)
q.gif(M_IDEIA, p(5, "ajudar", d=-.1), x + 260, y + 470, 200, base="a resposta veio em cena", tema=True)
q.tag("Lucas 10 · Van Gogh, O Bom Samaritano, 1890 · Kröller-Müller", p(5, "samaritano"), x, y + 560, tam=26)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "estrangeiro", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 grão de mostarda
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("pequeno vira *gigante*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("sementes", t + .35, x - 330, y - 210, 160, rot=3, tema=True)
q.txt("menor\nsemente", p(6, "menor", d=-.1), x - 330, y - 70, tam=40)
seta(p(6, "vira", d=-.3), [[x - 220, y - 210], [x - 110, y - 210], [x - 20, y - 210]], cor=B, lw=3)
q.foto("mostarda", p(6, "maior", d=-.3), x + 270, y - 40, 250, rot=2, tema=True)
q.txt("maior\n*planta*", p(6, "planta", d=-.1), x - 250, y + 120, tam=48)
q.add("cartao", p(6, "ideia", d=-.3), x - 120, y + 330, w=520, pad=22, tam=30, titulo="IDEIA GIGANTE", ct=R, rot=-2,
      linhas=["desenho de criança"])
q.gif(M_RISO, p(6, "criança", d=-.2), x + 330, y + 410, 260, base="até eu entendi", tema=True)
q.tag("Mateus 13:31-32 · mostarda-branca (Sinapis alba)", p(6, "mostarda"), x, y + 560, tam=26)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "ideia", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 Green e Brock
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a defesa *baixa*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("leitor", t + .35, x - 270, y - 150, 330, rot=-2, tema=True)
q.add("cartao", p(8 - 1, "Green", d=-.3), x + 260, y - 260, w=440, pad=24, tam=32, titulo="GREEN E BROCK, 2000", ct=B, rot=2,
      linhas=["quem entra na história", "discute menos"])
q.add("elipse", p(7, "discute", d=.1), x + 260, y - 190, rx=250, ry=70, cor=R, lw=5, d=.4)
q.traco("cerebro", p(7, "curioso", d=-.3), x + 250, y + 110, 220, lw=3, tema=True)
q.txt("curioso,\n*não convencido*", p(7, "convencido", d=-.2), x - 250, y + 240, tam=48)
q.num("2000", p(7, "dois", d=-.1), x - 260, y + 430, tam=90, cor=R)
q.tag("Green e Brock · Journal of Personality and Social Psychology, 2000", p(7, "psicologia"), x, y + 560, tam=24)
q.som(p(7, "discute", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "convencido", d=-.6), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 Bower e Clark
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("história *gruda*", t + .05, x, y - 560, tam=104, tema=True)
q.add("cartao", t + .35, x - 250, y - 220, w=400, pad=24, tam=30, titulo="DECORAR LISTA", ct=R, rot=-2,
      linhas=["10 palavras soltas"], tema=True)
q.add("cartao", p(8, "historinha", d=-.3), x + 260, y - 220, w=400, pad=24, tam=30, titulo="NUMA HISTORINHA", ct=B, rot=2,
      linhas=["lembrou bem mais"], tema=True)
q.add("elipse", p(8, "mais", d=.1), x + 260, y - 170, rx=230, ry=80, cor=R, lw=5, d=.4)
seta(p(8, "amarrou", d=-.3), [[x - 120, y - 40], [x + 10, y + 20], [x + 120, y + 70]])
q.num("1969", p(8, "sessenta", d=-.2), x - 260, y + 170, tam=100, cor=R)
q.txt("Bower e\n*Clark*", p(8, "Clark", d=-.1), x + 250, y + 170, tam=52)
q.gif(M_PENSA, p(8, "decorou", d=-.3), x, y + 400, 300, base="decorando a lista", tema=True)
q.tag("Bower e Clark · Psychonomic Science, 1969", p(8, "memória"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "decorou", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 dúvida: a sós explicava
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("e a *dúvida*?", t + .05, x, y - 560, tam=100, tema=True)
q.traco("multidao", t + .35, x - 300, y - 100, 260, lw=3, tema=True)
q.balao("não entendi", p(9, "dúvida", d=-.1), x - 220, y - 340)
seta(p(9, "sós", d=-.3), [[x - 180, y - 100], [x - 70, y - 100], [x + 20, y - 100]], cor=B, lw=3)
q.traco("pessoa", p(9, "sós", d=-.1), x + 150, y - 100, 220, lw=3, tema=True)
q.add("cartao", p(9, "explicava", d=-.3), x, y + 150, w=600, pad=24, tam=32, titulo="A SÓS COM OS DISCÍPULOS", ct=B, rot=-1,
      linhas=["explicava tudo"])
q.car("CONVITE", p(9, "perguntar", d=-.1), x, y + 400, tam=60, rot=-4)
q.tag("Marcos 4:34 · Nova Versão Internacional", p(9, "Marcos"), x, y + 560, tam=26)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "perguntar", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "história", d=-.2)
q.revela(tr, "qual história a sua vida *conta*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
