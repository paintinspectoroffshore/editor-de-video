# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/29-11-2026_quantico-agi/montar.py
import math, os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0-1 gancho
x, y = q.cel(0, 0)
q.txt("a mente + *a máquina*", -2, x, y - 560, tam=92)
q.foto("lhama2", -1, x - 270, y - 170, 330, rot=-2)
q.foto("modeloq", -1, x + 270, y - 140, 290, bug=p(0, "máquina"), bugDur=.8)
q.balao("oi?", p(0, "estranha", d=-.4), x + 10, y - 290, tam=64, rabo="12%")
q.txt("AGI", p(1, "agi"), x - 270, y + 130, tam=150, cor=R, vel=14)
q.txt("quântico", p(1, "quântico", d=-.2), x + 240, y + 150, tam=120, cor=B, vel=22)
q.lin(p(1, "juntos"), [[x - 270, y + 310], [x - 60, y + 390]], lw=9, seta=True, d=.3); q.lin(p(1, "juntos"), [[x + 240, y + 310], [x + 60, y + 390]], lw=9, seta=True, d=.3)
q.txt("muda a *história*", p(1, "história"), x, y + 410, tam=112, vel=26)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(.4, 0, 0, 1.0, d=1.7, dy=-30); q.cam(p(1, "agi"), 0, 0, 1.0, dy=30, rot=.6)
# 2 AGI
x, y = q.cel(0, 1); t = q.ini[2]
q.txt("AGI", t + .1, x - 250, y - 565, tam=190, cor=R, vel=14)
q.txt("inteligência\nartificial\n*geral*", p(2, "inteligência"), x + 220, y - 560, tam=84, vel=34)
q.foto("capivara", t + .4, x - 260, y - 130, 420, rot=-2)
q.tag("IA de hoje", p(2, "hoje", d=-.3), x - 260, y + 110, tam=54)
q.car("ARRASA", p(2, "arrasa"), x + 220, y - 150, tam=76, rot=-6, cor=B); q.car("TROPEÇA", p(2, "tropeça"), x + 230, y - 10, tam=76, rot=5)
q.foto("suricato", p(2, "aprenderia", d=-.3), x + 320, y + 290, 180)
q.balao("eu aprendo tudo", p(2, "tudo"), x - 60, y + 200, tam=58, rabo="85%")
q.txt("o que um\nhumano *aprende*", p(2, "humano"), x - 130, y + 350, tam=90, vel=26)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.6); q.cam(p(2, "aprenderia", d=-.4), 0, 1, 1.0, dy=50, rot=-.6)
# 3 como funciona
x, y = q.cel(0, 2); t = q.ini[3]
q.txt("como *funciona*?", t + .05, x, y - 560, tam=112, vel=40)
for c, n in ((0, 4), (1, 5), (2, 3)):
    for k in range(n):
        for k2 in range((5, 3, 0)[c]):
            if c < 2: q.lin(p(3, "redes") + c * .25 + k * .03, [[x - 380 + c * 170, y - 340 + k * 100 + (5 - n) * 50], [x - 380 + (c + 1) * 170, y - 340 + k2 * 100 + (5 - (5, 3)[c]) * 50]], cor="cinza", lw=2.5, d=.3)
for c, n in ((0, 4), (1, 5), (2, 3)):
    for k in range(n): q.add("ima", t + .25 + c * .2 + k * .04, x - 380 + c * 170, y - 340 + k * 100 + (5 - n) * 50, s=56, cor=["#1f4fc4", "#33353b", "#d9321f"][c])
q.foto("hamster", p(3, "treinam", d=-.3), x + 270, y - 180, 340)
q.balao("só mais\num dado", p(3, "dados"), x + 270, y + 85, tam=48, rabo="40%")
for k, (w, s) in enumerate((("planejam", "planeja"), ("ferramentas", "usa ferramentas"), ("erros", "corrige os erros"))):
    q.add("caixa", p(3, w), x - 400, y + 240 + k * 110, w=62, h=62, lw=6, d=.2); q.lin(p(3, w) + .2, [[x - 388, y + 270 + k * 110], [x - 368, y + 295 + k * 110], [x - 318, y + 225 + k * 110]], cor=R, lw=9, d=.2)
    q.txt(s, p(3, w), x - 290, y + 228 + k * 110, tam=76, centro=False, vel=34)
q.cam(t, 0, 2, 1.0, dy=-70, rot=-.6); q.cam(p(3, "planejam", d=-.3), 0, 2, 1.0, dy=40, rot=.6)
# 4 vanguarda AGI
x, y = q.cel(1, 2); t = q.ini[4]
q.txt("quem está na *frente*?", t + .05, x, y - 555, tam=86, vel=44)
q.imp("p_reuniao.jpg", t + .4, x - 130, y - 270, 560, rot=-2, leg="chefes de IA em reunião, 2023", tl=28)
q.foto("avestruz", p(4, "frente"), x + 390, y - 130, 120)
q.balao("eu!", p(4, "frente", d=.15), x + 350, y - 385, tam=50, rabo="60%")
for k, (w, s) in enumerate((("openai", "OpenAI"), ("deepmind", "Google DeepMind"), ("anthropic", "Anthropic"), ("xai", "xAI"), ("meta", "Meta"))):
    q.tag(s, p(4, w), x + (-300, 170, -290, 90, 350)[k], y + (40, 40, 140, 140, 140)[k], tam=50, rot=(-1) ** k * 1.5)
q.lin(p(4, "demis"), [[x - 440, y + 340], [x + 450, y + 336]], lw=8, seta=True, d=.5)
q.num(50, p(4, "50%"), x - 220, y + 215, suf="%", tam=120, d=.4); q.txt("até 2030", p(4, "2030"), x - 220, y + 355, tam=76, cor=B)
q.txt("Hassabis", p(4, "hassabis"), x - 220, y + 440, tam=56)
q.txt("2033", p(4, "2033"), x + 240, y + 215, tam=120, cor=R, vel=14); q.txt("Metaculus", p(4, "metaculus"), x + 240, y + 355, tam=76)
q.tag("fontes: compilações de previsões, 2026", p(4, "2033"), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.6); q.cam(p(4, "demis"), 1, 2, 1.0, dy=50, rot=-.5)
# 5 qubit
x, y = q.cel(1, 1); t = q.ini[5]
q.txt("agora, o *quântico*", t + .05, x, y - 560, tam=96, vel=44)
q.txt("bit", t + .5, x - 270, y - 420, tam=110)
q.add("caixa", p(5, "bit", d=-.3), x - 410, y - 270, w=130, h=150, lw=8, d=.3); q.add("caixa", p(5, "bit"), x - 250, y - 270, w=130, h=150, lw=8, d=.3)
q.txt("0", p(5, "zero"), x - 345, y - 270, tam=130, cor=B); q.txt("1", p(5, "um", 2), x - 185, y - 270, tam=130, cor=R)
q.lin(t + .6, [[x, y - 400], [x, y + 60]], cor="cinza", dash=True, lw=5, d=.4)
q.txt("qubit", t + .8, x + 260, y - 420, tam=110)
q.add("elipse", p(5, "qubit"), x + 260, y - 130, rx=160, ry=155, cor=B, d=.4); q.add("elipse", p(5, "qubit", d=.2), x + 260, y - 130, rx=160, ry=45, cor="cinza", lw=4, d=.4)
q.lin(p(5, "mistura"), [[x + 260, y - 130], [x + 355, y - 235]], cor=R, lw=10, seta=True, d=.3)
q.txt("0 *e* 1", p(5, "mistura"), x + 260, y + 45, tam=84)
q.foto("foca", p(5, "mistura", d=-.2), x - 220, y + 330, 440, rot=-2, bug=p(5, "mistura"), bugDur=1.2)
q.balao("tô nos dois", p(5, "dois"), x - 190, y + 110, tam=56, rabo="8%")
q.txt("até alguém\n*medir*", p(5, "até"), x + 285, y + 330, tam=74, vel=26)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.6); q.cam(p(5, "mistura", d=-.2), 1, 1, 1.0, dy=40, rot=.6)
# 6 emaranhamento e frio
x, y = q.cel(1, 0); t = q.ini[6]
q.txt("emaranhamento", p(6, "se", d=-.3), x, y - 560, tam=112, vel=30)
for k in range(8):
    a = k * math.pi / 4; q.add("ima", t + .2 + k * .06, x - 250 + 150 * math.cos(a), y - 270 + 140 * math.sin(a), s=58, cor=["#1f4fc4", "#d9321f"][k % 2])
    for j in (3, 5):
        b = (k + j) * math.pi / 4; q.lin(p(6, "conectam") + k * .04, [[x - 250 + 150 * math.cos(a), y - 270 + 140 * math.sin(a)], [x - 250 + 150 * math.cos(b), y - 270 + 140 * math.sin(b)]], cor="cinza", lw=3, d=.25)
for k in range(4):
    yy = y - 390 + k * 80; ok = k == 2
    q.lin(p(6, "caminhos") + k * .08, [[x + 60, yy], [x + 430, yy + (0 if ok else (-1) ** k * 14)]], cor=B if ok else "cinza", lw=12 if ok else 6, seta=ok, d=.35)
    if not ok: q.add("xis", p(6, "cancelam") + k * .1, x + 250, yy, s=24, lw=8)
q.txt("a certa ganha força", p(6, "certa"), x + 235, y - 110, tam=46, cor=B, vel=34)
q.foto("pinguim", p(6, "dramático", d=-.2), x - 220, y + 180, 480)
q.balao("tá quente aqui", p(6, "muitos"), x + 210, y + 40, tam=58, rabo="8%", rot=3)
q.imp("p_geladeira.jpg", p(6, "chips"), x + 290, y + 305, 250, rot=3, leg="geladeira quântica", tl=26)
q.txt("mais frio que o *espaço*", p(6, "frios"), x, y + 500, tam=76, vel=32)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.6); q.cam(p(6, "dramático", d=-.3), 1, 0, 1.0, dy=70, rot=-.6)
# 7 Willow
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("Willow · Google", t + .1, x - 80, y - 555, tam=100, vel=30)
q.txt("2024", p(7, "2024"), x + 400, y - 550, tam=90, cor=B, vel=14)
q.foto("modeloq", t + .35, x - 310, y - 180, 280)
q.num(105, p(7, "105"), x + 190, y - 420, suf=" qubits", tam=120, d=.5)
q.foto("guaxinim", p(7, "fez"), x + 210, y - 120, 440, rot=-2)
q.txt("< 5 minutos", p(7, "cinco"), x + 200, y + 70, tam=104, cor=R, vel=20)
q.lin(p(7, "supercomputador"), [[x - 440, y + 215], [x + 440, y + 212]], cor="cinza", dash=True, lw=5, d=.4)
q.txt("supercomputador:", p(7, "supercomputador"), x - 220, y + 225, tam=58)
q.txt("10 septilhões de anos", p(7, "dez"), x, y + 300, tam=80, cor=B, vel=24)
q.txt("universo: 14 bilhões", p(7, "universo"), x - 160, y + 425, tam=64, vel=30)
q.foto("suricato", p(7, "universo"), x + 390, y + 470, 110); q.balao("quê?", p(7, "bilhões"), x + 285, y + 445, tam=44, rabo="75%")
q.tag("conta de teste · fonte: Google, dez/2024", p(7, "anos"), x - 120, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.6); q.cam(p(7, "supercomputador", d=-.3), 2, 0, 1.0, dy=60, rot=.6)
# 8 corrida quântica
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("a *corrida*", t + .05, x - 230, y - 560, tam=112, vel=36)
q.foto("avestruz2", t + .3, x + 270, y - 370, 350)
for k, (w, s) in enumerate((("google", "Google"), ("ibm", "IBM"), ("quantinuum", "Quantinuum"), ("ionq", "IonQ"), ("china", "China"))):
    q.tag(s, p(8, w), x + (-340, -130, -220, 110, 330)[k], y + (-380, -270, -160, -160, -160)[k], tam=52, rot=(-1) ** k * 1.5)
q.foto("camelo", p(8, "também"), x - 290, y + 150, 310, rot=-2)
q.balao("2,2 quintilhões\nde contas por segundo", p(8, "supercomputador"), x + 210, y - 20, tam=48, rabo="6%")
q.tag("LineShine · TOP500, jun/2026", p(8, "rápido"), x + 220, y + 130, tam=34)
q.num(200, p(8, "200"), x + 130, y + 210, tam=150, d=.5); q.txt("IBM, 2029", p(8, "2029"), x + 130, y + 365, tam=60)
q.num(30, p(8, "30"), x + 390, y + 210, tam=150, cor=R, d=.4); q.txt("Infleqtion", p(8, "infleqtion"), x + 385, y + 365, tam=46)
q.txt("qubits lógicos", p(8, "qubits"), x + 225, y + 445, tam=64, vel=34)
q.tag("metas e anúncios das empresas", p(8, "2026"), x, y + 565, tam=30)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.6); q.cam(p(8, "também"), 2, 1, 1.0, dy=40, rot=-.6)
# 9 calma
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("mas *calma*", t + .03, x - 90, y - 565, tam=128, vel=34)
q.foto("papagaio", t + .25, x - 30, y - 210, 540)
q.balao("relaxa", p(9, "calma"), x + 340, y - 400, tam=54, rabo="15%")
q.txt("mais rápido pra tudo", p(9, "quântico"), x, y - 10, tam=80, vel=34); q.lin(p(9, "tudo"), [[x - 440, y + 45], [x + 440, y + 30]], cor=R, lw=11, d=.25)
q.txt("rodar AGI melhor?", p(9, "ninguém"), x, y + 110, tam=86, vel=30)
q.car("NÃO PROVADO", p(9, "melhor", d=-.3), x, y + 280, tam=84, rot=-4)
q.txt("os dois em *dupla*", p(9, "dois"), x, y + 400, tam=96, cor=B, vel=30)
q.cam(t, 2, 2, 1.0, dy=-70, rot=-.6); q.cam(p(9, "ninguém"), 2, 2, 1.0, dy=60, rot=.6)
# 10-11 dupla
x, y = q.cel(3, 2); t = q.ini[10]
q.foto("lhama", t + .1, x - 290, y - 330, 350, rot=-2); q.foto("modeloq", t + .5, x + 310, y - 310, 230)
q.balao("e se...?", p(10, "perguntas", d=-.3), x - 10, y - 480, tam=62, rabo="8%")
q.txt("AGI pergunta", p(10, "perguntas"), x - 260, y - 95, tam=66, cor=R); q.txt("quântico simula", p(10, "simula"), x + 245, y - 50, tam=60, cor=B)
q.lin(p(10, "simula"), [[x - 90, y - 320], [x + 170, y - 320]], lw=9, seta=True, d=.3); q.lin(p(10, "átomo"), [[x + 170, y - 250], [x - 90, y - 250]], lw=9, seta=True, d=.3)
for k, (w, s) in enumerate((("remédios", "remédios"), ("baterias", "baterias"), ("materiais", "materiais"))): q.tag(s, p(10, w), x - 310 + k * 310, y + 100, tam=52, rot=(-1) ** k * 2)
q.txt("décadas → *menos*?", p(10, "décadas", d=-.3), x, y + 160, tam=90, vel=34)
q.tag("AlphaQubit: IA acha erros quânticos", p(11, "alphaqubit"), x, y + 345, tam=44, ima="#1f4fc4")
q.txt("um melhora o *outro*", p(11, "melhora", d=-.1), x, y + 400, tam=92, vel=40)
q.foto("esquilo", p(11, "começou"), x + 40, y + 570, 260)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.6); q.cam(q.ini[11] - .1, 3, 2, 1.0, dy=40, rot=-.6)
# 12 lado sombrio
x, y = q.cel(3, 1); t = q.ini[12]
q.txt("o lado *sombrio*", t + .05, x, y - 560, tam=118, vel=40)
q.foto("guaxinim2", t + .3, x - 240, y - 180, 360, rot=-2)
q.balao("não fui eu", p(12, "estudo"), x + 200, y - 350, tam=56, rabo="8%")
q.foto("cadeado", p(12, "qubits"), x + 290, y - 130, 170, bug=p(12, "quebraria"), bugDur=.9)
q.txt("< 1 milhão", p(12, "milhão", d=-.2), x - 200, y + 60, tam=104, cor=B, vel=24); q.txt("de qubits", p(12, "qubits"), x - 200, y + 180, tam=68)
q.car("RSA", p(12, "rsa"), x + 290, y + 150, tam=110, rot=-8)
q.txt("< 1 semana", p(12, "semana", d=-.3), x, y + 265, tam=130, cor=R, vel=24)
q.txt("trocando as *fechaduras*", p(12, "trocando"), x, y + 425, tam=78, vel=34)
q.tag("Gidney, Google, 2025 (estimativa)", p(12, "rsa"), x, y + 565, tam=32)
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.5); q.cam(p(12, "rsa", d=-.3), 3, 1, 1.0, dy=40, rot=.5)
# 13 lista da história
x, y = q.cel(3, 0); t = q.ini[13]
for k, (w, s) in enumerate((("fogo", "1. fogo"), ("eletricidade", "2. eletricidade"), ("internet", "3. internet"))): q.txt(s, max(p(13, w), t + .05), x - 430, y - 540 + k * 160, tam=118, centro=False, vel=26)
q.txt("4. *______*", p(13, "próxima"), x - 430, y - 60, tam=118, centro=False, vel=26)
q.foto("suricatos", p(13, "talvez"), x + 170, y + 290, 430, rot=2)
q.balao("qual é?\nqual é?", p(13, "palavra"), x - 260, y + 210, tam=66, rabo="75%")
q.cam(t, 3, 0, 1.0, d=.8, dy=-60, rot=.6); q.cam(p(13, "talvez"), 3, 0, 1.0, dy=50, rot=-.6)
# 14 revelação + CTA novo
q.revela(q.ini[14] - .1, "evoluir e *aprender*", tam=250)
q.salvar(cta=p(14, "segue", d=-.1))
