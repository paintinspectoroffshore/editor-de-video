# À IMAGEM E SEMELHANÇA — PADRÃO 01 (lote Jesus × tecnologia, vídeo 7). Imagem única: o ESPELHO.
# Modelo: 04-Projetos/12-12-2026_lavar-os-pes/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
# Ritmo: 2º q.cam de cada cena começa cedo e dura >= 4 s (sem trecho morto).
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


# 0 gancho (4+ itens em 0–3 s): pela 1ª vez criamos algo à nossa imagem
x, y = q.cel(0, 0)
q.txt("à nossa\n*imagem*", 0, x, y - 575, tam=96, tema=True)
q.obj("cabeca", .1, x - 220, y - 60, 300)
q.car("PELA 1ª VEZ", .5, x + 250, y - 300, tam=52, rot=-8)
q.traco("olho", .7, x + 260, y - 40, 260, lw=3, tema=True)
q.gif("092_robo_real_atlas_001_virando", 1.2, x + 50, y + 330, 320, base="oi, criador", tema=True)
seta(1.5, [[x - 220, y + 130], [x - 150, y + 260], [x - 120, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 como: Gn 1:27 ↔ a IA leu tudo o que escrevemos (15 tri)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Deus → nós → *IA*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("adao.jpg", t + .35, x - 120, y - 260, 640, rot=-2, tema=True)
q.car("GÊNESIS 1:27", p(1, "imagem", d=-.2), x + 250, y - 90, tam=44, rot=8)
q.traco("livro_aberto", p(1, "lendo", d=-.3), x - 330, y + 120, 260, lw=3)
q.imp("p_llama.jpg", p(1, "meta", d=-.3), x + 200, y + 120, 480, rot=2)
q.num("15 tri", p(1, "quinze", d=-.1), x - 250, y + 360, tam=120, cor=B, circ=p(1, "texto", d=-.1))
q.tag("Gênesis 1:27 · Meta, Llama 3, abr/2024 · Olhar Digital", p(1, "texto", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "homem", d=-.1), 0, 1, 1.09, dy=130, d=7.0, e="lin")
q.som(p(1, "escreveu", d=-.1), E + "impact.wav", .1, dur=.4)
q.car("TUDO", p(1, "tudo", d=-.1), x - 330, y - 10, tam=50, rot=-8)

# 2 herdou o pior: Amazon rebaixava "mulheres"
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("herdou *tudo*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_amazon.jpg", t + .35, x - 60, y - 230, 640, rot=1, tema=True)
q.traco("lupa_doc", p(2, "contratar", d=-.2), x - 330, y + 160, 240, lw=3)
q.tag("mulheres", p(2, "mulheres", d=-.3), x + 170, y + 160, tam=60, risca=p(2, "mulheres", d=.2))
q.car("REBAIXADO", p(2, "rebaixava", d=-.1), x + 200, y + 330, tam=54, rot=-6)
q.tag("Reuters, out/2018 · Oficina da Net", p(2, "mulheres", d=.2), x, y + 560, tam=26)
q.som(p(2, "rebaixava", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "amazon", d=-.1), 0, 2, 1.05, dy=100, d=4.0, e="lin")

# 3 mais rápido: Tay em menos de um dia
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("menos de *1 dia*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_tay.jpg", t + .35, x + 100, y - 170, 540, rot=-1, tema=True)
q.traco("robo", p(3, "robô", d=-.2), x - 360, y + 100, 240, lw=3)
q.traco("relogio", p(3, "dia", d=-.2), x + 330, y + 160, 200, lw=3, cor=R)
q.gif("211_vergonha_mao_na_testa", p(3, "racista", d=-.2), x - 60, y + 300, 300, base="Microsoft, 2016", tema=True)
q.tag("Microsoft, Tay, mar/2016 · Olhar Digital", p(3, "ar", d=.1), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "twitter", d=-.1), 1, 2, 1.06, dy=100, d=4.0, e="lin")

# 4 em escala: UNESCO 4x
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("em *escala*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("p_unesco.jpg", t + .35, x - 120, y - 170, 430, rot=1, tema=True)
q.num("4x", p(4, "quatro", d=-.1), x - 260, y + 180, tam=150, cor=R, circ=p(4, "mais", d=-.2))
q.tag("trabalho doméstico", p(4, "doméstico", d=-.2), x + 200, y + 140, tam=40)
q.traco("pessoa", p(4, "mulheres", d=-.2), x + 330, y + 340, 200, lw=3)
q.tag("UNESCO, mar/2024 (Llama 2) · MobileTime", p(4, "mais", d=.1), x, y + 560, tam=26)
q.som(p(4, "quatro", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "unesco", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 virada: ela é um espelho
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("é um *espelho*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("espelho.jpg", t + .3, x - 180, y - 150, 460, rot=-2, tema=True)
q.gif("052_robo_filme_exmachina_tocando_rosto", p(5, "espelho", d=-.4), x + 250, y - 60, 300, base="sou eu?")
q.traco("mascara", p(5, "inventou", d=-.1), x + 280, y + 300, 220, lw=3)
q.car("NÃO INVENTOU", p(5, "nada", d=-.1), x - 160, y + 330, tam=48, rot=-5)
q.som(p(5, "espelho", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=3.0, e="lin")

# 6 desfecho (revela) + CTA (câmera do CTA anda sozinha)
tr = p(6, "pergunta", d=-.2)
q.revela(tr, "a IA vai ser boa? *e nós?*", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
