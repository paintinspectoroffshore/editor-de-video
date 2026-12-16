# SEMANA PERICULOSA — padrão 01 sobre o ÁUDIO ORIGINAL do Reel. Cortes rápidos (6 cenas em 10 s), sem CTA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=0, calma=1.0, lento=1.0); p = q.p
E = "earshot/"


def troca(i, r, c):
    """pan direto e rápido para a célula, depois aproximação lenta (nunca parado)"""
    t = q.ini[i]
    q.cam(t - .12, r, c, 1.0, d=.34, liso=True)
    q.cam(t + .28, r, c, 1.1, dy=60, d=max(.8, q.ini[i + 1] - t - .4) if i < 5 else 1.4, e="lin")
    q.som(t - .12, E + "whoosh.wav", .1, dur=.4)


# 0 "Vamos pra cima, que agora vocês sabem né?"
x, y = q.cel(0, 0)
q.txt("VAMOS\n*PRA CIMA!*", 0, x, y - 575, tam=110, tema=True)
q.foto("cao_volante2", .1, x - 240, y - 100, 440, rot=-4, tema=True)
q.traco("chave_partida", .3, x + 260, y - 140, 380, lw=3)
q.gif("189_rindo_bigode_sorriso_de_lado", p(0, "vocês", d=-.25), x + 220, y + 270, 390, base="cês sabem", tema=True)
q.car("JÁ SABE, NÉ?", p(0, "né", d=-.1), x - 250, y + 320, tam=50, rot=-9)
q.som(0, E + "boom_grave.wav", .14, dur=.6)
q.cam(0, 0, 0, 1.3, dy=-280, d=.05); q.cam(.3, 0, 0, 1.0, d=.6); q.cam(1.15, 0, 0, 1.25, dx=130, dy=190, d=.55)

# 1 "Nós entramos na semana periculosa"
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("SEMANA\n*PERICULOSA*", t, x, y - 575, tam=106, tema=True)
q.traco("placa_periculosa", t + .1, x - 260, y - 130, 390, lw=3, d=.6, tema=True)
q.gif("156_dor_senhor_e_casa_pegando_fogo", t + .25, x + 230, y - 110, 420, base="tudo normal", tema=True)
q.car("PERIGO!", p(1, "periculosa", d=-.1), x - 40, y + 260, tam=120, rot=-8)
q.som(p(1, "periculosa", d=-.1), E + "boom_grave.wav", .15, dur=.5)
troca(1, 0, 1)

# 2 "a semana dos cinco dias últimos"
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("os cinco dias\n*ÚLTIMOS*", t, x, y - 575, tam=104, tema=True)
q.traco("folhinha_fogo", t + .05, x - 250, y - 100, 440, lw=3, d=.6, tema=True)
q.num("5", p(2, "cinco", d=-.1), x + 260, y - 190, tam=300, cor="vermelho", circ=p(2, "dias"))
q.gif("206_confuso_mulher_fazendo_contas", p(2, "semana", d=.1), x - 80, y + 350, 390, base="fazendo conta", tema=True)
troca(2, 0, 2)

# 3 "Então, meu patrão"
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("meu\n*PATRÃO*", t, x, y - 575, tam=120, tema=True)
q.foto("patrao", t + .05, x - 210, y - 70, 520, rot=-3, tema=True)
q.traco("cracha_chefe", t + .25, x + 300, y - 130, 320, lw=3, d=.5)
q.gif("207_confuso_chefe_encarando", p(3, "patrão", d=-.15), x + 180, y + 290, 440, base="o patrão", tema=True)
troca(3, 1, 2)

# 4 "agora é botar Deus na frente e seguir, entendeu?"
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("Deus na frente\n*e SEGUE*", t, x, y - 575, tam=100, tema=True)
q.traco("estrada_ceu", t + .1, x + 270, y - 160, 390, lw=3, d=.7, tema=True)
q.gif("151_dor_homem_rezando_sofrendo", p(4, "Deus", d=-.2), x - 240, y - 120, 420, base="só orando", tema=True)
q.foto("cao_volante", p(4, "frente", d=-.1), x - 60, y + 290, 520, rot=2, tema=True)
q.car("SEGUE O BAILE", p(4, "seguir", d=-.1), x + 250, y + 90, tam=46, rot=8)
q.txt("entendeu?", p(4, "entendeu", d=-.1), x + 230, y + 490, tam=72)
troca(4, 1, 1)

# 5 "Que agora é 24 por 24, entendeu?"
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agora é\n*24 por 24*", t, x, y - 575, tam=116, tema=True)
q.foto("coruja", p(5, "24", d=-.2), x - 250, y - 90, 430, rot=-3, tema=True)
q.foto("energetico", p(5, "por", d=-.1), x + 260, y - 100, 360, rot=5, tema=True)
q.traco("latinha_raio", p(5, "por", d=.35), x + 340, y + 160, 250, lw=3, d=.5)
q.gif("150_susto_lingua_para_fora_arco_iris", p(5, "por", d=.15), x - 200, y + 300, 400, base="3ª latinha", tema=True)
q.traco("olhos_sem_dormir", p(5, "entendeu", d=-.2), x + 130, y + 340, 300, lw=3, d=.5)
troca(5, 1, 0)

# revela (sem CTA)
tr = p(5, "entendeu", d=.65)
q.revela(tr, "24 por 24, *entendeu?*", tam=160, d=.9)
q.som(tr + .1, E + "sting.wav", .12, dur=.7)
q.salvar(capa_ms=int((tr + 1.2) * 1000))
