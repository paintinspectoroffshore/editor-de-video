# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-offline/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho: IA sem internet
x, y = q.cel(0, 0); t = 0
q.txt("IA *SEM*\n*INTERNET*", -2, x, y - 520, tam=108)
q.foto("roteador2", -1, x + 250, y - 150, 380, rot=3)
q.add("xis", .25, x + 250, y - 150, s=160, lw=18, d=.3)
q.car("DESLIGADO", .5, x - 220, y - 190, tam=56, rot=-7)
q.conversa("IA do seu PC", [("eu", "caiu o Wi-Fi 😱", .5), ("ele", "e daí? pode perguntar", p(0, "continua", d=-.1))], .1, x, y + 240, 640)
q.cam(0, 0, 0, 1.1, dy=-100, rot=-1); q.cam(p(0, "inteligência", d=-.2), 0, 0, 1.0, d=.9, dy=40, rot=.5)

# 1 mora no seu computador
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("mora no *SEU* PC", t + .05, x, y - 560, tam=100, vel=34)
q.imp("notebook.jpg", t + .3, x - 70, y - 190, 640, rot=-2, leg="casa da IA", tl=40, ima="#d9321f")
q.imp("cofre.jpg", p(1, "nada", d=-.2), x - 270, y + 340, 230, rot=3, leg="cofre", tl=32)
q.txt("não sai\n*NADA*", p(1, "digita", d=-.1), x + 220, y + 200, tam=96, vel=30)
q.tag("modelo rodando local", p(1, "sai", d=-.1), x, y + 545, tam=30)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "nada", d=-.2), 0, 1, 1.0, dy=60, rot=-.5)

# 2 passo 1: ollama.com
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*1.* instala o Ollama", t + .05, x, y - 560, tam=86, vel=36)
q.imp("p_ollama.jpg", t + .35, x - 20, y - 130, 720, rot=-1, leg="Overdrive, 13/10/2026", tl=28, ima="#d9321f")
q.txt("ollama.com", p(2, "instala", d=-.5), x - 190, y + 290, tam=92, cor=B, vel=24)
q.car("GRÁTIS", p(2, "grátis", d=-.1), x + 290, y + 330, tam=84, rot=-8)
q.cam(t, 0, 2, 1.0, dy=-60, rot=-.5); q.cam(p(2, "instala", d=-.1), 0, 2, 1.0, dy=60, rot=.5)

# 3a passo 2: comando
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*2.* abre o terminal", t + .05, x, y - 560, tam=88, vel=36)
q.add("cartao", t + .35, x, y - 240, w=760, pad=34, tam=46, titulo="terminal do Windows", ct=B, rot=-1,
      linhas=["e digita isto:"])
q.txt("ollama run\n*llama3.2*", p(3, "digita", d=-.05), x - 120, y + 20, tam=104, vel=26)
q.foto("lhama", p(3, "digita", d=.6), x + 300, y + 270, 360, rot=4)
q.balao("sou eu!", p(3, "digita", d=1.0), x - 20, y + 330, tam=54, rabo="80%")
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "digita"), 1, 2, 1.0, dy=40, rot=-.5)
# 3b baixa 2 GB
x, y = q.cel(1, 1); t3 = p(3, "baixa", d=-.25)
q.txt("baixa *uma vez só*", t3, x, y - 560, tam=92, vel=36)
box(t3 + .2, x, y - 260, 800, 130, lw=8, d=.3)
box(t3 + .5, x, y - 260, 770, 100, lw=4, hach="#9fb7e0", d=1.2)
q.num(2, p(3, "gigas", d=-.3), x - 60, y + 40, pre="≈ ", suf=" GB", tam=190, cor=R, d=.3)
q.tag("llama3.2 de 3 bilhões · página do Ollama", p(3, "gigas"), x, y + 560, tam=30)
q.car("1x E PRONTO", p(3, "vez", d=-.1), x + 180, y + 300, tam=64, rot=-6)
q.cam(t3, 1, 1, 1.0, d=.7, dy=-20, rot=.5)

# 4 passo 3: tira a internet
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("*3.* tira a internet", t + .05, x, y - 560, tam=92, vel=36)
q.imp("cabo.jpg", t + .35, x - 180, y - 190, 480, rot=-3, leg="tchau, cabo", tl=34)
q.gif("079_robo_ia_robozinho_dando_tchau", p(4, "internet", d=-.1), x + 290, y - 130, 340)
q.txt("conversa *offline*", p(4, "conversa", d=-.1), x, y + 180, tam=88, vel=30)
q.txt("modelo novo = precisa de rede", p(4, "baixar", d=-.1), x, y + 380, tam=58, cor=B, vel=40)
q.tag("depois de baixado, funciona sem conexão", p(4, "precisa"), x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-80, rot=-.5); q.cam(p(4, "conversa", d=.1), 1, 0, 1.0, dy=60, rot=.5)

# 5a 8 GB
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("seu PC *aguenta*?", t + .05, x, y - 560, tam=96, vel=36)
q.imp("memoria.jpg", t + .3, x - 160, y - 210, 540, rot=-2, leg="memória RAM", tl=34)
q.num(8, p(5, "gigas", d=-.35), x + 290, y - 180, suf=" GB", tam=120, cor=R, d=.25)
q.txt("modelos *pequenos*", p(5, "modelos", d=-.1), x, y + 200, tam=88, vel=36)
q.tag("1 a 3 bilhões de parâmetros · guias de 2026", p(5, "pequenos"), x, y + 560, tam=28)
q.txt("ex.: llama3.2", p(5, "pequenos"), x, y + 360, tam=60, cor=B)
q.cam(t, 2, 0, 1.0, dy=-60, rot=.5); q.cam(p(5, "modelos"), 2, 0, 1.0, dy=40, rot=-.5)
# 5b 16 GB
x, y = q.cel(2, 1); t5 = p(5, "16", d=-.3)
q.txt("e com *16*?", t5, x, y - 560, tam=104, vel=34)
q.num(16, t5 + .3, x - 170, y - 260, suf=" GB", tam=150, cor=R, d=.3)
q.txt("já roda os *médios*", t5 + .5, x, y - 20, tam=80, vel=40)
q.gif("167_inteligente_gorila_pensando", t5 + .5, x + 30, y + 290, 380)
q.tag("7 a 8 bilhões · os guias variam", t5 + .7, x, y + 540, tam=30)
q.cam(t5, 2, 1, 1.0, d=.6, dy=-20, rot=-.5)

# 6 LM Studio
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("tudo no *CLIQUE*", t + .05, x, y - 560, tam=100, vel=34)
q.imp("mouse.jpg", t + .3, x - 220, y - 250, 400, rot=-3, leg="sem digitar comando", tl=30)
q.add("cartao", p(6, "studio", d=-.3), x + 60, y + 220, w=640, pad=32, tam=46, titulo="LM Studio · lmstudio.ai", ct=B, rot=1,
      linhas=["mesma ideia:", "IA local, com janelinha"])
q.balao("ufa!", p(6, "clique"), x + 300, y - 230, tam=64, rabo="20%")
q.car("BONITINHO", p(6, "janelinha", d=-.1), x + 210, y + 430, tam=60, rot=-6)
q.cam(t, 2, 2, 1.0, dy=-60, rot=.5); q.cam(p(6, "studio", d=-.2), 2, 2, 1.0, dy=60, rot=-.5)

# 7a mais lento
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("é mais *LENTO*", t + .05, x, y - 560, tam=108, vel=34)
q.imp("tartaruga.jpg", t + .3, x - 60, y - 130, 680, rot=2, leg="seu PC pensando", tl=40, ima="#d9321f")
q.txt("que o ChatGPT", p(7, "chatgpt", d=-.3), x, y + 330, tam=76, vel=40)
q.cam(t, 3, 2, 1.0, d=.6, dy=-40, rot=-.5)
# 7b mas é seu
x, y = q.cel(3, 1); t7 = p(7, "mas", d=-.2)
q.txt("mas é *SEU*", t7, x, y - 560, tam=110, vel=30)
q.txt("de *graça*", p(7, "graça", d=-.15), x - 230, y - 330, tam=80, vel=30)
q.imp("espiao.jpg", t7 + .25, x + 200, y - 130, 460, rot=3, leg="ninguém lendo", tl=34)
q.add("xis", p(7, "ninguém"), x + 200, y - 150, s=160, lw=16, d=.25)
q.gif("125_raiva_streamer_furioso", p(7, "ninguém", d=.1), x - 190, y + 270, 360, base="o espião")
q.cam(t7, 3, 1, 1.0, d=.6, dy=-20, rot=.5)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "sua IA, sem *internet*.", tam=200)
q.salvar(cta=p(8, "segue", d=-.1))
