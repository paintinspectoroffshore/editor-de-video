# NINGUÉM SABE A HORA — PADRÃO 01 (lote Jesus × tecnologia, vídeo 4). Imagem única: circular e REMARCAR a data.
# Modelo: 00-Sistema/02-Templates/padrao01_montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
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


# 0 gancho: +100 datas, 0 acertos
x, y = q.cel(0, 0)
q.txt("+100 datas\n*0 acertos*", 0, x, y - 575, tam=92, tema=True)
q.obj("relogio", .15, x - 200, y - 40, 420, tema=True)
q.car("ERROU", .45, x + 260, y - 250, tam=62, rot=-8)
q.traco("ampulheta", .6, x + 300, y + 20, 240, lw=3)
q.gif("206_confuso_mulher_fazendo_contas", 1.1, x + 230, y + 330, 300, base="calculando o fim", tema=True)
seta(1.5, [[x - 60, y + 200], [x + 20, y + 300], [x + 70, y + 330]])
q.car("0 / 100", p(0, "zero", d=-.15), x - 200, y + 330, tam=58, rot=6)
q.som(p(0, "zero", d=-.1), E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 Jesus: ninguém sabe (Mt 24:36)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("ninguém *sabe*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("jesus_oliveiras.jpg", t + .35, x - 170, y - 140, 600, rot=-2, tema=True)
q.car("MATEUS 24:36", p(1, "avisado", d=-.1), x + 300, y - 400, tam=42, rot=8)
q.traco("livro_aberto", p(1, "dia", d=-.2), x + 300, y + 260, 260, lw=3)
q.tag("nem os anjos", p(1, "anjos", d=-.15), x - 200, y + 330, tam=44)
seta(p(1, "ninguém", d=-.1), [[x + 160, y + 200], [x + 210, y + 250], [x + 240, y + 270]])
q.tag("Mateus 24:36 · Bíblia (Almeida Revista e Atualizada)", p(1, "anjos", d=-.3), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "ninguém", d=-.3), 0, 1, 1.0, dy=90, d=2.2, e="lin")

# 2 mesmo assim: a gente circula a data (Camping 2011, remarcou)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a gente *circula a data*", t + .05, x, y - 560, tam=74, tema=True)
q.num("21/05", p(2, "circular", d=-.2), x + 270, y - 360, tam=100, cor=R, circ=p(2, "circular", d=.25))
q.imp("camping_outdoor.jpg", p(2, "pastor", d=-.35), x - 170, y - 40, 560, rot=-2, tema=True)
q.tag("US$ 5 mi+ em outdoors", p(2, "milhões", d=-.1), x - 170, y + 270, tam=34)
q.gif("016_reacao_homem_encarando_fundo_azul", p(2, "veio", d=-.25), x + 300, y + 60, 280, base="cadê o fim?")
q.car("REMARCADO", p(2, "remarcou", d=-.1), x + 180, y + 370, tam=54, rot=-6)
q.traco("microfone", p(2, "pastor", d=.1), x - 400, y + 420, 180, lw=3)
q.tag("Harold Camping, 2011 · NPR · Christian Post", p(2, "outubro", d=-.3), x, y + 560, tam=24)
q.som(p(2, "remarcou", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "pastor", d=-.3), 0, 2, 1.0, dy=90, d=2.6, e="lin")

# 3 hoje a data vem da tecnologia: IA fora de controle em 2027
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a data agora é *da IA*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("p_ia2027.jpg", t + .35, x + 150, y - 170, 580, rot=1, tema=True)
q.traco("robo", p(3, "relatório", d=-.2), x - 370, y - 230, 220, lw=3)
q.num("2027", p(3, "vinte", d=-.3), x - 200, y + 170, tam=150, cor=R, circ=p(3, "sete", d=.05))
q.gif("142_medo_sapo_roendo_unhas", p(3, "controle", d=-.2), x + 280, y + 300, 280, base="eu lendo o relatório")
q.tag("AI 2027 · AI Futures Project · Olhar Digital", p(3, "controle", d=.1), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "relatório", d=-.2), 1, 2, 1.0, dy=90, d=2.4, e="lin")

# 4 e adivinha? o autor remarcou pra 2034
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o autor *remarcou*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_2034.jpg", t + .35, x + 240, y - 160, 440, rot=2, tema=True)
q.tag("2027", p(4, "autor", d=-.1), x - 220, y - 280, tam=100, risca=p(4, "remarcou", d=.15))
q.num("2034", p(4, "trinta", d=-.25), x - 200, y + 20, tam=160, cor=R, circ=p(4, "quatro", d=.05))
q.car("ADIADO", p(4, "trinta", d=-.1), x + 250, y + 300, tam=58, rot=-8)
q.traco("ampulheta", p(4, "adivinha", d=-.1), x - 390, y + 340, 190, lw=3)
q.tag("Olhar Digital · Fast Company Brasil · jan/2026", p(4, "quatro", d=-.2), x, y + 560, tam=24)
q.som(p(4, "remarcou", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-40, d=2.4, e="lin")

# 5 desfecho: Jesus mandou vigiar; quem olha o fim esquece de viver o meio
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("vigiar, *não adivinhar*", t + .05, x, y - 560, tam=76, tema=True)
q.traco("olho", t + .35, x - 230, y - 250, 340, lw=3)
q.car("VIGIAI", p(5, "vigiar", d=-.1), x + 250, y - 280, tam=64, rot=-6)
q.lin(p(5, "fim", d=-.3), [[x - 420, y + 180], [x + 420, y + 180]], cor="grafite", lw=4, d=.6)
q.tag("início", p(5, "fim", d=-.2), x - 400, y + 250, tam=36)
q.tag("fim", p(5, "fim", d=-.1), x + 400, y + 250, tam=36)
q.ok(p(5, "meio", d=-.15), x, y + 180)
q.car("VOCÊ ESTÁ AQUI", p(5, "meio", d=-.1), x, y + 340, tam=46, rot=-3)
q.tag("Mateus 24:42 · Bíblia (ARA)", p(5, "vigiar", d=.2), x, y + 560, tam=24)
q.som(p(5, "meio", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.4, e="lin")

# 6 pergunta (revela) + CTA (o CTA entra no "nome", não no "segue": sem buraco parado no começo do CTA)
tr = p(6, "amanhã", d=-.3)
q.revela(tr, "o que você *tá adiando*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
