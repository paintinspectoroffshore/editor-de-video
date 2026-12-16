# Padrão 01 (DNA do vídeo 01) · Efeito Zeigarnik: o cérebro não larga o que ficou pela metade.
# Rode da raiz:  python 04-Projetos/09-12-2026_efeito-zeigarnik/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_ANSIA, M_SERIE, M_BATERIA, M_FESTA = "142_medo_sapo_roendo_unhas", "164_interessante_homem_tomando_refrigerante", "173_inteligente_cerebro_um_por_cento", "006_reacao_amigos_comemorando"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("coisa *pela metade*", 0, x, y - 575, tam=88, tema=True)
q.traco("pessoa", .3, x - 170, y - 110, 380, lw=3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("PENDENTE", p(0, "pendente", d=-.2), x - 220, y + 380, tam=56, rot=-5)
q.traco("cerebro", p(0, "cérebro", d=-.3), x + 280, y + 150, 260, lw=3, cor=R)
q.gif(M_ANSIA, p(0, "cabeça", d=-.6), x + 300, y - 330, 300, tema=True)
seta(p(0, "tarefa", d=-.3), [[x - 60, y + 330], [x + 60, y + 330], [x + 150, y + 290]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "pendente"), E + "hit.wav", .14, dur=.5)

# 1 garçom: lembra o aberto, esquece o pago
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o garçom *lembra*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("garcom", t + .35, x - 250, y - 190, 400, rot=-2, tema=True)
q.foto("cafe", p(1, "psicólogo", d=-.2), x + 270, y - 290, 300, rot=3)
q.add("cartao", p(1, "pedidos", d=-.2), x + 260, y + 10, w=420, pad=26, tam=32, titulo="COMANDA", ct=R, rot=2,
      linhas=["Mesa 4: aberto", "Mesa 7: pago"])
q.add("xis", p(1, "pago", d=.1), x + 330, y + 118, s=70)
seta(p(1, "abertos", d=-.3), [[x - 90, y + 40], [x - 160, y + 130], [x - 200, y + 200]])
q.txt("aberto = *lembra*\npago = esquece", p(1, "esquecia", d=-.2), x - 200, y + 330, tam=44, cor=B)
q.tag("anedota atribuída ao psicólogo Kurt Lewin", p(1, "Lewin"), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 Zeigarnik, 1927, tarefas curtas
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *aluna* testou", t + .05, x, y - 560, tam=96, tema=True)
q.foto("quebra", t + .35, x - 200, y - 150, 400, rot=-2, tema=True)
q.num("1927", p(2, "vinte", d=-.5), x + 270, y - 300, tam=120, cor=R)
q.txt("aluna de *Lewin*", p(2, "aluna", d=-.1), x + 270, y - 90, tam=42)
q.add("elipse", p(2, "mil", d=.1), x + 270, y - 290, rx=210, ry=100, cor=R, lw=5, d=.4)
q.add("cartao", p(2, "tarefas", d=-.1), x + 20, y + 230, w=520, pad=26, tam=34, titulo="TAREFAS CURTAS", ct=B, rot=-1,
      linhas=["fazer conta", "desenhar"])
q.tag("Zeigarnik, 1927 · Psychologische Forschung", p(2, "desenhar"), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "tarefas", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 interrompidas: o dobro
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o *dobro* lembrado", t + .05, x, y - 560, tam=96, tema=True)
q.foto("relogio", t + .35, x - 230, y - 160, 330, rot=-3, tema=True)
q.txt("1 hora depois", p(3, "hora", d=-.2), x - 230, y + 70, tam=40, cor=B)
q.num("2×", p(3, "dobro", d=-.3), x + 260, y - 250, tam=190, cor=R)
q.add("elipse", p(3, "dobro", d=.1), x + 260, y - 230, rx=170, ry=120, cor=R, lw=5, d=.4)
q.add("cartao", p(3, "interrompidas", d=-.8), x + 10, y + 270, w=640, pad=24, tam=32, titulo="LEMBRADAS", ct=R, rot=1,
      linhas=["interrompidas: muito mais", "terminadas: menos"])
q.tag("estudo original: 22 tarefas, 32 adultos · Zeigarnik, 1927", p(3, "metade"), x, y + 560, tam=22)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "hora", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 série: cliffhanger
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("só mais *um*...", t + .05, x, y - 560, tam=100, tema=True)
q.add("cartao", t + .35, x - 230, y - 160, w=430, pad=26, tam=36, titulo="EPISÓDIO 8", ct=R, rot=-2,
      linhas=["...e então a porta", "abriu. FIM", "(continua)"], tema=True)
q.car("SUSPENSE", p(4, "suspense", d=-.1), x + 270, y - 330, tam=56, rot=7)
q.gif(M_SERIE, p(4, "mais", d=-.2), x + 270, y - 60, 320, base="só mais um episódio", tema=True)
seta(p(4, "aberta", d=-.3), [[x - 160, y + 200], [x - 60, y + 260], [x + 50, y + 290]], cor=B, lw=3)
q.txt("história *aberta*\ncabeça não fecha", p(4, "aberta", d=-.1), x - 100, y + 360, tam=44)
q.tag("explicação popular · sem estudo controlado", p(4, "série"), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "história", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 aba aberta gasta bateria
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("aba *aberta*", t + .05, x, y - 560, tam=104, tema=True)
q.add("cartao", t + .35, x - 220, y - 160, w=430, pad=26, tam=36, titulo="ABAS ABERTAS", ct=B, rot=-2,
      linhas=["responder e-mail", "pagar conta", "terminar relatório", "ligar pro Zé"], tema=True)
q.gif(M_BATERIA, p(5, "bateria", d=-.5), x + 270, y - 130, 300, tema=True)
q.car("GASTA BATERIA", p(5, "gasta", d=-.1), x - 200, y + 260, tam=50, rot=-5)
q.txt("mesmo parada", p(5, "parada", d=-.1), x + 260, y + 120, tam=44, cor=B)
seta(p(5, "gasta", d=-.3), [[x - 120, y + 20], [x - 60, y + 100], [x - 60, y + 180]])
q.txt("tarefa pendente =\n*aba aberta*", p(5, "pendente", d=-.1), x, y + 400, tam=46)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "gasta", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 ressalva: análise de 2025
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("mas: efeito *fraco*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("pesquisa", t + .35, x - 220, y - 140, 380, rot=-3, tema=True)
q.num("2025", p(6, "vinte", d=-.5), x + 270, y - 280, tam=120, cor=R)
q.txt("análise geral", p(6, "análise", d=-.1), x + 270, y - 80, tam=40)
q.txt("memória: *sem vantagem*", p(6, "vantagem", d=-.2), x + 90, y + 125, tam=44)
q.add("xis", p(6, "vantagem", d=.2), x - 215, y + 130, s=60)
q.txt("vontade de terminar:\n*fica*", p(6, "vontade", d=-.1), x + 20, y + 300, tam=46, cor=B)
q.tag("Ghibellini e Meier · Humanities and Social Sciences Communications, 2025", p(6, "análise"), x, y + 560, tam=20)
q.car("SÓ MEMÓRIA", t + 2.4, x - 230, y + 450, tam=44, rot=-5)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "vontade", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 plano calma a mente
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("faça um *plano*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("plano", t + .35, x - 230, y - 150, 420, rot=-2, tema=True)
q.num("2011", p(7, "onze", d=-.5), x + 270, y - 300, tam=110, cor=R)
q.add("cartao", p(7, "plano", d=-.1), x + 20, y + 230, w=620, pad=24, tam=32, titulo="PLANO", ct=B, rot=1,
      linhas=["quando: amanhã 9h", "como: abrir o arquivo"])
q.ok(p(7, "acalma", d=-.2), x + 290, y + 160)
q.txt("mente *calma*", p(7, "mente", d=-.1), x + 270, y - 90, tam=44)
q.tag("Masicampo e Baumeister · Journal of Personality and Social Psychology, 2011", p(7, "pesquisadores"), x, y + 560, tam=20)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "plano", d=-.5), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 truque 1: 5 minutos
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("truque 1: só *5 min*", t + .05, x, y - 560, tam=96, tema=True)
q.foto("cronometro5", t + .35, x - 220, y - 150, 330, rot=-4, tema=True)
q.num("5 min", p(8, "cinco", d=-.3), x + 260, y - 260, tam=140, cor=R)
q.add("elipse", p(8, "cinco", d=.1), x + 260, y - 240, rx=200, ry=105, cor=R, lw=5, d=.4)
seta(p(8, "começou", d=-.3), [[x + 200, y - 100], [x + 130, y + 20], [x + 60, y + 110]], cor=B, lw=3)
q.gif(M_FESTA, p(8, "fechar", d=-.4), x + 250, y + 230, 300, tema=True)
q.txt("começou?\n*quer fechar*", p(8, "ciclo", d=-.2), x - 220, y + 270, tam=46)
q.tag("dica de divulgação · Catraca Livre, out/2026", p(8, "minutos"), x, y + 560, tam=24)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "ciclo", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 truque 2: lista
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("truque 2: *lista*", t + .05, x, y - 560, tam=100, tema=True)
q.add("cartao", t + .35, x - 230, y - 150, w=420, pad=26, tam=36, titulo="LISTA", ct=B, rot=-2,
      linhas=["1. pagar conta", "2. abrir relatório", "3. ligar pro Zé"], tema=True)
q.traco("pessoa", p(9, "descansar", d=-.5), x + 260, y - 120, 300, lw=3, tema=True)
q.ok(p(9, "escreve", d=-.1), x - 90, y - 230)
q.car("PAPEL GUARDA", p(9, "guarda", d=-.1), x - 200, y + 270, tam=48, rot=-5)
seta(p(9, "cabeça", d=-.4), [[x - 40, y + 190], [x + 80, y + 240], [x + 200, y + 190]], cor=B, lw=3)
q.txt("cabeça *livre*", p(9, "descansar", d=-.1), x + 40, y + 400, tam=50)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "papel", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "qual", d=-.2)
q.revela(tr, "qual você começa *hoje*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
