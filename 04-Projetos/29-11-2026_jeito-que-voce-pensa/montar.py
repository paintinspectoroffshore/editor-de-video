# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/29-11-2026_jeito-que-voce-pensa/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho
x, y = q.cel(0, 0)
q.txt("o maior obstáculo\nda sua vida", -2, x, y - 565, tam=100)
q.foto("pug", -1, x - 30, y + 0, 540, rot=-2)
q.balao("sou eu?", p(0, "vida"), x + 340, y - 260, tam=72, rabo="15%", rot=4)
q.foto("cerebro", p(0, "jeito", d=-.1), x + 300, y + 300, 270, rot=8)
q.txt("o jeito que\nvocê *pensa*", p(0, "jeito"), x - 160, y + 300, tam=112, vel=40)
q.cam(0, 0, 0, 1.18, dy=-110, rot=-1.2); q.cam(.4, 0, 0, 1.0, d=1.8, dy=10)
# 1 teste
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("teste *rápido*", t + .05, x, y - 560, tam=120, vel=40)
q.foto("cheetah", t + .5, x + 130, y - 285, 520, rot=-2)
q.add("cota", p(1, "taco"), x - 400, y - 50, x2=x + 400, y2=y - 50, d=.5)
q.txt("taco + bola = R$ 1,10", p(1, "taco"), x, y - 180, tam=82, cor=B, vel=40)
q.lin(p(1, "taco", 2), [[x - 400, y + 150], [x + 300, y + 150]], lw=34, cor="#b5803f", d=.4)
q.add("ima", p(1, "bola", 2, d=-.2), x + 390, y + 150, s=80, cor="#e8e4da")
q.txt("taco = bola + R$ 1", p(1, "taco", 2), x, y + 205, tam=82, vel=34)
q.txt("bola = *?*", p(1, "quanto"), x, y + 350, tam=150, vel=16)
q.cam(t, 0, 1, 1.02, dy=-70, rot=.6); q.cam(p(1, "taco", 2, d=-.3), 0, 1, 1.0, dy=30, rot=-.6)
# 2 resposta
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("10 centavos?", t + .3, x, y - 560, tam=130, vel=24)
q.lin(p(2, "relaxa"), [[x - 380, y - 480], [x + 380, y - 500]], cor=R, lw=12, d=.25)
q.foto("burro", t + .55, x - 270, y - 110, 300, rot=-2)
q.balao("eu errei\ntambém", p(2, "relaxa", d=.1), x + 200, y - 270, tam=66, rabo="10%", rot=3)
q.num(50, p(2, "mais"), x + 210, y - 130, pre="> ", suf="%", tam=150, d=.6)
for k, (w, s) in enumerate((("harvard", "Harvard"), ("mit", "MIT"), ("princeton", "Princeton"))): q.tag(s, p(2, w), x + 210, y + 90 + k * 95, tam=48, rot=(-1) ** k * 2)
q.txt("errou", p(2, "errou"), x - 270, y + 130, tam=96, cor=R)
q.add("elipse", p(2, "cinco"), x, y + 465, rx=330, ry=95, d=.4)
q.txt("R$ 0,05", p(2, "cinco", d=-.1), x, y + 385, tam=140, cor=B, vel=24)
q.tag("Frederick, 2005, citado por Kahneman", p(2, "também"), x, y + 590, tam=28)
q.cam(t, 0, 2, 1.0, dy=-70, rot=-.6); q.cam(p(2, "metade"), 0, 2, 1.0, dy=20, rot=.6)
# 3 livro
x, y = q.cel(1, 2); t = q.ini[3]
q.foto("coruja", t + .3, x - 280, y - 150, 420)
q.balao("eu li", p(3, "conta"), x - 60, y - 430, tam=66, rabo="15%")
q.add("caixa", t + .5, x - 20, y - 330, w=430, h=560, cor=G, hach="#d9d5ca", lw=8, d=.6)
q.txt("*rápido*\ne\ndevagar", p(3, "rápido", d=-1.7), x + 195, y - 280, tam=104, vel=30)
q.txt("2011", p(3, "devagar"), x + 195, y + 120, tam=70, cor=B)
q.txt("Daniel Kahneman", p(3, "daniel"), x, y + 265, tam=100, vel=34)
q.tag("Nobel de Economia, 2002", p(3, "nobel"), x, y + 440, tam=52, ima="#d9321f")
q.cam(t, 1, 2, 1.04, d=.75, dy=-20, rot=.7)
# 4 sistemas
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("sua mente", t + .1, x, y - 565, tam=110, vel=30)
q.foto("cerebro", t + .35, x, y - 310, 270)
q.lin(p(4, "dois"), [[x - 60, y - 160], [x - 250, y - 60]], lw=8, seta=True, d=.25); q.lin(p(4, "dois", d=.15), [[x + 60, y - 160], [x + 250, y - 60]], lw=8, seta=True, d=.25)
q.txt("Sistema 1", p(4, "sistema"), x - 260, y - 50, tam=84, cor=R, vel=40); q.txt("Sistema 2", p(4, "sistema", 2), x + 260, y - 50, tam=84, cor=B, vel=40)
q.foto("cheetah", p(4, "rápido"), x - 235, y + 180, 400, rot=-3)
q.txt("automático,\natalho", p(4, "automático"), x - 240, y + 300, tam=62, vel=20)
q.foto("preguica", p(4, "sistema", 2, d=.2), x + 260, y + 220, 300, rot=3)
q.balao("depois\neu penso", p(4, "preguiça"), x + 330, y + 480, tam=58, rabo="30%", rot=-3)
q.cam(t, 1, 1, 1.0, dy=-50); q.cam(p(4, "sistema"), 1, 1, 1.04, dx=-40, dy=50, rot=-.7); q.cam(p(4, "sistema", 2, d=-.2), 1, 1, 1.04, dx=40, dy=60, rot=.7)
# 5 47%
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("aí vem o *problema*", t + .02, x, y - 560, tam=96, vel=40)
q.foto("gatopc", t + .45, x - 240, y - 170, 350, rot=-3)
q.balao("e se eu virasse\numa nuvem?", p(5, "gente"), x + 240, y - 365, tam=50, rabo="10%")
q.num(47, p(5, "47%"), x + 230, y - 215, suf="%", tam=210, d=.7)
q.txt("do tempo acordado", p(5, "tempo"), x + 230, y + 10, tam=58, vel=40)
q.add("caixa", p(5, "47%", d=.2), x - 430, y + 130, w=404, h=90, hach="#d9321f", d=.4); q.add("caixa", p(5, "47%", d=.4), x - 26, y + 130, w=456, h=90, d=.4)
q.txt("cabeça longe", p(5, "cabeça"), x - 228, y + 235, tam=60, cor=R); q.txt("aqui, agora", p(5, "lugar"), x + 205, y + 235, tam=60)
q.tag("Killingsworth e Gilbert, Science, 2010 (46,9%)", p(5, "estudo"), x, y + 365, tam=32)
q.txt("= menos *feliz*", p(5, "menos"), x, y + 425, tam=110, vel=34)
q.cam(t, 1, 0, 1.0, dy=-70, rot=-.6); q.cam(p(5, "cabeça"), 1, 0, 1.0, dy=40, rot=.6)
# 6 viés
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("viés de *confirmação*", t + .1, x, y - 555, tam=86, vel=30)
q.foto("cerebro", t + .4, x - 290, y - 240, 300, rot=-4)
q.lin(p(6, "procura"), [[x - 110, y - 240], [x + 50, y - 240]], lw=9, seta=True, cor=B, d=.3)
for k in range(9): q.add("ima", p(6, "procura") + k * .07, x + 130 + (k % 3) * 120, y - 350 + (k // 3) * 110, s=60, cor="#d9321f" if k in (0, 4, 5) else "#b9b6ae")
for k in (0, 4, 5): q.add("elipse", p(6, "combina") + .15 * (0, 4, 5).index(k), x + 130 + (k % 3) * 120, y - 350 + (k // 3) * 110, rx=55, ry=52, lw=7, d=.25)
q.txt("só o que combina", p(6, "combina"), x + 235, y - 45, tam=54)
q.foto("betty", p(6, "você", 2), x - 180, y + 290, 540, rot=-2)
q.balao("eu não consigo", p(6, "não"), x + 260, y + 130, tam=62, rabo="12%", rot=2)
q.car("PROVA 1", p(6, "atrás"), x + 300, y + 300, tam=60, rot=-6); q.car("PROVA 2", p(6, "prova"), x + 320, y + 430, tam=60, rot=5)
q.cam(t, 2, 0, 1.0, dy=-80, rot=.6); q.cam(p(6, "você", 2), 2, 0, 1.0, dy=60, rot=-.7)
# 7 hábitos
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("força de vontade?", t + .05, x, y - 555, tam=98, vel=40)
q.foto("caooculos", t + .35, x - 260, y - 140, 350)
q.balao("eu me garanto", p(7, "força"), x + 230, y - 350, tam=58, rabo="10%", rot=3)
q.lin(p(7, "nem"), [[x - 440, y - 490], [x + 440, y - 505]], cor=R, lw=11, d=.25)
q.add("cartao", p(7, "james"), x + 250, y - 110, w=440, pad=30, tam=32, titulo="Hábitos Atômicos", ct=R, rot=3, linhas=["James Clear, 2018"])
for k in range(4): q.lin(p(7, "cai") + k * .13, [[x - 420 + k * 210, y + 170 + k * 70], [x - 210 + k * 210, y + 170 + k * 70], [x - 210 + k * 210, y + 240 + k * 70]], lw=9, d=.2)
q.foto("homem3g", p(7, "cai"), x - 320, y + 95, 56)
q.txt("metas", p(7, "cai", d=-.2), x - 150, y + 90, tam=66)
q.txt("seus *sistemas*", p(7, "sistemas", d=-.2), x - 190, y + 470, tam=90, vel=34)
q.cam(t, 2, 1, 1.0, dy=-70, rot=-.6); q.cam(p(7, "gente"), 2, 1, 1.0, dy=50, rot=.6)
# 8 IA
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("Sistema 2 *de bolso*", t + .1, x, y - 560, tam=92, vel=30)
q.foto("nao", t + .4, x - 290, y - 200, 290, rot=-3)
q.tag("IA", p(8, "artificial"), x - 290, y + 85, tam=64, ima="#1f4fc4")
q.foto("macaco", p(8, "2024"), x + 210, y - 150, 440, rot=1, esp=True)
q.balao("a Terra é plana", p(8, "conversar"), x + 200, y - 395, tam=50, rabo="55%")
q.balao("olha estes dados", p(8, "ia"), x - 30, y + 20, tam=46, rabo="4%", rot=2)
q.num(20, p(8, "20%"), x + 200, y + 100, pre="−", suf="%", tam=190, de=0, d=.6)
q.txt("de crença em\nconspiração", p(8, "crença"), x + 200, y + 300, tam=70, vel=34)
q.add("cota", p(8, "durou"), x - 440, y + 340, x2=x - 60, y2=y + 340, d=.5)
q.txt("2 meses\nou mais", p(8, "dois"), x - 250, y + 365, tam=76, cor=B)
q.tag("Costello, Pennycook e Rand, Science, 2024", p(8, "durou"), x, y + 560, tam=32)
q.cam(t, 2, 2, 1.0, dy=-90, rot=.6); q.cam(p(8, "reduziu"), 2, 2, 1.0, dy=40, rot=-.6)
# 9 produtividade
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("escrever com IA", t + .1, x, y - 555, tam=104, vel=40)
q.foto("robo", t + .4, x - 280, y - 190, 310, rot=-3)
q.num(40, p(9, "40%"), x + 200, y - 390, suf="%", tam=210, d=.5); q.txt("mais rápido", p(9, "rápido"), x + 200, y - 165, tam=80, vel=40)
q.num(18, p(9, "18%"), x + 200, y - 50, suf="%", tam=210, cor=R, d=.5); q.txt("mais qualidade", p(9, "qualidade"), x + 200, y + 175, tam=72, vel=40)
q.foto("cheetah", p(9, "terminou"), x - 60, y + 390, 560, rot=-2)
q.tag("Noy e Zhang, MIT, Science, 2023", p(9, "estudo"), x - 60, y + 560, tam=32)
q.cam(t, 3, 2, 1.0, dy=-30, rot=.5)
# 10 muleta x tutor
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("mas *cuidado*", t + .05, x, y - 560, tam=130, vel=30)
q.lin(t + .4, [[x, y - 390], [x, y + 430]], cor="cinza", dash=True, lw=5, d=.5)
q.txt("muleta", p(10, "muleta"), x - 260, y - 380, tam=108, cor=R); q.foto("preguica", p(10, "alunos"), x - 260, y - 60, 330, rot=-3)
q.balao("faz pra mim", p(10, "usaram"), x - 250, y + 210, tam=54, rabo="50%")
q.car("PIOR", p(10, "pior"), x - 260, y + 360, tam=100, rot=-8)
q.txt("tutor", p(10, "tutor"), x + 260, y - 380, tam=108, cor=B); q.foto("coruja", p(10, "ia", 2), x + 260, y - 60, 330, esp=True)
q.balao("me explica", p(10, "tutor", d=.3), x + 270, y + 210, tam=54, rabo="50%")
q.car("OK", p(10, "desapareceu"), x + 260, y + 360, tam=100, rot=6, cor=B)
q.tag("Bastani e outros, PNAS, 2025", p(10, "prova"), x, y + 540, tam=32)
q.cam(t, 3, 1, 1.0, dy=-50, rot=-.5); q.cam(p(10, "com"), 3, 1, 1.02, dx=20, dy=0, rot=.6)
# 11-12 pergunta certa
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("troca a *pergunta*", t + .1, x, y - 560, tam=98, vel=34)
q.foto("nao", t + .4, x - 320, y - 170, 230, rot=-3)
q.tag("faz pra mim", p(11, "faz"), x + 170, y - 340, tam=70, risca=p(11, "pede"), rot=-2)
q.lin(p(11, "pede"), [[x + 170, y - 260], [x + 170, y - 170]], lw=9, seta=True, d=.25)
q.balao("onde meu raciocínio\nestá errado?", p(11, "onde"), x + 170, y - 60, tam=64, rabo="8%", rot=1)
q.foto("caooculos", p(12, "tecnologia"), x - 300, y + 310, 260, rot=-3)
q.txt("te mostra\ncomo você\n*pensa*", p(12, "mostrar"), x + 170, y + 150, tam=120, vel=28)
q.cam(t, 3, 0, 1.02, dy=-100, rot=.6); q.cam(q.ini[12], 3, 0, 1.02, dy=60, rot=-.6)
# 13 revelação
q.revela(q.ini[13] - .1, "qual *pensamento* te trava?", tam=220)
q.salvar(cta=p(13, "segue", d=-.1))
