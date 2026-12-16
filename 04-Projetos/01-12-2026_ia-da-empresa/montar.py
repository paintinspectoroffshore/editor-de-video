# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-da-empresa/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0a gancho: não treine
x, y = q.cel(0, 0); t = 0
q.txt("*NÃO* TREINE\nA SUA IA", -2, x, y - 520, tam=108)
q.imp("pastas.jpg", -1, x - 40, y + 5, 540, rot=-2, leg="sua empresa inteira", tl=40, ima="#d9321f")
q.car("TREINAR IA", .3, x - 130, y + 335, tam=84, rot=-6)
q.lin(p(0, "não", d=-.1), [[x - 440, y + 395], [x + 120, y + 275]], lw=18, cor=R, d=.3)
q.gif("029_reacao_homem_desconfiado", p(0, "conhecer"), x + 300, y + 340, 300)
q.cam(0, 0, 0, 1.12, dy=-90, rot=-1); q.cam(p(0, "conhecer"), 0, 0, 1.0, d=1.0, dy=40, rot=.5)
# 0b biblioteca
x, y = q.cel(0, 1); t0 = p(0, "precisa", n=2, d=-.25)
q.txt("dê uma *BIBLIOTECA*", t0, x, y - 560, tam=88, vel=40)
q.imp("biblioteca.jpg", t0 + .25, x, y - 60, 820, rot=2, leg="ela consulta, não decora", tl=40)
q.car("ISSO SIM", p(0, "biblioteca", d=.1), x + 240, y + 420, tam=70, rot=-7)
q.cam(t0, 0, 1, 1.0, d=.6, dy=-20, rot=.5)

# 1 RAG
x, y = q.cel(0, 2); t = q.ini[1]
q.txt("o nome: *RAG*", t + .05, x, y - 560, tam=110, vel=34)
q.imp("p_rag.jpg", t + .35, x - 150, y - 110, 600, rot=-2, leg="Olhar Digital, 11/09/2024", tl=30, ima="#d9321f")
q.txt("1. *consulta*", p(1, "consulta", d=-.15), x + 200, y + 300, tam=76, cor=B, vel=30)
q.txt("2. *responde*", p(1, "antes", d=-.1), x + 200, y + 410, tam=76, vel=30)
q.foto("lupa", p(1, "documentos", d=-.2), x - 270, y + 400, 340, rot=-6)
q.tag("geração aumentada de recuperação", p(1, "responder", d=-.3), x, y + 540, tam=30)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(1, "consulta", d=-.2), 0, 2, 1.0, dy=60, rot=.5)

# 2a junta tudo
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("*1.* junta TUDO", t + .05, x, y - 560, tam=104, vel=34)
q.imp("fichario.jpg", t + .3, x - 270, y - 50, 380, rot=-3, leg="o arquivo", tl=32)
q.tag("manual", p(2, "manual", d=-.2), x + 220, y - 300, tam=64, rot=4, ima="#d9321f")
q.tag("tabela de preço", p(2, "tabela", d=-.2), x + 220, y - 130, tam=58, rot=-3, ima="#2a5bd7")
q.tag("aquele PDF…", p(2, "aquele", d=-.2), x + 220, y + 50, tam=64, rot=3, ima="#d9321f")
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5)
# 2b o pdf que ninguém abre
x, y = q.cel(1, 1); t2 = p(2, "aquele", d=.1)
q.txt("que *ninguém* abre", t2, x, y - 560, tam=92, vel=44)
q.imp("teia.jpg", t2 + .2, x - 80, y - 150, 640, rot=2, leg="o PDF de 2014", tl=40)
q.gif("027_reacao_casal_entediado", p(2, "ninguém", d=-.1), x + 160, y + 310, 380, base="lendo o manual")
q.cam(t2, 1, 1, 1.0, d=.6, dy=-20, rot=-.5)

# 3 pedacinhos + sentido
x, y = q.cel(1, 0); t = q.ini[3]
q.txt("*2.* corta e indexa", t + .05, x, y - 560, tam=94, vel=36)
q.imp("tesoura2.jpg", t + .3, x - 230, y - 220, 420, rot=-3, leg="pedacinhos (exemplo)", tl=30)
for k in range(3):
    box(p(3, "pedacinhos", d=-.2) + k * .12, x + 260, y - 360 + k * 140, 300, 110, lw=7, hach=("#c9b48a", "#9fb7e0", "#e7a99e")[k], d=.25)
    q.txt(f"trecho {k + 1}", p(3, "pedacinhos", d=-.15) + k * .12, x + 260, y - 378 + k * 140, tam=52, vel=40)
q.txt("“preço” = “quanto custa”", p(3, "sentido", d=-.3), x, y + 200, tam=70, cor=B, vel=44)
q.txt("pelo *SENTIDO*", p(3, "sentido"), x - 220, y + 350, tam=72, vel=34)
q.gif("166_inteligente_dedo_na_testa_cerebros", p(3, "palavra", d=-.2), x + 300, y + 450, 300)
q.cam(t, 1, 0, 1.0, dy=-80, rot=-.5); q.cam(p(3, "sentido", d=-.3), 1, 0, 1.0, dy=70, rot=.5)

# 4a cliente pergunta
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("*3.* o cliente pergunta", t + .05, x, y - 560, tam=80, vel=36)
q.conversa("Cliente", [("ele", "aceita Pix?", p(4, "aceita", d=-.1)), ("eu", "aceita sim! Está na pág. 4 do manual", p(4, "sistema", d=-.1))], t + .3, x, y - 60, 640)
q.tag("conversa ilustrativa", t + .5, x, y + 300, tam=30)
q.cam(t, 2, 0, 1.0, dy=-60, rot=.5)
# 4b trechos certos + máquina
x, y = q.cel(2, 1); t4 = p(4, "trechos", d=-.15)
q.txt("pega os *trechos*", t4, x, y - 560, tam=96, vel=40)
box(t4 + .2, x - 280, y - 260, 340, 170, lw=8, hach="#9fb7e0", d=.3)
q.txt("trecho", t4 + .25, x - 280, y - 285, tam=60, vel=40)
q.lin(p(4, "máquina", d=-.3), [[x - 90, y - 260], [x + 90, y - 260]], lw=10, cor=R, d=.25)
box(p(4, "máquina", d=-.2), x + 270, y - 260, 320, 170, lw=8, hach="#e7a99e", d=.3)
q.txt("a IA", p(4, "máquina", d=-.1), x + 270, y - 290, tam=72, vel=30)
q.txt("responde com *base* neles", p(4, "responde", d=-.1), x, y - 20, tam=70, vel=46)
q.imp("livros.jpg", p(4, "responde"), x, y + 270, 460, rot=-2, leg="nada da cabeça dela", tl=32)
q.cam(t4, 2, 1, 1.0, d=.6, dy=-20, rot=-.5)

# 5 mostra de onde tirou
x, y = q.cel(2, 2); t = q.ini[5]
q.txt("e mostra a *FONTE*", t + .02, x, y - 560, tam=92, vel=50)
q.add("cartao", t + .2, x, y - 220, w=680, pad=34, tam=52, titulo="de onde tirei", ct=B, rot=-1, linhas=["manual.pdf", "página 4"])
q.tag("exemplo ilustrativo", t + .4, x, y + 30, tam=30)
q.gif("009_reacao_loira_analisando", t + .3, x, y + 290, 380)
q.cam(t, 2, 2, 1.0, d=.5, dy=-40, rot=.5)

# 6 Gemini Notebook
x, y = q.cel(3, 2); t = q.ini[6]
q.txt("teste *HOJE*", t + .05, x, y - 560, tam=108, vel=34)
q.car("DE GRAÇA", p(6, "graça", d=-.15), x + 270, y - 370, tam=68, rot=-7)
q.imp("p_ajuda.jpg", t + .35, x - 60, y - 60, 720, rot=-1, leg="Ajuda do Google", tl=32, ima="#2a5bd7")
q.txt("*Gemini Notebook*", p(6, "gemini", d=-.2), x, y + 290, tam=92, vel=36)
q.txt("(antigo NotebookLM)", p(6, "antigo", d=-.2), x, y + 410, tam=64, cor=B, vel=36)
q.tag("grátis: até 50 fontes por caderno · Hora de Codar, 29/07/2026", p(6, "pergunta", d=-.5), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-80, rot=-.5); q.cam(p(6, "gemini", d=-.2), 3, 2, 1.0, dy=70, rot=.5)

# 7 cuidado
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("só *CUIDADO*", t + .05, x, y - 560, tam=108, vel=34)
q.car("SECRETO", p(7, "secreto", d=-.15), x - 180, y - 310, tam=96, rot=-7)
q.gif("116_engracado_gato_esfregando_as_patas", p(7, "secreto", d=.1), x + 60, y + 60, 420, base="salários.xlsx")
q.txt("só pra quem *pode ver*", p(7, "quem", d=-.2), x, y + 450, tam=76, vel=44)
q.cam(t, 3, 1, 1.0, d=.6, dy=-20, rot=.5)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "não treine: dê uma *biblioteca*.", tam=160)
q.salvar(cta=p(8, "segue", d=-.1))
