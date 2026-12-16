# MESA 70 NA ÍNTEGRA (opuscar 70 desktop-flythrough) com a cor/legenda/letra do padrão 01: esteira de papel pontilhada na mesa cinza,
# cartões com espessura e sombra longa, anel de impacto, moedinha pixel (voxel) saltando de parada em parada, pílulas de passo
# em pé, câmera de plano único (desliza baixo, orbita, chicoteia entre paradas, sobe para ler) e no fim recua sobre a mesa inteira
# com a placa de título caindo. Mesma voz e tempo do 87. Rode da raiz:  python 04-Projetos/06-12-2026_ganha-bem-mesa70/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 2800  # 2 linhas × 3 colunas
BAIXO, LER = 54, 30  # inclinação: câmera baixa deslizando · subida para ler (ref. 70: 20–45° e 55–70° de elevação)
q = Quadro(A, continuo=True, temas=True, fio=8, calma=1.0, lento=1.0, incl=BAIXO, pont=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M2, M3, M4 = "236_e_carrinho", "131_raiva_biscoito_com_taco", "244_e_suor_frio", "243_e_cara_de_dinheiro"
I = q.ini

# objetos de mesa (ref. 70: caneta, fones, óculos, clipes) já na esteira, na borda, sem fio
q.foto("caneta", 0, 3140, 300, 300, rot=-35, fio=False)
q.foto("oculos", 0, 170, 1580, 240, rot=12, fio=False)
q.foto("fones", 0, 3130, 2620, 210, rot=8, fio=False)
q.foto("clipes", 0, 170, 2640, 150, rot=-10, fio=False)

# 0 gancho: ganhar mais ≠ ficar rico
x, y = q.cel(0, 0); t = 0
q.txt("ganhar mais ≠\nficar *rico*", 0, x, y - 560, tam=96)
q.foto("holerite", .3, x - 120, y - 130, 480, rot=-4, tema=True, card=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("MITO", p(0, "não", d=-.05), x - 120, y - 130, tam=90, rot=-10)
q.traco("cifrao", p(0, "rico", d=-.2), x + 320, y + 230, 230, lw=6, cor=R)
q.gif(M1, p(0, "motivo", d=-.3), x - 250, y + 330, 300, base="o carrinho do mês")
q.som(p(0, "nome", d=-.3), E + "whoosh.wav", .1, dur=.5)
q.cam(0, 0, 0, 1.25, dy=-200, d=.01, rot=-8); q.cam(.3, 0, 0, 1.0, dx=160, dy=-60, d=.2, rot=5)  # gancho: câmeras rápidas
q.cam(.55, 0, 0, 1.12, dx=-140, dy=-100, d=.2, rot=-4)
q.cam(p(0, "rico", d=-.1), 0, 0, 1.15, dx=180, dy=180, d=.2, rot=6); q.cam(p(0, "rico", d=.35), 0, 0, 1.1, dx=-200, dy=-60, d=.2, rot=-5)
q.cam(p(0, "motivo", d=-.7), 0, 0, 1.2, dx=-220, dy=260, d=.2, rot=4)
q.cam(p(0, "motivo", d=-.3), 0, 0, 1.0, dy=110, d=.25, rot=-3)
q.pilula(1, "SALÁRIO", .5, x - 330, y - 650, ate=I[1] + .2)

# 1 o padrão de vida sobe junto
x, y = q.cel(0, 1); t = I[1]
q.txt("o padrão *sobe junto*", t + .05, x, y - 560, tam=92)
q.txt("salário ↑", t + .35, x - 300, y - 370, tam=70, cor=B)
q.foto("chave_carro", p(1, "carro", d=-.25), x - 300, y + 20, 230, rot=-6, tema=True, card=True)
q.foto("predio", p(1, "apartamento", d=-.25), x + 300, y - 60, 300, rot=3)
q.foto("pizza", p(1, "delivery", d=-.25), x + 60, y + 320, 330, rot=-2)
q.txt("todo *dia*", p(1, "dia", d=-.2), x + 330, y + 360, tam=58)
q.som(p(1, "carro", d=-.1), E + "pop.wav", .1, dur=.4)
q.cam(t, 0, 1, 1.0, dy=-90, d=.4, rot=9); q.cam(t + .45, 0, 1, 1.02, dy=-80, d=1.2, rot=-3)  # chicote inclinando na curva + órbita lenta
q.cam(p(1, "apartamento", d=-.2), 0, 1, 1.0, dy=110, rot=4)
q.pilula(2, "PADRÃO", t + .3, x + 330, y - 650, ate=I[2] + .2)

# 2 inflação do estilo de vida
x, y = q.cel(0, 2); t = I[2]
q.txt("*inflação* do\nestilo de vida", t + .05, x, y - 560, tam=92, tema=True)
q.foto("balao", t + .35, x - 180, y - 60, 380, rot=-2)
q.txt("o gasto\n*engole*\no aumento", p(2, "engolir", d=-.3), x + 290, y + 40, tam=62)
q.gif(M2, p(2, "gasto", d=-.1), x + 300, y + 380, 260, base="o gasto vindo atrás")
q.tag("Forbes Brasil, out/2025", p(2, "inflação"), x, y + 560, tam=28)
q.som(p(2, "engolir", d=-.1), E + "impact.wav", .12, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90, d=.4, rot=-9); q.cam(t + .45, 0, 2, 1.03, dy=-70, d=1.1, rot=3)
q.cam(p(2, "gasto", d=-.2), 0, 2, 1.0, dy=110, rot=-4)
q.pilula(3, "INFLAÇÃO", t + .3, x - 300, y - 680, ate=I[3] + .2)

# 3 82% das famílias endividadas; 79% na faixa de 5 a 10 SM — câmera sobe para ler
x, y = q.cel(1, 2); t = I[3]
q.txt("famílias *endividadas*", t + .05, x, y - 560, tam=88)
q.num(82, p(3, "82%", d=-.25), x - 170, y - 330, suf="%", tam=220, cor=R, d=.35, tema=True)
q.txt("(81,6%)", p(3, "famílias", d=-.1), x - 170, y - 45, tam=46)
q.foto("boletos", t + .35, x + 300, y - 280, 300, rot=4)
q.txt("ganha de 5 a 10\n*salários mínimos*", p(3, "cinco", d=-.2), x - 140, y + 110, tam=54)
q.num(79, p(3, "79%", d=-.25), x - 140, y + 330, suf="%", tam=150, cor=R, d=.3)
q.gif(M3, p(3, "79%", d=.1), x + 330, y + 270, 240, base="até quem ganha bem")
q.tag("CNC/Peic, out/2026", p(3, "resultado"), x, y + 560, tam=28)
q.som(p(3, "82%", d=-.1), E + "hit.wav", .15, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90, d=.45, rot=8, incl=LER); q.cam(p(3, "famílias", d=-.1), 1, 2, 1.12, dx=-60, dy=-240, d=.5, rot=2, incl=LER)
q.cam(p(3, "estão", d=.1), 1, 2, 1.05, dx=200, dy=-200, d=.9, rot=-3, incl=LER); q.cam(p(3, "cinco", d=-.3), 1, 2, 1.0, dy=90, rot=2, incl=LER)
q.pilula(4, "DÍVIDA", t + .3, x + 330, y - 650, ate=I[4] + .2)

# 4 riqueza é o que sobra
x, y = q.cel(1, 1); t = I[4]
q.txt("riqueza é o que *sobra*", t + .05, x, y - 560, tam=78, tema=True)
q.tag("quanto entra", p(4, "entra", d=-.1), x - 250, y - 330, tam=66, risca=p(4, "entra", d=.3), rot=-3)
q.foto("pote", p(4, "sobra", d=-.3), x + 150, y + 60, 250, rot=3, card=True)
q.txt("quanto *sobra*", p(4, "sobra", d=-.1), x + 150, y + 330, tam=70)
q.som(p(4, "entra", d=.3), E + "zap.wav", .1, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-60, d=.45, rot=-8); q.cam(t + .5, 1, 1, 1.04, dy=-40, d=1.3, rot=3)
q.pilula(5, "SOBRA", t + .3, x - 330, y - 650, ate=I[5] + .2)

# 5 a saída: metade do aumento guardada antes de ver; paga você primeiro
x, y = q.cel(1, 0); t = I[5]
q.txt("a *saída*", t + .05, x, y - 560, tam=104)
q.txt("veio aumento?", p(5, "aumento", d=-.2), x, y - 365, tam=66)
q.foto("cofre", p(5, "metade", d=-.2), x - 280, y - 140, 260, rot=-4)
q.txt("*metade* vai\npro cofre antes", p(5, "metade", d=-.1), x + 160, y - 160, tam=58)
q.resgate("PAGA VOCÊ", p(5, "paga", d=-.1), x, y + 140, tam=96)
q.txt("*primeiro*", p(5, "primeiro", d=-.2), x - 140, y + 300, tam=86, tema=True)
q.gif(M4, p(5, "primeiro", d=.1), x + 330, y + 400, 230, base="eu no fim do mês")
q.som(p(5, "paga", d=-.1), E + "sting.wav", .14, dur=.7)
q.cam(t, 1, 0, 1.0, dy=-90, d=.45, rot=9); q.cam(p(5, "metade", d=-.2), 1, 0, 1.1, dy=-150, d=.6, rot=2)
q.cam(p(5, "ver", d=-.1), 1, 0, 1.05, dx=120, dy=-60, d=.8, rot=-4); q.cam(p(5, "paga", d=-.3), 1, 0, 1.0, dy=90, rot=3)
q.pilula(6, "SAÍDA", t + .3, x + 330, y - 650, ate=I[6] + .1)

# moedinha: o dinheiro do salário que passeia pela mesa (salta na troca de cena, a câmera chicoteia junto)
x0, y0 = q.cel(0, 0)
q.mascote([(.45, x0 + 250, y0 + 20),
           (I[1] + .05, 1650 + 90, 992 + 130),
           (I[2] + .05, 2710 - 330, 992 + 330),
           (I[3] + .05, 2710 + 130, 2137 - 160),
           (I[4] + .05, 1650 - 230, 2137 + 140),
           (I[5] + .05, 590 + 430, 2137 - 250),
           (p(6, "nome", d=.35), 2780, 430)],
          px=11, aperta=[p(3, "82%", d=.05)], grande=[p(6, "nome", d=.8), 2.6])

for c in q.C: c["z"] = round(c["z"] * .9, 3); c["y"] -= 230  # conteúdo no meio da tela (inclinado, o alvo fica abaixo)
q.revela(p(6, "nome", d=-.1), "riqueza é o que *sobra*", tam=185, placa=True)
q.C[-1].update(z=.29, y=900, i=34, r=-2)  # recua sobre a mesa inteira, ainda inclinada (ref. 70)
q.salvar(cta=p(6, "segue", d=-.1), ctaY=505, mesa=1)
