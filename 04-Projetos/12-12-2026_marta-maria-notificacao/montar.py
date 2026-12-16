# MARTA, MARIA E A NOTIFICAÇÃO — PADRÃO 01 (lote Jesus × tecnologia, vídeo 10). Imagem única: SENTAR AOS PÉS × correr.
# Modelo: 04-Projetos/12-12-2026_tesouro-internet-apaga/montar.py. Traço fino em toda cena; número circulado com q.num(circ=).
# Ritmo: 1 item a cada ~2 s + 2º q.cam cedo (câmera lenta sozinha não conta como energia).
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


# 0 gancho (4+ itens em 0–3 s): Jesus elogiou quem parou de trabalhar
x, y = q.cel(0, 0)
q.txt("elogiou\n*quem parou*", 0, x, y - 575, tam=96, tema=True)
q.obj("trofeu", .1, x - 220, y - 60, 260)
q.car("ELOGIADA", .5, x + 250, y - 300, tam=56, rot=-8)
q.traco("xicara", .7, x + 260, y - 40, 230, lw=3, tema=True)
q.gif("213_vergonha_grupo_mao_na_testa", 1.2, x + 40, y + 330, 300, base="e o trabalho?", tema=True)
seta(1.5, [[x - 220, y + 120], [x - 150, y + 260], [x - 120, y + 300]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.som(.5, E + "impact.wav", .12, dur=.5)
q.deslize(0, 0, 0, 3.5)

# 1 Lc 10: Marta corre, Maria senta, "a boa parte"
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Marta × *Maria*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("marta_maria.jpg", t + .35, x - 160, y - 160, 480, rot=-2, tema=True)
q.tag("Marta: corre", p(1, "corria", d=-.1), x + 300, y - 360, tam=44)
q.tag("Maria: senta", p(1, "sentou", d=-.2), x + 300, y - 250, tam=44)
q.traco("lamparina", p(1, "servindo", d=-.1), x + 330, y - 60, 180, lw=3)
q.gif("214_vergonha_bicho_roxo_facepalm", p(1, "reclamou", d=-.3), x + 260, y + 200, 240, base="e eu sozinha?")
q.car("A BOA PARTE", p(1, "boa", d=-.2), x - 150, y + 360, tam=54, rot=-5)
q.tag("Lucas 10:38-42 · Bíblia (Almeida Revista e Atualizada)", p(1, "parte", d=.1), x, y + 560, tam=24)
q.som(p(1, "boa", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "maria", d=-.1), 0, 1, 1.08, dy=120, d=6.0, e="lin")

# 2 hoje todo mundo é Marta: 9 h por dia conectado
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("todo mundo *é Marta*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("p_conectado.jpg", t + .35, x - 80, y - 300, 620, rot=1, tema=True)
q.num("9 h", p(2, "nove", d=-.2), x - 240, y + 150, tam=150, cor=R, circ=p(2, "dia", d=-.1))
q.tag("por dia, conectado", p(2, "conectado", d=-.3), x - 220, y + 360, tam=38)
q.traco("wifi", p(2, "brasileiro", d=-.2), x + 300, y + 160, 220, lw=3)
q.tag("We Are Social/Meltwater 2024 · Bain, jan/2025 · Migalhas", p(2, "conectado", d=.1), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "brasileiro", d=-.2), 0, 2, 1.06, dy=100, d=4.0, e="lin")

# 3 cada notificação cobra caro: 23 min
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("cada *bip*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("notificacoes.jpg", t + .35, x + 180, y - 220, 400, rot=-2, tema=True)
q.imp("p_interrupcao.jpg", p(3, "interrupção", d=-.3), x - 220, y - 200, 480, rot=1)
q.num("23 min", p(3, "vinte", d=-.2), x - 200, y + 200, tam=130, cor=R, circ=p(3, "minutos", d=.1))
q.traco("ampulheta", p(3, "voltar", d=-.3), x + 300, y + 220, 200, lw=3)
q.car("PARA VOLTAR", p(3, "voltar", d=-.1), x + 120, y + 400, tam=46, rot=-5)
q.tag("Gloria Mark, Universidade da Califórnia em Irvine · Olhar Digital", p(3, "fazia", d=.1), x, y + 560, tam=22)
q.som(p(3, "vinte", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "notificação", d=-.1), 1, 2, 1.07, dy=110, d=5.0, e="lin")

# 4 atenção: 2,5 min → 47 s
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a atenção *encolheu*", t + .05, x, y - 560, tam=88, tema=True)
q.num("2,5 min", p(4, "dois", d=-.2), x - 230, y - 250, tam=110, cor=B)
q.tag("2004", p(4, "meio", d=-.1), x - 230, y - 100, tam=40)
seta(p(4, "caiu", d=-.1), [[x - 100, y - 100], [x + 60, y + 20], [x + 140, y + 60]], lw=4)
q.num("47 s", p(4, "quarenta", d=-.2), x + 230, y + 160, tam=140, cor=R, circ=p(4, "segundos", d=.05))
q.tag("hoje", p(4, "quarenta", d=-.1), x + 230, y + 330, tam=40)
q.traco("olho", p(4, "atenção", d=-.2), x - 280, y + 230, 220, lw=3)
q.tag("Gloria Mark, livro \"Attention Span\", 2023", p(4, "segundos", d=.1), x, y + 560, tam=26)
q.som(p(4, "quarenta", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "anos", d=-.1), 1, 1, 1.06, dy=100, d=4.0, e="lin")

# 5 desfecho: ocupado não é o mesmo que presente
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("ocupado ≠ *presente*", t + .05, x, y - 560, tam=88, tema=True)
q.imp("mesa_celular.jpg", t + .3, x - 120, y - 200, 540, rot=-2, tema=True)
q.traco("coracao_chip", p(5, "presente", d=-.3), x + 300, y + 230, 220, lw=3)
q.car("PRESENTE", p(5, "presente", d=-.1), x - 150, y + 300, tam=56, rot=-6)
q.som(p(5, "presente", d=-.1), E + "impact.wav", .12, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-60, d=2.6, e="lin")

# 6 pergunta (revela) + CTA
tr = p(6, "quem", d=-.2)
q.revela(tr, "quem *te espera*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "nome", d=-.1))
