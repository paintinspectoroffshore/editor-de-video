# NINGUÉM NA CHAMADA ERA REAL — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua + objetos 3D).
# Lote 4 (Jesus × tecnologia), vídeo 3. ≤40 s: 6 células + revela. Metáfora única: o rosto (máscara) × o fruto.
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


# 0 gancho: US$ 25 mi numa chamada em que ninguém era real
x, y = q.cel(0, 0)
q.txt("ninguém era\n*real*", 0, x, y - 560, tam=96, tema=True)
q.imp("chamada.jpg", .15, x - 160, y - 90, 600, rot=-2, tema=True)
q.traco("mascara", .7, x + 330, y - 330, 210, lw=3)
q.num("US$ 25 mi", p(0, "milhões", d=-.2), x + 40, y + 270, tam=120, cor=R, circ=p(0, "dólares", d=.1))
q.car("FALSO", p(0, "ninguém", d=-.15), x + 290, y - 60, tam=64, rot=-8)
seta(p(0, "chamada", d=-.1), [[x + 260, y + 220], [x + 240, y + 120], [x + 200, y + 40]])
q.tag("Arup · Hong Kong · jan/2024 · via Canaltech", p(0, "real", d=-.3), x, y + 560, tam=26)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 como: rosto certo, voz certa, 15 transferências
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("rosto certo,\n*voz certa*", t + .05, x, y - 575, tam=84, tema=True)
q.imp("p_arup.jpg", t + .35, x - 120, y - 110, 600, rot=1, tema=True)
q.traco("videochamada", p(1, "diretor", d=-.2), x + 370, y - 130, 200, lw=3)
q.ok(p(1, "rosto", d=.1), x + 280, y - 300)
q.ok(p(1, "voz", d=.1), x + 380, y - 300)
q.num(15, p(1, "quinze", d=-.15), x - 200, y + 300, tam=150, cor=R, circ=p(1, "transferências", d=.1))
q.tag("transferências", p(1, "transferências", d=-.05), x - 200, y + 480, tam=30)
q.obj("dinheiro", p(1, "quinze", d=.1), x + 60, y + 330, 240)
q.car("DEEPFAKE", p(1, "deepfake", d=-.15), x + 330, y + 90, tam=54, rot=8)
q.gif("175_surpresa_homem_chocado_maos_na_cabeca", p(1, "feito", d=-.1), x + 330, y + 330, 300, base="o financeiro depois", tema=True)
q.som(p(1, "deepfake", d=-.1), E + "impact.wav", .12, dur=.5)
q.tag("Canaltech · fev/2024 · Arup confirmou em mai/2024", p(1, "inteligência", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "quinze", d=-.3), 0, 1, 1.0, dy=90, d=2.2, e="lin")

# 2 virada: Jesus avisou (Mt 24:24)
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("Jesus *avisou*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("sermao.jpg", t + .35, x - 170, y - 140, 540, rot=-2, tema=True)
q.car("MATEUS 24:24", p(2, "avisou", d=-.1), x + 320, y - 380, tam=42, rot=8)
q.imp("lobo.jpg", p(2, "falsos", d=-.25), x + 300, y - 20, 300, rot=4, leg="falsos profetas", tema=True)
q.marca("até os escolhidos", p(2, "enganar", d=-.1), x - 60, y + 290, antes="enganar ", tam=62, em=p(2, "escolhidos", d=-.2))
q.traco("livro_aberto", p(2, "dois", d=.2), x + 380, y + 410, 180, lw=3)
seta(p(2, "profetas", d=.1), [[x + 250, y + 130], [x + 180, y + 200], [x + 120, y + 250]], lw=4)
q.tag("Mateus 24:24 · Bíblia (ARC) · pintura de Carl Bloch, 1877", p(2, "escolhidos", d=.1), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "pra", d=-.3), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 consequência: o disfarce ficou barato (3 s de voz)
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("disfarce *barato*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("p_voz.jpg", t + .35, x - 130, y - 150, 600, rot=-1, tema=True)
q.num("3 s", p(3, "três", d=-.15), x + 300, y + 30, tam=150, cor=R, circ=p(3, "segundos", d=.1))
q.tag("de voz bastam", p(3, "voz", d=-.05), x + 300, y + 225, tam=32)
q.traco("celular", p(3, "voz", d=-.3), x - 380, y + 260, 200, lw=3)
q.gif("177_surpresa_tartaruga_espantada", p(3, "clonar", d=-.3), x - 100, y + 300, 320, base="só isso?!", tema=True)
seta(p(3, "bastam", d=.1), [[x + 260, y + 240], [x + 180, y + 300], [x + 70, y + 320]], lw=4)
q.som(p(3, "clonar", d=-.1), E + "impact.wav", .1, dur=.4)
q.tag("Microsoft (VALL-E) via Canaltech · jan/2023", p(3, "clonar", d=.1), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "voz", d=-.3), 1, 2, 1.0, dy=90, d=2.0, e="lin")

# 4 regra: pelos frutos os conhecereis (Mt 7:16)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("pelos *frutos*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("frutos.jpg", t + .35, x - 170, y - 170, 560, rot=2, tema=True)
q.car("MATEUS 7:16", p(4, "conhecereis", d=-.3), x + 320, y - 380, tam=42, rot=-8)
q.tag("a cara", p(4, "cara", d=-.2), x + 300, y - 120, tam=70, risca=p(4, "cara", d=.25))
q.tag("o que ela PEDE", p(4, "pede", d=-.35), x + 210, y + 120, tam=56)
q.traco("cacho_uva", p(4, "frutos", d=-.1), x + 360, y + 370, 200, lw=3)
q.traco("lupa_doc", p(4, "pessoa", d=-.2), x - 330, y + 330, 200, lw=3)
seta(p(4, "pelo", d=-.1), [[x + 260, y - 60], [x + 240, y + 20], [x + 220, y + 80]], lw=4)
q.som(p(4, "pede", d=-.1), E + "impact.wav", .1, dur=.4)
q.tag("Mateus 7:16 · Bíblia", p(4, "pede", d=.2), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "cara", d=-.3), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 desfecho: rosto × fruto
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("rosto × *fruto*", t + .05, x, y - 560, tam=96, tema=True)
q.tag("o rosto", p(5, "rosto", d=-.25), x - 240, y - 300, tam=80, risca=p(5, "rosto", d=.2))
q.traco("mascara", p(5, "rosto", d=-.4), x - 240, y + 0, 280, lw=3)
q.obj("olho", p(5, "confie", d=-.3), x + 250, y - 60, 300, tema=True)
q.car("O FRUTO", p(5, "fruto", d=-.15), x + 230, y + 220, tam=80, rot=-6)
q.gif("200_confuso_mulher_desconfiada_de_perto", p(5, "tempo", d=.1), x - 230, y + 330, 300, base="mostra o fruto aí")
q.som(p(5, "fruto", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.4, e="lin")

# 6 pergunta (revela) + CTA com marcas no quadro (nada parado)
tr = p(6, "voz", d=-.3)
q.revela(tr, "e se fosse *sua mãe*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
xa, ya = q.cel(0, 0); q.ok(p(7, "evoluir", d=-.1), xa + 380, ya - 420, esc=1.6)
xa, ya = q.cel(0, 2); q.ok(p(7, "aprender", d=-.1), xa + 380, ya - 420, esc=1.6)
xa, ya = q.cel(1, 1); q.ok(p(7, "segue", d=-.1), xa + 380, ya - 420, esc=1.6)
xa, ya = q.cel(1, 0); q.ok(p(7, "novo", d=-.1), xa + 380, ya - 420, esc=1.6)
q.salvar(cta=p(7, "segue", d=-.1))
