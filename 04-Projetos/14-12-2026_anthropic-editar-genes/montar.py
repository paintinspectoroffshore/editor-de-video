# Anthropic e a edição de genes — PADRÃO 01-B (fala real numa TV; 14/12/2026)
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 FALA REAL desde o 1º quadro: texto do dono + TV com o trecho do 60 Minutes
x, y = q.cel(0, 0)
q.txt("O CEO da Anthropic diz que\neles encontraram *possíveis*\n*novas formas* de editar e\nreparar genes usando I.A", -2, x, y - 570, tam=62, vel=60)
q.fala("dario", 0, x, y + 85, 850, ini=0, dur=23.8, moldura="tv", seco=True,
       fonte="Dario Amodei · 60 Minutes, CBS News · 13/12/2026", tf=30, tl=44,
       leg=[(0, 1.9, "Olha o que o CEO da Anthropic disse"),
            (1.9, 4.5, "sobre a IA editando genes:"),
            (4.5, 8.3, "A inteligência artificial pode curar doenças."),
            (8.3, 11.45, "E agora, eu estou muito empolgado com isso,"),
            (11.45, 15.15, "chegamos ao ponto em que dá pra avançar de verdade na biologia."),
            (15.15, 17.4, "Encontramos possíveis novos mecanismos"),
            (17.4, 19.75, "para edição e reparo de genes."),
            (19.75, 23.8, "E vamos lançar um monte de outras coisas.")])
q.tag("tradução e dublagem", 4.4, x, y + 468, tam=30, fio=False)
q.car("POSSÍVEIS", 15.9, x - 20, y + 552, tam=46, rot=-6)
q.traco("lapis_gene", .5, x - 350, y + 510, 140, lw=3)
q.gif("009_reacao_loira_analisando", 1.7, x + 360, y + 525, 160)
q.som(0, E + "boom_grave.wav", .10, dur=.6)
q.cam(0, 0, 0, .99, d=.01)
q.cam(.05, 0, 0, 1.02, d=17.5, e="lin")

# 1 quem falou
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quem *falou*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("dario.jpg", t + .3, x - 200, y - 170, 480, rot=-2, tema=True)
q.tag("Dario Amodei · CEO da Anthropic", p(1, "dario", d=-.1), x, y + 170, tam=44, rot=2, fio=False)
q.traco("poltrona_entrevista", t + .5, x + 290, y - 180, 320, lw=3, fio=False)
q.tag("frame: 60 Minutes / CBS News", t + 1.1, x, y + 320, tam=26)
q.cam(t, 0, 1, 1.0, dy=-60)

# 2 o quê: o DNA como livro de receitas
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o DNA é um *livro*", t + .05, x, y - 560, tam=92, tema=True)
q.traco("livro_genes", t + .35, x - 250, y - 200, 420, lw=3, tema=True)
q.num("3", p(2, "tres", d=-.15), x + 260, y - 280, tam=220, cor=B)
q.txt("bilhões\nde letras", p(2, "bilhoes", d=-.1), x + 260, y - 15, tam=56, cor=B)
q.traco("letra_trocada", p(2, "uma", d=-.2), x - 220, y + 260, 340, lw=3, tema=True)
q.gif("200_confuso_mulher_desconfiada_de_perto", p(2, "doenca", d=-.4), x + 260, y + 270, 360, base="uma letrinha...", tema=True)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "letra", d=-.3), 0, 2, 1.05, dy=100, d=3.0, e="lin")

# 3 como: editar = consertar (CRISPR)
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("editar = *consertar*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("lab.jpg", t + .35, x - 260, y - 230, 360, rot=-3, tema=True)
q.traco("tesoura_genes", p(3, "crispr", d=-.3), x + 230, y - 180, 440, lw=3)
q.car("CRISPR", p(3, "crispr", d=.1), x + 250, y + 100, tam=62, rot=-5)
q.tag("a “tesoura” do DNA", p(3, "tesoura", d=-.1), x - 240, y + 100, tam=42, rot=2)
q.traco("fago_bacteria", p(3, "estudo", d=-.3), x, y + 370, 360, lw=3)
q.tag("nasceu da defesa de bactérias", p(3, "bacterias", d=-.3), x, y + 580, tam=30)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "ferramenta", d=-.2), 1, 2, 1.04, dy=100, d=4.0, e="lin")

# 4 e a IA? o que a empresa já mostrou (setembro)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("onde entra a *IA*", t + .05, x, y - 560, tam=92, tema=True)
q.traco("pilha_genomas", t + .4, x, y - 250, 340, lw=3)
q.tag("procura em genomas", p(4, "genomas", d=-.1), x, y - 55, tam=38, rot=-2)
q.imp("p_gizmodo.jpg", p(4, "setembro", d=-.2), x, y + 190, 960, rot=1, tema=True)
q.tag("Gizmodo Brasil · 24/09/2026", p(4, "setembro", d=.4), x, y + 432, tam=28)
q.imp("fago.jpg", p(4, "virus", d=-.2), x - 290, y + 600, 240, rot=-4)
q.tag("vírus de bactéria (foto real)", p(4, "virus", d=.3), x + 180, y + 560, tam=34, rot=2)
q.car("PARECIDO", p(4, "parecido", d=-.2), x + 300, y - 270, tam=48, rot=8)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "genomas", d=-.2), 1, 1, 1.0, dy=110, d=4.5, e="lin")

# 5 calma: o que ainda não está provado
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("mas *calma*", t + .05, x, y - 560, tam=108, tema=True)
q.traco("tubo_duvida", t + .35, x - 260, y - 240, 380, lw=3, tema=True)
q.tag("função desconhecida", p(5, "sabe", d=-.1), x - 250, y - 10, tam=40, rot=-2)
q.traco("revisao_pendente", p(5, "revisao", d=-.3), x + 260, y - 220, 380, lw=3)
q.tag("sem revisão de pares", p(5, "cientistas", d=-.3), x + 220, y + 25, tam=34, rot=2)
q.traco("tartaruga_ciencia", p(5, "outros", d=-.2), x - 260, y + 270, 380, lw=3, tema=True)
q.tag("ciência anda devagar", p(5, "outros", d=.4), x - 260, y + 430, tam=34, rot=-2)
q.traco("remedio_ainda_nao", p(5, "curado", d=-.6), x + 250, y + 250, 360, lw=3, tema=True)
q.car("NINGUÉM FOI CURADO", p(5, "curado", d=-.2), x + 40, y + 530, tam=56, rot=-4)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "revisao", d=-.2), 1, 0, 1.04, dy=80, d=4.0, e="lin")

# 6 conclusão / pergunta (revela) + CTA
tr = q.ini[6] - .1
q.revela(tr, "a *IA* nos seus *genes*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "segue", d=-.1), duracaoMax=70.0)
