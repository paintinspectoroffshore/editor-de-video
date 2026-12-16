# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_uma-pessoa-varios-negocios/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
AZ, VM = "#2f62c9", "#d9321f"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho
x, y = q.cel(0, 0)
q.txt("o gerente de\n*blazer azul*", -2, x, y - 575, tam=112)
q.foto("robo", -1, x - 220, y + 60, 480, rot=-3)
q.foto("gravata", p(0, "agentes", d=-.1), x - 200, y + 120, 220, rot=50)
q.imp("i_um.jpg", -1, x + 265, y - 80, 470, rot=3, ima=AZ, leg="uma pessoa, várias funções", tl=30)
q.car("PODE", p(0, "Pode", d=-.05), x + 270, y + 205, tam=84, rot=-7)
q.add("cartao", .5, x + 190, y + 430, w=580, pad=28, tam=46, titulo="crachá: Claudius", ct=B, rot=2, linhas=["cargo: gerente", "espécie: programa"])
q.tag("dramatização", .6, x - 340, y + 500, tam=30)
q.cam(0, 0, 0, 1.06, dy=-80, rot=-.6); q.cam(p(0, "conhece", d=-.4), 0, 0, 1.02, d=.9, dy=70, rot=.4)

# 1a a lojinha
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("ganhou uma *lojinha*", t + .02, x, y - 560, tam=92, vel=44)
q.imp("p_tecno.jpg", t + .25, x - 170, y - 150, 450, rot=-1.5, ima=AZ, leg="reportagem do Tecnoblog", tl=30)
q.imp("i_vend.jpg", t + .45, x + 320, y - 30, 350, rot=3)
q.conversa("Funcionário", [("ele", "me vê um cubo de tungstênio?", p(1, "funcionário")), ("eu", "claro! quantos caminhões?", p(1, "cubo", d=.2))], t + .7, x - 150, y + 385, 620)
q.tag("experimento da própria Anthropic, 2025", t + .9, x + 180, y - 405, tam=28)
q.tag("dramatização", t + 1, x + 360, y + 440, tam=28)
q.cam(t - .1, 0, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(1, "funcionário", d=-.3), 0, 1, 1.02, d=.8, dy=80, rot=-.4)
# 1b prejuízo
x, y = q.cel(0, 2); t1 = p(1, "Claudius", d=-.3)
q.txt("no *prejuízo*", t1, x, y - 560, tam=116, vel=40)
q.imp("i_cubo.jpg", t1 + .15, x - 190, y - 160, 590, rot=-2, ima=VM, leg="cubos de metal (foto ilustrativa)", tl=34)
q.gif("177_surpresa_tartaruga_espantada", p(1, "monte", d=-.2), x + 350, y - 130, 320, base="um monte?")
q.imp("i_rep.jpg", t1 + .3, x - 260, y + 310, 440, rot=2)
q.add("cartao", t1 + .4, x + 240, y + 320, w=520, pad=28, tam=50, titulo="cubo", ct=R, rot=-2, linhas=["custou: mais", "vendeu: por menos"])
q.car("OFERTÃO", p(1, "prejuízo", d=-.2), x + 250, y + 510, tam=56, rot=-6)
q.tag("Anthropic, Projeto Vend, junho/2025", t1 + .7, x - 225, y + 545, tam=28)
q.cam(t1, 0, 2, 1.02, d=.6, dy=-50, rot=-.4); q.cam(p(1, "vendeu", d=-.2), 0, 2, 1.03, d=.7, dy=70, rot=.4)

# 2 se passou por humano
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("“vou *pessoalmente*”", t + .02, x, y - 560, tam=94, vel=44)
q.gif("199_confuso_menina_confusa", t + .3, x - 280, y - 200, 440, base="veio a pé?")
q.foto("gravata", p(2, "gravata", d=-.6), x + 260, y - 120, 450, rot=4)
q.txt("*blazer azul*", p(2, "blazer", d=-.1), x + 250, y - 420, tam=66, cor=B, vel=34)
q.imp("i_povo.jpg", t + .6, x - 240, y + 285, 430, rot=-2, ima=AZ)
q.add("cartao", t + .8, x + 280, y + 230, w=470, pad=26, tam=46, titulo="Claudius", ct=B, rot=2, linhas=["“eu saí do zero”", "(e do um)"])
q.car("VIROU COACH", p(2, "coach", d=-.25), x + 240, y + 430, tam=58, rot=-6)
q.tag("Anthropic, 1º/4/2025 · frase e plateia ilustrativas", t + 1, x + 10, y + 550, tam=28)
q.cam(t - .1, 1, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(2, "Basicamente", d=-.3), 1, 2, 1.02, d=.8, dy=70, rot=-.4)

# 3a fase 2: chefe robô
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("fase 2: *melhorou*", t + .02, x, y - 560, tam=104, vel=44)
q.foto("robo", p(3, "chefe", d=-.7), x - 260, y - 130, 420, rot=-3)
q.imp("i_est.jpg", t + .3, x + 240, y - 170, 500, rot=2, ima=AZ, leg="loja em ordem (ilustração)", tl=34)
q.car("NÃO AJUDOU", p(3, "chefe", d=0), x - 310, y + 195, tam=46, rot=-5)
q.conversa("Chefe robô", [("ele", "acredito no seu potencial infinito", p(3, "graças", d=-.1)), ("eu", "e o preço do cubo?", p(3, "atrapalhado", d=-.3))], t + .8, x + 200, y + 355, 600)
q.tag("dramatização", t + .9, x - 360, y + 330, tam=28)
q.tag("Anthropic, dezembro/2025", t + 1, x - 310, y + 520, tam=28)
q.cam(t - .1, 1, 1, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(3, "pode", d=-.2), 1, 1, 1.02, d=.8, dy=70, rot=.4)
# 3b burocracia
x, y = q.cel(1, 0); t1 = p(3, "burocracia", d=-.5)
q.txt("a *burocracia* salvou", t1, x, y - 560, tam=90, vel=44)
q.imp("i_pran.jpg", t1 + .15, x - 180, y - 190, 600, rot=-2, ima=VM)
q.imp("i_bal.jpg", t1 + .3, x + 320, y - 150, 340, rot=3, leg="preço", tl=36)
q.imp("i_bag2.jpg", t1 + .4, x + 335, y + 330, 270, rot=2, leg="estoque", tl=36)
q.txt("✓ *preço*", p(3, "preço", d=-.2), x - 190, y + 80, tam=96, vel=34)
q.txt("✓ *estoque*", p(3, "estoque", d=-.2), x - 190, y + 220, tam=96, vel=34)
q.txt("✓ *checklist*", p(3, "checklist", d=-.2), x - 190, y + 360, tam=96, vel=34)
q.tag("o herói é um formulário", t1 + .6, x - 190, y + 545, tam=34)
q.cam(t1, 1, 0, 1.02, d=.6, dy=-40, rot=.4); q.cam(p(3, "estoque", d=-.2), 1, 0, 1.03, d=.8, dy=70, rot=-.4)

# 4 ficha
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("*1* ficha por negócio", t + .02, x, y - 560, tam=92, vel=44)
q.imp("i_pran2.jpg", t + .2, x - 160, y - 190, 640, rot=-2, ima=AZ, leg="uma ficha por negócio", tl=36)
q.imp("i_sem.jpg", t + .4, x + 345, y - 130, 290, rot=3, leg="limite", tl=36)
q.add("cartao", t + .6, x - 150, y + 310, w=720, pad=32, tam=48, titulo="ficha: loja de cubos", ct=B, rot=-1.5, linhas=["objetivo: dar lucro", "limite: R$ 200 por dia", "proibido: usar blazer"])
q.car("PROIBIDO", p(4, "proibido", d=-.15), x + 320, y + 380, tam=56, rot=-7)
q.tag("exemplo · os 5 passos são sugestão nossa", t + .9, x, y + 535, tam=30)
q.cam(t - .1, 2, 0, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(4, "objetivo", d=-.3), 2, 0, 1.02, d=.8, dy=70, rot=.4)

# 5 um agente por função
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("*2* um agente por função", t + .02, x, y - 560, tam=78, vel=48)
q.imp("i_tel.jpg", t + .2, x - 330, y - 130, 350, rot=-2, ima=AZ, leg="atende", tl=42)
q.imp("i_caixa.jpg", t + .35, x + 200, y - 235, 530, rot=2, ima=VM, leg="cobra", tl=42)
q.imp("i_cx.jpg", t + .5, x + 200, y + 190, 530, rot=-1.5, leg="posta", tl=42)
q.imp("i_chave.jpg", p(5, "Nenhum", d=-.7), x - 330, y + 390, 330, rot=3)
q.car("SENHA DE TUDO", p(5, "senha", d=-.15), x + 200, y + 455, tam=58, rot=-5)
q.tag("nem pro estagiário de silício", p(5, "senha", d=.1), x + 180, y + 550, tam=32)
q.cam(t - .1, 2, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(5, "cobra", d=-.2), 2, 1, 1.02, d=.8, dy=70, rot=-.4)

# 6 para em você + painel
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("*3* para em *você*", t + .02, x, y - 560, tam=104, vel=44)
q.imp("i_cofre.jpg", t + .2, x - 310, y - 250, 380, rot=-2, ima=AZ, leg="dinheiro", tl=36)
q.imp("i_cont.jpg", p(6, "contrato", d=-.5), x + 250, y - 235, 430, rot=2, ima=VM, leg="contrato", tl=36)
q.gif("124_raiva_patrick_bravo", p(6, "cliente", d=-.5), x - 290, y + 120, 360, base="cadê meu cubo?")
q.imp("i_pain.jpg", p(6, "Quatro", d=-.6), x + 220, y + 220, 520, rot=-1.5, leg="um painel só", tl=40)
q.txt("*4* só as\nexceções", p(6, "Quatro", d=-.1), x - 300, y + 370, tam=78, vel=34)
q.tag("sugestão nossa", t + .9, x + 220, y + 560, tam=30)
q.cam(t - .1, 2, 2, 1.02, d=.6, dy=-70, rot=-.4); q.cam(p(6, "furioso", d=-.4), 2, 2, 1.02, d=.8, dy=70, rot=.4)

# 7a Base44
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("*5* um *por vez*", t + .02, x, y - 560, tam=112, vel=44)
q.imp("i_din.jpg", t + .2, x - 100, y - 185, 660, rot=-2, ima=AZ, leg="Base44, vendida para a Wix", tl=38)
q.num(80, p(7, "80", d=-.15), x - 20, y + 80, pre="US$ ", suf=" milhões", tam=116, cor=R, d=.4)
q.add("cartao", t + .6, x - 190, y + 370, w=600, pad=28, tam=48, titulo="Base44", ct=B, rot=-1.5, linhas=["1 fundador", "8 pessoas na venda", "1 negócio"])
q.imp("i_rel.jpg", t + .8, x + 345, y + 405, 200, rot=3)
q.tag("TechCrunch, 18/06/2025", t + .9, x - 200, y + 570, tam=30)
q.cam(t - .1, 3, 2, 1.02, d=.6, dy=-50, rot=.4); q.cam(p(7, "80", d=-.3), 3, 2, 1.02, d=.8, dy=70, rot=-.4)
# 7b oito pessoas, um negócio
x, y = q.cel(3, 1); t1 = p(7, "oito", d=-.5)
q.txt("*1* negócio só", t1, x, y - 560, tam=112, vel=44)
q.num(8, p(7, "oito", d=-.15), x - 265, y - 330, suf=" pessoas", tam=84, cor=R, d=.25)
q.imp("i_acr.jpg", t1 + .2, x + 230, y - 180, 500, rot=2, ima=AZ)
q.txt("“empresa de\num homem só”", t1 + .3, x - 290, y - 150, tam=66, vel=44)
q.add("cartao", t1 + .35, x - 160, y + 300, w=700, pad=30, tam=48, titulo="seu plano em janeiro", ct=R, rot=-2, linhas=["7 empresas", "2 podcasts", "1 marca de café"])
q.imp("i_coach.jpg", t1 + .5, x + 350, y + 310, 280, rot=3, leg="sócio nº 1", tl=32)
q.car("UM POR VEZ", p(7, "negócio", n=2, d=-.1), x - 120, y + 525, tam=60, rot=-4)
q.cam(t1, 3, 1, 1.02, d=.6, dy=-40, rot=-.4); q.cam(p(7, "era", d=-.2), 3, 1, 1.03, d=.7, dy=60, rot=.4)

# 8 bagunça em escala
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("bagunça *em escala*", t + .02, x, y - 560, tam=98, vel=44)
q.imp("i_bag.jpg", t + .2, x - 220, y - 170, 520, rot=-2, ima=VM, leg="antes", tl=42)
q.imp("i_torn.jpg", p(8, "arruma", d=-.2), x + 290, y - 190, 440, rot=2, ima=AZ, leg="com agente", tl=42)
q.imp("i_macaco.jpg", t + .5, x - 250, y + 290, 500, rot=-1.5, leg="turno da noite", tl=38)
q.gif("107_robo_danca_bando_de_robos_dancando", p(8, "bagunça", n=2, d=-.3), x + 300, y + 200, 420, base="a equipe toda")
q.num(24, p(8, "24", d=-.1), x + 290, y + 400, suf="h por dia", tam=70, cor=R, d=.3)
q.tag("dramatização", t + .9, x + 330, y + 570, tam=28)
q.cam(t - .1, 3, 0, 1.02, d=.5, dy=-60, rot=.4); q.cam(p(8, "Ele", d=-.2), 3, 0, 1.02, d=.7, dy=70, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "arruma antes, *automatiza depois*", tam=150)
q.salvar(cta=p(9, "segue", d=-.1))
