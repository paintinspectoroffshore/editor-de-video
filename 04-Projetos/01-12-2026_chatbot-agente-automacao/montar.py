# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_chatbot-agente-automacao/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)  # caixa pelo centro
CHAT, AUTO, AGE = "robo4", "robo21", "robo3"

# 0 gancho: três robôs, um pedido
x, y = q.cel(0, 0)
q.txt("3 robôs,\n1 *PEDIDO*", -2, x, y - 520, tam=110)
q.foto(CHAT, -1, x - 330, y + 10, 230, rot=-4)
q.foto(AUTO, -1, x, y + 30, 250, rot=2)
q.foto(AGE, -1, x + 315, y + 10, 280, rot=3)
q.balao("cancela minha reunião", p(0, "cancela", d=-.1), x, y - 215, tam=52, rabo="50%")
for k, cx in enumerate([-330, 0]): q.add("xis", p(0, "Só") + k * .18, x + cx, y + 20, s=165, lw=14, d=.25)
q.car("SÓ UM CANCELOU", p(0, "um", d=-.1), x, y + 380, tam=64, rot=-4)
q.tag("dramatização", .4, x, y + 470, tam=30)
q.cam(0, 0, 0, 1.1, dy=-60, rot=-1); q.cam(p(0, "cancela", d=-.2), 0, 0, 1.0, d=1.0, dy=0, rot=.5)

# 1 chatbot conversa
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("1. *CHATBOT*", t + .05, x, y - 560, tam=108, vel=30)
q.foto(CHAT, t + .3, x - 350, y - 130, 260, rot=-4)
q.conversa("Chatbot", [("eu", "Cancela minha reunião", t + .5), ("ele", "Cancelar reuniões pode ser libertador", p(1, "cancelar")),
                       ("ele", "Quer um poema sobre isso?", p(1, "quer"))], t + .35, x + 170, y - 130, 560)
q.foto("maquesc", p(1, "poema", d=-.1), x - 270, y + 350, 300, rot=-5)
q.txt("ele *conversa*", p(1, "Ele", d=-.1), x + 200, y + 350, tam=96, vel=26)
q.tag("dramatização", t + .6, x, y + 560, tam=30)
q.cam(t, 0, 1, 1.0, dy=-90, rot=.5); q.cam(p(1, "quer", d=.1), 0, 1, 1.0, dy=60, rot=-.5)

# 2 automação segue regra
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("2. *AUTOMAÇÃO*", t + .05, x, y - 560, tam=108, vel=30)
q.foto(AUTO, t + .3, x - 290, y - 130, 320, rot=-3)
q.car("NEM LEU", p(2, "leu", d=-.1), x - 290, y + 130, tam=56, rot=-8)
q.foto("despert", p(2, "sexta", d=-.3), x + 260, y - 220, 320, rot=5)
q.txt("sexta, *17h*", p(2, "sexta"), x + 250, y + 20, tam=90, vel=28)
box(p(2, "Segue", d=-.1), x - 170, y + 365, 560, 240, lw=8, hach="#9fb7e0", d=.4)
q.txt("SE sexta 17h", p(2, "Segue"), x - 170, y + 300, tam=56, vel=40)
q.txt("ENTÃO cancela", p(2, "regra", d=-.1), x - 170, y + 385, tam=56, vel=40, cor=R)
q.gif("037_desenho_cara_de_paisagem", p(2, "não", d=-.1), x + 320, y + 340, 310)
q.tag("dramatização", t + .6, x, y + 560, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "Segue", d=-.2), 0, 2, 1.0, dy=70, rot=.5)

# 3 agente escolhe os passos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("3. *AGENTE*", t + .05, x, y - 560, tam=108, vel=30)
q.foto(AGE, t + .3, x - 270, y - 180, 430, rot=-2)
for k, (pal, s) in enumerate([("abriu", "abriu a agenda"), ("cancelou", "cancelou"), ("avisou", "avisou todo mundo")]):
    q.txt(f"{k+1}. {s}", p(3, pal, d=-.1), x + 230, y - 350 + k * 125, tam=54, vel=36)
q.gif("072_robo_comedia_robo_na_reuniao", p(3, "mundo", d=-.15), x + 270, y + 110, 400)
q.txt("*objetivo*", p(3, "objetivo", d=-.2), x - 330, y + 320, tam=80, vel=30)
q.lin(p(3, "escolhe", d=-.2), [(x - 150, y + 330), (x - 10, y + 330)], lw=9, cor=G)
q.txt("ele escolhe\nos *passos*", p(3, "escolhe", d=-.1), x + 210, y + 320, tam=84, vel=30)
q.tag("dramatização", t + .6, x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(3, "Ele", d=-.1), 1, 2, 1.0, dy=70, rot=-.5)

# 4 agente sempre ganha? não
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("agente *sempre*\nganha?", t + .05, x, y - 540, tam=100, vel=34)
q.foto(AGE, t + .3, x + 260, y - 140, 360, rot=4)
q.car("NÃO", p(4, "Não", d=-.05), x + 260, y - 110, tam=130, rot=-10)
q.foto(AUTO, p(4, "Tarefa", d=-.1), x - 290, y - 130, 290, rot=-3)
q.txt("tarefa *repetida*", p(4, "repetida", d=-.2), x - 200, y + 160, tam=66, vel=34)
q.txt("regra *fixa*", p(4, "regra", d=-.1), x - 250, y + 270, tam=66, vel=34)
q.txt("= *AUTOMAÇÃO*", p(4, "automação", d=-.1), x - 180, y + 410, tam=84, vel=30, cor=B)
q.tag("mais barata", p(4, "barata", d=-.2), x + 310, y + 180, tam=44)
q.tag("não tem ideias", p(4, "ideias", d=-.3), x + 310, y + 290, tam=44)
q.tag("regra geral, depende do caso", p(4, "barata", d=.1), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-90, rot=-.5); q.cam(p(4, "regra", d=-.2), 1, 1, 1.0, dy=70, rot=.5)

# 5a chatbot dá processo
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("chatbot dá\n*PROCESSO*", t + .05, x, y - 540, tam=108, vel=30)
q.foto("martelo", t + .35, x - 250, y - 130, 420, rot=-3)
q.foto("aviao", p(5, "Air", d=-.2), x + 190, y + 150, 620, rot=2)
q.txt("Air Canada", p(5, "Air"), x + 270, y - 60, tam=80, vel=28, cor=B)
q.add("cartao", p(5, "informou", d=-.2), x - 190, y + 390, w=640, pad=26, tam=36, titulo="Chatbot da empresa", ct=R, rot=-2,
      linhas=["desconto por luto:", "“peça depois da viagem”"])
q.car("ERRADO", p(5, "errado", d=-.05), x + 330, y + 440, tam=64, rot=-7)
q.tag("Moffatt contra Air Canada, 2024 · avião ilustrativo", t + .7, x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5); q.cam(p(5, "informou", d=-.3), 1, 0, 1.0, dy=70, rot=-.5)
# 5b entidade separada
x, y = q.cel(2, 0); t1 = p(5, "defesa", d=-.3)
q.txt("a *DEFESA*:", t1, x, y - 560, tam=104, vel=34)
q.gif("074_robo_comedia_robo_no_escritorio", t1 + .3, x - 130, y - 220, 520, base="não fui eu, foi ele")
q.foto(CHAT, p(5, "robô", d=-.1), x + 330, y - 130, 210, rot=5)
q.txt("“entidade legal *separada*”", p(5, "entidade", d=-.1), x, y + 170, tam=66, vel=34)
q.car("PERDEU", p(5, "Perdeu", d=-.05), x, y + 395, tam=130, rot=-6)
q.tag("tribunal da Colúmbia Britânica", p(5, "Perdeu", d=.1), x, y + 560, tam=28)
q.cam(t1, 2, 0, 1.0, d=.7, dy=-70, rot=-.5); q.cam(p(5, "Perdeu", d=-.2), 2, 0, 1.0, dy=60, rot=.5)

# 6a Gartner: 130 de verdade
x, y = q.cel(2, 1); t = q.ini[6]
q.txt("agentes de *verdade*", t + .05, x, y - 560, tam=94, vel=34)
q.foto(AGE, t + .35, x + 290, y - 230, 340, rot=4)
q.txt("*milhares*\nde fornecedores", p(6, "milhares", d=-.1), x - 220, y - 310, tam=70, vel=34)
for k in range(24):  # milhares em pontinhos: só um é vermelho
    box(p(6, "milhares") + k * .03, x - 410 + (k % 12) * 74, y + 30 + (k // 12) * 80, 46, 46, lw=5, d=.15, **({"hach": "#d9321f"} if k == 17 else {}))
q.num(130, p(6, "130", d=-.15), x - 60, y + 320, pre="~", tam=230, cor=R, d=.35)
q.tag("estimativa da Gartner, 25/06/2025", t + .6, x, y + 560, tam=30)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(6, "130", d=-.4), 2, 1, 1.0, d=.7, dy=60, rot=-.5)
# 6b crachá novo
x, y = q.cel(2, 2); t1 = p(6, "Muito", d=-.2)
q.txt("crachá *novo*", t1, x, y - 560, tam=108, vel=32)
q.foto(CHAT, t1 + .25, x - 270, y - 40, 340, rot=-3)
q.add("cartao", p(6, "chatbot", d=-.1), x + 230, y - 180, w=500, pad=26, tam=40, titulo="CRACHÁ", ct=B, rot=0, linhas=["Nome: Robô", "Cargo: chatbot"])
q.lin(p(6, "crachá", d=-.1), [(x + 170, y - 128), (x + 350, y - 122)], lw=9, cor=R)
q.txt("*AGENTE*", p(6, "crachá"), x + 250, y - 10, tam=80, vel=24)
q.gif("119_engracado_streamer_sorriso_torto", p(6, "novo", d=-.15), x + 230, y + 300, 400)
q.tag("dramatização", t1 + .4, x, y + 560, tam=30)
q.cam(t1, 2, 2, 1.0, d=.7, dy=-40, rot=.5); q.cam(p(6, "crachá"), 2, 2, 1.04, dy=0, rot=-.4)

# 7 guarda assim
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("guarda *assim*", t + .05, x, y - 560, tam=108, vel=32)
for k, (src, pal, a, b, w) in enumerate([(CHAT, "chatbot", "chatbot", "fala", 100), (AUTO, "automação", "automação", "obedece", 122), (AGE, "agente", "agente", "decide", 165)]):
    yy = y - 320 + k * 220
    q.foto(src, max(t + .3, p(7, pal, d=-.2)), x - 380, yy, w, rot=-3)
    q.txt(f"{a} *{b}*", p(7, pal, d=-.1), x + 110, yy, tam=76, vel=32)
q.car("QUEM RESPONDE É VOCÊ", p(7, "responde", d=-.1), x, y + 380, tam=64, rot=-4)
q.cam(t, 3, 2, 1.0, dy=-60, rot=-.5); q.cam(p(7, "quem", d=-.2), 3, 2, 1.03, dy=50, rot=.5)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "fala, obedece, *decide*.", tam=170)
q.salvar(cta=p(8, "segue", d=-.1))
