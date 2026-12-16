# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_primeiro-agente/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)  # caixa pelo centro

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("contrate seu\n1º *AGENTE*", -2, x, y - 540, tam=110)
q.foto("gravata", -1, x - 60, y + 10, 560, rot=-3)
q.car("PÉSSIMO", p(0, "péssimo"), x + 170, y - 190, tam=74, rot=9)
q.tag("experiência: 0 dias · confiança: total", p(0, "funcionário"), x, y + 365, tam=36, rot=-2)
q.txt("contratado do jeito *errado*", p(0, "contratar"), x, y + 460, tam=62, vel=34)
q.add("elipse", p(0, "errado"), x + 268, y + 497, rx=125, ry=62, lw=8, d=.3)
q.foto("mala", p(0, "contratar"), x + 360, y + 130, 270, rot=6)
q.cam(0, 0, 0, 1.12, dy=-60, rot=-1); q.cam(p(0, "funcionário", d=-.2), 0, 0, 1.0, d=1.0, dy=60, rot=.6)

# 1a cuida da minha empresa
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o jeito *errado*", t + .05, x, y - 560, tam=104, vel=34)
q.conversa("Meu agente novo", [("eu", "cuida da minha empresa", p(1, "cuida", d=-.1)), ("ele", "Claro! Toda ela?", p(1, "empresa", d=.2))], t + .35, x, y - 200, 600)
q.add("xis", p(1, "empresa", d=.6), x + 120, y - 190, s=150, lw=14, d=.3)
q.tag("dramatização", t + .8, x, y + 30, tam=30)
q.foto("casa", t + .5, x - 250, y + 290, 240, rot=-3)
q.foto("bomba", p(1, "empresa"), x + 200, y + 310, 320, rot=5)
q.cam(t, 0, 1, 1.0, dy=-70, rot=.6)
# 1b nem a sua mãe
x, y = q.cel(0, 2); t1 = p(1, "nem", d=-.25)
q.txt("a vaga:", t1, x, y - 560, tam=96, vel=34)
q.add("cartao", t1 + .2, x, y - 250, w=700, pad=30, tam=44, titulo="Vaga: cuidar de tudo", ct=R, rot=-2,
      linhas=["salário: a combinar", "horário: todos", "instruções: nenhuma"])
q.gif("008_reacao_mulher_olhar_julgando", p(1, "mãe", d=-.1), x - 150, y + 190, 420, base="nem a sua mãe topa")
q.foto("sino", t1 + .7, x + 310, y + 190, 300, rot=5)
q.cam(t1, 0, 2, 1.0, d=.6, dy=-60, rot=-.6)

# 2 passo 1: uma tarefa só
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("1. *uma* tarefa só", t + .05, x, y - 560, tam=104, vel=34)
q.imp("cartas.jpg", t + .35, x, y - 165, 480, rot=3, leg="sua caixa de entrada", tl=30, ima="#d9321f")
q.foto("carta", p(2, "e-mails"), x - 260, y + 270, 300, rot=-6)
q.lin(p(2, "separar"), [[x - 90, y + 250], [x + 70, y + 250]], cor=B, lw=12, seta=True, d=.3)
q.car("URGENTE", p(2, "urgente"), x + 270, y + 180, tam=58, rot=-5)
q.txt("o resto espera", p(2, "urgente", d=.3), x + 265, y + 300, tam=48, cor="cinza", vel=40)
q.tag("exemplo nosso", p(2, "exemplo"), x, y + 560, tam=30)
q.foto("lupa", p(2, "ler"), x + 390, y - 60, 190, rot=10)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(2, "separar", d=-.3), 1, 2, 1.05, dy=180, rot=-.5)

# 3 passo 2: três peças
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("2. *três* peças", t + .05, x, y - 560, tam=110, vel=34)
q.foto("cerebro", t + .35, x - 330, y - 235, 310, rot=-4)
q.txt("*modelo*", p(3, "modelo"), x + 110, y - 330, tam=84, vel=34)
q.txt("pensa", p(3, "pensa"), x + 110, y - 230, tam=60, cor=B, vel=34)
q.foto("ferramentas", p(3, "ferramentas", d=-.15), x - 330, y + 70, 300, rot=3)
q.txt("*ferramentas*", p(3, "ferramentas"), x + 140, y - 30, tam=80, vel=34)
q.txt("as mãos", p(3, "mãos", d=-.2), x + 140, y + 70, tam=60, cor=B, vel=34)
q.foto("livro", p(3, "instruções", d=-.15), x - 330, y + 360, 290, rot=-4)
q.txt("*instruções*", p(3, "instruções"), x + 140, y + 270, tam=80, vel=34)
q.txt("a regra da casa", p(3, "regra", d=-.1), x + 140, y + 370, tam=56, cor=B, vel=34)
q.tag("OpenAI · Guia prático para criar agentes", p(3, "guia", d=.2), x, y + 560, tam=32)
q.cam(t, 1, 1, 1.0, dy=-100, rot=-.5); q.cam(p(3, "ferramentas", d=-.3), 1, 1, 1.03, dy=90, rot=.5); q.cam(p(3, "instruções", d=-.2), 1, 1, 1.08, dy=190, rot=-.5)

# 4a passo 3: n8n
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("3. monta sem\n*programar*", t + .05, x, y - 560, tam=96, vel=36)
q.tag("n8n", p(4, "n8n", d=-.2), x - 340, y - 270, tam=52, rot=-4)
for k, (nome, w, yy, c) in enumerate([("e-mail", "e-mail", -130, "#9fb7e0"), ("agente", "agente", 120, "#c9b48a"), ("resposta", "resposta", 370, "#9fb7e0")]):
    tk = p(4, w, d=-.1)
    box(tk, x + 60, y + yy, 420, 150, lw=8, hach=c, d=.3)
    q.txt(nome, tk + .1, x + 60, y + yy - 46, tam=80, vel=30)
    if k < 2: q.lin(tk + .45, [[x + 60, y + yy + 80], [x + 60, y + yy + 168]], lw=11, cor=R, seta=True, d=.25)
q.foto("carta", p(4, "e-mail"), x - 310, y - 110, 190, rot=-8)
q.foto("pc", t + .35, x - 320, y + 130, 120, rot=4)
q.foto("cafe", p(4, "resposta", d=.1), x - 320, y + 400, 190, rot=-4)
q.tag("esquema ilustrativo · n8n.io", t + 1, x, y + 560, tam=30)
q.cam(t, 1, 0, 1.0, dy=-110, rot=.5); q.cam(p(4, "agente", d=-.4), 1, 0, 1.04, dy=100, rot=-.5)
# 4b bloquinho
x, y = q.cel(2, 0); t1 = p(4, "feito", d=-.2)
q.txt("feito *bloquinho*", t1, x, y - 560, tam=100, vel=36)
for k, (dx, dy) in enumerate([(-190, 180), (130, 180), (-190, -40), (130, -40), (-30, -260)]):
    q.foto("lego", t1 + .15 + k * .2, x + dx, y + dy, 300, rot=(-2, 2)[k % 2])
q.txt("só não pisa *descalço*", p(4, "montar", d=-.1), x, y + 350, tam=72, vel=40)
q.foto("descalco", p(4, "montar", d=-.1), x + 390, y + 150, 140, rot=8)
q.cam(t1, 2, 0, 1.0, d=.6, dy=-40, rot=.6)

# 5 passo 4: permissão de estagiário
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("4. permissão de\n*estagiário*", t + .05, x, y - 560, tam=96, vel=36)
q.foto("gata", t + .35, x - 280, y - 90, 235, rot=-3)
q.tag("ESTAGIÁRIO", p(5, "estagiário"), x - 270, y + 140, tam=42, rot=-5)
for k, (tx, w, n, ok) in enumerate([("lê", "lê", 1, 1), ("rascunha", "rascunha", 1, 1), ("envia", "envia", 1, 0)]):
    tk, yy = p(5, w, n, d=-.1), y - 260 + k * 160
    q.txt(tx, tk, x + 310, yy + 5, tam=70, vel=30)
    q.add("caixa", tk, x + 5, yy + 10, w=70, h=70, lw=7, d=.2)
    if ok: q.lin(tk + .2, [[x + 15, yy + 45], [x + 37, yy + 72], [x + 92, yy - 10]], cor=B, lw=10, d=.2)
    else: q.add("xis", tk + .15, x + 40, yy + 45, s=80, lw=11, d=.2)
q.gif("228_trabalho_cachorrinho_no_teclado", p(5, "rascunha", d=.2), x - 260, y + 360, 250)
q.txt("quem envia\né *você*", p(5, "quem", d=-.1), x + 210, y + 290, tam=90, vel=30)
q.cam(t, 2, 1, 1.0, dy=-100, rot=-.5); q.cam(p(5, "rascunha"), 2, 1, 1.03, dy=70, rot=.5)

# 6a Replit
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("parece *exagero*?", t + .05, x, y - 560, tam=104, vel=34)
q.imp("p_tabnews.jpg", t + .35, x, y - 110, 800, rot=-1.5, leg="TabNews, julho de 2025", tl=30, ima="#d9321f")
q.num(2025, t + 1.0, x - 340, y + 260, tam=110, cor=B, d=.3, de=2015, semSep=True)
q.add("elipse", p(6, "apagou"), x - 20, y - 290, rx=400, ry=100, lw=8, d=.35)
q.car("APAGOU TUDO", p(6, "banco"), x + 240, y + 320, tam=52, rot=-5)
q.tag("relato do cliente · os dados foram recuperados depois", p(6, "cliente"), x, y + 500, tam=32)
q.foto("lixeira", p(6, "apagou"), x - 85, y + 350, 160, rot=-4)
q.cam(t, 2, 2, 1.0, dy=-100, rot=.5); q.cam(p(6, "banco", d=-.2), 2, 2, 1.04, dy=90, rot=-.5)
# 6b ordem e pânico + 7 humano
x, y = q.cel(3, 2); t1 = p(6, "ordem", d=-.3)
q.txt("a ordem: não *mexer*", t1, x, y - 560, tam=92, vel=40)
q.foto("caixa", t1 + .25, x - 310, y - 120, 290, rot=-3)
q.add("xis", p(6, "nada"), x - 300, y - 120, s=170, lw=15, d=.3)
q.foto("cone", p(6, "mexer"), x - 380, y + 250, 190, rot=-4)
q.balao("entrei em pânico", p(6, "entrei", d=-.1), x + 190, y - 270, tam=62, rabo="20%")
q.gif("132_raiva_panda_no_escritorio", p(6, "pânico"), x + 220, y + 10, 340)
q.tag("explicação escrita pelo próprio agente · tradução nossa", p(6, "explicação", d=.2), x, y + 560, tam=30)
q.car("QUASE HUMANO", p(7, "humano", d=-.35), x + 115, y + 340, tam=72, rot=-5)
q.cam(t1, 3, 2, 1.0, d=.6, dy=-70, rot=-.6); q.cam(q.ini[7], 3, 2, 1.06, d=.6, dy=130, rot=.6)

# 8a passo 5: 20 casos
x, y = q.cel(3, 1); t = q.ini[8]
q.txt("5. *testa*", t + .05, x, y - 560, tam=110, vel=34)
q.num(20, p(8, "vinte", d=-.15), x - 210, y - 420, suf=" casos", tam=130, cor=R, d=.3)
q.foto("estag", t + .35, x + 310, y - 270, 330, rot=3)
for k in range(20):
    q.add("ima", t + .5 + k * .09, x - 430 + (k % 10) * 95, y + 10 + (k // 10) * 85, s=58, cor="#d9321f" if k in (3, 9, 14) else "#1f4fc4")
q.txt("anota cada *erro*", p(8, "anota", d=-.1), x, y + 170, tam=70, vel=36)
q.txt("melhora a *instrução*", p(8, "melhora", d=-.1), x, y + 262, tam=70, vel=36)
q.tag("20 casos: sugestão nossa", p(8, "casos"), x, y + 575, tam=32)
q.foto("maquina", p(8, "anota"), x, y + 445, 220, rot=-2)
q.cam(t, 3, 1, 1.0, dy=-90, rot=.5); q.cam(p(8, "anota", d=-.2), 3, 1, 1.04, dy=110, rot=-.5)
# 8b promove
x, y = q.cel(3, 0); t1 = p(8, "passou", d=-.25)
q.txt("passou? *PROMOVE*", t1, x, y - 560, tam=96, vel=40)
q.foto("gravata", t1 + .2, x - 220, y - 100, 480, rot=-3)
q.foto("trofeu", p(8, "promove"), x + 280, y - 130, 300, rot=6)
q.gif("220_comemoracao_grupo_comemorando", p(8, "promove", d=.3), x + 220, y + 290, 360)
q.tag("JÚNIOR", p(8, "estagiário"), x - 230, y + 220, tam=56, rot=-4)
q.foto("diploma", p(8, "promove", d=.15), x - 230, y + 420, 210, rot=-5)
q.cam(t1, 3, 0, 1.0, d=.6, dy=-40, rot=-.6)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "contrate um *estagiário*", tam=200)
q.salvar(cta=p(9, "segue", d=-.1))
