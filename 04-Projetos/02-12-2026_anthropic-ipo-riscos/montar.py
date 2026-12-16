# Padrão 01 (Quadro), tom irônico. Rode da raiz: python 04-Projetos/02-12-2026_anthropic-ipo-riscos/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
FS = "S-1/A da Anthropic na SEC, nov/2026"
# 0 gancho: vende ações e avisa do risco existencial
x, y = q.cel(0, 0); t = 0
q.txt("o folheto de venda\n*mais sincero* da história", -2, x, y - 560, tam=70)
q.imp("p_infomoney.jpg", -1, x - 60, y - 150, 720, rot=-2, leg="InfoMoney, 26/10/2026", tl=28, ima="#d9321f")
q.car("COMPRE JÁ", p(0, "vender", d=-.1), x + 150, y + 40, tam=96, rot=-8)
q.foto("dario", p(0, "folheto"), x - 300, y + 250, 360, rot=-2)
q.tag("Dario Amodei, CEO", p(0, "folheto", d=.3), x - 270, y + 470, tam=44, ima="#d9321f")
q.txt("risco\n*existencial*", p(0, "existencial", d=-.25), x + 250, y + 260, tam=96, vel=26)
q.tag("para a humanidade", p(0, "humanidade"), x + 250, y + 525, tam=50, rot=2)
q.cam(0, 0, 0, 1.16, dy=-150, rot=-1.2); q.cam(.4, 0, 0, 1.0, d=1.6, dy=-60); q.cam(p(0, "folheto"), 0, 0, 1.0, dy=60, rot=.5)
# 1 o documento: S-1 na SEC
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("S-1 na *SEC*", t + .05, x - 160, y - 560, tam=110, vel=30)
q.foto("sec", t + .35, x + 230, y - 280, 520, rot=2)
q.tag("xerife da bolsa", p(1, "xerife", d=-.1), x + 245, y - 20, tam=56, ima="#d9321f", rot=-2)
q.txt("*dezenas*\nde páginas\nsó de risco", p(1, "dezenas", d=-.1), x - 260, y - 230, tam=88, vel=30)
for k in range(5):
    q.add("caixa", p(1, "paginas") + k * .12, x - 300 + k * 18, y + 260 - k * 26, w=360, h=230, lw=6, hach="#b9b6ae" if k < 4 else "#d9321f", d=.3)
q.txt("fatores de *risco*", p(1, "documento"), x - 230, y + 450, tam=58)
q.tag("Nasdaq: ANT", p(1, "americana"), x + 250, y + 300, tam=54, rot=2)
q.tag(FS, p(1, "documento"), x, y + 560, tam=30)
q.cam(t, 0, 1, 1.0, dy=-90, rot=.5); q.cam(p(1, "documento"), 0, 1, 1.0, dy=50, rot=-.6)
# 2 autopreservação
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("os modelos *já tentaram*", t + .05, x, y - 560, tam=76, vel=36)
q.imp("desligar.jpg", t + .35, x - 230, y - 250, 480, rot=-3, leg="interruptor de desligar", tl=26)
q.txt("“resistir ao\n*desligamento*”", p(2, "resistir", d=-.1), x + 260, y - 340, tam=70, vel=30)
q.balao("não me desliga", p(2, "desligamento"), x + 250, y - 130, tam=54, rabo="10%")
q.tag("inclusive os dela", p(2, "dela", d=-.1), x - 230, y - 0, tam=50, ima="#d9321f")
q.txt("e algo parecido\ncom *chantagem*", p(2, "parecido"), x - 170, y + 230, tam=80, vel=30)
q.gif("147_susto_streamer_pulando_da_cadeira", p(2, "chantagem"), x + 320, y + 260, 330)
q.tag("Fatores de risco, S-1", p(2, "modelos"), x, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-90, rot=-.5); q.cam(p(2, "parecido", d=-.2), 0, 2, 1.0, dy=60, rot=.5)
# 3 proteções incompletas, nenhuma seguradora
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("proteções *incompletas*", t + .05, x, y - 560, tam=84, vel=36)
q.imp("p_olhar.jpg", t + .35, x - 120, y - 250, 680, rot=-1.5, leg="Olhar Digital, 27/10/2026", tl=28)
q.foto("guarda_chuva", p(3, "desastre"), x + 270, y + 170, 400, rot=6)
q.balao("e o seguro?", p(3, "seguradora", d=-.2), x + 250, y - 60, tam=52, rabo="70%")
q.car("SEM SEGURO", p(3, "nenhuma", d=-.1), x - 140, y + 140, tam=90, rot=-6)
q.txt("talvez nem o\n*setor inteiro*", p(3, "cobrir", d=-.3), x - 250, y + 380, tam=60, vel=34)
q.tag("Fatores de risco, S-1", p(3, "protecoes"), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(3, "desastre", d=-.2), 1, 2, 1.0, dy=60, rot=-.5)
# 4 IA = superinteligência
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("detalhe do *glossário*", t + .05, x, y - 560, tam=84, vel=36)
q.txt("inteligência\nartificial", p(4, "prospecto"), x - 290, y - 300, tam=66, cor=B, vel=34)
q.txt("=", p(4, "superinteligencia", d=-.2), x - 10, y - 300, tam=150, cor=R)
q.txt("*super*\ninteligência", p(4, "superinteligencia"), x + 290, y - 300, tam=66, vel=34)
q.tag("“usamos os termos como sinônimos”", p(4, "sinonimos", d=-.2), x, y - 60, tam=50, rot=-1.5)
q.car("MODÉSTIA: 0", p(4, "modestia", d=-.15), x, y + 200, tam=100, rot=-7)
q.tag("Definições, S-1", p(4, "prospecto"), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-100, rot=-.5); q.cam(p(4, "modestia", d=-.3), 1, 1, 1.0, dy=60, rot=.5)
# 5 as contas
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("as *contas*", t + .05, x - 220, y - 560, tam=110, vel=30)
q.imp("dinheiro.jpg", t + .35, x + 250, y - 230, 440, rot=3, leg="dinheiro de verdade", tl=26)
q.txt("US$ 33,2 bi", p(5, "trinta", d=-.1), x - 230, y - 340, tam=104, cor=B, vel=24); q.txt("de receita", p(5, "receita"), x - 230, y - 220, tam=60)
q.tag("9 meses, até set/2026", p(5, "nove"), x - 210, y - 95, tam=46)
q.num(104, p(5, "cento", d=-.1), x - 20, y + 140, pre="US$ ", suf=" bi", tam=160, cor=R, d=.5)
q.txt("de *prejuízo*", p(5, "prejuizo", d=-.1), x, y + 330, tam=96, vel=30)
q.tag(FS, p(5, "contas"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-100, rot=.5); q.cam(p(5, "cento", d=-.3), 1, 0, 1.0, dy=60, rot=-.5)
# 6 prejuízo de rico
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("*calma*", t + .05, x - 250, y - 560, tam=120, vel=30)
q.gif("030_reacao_rosto_neutro_preto", t + .35, x + 260, y - 400, 300)
q.num(94, p(6, "noventa", d=-.1), x - 200, y - 300, pre="US$ ", suf=" bi", tam=130, cor=R, d=.4)
q.txt("são *contábeis*", p(6, "contabeis", d=-.1), x - 230, y - 160, tam=70, vel=30)
q.tag("sem sair dinheiro do caixa", p(6, "contabeis", d=.4), x - 190, y - 35, tam=40)
q.txt("a empresa ficou\n*valiosa demais*", p(6, "empresa"), x, y + 90, tam=88, vel=30)
q.tag("as notas conversíveis encareceram", p(6, "valiosa"), x, y + 320, tam=40, rot=1)
q.car("PREJUÍZO DE RICO", p(6, "rico", d=-.35), x, y + 430, tam=76, rot=-5)
q.tag(FS, p(6, "noventa"), x, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-100, rot=-.5); q.cam(p(6, "empresa", d=-.2), 2, 0, 1.0, dy=60, rot=.5)
# 7 estreia +17%
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("e a bolsa?", t + .05, x, y - 560, tam=100, vel=36)
q.imp("p_estreia.jpg", t + .35, x, y - 300, 820, rot=-1.5, leg="Times Brasil / CNBC, 19/11/2026", tl=28, ima="#d9321f")
q.imp("nasdaq.jpg", p(7, "nasdaq", d=-.2), x - 270, y + 50, 420, rot=-3, leg="Nasdaq", tl=26)
q.num(17, p(7, "subiu", d=-.1), x + 250, y + 20, pre="+", suf="%", tam=200, cor=B, d=.4)
q.tag("no 1º dia", p(7, "primeiro"), x + 250, y + 250, tam=56)
q.tag("US$ 83 → US$ 97,17", p(7, "dia"), x + 200, y + 370, tam=52, ima="#d9321f", rot=-2)
q.gif("220_comemoracao_grupo_comemorando", p(7, "subiu", d=.3), x - 250, y + 380, 320)
q.cam(t, 2, 1, 1.0, dy=-110, rot=.5); q.cam(p(7, "nasdaq", d=-.3), 2, 1, 1.0, dy=60, rot=-.5)
# 8 o mercado entendeu: compra
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("o mercado leu:", t + .05, x, y - 560, tam=90, vel=40)
q.txt("“risco para a\nhumanidade”", t + .3, x, y - 360, tam=86, vel=34)
q.lin(p(8, "entendeu", d=-.1), [[x - 330, y - 360], [x + 330, y - 372]], cor=R, lw=12, d=.25)
q.foto("touro", p(8, "entendeu"), x - 150, y + 150, 560, rot=-2)
q.car("COMPRA!", p(8, "compra", d=-.15), x + 150, y + 330, tam=100, rot=-9)
q.cam(t, 2, 2, 1.0, dy=-60, rot=-.4)
# 9 revelação + CTA
q.revela(q.ini[9] - .1, "*risco* ou *compra*?", tam=270)
q.salvar(cta=p(9, "segue", d=-.1))
