# Padrão 01 FIO CONTÍNUO: comprar PC sem golpe. Rode da raiz:
#   python 04-Projetos/05-12-2026_pc-sem-golpe/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
D = 1.2  # câmeras mais lentas (pedido do dono: transições suaves)

# 0 gancho: RTX 4090 de 220 dólares com chip de plástico
x, y = q.cel(0, 0); t = 0
q.txt("comprar PC *sem golpe*", 0, x, y - 575, tam=84)
q.recorte("p_plastico_h.jpg", .35, x, y - 265, 880, rot=-1.2); i_plast = q.u
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.35, E + "hit.wav", .12, dur=.5)
q.num(220, p(0, "220", d=-.2), x - 230, y - 10, pre="US$ ", tam=130, cor=R, d=.3)
q.car("PLÁSTICO", p(0, "plástico", d=-.1), x + 260, y + 120, tam=66, rot=-8)
q.gif("148_susto_menino_e_aranha_gigante", p(0, "abriram", d=-.1), x - 230, y + 420, 320)
q.txt("bora *fugir*\ndessa?", p(0, "bora", d=-.2), x + 250, y + 330, tam=64)
q.tag("Canaltech, 19/06/2026", p(0, "dólares"), x + 200, y + 560, tam=30)
q.cam(0, 0, 0, 1.1, dy=-260, rot=-1.2, d=.01); q.cam(.35, 0, 0, 1.02, dy=-230, rot=.6, d=.45)
q.cam(1.1, 0, 0, 1.08, dy=-150, rot=-.8, d=.45); q.cam(2.0, 0, 0, 1.03, dy=-20, rot=.4, d=.5)
q.som(1.1, E + "whoosh_soft.wav", .1, dur=.5)
q.cam(p(0, "dólares", d=-.3), 0, 0, 1.0, dy=60, rot=.5, d=D)

# 1 GTX 1050: o básico
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a *placa de vídeo*", t + .05, x, y - 560, tam=96)
q.foto("gtx1050", t + .35, x, y - 200, 640, rot=1)
q.txt("GTX 1050\n= o *básico*", p(1, "básico", d=-.25), x - 230, y + 210, tam=72)
q.txt("Valorant · CS\ngráfico *baixo*", p(1, "valorant", d=-.2), x + 250, y + 240, tam=56)
q.tag("NVIDIA · GTX 1050 (2016)", p(1, "dez"), x, y + 560, tam=30)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5, d=D); q.cam(p(1, "básico", d=-.3), 0, 1, 1.0, dy=70, rot=-.5, d=D)

# 2 GTX 1650 e RTX 3060
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*Full HD* e além", t + .05, x, y - 560, tam=100)
q.txt("GTX 1650 = *entrada*", t + .35, x, y - 410, tam=72)
q.txt("do Full HD", p(2, "full", d=-.2), x, y - 320, tam=60)
q.foto("rtx3060", p(2, "trinta", d=-.3), x, y - 60, 760, rot=1.2)
q.num(12, p(2, "12", d=-.2), x - 260, y + 200, suf=" GB", tam=130, cor=B, d=.3)
q.txt("quase *tudo*", p(2, "quase", d=-.2), x + 250, y + 200, tam=80)
q.txt("+ IA", p(2, "inteligência", d=-.1), x + 160, y + 330, tam=80)
q.traco("cerebro", p(2, "inteligência", d=.1), x + 380, y + 400, 170, lw=5)
q.cam(p(2, "aguenta", d=-.1), 0, 2, 1.08, dy=260, rot=-.6, d=.9)
q.tag("NVIDIA · 1650: 4 GB (2019) · 3060: 12 GB (2021)", p(2, "dezesseis"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5, d=D); q.cam(p(2, "trinta", d=-.3), 0, 2, 1.0, dy=70, rot=.5, d=D)

# 3 RTX 4060 + 4070/5070
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("RTX *4060*", t + .05, x, y - 560, tam=104)
q.imp("rtx4060.jpg", t + .35, x, y - 200, 620, rot=-1)
q.txt("gasta\n*menos*", p(3, "menos", d=-.2), x - 300, y + 120, tam=64)
q.txt("DLSS 3:\n*inventa quadros*", p(3, "dlss", d=-.2), x + 230, y + 120, tam=56)
q.txt("4070 · 5070 → *ultra*", p(3, "setenta", d=-.2), x, y + 370, tam=84)
q.tag("NVIDIA · 4060 (2023) · 4070 (2023) · 5070 (2025)", p(3, "quarenta"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5, d=D); q.cam(p(3, "dlss", d=-.3), 1, 2, 1.0, dy=70, rot=-.5, d=D)

# 4 Ferrari com pneu de bicicleta: CPU, RAM, SSD (rajada)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o *resto* importa", t + .05, x, y - 560, tam=100)
q.foto("ferrari", p(4, "ferrari", d=-.3), x - 190, y - 250, 520, rot=-1.5); i_ferr = q.u
q.foto("pneu_bike", p(4, "pneu", d=-.2), x + 330, y - 250, 260, rot=3)
q.txt("CPU\n*recente*", p(4, "processador", d=-.1), x - 330, y + 90, tam=62)
q.num(16, p(4, "16", d=-.15), x, y + 80, suf=" GB", tam=110, cor=B, d=.25)
q.txt("*SSD*", p(4, "ssd", d=-.1), x + 330, y + 100, tam=90)
q.foto("ram", p(4, "ram", d=-.1), x - 230, y + 400, 320, rot=-2)
q.gif("187_rindo_gato_apontando_e_rindo", p(4, "bicicleta", d=.1), x + 260, y + 400, 300)
q.som(p(4, "processador"), E + "tick.wav", .1, dur=.4)
q.tag("dica geral: requisitos de jogos atuais", p(4, "ram"), x, y + 565, tam=28)
q.cam(t, 1, 1, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(4, "processador", d=-.3), 1, 1, 1.0, dy=80, rot=.5, d=D)

# 5 fonte genérica + TGP do notebook
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("fonte e *notebook*", t + .05, x, y - 560, tam=100)
q.foto("fonte", t + .35, x - 280, y - 280, 360, rot=-2)
q.txt("genérica\nentrega *menos*", p(5, "promete", d=-.3), x + 230, y - 330, tam=60)
q.recorte("p_tgp_h.jpg", p(5, "notebook", d=-.3), x, y + 20, 860, rot=1); i_tgp = q.u
q.num(40, p(5, "40%", d=-.2), x - 230, y + 430, suf="% menos", tam=96, cor=R, d=.3)
q.car("OLHE O TGP", p(5, "tgp", d=-.05), x + 300, y + 430, tam=46, rot=-8)
q.tag("Canaltech (80 Plus) · Canaltech, 22/11/2026", p(5, "genérica"), x, y + 565, tam=28)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5, d=D); q.cam(p(5, "notebook", d=-.3), 1, 0, 1.0, dy=90, rot=-.5, d=D)

# 6 usado vale a pena? R$ 1.600 a 2.200; sem teste é rifa
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("usado *vale*?", t + .05, x, y - 560, tam=104)
q.txt("RTX 3060 usada", p(6, "trinta", d=-.3), x, y - 380, tam=64)
q.txt("R$ 1.600\na *R$ 2.200*", p(6, "1600", d=-.2), x, y - 250, tam=100); i_preco = q.u
q.traco("cifrao", p(6, "reais", d=-.1), x - 380, y - 140, 170, lw=5)
q.cam(p(6, "sai", d=-.1), 2, 0, 1.1, dy=-230, rot=.6, d=.7)
q.car("OLX", p(6, "olx", d=-.1), x + 380, y - 120, tam=60, rot=8)
q.cam(p(6, "olx", d=0), 2, 0, 1.0, dy=-60, rot=-.4, d=.8)
q.txt("vale, se der\npra *testar*", p(6, "testar", d=-.3), x - 220, y + 200, tam=60)
q.car("SEM TESTE = RIFA", p(6, "rifa", d=-.1), x + 170, y + 410, tam=44, rot=-7)
q.som(p(6, "rifa"), E + "hit.wav", .13, dur=.5)
q.tag("anúncios na OLX, dez/2026 (não é venda fechada)", p(6, "olx"), x, y + 565, tam=28)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(6, "vale", 2, d=-.3), 2, 0, 1.0, dy=80, rot=.5, d=D)

# 7 golpe 1: mineração
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("golpe 1: *mineração*", t + .05, x, y - 560, tam=96)
q.recorte("p_mineracao_h.jpg", t + .35, x, y - 330, 880, rot=-1); i_min = q.u
q.imp("mineracao.jpg", p(7, "ligada", d=-.2), x - 250, y + 160, 460, rot=1.5)
q.txt("dia e *noite*", p(7, "noite", d=-.2), x + 260, y + 30, tam=60)
q.txt("poeira +\nchip *amarelado*", p(7, "amarelado", d=-.4), x + 260, y + 150, tam=52)
q.gif("153_dor_senhor_sorriso_de_dor", p(7, "fabricante", d=-.2), x + 270, y + 440, 260, base="a placa")
q.tag("Hardware.com.br, 03/07/2022", p(7, "mineração"), x - 200, y + 565, tam=28)
q.cam(t, 2, 1, 1.0, dy=-90, rot=.5, d=D); q.cam(p(7, "ligada", d=-.3), 2, 1, 1.0, dy=80, rot=-.5, d=D)

# 8 golpe 2: BIOS adulterada, GPU-Z revela o chip real
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("golpe 2: *placa falsa*", t + .05, x, y - 560, tam=84)
q.imp("placa_nua.jpg", t + .35, x, y - 230, 600, rot=1)
q.txt("BIOS\n*adulterada*", p(8, "bios", d=-.2), x - 280, y + 110, tam=62)
q.txt("Windows diz:\n*GTX 1050*", p(8, "windows", d=-.2), x + 250, y + 110, tam=58)
q.txt("GPU-Z revela o\nchip *real*", p(8, "gpu-z", d=-.2), x - 80, y + 350, tam=60); i_gpuz = q.u
q.car("FALSA", p(8, "real", d=0), x + 360, y + 400, tam=56, rot=-10)
q.som(p(8, "adulterada"), E + "glitch.wav", .12, dur=.6)
q.tag("fóruns TechPowerUp e Tom's Hardware", p(8, "antiga"), x, y + 565, tam=28)
q.cam(t, 2, 2, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(8, "windows", d=-.3), 2, 2, 1.0, dy=80, rot=.5, d=D)

# 9 golpe 3: Pix adiantado, fora da OLX
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("golpe 3: *Pix antes*", t + .05, x, y - 560, tam=96)
q.recorte("p_olx_h.jpg", t + .35, x, y - 330, 900, rot=1); i_olx = q.u
q.conversa("Vendedor", [("ele", "Faz o Pix antes?", p(9, "pix", d=-.2)),
                        ("ele", "Chama no zap, fora da OLX", p(9, "fora", d=-.4)),
                        ("eu", "Tô fora!", p(9, "corre", d=-.1))], p(9, "pix", d=-.6), x - 140, y + 200, 540)
q.gif("066_robo_filme_robo_correndo", p(9, "corre", d=0), x + 340, y + 330, 260)
q.tag("Olhar Digital, 30/11/2021 · Tecnoblog", p(9, "comprovante"), x, y + 565, tam=28)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5, d=D); q.cam(p(9, "comprovante", d=-.3), 3, 2, 1.0, dy=80, rot=-.5, d=D)

# 10 resumindo: checklist (rajada)
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("*resumindo*", t + .05, x, y - 560, tam=104)
q.txt("1. teste *ao vivo*", p(10, "teste", d=-.15), x, y - 370, tam=70)
q.txt("2. FurMark *15 min*", p(10, "furmark", d=-.15), x, y - 210, tam=70); i_fur = q.u
q.txt("3. *nota fiscal*", p(10, "nota", d=-.15), x, y - 50, tam=70)
q.txt("4. pague *na plataforma*", p(10, "pague", d=-.15), x, y + 110, tam=66); i_plat = q.u
q.car("SEM GOLPE", p(10, "plataforma", d=.15), x, y + 380, tam=80, rot=-6)
q.som(p(10, "plataforma", d=.15), E + "impact.wav", .12, dur=.8)
q.tag("Buscapé · Canaltech (teste de 15 a 30 min)", p(10, "furmark"), x, y + 565, tam=28)
q.cam(t, 3, 1, 1.0, dy=-90, rot=-.4, d=D); q.cam(p(10, "nota", d=-.3), 3, 1, 1.0, dy=60, rot=.4, d=D)

# 11 já caiu? -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("já caiu em\n*algum*?", t + .05, x, y - 545, tam=96)
q.foto("notebook_gamer", t + .35, x, y - 110, 460, rot=-1.5)
q.txt("conta aqui\n*embaixo*", p(11, "conta", d=-.2), x, y + 300, tam=64)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5, d=D)

# ritmo: empurrões lentos nos trechos longos
for c, r, cc, dy in ((5, 1, 0, 200), (6, 2, 0, -40), (7, 2, 1, 220), (9, 3, 2, 220)):
    q.cam(q.ini[c] + q.r["cenas"][c]["duracao"] * .78, r, cc, 1.06, dy=dy, rot=-.4, d=1.1)

# trechos parados apontados pelo aviso: empurrão lento + item
x, y = q.cel(1, 2)
q.cam(p(3, "setenta", d=-.5), 1, 2, 1.06, dy=230, rot=.3, d=1.2)
q.txt("8 GB", q.ini[3] + 1.3, x + 330, y - 330, tam=60, cor=B)
x, y = q.cel(2, 1)
q.cam(q.ini[7] + 1.2, 2, 1, 1.06, dy=-200, rot=-.3, d=1.1)
q.cam(p(8, "gpu-z", d=-.4), 2, 2, 1.06, dy=250, rot=-.3, d=1.2)
q.traco("relogio", q.ini[7] + 1.5, x + 330, y - 120, 150, lw=5)

# ligações extras na revelação
q.ligar(i_plast, i_gpuz); q.ligar(i_min, i_fur); q.ligar(i_olx, i_plat); q.ligar(i_tgp, i_preco)
q.revela(p(11, "embaixo", d=.25), "PC *sem golpe*", tam=200)
q.som(p(11, "embaixo", d=.25), E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(12, "segue", d=-.1))
