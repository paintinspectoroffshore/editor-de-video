# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/04-12-2026_dominio-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho: não veio armada, veio pelo bolso
x, y = q.cel(0, 0); t = 0
q.txt("não veio\n*armada*", -2, x, y - 575, tam=100)
q.gif("060_robo_filme_exterminador_olhos_vermelhos", -1, x - 240, y - 170, 420, topo="o que a gente", base="esperava")
q.car("ERROU", p(0, "errou", d=-.1), x - 240, y - 130, tam=110, rot=-9)
q.foto("celular_bolso", p(0, "bolso", d=-.4), x + 270, y + 60, 360, rot=3)
q.tag("o que chegou", p(0, "bolso"), x + 270, y + 330, tam=40, ima="#d9321f")
q.balao("nem percebeu", p(0, "percebeu", d=-.1), x - 230, y + 280, tam=60, rabo="85%")
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "chegou", d=-.3), 0, 0, 1.0, dy=60, rot=.6)
# 1 nove horas online
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*9 h* por dia online", t + .05, x, y - 560, tam=96, vel=30)
q.imp("p_migalhas.jpg", t + .35, x, y - 280, 700, rot=-1.5, leg="Migalhas, jun/2025", tl=24)
q.num(9, p(1, "nove", d=-.2), x - 230, y + 10, pre="+", suf=" h", tam=130, cor=R, d=.3)
q.tag("2º do mundo", p(1, "segundo", d=-.1), x + 250, y - 90, tam=50, ima="#d9321f")
q.foto("dormindo_celular", p(1, "dorme", d=-.5), x + 260, y + 230, 260, rot=3)
q.txt("mais tempo\nque *dormindo*", p(1, "dorme", d=-.2), x - 230, y + 270, tam=60)
q.tag("We Are Social/Meltwater 2024 · Migalhas", p(1, "mundo"), x - 120, y + 560, tam=30)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "segundo", d=-.2), 0, 1, 1.0, dy=60, rot=-.6)
# 2 205 checagens
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*205* vezes por dia", t + .05, x, y - 560, tam=96, vel=30)
q.foto("mao_celular", t + .35, x - 260, y - 210, 380, rot=-4)
q.num(205, p(2, "205", d=-.2), x + 240, y - 270, suf="x", tam=150, cor=R, d=.4)
q.txt("1 a cada\n*5 minutos*", p(2, "cinco", d=-.2), x + 240, y - 40, tam=62)
q.conversa("Mãe", [("ele", "Larga esse celular!", p(2, "vezes")), ("eu", "Tô só vendo a hora", p(2, "quase"))], p(2, "vezes", d=-.5), x - 40, y + 320, 560)
q.tag("Reviews.org, jan/2025 · 1.000 adultos dos EUA", p(2, "acordada"), x, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "vezes", d=-.3), 0, 2, 1.0, dy=60, rot=.6)
# 3 nomofobia
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*60%*: ansiedade", t + .05, x, y - 560, tam=100, vel=30)
q.imp("p_nomofobia.jpg", t + .35, x, y - 190, 600, rot=2, leg="Hardware.com.br, set/2024", tl=24)
q.car("NOMOFOBIA", p(3, "nomofobia", d=-.15), x - 120, y + 150, tam=84, rot=-5)
q.txt("medo de ficar\n*sem celular*", p(3, "medo", d=-.1), x - 200, y + 300, tam=58)
q.gif("143_medo_gato_desenho_tenso", p(3, "medo", d=.3), x + 300, y + 300, 300, topo="eu com", base="2% de bateria")
q.tag("Nomophobia.com · 758 brasileiros, autodeclarado", p(3, "nome"), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "nome", d=-.2), 1, 2, 1.0, dy=60, rot=-.5)
# 4 quem escolhe o que você vê
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("quem *escolhe*?", t + .05, x, y - 560, tam=110, vel=30)
q.foto("feed", t + .35, x - 220, y - 260, 500, rot=-3)
q.balao("nem é você", p(4, "nem", d=-.1), x + 280, y - 300, tam=56, rabo="20%")
q.txt("+ da *metade* do que\naparece no Instagram", p(4, "metade", d=-.2), x, y + 60, tam=62)
q.txt("foi a *IA* que escolheu", p(4, "escolheu", d=-.6), x, y + 290, tam=76, cor=G)
q.tag("Mark Zuckerberg, 2024 · declaração da Meta", p(4, "instagram"), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "metade", d=-.3), 1, 1, 1.0, dy=60, rot=.5)
# 5 Brasil 3º no ChatGPT
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("Brasil *3º* no ChatGPT", t + .05, x, y - 560, tam=84, vel=30)
q.imp("p_canaltech.jpg", t + .35, x, y - 190, 700, rot=-1.5, leg="Canaltech, 12/08/2025", tl=24)
q.num(3, p(5, "terceiro", d=-.2), x - 300, y + 320, suf="º", tam=170, cor=R, d=.3)
q.txt("país que mais\n*usa no mundo*", p(5, "usa", d=-.1), x + 170, y + 320, tam=60)
q.tag("dado da própria OpenAI", p(5, "mundo"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "brasil", d=-.1), 1, 0, 1.0, dy=60, rot=-.5)
# 6 MIT: o cérebro no ChatGPT
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o cérebro no *ChatGPT*", t + .05, x, y - 560, tam=80, vel=30)
q.foto("eeg", t + .35, x - 290, y - 200, 340, rot=-3)
q.imp("p_mit.jpg", p(6, "cérebro", d=.1), x + 230, y - 270, 520, rot=2, leg="Hardware.com.br", tl=24)
q.txt("menos\n*conexões*", p(6, "conexões", d=-.3), x + 230, y + 20, tam=62)
q.num(83, p(6, "83%", d=-.2), x - 250, y + 300, suf="%", tam=140, cor=R, d=.3)
q.txt("não lembrou\numa frase do\n*próprio texto*", p(6, "lembravam", d=-.1), x + 230, y + 300, tam=48)
q.tag("MIT Media Lab, jun/2025 · 54 pessoas, sem revisão", p(6, "redação"), x, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "83%", d=-.3), 2, 0, 1.0, dy=60, rot=.5)
# 7 Microsoft: confia mais, pensa menos
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("*319* profissionais", t + .05, x, y - 560, tam=100, vel=30)
q.foto("escritorio", t + .35, x - 270, y - 230, 400, rot=-2)
q.imp("p_microsoft.jpg", p(7, "profissionais", d=.1), x + 250, y - 250, 460, rot=3, leg="Olhar Digital, 14/02/2025", tl=24)
q.txt("mais confiança na IA\n= *menos pensamento crítico*", p(7, "quanto", d=-.1), x, y + 130, tam=56)
q.balao("deixa que a IA pensa", p(7, "própria", d=-.3), x + 150, y + 370, tam=50, rabo="20%")
q.tag("Microsoft + Carnegie Mellon, 2025 · questionário", p(7, "confiam"), x, y + 560, tam=30)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "quanto", d=-.3), 2, 1, 1.0, dy=60, rot=-.5)
# 8 72% dos adolescentes
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*72%* dos adolescentes", t + .05, x, y - 560, tam=80, vel=30)
q.imp("p_jovens.jpg", t + .35, x + 220, y - 210, 500, rot=2, leg="Fast Company Brasil, 2025", tl=24)
q.foto("adolescente", p(8, "jovens", d=.2), x - 270, y - 170, 380, rot=-3)
q.num(72, p(8, "72%", d=-.2), x - 240, y + 250, suf="%", tam=140, cor=R, d=.3)
q.txt("já conversou com\num *amigo de IA*", p(8, "amigo", d=-.2), x + 230, y + 250, tam=52)
q.tag("Common Sense Media, jul/2025 · EUA, 13 a 17 anos", p(8, "americanos"), x, y + 560, tam=30)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "72%", d=-.3), 2, 2, 1.0, dy=60, rot=.5)
# 9 Character.ai proíbe menores
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("proibido para *menores*", t + .05, x, y - 560, tam=84, vel=30)
q.imp("p_character.jpg", t + .35, x, y - 180, 640, rot=-1.5, leg="Olhar Digital, 29/10/2025", tl=24)
q.car("MENOS DE 18: NÃO", p(9, "proibir", d=-.1), x + 170, y + 90, tam=46, rot=6)
q.txt("depois de\n*processos*", p(9, "processos", d=-.2), x + 260, y + 270, tam=60)
q.gif("083_robo_ia_mao_robo_e_humana", p(9, "máquina", d=-.3), x - 230, y + 300, 380, topo="a nova", base="melhor amiga")
q.tag("vale desde 25/11/2025", p(9, "justiça"), x, y + 560, tam=30)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(9, "processos", d=-.3), 3, 2, 1.0, dy=60, rot=-.5)
# 10 sem exército + pergunta
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("sem *exército*", t + .05, x, y - 560, tam=110, vel=30)
q.imp("multidao_celular.jpg", t + .35, x, y - 180, 620, rot=-2)
q.txt("bastou parar de\n*pensar sozinho*", p(10, "bastou", d=-.1), x, y + 160, tam=68)
q.balao("1 dia sem celular?", p(10, "ficaria", d=-.2), x, y + 400, tam=68, rabo="50%")
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(10, "bastou", d=-.2), 3, 1, 1.0, dy=60, rot=.5)
# 11 revelação + CTA
q.revela(q.ini[11] - .1, "*1 dia* sem celular?", tam=230)
q.salvar(cta=p(11, "segue", d=-.1))
