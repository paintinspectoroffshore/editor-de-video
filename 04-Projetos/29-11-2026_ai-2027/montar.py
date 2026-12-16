# Padrão 01 (Quadro), tom de documentário. Rode da raiz: python 04-Projetos/29-11-2026_ai-2027/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("como a humanidade\npode *acabar*", -2, x, y - 575, tam=94)
q.imp("p_olhar1.jpg", -1, x - 120, y + 50, 540, rot=-2, leg="Olhar Digital, 04/04/2025", tl=28, ima="#d9321f")
q.tag("ex-OpenAI", .25, x + 300, y - 270, tam=52, rot=4)
q.car("COM DATAS", p(0, "datas", d=-.15), x + 170, y + 440, tam=104, rot=-7)
q.foto("lemure", p(0, "acabar", d=-.4), x + 370, y + 90, 230, rot=5)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(.3, 0, 0, 1.0, d=1.8, dy=-10)
# 1 o artigo
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("AI 2027", p(1, "2025", d=-.6), x - 220, y - 560, tam=128, cor=R, vel=18)
q.txt("3/abr/2025", p(1, "abril"), x + 290, y - 525, tam=72, cor=B, vel=20)
q.imp("p_ai2027.jpg", t + .4, x - 20, y - 165, 720, rot=-1.5, leg="o artigo original, ai-2027.com", tl=30)
q.num(1, p(1, "milhão", d=-.3), x - 230, y + 130, pre="+", suf=" milhão", tam=130, d=.2); q.txt("de leitores em semanas", p(1, "leram"), x - 220, y + 270, tam=54)
q.foto("vance", p(1, "vice-presidente"), x + 290, y + 270, 340, rot=2)
q.tag("JD Vance", p(1, "vance"), x + 290, y + 510, tam=54, ima="#d9321f")
q.balao("eu li", p(1, "leu", d=-.1), x + 20, y + 410, tam=66, rabo="82%")
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "até"), 0, 1, 1.0, dy=50, rot=-.6)
# 2 quem fez
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("quem *fez*?", t + .05, x - 200, y - 560, tam=118, vel=36)
q.imp("p_canal.jpg", t + .35, x - 190, y - 160, 500, rot=-2, leg="Canaltech, 21/05/2025", tl=28)
q.foto("ganso", p(2, "recusou"), x + 330, y - 340, 320, esp=True)
q.balao("não assino", p(2, "silêncio"), x + 330, y - 140, tam=54, rabo="40%")
q.num(2, p(2, "2"), x + 330, y - 60, pre="US$ ", suf=" mi", tam=84, cor=R, d=.2); q.txt("em risco", p(2, "dólares"), x + 330, y + 45, tam=62)
for k, (w, s) in enumerate((("daniel", "Daniel Kokotajlo"), ("eli", "Eli Lifland"), ("thomas", "Thomas Larsen"), ("romeo", "Romeo Dean"), ("scott", "Scott Alexander"))):
    q.tag(s, p(2, w), x + (-230, 270, -270, 180, -20)[k], y + (200, 200, 310, 310, 420)[k], tam=(58, 50, 50, 50, 50)[k], rot=(-1) ** k * 1.5, ima="#d9321f" if k == 0 else "#33353b")
q.tag("ele acabou mantendo as ações, disse depois", p(2, "dean"), x, y + 535, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "com"), 0, 2, 1.0, dy=50, rot=.6)
# 3 a história
x, y = q.cel(1, 2); t = q.ini[3]
q.car("FICÇÃO", p(3, "ficção", d=-.1), x - 260, y - 490, tam=92, rot=-6); q.txt("baseada em\n*pesquisa*", p(3, "baseada"), x + 220, y - 560, tam=88, vel=30)
q.imp("p_datacenter.jpg", t + .35, x - 220, y - 190, 470, rot=-2, leg="servidores de IA", tl=28)
q.txt("OpenBrain", p(3, "openbrain"), x + 270, y - 320, tam=96, cor=B, vel=24); q.txt("empresa inventada", p(3, "inventada"), x + 270, y - 200, tam=54)
for k in range(4):
    q.add("caixa", t + 1.2 + k * .2, x - 430 + k * 225, y + 330 - k * 90, w=180, h=150 + k * 90, lw=7, hach=["#b9b6ae", "#b9b6ae", "#1f4fc4", "#d9321f"][k], d=.4)
    q.txt(str(k + 1), (p(3, "agent-1"), p(3, "2"), p(3, "3"), p(3, "4"))[k], x - 340 + k * 225, y + 215 - k * 90, tam=100, cor=R if k == 3 else G)
q.txt("Agent-1, 2, 3 e *4*", p(3, "agentes"), x, y + 495, tam=84, vel=30)
q.foto("raposa", p(3, "espertos", d=-.3), x - 300, y + 120, 260)
q.cam(t, 1, 2, 1.0, dy=-70, rot=.6); q.cam(p(3, "agentes"), 1, 2, 1.0, dy=50, rot=-.5)
# 4 linha do tempo
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("2027, mês a mês", t + .05, x, y - 560, tam=104, vel=40)
q.lin(t + .3, [[x - 430, y - 420], [x - 430, y + 480]], lw=9, seta=True, d=1.2)
for k, (w, m) in enumerate((("fevereiro", "fev"), ("março", "mar"), ("setembro", "set"))):
    yy = y - 350 + k * 300; q.add("ima", max(p(4, w), t + .4), x - 430, yy + 50, s=52, cor="#d9321f"); q.txt(m, max(p(4, w), t + .4), x - 310, yy, tam=96, cor=B, vel=14)
q.foto("galo", p(4, "china"), x + 400, y - 300, 190); q.balao("cadê meu\nAgent-2?", p(4, "agent-2"), x + 120, y - 150, tam=46, rabo="85%")
q.txt("roubo < 2 horas", p(4, "rouba"), x + 5, y - 345, tam=56, vel=30)
q.txt("programador\n*super-humano*", p(4, "programador"), x + 110, y - 60, tam=90, vel=28)
q.num(300, p(4, "300"), x + 130, y + 185, suf=" mil cópias", tam=88, d=.5); q.num(50, p(4, "50"), x + 130, y + 290, suf="× mais rápido", tam=84, cor=R, d=.5)
q.foto("lontra", p(4, "gente", d=-.4), x + 280, y + 500, 260); q.balao("e eu?", p(4, "gente"), x - 40, y + 490, tam=54, rabo="85%")
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "março"), 1, 1, 1.0, dy=0); q.cam(p(4, "setembro"), 1, 1, 1.0, dy=60, rot=.6)
# 5 votação
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("outubro: *vazou*", t + .05, x, y - 560, tam=112, vel=40)
q.foto("hipo", t + .3, x - 260, y - 160, 370, rot=-2)
q.balao("vazou tudo!", p(5, "vaza"), x + 190, y - 370, tam=62, rabo="8%")
q.txt("acelera", p(5, "acelera"), x + 105, y - 195, tam=66, cor=R, vel=24); q.txt("freia", p(5, "freia"), x + 375, y - 195, tam=66, cor=B, vel=24)
for k in range(6): q.add("ima", p(5, "seis") + k * .06, x + 60 + (k % 2) * 110, y - 50 + (k // 2) * 105, s=84, cor="#d9321f")
for k in range(4): q.add("ima", p(5, "quatro", d=-.1) + k * .06, x + 320 + (k % 2) * 105, y - 50 + (k // 2) * 105, s=84, cor="#1f4fc4")
q.txt("6 × 4", p(5, "seis"), x, y + 290, tam=190, vel=16)
q.tag("placar da história: dois finais possíveis", p(5, "quatro"), x, y + 560, tam=36)
q.cam(t, 1, 0, 1.0, dy=-60, rot=.6); q.cam(p(5, "seis", d=-.2), 1, 0, 1.0, dy=50, rot=-.6)
# 6 dois finais
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("dois *finais*", t + .03, x, y - 560, tam=118, vel=40)
q.lin(t + .2, [[x, y - 420], [x, y + 400]], cor="cinza", dash=True, lw=5, d=.5)
q.txt("a corrida", p(6, "corrida", d=-.4), x - 260, y - 425, tam=84, cor=R, vel=30)
q.imp("p_lemure.jpg", p(6, "finge"), x - 265, y - 45, 310, rot=-2, topo="eu lendo", base="o final 1", tm=56)
q.txt("2030", p(6, "2030"), x - 265, y + 190, tam=130, cor=R, vel=14); q.car("FIM", p(6, "fim"), x - 265, y + 385, tam=96, rot=-8)
q.txt("o freio", p(6, "freio", d=-.4), x + 260, y - 425, tam=84, cor=B, vel=30)
q.foto("gorila", p(6, "desligam"), x + 270, y - 120, 400, rot=2)
q.tag("Agent-4", p(6, "agent-4"), x + 260, y + 90, tam=60, risca=p(6, "agent-4", d=.5))
q.txt("poder na mão\nde *poucos*", p(6, "poder"), x + 265, y + 190, tam=76, vel=28)
q.tag("cenário do artigo, não é previsão certa", p(6, "poucos"), x, y + 560, tam=34)
q.cam(t, 2, 0, 1.0, dy=-60, rot=-.6); q.cam(p(6, "final", 2), 2, 0, 1.0, dx=20, dy=50, rot=.6)
# 7 placar
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o que já *aconteceu*?", t + .08, x, y - 555, tam=86, vel=40)
q.imp("p_tracker.jpg", t + .4, x - 170, y - 260, 560, rot=-1.5, leg="AI 2027 Tracker, 28/11/2026", tl=28)
q.imp("p_coala.jpg", p(7, "site"), x + 350, y - 250, 260, rot=4, topo="acorda", base="em 2027", tm=44)
cores = ["#1f4fc4"] * 16 + ["#33353b"] + ["#7d9be0"] * 8 + ["#d9321f"] * 3 + ["#c9c6be"] * 38
for k, c in enumerate(cores):
    tt = p(7, "16") + k * .03 if k < 16 else p(7, "uma") if k == 16 else p(7, "8") + (k - 17) * .04 if k < 25 else p(7, "3") + (k - 25) * .06 if k < 28 else p(7, "resto") + (k - 28) * .02
    q.add("ima", tt, x - 440 + (k % 17) * 55, y + 75 + (k // 17) * 62, s=42, cor=c)
q.txt("16 sim", p(7, "confirmadas"), x - 320, y + 330, tam=86, cor=B); q.txt("8 no ritmo", p(7, "ritmo"), x + 10, y + 338, tam=70); q.txt("3 atraso", p(7, "atrasadas"), x + 340, y + 338, tam=70, cor=R)
q.txt("38 ainda em aberto", p(7, "resto"), x, y + 450, tam=76, cor="cinza", vel=34)
q.tag("+ 1 adiantada · total 66 · site independente", p(7, "adiantada"), x, y + 565, tam=32)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "16", d=-.3), 2, 1, 1.0, dy=50, rot=-.5)
# 8 espionagem
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("espionagem com IA", t + .05, x, y - 555, tam=94, vel=44)
q.imp("p_espiao.jpg", t + .35, x - 140, y - 250, 620, rot=-1.5, leg="Anthropic, nov/2025 (relato da empresa)", tl=28, ima="#d9321f")
q.foto("ganso", p(8, "grupo"), x + 330, y + 60, 360)
q.balao("não fui eu", p(8, "chinês"), x + 280, y - 110, tam=54, rabo="50%")
q.num(90, p(8, "80"), x - 220, y + 70, pre="80 a ", suf="%", tam=140, de=80, cor=R, d=.6); q.txt("feito pela IA", p(8, "90%"), x - 220, y + 220, tam=68)
for k in range(30): q.add("ima", p(8, "30") + k * .02, x - 430 + (k % 15) * 61, y + 345 + (k // 15) * 72, s=46, cor="#33353b")
q.txt("~30 alvos", p(8, "alvos", d=-.2), x, y + 465, tam=104, cor=B, vel=24)
q.cam(t, 2, 2, 1.0, dy=-60, rot=-.5); q.cam(p(8, "80", d=-.2), 2, 2, 1.0, dy=50, rot=.5)
# 9-10 dinheiro e autonomia
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("o *dinheiro*", t + .05, x - 200, y - 560, tam=112, vel=40)
q.imp("p_hiena.jpg", p(9, "história"), x + 300, y - 300, 340, rot=3, topo="35 bilhões?", base="segura 81", tm=54)
q.add("caixa", p(9, "35"), x - 420, y - 170, w=150, h=120, hach="#1f4fc4", d=.4); q.txt("35", p(9, "35"), x - 345, y - 290, tam=100, cor=B, vel=10); q.txt("história", p(9, "dólares"), x - 345, y - 40, tam=52)
q.add("caixa", p(9, "81"), x - 170, y - 330, w=150, h=280, hach="#d9321f", d=.5); q.txt("81", p(9, "81"), x - 95, y - 450, tam=100, cor=R, vel=10); q.txt("Anthropic", p(9, "anthropic"), x - 95, y - 40, tam=52)
q.tag("US$ bi · ritmo anual", p(9, "própria"), x + 290, y - 5, tam=32)
q.lin(q.ini[10], [[x - 450, y + 60], [x + 450, y + 56]], cor="cinza", dash=True, lw=5, d=.4)
q.imp("p_metr.jpg", q.ini[10] + .3, x - 240, y + 270, 440, rot=-2, leg="METR, 20/11/2026", tl=26)
for k in range(4): q.add("caixa", p(10, "tarefas") + k * .3, x + 70 + k * 100, y + 420 - 40 * 2 ** k, w=76, h=40 * 2 ** k, hach=["#1f4fc4", "#1f4fc4", "#1f4fc4", "#d9321f"][k], d=.3)
q.txt("dobra a cada ~3,5 meses", p(10, "dobra"), x + 30, y + 470, tam=72, vel=30)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5); q.cam(q.ini[10] - .1, 3, 2, 1.0, dy=40, rot=-.5)
# 11-12 falta e erro
x, y = q.cel(3, 1); t = q.ini[11]
q.txt("o que *falta*?", t + .05, x, y - 560, tam=110, vel=44)
for k, (w, s) in enumerate((("programador", "programador super-humano"), ("roubo", "roubo do cérebro da IA"), ("votação", "a votação"))):
    q.add("caixa", p(11, w), x - 440, y - 420 + k * 95, w=58, h=58, lw=6, d=.2); q.txt(s, p(11, w), x - 350, y - 428 + k * 95, tam=62, centro=False, vel=44)
q.lin(q.ini[12], [[x - 450, y - 115], [x + 450, y - 118]], cor="cinza", dash=True, lw=5, d=.3)
q.foto("marcus", p(12, "gary"), x - 290, y + 90, 320, rot=-2); q.tag("Gary Marcus", p(12, "marcus"), x - 290, y + 280, tam=46); q.balao("hmm...", p(12, "criticaram"), x - 50, y - 60, tam=48, rabo="6%")
q.imp("p_fast.jpg", p(12, "adiaram"), x + 240, y + 140, 340, rot=2, leg="Fast Company Brasil, 22/02/2026", tl=20)
q.num(65, p(12, "65%"), x - 270, y + 350, suf="%", tam=160, cor=R, d=.6); q.txt("da velocidade", p(12, "velocidade"), x - 270, y + 510, tam=60)
q.cam(t, 3, 1, 1.0, dy=-100, rot=-.5); q.cam(q.ini[12], 3, 1, 1.0, dy=50, rot=.5)
# 13-14 volta e aviso
x, y = q.cel(3, 0); t = q.ini[13]
q.imp("p_olhar2.jpg", t + .1, x - 190, y - 330, 520, rot=-2, leg="Olhar Digital, 07/01/2026", tl=26)
q.imp("p_cachorro.jpg", p(13, "novembro"), x + 350, y - 300, 290, rot=4, topo="eu esperando", base="2027", tm=44)
q.txt("nov/2026: *de volta a 2027*", p(13, "volta", d=-.3), x, y - 60, tam=68, vel=34)
for k in range(6): q.add("ima", p(13, "seis") + k * .07, x - 250 + k * 100, y + 75, s=64, cor="#d9321f")
q.txt("não é profecia", p(14, "não"), x, y + 130, tam=92, vel=30); q.lin(p(14, "profecia"), [[x - 360, y + 190], [x + 360, y + 182]], cor=R, lw=11, d=.25)
q.txt("é um aviso\n*com data*", p(14, "aviso"), x, y + 250, tam=140, vel=24)
q.cam(t, 3, 0, 1.0, dy=-90, rot=.5); q.cam(q.ini[14] - .1, 3, 0, 1.0, dy=50, rot=-.5)
# 15 revelação + CTA
q.revela(q.ini[15] - .1, "*corrida* ou *freio*?", tam=270)
q.salvar(cta=p(15, "segue", d=-.1))
