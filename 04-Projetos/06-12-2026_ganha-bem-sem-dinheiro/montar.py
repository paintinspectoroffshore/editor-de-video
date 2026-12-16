# FUSÃO 01 + ref. 70 (mesa vista de cima): quadro do 01 deitado em 3D (incl), itens pousam com sombra,
# fio PONTILHADO azul só nos temas, objetos de mesa na borda; na revela a câmera endireita e recua. Rode da raiz:
#   python 04-Projetos/06-12-2026_ganha-bem-sem-dinheiro/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 2800  # 2 linhas × 3 colunas (6 células)
q = Quadro(A, continuo=True, temas=True, fio=8, calma=1.0, lento=1.0, incl=44, pont=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3 = "239_e_dinheiro", "175_surpresa_homem_chocado_maos_na_cabeca", "032_desenho_esqueleto_dancando"

# objetos de mesa (ref. 70): já estão na mesa, na borda do quadro, sem fio
q.foto("xicara", 0, 3150, 250, 260, rot=8, fio=False)
q.foto("postit", 0, 140, 1570, 200, rot=-9, fio=False)
q.foto("moedas", 0, 3140, 2660, 170, rot=0, fio=False)
q.foto("calculadora", 0, 165, 2635, 165, rot=-7, fio=False)

# 0 gancho: ganhar mais ≠ ficar rico
x, y = q.cel(0, 0); t = 0
q.txt("ganhar mais ≠\nficar *rico*", 0, x, y - 560, tam=96)
q.foto("contracheque", .3, x - 120, y - 120, 520, rot=-4, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("MITO", p(0, "não", d=-.05), x - 120, y - 120, tam=90, rot=-10)
q.cam(p(0, "não", d=-.1), 0, 0, 1.18, dx=-120, dy=-140, d=.2)
q.foto("carteira", p(0, "rico", d=-.2), x + 300, y + 280, 330, rot=6)
q.gif(M1, p(0, "motivo", d=-.3), x - 250, y + 340, 320, base="o salário indo embora")
q.som(p(0, "nome", d=-.3), E + "whoosh.wav", .1, dur=.5)
q.cam(0, 0, 0, 1.25, dy=-200, d=.01); q.cam(.3, 0, 0, 1.0, dx=160, dy=-60, d=.2)  # gancho: câmeras rápidas
q.cam(.55, 0, 0, 1.12, dx=-140, dy=-100, d=.2)
q.cam(p(0, "rico", d=-.1), 0, 0, 1.15, dx=180, dy=180, d=.2); q.cam(p(0, "rico", d=.35), 0, 0, 1.1, dx=-200, dy=-60, d=.2)
q.cam(p(0, "motivo", d=-.7), 0, 0, 1.2, dx=-220, dy=260, d=.2)
q.cam(p(0, "motivo", d=-.3), 0, 0, 1.0, dy=110, d=.25)

# 1 o padrão de vida sobe junto
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o padrão *sobe junto*", t + .05, x, y - 560, tam=92)
q.txt("salário ↑", t + .35, x - 300, y - 370, tam=70, cor=B)
q.foto("carro", p(1, "carro", d=-.25), x - 200, y - 150, 480, rot=-3, tema=True)
q.foto("apartamento", p(1, "apartamento", d=-.25), x + 300, y - 60, 320, rot=3)
q.foto("delivery", p(1, "delivery", d=-.25), x, y + 330, 380, rot=-2)
q.txt("todo *dia*", p(1, "dia", d=-.2), x + 330, y + 360, tam=58)
q.som(p(1, "carro", d=-.1), E + "pop.wav", .1, dur=.4)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "apartamento", d=-.2), 0, 1, 1.0, dy=110)

# 2 inflação do estilo de vida
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*inflação* do\nestilo de vida", t + .05, x, y - 560, tam=92, tema=True)
q.foto("balao", t + .35, x - 180, y - 60, 400, rot=-2)
q.txt("o gasto\n*engole*\no aumento", p(2, "engolir", d=-.3), x + 290, y + 40, tam=62)
q.tag("Forbes Brasil, out/2025", p(2, "inflação"), x, y + 560, tam=28)
q.som(p(2, "engolir", d=-.1), E + "impact.wav", .12, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "gasto", d=-.2), 0, 2, 1.0, dy=90)

# 3 82% das famílias endividadas; 79% na faixa de 5 a 10 SM
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("famílias *endividadas*", t + .05, x, y - 560, tam=88)
q.num(82, p(3, "82%", d=-.25), x - 170, y - 330, suf="%", tam=220, cor=R, d=.35, tema=True)
q.txt("(81,6%)", p(3, "famílias", d=-.1), x - 170, y - 70, tam=46)
q.foto("contas", t + .35, x + 300, y - 280, 300, rot=4)
q.txt("ganha de 5 a 10\n*salários mínimos*", p(3, "cinco", d=-.2), x - 140, y + 110, tam=54)
q.num(79, p(3, "79%", d=-.25), x - 140, y + 330, suf="%", tam=150, cor=R, d=.3)
q.gif(M2, p(3, "79%", d=.1), x + 330, y + 260, 290, base="até quem ganha bem")
q.tag("CNC/Peic, out/2026", p(3, "resultado"), x, y + 560, tam=28)
q.som(p(3, "82%", d=-.1), E + "hit.wav", .15, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "famílias", d=-.1), 1, 2, 1.12, dx=-160, dy=-240, d=.5)
q.cam(p(3, "estão", d=.1), 1, 2, 1.05, dx=200, dy=-200, d=.9); q.cam(p(3, "cinco", d=-.3), 1, 2, 1.0, dy=90)

# 4 riqueza é o que sobra
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("riqueza é o que *sobra*", t + .05, x, y - 560, tam=78, tema=True)
q.tag("quanto entra", p(4, "entra", d=-.1), x - 250, y - 330, tam=66, risca=p(4, "entra", d=.3), rot=-3)
q.foto("cofrinho", p(4, "sobra", d=-.3), x + 150, y + 40, 420, rot=3)
q.txt("quanto *sobra*", p(4, "sobra", d=-.1), x + 150, y + 330, tam=70)
q.som(p(4, "entra", d=.3), E + "zap.wav", .1, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-60, d=.7)

# 5 a saída: metade do aumento guardada antes de ver; paga você primeiro
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a *saída*", t + .05, x, y - 560, tam=104)
q.txt("veio aumento?", p(5, "aumento", d=-.2), x, y - 365, tam=66)
q.traco("dinheiro", p(5, "metade", d=-.2), x - 260, y - 150, 230, lw=5)
q.txt("*metade* vai\npro cofre antes", p(5, "metade", d=-.1), x + 160, y - 160, tam=58)
q.resgate("PAGA VOCÊ", p(5, "paga", d=-.1), x, y + 140, tam=96)
q.txt("*primeiro*", p(5, "primeiro", d=-.2), x - 140, y + 300, tam=86, tema=True)
q.gif(M3, p(5, "primeiro", d=.1), x + 330, y + 400, 260, base="eu com sobra no fim do mês")
q.som(p(5, "paga", d=-.1), E + "sting.wav", .14, dur=.7)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "metade", d=-.2), 1, 0, 1.1, dy=-150, d=.6)
q.cam(p(5, "ver", d=-.1), 1, 0, 1.05, dx=120, dy=-60, d=.8); q.cam(p(5, "paga", d=-.3), 1, 0, 1.0, dy=90)

for c in q.C: c["z"] = round(c["z"] * .84, 3)  # câmera mais alta: mostra a mesa e os objetos (ref. 70)
q.revela(p(6, "nome", d=-.1), "riqueza é o que *sobra*", tam=190)
q.C[-1].update(z=.29, y=555)  # quadro inteiro mais baixo: o card do CTA fica acima dele, sem cobrir nada
q.salvar(cta=p(6, "segue", d=-.1), ctaY=505)
