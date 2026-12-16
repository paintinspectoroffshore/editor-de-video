# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/04-12-2026_riscos-humanidade/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
E = "earshot/"
# 0 gancho: 1 em 6
x, y = q.cel(0, 0); t = 0
q.txt("catástrofe sem volta\nneste século: *1 em 6*", -2, x, y - 575, tam=84)
q.foto("terra", -1, x - 200, y + 20, 520, rot=-2)
q.som(0, E + "boom_grave.wav", .18, dur=.5)
q.tag("a Terra vista do espaço · NASA", .25, x - 200, y + 330, tam=28, rot=-1)
q.foto("ord", p(0, "filósofo", d=-.1), x + 320, y - 200, 220, rot=3)
q.tag("Toby Ord, Oxford", p(0, "oxford"), x + 320, y - 50, tam=30, rot=2)
q.foto("dado", p(0, "seis", d=-.3), x + 300, y + 130, 200, rot=-6)
q.txt("= *roleta-russa*", p(0, "roleta-russa", d=-.1), x + 280, y + 260, tam=56)
q.balao("e não é a bomba", p(0, "bomba", d=-.3), x - 120, y + 450, tam=54, rabo="80%")
q.tag("O Precipício (2020) · estimativa do autor", p(0, "seis"), x, y + 560, tam=28)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "roleta-russa", d=-.3), 0, 0, 1.0, dy=60, rot=.6)
# 1 vírus: 1918
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*1918*: gripe espanhola", t + .05, x, y - 560, tam=84, vel=30)
q.imp("gripe1918.jpg", t + .35, x - 90, y - 170, 640, rot=-1.5, leg="enfermaria no Kansas (EUA), 1918", tl=24)
q.som(p(1, "vírus", d=-.1), E + "batimento.wav", .12, dur=2.5)
q.txt("*1/3* do mundo infectado", p(1, "terço", d=-.2), x, y + 100, tam=62)
q.num(50, p(1, "50", d=-.2), x - 250, y + 290, pre="~", suf=" mi", tam=96, cor=R, d=.3)
q.txt("de mortos", p(1, "milhões"), x - 250, y + 410, tam=48)
q.foto("rodrigues", p(1, "presidente", d=-.3), x + 300, y + 330, 210, rot=3)
q.tag("Rodrigues Alves, †1919", p(1, "presidente"), x + 300, y + 500, tam=30)
q.tag("CDC · Fiocruz", p(1, "milhões"), x - 250, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "terço", d=-.2), 0, 1, 1.0, dy=60, rot=-.6)
# 2 ganho de função
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("vírus *turbinado*\nde propósito", t + .05, x, y - 575, tam=84, vel=30)
q.imp("laboratorio.jpg", t + .35, x - 260, y - 80, 330, rot=-2, leg="laboratório de biossegurança · CDC", tl=22)
q.foto("virus", p(2, "vírus", d=-.1), x + 290, y - 200, 300, rot=4)
q.tag("H5N1 ao microscópio", p(2, "contagioso"), x + 290, y - 20, tam=28)
q.car("GANHO DE FUNÇÃO", p(2, "ganho", d=-.15), x - 190, y + 270, tam=54, rot=-5)
q.gif("017_reacao_figura_no_escuro", p(2, "função", d=.2), x + 340, y + 360, 280, topo="o vírus", base="melhorado")
q.tag("H5N1 em 2012 · EUA cortaram verbas em 2025", p(2, "propósito"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "ganho", d=-.3), 0, 2, 1.0, dy=60, rot=.6)
# 3 a bomba: 12 mil ogivas
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *bomba*", t + .05, x, y - 560, tam=110, vel=36)
q.som(t + .05, E + "alarme.wav", .12, dur=.5)
q.imp("p_sipri.jpg", t + .35, x + 220, y - 270, 480, rot=3, leg="relatório SIPRI 2026", tl=24)
q.num(12, p(3, "12", d=-.2), x - 280, y - 330, pre="~", suf=" mil", tam=120, cor=R, d=.3)
q.txt("ogivas", p(3, "ogivas"), x - 280, y - 190, tam=56)
q.imp("missil.jpg", p(3, "nucleares", d=-.1), x - 260, y + 180, 400, rot=-3, leg="teste de míssil · EUA", tl=22)
q.txt("EUA + Rússia:\n*~83%*", p(3, "rússia", d=-.1), x + 250, y + 30, tam=62)
q.gif("021_reacao_olhar_serio_no_carro", p(3, "80%", d=.3), x + 250, y + 340, 300, topo="83%", base="em dois países")
q.tag("SIPRI, Anuário 2026", p(3, "ogivas"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "rússia", d=-.3), 1, 2, 1.0, dy=60, rot=-.5)
# 4 inverno nuclear
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o sol *apagado*", t + .05, x, y - 560, tam=104, vel=30)
q.foto("cogumelo", t + .35, x - 240, y - 170, 420, rot=-2)
q.som(p(4, "fumaça", d=-.2), E + "geiger.wav", .10, dur=1.5)
q.txt("fumaça cobre\no céu por anos", p(4, "fumaça"), x + 260, y - 300, tam=54)
q.num(5, p(4, "5", d=-.2), x + 200, y + 80, pre="+", suf=" bilhões", tam=100, cor=R, d=.3)
q.txt("de mortos de *fome*", p(4, "fome", d=-.2), x + 100, y + 230, tam=60)
q.tag("estudo Xia et al., Nature Food, 2022", p(4, "estudo"), x, y + 560, tam=28)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "estudo", d=-.2), 1, 1, 1.0, dy=60, rot=.5)
# 5 Relógio do Juízo Final
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("*85 s* da meia-noite", t + .05, x, y - 560, tam=96, vel=30)
q.imp("p_relogio.jpg", t + .35, x, y - 190, 620, rot=-1.5, leg="jan/2026", tl=24)
q.som(p(5, "relógio", d=-.1), E + "relogio.wav", .14, dur=1.2)
q.foto("relogio", p(5, "relógio", d=-.1), x - 290, y + 250, 300, rot=-4)
q.num(85, p(5, "85", d=-.2), x + 230, y + 130, suf=" s", tam=130, cor=R, d=.3)
q.car("RECORDE", p(5, "recorde", d=-.15), x + 230, y + 400, tam=70, rot=-6)
q.tag("Boletim dos Cientistas Atômicos, 27/01/2026", p(5, "meia-noite"), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "85", d=-.3), 1, 0, 1.0, dy=60, rot=-.5)
# 6 dinossauros
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("há *66 milhões* de anos", t + .05, x, y - 560, tam=84, vel=30)
q.imp("asteroide.jpg", t + .35, x - 200, y - 190, 500, rot=-2, leg="ilustração · NASA", tl=22)
q.txt("pedra de\n*10 km*", p(6, "10", d=-.2), x + 300, y - 330, tam=64)
q.som(p(6, "pedra", d=-.1), E + "explosao.wav", .18, dur=1.8)
q.foto("dino", p(6, "dinossauros", d=-.3), x + 250, y + 210, 380, rot=3)
q.gif("039_desenho_rapaz_com_caveiras", p(6, "acabou", d=.1), x - 260, y + 330, 300, topo="dinossauros", base="game over")
q.tag("cratera de Chicxulub, México: ~180 km", p(6, "dinossauros"), x, y + 560, tam=28)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "pedra", d=-.2), 2, 0, 1.0, dy=60, rot=.5)
# 7 DART
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a *defesa* da Nasa", t + .05, x, y - 560, tam=100, vel=30)
q.imp("p_dart.jpg", t + .35, x + 200, y - 250, 520, rot=2, leg="out/2022", tl=24)
q.imp("dart.jpg", p(7, "nave", d=-.2), x - 280, y - 240, 400, rot=-4, leg="ilustração · NASA", tl=22)
q.som(p(7, "bateu", d=-.1), E + "whoosh_soft.wav", .12, dur=.4)
q.num(32, p(7, "32", d=-.2), x - 200, y + 170, suf=" min", tam=130, cor=R, d=.3)
q.txt("de órbita a menos", p(7, "minutos"), x - 200, y + 320, tam=50)
q.balao("funcionou", p(7, "minutos", d=.3), x + 280, y + 280, tam=56, rabo="20%")
q.tag("NASA, missão DART, 2022", p(7, "nasa"), x, y + 560, tam=28)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "32", d=-.4), 2, 1, 1.0, dy=60, rot=-.5)
# 8 as contas de Ord
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("as contas de *Ord*", t + .05, x, y - 560, tam=100, vel=30)
q.foto("ord", t + .35, x - 400, y - 300, 160, rot=-3)
q.txt("asteroide: 1 em 1.000.000", p(8, "asteroide", d=-.1), x + 60, y - 200, tam=54, cor=G)
q.txt("guerra nuclear: 1 em 1.000", p(8, "nuclear", d=-.1), x + 60, y - 50, tam=54, cor=G)
q.txt("vírus de laboratório: *1 em 30*", p(8, "laboratório", d=-.1), x + 20, y + 100, tam=54)
q.balao("e o primeiro da lista?", p(8, "30", d=.4), x, y + 360, tam=66, rabo="50%")
q.tag("O Precipício, 2020 · estimativas do autor", p(8, "contas"), x, y + 560, tam=28)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "nuclear", d=-.2), 2, 2, 1.0, dy=60, rot=.5)
# 9 IA: 1 em 10
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("1º da lista: *IA*", t + .05, x, y - 560, tam=100, vel=30)
q.gif("054_robo_filme_exterminador_garra", t + .35, x - 240, y - 200, 400, topo="o primeiro", base="da lista")
q.som(p(9, "inteligência", d=-.1), E + "glitch.wav", .14, dur=.5)
q.txt("*1 em 10*", p(9, "10", d=-.2), x + 270, y - 300, tam=120)
q.txt("vírus + armas\n+ ataques", p(9, "acelerar", d=-.1), x + 260, y - 80, tam=60, cor=B)
q.txt("pesquisa com 2.778 cientistas de IA:\nchance mediana de *5%*", p(9, "outros", d=-.3), x, y + 230, tam=48)
q.tag("O Precipício, 2020 · AI Impacts, 2023", p(9, "10"), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(9, "acelerar", d=-.2), 3, 2, 1.0, dy=60, rot=-.5)
# 10 40 mil moléculas + pergunta
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("*40 mil* moléculas tóxicas", t + .05, x, y - 560, tam=72, vel=30)
q.foto("moleculas", t + .35, x - 280, y - 240, 290, rot=-3)
q.num(6, p(10, "seis", d=-.2), x + 250, y - 300, pre="em ", suf=" h", tam=120, cor=R, d=.3)
q.txt("IA feita para criar remédios", p(10, "remédios", d=-.1), x + 40, y + 10, tam=48, cor=B)
q.tag("nenhuma foi fabricada · Nature Mach. Intell., 2022", p(10, "tóxicas"), x, y + 140, tam=28)
q.balao("qual chega primeiro?", p(10, "qual", d=-.1), x, y + 360, tam=70, rabo="50%")
q.som(q.ini[11] - 1.6, E + "riser.wav", .14, dur=1.5)
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(10, "qual", d=-.3), 3, 1, 1.0, dy=60, rot=.5)
# 11 revelação + CTA
q.revela(q.ini[11] - .1, "qual chega *primeiro*?", tam=230)
q.som(q.ini[11] - .1, E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(11, "segue", d=-.1))
