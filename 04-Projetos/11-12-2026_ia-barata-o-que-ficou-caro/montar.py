# A IA ficou barata. O que ficou caro em você? — PADRÃO 01 (~90 s, 11 células + revela + CTA).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("inteligência\n*barata*. e você?", 0, x, y - 520, tam=96, tema=True)
q.traco("dinheiro", .25, x - 200, y - 40, 380, lw=4, tema=True)
q.car("BARATA", p(0, "barata", d=-.1), x + 250, y - 200, tam=54, rot=8)
q.gif("239_e_dinheiro", p(0, "caro", d=-.2), x + 220, y + 300, 300, base="grátis?", tema=True)
seta(p(0, "caro", d=.1), [[x + 60, y + 120], [x + 130, y + 220], [x + 170, y + 270]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 MIT / Winston
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *MIT* avisou", t + .05, x, y - 560, tam=100, tema=True)
q.foto("winston", t + .35, x - 200, y - 130, 430, rot=-2, tema=True)
q.imp("mit.jpg", p(1, "professor", d=-.1), x + 230, y + 250, 400, rot=2, leg="MIT", tema=True)
q.tag("Patrick Winston · aula \"Como falar\" · MIT", t + 1.0, x, y + 560, tam=26)
q.txt("*1* falar", p(1, "falar", d=-.1), x + 250, y - 380, tam=50)
q.txt("*2* escrever", p(1, "escrever", d=-.1), x + 250, y - 265, tam=50)
q.txt("*3* ideias", p(1, "ideias", d=-.1), x + 250, y - 150, tam=50)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "habilidade", d=-.2), 0, 1, 1.0, dy=90, d=3.0, e="lin")

# 2 executar
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("você valia por\n*executar*", t + .05, x, y - 520, tam=84, tema=True)
q.foto("escritorio", t + .4, x - 160, y - 100, 420, rot=-1, tema=True)
for k, (w, tx, yy) in enumerate([("texto", "texto", -300), ("código", "código", -220), ("planilha", "planilha", -140), ("roteiro", "roteiro", -60)]):
    q.tag(tx, p(2, w, d=-.1), x + 300, y + yy, tam=44)
seta(p(2, "executar", d=.1), [[x + 140, y + 160], [x + 240, y + 100], [x + 290, y + 0]])
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "planilha", d=-.2), 0, 2, 1.0, dy=90, d=2.6, e="lin")

# 3 abundante
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("executar ficou\n*abundante*", t + .05, x, y - 520, tam=84, tema=True)
q.num("10", p(3, "dez", d=-.1), x - 200, y - 150, tam=220, cor=R, tema=True)
q.tag("opções em 1 minuto", p(3, "minuto", d=-.4), x - 200, y + 90, tam=30)
q.tag("imagem · música · apresentação · contrato", p(3, "imagem", d=-.1), x, y + 330, tam=34, fio=False)
q.add("elipse", p(3, "graça", d=.1), x - 200, y - 100, rx=190, ry=140, cor=R, lw=5, d=.8)
q.txt("rascunho = *R$ 0*", p(3, "rascunho", d=-.1), x + 40, y + 440, tam=70, tema=True)
q.cam(t, 1, 2, 1.0, dy=-90)

# 4 escassez desloca
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("abundância desloca\na *escassez*", t + .05, x, y - 520, tam=76, tema=True)
q.txt("gerar = barato", p(4, "gerar", d=-.1), x - 20, y - 220, tam=84, cor=B, tema=True)
q.txt("*escolher* = caro", p(4, "escolher", d=-.2), x - 20, y - 70, tam=84, tema=True)
q.gif("071_robo_comedia_robo_pensando", p(4, "escolher", d=.3), x + 150, y + 270, 360, tema=True)
seta(p(4, "escolher", d=.1), [[x - 20, y - 150], [x - 20, y - 130]], lw=3)
q.cam(t, 1, 1, 1.0, dy=-90)

# 5 pedir e julgar
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("saber *pedir*.\nsaber *julgar*.", t + .05, x, y - 520, tam=76, tema=True)
q.txt("pedir", p(5, "pedir", d=-.1), x - 300, y - 230, tam=80, cor=B, tema=True)
q.txt("julgar o erro", p(5, "erro", d=-.4), x + 130, y - 230, tam=64, tema=True)
q.txt("isso presta", p(5, "presta", n=1, d=-.2), x - 230, y - 20, tam=66, cor=B)
q.ok(p(5, "presta", n=1, d=.3), x - 30, y - 70)
q.txt("*não* presta", p(5, "presta", n=2, d=-.2), x + 200, y + 110, tam=66)
q.txt("o primeiro resultado\nnão é o *texto bom*", p(5, "texto", d=-.1), x, y + 330, tam=58, tema=True)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "nasce", d=-.3), 1, 0, 1.0, dy=90, d=3.0, e="lin")

# 6 oficina
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("oficina de *graça*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("oficina.jpg", t + .4, x - 140, y - 200, 480, rot=-2, tema=True)
q.foto("mecanico", p(6, "mecânico", d=-.1), x + 310, y + 150, 260, rot=3, tema=True)
q.txt("ferramenta *não* faz mecânico", p(6, "ferramenta", d=-.1), x - 100, y + 280, tam=54)
q.txt("diagnosticar = *caro*", p(6, "diagnosticar", d=-.2), x - 20, y + 420, tam=64, tema=True)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "diagnosticar", d=-.3), 2, 0, 1.0, dy=90, d=2.4, e="lin")

# 7 contraste (exemplo ilustrativo)
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("pedido *vago* ×\n*direcionado*", t + .05, x, y - 520, tam=80, tema=True)
q.txt("\"faz um texto\nsobre vendas\"", p(7, "vago", d=-.1), x - 250, y - 220, tam=50, cor=B, tema=True)
q.txt("contexto\n+ formato\n+ critério", p(7, "direcionado", d=-.1), x + 250, y - 200, tam=50, tema=True)
q.tag("EXEMPLO ILUSTRATIVO · não é resultado medido", t + .6, x, y + 560, tam=26)
seta(p(7, "contexto", d=.1), [[x - 100, y - 100], [x + 0, y - 100], [x + 100, y - 100]], cor=B)
q.cam(t, 2, 1, 1.0, dy=-90)

# 8 mesmo robô, outro diretor
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("mesma IA.\noutro *diretor*", t + .05, x, y - 520, tam=84, tema=True)
q.foto("diretor", t + .4, x - 100, y - 100, 480, rot=-1, tema=True)
q.car("MESMA IA", p(8, "mesma", d=-.1), x + 300, y - 280, tam=44, rot=-7)
q.txt("genérica", p(8, "genérica", d=-.1), x - 260, y + 260, tam=56, cor=B)
q.txt("*usável*", p(8, "usável", d=-.1), x + 160, y + 260, tam=56)
q.gif("230_trabalho_boneco_sinal_de_ok", p(8, "diretor", d=-.4), x + 300, y + 440, 250, tema=True)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "algo", d=-.3), 2, 2, 1.0, dy=90, d=2.0, e="lin")

# 9 especialista
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("acabou o especialista\nde *tarefa*", t + .05, x, y - 520, tam=76, tema=True)
q.traco("cerebro", p(9, "gosto", d=-.5), x - 150, y - 100, 380, lw=4, tema=True)
q.txt("*gosto*", p(9, "gosto", d=-.1), x + 230, y - 280, tam=90)
q.tag("anos de leitura · erro · conversa", p(9, "leitura", d=-.1), x + 20, y + 300, tam=32)
q.cam(t, 3, 2, 1.0, dy=-90)

# 10 3 habilidades
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("3 habilidades *caras*", t + .05, x, y - 560, tam=96, tema=True)
q.txt("*1* falar claro", p(10, "falar", d=-.1), x - 60, y - 360, tam=60, tema=True)
q.txt("*2* escrever claro", p(10, "escrever", d=-.1), x - 60, y - 250, tam=60, tema=True)
q.txt("*3* repertório\npra julgar", p(10, "repertório", d=-.1), x - 60, y - 40, tam=60, tema=True)
q.gif("227_trabalho_alien_na_obra", p(10, "bonita", d=-.6), x + 120, y + 300, 300, base="resposta bonita", tema=True)
q.cam(t, 3, 1, 1.0, dy=-90)

# 11 revela (pergunta) + 12 CTA
tr = p(11, "julgar", d=-1.2)
q.revela(tr, "falar, escrever\nou *julgar*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(12, "segue", d=-.1))
