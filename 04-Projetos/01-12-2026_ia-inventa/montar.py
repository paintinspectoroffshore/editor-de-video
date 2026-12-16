# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-inventa/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)  # caixa pelo centro

# 0 gancho: 6 processos fantasmas
x, y = q.cel(0, 0); t = 0
q.txt("6 PROCESSOS\n*FANTASMAS*", -2, x, y - 540, tam=104)
q.foto("martelo", -1, x + 310, y - 200, 320, rot=4)
q.tag("advogado · Nova York · 2023", .2, x - 230, y - 190, tam=34, rot=-2, ima="#d9321f")
for k in range(6):
    cx, cy = x + (-290, 0, 290)[k % 3], y + (40, 300)[k // 3]
    box(.3 + k * .1, cx, cy, 250, 190, lw=7, hach="#c9b48a", d=.3)
    q.txt(f"processo {k + 1}", .35 + k * .1, cx, cy - 50, tam=40, vel=40)
    q.car("NÃO EXISTE", p(0, "nenhum", d=-.1) + k * .09, cx, cy + 30, tam=38, rot=(-8, 6, -4, 7, -6, 5)[k])
q.tag("caso Mata contra Avianca, 2023", .5, x, y + 560, tam=30)
q.cam(0, 0, 0, 1.12, dy=-90, rot=-1); q.cam(p(0, "nenhum", d=-.3), 0, 0, 1.0, d=1.0, dy=40, rot=.5)

# 1 quem inventou + conversa
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quem *inventou*?", t + .05, x - 120, y - 560, tam=100, vel=34)
q.imp("p_olhar1.jpg", t + .35, x - 200, y - 200, 560, rot=-2, leg="Olhar Digital, 27/05/2023", tl=28, ima="#d9321f")
q.txt("ChatGPT", p(1, "chatgpt"), x + 330, y - 380, tam=84, cor=B, vel=20)
q.conversa("ChatGPT", [("eu", "esses casos são reais?", p(1, "perguntou")), ("ele", "sim, são reais!", p(1, "sim"))],
           p(1, "ainda", d=-.2), x + 110, y + 280, 680, rot=2)
q.tag("ele conferiu com a IA", p(1, "ele"), x - 250, y + 30, tam=36, rot=-2)
q.cam(t, 0, 1, 1.0, dy=-90, rot=.5); q.cam(p(1, "perguntou", d=-.2), 0, 1, 1.0, dy=60, rot=-.6)

# 2 multa
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*resultado*", t + .05, x - 200, y - 560, tam=104, vel=30)
q.imp("p_olhar2.jpg", t + .35, x - 230, y + 130, 440, rot=-2, leg="Olhar Digital, 14/07/2023", tl=28)
q.num(5, p(2, "5", d=-.2), x + 200, y - 330, pre="US$ ", suf=" mil", tam=110, cor=R, d=.2)
q.txt("de multa", p(2, "dólares"), x + 200, y - 200, tam=60)
q.car("SEGUNDO A IMPRENSA", p(2, "dólares", d=.2), x + 200, y - 70, tam=38, rot=-5)
q.gif("002_reacao_steve_olhar_triste", p(2, "multa"), x + 280, y + 240, 340)
q.tag("multa: relato da imprensa · decisão original não conferida", t + .6, x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90, rot=-.5); q.cam(p(2, "dólares"), 0, 2, 1.0, dy=60, rot=.6)

# 3a por que inventa: a OpenAI explicou
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("por que *inventa*?", t + .05, x - 60, y - 560, tam=100, vel=34)
q.foto("robo", t + .35, x - 330, y - 30, 300, rot=-3)
q.balao("eu? inventar?", p(3, "inventa", d=.1), x - 300, y - 330, tam=50, rabo="30%")
q.add("cartao", p(3, "openai", d=-.2), x + 190, y - 150, w=600, pad=30, tam=40, titulo="OpenAI, 05/09/2025", ct=B, rot=2,
      linhas=["“Por que os modelos de", "linguagem alucinam”", "", "texto da própria empresa"])
q.txt("o *próprio* erro", p(3, "explicou"), x + 190, y + 200, tam=60)
q.tag("relato da própria OpenAI (site em pt-BR)", p(3, "explicou", d=.3), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5)
# 3b aluno em prova de múltipla escolha
x, y = q.cel(1, 1); t3 = p(3, "treinada", d=-.3)
q.txt("aluno na *prova*", t3, x - 80, y - 560, tam=100, vel=34)
q.tag("múltipla escolha", p(3, "múltipla"), x - 60, y + 400, tam=50, rot=3, ima="#1f4fc4")
for k in range(4):
    q.txt(f"{k + 1}.   A    B    C    D", t3 + .2 + k * .12, x - 60, y - 260 + k * 150, tam=82, vel=60)
    q.add("elipse", p(3, "escolha", d=-.4) + k * .12, x - 48 + (-100, 145, 40, 285)[k], y - 212 + k * 150, rx=48, ry=50, lw=8, d=.2)
q.txt("?", p(3, "escolha"), x + 400, y + 120, tam=200, cor=R, vel=10)
q.cam(t3, 1, 1, 1.0, d=.7, dy=-60, rot=-.5)

# 4 chutar vale ponto, não sei vale zero
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("o *placar* da prova", t + .05, x - 60, y - 560, tam=96, vel=34)
box(t + .35, x - 220, y - 230, 340, 260, lw=8, hach="#1f4fc4", d=.35)
q.txt("chute", t + .4, x - 220, y - 410, tam=70, vel=30); q.txt("+1", p(4, "ponto"), x - 220, y - 240, tam=120, cor=B, vel=10)
box(p(4, "sei", d=-.2), x + 220, y - 230, 340, 260, lw=8, hach="#b9b6ae", d=.35)
q.txt("“não sei”", p(4, "sei", d=-.1), x + 220, y - 410, tam=64, vel=30); q.txt("0", p(4, "zero"), x + 220, y - 240, tam=130, cor=R, vel=10)
q.txt("ela chuta, com *confiança*", p(4, "então"), x, y + 20, tam=66, vel=36)
q.gif("046_bicho_caes_jogando_poker", p(4, "confiança", d=-.3), x, y + 330, 420)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(4, "então", d=-.2), 1, 0, 1.0, dy=60, rot=-.5)

# 5a aniversário: 1 em 365
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("e o *aniversário*?", t + .05, x, y - 560, tam=90, vel=34)
q.imp("i_bolo.jpg", t + .35, x - 250, y - 130, 400, rot=-3, leg="qual é o meu?", tl=34)
q.txt("1 em", p(5, "1"), x + 250, y - 330, tam=100, vel=20)
q.num(365, p(5, "365", d=-.1), x + 250, y - 190, tam=160, cor=R, d=.3)
q.tag("chance de acertar no chute", p(5, "365", d=.4), x + 220, y + 10, tam=34, rot=2)
q.gif("112_engracado_rato_sorrindo", p(5, "aniversário", d=.2), x + 260, y + 280, 340)
q.tag("exemplo da própria OpenAI", t + .6, x, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(5, "365", d=.2), 2, 0, 1.0, dy=60, rot=.5)
# 5b mesmo assim ganha de ficar calado
x, y = q.cel(2, 1); t5 = p(5, "mesmo", d=-.2)
q.txt("e mesmo assim *ganha*", t5, x, y - 560, tam=90, vel=34)
box(t5 + .3, x - 200, y + 150, 240, 420, lw=8, hach="#1f4fc4", d=.5)
box(p(5, "calado", d=-.2), x + 200, y + 340, 240, 40, lw=8, hach="#b9b6ae", d=.3)
q.txt("chutou", t5 + .4, x - 200, y + 440, tam=56); q.txt("calado", p(5, "calado"), x + 200, y + 440, tam=56)
q.txt("+1", p(5, "placar"), x - 200, y - 150, tam=110, cor=B, vel=10); q.txt("0", p(5, "calado", d=.1), x + 200, y + 220, tam=110, cor=R, vel=10)
q.add("linha", p(5, "placar", d=-.2), x - 460, y + 365, pts=[[x - 460, y + 365], [x + 460, y + 365]], lw=8, d=.4)
q.cam(t5, 2, 1, 1.0, d=.7, dy=0, rot=.5)

# 6a como se proteger
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("como se *proteger*", t + .05, x, y - 560, tam=96, vel=34)
q.imp("i_lupa.jpg", t + .35, x + 250, y + 260, 300, rot=4, leg="confira", tl=34)
q.txt("1. peça a *fonte*", p(6, "fonte", d=-.3), x - 120, y - 300, tam=84, vel=36)
q.txt("2. abra o *link*", p(6, "link", d=-.3), x - 120, y - 110, tam=84, vel=36)
q.add("xis", p(6, "link", d=.3), x - 430, y + 120, s=80, lw=10, d=.2)
q.txt("link quebrado = inventado", p(6, "link", d=.3), x - 150, y + 120, tam=44)
q.cam(t, 2, 2, 1.0, dy=-60, rot=-.5)
# 6b o pedido mágico
x, y = q.cel(3, 2); t6 = p(6, "escreva", d=-.2)
q.txt("3. escreva *isto*:", t6, x - 120, y - 560, tam=90, vel=34)
box(t6 + .3, x, y - 160, 860, 400, lw=8, d=.4)
q.txt("“se não souber,\ndiga que *não sabe*”", p(6, "souber", d=-.3), x, y - 170, tam=86, vel=40)
q.balao("ok, não sei!", p(6, "sabe", d=.1), x + 250, y + 200, tam=56, rabo="30%")
q.gif("011_reacao_dedo_negando_neon", p(6, "sabe", d=-.1), x - 260, y + 300, 320)
q.tag("cole no fim da sua pergunta", p(6, "sabe", d=.3), x, y + 560, tam=34)
q.cam(t6, 3, 2, 1.0, d=.7, dy=-40, rot=.5)

# 7a ótima estagiária
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("ótima *estagiária*", t + .05, x, y - 560, tam=96, vel=34)
q.foto("robo", t + .35, x - 200, y - 50, 280, rot=3, esp=True)
q.tag("crachá: ESTAGIÁRIA", p(7, "estagiária", d=.1), x - 200, y + 330, tam=50, rot=-4, ima="#1f4fc4")
q.balao("já terminei!", p(7, "ótima"), x + 220, y - 300, tam=56, rabo="20%")
q.txt("rápida, *mas*…", p(7, "mas", d=-.1), x + 220, y + 50, tam=72)
q.cam(t, 3, 1, 1.0, dy=-60, rot=-.5)
# 7b a gente confere
x, y = q.cel(3, 0); t7 = p(7, "estagiário", d=-.2)
q.txt("a gente *confere*", t7, x, y - 560, tam=96, vel=34)
q.gif("007_reacao_olhar_desconfiado", t7 + .3, x, y - 150, 440)
q.car("CONFERIDO", p(7, "confere", d=.1), x, y + 300, tam=110, rot=-6)
q.cam(t7, 3, 0, 1.0, d=.6, dy=-30, rot=.5)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "ela *chuta*.\nvocê *confere*.", tam=250)
q.salvar(cta=p(8, "segue", d=-.1))
