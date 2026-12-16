# O AGENTE DE DOIS CHEFES — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua).
# Até 40 s: 6 células (quadro.H = 3250) + revela. Universo: primeiro dia do estagiário num escritório cheio de bilhetes.
# Traços finos novos em finos_30.ts. Fala 7 divide a última célula (metade de baixo) e a revela abre em "aprova".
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


# 0 gancho: crachá com dois chefes, grande; 5 itens nos 3 s; câmera recua devagar
x, y = q.cel(0, 0)
q.txt("dois *chefes*", 0, x, y - 530, tam=100, tema=True)
q.traco("cracha_dois_chefes", .05, x - 130, y + 10, 800, lw=3, tema=True)
q.imp("chefe_chapeu.jpg", .12, x + 300, y + 90, 460, rot=3)
q.car("QUEM É ESSE?", .5, x + 230, y - 150, tam=62, rot=8)
q.traco("bilhete_chao", .9, x + 330, y + 400, 280, lw=3)
q.tag("o bilhete", 1.4, x + 330, y + 540, tam=30)
q.tag("chefe nº 2: ???", 2.0, x - 130, y + 470, tam=32)
seta(p(0, "deles", d=.1), [[x + 190, y + 440], [x + 100, y + 330]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.4, de=(-100, -170, 1.22), ate=(90, 60, .96))

# 1 o estagiário que obedece qualquer bilhete
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o estagiário *obedece*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("estagiario_bilhetes", t + .35, x - 40, y - 10, 800, lw=3, tema=True)
q.tag("obedece tudo", p(1, "obedece", d=.1), x + 300, y - 200, tam=32, fio=False)
q.txt("bilhete = *ordem*", p(1, "bilhete", d=-.1), x + 20, y + 450, tam=62, cor=R, fio=False)
seta(p(1, "chão", d=.1), [[x + 250, y + 400], [x + 160, y + 380]])
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "obedece", d=-.1), 0, 1, 1.06, dy=100, d=4.2, e="lin")

# 2 a ordem escondida atrás da tarja, num comentário de fórum
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ordem *escondida*", t + .05, x, y - 560, tam=80, tema=True)
q.traco("comentario_tarja", t + .4, x - 40, y - 10, 900, lw=3, tema=True)
q.car("TESTE", p(2, "testou", d=-.1), x - 330, y + 330, tam=46, rot=-8)
q.tag("só o agente enxerga", p(2, "escondeu", d=.1), x - 120, y - 345, tam=28)
q.tag("teste de pesquisadores, sem vítima real", p(2, "comentário", d=0), x, y + 480, tam=30)
q.tag("Brave, ago/2025", p(2, "Brave", d=.2), x, y + 560, tam=28)
seta(p(2, "ordem", d=.1), [[x + 230, y + 300], [x + 150, y + 190]])
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "escondeu", d=-.2), 0, 2, 1.06, dy=100, d=4.4, e="lin")

# 3 a pessoa pede um resumo; o agente lê o bilhete e troca de chefe
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("trocou de *chefe*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("pedido_resumo", t + .4, x - 240, y - 90, 520, lw=3, tema=True)
q.traco("estagiario_troca", p(3, "leu", d=-.2), x + 195, y - 30, 600, lw=3, tema=True)
q.clipe("pediu", t + .9, x - 305, y + 290, 380, 4.0, leg="só pedi um resumo", tema=True)
q.car("TROCOU DE CHEFE", p(3, "trocou", d=-.1), x + 270, y + 480, tam=40, rot=-6)
seta(p(3, "resume", d=.1), [[x - 100, y - 30], [x + 20, y - 40]])
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "leu", d=-.2), 1, 2, 1.06, dy=100, d=3.6, e="lin")

# 4 o estrago: o código de acesso sai no envelope e chega ao estranho
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("código de *acesso*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("envelope_codigo", t + .4, x - 215, y - 20, 560, lw=3, tema=True)
q.traco("estranho_capuz", p(4, "entregou", d=-.5), x + 265, y + 30, 520, lw=3, tema=True)
q.tag("e-mail da pessoa", p(4, "e-mail", d=.1), x - 215, y + 300, tam=32)
q.imp("env.jpg", p(4, "Abriu", d=.5), x - 335, y + 440, 330, rot=-3)
q.imp("estranho.jpg", p(4, "código", d=.3), x + 365, y + 420, 240, rot=4)
q.car("ENTREGOU", p(4, "entregou", d=.1), x + 95, y + 490, tam=44, rot=-5)
seta(p(4, "código", d=.1), [[x + 70, y - 150], [x + 200, y - 120]])
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "código", d=-.1), 1, 1, 1.06, dy=100, d=3.8, e="lin")

# 5 era só um teste: injeção de prompt e a cura pela metade (metade de cima da última célula)
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("injeção de *prompt*", t + .05, x, y - 560, tam=76, tema=True)
q.traco("seringa_bilhete", t + .35, x - 120, y - 195, 520, lw=3, tema=True)
q.traco("frasco_cura", t + .6, x + 310, y - 200, 420, lw=3, tema=True)
q.car("TESTE", p(5, "injeção", d=.4), x - 370, y - 75, tam=40, rot=-8)
q.tag("Brave, ago/2025 · OpenAI, dez/2025", p(5, "completa", d=.1), x - 130, y + 15, tam=26, fio=False)
q.txt("cura *pela metade*", p(5, "cura", d=-.2), x + 330, y + 5, tam=36, cor=R, fio=False)
q.car("AINDA NÃO RESOLVIDO", p(5, "ainda", d=-.1), x + 280, y + 100, tam=30, rot=5)
q.cam(t, 1, 0, 1.0, dy=-90)
q.cam(p(5, "ainda", d=-.6), 1, 0, 1.07, dy=40, d=2.4, e="lin")

# 6 a regra: chave da casa inteira × chave só; você aprova (metade de baixo)
t6 = q.ini[6]
q.imp("chaves.jpg", t6 + .2, x - 270, y + 330, 400, rot=-2)
q.tag("a chave da casa inteira", p(6, "casa", d=.1), x - 270, y + 510, tam=28)
q.traco("chave_so", p(6, "importante", d=-.2), x + 250, y + 300, 430, lw=3)
q.tag("uma chave só", p(6, "pergunta", d=0), x + 250, y + 440, tam=30)
q.car("VOCÊ APROVA", p(6, "aprova", d=-.1), x + 240, y + 530, tam=52, rot=-5)
q.cam(t6 + .1, 1, 0, 1.0, dy=300, d=1.6)

# revela + CTA: câmera contínua na revela (2 movimentos lentos)
tr = p(6, "aprova", d=-.2)
q.revela(tr, "você *aprova*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
zr = q.z_rev * 1.22
q.C.append(dict(t=round(tr + 1.9, 3), d=3.6, x=quadro.W / 2 - 70, y=1350, z=round(zr, 3), r=0, i=0, e="lin"))
q.C.append(dict(t=round(tr + 5.6, 3), d=3.6, x=quadro.W / 2 + 70, y=1900, z=round(zr, 3), r=0, i=0, e="lin"))
q.salvar(cta=p(7, "segue", d=-.1))
