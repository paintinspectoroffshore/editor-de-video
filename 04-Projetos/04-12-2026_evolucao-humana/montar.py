# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/04-12-2026_evolucao-humana/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
E = "earshot/"
# 0 gancho: a evolução não parou
x, y = q.cel(0, 0); t = 0
q.txt("a evolução\n*não parou*", -2, x, y - 575, tam=100)
q.foto("darwin", -1, x - 230, y + 0, 460, rot=-2)
q.som(0, E + "boom_grave.wav", .18, dur=.5)
q.tag("Charles Darwin", .25, x - 230, y + 300, tam=30, rot=-1)
q.txt("trocou de\n*motor*", p(0, "motor", d=-.2), x + 280, y - 260, tam=66)
q.foto("tesoura", p(0, "2018", d=-.3), x + 290, y + 30, 260, rot=8)
q.car("DEU CADEIA", p(0, "cadeia", d=-.15), x + 200, y + 300, tam=70, rot=-7)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "2018", d=-.3), 0, 0, 1.0, dy=60, rot=.6)
# 1 Darwin 1859 + 300 mil anos
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Darwin, *1859*", t + .05, x, y - 560, tam=100, vel=30)
q.txt("a natureza escolhe\nquem *sobrevive*", t + .35, x, y - 330, tam=64)
q.foto("cranio", p(1, "espécie", d=-.3), x - 250, y + 80, 320, rot=-3)
q.tag("crânio de Jebel Irhoud, Marrocos", p(1, "espécie"), x - 250, y + 300, tam=26)
q.num(300, p(1, "300", d=-.2), x + 250, y - 60, pre="~", suf=" mil", tam=110, cor=R, d=.3)
q.txt("anos de espécie", p(1, "anos"), x + 250, y + 70, tam=48)
q.gif("114_engracado_macaco_apresentando_filhote", p(1, "anos", d=.1), x + 260, y + 330, 300, topo="apresento", base="o Homo sapiens")
q.tag("A Origem das Espécies, 1859 · Nature, 2017", p(1, "sobrevive"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "espécie", d=-.3), 0, 1, 1.0, dy=60, rot=-.6)
# 2 leite: 10 mil anos
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ainda *evoluindo*", t + .05, x, y - 560, tam=100, vel=30)
q.foto("leite", t + .35, x - 250, y - 180, 380, rot=-3)
q.txt("digerir leite\ndepois de adulto", p(2, "leite", d=-.1), x + 250, y - 300, tam=56)
q.num(10, p(2, "10", d=-.2), x + 230, y - 20, pre="~", suf=" mil", tam=120, cor=R, d=.3)
q.txt("anos: *mutação nova*", p(2, "mutação", d=-.1), x + 160, y + 140, tam=56)
q.balao("seu corpo ainda\nestá em teste", p(2, "anos", d=.2), x - 150, y + 380, tam=54, rabo="70%")
q.tag("persistência da lactase · Canaltech · Univ. de Berkeley", p(2, "mutação"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "mutação", d=-.3), 0, 2, 1.0, dy=60, rot=.6)
# 3 Bajau
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o povo *Bajau*", t + .05, x, y - 560, tam=104, vel=36)
q.imp("bajau.jpg", t + .35, x - 150, y - 200, 600, rot=-1.5, leg="nômades do mar · Indonésia", tl=24)
q.num(50, p(3, "50%", d=-.2), x - 230, y + 230, pre="+", suf="%", tam=130, cor=R, d=.3)
q.txt("de *baço*", p(3, "baço", d=.2), x - 230, y + 380, tam=60)
q.txt("herança de\ngerações\nmergulhando", p(3, "herança", d=-.1), x + 280, y + 260, tam=50, cor=B)
q.tag("Cell, 2018 · National Geographic Brasil", p(3, "baço"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "50%", d=-.3), 1, 2, 1.0, dy=60, rot=-.5)
# 4 cultura > DNA, CRISPR
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("cultura *>* DNA", t + .05, x, y - 560, tam=110, vel=30)
q.som(t + .05, E + "whoosh_soft.wav", .12, dur=.4)
q.txt("o DNA leva *milênios*\na cultura, *anos*", t + .35, x, y - 340, tam=58)
q.foto("tesoura", p(4, "tesoura", d=-.2), x - 280, y + 30, 300, rot=-10)
q.txt("CRISPR", p(4, "crispr", d=-.1), x - 280, y + 230, tam=72, cor=B)
q.foto("doudna", p(4, "nobel", d=-.3), x + 250, y + 80, 340, rot=3)
q.tag("Nobel de Química 2020", p(4, "nobel"), x + 250, y + 300, tam=32, rot=2)
q.tag("Doudna e Charpentier · NobelPrize.org · Pesquisa FAPESP", p(4, "2020"), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "tesoura", d=-.3), 1, 1, 1.0, dy=60, rot=.5)
# 5 He Jiankui
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("*2018*: bebês editadas", t + .05, x, y - 560, tam=82, vel=30)
q.imp("p_hejiankui.jpg", t + .35, x + 190, y - 190, 500, rot=2, leg="Canaltech, abr/2022", tl=24)
q.som(t + .35, E + "papel.wav", .10, dur=.6)
q.foto("hejiankui", p(5, "jiankui", d=-.2), x - 300, y - 180, 300, rot=-3)
q.tag("He Jiankui", p(5, "jiankui"), x - 300, y + 10, tam=32)
q.txt("gêmeas Lulu e Nana\ngene *CCR5*", p(5, "gêmeas", d=-.1), x - 120, y + 170, tam=54)
q.car("3 ANOS DE PRISÃO", p(5, "prisão", d=-.3), x, y + 380, tam=66, rot=-5)
q.tag("condenado em 2019, solto em 2022 · Canaltech · NPR", p(5, "prisão"), x, y + 560, tam=26)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "gêmeas", d=-.3), 1, 0, 1.0, dy=60, rot=-.5)
# 6 embriões com nota
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("embrião *com nota*", t + .05, x, y - 560, tam=100, vel=30)
q.imp("embriao.jpg", t + .35, x - 230, y - 200, 460, rot=-2, leg="lâmina de embrião humano", tl=22)
q.som(p(6, "embriões", d=-.1), E + "batimento.wav", .12, dur=1.5)
q.num(50, p(6, "50", d=-.2), x + 260, y - 300, pre="US$ ", suf=" mil", tam=96, cor=R, d=.3)
q.txt("por *100* embriões", p(6, "100", d=-.1), x + 260, y - 170, tam=54)
q.balao("filho na\nversão premium", p(6, "inteligentes", d=-.2), x + 230, y + 160, tam=56, rabo="20%")
q.txt("ganho real: *incerto*", p(6, "promete"), x - 200, y + 300, tam=54, cor=G)
q.tag("Heliospect · denúncia do jornal Guardian, out/2024", p(6, "cobra"), x, y + 560, tam=26)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "cobra", d=-.3), 2, 0, 1.0, dy=60, rot=.5)
# 7 Neuralink
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("chip no *cérebro*", t + .05, x, y - 560, tam=100, vel=30)
q.imp("p_neuralink.jpg", t + .35, x + 220, y - 195, 340, rot=2, leg="Olhar Digital, 2026", tl=24)
q.num(21, p(7, "21", d=-.2), x - 280, y - 280, tam=140, cor=R, d=.3)
q.txt("pessoas com\nimplante", p(7, "pessoas"), x - 280, y - 110, tam=50)
q.som(p(7, "chip", d=-.1), E + "zap.wav", .12, dur=.5)
q.foto("neuralink", p(7, "primeiro", d=-.3), x - 330, y + 250, 170, rot=-2)
q.tag("Elon Musk, dono da Neuralink", p(7, "primeiro"), x - 260, y + 470, tam=26)
q.txt("xadrez\n*com a mente*", p(7, "xadrez", d=-.1), x + 260, y + 230, tam=60)
q.tag("Neuralink, 28/01/2026 · Reuters · Olhar Digital", p(7, "cérebro"), x, y + 560, tam=26)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "primeiro", d=-.4), 2, 1, 1.0, dy=60, rot=-.5)
# 8 Neil Harbisson
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("ele *ouve* cores", t + .05, x, y - 560, tam=104, vel=30)
q.foto("harbisson", t + .35, x - 250, y - 120, 440, rot=-2)
q.som(p(8, "antena", d=-.1), E + "scanner.wav", .10, dur=1.2)
q.imp("p_harbisson.jpg", p(8, "cores", d=.4), x + 270, y - 205, 300, rot=3, leg="Olhar Digital", tl=22)
q.txt("antena até\nno *passaporte*", p(8, "passaporte", d=-.2), x + 270, y + 200, tam=56)
q.gif("033_desenho_bender_andando", p(8, "passaporte", d=.2), x - 240, y + 340, 280, topo="eu indo tirar", base="o passaporte")
q.tag("Neil Harbisson, desde 2004 · Olhar Digital · Guinness", p(8, "crânio"), x, y + 560, tam=26)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "passaporte", d=-.3), 2, 2, 1.0, dy=60, rot=.5)
# 9 IA: pensamento vira fala
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("pensamento *→ fala*", t + .05, x, y - 560, tam=96, vel=30)
q.foto("cerebro", t + .35, x - 250, y - 220, 380, rot=-3)
q.som(p(9, "inteligência", d=-.1), E + "glitch.wav", .14, dur=.5)
q.txt("+ inteligência\nartificial", p(9, "artificial", d=-.1), x + 250, y - 300, tam=56, cor=B)
q.num(97, p(9, "97%", d=-.2), x + 230, y - 50, suf="%", tam=140, cor=R, d=.3)
q.txt("de acerto", p(9, "acerto"), x + 230, y + 100, tam=54)
q.gif("052_robo_filme_exmachina_tocando_rosto", p(9, "fala", d=.1), x - 230, y + 280, 340, topo="metade gente", base="metade máquina")
q.tag("Univ. da Califórnia em Davis, 2024 · paciente com ELA", p(9, "implante"), x, y + 560, tam=26)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(9, "97%", d=-.3), 3, 2, 1.0, dy=60, rot=-.5)
# 10 consciência quântica + pergunta
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("consciência *quântica*?", t + .05, x, y - 560, tam=84, vel=30)
q.foto("penrose", t + .35, x - 280, y - 270, 280, rot=-3)
q.tag("Roger Penrose", t + .5, x - 280, y - 110, tam=28)
q.imp("microtubulo.jpg", p(10, "quântica", d=.1), x + 250, y - 250, 260, rot=3, leg="microtúbulos de uma célula", tl=22)
q.car("HIPÓTESE POLÊMICA", p(10, "hipótese", d=-.15), x, y + 40, tam=62, rot=-4)
q.gif("118_engracado_sapo_colorido_gritando", p(10, "polêmica", d=.1), x - 300, y + 230, 260, topo="minha cabeça", base="quântica")
q.balao("biológico\nou máquina?", p(10, "biológico", d=-.2), x + 200, y + 300, tam=62, rabo="30%")
q.tag("Penrose e Hameroff, anos 1990 · sem consenso científico", p(10, "consciência"), x, y + 560, tam=26)
q.som(q.ini[11] - 1.6, E + "riser.wav", .14, dur=1.5)
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(10, "biológico", d=-.3), 3, 1, 1.0, dy=60, rot=.5)
# 11 revelação + CTA
q.revela(q.ini[11] - .1, "biológico ou *máquina*?", tam=200)
q.som(q.ini[11] - .1, E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(11, "segue", d=-.1))
