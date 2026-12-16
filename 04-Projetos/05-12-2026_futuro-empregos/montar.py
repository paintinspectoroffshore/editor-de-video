# Padrão 01 FIO CONTÍNUO: o futuro do seu emprego (WEF, O Futuro dos Empregos 2027). Rode da raiz:
#   python 04-Projetos/05-12-2026_futuro-empregos/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
D = 1.2  # câmeras lentas (transições suaves)
WEF = "Fórum Econômico Mundial, O Futuro dos Empregos 2027"

# 0 gancho: 1.500 empresas, de cada 100, 14 ficam pra trás
x, y = q.cel(0, 0); t = 0
q.txt("seu *emprego* em 2032", 0, x, y - 575, tam=86)
q.imp("multidao.jpg", .35, x, y - 220, 820, rot=-1)
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.35, E + "hit.wav", .12, dur=.5)
q.txt("*1.500* empresas", p(0, "empresas", d=-.3), x, y + 110, tam=70)
q.num(14, p(0, "14", d=-.1), x - 250, y + 270, suf="/100", tam=140, cor=R, d=.3); i_14 = q.u
q.car("FICAM PRA TRÁS", p(0, "trás", d=-.05), x + 250, y + 275, tam=44, rot=-8)
q.txt("até o fim: como *não ser* um deles", p(0, "fim", d=-.2), x, y + 450, tam=54)
q.tag(WEF + " · dez/2026", p(0, "trabalho"), x, y + 555, tam=28)
q.cam(0, 0, 0, 1.1, dy=-260, rot=-1.2, d=.01); q.cam(.35, 0, 0, 1.02, dy=-230, rot=.6, d=.45)
q.cam(.8, 0, 0, 1.14, dy=-280, rot=-1.6, d=.3); q.som(.8, E + "whoosh_soft.wav", .08, dur=.4)
q.cam(1.55, 0, 0, 1.13, dy=-170, rot=1.0, d=.35); q.cam(2.45, 0, 0, 1.06, dy=40, rot=-.8, d=.35)
q.som(2.45, E + "whoosh_soft.wav", .1, dur=.4)
q.cam(p(0, "14", d=-.2), 0, 0, 1.12, dy=150, rot=1.0, d=.4)
q.cam(p(0, "fim", d=-.3), 0, 0, 1.0, dy=80, rot=.5, d=D)

# 1 o relatório: Fórum Econômico Mundial, 55 países, expectativas
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o *relatório*", t + .05, x, y - 530, tam=88)
q.imp("davos.jpg", t + .35, x - 220, y - 190, 560, rot=-1)
q.txt("*+1.500*\nempresas", p(1, "fórum", d=-.2), x + 270, y - 300, tam=72)
q.num(55, p(1, "55", d=-.2), x + 270, y - 40, suf=" países", tam=84, cor=B, d=.3)
q.txt("futuro dos\n*empregos*", p(1, "futuro", d=-.2), x - 220, y + 230, tam=64)
q.traco("calendario", p(1, "empregos", d=0), x + 270, y + 220, 170, lw=5)
q.txt("*expectativa* das empresas\n(500+ funcionários)", p(1, "países", d=.2), x, y + 420, tam=46)
q.tag("Diário do Comércio · A Crítica, 03/12/2026", p(1, "relatório"), x, y + 555, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5, d=D)
q.cam(p(1, "mundial", d=-.1), 0, 1, 1.12, dy=-120, rot=-1.0, d=.4)
q.cam(p(1, "empregos", d=-.3), 0, 1, 1.0, dy=80, rot=-.5, d=D)

# 2 vagas: +217 mi, −128 mi, saldo +89 mi
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("vagas até *2032*", t + .05, x, y - 530, tam=88)
q.recorte("p_dc.jpg", t + .35, x, y - 205, 800, rot=-1); i_dc = q.u
q.num(217, p(2, "217", d=-.1), x - 340, y + 140, pre="+", suf=" mi", tam=80, cor=B, d=.3); i_217 = q.u
q.txt("vagas *novas*", p(2, "vagas", d=0), x - 340, y + 250, tam=48)
q.num(128, p(2, "128", d=-.1), x, y + 140, pre="−", suf=" mi", tam=80, cor=R, d=.3)
q.txt("*somem*", p(2, "somem", d=-.1), x, y + 250, tam=48)
q.num(89, p(2, "89", d=-.1), x + 340, y + 140, pre="+", suf=" mi", tam=80, cor=B, d=.3)
q.txt("*saldo*", p(2, "saldo", d=0), x + 340, y + 250, tam=48)
q.car("SOBRAM 89 MILHÕES", p(2, "sobram", d=-.05), x, y + 420, tam=56, rot=-6)
q.som(p(2, "217", d=-.1), E + "hit.wav", .12, dur=.5); q.som(p(2, "128", d=-.1), E + "tick.wav", .1, dur=.4)
q.tag("Diário do Comércio, 03/12/2026", p(2, "primeiro"), x, y + 555, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5, d=D)
q.cam(p(2, "ruim", d=-.1), 0, 2, 1.12, dy=120, rot=1.1, d=.4)
q.cam(p(2, "saldo", d=-.2), 0, 2, 1.0, dy=90, rot=.5, d=D)

# 3 40% das habilidades mudam em 5 anos; currículo = iogurte
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*40%* muda em 5 anos", t + .05, x, y - 530, tam=88)
q.num(40, t + .35, x - 260, y - 290, suf="%", tam=170, cor=R, d=.3)
q.txt("do que você\n*sabe fazer*", p(3, "sabe", d=-.2), x + 250, y - 300, tam=64)
q.foto("iogurte", p(3, "currículo", d=-.3), x - 260, y + 160, 340, rot=-2)
q.txt("currículo com\n*prazo de validade*", p(3, "currículo", d=0), x + 250, y + 110, tam=52)
q.car("VENCE EM 5 ANOS", p(3, "iogurte", d=-.1), x + 230, y + 390, tam=50, rot=-6)
q.som(p(3, "iogurte", d=-.1), E + "pop.wav", .12, dur=.4)
q.tag(WEF, p(3, "cento"), x, y + 555, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(3, "anos", d=-.2), 1, 2, 1.12, dy=60, rot=-1.1, d=.4)
q.cam(p(3, "validade", d=-.3), 1, 2, 1.0, dy=80, rot=-.5, d=D)

# 4 habilidade nº 1: saber usar IA
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("quem foi pro *topo*?", t + .05, x, y - 530, tam=88)
q.imp("ia_uso.jpg", t + .35, x, y - 175, 680, rot=1); i_ia = q.u
q.txt("saber usar\n*inteligência artificial*", p(4, "saber", d=-.1), x - 170, y + 240, tam=56)
q.num(1, p(4, "número", d=-.2), x + 340, y + 230, pre="nº ", tam=150, cor=R, d=.3)
q.som(p(4, "número", d=-.2), E + "hit.wav", .12, dur=.5)
q.txt("a habilidade mais *exigida*", p(4, "empresas", d=-.2), x, y + 430, tam=52)
q.tag("Agência Estado (A Crítica), 03/12/2026", p(4, "topo"), x, y + 555, tam=28)
q.cam(t, 1, 1, 1.0, dy=-90, rot=-.5, d=D)
q.cam(p(4, "virou", d=-.1), 1, 1, 1.12, dy=140, rot=1.1, d=.4)
q.cam(p(4, "empresas", d=-.3), 1, 1, 1.0, dy=80, rot=.5, d=D)

# 5 top 10 que mais crescem: 4 primeiras = tecnologia
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("as que mais *crescem*", t + .05, x, y - 530, tam=88)
q.txt("1. letramento em *IA*", t + .35, x - 150, y - 360, tam=54)
q.txt("2. IA, automação e *dados*", p(5, "quatro", d=-.2), x - 150, y - 240, tam=54)
q.txt("3. *cibersegurança*", p(5, "tecnologia", d=-.3), x - 150, y - 120, tam=54)
q.txt("4. letramento *tecnológico*", p(5, "tecnologia", d=0), x - 150, y, tam=54)
q.traco("chip", p(5, "primeiras", d=0), x + 380, y - 250, 180, lw=5)
q.gif("087_robo_real_robo_maos_trabalhando", p(5, "dados", d=-.2), x + 300, y + 230, 320)
q.car("4 DE TECNOLOGIA", p(5, "tecnologia", d=-.05), x - 200, y + 230, tam=54, rot=-6)
q.tag(WEF, p(5, "crescem"), x, y + 555, tam=28)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(5, "tecnologia", d=-.2), 1, 0, 1.12, dy=-60, rot=-1.1, d=.4)
q.cam(p(5, "dados", d=-.3), 1, 0, 1.0, dy=90, rot=-.5, d=D)

# 6 as outras 6 são humanas
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("e *6 são humanas*", t + .05, x, y - 530, tam=88)
q.imp("equipe.jpg", t + .35, x, y - 185, 580, rot=-1); i_eq = q.u
q.txt("criatividade · curiosidade", p(6, "criatividade", d=-.1), x, y + 120, tam=56)
q.txt("liderança · *equipe*", p(6, "liderança", d=-.1), x, y + 230, tam=56)
q.txt("robô não tem\n*jogo de cintura*", p(6, "robô", d=-.1), x - 170, y + 395, tam=54)
q.car("6 x 4", p(6, "robô", d=-.05), x + 300, y + 395, tam=76, rot=-8)
q.cam(p(6, "equipe", d=-.2), 2, 0, 1.13, dy=120, rot=-1.2, d=.4)
q.som(p(6, "robô", d=-.1), E + "pop.wav", .12, dur=.4)
q.tag(WEF, p(6, "humanas"), x, y + 555, tam=28)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5, d=D)
q.cam(p(6, "criatividade", d=-.1), 2, 0, 1.12, dy=60, rot=1.1, d=.4)
q.cam(p(6, "robô", d=-.3), 2, 0, 1.0, dy=90, rot=.5, d=D)

# 7 programação perdeu espaço: 17% -> 13%
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("e a *programação*?", t + .05, x, y - 530, tam=88)
q.imp("codigo.jpg", t + .35, x - 240, y - 230, 460, rot=-1.5)
q.num(13, p(7, "13", d=-.1), x + 260, y - 330, suf="%", tam=150, cor=R, d=.3)
q.txt("acham\n*essencial*", p(7, "essencial", d=-.2), x + 260, y - 130, tam=58)
q.txt("antes: *17%*", p(7, "17", d=-.2), x + 260, y + 60, tam=62)
q.gif("013_reacao_moca_decepcionada", p(7, "perdeu", d=.1), x - 240, y + 250, 330)
q.car("CAIU", p(7, "perdeu", d=-.05), x + 260, y + 300, tam=96, rot=-8)
q.som(p(7, "perdeu", d=-.05), E + "glitch.wav", .12, dur=.6)
q.tag("Diário do Comércio, 03/12/2026", p(7, "surpresa"), x, y + 555, tam=30)
q.cam(t, 2, 1, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(7, "13", d=-.2), 2, 1, 1.12, dy=-100, rot=-1.1, d=.4)
q.cam(p(7, "anterior", d=-.3), 2, 1, 1.0, dy=80, rot=-.5, d=D)

# 8 mundo de 100 trabalhadores: 36 / 31 / 19
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("mundo de *100* pessoas", t + .05, x, y - 530, tam=88)
q.traco("pessoa", t + .35, x - 400, y - 320, 150, lw=5)
q.num(36, p(8, "36", d=-.1), x - 170, y - 320, tam=120, cor=B, d=.3)
q.txt("seguem\n*tranquilos*", p(8, "tranquilos", d=-.2), x + 260, y - 320, tam=56)
q.traco("lampada", p(8, "31", d=-.1), x - 400, y - 40, 150, lw=5)
q.num(31, p(8, "31", d=-.1), x - 170, y - 40, tam=120, cor=B, d=.3)
q.txt("aprendem\nno *cargo*", p(8, "cargo", d=-.2), x + 260, y - 40, tam=56)
q.traco("seta", p(8, "19", d=-.1), x - 400, y + 240, 150, lw=5)
q.num(19, p(8, "19", d=-.1), x - 170, y + 240, tam=120, cor=B, d=.3)
q.txt("trocam de\n*função*", p(8, "função", d=-.2), x + 260, y + 240, tam=56)
q.txt("e os outros *14*?", p(8, "função", d=.3), x - 180, y + 440, tam=62)
q.tag("Fórum Econômico Mundial (A Crítica, 03/12/2026)", p(8, "imagina"), x, y + 555, tam=28)
q.cam(t, 2, 2, 1.0, dy=-90, rot=-.5, d=D)
q.cam(p(8, "36", d=-.2), 2, 2, 1.12, dy=-140, rot=1.1, d=.4)
q.cam(p(8, "aprendem", d=-.2), 2, 2, 1.0, dy=60, rot=.5, d=D)

# 9 14 de cada 100 sem treinamento (eram 11): piorou
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("os *14* esquecidos", t + .05, x, y - 530, tam=88)
q.imp("treinamento.jpg", t + .35, x, y - 185, 500, rot=1)
q.num(14, p(9, "14", d=-.1), x - 290, y + 180, suf="/100", tam=130, cor=R, d=.3); i_14b = q.u
q.txt("precisam de treino\ne *não vão ter*", p(9, "receber", d=-.4), x + 250, y + 170, tam=50)
q.txt("antes: *11*", p(9, "11", d=-.2), x - 260, y + 410, tam=64)
q.gif("156_dor_senhor_e_casa_pegando_fogo", p(9, "piorou", d=-.3), x + 60, y + 410, 240)
q.car("PIOROU", p(9, "piorou", d=-.05), x + 330, y + 410, tam=70, rot=-8)
q.som(p(9, "piorou", d=-.05), E + "hit.wav", .13, dur=.5)
q.tag("Fórum Econômico Mundial (A Crítica, 03/12/2026)", p(9, "treinamento"), x, y + 555, tam=28)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(9, "receber", d=-.2), 3, 2, 1.12, dy=120, rot=-1.1, d=.4)
q.cam(p(9, "anterior", d=-.2), 3, 2, 1.0, dy=90, rot=-.5, d=D)

# 10 a conta da IA: +19 mi, −18 mi
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("a conta da *IA*", t + .05, x, y - 530, tam=88)
q.recorte("p_ac.jpg", t + .35, x, y - 205, 800, rot=1); i_ac = q.u
q.num(19, p(10, "19", d=-.1), x - 260, y + 130, pre="+", suf=" mi", tam=100, cor=B, d=.3)
q.txt("vagas *criadas*", p(10, "cria", d=0), x - 260, y + 240, tam=48)
q.num(18, p(10, "18", d=-.1), x + 260, y + 130, pre="−", suf=" mi", tam=100, cor=R, d=.3)
q.txt("vagas *apagadas*", p(10, "apaga", d=0), x + 260, y + 240, tam=48)
q.txt("quem não aprende:\nlado *errado* da conta", p(10, "errado", d=-.3), x - 110, y + 420, tam=52)
q.gif("164_interessante_homem_tomando_refrigerante", p(10, "conta", d=-.2), x + 435, y + 415, 150)
q.som(p(10, "apaga", d=-.05), E + "tick.wav", .1, dur=.4)
q.tag("Agência Estado (A Crítica), 03/12/2026", p(10, "própria"), x, y + 555, tam=28)
q.cam(t, 3, 1, 1.0, dy=-90, rot=-.4, d=D)
q.cam(p(10, "18", d=-.2), 3, 1, 1.12, dy=120, rot=1.1, d=.4)
q.cam(p(10, "quem", d=-.2), 3, 1, 1.0, dy=80, rot=.4, d=D)

# 11 como sair dos 14 -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("como *sair dos 14*", t + .05, x, y - 530, tam=88)
q.foto("agenda", p(11, "agenda", d=-.4), x - 270, y - 260, 340, rot=-2)
q.txt("não espera\na *empresa*", t + .35, x + 250, y - 300, tam=66)
q.txt("1. hora na *agenda*", p(11, "agenda", d=-.1), x, y + 60, tam=60)
q.txt("2. aprende no *dia a dia*", p(11, "dia", d=-.2), x, y + 190, tam=60)
q.txt("3. pede pra quem *sabe*", p(11, "sabe", d=-.2), x, y + 320, tam=60); i_fim = q.u
q.car("COMEÇA HOJE", p(11, "ensinar", d=-.1), x + 200, y + 450, tam=56, rot=-6)
q.cam(p(11, "dia", d=-.1), 3, 0, 1.13, dy=140, rot=1.2, d=.4)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5, d=D)
q.cam(p(11, "agenda", d=-.1), 3, 0, 1.12, dy=-40, rot=-1.0, d=.4)
q.cam(p(11, "assim", d=-.2), 3, 0, 1.06, dy=120, rot=-.4, d=1.2)


# ritmo.py: trechos mortos 17-19 s, 37-39 s, 49-51 s
q.cam(p(2, "somem", d=-.1), 0, 2, 1.15, dy=160, rot=-1.3, d=.35)
q.som(p(2, "somem", d=-.1), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(2, "saldo", d=.1), 0, 2, 1.06, dy=100, rot=.8, d=.35)
q.cam(p(6, "curiosidade", d=-.1), 2, 0, 1.15, dy=40, rot=1.3, d=.35)
q.cam(p(6, "liderança", d=-.05), 2, 0, 1.07, dy=150, rot=-.8, d=.35)
q.cam(p(8, "tranquilos", d=-.1), 2, 2, 1.15, dy=-260, rot=-1.3, d=.35)
q.som(p(8, "tranquilos", d=-.1), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(8, "31", d=-.1), 2, 2, 1.07, dy=-20, rot=.9, d=.35)

q.cam(p(8, "19", d=-.1), 2, 2, 1.15, dy=240, rot=1.3, d=.35)
q.som(p(8, "19", d=-.1), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(8, "função", d=0), 2, 2, 1.05, dy=200, rot=-.8, d=.35)
q.car("E OS 14?", p(8, "função", d=.25), q.cel(2, 2)[0] + 330, q.cel(2, 2)[1] + 440, tam=52, rot=-8)

# ligações extras na revelação
q.ligar(i_14, i_14b); q.ligar(i_14b, i_fim); q.ligar(i_ia, i_ac); q.ligar(i_217, i_ac)
q.revela(p(11, "14", d=.25), "seu *emprego* em 2032", tam=170)
q.som(p(11, "14", d=.25), E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(12, "segue", d=-.1))
