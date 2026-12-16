# Padrão 01 FIO CONTÍNUO: PS5 usado sem golpe. Rode da raiz:
#   python 04-Projetos/05-12-2026_ps5-usado/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
D = 1.2  # câmeras lentas (transições suaves)

# 0 gancho: comprou PS5, recebeu fubá
x, y = q.cel(0, 0); t = 0
q.txt("PS5 usado *sem golpe*", 0, x, y - 575, tam=86)
q.recorte("p_fuba_h.jpg", .35, x, y - 235, 860, rot=-1.2); i_fuba = q.u
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.35, E + "hit.wav", .12, dur=.5)
q.car("FUBÁ", p(0, "fubá", d=-.05), x - 230, y + 110, tam=96, rot=-8)
q.gif("149_susto_policial_e_esqueletos", p(0, "fubá", d=.2), x + 320, y + 120, 300)
q.txt("*5 testes*\naté o fim", p(0, "cinco", d=-.25), x - 150, y + 380, tam=72)
q.traco("seta", p(0, "fim", d=0), x + 280, y + 400, 160, lw=5)
q.tag("TecMundo, 08/01/2026", p(0, "brasileiro"), x + 250, y + 555, tam=30)
q.cam(0, 0, 0, 1.1, dy=-260, rot=-1.2, d=.01); q.cam(.35, 0, 0, 1.02, dy=-230, rot=.6, d=.45)
q.cam(1.1, 0, 0, 1.08, dy=-120, rot=-.8, d=.45); q.cam(2.0, 0, 0, 1.03, dy=-20, rot=.4, d=.5)
q.som(1.1, E + "whoosh_soft.wav", .1, dur=.5)
q.cam(p(0, "cinco", d=-.3), 0, 0, 1.0, dy=60, rot=.5, d=D)

# 1 PS5 original (gordão): 825 GB, leitor ou Digital
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("os *modelos*", t + .05, x, y - 530, tam=88)
q.foto("ps5_fat", t + .35, x - 230, y - 80, 340, rot=-1)
q.txt("o *gordão*", p(1, "gordão", d=-.2), x + 260, y - 320, tam=76)
q.num(825, p(1, "825", d=-.1), x + 260, y - 120, suf=" GB", tam=120, cor=B, d=.3)
q.txt("com leitor\nou *Digital*", p(1, "leitor", d=-.2), x + 250, y + 150, tam=64)
q.txt("original · 2020", p(1, "original", d=-.1), x - 230, y + 290, tam=54)
q.tag("Sony · PS5 original (2020)", p(1, "modelos"), x, y + 555, tam=30)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5, d=D); q.cam(p(1, "leitor", d=-.3), 0, 1, 1.0, dy=70, rot=-.5, d=D)

# 2 Slim: 1 TB, leitor destacável R$ 699,90
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("PS5 *Slim*", t + .05, x, y - 530, tam=88)
q.traco("chip", t + .35, x - 260, y - 300, 220, lw=6)
q.num(1, p(2, "tera", d=-.4), x + 200, y - 300, suf=" TB", tam=130, cor=B, d=.3)
q.recorte("p_leitor_h.jpg", p(2, "destacável", d=-.3), x, y + 110, 860, rot=-1); i_leit = q.u
q.txt("leitor à parte:\n*R$ 699,90*", p(2, "parte", d=-.3), x - 120, y + 390, tam=64)
q.traco("cifrao", p(2, "reais", d=0), x + 360, y + 400, 150, lw=5)
q.tag("Hardware.com.br, 18/01/2024 · Canaltech, 03/04/2024", p(2, "slim"), x, y + 555, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5, d=D); q.cam(p(2, "destacável", d=-.3), 0, 2, 1.0, dy=70, rot=.5, d=D)

# 3 Pro: 2 TB, sem leitor, R$ 7.499,90
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("PS5 *Pro*", t + .05, x, y - 530, tam=88)
q.imp("ps5_pro.jpg", t + .35, x - 260, y - 120, 340, rot=-1)
q.num(2, p(3, "tera", d=-.4), x + 250, y - 330, suf=" TB", tam=130, cor=B, d=.3)
q.txt("mais *bonito*", p(3, "bonito", d=-.3), x + 250, y - 110, tam=64)
q.txt("*sem* leitor", p(3, "sem", d=-.1), x + 250, y + 40, tam=64)
q.txt("novo: *R$ 7.499,90*", p(3, "novo", d=-.15), x, y + 390, tam=80); i_pro = q.u
q.tag("Olhar Digital, 27/03/2026 (preço sugerido)", p(3, "pro"), x, y + 555, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5, d=D); q.cam(p(3, "bonito", d=-.3), 1, 2, 1.0, dy=70, rot=-.5, d=D)

# 4 efeito GTA 6: saiu 19/11, KaBuM 6x
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o efeito *GTA 6*", t + .05, x, y - 530, tam=88)
q.recorte("p_gta_h.jpg", t + .35, x, y - 170, 700, rot=1); i_gta = q.u
q.txt("saiu *19/11*\nsó pra console", p(4, "novembro", d=-.5), x - 230, y + 200, tam=64)
q.traco("calendario", p(4, "novembro", d=-.2), x + 330, y + 190, 170, lw=5)
q.num(6, p(4, "vezes", d=-.45), x - 200, y + 420, suf="x mais", tam=110, cor=R, d=.3)
q.txt("vendas de\nconsoles", p(4, "mais", d=0), x + 260, y + 420, tam=52)
q.som(p(4, "vezes", d=-.4), E + "hit.wav", .12, dur=.5)
q.tag("Olhar Digital, 05/12/2026 · Hardware.com.br, 24/11/2026", p(4, "gta"), x, y + 555, tam=28)
q.cam(t, 1, 1, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(4, "console", d=-.3), 1, 1, 1.0, dy=80, rot=.5, d=D)

# 5 PS5 a R$ 350 = isca
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("promoção ou *isca*?", t + .05, x, y - 530, tam=88)
q.recorte("p_isca_h.jpg", t + .35, x, y - 240, 880, rot=-1); i_isca = q.u
q.num(350, p(5, "reais", d=-.5), x - 240, y + 140, pre="R$ ", tam=120, cor=R, d=.3)
q.car("ISCA", p(5, "isca", d=-.05), x - 220, y + 380, tam=80, rot=-8)
q.gif("007_reacao_olhar_desconfiado", p(5, "promoção", d=-.2), x + 290, y + 250, 320)
q.som(p(5, "isca"), E + "hit.wav", .13, dur=.5)
q.tag("Hardware.com.br, 24/11/2026", p(5, "golpista"), x, y + 555, tam=30)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5, d=D); q.cam(p(5, "promoção", d=-.4), 1, 0, 1.0, dy=90, rot=-.5, d=D)

# 6 teste 1: etiqueta embaixo (CFI + série = caixa = nota)
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("teste 1: *etiqueta*", t + .05, x, y - 530, tam=88)
q.foto("ps5_digital", t + .35, x - 270, y - 160, 330, rot=-1.5)
q.txt("modelo\n*CFI-*xxxx", p(6, "modelo", d=-.2), x + 260, y - 300, tam=70); i_cfi = q.u
q.txt("nº de *série*", p(6, "série", d=-.3), x + 260, y - 110, tam=64)
q.txt("etiqueta = caixa\n= *nota fiscal*", p(6, "bater", d=-.2), x + 200, y + 150, tam=64)
q.car("TEM QUE BATER", p(6, "nota", d=0), x + 120, y + 410, tam=56, rot=-6)
q.som(p(6, "nota"), E + "tick.wav", .12, dur=.4)
q.tag("PlayStation Brasil (suporte)", p(6, "etiqueta"), x, y + 555, tam=30)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(6, "série", d=-.3), 2, 0, 1.0, dy=80, rot=.5, d=D)

# 7 teste 2: 15 minutos de jogo pesado
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("teste 2: *15 minutos*", t + .05, x, y - 530, tam=88)
q.traco("relogio", t + .35, x - 300, y - 300, 220, lw=6)
q.txt("jogo *pesado*", p(7, "pesado", d=-.2), x + 230, y - 330, tam=70)
q.foto("turbina", p(7, "turbina", d=-.4), x - 200, y + 70, 460, rot=-2)
q.txt("barulho de\n*turbina*?", p(7, "barulho", d=-.1), x + 270, y + 40, tam=62)
q.txt("desligou\n*sozinho*?", p(7, "desligou", d=-.1), x + 260, y + 260, tam=62)
q.gif("134_medo_cachorro_no_escuro", p(7, "desligou", d=.2), x - 230, y + 420, 280)
q.car("TCHAU", p(7, "tchau", d=-.05), x + 280, y + 440, tam=66, rot=-8)
q.tag("Canaltech, 12/10/2025", p(7, "minutos"), x, y + 555, tam=30)
q.cam(t, 2, 1, 1.0, dy=-90, rot=.5, d=D); q.cam(p(7, "barulho", d=-.3), 2, 1, 1.0, dy=80, rot=-.5, d=D)

# 8 teste 3: controle com drift
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("teste 3: *controle*", t + .05, x, y - 530, tam=88)
q.foto("dualsense", t + .35, x, y - 210, 640, rot=1); i_ctrl = q.u
q.txt("boneco anda\n*sozinho*?", p(8, "boneco", d=-.1), x - 230, y + 230, tam=66)
q.car("DRIFT", p(8, "drift", d=-.05), x + 270, y + 230, tam=84, rot=-9)
q.som(p(8, "drift"), E + "glitch.wav", .12, dur=.6)
q.txt("analógico · gatilhos · vibração", p(8, "controle", d=.4), x, y + 430, tam=48)
q.tag("Canaltech, 12/10/2025", p(8, "controle"), x, y + 555, tam=30)
q.cam(t, 2, 2, 1.0, dy=-90, rot=-.5, d=D); q.cam(p(8, "boneco", d=-.3), 2, 2, 1.0, dy=80, rot=.5, d=D)

# 9 teste 4: sua conta + PS Store; banido não entra
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("teste 4: *PS Store*", t + .05, x, y - 530, tam=88)
q.traco("pessoa", t + .35, x - 280, y - 280, 220, lw=6)
q.txt("entre na\n*sua* conta", p(9, "conta", d=-.3), x + 230, y - 300, tam=70)
q.txt("abra a\n*PS Store*", p(9, "abra", d=-.1), x + 230, y - 60, tam=70); i_store = q.u
q.conversa("PS5", [("ele", "Não foi possível conectar", p(9, "banido", d=-.5))], p(9, "banido", d=-.9), x - 150, y + 230, 560)
q.car("BANIDO NÃO ENTRA", p(9, "entra", d=-.05), x + 100, y + 440, tam=52, rot=-6)
q.som(p(9, "entra"), E + "hit.wav", .12, dur=.5)
q.tag("Canaltech, 12/10/2025", p(9, "conta"), x, y + 555, tam=30)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5, d=D); q.cam(p(9, "abra", d=-.3), 3, 2, 1.0, dy=80, rot=-.5, d=D)

# 10 teste 5: só na plataforma; link falso anuncios-olx.site
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("teste 5: *plataforma*", t + .05, x, y - 530, tam=88)
q.recorte("p_olx_h.jpg", t + .35, x, y - 250, 880, rot=1); i_olx = q.u
q.conversa("Vendedor", [("ele", "Paga nesse link: anuncios-olx.site", p(10, "link", d=-.3)),
                        ("eu", "Golpe!", p(10, "golpe", d=-.1))], p(10, "link", d=-.7), x - 140, y + 220, 560)
q.gif("011_reacao_dedo_negando_neon", p(10, "golpe", d=.1), x + 340, y + 260, 260)
q.txt("oficial: *olx.com.br*", p(10, "golpe", d=.4), x, y + 450, tam=60)
q.tag("Hardware.com.br, 20/10/2026", p(10, "plataforma"), x, y + 555, tam=30)
q.cam(t, 3, 1, 1.0, dy=-90, rot=-.4, d=D); q.cam(p(10, "whatsapp", d=-.3), 3, 1, 1.0, dy=60, rot=.4, d=D)

# 11 e o fubá? abra a caixa antes de pagar -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("e o *fubá*?", t + .05, x, y - 530, tam=88)
q.txt("abra a caixa\n*antes de pagar*", p(11, "abra", d=-.2), x, y - 340, tam=74); i_fim = q.u
q.foto("fuba", p(11, "vendedor", d=-.2), x - 250, y + 30, 360, rot=-1.5)
q.txt("(ou vira\n*polenta*)", p(11, "pagar", d=0), x - 250, y + 300, tam=52)
q.txt("5 testes ✓\n= PS5 *seu*", p(11, "testes", d=-.2), x + 250, y, tam=66)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5, d=D)

q.cam(p(11, "fez", d=0), 3, 0, 1.06, dy=120, rot=-.4, d=1.2)
q.som(p(11, "testes"), E + "tick.wav", .1, dur=.4)

# ritmo.py: gancho com mais energia + trechos mortos 8–10 s e 14–16 s
q.cam(1.55, 0, 0, 1.13, dy=-170, rot=1.0, d=.35); q.cam(2.45, 0, 0, 1.06, dy=40, rot=-.8, d=.35)
q.som(2.45, E + "whoosh_soft.wav", .1, dur=.4)
q.cam(.8, 0, 0, 1.14, dy=-280, rot=-1.6, d=.3); q.som(.8, E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(1, "gordão", d=-.1), 0, 1, 1.14, dy=-200, rot=1.2, d=.4)
q.som(p(1, "gordão", d=-.1), E + "pop.wav", .12, dur=.4)
q.cam(p(1, "825", d=0), 0, 1, 1.04, dy=-60, rot=-.6, d=.5)
q.cam(p(1, "giga", d=-.2), 0, 1, 1.08, dy=-150, rot=-.7, d=.8)
q.car("2 VERSÕES", p(1, "digital", d=-.1), q.cel(0, 1)[0] + 280, q.cel(0, 1)[1] + 380, tam=46, rot=-7)
q.cam(p(2, "vendido", d=-.2), 0, 2, 1.08, dy=200, rot=.7, d=.8)
q.car("À PARTE", p(2, "700", d=-.1), q.cel(0, 2)[0] + 330, q.cel(0, 2)[1] + 260, tam=46, rot=8)
q.som(p(2, "700", d=-.1), E + "tick.wav", .1, dur=.4)

# ligações extras na revelação
q.ligar(i_fuba, i_fim); q.ligar(i_isca, i_olx); q.ligar(i_gta, i_isca); q.ligar(i_cfi, i_store)
q.revela(p(11, "seu", d=.25), "PS5 *sem golpe*", tam=200)
q.som(p(11, "seu", d=.25), E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(12, "segue", d=-.1))
