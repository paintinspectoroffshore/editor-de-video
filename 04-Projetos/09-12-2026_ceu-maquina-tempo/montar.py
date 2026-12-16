# Padrão 01 (DNA do vídeo 01) · O céu é uma máquina do tempo: a luz demora, olhar longe é ver o passado.
# Rode da raiz:  python 04-Projetos/09-12-2026_ceu-maquina-tempo/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_CHOQUE, M_TARTARUGA, M_CONTAS, M_GATO, M_EXPLOSAO = "175_surpresa_homem_chocado_maos_na_cabeca", "177_surpresa_tartaruga_espantada", "206_confuso_mulher_fazendo_contas", "111_engracado_gato_andando_em_pe", "161_interessante_explosao_mental"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("o céu é *passado*", 0, x, y - 575, tam=88, tema=True)
q.foto("ceu", .3, x - 130, y - 70, 400, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("JÁ ACONTECEU", p(0, "aconteceu", d=-.2), x - 200, y + 380, tam=50, rot=-5)
q.traco("relogio", p(0, "tempo", d=-.5), x + 270, y + 150, 280, lw=3, cor=R)
q.gif(M_CHOQUE, p(0, "nunca", d=-.2), x + 300, y - 330, 300, tema=True)
seta(p(0, "aconteceu", d=-.3), [[x - 60, y + 330], [x + 60, y + 330], [x + 150, y + 300]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "aconteceu"), E + "hit.wav", .14, dur=.5)

# 1 trovão: luz demora
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a luz *demora*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("raio", t + .35, x - 60, y - 140, 560, rot=-2, tema=True)
q.txt("você *vê* o raio", p(1, "raio", d=-.1), x - 200, y + 170, tam=46)
q.txt("*depois* ouve o barulho", p(1, "depois", d=-.1), x + 180, y + 300, tam=44, cor=B)
seta(p(1, "barulho", d=-.3), [[x - 200, y + 220], [x - 100, y + 270], [x + 20, y + 300]], cor=B, lw=3)
q.car("TROVÃO", p(1, "trovão", d=-.1), x + 280, y - 330, tam=60, rot=7)
q.txt("a luz também atrasa,\nmas *muito menos*", p(1, "também", d=-.1), x - 20, y + 410, tam=36)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 velocidade da luz
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*300 mil* km por segundo", t + .05, x, y - 560, tam=76, tema=True)
q.traco("globo", t + .35, x - 180, y - 140, 380, lw=3, tema=True)
q.num("7,5", p(2, "sete", d=-.2), x + 270, y - 260, tam=170, cor=R)
q.txt("voltas na Terra\nem *1 segundo*", p(2, "voltas", d=-.1), x + 270, y + 10, tam=42)
q.add("elipse", p(2, "sete", d=.1), x + 270, y - 250, rx=190, ry=110, cor=R, lw=5, d=.4)
q.num("300.000", p(2, "trezentos", d=-.2), x - 180, y + 250, tam=100, cor=B)
q.txt("km/s", p(2, "quilômetros", d=-.1), x + 230, y + 270, tam=60)
q.tag("velocidade da luz · NASA", p(2, "luz"), x, y + 560, tam=24)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "voltas", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 Lua
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *Lua* atrasada", t + .05, x, y - 560, tam=100, tema=True)
q.foto("lua", t + .35, x - 120, y - 120, 440, rot=-3, tema=True)
q.num("1,3 s", p(3, "segundo", d=-.2), x + 270, y - 230, tam=120, cor=R)
q.txt("você vê a Lua\nde *1 segundo atrás*", p(3, "atrás", d=-.4), x + 200, y + 40, tam=40)
q.car("ATRASO", p(3, "pouco", d=-.1), x - 230, y + 260, tam=56, rot=-5)
seta(p(3, "atrás", d=-.2), [[x + 100, y - 140], [x + 60, y - 60], [x + 20, y + 10]], cor=B, lw=3)
q.tag("Lua · 384 mil km · NASA", p(3, "Lua"), x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "segundo", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 Sol
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o *Sol* de 8 min atrás", t + .05, x, y - 560, tam=84, tema=True)
q.foto("sol", t + .35, x - 150, y - 130, 440, rot=-3, tema=True)
q.num("8 min", p(4, "oito", d=-.2), x + 260, y - 280, tam=120, cor=R)
q.txt("e *20 s*", p(4, "minutos", d=-.1), x + 270, y - 150, tam=50, cor=B)
q.car("SE SUMISSE", p(4, "sumisse", d=-.1), x - 230, y + 260, tam=54, rot=-5)
q.gif(M_TARTARUGA, p(4, "agora", d=-.4), x + 270, y + 60, 280, tema=True)
q.txt("a gente só vê\ndaqui a *8 min*", p(4, "veria", d=-.1), x - 20, y + 400, tam=44, cor=B)
q.tag("Sol · 150 milhões de km · NASA", p(4, "Sol"), x, y + 560, tam=24)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "sumisse", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 Próxima Centauri + ano-luz
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o que é ano-*luz*?", t + .05, x, y - 560, tam=96, tema=True)
q.foto("proxima", t + .35, x - 110, y - 120, 460, rot=-2, tema=True)
q.num("4,2", p(5, "quatro", d=-.2), x + 270, y - 330, tam=130, cor=R)
q.txt("anos-luz", p(5, "anos-luz.", d=-.3), x + 270, y - 120, tam=48)
q.car("PRÓXIMA CENTAURI", p(5, "Próxima", d=-.1), x - 180, y + 180, tam=40, rot=-5)
q.num("9,5 tri", p(5, "trilhões", d=-.4), x + 130, y + 330, tam=96, cor=R)
q.txt("km em *1 ano de luz*", p(5, "quilômetros", d=-.1), x + 130, y + 495, tam=36, cor=B)
q.car("DISTÂNCIA!", t + 2.7, x + 270, y + 60, tam=44, rot=6)
q.gif(M_CONTAS, p(5, "trilhões", d=-.3), x - 230, y + 340, 240, tema=True)
q.tag("Próxima Centauri · ESA/Hubble · NASA", p(5, "estrela"), x, y + 560, tam=22)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "dez", d=-.6), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 estrelas apagadas: carta de quem mudou
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("carta de quem *mudou*", t + .05, x, y - 560, tam=84, tema=True)
q.foto("sn", t + .35, x - 130, y - 130, 440, rot=-2, tema=True)
q.num("168 mil", p(6, "milhares", d=-.2), x + 260, y - 300, tam=96, cor=R)
q.txt("anos de viagem\nda *supernova 1987A*", p(6, "milhares", d=.2), x + 250, y - 120, tam=36)
q.txt("podem já ter\n*se apagado*", p(6, "apagado", d=-.2), x - 150, y + 270, tam=50, cor=B)
q.gif(M_GATO, p(6, "mudou", d=-.4), x + 270, y + 160, 280, tema=True)
q.car("LUZ AINDA VIAJA", p(6, "carta", d=-.1), x - 220, y + 440, tam=40, rot=-5)
seta(p(6, "apagado", d=-.3), [[x - 150, y + 190], [x - 150, y + 100], [x - 130, y + 20]], cor=B, lw=3)
q.tag("supernova 1987A · ESA/Hubble · NASA", p(6, "estrelas"), x, y + 560, tam=24)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "apagado", d=-.6), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 Andrômeda
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("*Andrômeda*", t + .05, x, y - 560, tam=110, tema=True)
q.foto("andromeda", t + .35, x - 60, y - 130, 560, rot=-2, tema=True)
q.num("2,5 mi", p(7, "milhões", d=-.3), x + 250, y + 150, tam=110, cor=R)
q.txt("anos-luz", p(7, "anos-luz", d=-.1), x + 250, y + 270, tam=48)
q.car("A OLHO NU", p(7, "olho", d=-.1), x - 250, y + 180, tam=56, rot=-6)
q.txt("luz saiu antes do\n*ser humano moderno*", p(7, "humano", d=-.6), x - 60, y + 410, tam=42, cor=B)
q.add("elipse", p(7, "milhões", d=.1), x + 250, y + 160, rx=200, ry=100, cor=R, lw=5, d=.4)
q.tag("galáxia de Andrômeda · NASA · ESO", p(7, "Andrômeda,"), x, y + 560, tam=24)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "milhões", d=-.6), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 Webb
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("o *Webb* viu o bebê", t + .05, x, y - 560, tam=88, tema=True)
q.foto("webb", t + .35, x - 160, y - 120, 400, rot=-3, tema=True)
q.num("13 bi", p(8, "treze", d=-.3), x + 260, y - 270, tam=130, cor=R)
q.txt("de anos de viagem", p(8, "bilhões", d=-.1), x + 260, y - 80, tam=40)
q.gif(M_EXPLOSAO, p(8, "galáxia", d=-.4), x + 250, y + 60, 280, tema=True)
q.car("MAIS DISTANTE", p(8, "distante", d=-.1), x - 230, y + 270, tam=48, rot=-5)
q.txt("universo era\num *bebê*", p(8, "bebê", d=-.4), x - 150, y + 400, tam=46, cor=B)
q.tag("James Webb · MoM-z14 · NASA 2026 · imagem do campo profundo", p(8, "Webb"), x, y + 560, tam=20)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "treze", d=-.6), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 mais longe = mais antigo
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("longe = *antigo*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("campo", t + .35, x - 120, y - 130, 480, rot=-2, tema=True)
q.traco("relogio", p(9, "antigo", d=-.4), x + 250, y - 250, 260, lw=3, cor=R, tema=True)
q.txt("olhar longe =\n*olhar o passado*", p(9, "longe", d=-.1), x + 230, y + 100, tam=42)
q.car("MÁQUINA DO TEMPO", p(9, "começo", d=-.3), x - 120, y + 330, tam=46, rot=-4)
seta(p(9, "antigo", d=-.3), [[x + 130, y - 150], [x + 170, y - 60], [x + 190, y + 20]], cor=B, lw=3)
q.tag("Hubble · campo ultraprofundo · NASA/ESA", p(9, "astrônomos"), x, y + 560, tam=24)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "longe", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "pergunta", d=-.2)
q.revela(tr, "o que existe lá *agora*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
