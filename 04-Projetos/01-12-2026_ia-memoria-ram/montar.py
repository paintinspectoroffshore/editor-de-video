# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-memoria-ram/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
AZ, VM = "#1f4fc4", "#d9321f"

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("QUEM COMEU A\n*MEMÓRIA?*", -2, x, y - 575, tam=120)
q.foto("hamster", -1, x - 190, y, 540, rot=-3)
q.foto("ram", -.5, x + 280, y - 130, 430, rot=6)
q.txt("a vítima", .4, x + 290, y + 45, tam=66, cor=B)
q.imp("i_comer.jpg", p(0, "impossível", d=-.2), x + 290, y + 385, 310, rot=3, ima=VM, leg="o suspeito", tl=40)
q.add("cartao", p(0, "comer", d=-.2), x - 230, y + 400, w=520, pad=28, tam=48, titulo="quem comeu?", ct=R, rot=-2, linhas=["Chrome: com fome", "IA: repetiu"])
q.tag("piada nossa, sem medição", p(0, "Chrome", d=-.2), x - 230, y + 540, tam=30)
q.cam(0, 0, 0, 1.06, dy=-90, rot=-1); q.cam(p(0, "conseguiu", d=-.1), 0, 0, 1.05, d=.9, dy=130, rot=.6)

# 1 cérebro inteiro
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o cérebro *inteiro*", t + .05, x, y - 565, tam=104, vel=40)
q.foto("cerebro", t + .35, x - 280, y - 80, 340, rot=-4)
q.imp("i_mudanca.jpg", p(1, "carregar", d=-.2), x + 250, y - 235, 380, rot=3, ima=AZ, leg="a mudança chegou", tl=40)
q.imp("i_bonito.jpg", p(1, "responder", d=-.2), x + 255, y + 190, 440, rot=-2, ima=VM, leg="tudo isso para...", tl=40)
q.conversa("IA", [("eu", "Bom dia", p(1, "responder", d=-.1)), ("ele", "Bom dia!", p(1, "dia", d=0))], p(1, "responder", d=-.5), x - 240, y + 410, 480)
q.cam(t, 0, 1, 1.03, d=.6, dy=-130, rot=.6); q.cam(p(1, "responder", d=-.4), 0, 1, 1.04, d=.7, dy=130, rot=-.5)

# 2 a conta
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("faz a *CONTA*", t + .05, x, y - 565, tam=110, vel=40)
q.gif("170_inteligente_calculos_200_qi", t + .3, x + 350, y - 230, 230)
q.num(70, p(2, "modelo", d=-.1), x - 160, y - 400, suf=" bilhões", tam=140, cor=G, d=.35)
q.txt("parâmetros", p(2, "parâmetro", d=-.2), x - 170, y - 220, tam=70, vel=40)
q.txt("x *2* bytes cada", p(2, "2", d=-.2), x - 170, y - 115, tam=90, vel=40)
q.lin(p(2, "pede", d=-.1), [(x - 470, y + 10), (x + 470, y + 10)])
q.num(140, p(2, "140", d=-.2), x, y + 15, suf=" GB", tam=190, cor=R, d=.4)
q.imp("i_acorda.jpg", p(2, "Só", d=-.2), x - 250, y + 405, 260, rot=-3, ima=AZ, leg="só pra acordar", tl=42)
q.imp("i_cama.jpg", p(2, "acordar", d=-.2), x + 260, y + 405, 360, rot=3, ima=VM, leg="nem respondeu", tl=40)
q.tag("conta nossa: 16 bits, só os pesos", p(2, "140", d=.2), x, y + 222, tam=32)
q.cam(t, 0, 2, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(2, "pede", d=-.2), 0, 2, 1.03, d=.7, dy=130, rot=.5)

# 3 rápida
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("relê *tudo*, de novo", t + .05, x, y - 565, tam=96, vel=40)
q.imp("i_estante.jpg", t + .35, x - 260, y - 190, 380, rot=-3, ima=AZ, leg="os pesos", tl=42)
q.add("cartao", p(3, "pedaço", d=-.2), x + 260, y - 275, w=450, pad=30, tam=56, titulo="pedacinho", ct=B, rot=2, linhas=["bom → relê", "dia → relê"])
q.imp("i_servidor.jpg", p(3, "pesos", d=-.2), x + 270, y + 40, 400, rot=-2)
q.foto("corre", p(3, "caber", d=-.2), x - 250, y + 265, 330, rot=-2)
q.txt("caber *e*\ncorrer", p(3, "rápida", d=-.4), x + 250, y + 225, tam=100, vel=34)
q.tag("Databricks: a velocidade depende da memória", t + 1.2, x, y + 485, tam=32)
q.tag("modelos com especialistas leem só uma parte", p(3, "caber", d=.2), x, y + 537, tam=30)
q.cam(t, 1, 2, 1.02, d=.6, dy=-120, rot=.5); q.cam(p(3, "Não", d=-.2), 1, 2, 1.03, d=.7, dy=130, rot=-.4)

# 4 a conversa / cache
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a conversa *engorda*", t + .05, x, y - 565, tam=94, vel=40)
q.imp("i_diario.jpg", t + .35, x - 255, y - 200, 450, rot=-3, ima=AZ, leg="o cache, hoje cedo", tl=40)
q.imp("i_cachorro.jpg", p(4, "cresce", d=-.2), x + 260, y - 200, 430, rot=3, ima=VM, leg="o cache, à tarde", tl=40)
q.imp("i_amigos.jpg", p(4, "amigo", d=-.2), x - 265, y + 310, 450, rot=-2, ima=AZ, leg="amizade, capítulo 1", tl=42)
q.conversa("Aquele amigo", [("eu", "Vamos?", p(4, "dizer", d=-.3)), ("ele", "Lembra de 2009?", p(4, "relembra", d=-.1)), ("ele", "Sim", p(4, "toda", d=0))], p(4, "amigo", d=-.1), x + 260, y + 340, 500)
q.tag("dramatização", p(4, "relembra", d=.1), x - 250, y + 535, tam=30)
q.cam(t, 1, 1, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(4, "amigo", d=-.3), 1, 1, 1.03, d=.7, dy=130, rot=.4)

# 5a quantização
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("*quantização*", t + .1, x, y - 565, tam=130, vel=34)
q.txt("= arredondar os números", p(5, "arredondar", d=-.2), x, y - 420, tam=76, vel=40)
q.imp("i_hamster3.jpg", t + .5, x + 265, y - 60, 430, rot=3, ima=VM, leg="de dieta", tl=42)
q.num(140, p(5, "140", d=-.2), x - 260, y - 290, suf=" GB", tam=150, cor=G, d=.3)
q.txt("em 4 bits ↓", p(5, "4", d=-.15), x - 260, y - 100, tam=70, vel=40)
q.num(35, p(5, "35", d=-.25), x - 260, y + 10, suf=" GB", tam=200, cor=R, d=.35)
q.imp("i_ram2.jpg", p(5, "viram", d=-.1), x - 250, y + 420, 430, rot=-3, ima=AZ)
q.imp("i_servidor1.jpg", p(5, "uns", d=0), x + 280, y + 420, 310, rot=3, leg="aliviado", tl=40)
q.tag("conta nossa, só os pesos", p(5, "35", d=.2), x - 250, y + 235, tam=32)
q.cam(t, 1, 0, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(5, "viram", d=-.2), 1, 0, 1.03, d=.6, dy=130, rot=-.5)
# 5b pi
x, y = q.cel(2, 0); t1 = p(5, "trocar", d=-.35)
q.txt("3,14 → *3*", t1, x, y - 565, tam=170, vel=30)
q.imp("i_choro.jpg", t1 + .3, x - 220, y - 130, 560, rot=-3, ima=AZ, leg="projeto original", tl=40)
q.car("ARREDONDA", p(5, "três", 2, d=0), x - 200, y - 110, tam=80, rot=-8)
q.gif("038_desenho_rabisco_chorando", p(5, "engenheiro", d=-.2), x + 310, y - 100, 360)
q.txt("o engenheiro", p(5, "engenheiro", d=-.1), x + 300, y + 110, tam=62)
q.foto("robo", p(5, "engenheiro", d=0), x + 270, y + 400, 270, rot=4)
q.txt("mas *RODA*", p(5, "roda", d=-.35), x - 230, y + 170, tam=120, vel=30)
q.foto("pizza", p(5, "mas", d=-.2), x - 250, y + 465, 300, rot=-3)
q.cam(t1, 2, 0, 1.02, d=.5, dy=-120, rot=-.5); q.cam(p(5, "engenheiro", d=-.2), 2, 0, 1.03, d=.6, dy=120, rot=.5)

# 6a TrendForce
x, y = q.cel(2, 1); t = q.ini[6]
q.txt("todo mundo *quer*", t + .05, x, y - 565, tam=108, vel=40)
q.imp("i_mercado.jpg", t + .35, x - 260, y - 220, 440, rot=-3, ima=AZ, leg="fila da memória", tl=40)
q.imp("p_hw.jpg", p(6, "janeiro", d=-.2), x + 245, y - 170, 440, rot=2, ima=VM)
q.txt("janeiro:", p(6, "janeiro", d=0), x - 330, y + 70, tam=76)
q.txt("*55 a 60%*", p(6, "55", d=-.25), x + 80, y + 50, tam=120, vel=30)
q.imp("i_dinheiro.jpg", p(6, "DRAM", d=-.2), x - 255, y + 435, 340, rot=-4, leg="sua carteira", tl=40)
q.foto("ram", p(6, "único", d=-.2), x + 250, y + 400, 440, rot=4)
q.tag("TrendForce, 05/01/2026 · contratos de DRAM, 1º tri", p(6, "60", d=0), x, y + 250, tam=32)
q.tag("imagem: Hardware.com.br", p(6, "previu", d=-.1), x + 250, y + 545, tam=30)
q.cam(t, 2, 1, 1.02, d=.6, dy=-120, rot=.5); q.cam(p(6, "55", d=-.3), 2, 1, 1.03, d=.6, dy=110, rot=-.4)
# 6b correção
x, y = q.cel(2, 2); t1 = p(6, "fevereiro", d=-.4)
q.txt("fevereiro: *corrigiu*", t1, x, y - 565, tam=90, vel=44)
q.txt("*90 a 95%*", p(6, "90", d=-.25), x, y - 435, tam=170, vel=30)
q.gif("133_medo_gato_olhos_arregalados", p(6, "95", d=-.2), x - 270, y + 25, 350)
q.imp("p_olhar.jpg", t1 + .6, x + 255, y + 50, 360, rot=3, ima=AZ)
q.imp("i_pente.jpg", p(6, "pente", d=-.2), x - 270, y + 400, 430, rot=-3, ima=VM, leg="seu pente novo", tl=40)
q.gif("104_robo_danca_atlas_dancando_pose", p(6, "patrocinando", d=-.2), x + 260, y + 435, 420, base="obrigado pelo pix")
q.tag("TrendForce, 02/02/2026 · sobre o trimestre anterior", p(6, "95", d=0), x, y - 195, tam=32)
q.cam(t1, 2, 2, 1.02, d=.5, dy=-130, rot=.5); q.cam(p(6, "Seu", d=-.2), 2, 2, 1.03, d=.6, dy=130, rot=-.5)

# 7a regra
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("regra de *bolso*", t + .05, x, y - 565, tam=120, vel=36)
q.imp("i_moca.jpg", t + .4, x + 270, y - 250, 420, rot=3, ima=AZ, leg="anota aí", tl=42)
q.add("cartao", p(7, "cada", d=-.2), x - 235, y - 230, w=490, pad=34, tam=60, titulo="em 4 bits", ct=R, rot=-2, linhas=["1 bilhão =", "0,5 GB"])
q.txt("*+ folga* pra conversa", p(7, "folga", d=-.2), x, y + 20, tam=84, vel=36)
q.foto("hamster", p(7, "conversa", d=-.3), x - 250, y + 330, 400, rot=-3)
q.imp("i_mamute.jpg", p(7, "folga", d=.1), x + 260, y + 325, 440, rot=3, ima=VM, leg="conversa muito longa", tl=38)
q.tag("estimativa; varia com o formato do arquivo", p(7, "meio", d=0), x, y - 45, tam=30)
q.cam(t, 3, 2, 1.02, d=.5, dy=-130, rot=.4); q.cam(p(7, "folga", d=-.25), 3, 2, 1.03, d=.6, dy=130, rot=-.4)
# 7b exemplo
x, y = q.cel(3, 1); t1 = p(7, "Oito", d=-.35)
q.txt("*8 bilhões?*", t1, x, y - 565, tam=140, vel=30)
q.txt("uns *4 GB* e pouco", p(7, "Uns", d=-.2), x, y - 380, tam=110, vel=26)
q.foto("ram", t1 + .3, x - 240, y - 50, 480, rot=-4)
q.imp("i_ram.jpg", t1 + .5, x + 270, y - 40, 430, rot=3, ima=AZ, leg="cabe aqui", tl=42)
q.imp("i_comer.jpg", t1 + .8, x - 260, y + 360, 330, rot=-3, ima=VM, leg="satisfeito", tl=40)
q.foto("acorda", p(7, "pouco", d=-.2), x + 260, y + 400, 320, rot=4)
q.cam(t1, 3, 1, 1.02, d=.5, dy=-60, rot=.4); q.cam(p(7, "pouco", d=-.2), 3, 1, 1.03, d=.8, dy=90, rot=-.4)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "a fome da *IA*", tam=210)
q.salvar(cta=p(8, "segue", d=-.1))
