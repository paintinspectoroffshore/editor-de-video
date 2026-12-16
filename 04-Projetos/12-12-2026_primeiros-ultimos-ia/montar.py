# OS PRIMEIROS SERÃO OS ÚLTIMOS — PADRÃO 01 (lote Jesus × tecnologia, vídeo 5). Imagem única: a FILA que virou.
# Modelo: 04-Projetos/12-12-2026_ninguem-sabe-a-hora/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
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


# 0 gancho (4+ itens em 0–3 s): a IA cumpriu uma frase de Jesus
x, y = q.cel(0, 0)
q.txt("a IA cumpriu\n*uma frase de Jesus*", 0, x, y - 575, tam=84, tema=True)
q.obj("robo", .1, x - 200, y - 40, 420, tema=True)
q.car("INESPERADO", .5, x + 250, y - 280, tam=52, rot=-8)
q.traco("pergaminho", .8, x + 300, y + 10, 230, lw=3)
q.gif("018_reacao_mulher_surpresa", 1.2, x + 230, y + 330, 290, base="Jesus e IA?", tema=True)
seta(1.6, [[x - 40, y + 200], [x + 30, y + 290], [x + 80, y + 320]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 a frase: parábola da vinha, os primeiros serão últimos (Mt 20:16)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("os primeiros *serão últimos*", t + .05, x, y - 560, tam=68, tema=True)
q.imp("vinha.jpg", t + .35, x - 170, y - 150, 600, rot=-2, tema=True)
q.car("MATEUS 20:16", p(1, "vinha", d=-.1), x + 300, y - 400, tam=42, rot=8)
q.traco("cacho_uva", p(1, "último", d=-.2), x + 320, y + 230, 230, lw=3)
q.tag("último → 1º a receber", p(1, "recebeu", d=-.1), x - 190, y + 300, tam=38)
seta(p(1, "fecha", d=-.1), [[x - 60, y + 360], [x + 80, y + 420], [x + 200, y + 430]])
q.tag("Mateus 20:1-16 · Bíblia (Almeida Revista e Atualizada)", p(1, "últimos", d=-.2), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "fecha", d=-.3), 0, 1, 1.0, dy=90, d=2.2, e="lin")

# 2 o que todos esperavam (braçal primeiro) × a fila virou
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a fila *virou*", t + .05, x, y - 560, tam=96, tema=True)
q.gif("065_robo_filme_robos_marchando", t + .35, x - 220, y - 220, 380, base="vem pelo braçal?", tema=True)
q.tag("1º: trabalho braçal", p(2, "braçal", d=-.2), x + 220, y - 260, tam=40, risca=p(2, "virou", d=.1))
q.traco("escada", p(2, "máquina", d=-.1), x + 260, y - 20, 260, lw=3)
q.car("A FILA VIROU", p(2, "virou", d=-.1), x - 60, y + 260, tam=66, rot=-5)
seta(p(2, "virou", d=.2), [[x + 260, y + 130], [x + 180, y + 200], [x + 120, y + 220]])
q.som(p(2, "virou", d=-.1), E + "impact.wav", .13, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "só", d=-.2), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 prova: OpenAI, quanto maior o salário maior a exposição; matemático 100% × encanador 0%
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("salário alto = *mais exposto*", t + .05, x, y - 560, tam=64, tema=True)
q.add("cartao", t + .35, x - 40, y - 300, w=620, titulo="estudo da OpenAI", linhas=["com a Univ. da Pensilvânia", "março de 2023", "maior salário → mais exposição"], tam=30, tema=True)
q.car("SALÁRIO ↑  RISCO ↑", p(3, "exposição", d=-.1), x + 40, y - 20, tam=46, rot=-4)
q.som(p(3, "exposição", d=-.05), E + "impact.wav", .11, dur=.5)
q.tag("matemático", p(3, "matemático", d=-.1), x - 250, y + 120, tam=40)
q.num("100%", p(3, "matemático", d=.1), x - 250, y + 190, tam=130, cor=R, circ=p(3, "cento", d=-.1))
q.tag("encanador", p(3, "encanador", d=-.1), x + 250, y + 120, tam=40)
q.num("0%", p(3, "zero", d=-.25), x + 250, y + 190, tam=130, cor=B, circ=p(3, "zero", d=.1))
q.traco("calculadora", p(3, "salário", d=-.2), x + 400, y - 220, 170, lw=3)
q.tag("\"GPTs are GPTs\" · OpenAI e Univ. da Pensilvânia, 2023", p(3, "zero", d=.15), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "salário", d=-.2), 1, 2, 1.08, dy=110, d=4.2, e="lin")

# 4 prova BR + autoridade: ESPM; Hinton, "a boa aposta é ser encanador"
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("no Brasil *também*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_espm.jpg", t + .35, x - 140, y - 270, 560, rot=-1, tema=True)
q.imp("hinton.jpg", p(4, "hinton", d=-.2), x - 230, y + 160, 330, rot=-3, tema=True)
q.tag("Geoffrey Hinton", p(4, "hinton", d=.1), x - 230, y + 380, tam=32)
q.imp("encanador.jpg", p(4, "aposta", d=-.2), x + 240, y + 110, 290, rot=3)
q.car("VIRE ENCANADOR", p(4, "encanador", d=-.1), x + 230, y + 390, tam=44, rot=-6)
q.traco("fone", p(4, "pais", d=-.2), x + 400, y - 120, 170, lw=3)
q.tag("ESPM/PRISMA com PNAD 2025 · Hinton, Diary of a CEO, jun/2025", p(4, "encanador", d=.1), x, y + 560, tam=22)
q.som(p(4, "encanador", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "hinton", d=-.3), 1, 1, 1.0, dy=90, d=2.4, e="lin")

# 5 desfecho: não vira a mesa de quem usa as mãos; vira a de quem se achava insubstituível
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("quem se achava *insubstituível*", t + .05, x, y - 560, tam=58, tema=True)
q.obj("maleta", t + .35, x - 230, y - 200, 360, tema=True)
q.traco("mao", p(5, "mãos", d=-.2), x + 260, y - 260, 230, lw=3)
q.tag("insubstituível", p(5, "insubstituível", d=-.1), x - 220, y + 120, tam=56, risca=p(5, "insubstituível", d=.35))
q.gif("201_confuso_homem_esfregando_o_rosto", p(5, "vira", d=-.1), x + 240, y + 200, 300, base="eu e meu MBA")
q.som(p(5, "insubstituível", d=.3), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.4, e="lin")

# 6 pergunta (revela) + CTA (a câmera do CTA anda sozinha, quadro.py 12/12/2026)
tr = p(6, "você", d=-.3)
q.revela(tr, "começo ou *fim da fila*?", tam=140)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
