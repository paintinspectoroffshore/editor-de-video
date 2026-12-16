# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-aprende/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)
def el(t, x, y, rx, ry, **k): q.add("elipse", t, x, y, rx=rx, ry=ry, lw=10, d=.35, **k)

# 0 gancho: nunca olhou pro lobo
x, y = q.cel(0, 0); t = 0
q.txt("ela *NUNCA* olhou\npro lobo", -2, x, y - 520, tam=100)
q.imp("lobo2.jpg", -1, x, y + 50, 860, rot=-1.5, leg="foto de treino nº 1", tl=40, ima="#d9321f")
q.tag("lobo ✓", .3, x - 290, y - 235, tam=60, rot=-5, ima="#d9321f")
q.balao("olá?", p(0, "nunca", d=-.1), x + 60, y - 70, tam=56, rabo="80%")
el(p(0, "olhou", d=-.1), x - 120, y + 190, 300, 70, cor=R)
q.txt("ela olhava *AQUI*", p(0, "bicho", d=-.25), x - 60, y + 430, tam=84, vel=40)
q.cam(0, 0, 0, 1.06, dx=15, dy=-60, rot=-1); q.cam(p(0, "nunca", d=-.2), 0, 0, 1.0, d=.9, dy=40, rot=.5)

# 1a todo lobo tinha neve
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("lobo = *neve*", t + .05, x, y - 560, tam=110, vel=34)
q.imp("lobo1.jpg", t + .25, x - 100, y - 190, 620, rot=-2, leg="lobo, com neve", tl=36)
q.imp("lobo2b.jpg", p(1, "lobo", d=-.1), x + 190, y + 210, 480, rot=3, leg="lobo, com neve", tl=34)
q.car("NEVE", p(1, "neve", d=-.1), x + 270, y - 60, tam=80, rot=-8)
q.tag("experimento feito assim de propósito · 2016", t + .4, x, y + 545, tam=30)
q.cam(t, 0, 1, 1.0, dy=-60, rot=.5); q.cam(p(1, "lobo"), 0, 1, 1.0, dy=40, rot=-.5)
# 1b husky na neve
x, y = q.cel(0, 2); t1 = p(1, "husky", d=-.25)
q.txt("*husky* na neve?", t1, x, y - 560, tam=100, vel=40)
q.imp("lobo.jpg", t1 + .2, x - 60, y - 140, 760, rot=-2, leg="cachorro (husky)", tl=40, ima="#2a5bd7")
q.car("É LOBO!", p(1, "virou", d=-.1), x - 210, y - 60, tam=96, rot=-8)
q.gif("146_susto_homem_apavorado_gesticulando", p(1, "virou", d=.1), x + 180, y + 330, 380)
q.cam(t1, 0, 2, 1.0, d=.6, dy=-20, rot=-.5)

# 2 o ciclo
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("como ela *APRENDE*", t + .05, x, y - 560, tam=92, vel=34)
for k, (nome, w, cy, h) in enumerate([("1. chuta", "chuta", -340, "#9fb7e0"), ("2. erra", "erra", -80, "#e7a99e"), ("3. corrige", "corrige", 180, "#c9b48a")]):
    tk = p(2, w, d=-.2)
    box(t + .25 + k * .15, x - 60, y + cy, 620, 170, lw=8, hach=h, d=.3)
    q.txt(nome, tk + .05, x - 60, y + cy - 20, tam=90, vel=30)
    if k < 2: q.lin(tk + .3, [[x - 60, y + cy + 90], [x - 60, y + cy + 165]], lw=9, cor=R, d=.2)
q.lin(p(2, "corrige", d=.15), [[x + 260, y + 180], [x + 430, y + 180], [x + 430, y - 340], [x + 270, y - 340]], lw=9, cor=R, d=.5)
q.txt("de novo e de novo…", p(2, "corrige", d=.25), x - 60, y + 390, tam=64, cor=B, vel=40)
q.cam(t, 1, 2, 1.0, dy=-60, rot=.5); q.cam(p(2, "erra"), 1, 2, 1.0, dy=40, rot=-.5)

# 3a café com gasolina
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("“eu tomo café com…”", t + .05, x, y - 560, tam=84, vel=40)
q.imp("cafe.jpg", t + .25, x - 180, y - 230, 520, rot=-3, leg="café", tl=34)
q.imp("gasolina.jpg", p(3, "gasolina", d=-.15), x + 260, y - 130, 380, rot=4, leg="gasolina", tl=34, ima="#d9321f")
q.add("xis", p(3, "errado", d=-.1), x + 260, y - 150, s=190, lw=18, d=.25)
q.car("ERRADO", p(3, "errado"), x - 220, y + 90, tam=90, rot=-7)
q.gif("145_susto_streamer_estranhando", p(3, "gasolina", d=.15), x - 160, y + 340, 380)
q.cam(t, 1, 1, 1.0, dy=-60, rot=-.5); q.cam(p(3, "errado", d=-.2), 1, 1, 1.0, dy=40, rot=.5)
# 3b botõezinhos
x, y = q.cel(1, 0); t3 = p(3, "bilhões", d=-.25)
q.txt("gira os *botõezinhos*", t3, x, y - 560, tam=86, vel=44)
q.imp("botoes.jpg", t3 + .2, x - 60, y - 190, 660, rot=2, leg="imagine bilhões destes", tl=36)
q.imp("p_canal.jpg", p(3, "giram", d=-.3), x + 60, y + 210, 640, rot=-2, leg="Canaltech, 31/10/2026", tl=30, ima="#d9321f")
q.txt("leite: *aceito* ✓", p(3, "tenta", d=-.1), x, y + 450, tam=72, vel=40)
q.tag("nome técnico: parâmetros (pesos)", p(3, "tiquinho", d=-.2), x, y + 560, tam=30)
q.cam(t3, 1, 0, 1.0, d=.6, dy=-60, rot=.5); q.cam(p(3, "tiquinho", d=-.2), 1, 0, 1.0, dy=50, rot=-.5)

# 4 15 trilhões
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("repete *sem parar*", t + .05, x, y - 560, tam=96, vel=36)
for k in range(12):
    cx, cy = x - 375 + (k % 4) * 250, y - 370 + (k // 4) * 130
    box(t + .3 + k * .1, cx, cy, 210, 100, lw=6, hach=("#9fb7e0", "#c9b48a", "#e7a99e")[k % 3], d=.2)
q.num(15, p(4, "15", d=-.15), x - 30, y + 170, suf=" trilhões", tam=150, cor=R, d=.35)
q.txt("de pedaços de texto", p(4, "pedaços", d=-.2), x, y + 340, tam=76, vel=44)
q.txt("Llama 3 · Meta", p(4, "treinou", d=-.4), x, y + 10, tam=64, cor=B, vel=36)
q.tag("número divulgado pela própria Meta", p(4, "texto", d=-.2), x, y + 560, tam=30)
q.cam(t, 2, 0, 1.0, dy=-60, rot=-.5); q.cam(p(4, "15", d=-.3), 2, 0, 1.0, dy=50, rot=.5)

# 5 200 mil anos
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("e se fosse *VOCÊ*?", t + .05, x, y - 560, tam=100, vel=34)
q.imp("nean.jpg", t + .25, x - 220, y - 200, 420, rot=-3, leg="você, na página 12", tl=34, ima="#d9321f")
q.txt("8 h\npor *dia*", p(5, "oito", d=-.15), x + 270, y - 290, tam=92, vel=30)
q.num(200, p(5, "mais", d=-.1), x - 10, y + 140, pre="+", suf=" mil anos", tam=140, cor=R, d=.4)
q.gif("153_dor_senhor_sorriso_de_dor", p(5, "anos", d=-.2), x + 260, y + 430, 270)
q.tag("conta nossa: 250 palavras/min, 8 h/dia", p(5, "anos"), x - 200, y + 560, tam=28)
q.cam(t, 2, 1, 1.0, dy=-60, rot=.5); q.cam(p(5, "mais", d=-.2), 2, 1, 1.0, dy=50, rot=-.5)

# 6 o genial
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("o *GENIAL*", t + .05, x, y - 560, tam=110, vel=30)
q.add("cartao", p(6, "ninguém", d=-.2), x - 20, y - 270, w=780, pad=34, tam=52, titulo="regras de gramática", ct=B, rot=-2, linhas=["ensinadas: 0"])
q.lin(p(6, "gramática", d=-.1), [[x - 380, y - 310], [x + 280, y - 345]], lw=14, cor=R, d=.3)
q.txt("descobriu *sozinha*", p(6, "descobriu", d=-.1), x, y + 10, tam=84, vel=40)
q.gif("161_interessante_explosao_mental", p(6, "sozinha", d=-.1), x, y + 250, 360)
q.txt("só errando menos", p(6, "errando", d=-.2), x, y + 460, tam=64, cor=B, vel=44)
q.cam(t, 2, 2, 1.0, dy=-60, rot=-.5); q.cam(p(6, "descobriu"), 2, 2, 1.0, dy=50, rot=.5)

# 7a o perigo
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("o *PERIGO*", t + .05, x, y - 560, tam=110, vel=30)
q.txt("o que você *quer*", p(7, "aprende", d=-.2), x, y - 350, tam=84, vel=40)
q.foto("husky", t + .3, x - 100, y + 70, 500, rot=-2)
q.balao("sou um cachorro!", p(7, "não", d=-.1), x + 270, y - 160, tam=48, rabo="20%")
q.add("xis", p(7, "quer", d=-.1), x - 100, y + 70, s=190, lw=18, d=.25)
q.cam(t, 3, 2, 1.0, d=.6, dy=-30, rot=.5)
# 7b o que você mostra
x, y = q.cel(3, 1); t7 = p(7, "aprende", n=2, d=-.2)
q.txt("o que você *MOSTRA*", t7, x, y - 560, tam=92, vel=44)
q.imp("husky4.jpg", t7 + .15, x - 30, y - 110, 780, rot=2, leg="ela só viu isto: NEVE", tl=40, ima="#d9321f")
el(p(7, "mostra", d=-.1), x - 200, y + 20, 200, 110, cor=R)
q.car("LOBO 100%", p(7, "mostra"), x + 180, y + 330, tam=80, rot=-7)
q.tag("ilustração do experimento", t7 + .4, x, y + 500, tam=30)
q.cam(t7, 3, 1, 1.0, d=.5, dy=-20, rot=-.5)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "exemplo torto, lição *torta*.", tam=180)
q.salvar(cta=p(8, "segue", d=-.1))
