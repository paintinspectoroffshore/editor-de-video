# IA: MAIS FRACO OU MAIS FORTE — PADRÃO 01 (lote 5, vídeo 7). Imagem única: o HALTER.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
from PIL import Image
_imp = q.imp


def _foto(src, t, x, y, w, **k):  # foto com altura ≤ 400: não invade o título
    im = Image.open(os.path.join(q.F, src))
    _imp(src, t, x, y + 25, min(w, int(400 * im.width / im.height)), **k)


q.imp = _foto


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("mais fraco\nou *mais forte*?", 0, x, y - 575, tam=88, tema=True)
q.obj("cerebro", .1, x - 230, y - 60, 280)
q.car("DEPENDE", .5, x + 250, y - 300, tam=58, rot=-8)
q.traco("halter", .7, x + 260, y - 30, 250, lw=3, tema=True)
q.gif("225_trabalho_homem_digitando_furioso", .9, x + 30, y + 330, 430, base="pensa por mim!", tema=True)
seta(1.5, [[x - 230, y + 110], [x - 160, y + 250], [x - 130, y + 300]])
q.car("E VOCÊ?", 1.9, x - 290, y + 330, tam=60, rot=10)
q.traco("halter", 2.3, x + 340, y + 330, 200, lw=3)
q.som(1.9, E + "impact.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Rm 12:2
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("renove *a mente*", t + .05, x, y - 560, tam=94, tema=True)
q.imp("biblia.jpg", t + .35, x - 90, y - 200, 600, rot=-2, tema=True)
q.car("ROMANOS 12:2", p(1, "escreveu", d=.1), x + 260, y - 10, tam=44, rot=8)
q.traco("pergaminho", p(1, "transformaivos", d=-.2), x - 320, y + 210, 220, lw=3)
q.tag("transformai-vos", p(1, "renovação", d=-.4), x + 90, y + 210, tam=50)
q.tag("Romanos 12:2 · Bíblia", p(1, "mente", d=0), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "transformaivos", d=-.1), 0, 1, 1.06, dy=100, d=3.5, e="lin")

# 2 MIT
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o estudo do *MIT*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("eeg.jpg", t + .35, x - 60, y - 220, 600, rot=1, tema=True)
q.car("54 PESSOAS", p(2, "escreveu", d=-.2), x + 270, y - 20, tam=44, rot=7)
q.traco("lupa_doc", p(2, "teve", d=-.2), x - 320, y + 160, 220, lw=3)
q.tag("menos atividade no cérebro", p(2, "cérebro", d=-.4), x + 80, y + 150, tam=42)
q.num("83%", p(2, "oito", d=-.3), x - 200, y + 330, tam=130, cor=R, circ=p(2, "lembravam", d=.1))
q.tag("não citou o próprio texto", p(2, "frase", d=-.3), x + 190, y + 360, tam=36)
q.gif("173_inteligente_cerebro_um_por_cento", p(2, "próprio", d=-.2), x + 20, y + 455, 170)
q.tag("MIT Media Lab, 2025 (preprint, sem revisão)", p(2, "texto", d=.1), x, y + 560, tam=24)
q.som(p(2, "oito", d=-.2), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "teve", d=-.1), 0, 2, 1.06, dy=100, d=5.0, e="lin")

# 3 Harvard
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("já em *Harvard*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("harvard.jpg", t + .35, x + 60, y - 210, 600, rot=-1, tema=True)
q.traco("robo", p(3, "tutor", d=-.3), x - 310, y + 190, 220, lw=3)
q.num("2x+", p(3, "dobro", d=-.3), x + 90, y + 200, tam=180, cor=B, circ=p(3, "dobro", d=.1))
q.tag("aprenderam em física", p(3, "física", d=-.3), x + 90, y + 430, tam=44)
q.tag("Kestin e outros, Scientific Reports, 2025", p(3, "física", d=.1), x, y + 560, tam=24)
q.som(p(3, "dobro", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "alunos", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 a mesma ferramenta
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*mesma*\nferramenta", t + .05, x, y - 555, tam=96, tema=True)
q.obj("ia", t + .3, x, y - 150, 340)
q.tag("menos cérebro", p(4, "dois", d=-.4), x - 240, y + 200, tam=44)
q.tag("o dobro", p(4, "resultados", d=-.1), x + 230, y + 260, tam=50)
seta(t + .9, [[x - 90, y + 40], [x - 200, y + 90], [x - 240, y + 150]])
seta(t + 1.3, [[x + 90, y + 40], [x + 200, y + 110], [x + 230, y + 210]], cor=B)
q.cam(t, 1, 1, 1.0, dy=-60, d=1.4, e="lin")

# 5 a diferença
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("com você ou\n*no seu lugar*?", t + .05, x, y - 555, tam=84, tema=True)
q.imp("estudando.jpg", t + .3, x - 80, y - 155, 540, rot=-2, tema=True)
q.tag("com você", p(5, "pensa", d=-.2), x - 230, y + 180, tam=52)
q.tag("no seu lugar", p(5, "lugar", d=-.4), x + 200, y + 300, tam=52)
q.traco("balanca_justica", p(5, "ou", d=-.3), x + 290, y + 50, 200, lw=3)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.5, e="lin")

# 6 desfecho (revela) + CTA
tr = p(6, "academia", d=-.5)
q.revela(tr, "academia ou *cadeira de rodas*?", tam=104)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.car("E VOCÊ?", p(6, "Qual", d=-.2), q.cel(1, 1)[0], q.cel(1, 1)[1] + 520, tam=130, rot=-6)
q.som(p(6, "Qual", d=-.1), E + "impact.wav", .12, dur=.5)
q.salvar(cta=p(7, "nome", d=-.1))
