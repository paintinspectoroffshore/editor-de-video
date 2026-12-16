# Padrão 01 (DNA do vídeo 01) · Efeito placebo: pílula de açúcar que alivia dor de verdade.
# Rode da raiz:  python 04-Projetos/09-12-2026_efeito-placebo/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_CHOQUE, M_SORRISO, M_GATO, M_GOL = "175_surpresa_homem_chocado_maos_na_cabeca", "119_engracado_streamer_sorriso_torto", "133_medo_gato_olhos_arregalados", "222_comemoracao_jogador_comemorando"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: cirurgia de mentira
x, y = q.cel(0, 0); t = 0
q.txt("cirurgia de\n*mentira*", 0, x, y - 575, tam=92, tema=True)
q.foto("joelho", .3, x - 230, y - 110, 400, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("SÓ 3 CORTES", p(0, "cortinhos", d=-.1), x + 270, y - 170, tam=54, rot=8)
q.traco("pessoa", p(0, "dor", d=-.2), x + 300, y + 100, 200, lw=3)
seta(p(0, "dentro", d=-.2), [[x + 200, y + 200], [x + 60, y + 270], [x - 70, y + 290]])
q.foto("cirurgia", p(0, "dentro", d=-.35), x - 250, y + 320, 270, rot=8, tema=True)
q.add("xis", p(0, "dentro", d=.1), x - 250, y + 320, s=150)
q.txt("nada\n*dentro*", p(0, "nada", d=-.1), x + 260, y + 300, tam=62)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "dentro"), E + "hit.wav", .14, dur=.5)

# 1 analogia: mãe soprando o machucado
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("efeito *placebo*", t + .05, x, y - 560, tam=100, tema=True)
q.traco("pessoa", t + .35, x - 250, y - 190, 330, lw=3, tema=True)
q.txt("sopra...", p(1, "soprando", d=-.1), x - 250, y + 60, tam=48)
q.traco("cerebro", p(1, "cérebro", d=-.3), x + 270, y - 200, 250, lw=3, tema=True)
seta(p(1, "cérebro", d=-.1), [[x + 140, y - 250], [x + 20, y - 170], [x - 30, y - 120]], cor=B, lw=3)
q.foto("bandaid", p(1, "machucado", d=-.3), x + 270, y + 120, 75, rot=6)
q.txt("acredita =\n*obedece*", p(1, "obedece", d=-.3), x - 230, y + 280, tam=66)
seta(p(1, "corpo", d=-.3), [[x + 90, y + 280], [x + 190, y + 250], [x + 230, y + 210]])
q.tag("exemplo nosso · placebo = tratamento de mentira que o cérebro leva a sério", p(1, "obedece"), x, y + 560, tam=24)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 pílula de açúcar → cérebro solta analgésico
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("analgésico *grátis*", t + .05, x, y - 560, tam=90, tema=True)
q.foto("comprimidos", t + .35, x - 250, y - 160, 380, rot=-2, tema=True)
q.txt("pílula de\n*açúcar*", p(2, "açúcar", d=-.1), x - 250, y + 120, tam=62)
seta(p(2, "cérebro", d=-.35), [[x - 60, y - 160], [x + 40, y - 190], [x + 120, y - 200]], cor=B, lw=3)
q.traco("cerebro", p(2, "cérebro", d=-.1), x + 290, y - 200, 270, lw=3, tema=True)
seta(p(2, "analgésico", d=-.3), [[x + 290, y - 30], [x + 290, y + 40]])
q.add("cartao", p(2, "morfina", d=-.35), x + 250, y + 230, w=430, pad=26, tam=34, titulo="PARECIDO COM", ct=R, rot=2, linhas=["a morfina"])
q.add("elipse", p(2, "morfina", d=.1), x + 250, y + 270, rx=250, ry=95, cor=R, lw=5, d=.4)
q.som(p(2, "morfina", d=-.2), E + "impact.wav", .14, dur=.6)
q.tag("Amanzio e Benedetti · J. Neurosci., 1999 · FAPESP", p(2, "analgésico"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "cérebro", d=-.3), 0, 2, 1.0, dy=90, d=2.4, e="lin")

# 3 prova da naloxona
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *prova*: naloxona", t + .05, x, y - 560, tam=92, tema=True)
q.foto("jaleco", t + .35, x - 330, y - 40, 220, rot=2, tema=True)
q.add("cartao", p(3, "naloxona", d=-.1), x + 260, y - 260, w=430, pad=26, tam=34, titulo="NALOXONA", ct=B, rot=-2,
      linhas=["bloqueia o", "analgésico do corpo"])
q.traco("cerebro", p(3, "analgésico", d=-.3), x + 270, y + 70, 220, lw=3, tema=True)
q.add("xis", p(3, "bloqueia", d=.1), x + 270, y + 70, s=200)
seta(p(3, "alívio", d=-.35), [[x + 130, y + 110], [x + 20, y + 190], [x - 90, y + 240]])
q.txt("alívio\n*some*", p(3, "some", d=-.2), x - 20, y + 300, tam=66)
q.car("ERA REAL", p(3, "real", d=-.15), x + 250, y + 330, tam=58, rot=-7)
q.som(p(3, "real"), E + "hit.wav", .14, dur=.5)
q.tag("Amanzio e Benedetti · J. Neurosci., 1999 · FAPESP", p(3, "prova"), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "alívio", d=-.4), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 cirurgia fake de joelho: 180 veteranos
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*180* veteranos", t + .05, x, y - 560, tam=100, tema=True)
q.foto("veteranos", t + .35, x - 250, y - 220, 400, rot=2, tema=True)
q.add("cartao", p(4, "operados", d=-.3), x + 260, y - 250, w=440, pad=24, tam=32, titulo="3 GRUPOS", ct=B, rot=2,
      linhas=["59 cirurgia", "61 lavagem", "60 só cortinhos"])
q.add("elipse", p(4, "cortinhos", d=.1), x + 280, y - 135, rx=230, ry=48, cor=R, lw=5, d=.4)
seta(p(4, "anos", d=-.4), [[x + 130, y - 20], [x + 30, y + 60], [x - 60, y + 130]])
q.txt("2 anos depois:\n*alívio igual*", p(4, "alívio", d=-.2), x + 250, y + 150, tam=54)
q.gif(M_CHOQUE, p(4, "igual", d=-.3), x - 260, y + 320, 330, base="a mentira funcionou", tema=True)
q.tag("Moseley et al. · NEJM, 2002 · Olhar Digital, jun/2024", p(4, "joelho"), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "anos", d=-.4), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 placebo aberto: 59% x 35%
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("pílula *rotulada*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("pilulas_pote", t + .35, x - 250, y - 220, 380, rot=-3, tema=True)
q.car("PLACEBO", p(5, "placebo", d=-.1), x - 250, y - 10, tam=62, rot=-8)
q.num("59%", p(5, "cinquenta", d=-.15), x + 250, y - 380, tam=140, cor=R)
q.txt("melhoraram", p(5, "melhoraram", d=-.1), x + 250, y - 150, tam=44)
q.add("elipse", p(5, "cinquenta", d=.1), x + 250, y - 300, rx=190, ry=100, cor=R, lw=5, d=.4)
q.num("35%", p(5, "trinta", d=-.15), x + 250, y + 40, tam=110, cor=B)
q.txt("sem nada", p(5, "nada", d=-.1), x + 250, y + 160, tam=44)
q.gif(M_GOL, p(5, "melhoraram", d=-.2), x - 260, y + 300, 330, base="funcionou!", tema=True)
q.som(p(5, "cinquenta", d=-.15), E + "impact.wav", .14, dur=.6)
q.tag("Kaptchuk et al. · PLoS ONE, 2010 · 80 pessoas", p(5, "pessoas"), x, y + 560, tam=26)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "trinta", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 funciona até sabendo
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("até *sabendo*!", t + .05, x, y - 560, tam=104, tema=True)
q.foto("comprimidos", t + .35, x - 250, y - 210, 380, rot=2, tema=True)
q.balao("é açúcar, mas confio", p(6, "confio", d=-.5), x + 230, y - 340)
q.gif(M_SORRISO, p(6, "confio", d=-.1), x - 260, y + 310, 330, base="vai que dá certo", tema=True)
q.add("cartao", p(6, "pequeno", d=-.3), x + 260, y + 90, w=440, pad=24, tam=30, titulo="ESTUDO PEQUENO", ct=R, rot=-2,
      linhas=["1 centro", "sem grupo cego"])
q.add("elipse", p(6, "pequeno", d=.1), x + 260, y + 130, rx=250, ry=100, cor=R, lw=4, d=.4)
q.txt("abriu uma\n*porta*", p(6, "porta", d=-.2), x + 260, y + 380, tam=56)
q.tag("Kaptchuk et al. · PLoS ONE, 2010 · NPR · Harvard Gazette", p(6, "sabendo"), x, y + 560, tam=24)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "pequeno", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 nocebo
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o lado ruim: *nocebo*", t + .05, x, y - 560, tam=88, tema=True)
q.add("cartao", t + .35, x - 250, y - 200, w=420, pad=24, tam=30, titulo="BULA", ct=R, rot=-2, linhas=["pode causar dor,", "enjoo, cansaço..."], tema=True)
q.car("NOCEBO", p(7, "nocebo", d=-.1), x + 280, y - 330, tam=60, rot=7)
q.num("90%", p(7, "noventa", d=-.15), x + 270, y - 110, tam=130, cor=R)
q.add("elipse", p(7, "noventa", d=.1), x + 270, y - 80, rx=190, ry=95, cor=R, lw=5, d=.4)
q.txt("dos efeitos colaterais\naté na *pílula de mentira*", p(7, "efeitos", d=-.1), x + 230, y + 120, tam=36)
q.gif(M_GATO, p(7, "bula", d=-.1), x - 260, y + 320, 330, base="li a bula e já senti tudo", tema=True)
q.tag("SAMSON · Howard et al. · JACC, 2021 · estatina", p(7, "estatina"), x, y + 560, tam=26)
q.car("SÓ AÇÚCAR", p(7, "mentira", d=-.1), x + 250, y + 340, tam=50, rot=-6)
q.som(p(7, "noventa", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "estatina", d=-.6), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 ressalva: não cura
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*atenção*: não cura", t + .05, x, y - 560, tam=96, tema=True)
q.add("cartao", t + .35, x - 230, y - 190, w=420, pad=26, tam=34, titulo="ALIVIA", ct=B, rot=-2,
      linhas=["dor leve", "ansiedade"], tema=True)
q.ok(p(8, "ansiedade", d=-.1), x - 60, y - 280)
q.add("cartao", p(8, "cura", d=-.3), x + 260, y - 190, w=420, pad=26, tam=34, titulo="NÃO CURA", ct=R, rot=2,
      linhas=["infecção", "câncer"])
q.add("xis", p(8, "câncer", d=.1), x + 260, y - 160, s=190)
q.foto("bandaid", p(8, "dor", d=-.3), x - 240, y + 290, 85, rot=-20, tema=True)
q.txt("siga o\n*tratamento*", p(8, "tratamento", d=-.1), x + 260, y + 270, tam=60)
q.tag("Correio Braziliense · Le Monde Diplomatique Brasil", p(8, "atenção"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "cura", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 expectativa
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("a *expectativa* manda", t + .05, x, y - 560, tam=92, tema=True)
q.traco("pessoa", t + .35, x - 330, y - 150, 220, lw=3, tema=True)
q.txt("espera\n*melhorar*", p(9, "espera", d=-.1), x - 330, y + 40, tam=44)
seta(p(9, "melhorar", d=-.2), [[x - 220, y - 150], [x - 130, y - 150]], cor=B, lw=3)
q.foto("cerebro", p(9, "cérebro", d=-.4), x + 10, y - 150, 300, rot=2, tema=True)
q.txt("cérebro\n*acende*", p(9, "acende", d=-.15), x + 10, y + 70, tam=44)
seta(p(9, "corpo", d=-.3), [[x + 170, y - 150], [x + 260, y - 150]], cor=B, lw=3)
q.traco("pessoa", p(9, "corpo", d=-.1), x + 360, y - 150, 200, lw=3, cor=R)
q.txt("corpo\n*responde*", p(9, "responde", d=-.15), x + 360, y + 40, tam=44)
q.car("EXPECTATIVA", p(9, "segredo", d=-.1), x, y + 300, tam=60, rot=-4)
q.tag("Cohen · Princeton · FAPESP · relato de pesquisa", p(9, "segredo"), x, y + 560, tam=26)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "cérebro", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "acreditar", d=-.2)
q.revela(tr, "no que você *acredita*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
