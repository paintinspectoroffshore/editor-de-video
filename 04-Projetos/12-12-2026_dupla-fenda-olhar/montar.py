# DUPLA FENDA E O OLHAR — PADRÃO 01 (lote 5, vídeo 5). Imagem única: o OLHO / a lamparina.
# Modelo: 04-Projetos/12-12-2026_tesouro-internet-apaga/montar.py.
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


# 0 gancho
x, y = q.cel(0, 0)
q.txt("medir muda o\n*resultado*", 0, x, y - 575, tam=86, tema=True)
q.obj("atomo", .1, x - 220, y - 60, 320)
q.car("A FÍSICA PROVOU", .5, x + 210, y - 300, tam=44, rot=-7)
q.traco("olho_regua", .7, x + 260, y - 100, 270, lw=3, tema=True)
q.gif("133_medo_gato_olhos_arregalados", .6, x + 40, y + 330, 310, base="tô só olhando", tema=True)
q.traco("celular_olho", 1.7, x - 310, y + 230, 200, lw=3)
q.gif("111_engracado_gato_andando_em_pe", 1.9, x + 300, y + 260, 170, base="sem pensar?", tema=True)
q.som(1.7, E + "impact.wav", .1, dur=.4)
q.cam(0, 0, 0, 1.3, dy=-260, d=.05); q.cam(.3, 0, 0, 1.0, d=1.0); q.cam(1.5, 0, 0, 1.22, dy=180, d=1.1); q.cam(2.7, 0, 0, 1.0, d=.6)
seta(1.5, [[x - 220, y + 120], [x - 170, y + 250], [x - 130, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 dupla fenda
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*dupla* fenda", t + .05, x, y - 560, tam=100, tema=True)
q.imp("fenda.jpg", t + .35, x - 80, y - 240, 560, rot=-2, tema=True)
q.traco("fenda_dupla", p(1, "elétron", d=-.3), x - 100, y + 200, 380, lw=3)
q.car("SEM MEDIR: ONDA", p(1, "onda", d=-.3), x + 200, y + 90, tam=40, rot=-6)
q.tag("mediu: vira partícula", p(1, "medir", d=-.2), x + 100, y + 440, tam=36)
seta(p(1, "medir", d=.1), [[x + 320, y + 140], [x + 360, y + 290], [x + 250, y + 390]], cor=R)
q.tag("Young, c. 1801 · Hitachi (Tonomura), elétrons um a um, 1989", p(1, "passou", d=-.1), x, y + 560, tam=23)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "elétron", d=-.1), 0, 1, 1.06, dy=110, d=4.0, e="lin")

# 2 atenção: medir não é pensar
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*atenção*", t + .05, x, y - 560, tam=110, tema=True)
q.imp("young.jpg", t + .35, x - 220, y - 180, 300, rot=2, tema=True)
q.tag("Thomas Young, c. 1801", t + 1.0, x - 220, y + 60, tam=28)
q.traco("olho_regua", p(2, "medir", d=-.2), x + 250, y - 200, 260, lw=3)
q.tag("medir com aparelho", p(2, "aparelho", d=-.3), x + 120, y + 170, tam=44)
q.tag("pensar positivo", p(2, "pensar", d=-.2), x + 90, y + 320, tam=44, risca=p(2, "positivo", d=.1))
q.som(p(2, "aparelho", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "medir", d=-.1), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 Mt 6:22
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("Jesus *disse*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("lamparina.jpg", t + .35, x + 40, y - 220, 420, rot=-1, tema=True)
q.car("A LÂMPADA SÃO OS OLHOS", p(3, "lâmpada", d=-.3), x, y + 250, tam=40, rot=-4)
q.traco("lampada_olho", p(3, "corpo", d=-.3), x - 320, y + 100, 210, lw=3)
q.traco("olho_regua", p(3, "olhos", d=-.3), x + 290, y + 390, 220, lw=3)
q.tag("Mateus 6:22 · Bíblia (Almeida Revista e Atualizada)", p(3, "olhos", d=.1), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "lâmpada", d=-.4), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 o app mede
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o *app*\nmede", t + .05, x, y - 560, tam=104, tema=True)
q.imp("rolando.jpg", t + .35, x - 100, y - 150, 520, rot=1, tema=True)
q.traco("celular_olho", p(4, "mede", d=-.2), x + 310, y + 100, 220, lw=3)
q.gif("016_reacao_homem_encarando_fundo_azul", p(4, "assiste", d=-.3), x + 200, y + 310, 270, base="vi tudo")
q.car("E MUDA A TELA", p(4, "muda", d=-.3), x - 180, y + 300, tam=46, rot=-5)
q.tag("TikTok, jun/2020: ver o vídeo até o fim pesa muito", p(4, "mostra", d=-.2), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "aplicativo", d=-.2), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("olhar\n*decide*", t + .05, x, y - 560, tam=110, tema=True)
q.imp("olho.jpg", t + .3, x - 60, y - 90, 560, rot=-2, tema=True)
q.car("O QUE VOCÊ VÊ", p(5, "vê", d=-.3), x + 100, y + 240, tam=52, rot=-6)
seta(p(5, "decide", d=-.1), [[x - 280, y + 250], [x - 250, y + 340], [x - 130, y + 380]], cor=B)
q.traco("lampada_olho", p(5, "olha", d=-.2), x + 240, y + 390, 200, lw=3)
q.som(p(5, "decide", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "olhou", d=-.6)
q.revela(tr, "você olhou pra *onde* hoje?", tam=106)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
