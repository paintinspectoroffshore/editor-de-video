# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_tokens/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)  # caixa pelo centro

# 0 gancho: você paga por pedaço
x, y = q.cel(0, 0); t = 0
q.txt("você paga\npor *PEDAÇO*", -2, x, y - 520, tam=104)
q.foto("tesoura", -1, x + 200, y - 170, 380, rot=-12)
q.txt("pa | la | vra", .2, x, y + 40, tam=110, cor=B, vel=20)
q.foto("moedas4", p(0, "pedaço", d=-.2), x + 190, y + 380, 380, rot=3)
q.car("NÃO É POR PERGUNTA", p(0, "pergunta"), x - 170, y + 200, tam=40, rot=-6)
q.cam(0, 0, 0, 1.12, dy=-90, rot=-1); q.cam(p(0, "pedaço", d=-.3), 0, 0, 1.0, d=1.0, dy=40, rot=.5)

# 1a o token é a fatia
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("isso é o *TOKEN*", t + .05, x, y - 560, tam=104, vel=30)
for k, (fat, cx) in enumerate([("ba", -280), ("na", 0), ("na", 280)]):
    box(t + .35 + k * .12, x + cx, y - 220, 240, 200, lw=8, hach="#c9b48a", d=.3)
    q.txt(fat, t + .4 + k * .12, x + cx, y - 230, tam=100, vel=20)
q.tag("exemplo ilustrativo", t + .6, x, y - 60, tam=30)
q.txt("não lê *letras*", p(1, "letras", d=-.2), x - 150, y + 120, tam=76, vel=30)
q.txt("lê *fatias*", p(1, "fatias", d=-.2), x - 150, y + 260, tam=76, vel=30)
q.foto("tesoura", p(1, "fatias"), x + 290, y + 220, 260, rot=20, esp=True)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "letras", d=-.2), 0, 1, 1.0, dy=60, rot=-.5)
# 1b inconstitucionalmente fatiada de verdade
x, y = q.cel(0, 2); t1 = p(1, "inconstitucionalmente", d=-.3)
q.txt("quantos *pedaços*?", t1, x, y - 560, tam=96, vel=34)
q.txt("inconstitucionalmente", t1 + .2, x, y - 360, tam=70, vel=40)
for k, (fat, cx, w) in enumerate([("in", -330, 110), ("constit", -150, 230), ("ucional", 95, 240), ("mente", 305, 160)]):
    box(p(1, "várias", d=-.3) + k * .15, x + cx, y - 130, w, 150, lw=7, hach=("#c9b48a", "#9fb7e0")[k % 2], d=.25)
    q.txt(fat, p(1, "várias", d=-.25) + k * .15, x + cx, y - 140, tam=54, vel=30)
q.num(4, p(1, "várias"), x - 120, y + 140, suf=" tokens", tam=130, cor=R, d=.3)
q.tag("divisão real · tokenizador da OpenAI (o200k)", p(1, "várias", d=.3), x, y + 560, tam=28)
q.cam(t1, 0, 2, 1.0, d=.7, dy=-40, rot=-.5)

# 2 em inglês: 100 tokens ≈ 75 palavras
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("em *inglês*", t + .05, x, y - 560, tam=104, vel=30)
q.num(100, p(2, "cem", d=-.1), x - 150, y - 300, suf=" tokens", tam=96, cor=B, d=.3)
q.txt("≈", p(2, "tokens"), x, y - 160, tam=110, vel=10)
q.num(75, p(2, "palavras", d=-.2), x + 130, y - 30, suf=" palavras", tam=96, cor=R, d=.3)
q.add("cartao", p(2, "openai", d=-.2), x, y + 280, w=640, pad=30, tam=40, titulo="Central de Ajuda da OpenAI", ct=B, rot=-2,
      linhas=["“O que são tokens", "e como contá-los”", "", "regra prática para o inglês"])
q.tag("estimativa da própria OpenAI", p(2, "openai", d=.3), x, y + 560, tam=30)
q.cam(t, 1, 2, 1.0, dy=-60, rot=.5)

# 3a português: +50%
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("e em *português*?", t + .05, x, y - 560, tam=100, vel=34)
q.imp("p_hora.jpg", t + .35, x - 120, y - 150, 600, rot=-2, leg="Hora de Codar, 19/08/2026", tl=28, ima="#d9321f")
q.num(50, p(3, "teste", d=-.1), x + 250, y + 280, pre="+", suf="%", tam=150, cor=R, d=.3)
q.txt("de tokens", p(3, "tokens"), x + 250, y + 420, tam=56)
q.add("elipse", p(3, "texto"), x - 100, y - 15, rx=200, ry=50, lw=7, d=.3)
q.tag("um teste · tokenizador da era GPT-4", p(3, "texto", d=.2), x, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(3, "teste", d=.2), 1, 1, 1.0, dy=60, rot=.5)
# 3b nosso idioma sai mais caro
x, y = q.cel(1, 0); t3 = p(3, "pois", d=-.2)
q.txt("sai mais *CARO*", t3, x, y - 560, tam=104, vel=30)
q.imp("bandeira3.jpg", t3 + .3, x - 200, y - 150, 440, rot=-3, leg="nosso idioma", tl=34)
q.tag("+50%", p(3, "idioma"), x - 100, y - 330, tam=60, rot=8, ima="#d9321f")
q.gif("041_desenho_anime_chorando", p(3, "caro", d=-.2), x + 230, y + 220, 360)
q.cam(t3, 1, 0, 1.0, d=.6, dy=-20, rot=-.5)

# 4 placa de vídeo + energia
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("cada token = *conta*", t + .05, x, y - 560, tam=84, vel=34)
q.imp("gpu1.jpg", t + .35, x - 120, y - 170, 560, rot=2, leg="placa de vídeo", tl=34)
q.txt("1 token", p(4, "placa", d=-.2), x + 260, y - 390, tam=64, cor=B, vel=20)
q.add("linha", p(4, "placa"), x + 260, y - 340, pts=[[x + 260, y - 340], [x + 160, y - 250]], lw=7, d=.3)
q.txt("⚡ *energia*", p(4, "energia", d=-.2), x, y + 220, tam=110, vel=20)
q.car("GASTA", p(4, "energia", d=.1), x + 260, y + 380, tam=60, rot=-8)
q.cam(t, 2, 0, 1.0, dy=-60, rot=.5); q.cam(p(4, "energia", d=-.3), 2, 0, 1.0, dy=60, rot=-.5)

# 5a preço: entrada
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("*preço* da resposta", t + .05, x, y - 560, tam=84, vel=34)
q.add("cartao", t + .35, x, y - 230, w=620, pad=30, tam=42, titulo="GPT-5 Pro · preço de tabela", ct=B, rot=1,
      linhas=["por milhão de tokens", "site da OpenAI em pt-BR"])
box(p(5, "entrada", d=-.4), x - 200, y + 220, 360, 300, lw=8, hach="#9fb7e0", d=.35)
q.txt("entrada", p(5, "entrada", d=-.3), x - 200, y + 110, tam=56)
q.num(15, p(5, "dólares", d=-.3), x - 200, y + 230, pre="US$ ", tam=100, cor=B, d=.3)
q.txt("sua pergunta", p(5, "entrada"), x - 200, y + 330, tam=40)
q.cam(t, 2, 1, 1.0, dy=-60, rot=-.5)
# 5b preço: saída
x, y = q.cel(2, 2); t5 = p(5, "saída", d=-.6)
q.txt("e a *saída*…", t5, x, y - 560, tam=100, vel=30)
box(t5 + .3, x - 160, y - 200, 440, 340, lw=8, hach="#e7a99e", d=.35)
q.txt("saída", t5 + .35, x - 160, y - 330, tam=56)
q.num(120, p(5, "saída", d=-.1), x - 160, y - 200, pre="US$ ", tam=110, cor=R, d=.3)
q.txt("a resposta", t5 + .5, x - 160, y - 80, tam=40)
q.gif("206_confuso_mulher_fazendo_contas", p(5, "saída", d=.2), x + 200, y + 250, 360)
q.tag("preço de tabela da OpenAI · GPT-5 Pro", t5 + .6, x, y + 560, tam=30)
q.cam(t5, 2, 2, 1.0, d=.6, dy=-40, rot=.5)

# 6a oito vezes mais
x, y = q.cel(3, 2); t = q.ini[6]
q.txt("*8x* mais caro", t + .05, x, y - 560, tam=110, vel=20)
q.txt("US$ 120 ÷ US$ 15 = *8*", t + .35, x, y - 340, tam=72, vel=30)
q.gif("003_reacao_homem_gritando", p(6, "vezes"), x, y + 40, 420)
q.tag("saída custa 8 vezes a entrada", p(6, "vezes", d=.3), x, y + 560, tam=30)
q.cam(t, 3, 2, 1.0, d=.6, dy=-40, rot=-.5)
# 6b dicas
x, y = q.cel(3, 1); t6 = p(6, "peça", d=-.2)
q.txt("como *economizar*", t6, x, y - 560, tam=96, vel=34)
q.txt("1. peça resposta *curta*", t6 + .2, x, y - 350, tam=62, vel=36)
q.txt("2. não cole o *livro* todo", p(6, "cole", d=-.2), x, y - 200, tam=62, vel=36)
q.imp("livro.jpg", p(6, "livro"), x - 150, y + 170, 300, rot=-4, leg="o livro inteiro", tl=30)
q.add("xis", p(6, "inteiro"), x - 150, y + 150, s=150, lw=12, d=.25)
q.balao("só o trecho!", p(6, "precisar", d=-.2), x + 230, y + 100, tam=54, rabo="20%")
q.cam(t6, 3, 1, 1.0, d=.6, dy=-20, rot=.5)

# 7 revelação + CTA
q.revela(q.ini[7] - .1, "menos texto,\nmenos *conta*.", tam=230)
q.salvar(cta=p(7, "segue", d=-.1))
