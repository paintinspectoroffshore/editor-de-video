# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ganhar-dinheiro-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ = "#d9321f", "#1f4fc4"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("quer dinheiro?\n*NÃO VENDA IA*", -2, x, y - 560, tam=108)
q.imp("i_carroca.jpg", -1, x - 20, y - 15, 700, rot=-2, ima=VM, leg="vendedor de IA, versão 1.0", tl=38)
q.imp("i_cofre.jpg", -1, x + 250, y + 415, 380, rot=3)
q.car("PRIMEIRA REGRA", p(0, "Primeira", d=-.1), x - 215, y + 360, tam=50, rot=-5)
q.txt("*não venda*", p(0, "não", d=-.1), x - 250, y + 455, tam=80, vel=30)
q.cam(0, 0, 0, 1.06, dy=-110, rot=-.8); q.cam(p(0, "Primeira", d=-.3), 0, 0, 1.0, d=1.0, dy=10, rot=.4)

# 1 pizzaria
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("dono de *pizzaria*", t + .02, x, y - 560, tam=104, vel=34)
q.imp("i_pizzaiolo.jpg", t + .25, x - 230, y - 120, 450, rot=-2, ima=VM, leg="acordou assim", tl=38)
q.foto("pizza2", t + .4, x + 300, y - 210, 340, rot=8)
q.gif("196_confuso_homem_sem_entender", p(1, "agente", d=-.2), x + 310, y + 170, 360, base="agente multimodal?")
q.conversa("Grupo da pizzaria", [("eu", "quem faltou hoje?", p(1, "quem", d=-.1)), ("ele", "o forno", p(1, "hoje", d=.35))], t + .8, x - 200, y + 400, 560)
q.cam(t - .1, 0, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(1, "Ele", d=-.5), 0, 1, 1.02, d=.8, dy=70, rot=-.4)

# 2a 95%
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*95%* sem ganho\nrelevante", t + .02, x, y - 560, tam=96, vel=40)
q.imp("p_tb.jpg", t + .3, x - 190, y + 70, 600, rot=-1.5, ima=AZ)
q.num(95, p(2, "95", d=-.1), x + 320, y - 220, suf="%", tam=140, cor=R, d=.4)
q.imp("i_cadeira.jpg", p(2, "projetos", d=-.2), x + 330, y + 240, 350, rot=3, leg="plateia do retorno", tl=34)
q.tag("iniciativa NANDA, do MIT, 2025 · via Tecnoblog", p(2, "relevante", d=-.4), x, y + 560, tam=30)
q.cam(t - .1, 0, 2, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(2, "projetos", d=0), 0, 2, 1.02, d=.8, dy=60, rot=.4)
# 2b amostra pequena, brinquedo caro
x, y = q.cel(1, 2); t1 = p(2, "amostra", d=-.35)
q.txt("ferramenta sem\n*problema*", t1 + .05, x, y - 560, tam=96, vel=40)
q.imp("i_brinq.jpg", t1 + .3, x + 160, y - 100, 560, rot=2, ima=VM)
q.foto("ferramentas", t1 + .45, x - 340, y - 100, 280, rot=-8)
q.add("cartao", t1 + .6, x - 190, y + 330, w=560, pad=26, tam=40, titulo="amostra pequena", ct=B, rot=-2, linhas=["52 entrevistas", "153 respostas", "300+ iniciativas"])
q.car("BRINQUEDO CARO", p(2, "brinquedo", d=-.1), x + 290, y + 270, tam=42, rot=-5)
q.tag("método segundo a Campus Technology", p(2, "recado"), x, y + 530, tam=30)
q.cam(t1, 1, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(2, "ferramenta", d=-.2), 1, 2, 1.02, d=.8, dy=50, rot=-.4)

# 3a verba x retorno
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("pra onde foi\na *verba*?", t + .02, x, y - 560, tam=96, vel=40)
q.imp("i_graf.jpg", t + .25, x - 270, y - 75, 380, rot=-2, ima=VM, leg="vendas e marketing", tl=36)
q.imp("i_palco.jpg", t + .45, x + 260, y - 90, 460, rot=2, leg="o evento", tl=36)
q.txt("*+ de 50%* da verba", p(3, "metade", d=-.2), x, y + 180, tam=70, vel=34)
q.imp("i_maq.jpg", p(3, "maior", d=-.2), x - 250, y + 392, 330, rot=-2, leg="área administrativa", tl=36)
q.txt("*maior retorno*", p(3, "retorno", d=-.1), x + 270, y + 340, tam=68, cor=B, vel=34)
q.tag("MIT NANDA, via Tecnoblog", p(3, "administrativa", d=-.2), x + 260, y + 500, tam=30)
q.cam(t - .1, 1, 1, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(3, "maior", d=-.4), 1, 1, 1.02, d=.8, dy=70, rot=.4)
# 3b boleto
x, y = q.cel(1, 0); t1 = p(3, "Tipo", d=-.35)
q.txt("ninguém faz Reel\nsobre *BOLETO*", t1 + .05, x, y - 560, tam=96, vel=44)
q.imp("i_papeis.jpg", t1 + .25, x - 170, y - 85, 580, rot=-2, ima=AZ, leg="boleto, nota, planilha", tl=38)
q.imp("i_caixas.jpg", t1 + .45, x + 340, y + 80, 320, rot=3, leg="o arquivo", tl=36)
q.conversa("Influencer", [("eu", "faz um Reel de boleto?", p(3, "Reel", d=-.2)), ("ele", "visualizou e saiu", p(3, "boleto", n=2, d=.2))], p(3, "Ninguém", d=-.3), x - 220, y + 380, 560)
q.car("TEM ESPAÇO", p(3, "espaço", d=-.2), x + 270, y + 490, tam=58, rot=-5)
q.cam(t1, 1, 0, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(3, "Ninguém", d=-.2), 1, 0, 1.02, d=.8, dy=60, rot=-.4)

# 4a passo 1
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("*1* tarefa repetida", t + .02, x, y - 560, tam=104, vel=44)
q.imp("i_barb.jpg", t + .25, x - 200, y - 160, 460, rot=-2, ima=VM, leg="um ramo que você conhece", tl=36)
q.foto("lupa", t + .4, x + 290, y - 140, 380, rot=6)
q.add("cartao", t + .6, x, y + 320, w=800, pad=30, tam=46, titulo="exemplo: barbearia", ct=B, rot=-1.5, linhas=["confirmar horário", "cobrar quem sumiu", "lançar o caixa do dia"])
q.tag("os passos são sugestão nossa", t + 1, x, y + 530, tam=30)
q.cam(t - .1, 2, 0, 1.02, d=.6, dy=-50, rot=-.4); q.cam(p(4, "tarefa", d=-.3), 2, 0, 1.02, d=.8, dy=60, rot=.4)
# 4b passo 2
x, y = q.cel(2, 1); t1 = p(4, "dois", d=-.5)
q.txt("*2* mede as horas", t1 + .05, x, y - 560, tam=108, vel=44)
q.imp("i_rel.jpg", t1 + .25, x - 250, y - 130, 410, rot=-2, ima=AZ, leg="comendo seu mês", tl=38)
q.txt("30 min por dia", t1 + .5, x + 260, y - 320, tam=60, vel=44)
q.txt("x 22 dias", t1 + .7, x + 260, y - 220, tam=60, vel=44)
q.num(11, p(4, "horas", d=-.1), x + 260, y - 70, suf=" h/mês", tam=96, cor=R, d=.3)
q.tag("conta ilustrativa", p(4, "horas", d=.2), x + 260, y + 80, tam=30)
q.imp("i_mesa.jpg", t1 + .45, x + 90, y + 380, 460, rot=2, leg="a tarefa jantando suas horas", tl=34)
q.cam(t1, 2, 1, 1.02, d=.6, dy=-50, rot=.4); q.cam(p(4, "come", d=-.2), 2, 1, 1.02, d=.7, dy=60, rot=-.4)

# 5 passo 3
x, y = q.cel(2, 2); t = q.ini[5]
q.txt("*3* a peça mais\nsimples", t + .02, x, y - 560, tam=100, vel=44)
q.foto("chave", t + .25, x - 340, y - 90, 170, rot=-10)
q.gif("073_robo_comedia_robo_no_sofa", t + .45, x + 150, y - 90, 460, base="robô dispensado")
for k, (s, cor) in enumerate([("1º um formulário", G), ("2º uma planilha", G), ("3º aí sim, um robô", R)]):
    q.txt(s, t + .6 + k * .3, x - 60, y + 235 + k * 95, tam=66, cor=cor, vel=50)
q.car("CLIENTE GRATO", p(5, "agradece", d=-.1), x + 230, y + 130, tam=52, rot=-8)
q.tag("sugestão nossa", t + 1, x + 330, y + 545, tam=30)
q.cam(t - .1, 2, 2, 1.02, d=.6, dy=-50, rot=-.4); q.cam(p(5, "vezes", d=-.3), 2, 2, 1.02, d=.8, dy=60, rot=.4)

# 6 passo 4
x, y = q.cel(3, 2); t = q.ini[6]
q.txt("*4* cobra os dois", t + .02, x, y - 560, tam=108, vel=44)
q.imp("i_caixa.jpg", t + .25, x - 260, y - 190, 470, rot=-2, ima=VM, leg="implantação", tl=40)
q.imp("i_porco.jpg", p(6, "mensalidade", d=-.3), x + 270, y - 190, 470, rot=2, ima=AZ, leg="mensalidade", tl=40)
q.imp("i_chip.jpg", t + .5, x - 260, y + 320, 470, rot=-3, leg="sexta, 17h58", tl=40)
q.gif("138_medo_ator_desesperado_no_escritorio", p(6, "sistema", d=-.2), x + 270, y + 310, 420, base="sextou")
q.cam(t - .1, 3, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(6, "sistema", d=-.3), 3, 2, 1.02, d=.8, dy=60, rot=-.4)

# 7 Sebrae
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("*clientela* existe", t + .02, x, y - 560, tam=104, vel=40)
q.imp("p_as.jpg", t + .25, x, y - 225, 780, rot=-1, ima=AZ, leg="Agência Sebrae, 17/08/2026", tl=34)
q.num(52, p(7, "52", d=-.1), x - 290, y + 70, suf="%", tam=170, cor=R, d=.4)
q.txt("dos donos de\npequenos negócios", p(7, "donos", d=-.1), x + 190, y + 20, tam=60, vel=40)
q.imp("p_as2.jpg", t + .5, x, y + 370, 860, rot=1)
q.tag("7.182 entrevistados · 24/03 a 08/05/2026", p(7, "Sebrae", d=-.2), x, y + 570, tam=30)
q.cam(t - .1, 3, 1, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(7, "Sebrae", d=-.3), 3, 1, 1.04, d=.9, dy=70, rot=.4)

# 8 rico?
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("vai ficar *rico?*", t + .02, x, y - 560, tam=110, vel=40)
q.imp("i_bola.jpg", t + .2, x - 60, y - 170, 600, rot=-2, ima=VM, leg="consultando o faturamento", tl=38)
q.car("NÃO PROMETO", p(8, "prometo", d=-.1), x + 260, y + 105, tam=58, rot=-5)
q.imp("i_carro.jpg", t + .4, x - 260, y + 360, 450, rot=-3, leg="o carro do guru", tl=36)
q.gif("191_rindo_vilao_gargalhando", p(8, "Quem", d=-.1), x + 290, y + 340, 380, base="compre meu curso")
q.cam(t - .1, 3, 0, 1.02, d=.5, dy=-60, rot=.4); q.cam(p(8, "Quem", d=-.3), 3, 0, 1.02, d=.7, dy=60, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "venda a *solução*", tam=230)
q.salvar(cta=p(9, "segue", d=-.1))
