# Padrão 01 + "Fio contínuo" (mapa mental): um fio grosso passa por todos os itens na ordem em que nascem,
# contornando cada um; no fim o quadro inteiro aparece e o fio acende em vermelho do começo ao fim. Rode da raiz:
#   python 04-Projetos/05-12-2026_meta-muse/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"

# 0 gancho: IA que compra por você + tio do zap
x, y = q.cel(0, 0); t = 0
q.txt("a IA que *compra*\npor você chegou", 0, x, y - 575, tam=84)
q.recorte("p_olhar.jpg", .55, x, y - 200, 640, rot=-1.5, ret=True)
q.som(.55, E + "hit.wav", .12, dur=.5)
q.som(0, E + "boom_grave.wav", .18, dur=.5)
q.foto("carrinho", p(0, "compras", d=-.2), x - 270, y + 330, 300, rot=-3); i_carrinho = q.u
q.txt("e pede\n*permissão*", p(0, "permissão", d=-.2), x, y + 20, tam=56)
q.foto("tio", p(0, "tio", d=-.1), x + 290, y + 330, 220, rot=3)
q.car("NUNCA", p(0, "nunca", d=-.05), x + 300, y + 520, tam=56, rot=-8)
q.cam(0, 0, 0, 1.3, dy=-260, rot=-2, d=.01); q.cam(.5, 0, 0, 1.1, dy=-150, rot=-.8, d=.7)  # gancho: abre perto e recua batendo
q.cam(p(0, "compras", d=-.3), 0, 0, 1.0, dy=40, rot=.4); q.cam(p(0, "permissão", d=-.4), 0, 0, 1.0, dy=90, rot=.8)

# 1 Muse: 3/12, português, grátis, 18+
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o nome: *Muse*", t + .05, x, y - 560, tam=100)
q.recorte("p_meta.jpg", t + .35, x, y - 140, 620, rot=1.5)
q.txt("chegou *3/12*\nem português", p(1, "três", d=-.2), x - 250, y + 250, tam=50)
q.car("GRÁTIS", p(1, "graça", d=-.1), x + 230, y + 250, tam=80, rot=-8); i_gratis = q.u
q.txt("*18+*", p(1, "dezoito", d=-.2), x + 230, y + 420, tam=72)
q.tag("Meta · Olhar Digital, 03/12/2026", p(1, "português"), x, y + 560, tam=28)
q.som(p(1, "graça"), E + "hit.wav", .12, dur=.6)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "três", d=-.3), 0, 1, 1.0, dy=60, rot=-.5)

# 2 como acessar
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("como *acessar*", t + .05, x, y - 560, tam=100)
q.recorte("p_precos.jpg", t + .35, x + 190, y - 150, 540, rot=2)
q.txt("app Android\ne *iPhone*", p(2, "aplicativo", d=-.2), x - 330, y - 330, tam=48)
q.txt("*muse.ai*", p(2, "site", d=-.2), x - 330, y - 120, tam=64)
q.txt("*WhatsApp*", p(2, "whatsapp", d=-.3), x + 200, y + 200, tam=88)
q.balao("Muse, compra\num pastel pra mim", p(2, "whatsapp", d=.3), x - 270, y + 400, tam=40)
q.tag("Tecnoblog · Exame, 03/12/2026", p(2, "site"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "whatsapp", d=-.4), 0, 2, 1.0, dy=60, rot=.5)

# 3 o que faz (zigue-zague: o fio desce pela lista)
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("não responde:\n*ele faz*", t + .05, x, y - 545, tam=84)
q.txt("compara\n*preço*", p(3, "preço", d=-.2), x - 290, y - 290, tam=54)
q.txt("acompanha\n*pedido*", p(3, "pedido", d=-.2), x + 220, y - 230, tam=54)
q.txt("consulta\n*voo*", p(3, "voo", d=-.2), x - 290, y - 50, tam=54)
q.txt("ingresso\nde *cinema*", p(3, "ingresso", d=-.2), x + 220, y + 10, tam=54)
q.txt("manda\n*e-mail*", p(3, "email", d=-.2), x - 290, y + 190, tam=54)
q.recorte("p_exame.jpg", p(3, "email", d=.3), x + 220, y + 330, 420, rot=-2)
q.tag("Olhar Digital · Meta, 03/12/2026 (relato da Meta)", p(3, "preço"), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(3, "voo", d=-.3), 1, 2, 1.0, dy=70, rot=-.5)

# 4 parceiros; Amazon barrou
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*+20* parceiros", t + .05, x, y - 560, tam=100)
q.txt("Magalu", p(4, "magalu", d=-.15), x - 260, y - 360, tam=70)
q.txt("Shopee", p(4, "shopee", d=-.15), x + 250, y - 360, tam=70)
q.txt("Renner", p(4, "renner", d=-.15), x - 260, y - 170, tam=70)
q.txt("Rappi", p(4, "rappi", d=-.15), x + 250, y - 170, tam=70)
q.txt("e a *Amazon*?", p(4, "amazon", d=-.2), x, y + 10, tam=72)
q.gif("055_robo_filme_robos_e_guarda", p(4, "barrou", d=-.2), x - 230, y + 340, 360, base="o robô")
q.car("BARRADO", p(4, "porta", d=-.1), x + 280, y + 330, tam=66, rot=-10)
q.som(p(4, "porta"), E + "hit.wav", .14, dur=.6)
q.tag("Tecnoblog · Canaltech, 03/12/2026 (+20: número da Meta)", p(4, "parceiros"), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "amazon", d=-.3), 1, 1, 1.0, dy=70, rot=.5)

# 5 + 6 Zuckerberg (fala real dublada pelo YouTube)
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o plano do\n*Zuckerberg*", t + .05, x, y - 575, tam=84)
q.foto("zuckerberg", t + .35, x - 360, y - 190, 250, rot=-2)
t6 = q.ini[6]
q.fala("zuck", t6 - .1, x + 130, y + 20, 520, ini=0, dur=10.8, moldura="quadrado", px=0, nome="Mark Zuckerberg", cargo="CEO da Meta",
       fonte="Tiff In Tech · set/2026 · dublado pelo YouTube",
       leg=[(.4, 3.0, "a ideia é dar a todos um agente"), (3.0, 5.6, "que entenda seus objetivos"),
            (5.6, 8.9, "e trabalhe em seu nome 24 horas"), (8.9, 10.8, "por dia, 7 dias por semana")])
q.txt("*24 h*\npor dia", t6 + 7.7, x - 360, y + 220, tam=70)
q.cam(t, 1, 0, 1.0, dy=-100, rot=.5); q.cam(t6 - .3, 1, 0, 1.08, dx=100, dy=40, rot=-.3); q.cam(t6 + 7.4, 1, 0, 1.0, dy=60, rot=.4)

# 7 por dentro: computador na nuvem + fiscal Sentinel
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("por *dentro*", t + .05, x, y - 560, tam=100)
q.txt("1 computador\n*só seu* na nuvem", p(7, "computador", d=-.3), x - 240, y - 380, tam=50)
q.traco("servidor", p(7, "nuvem", d=-.1), x - 240, y - 110, 230, lw=5)
q.foto("seguranca", p(7, "fiscal", d=-.2), x + 270, y - 150, 290, rot=2); i_fiscal = q.u
q.txt("fiscal *Sentinel*", p(7, "sentinel", d=-.1), x + 260, y + 110, tam=50)
q.car("APROVA", p(7, "aprova", d=-.05), x + 260, y + 320, tam=66, rot=-8)
q.txt("não vê *senha*\nnem *cartão*", p(7, "senha", d=-.3), x - 230, y + 230, tam=54)
q.tag("Meta · Exame · Tecnoblog (descrição da Meta)", p(7, "sentinel"), x, y + 560, tam=28)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(7, "sentinel", d=-.3), 2, 0, 1.0, dy=60, rot=.5)

# 8 o cérebro: Muse Spark
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("o cérebro:\n*Muse Spark*", t + .05, x, y - 545, tam=84)
q.recorte("p_spark.jpg", t + .35, x, y - 150, 620, rot=-1.5, ret=True); i_spark = q.u
q.txt("modelo\n*fechado*", p(8, "fechado", d=-.2), x - 300, y + 90, tam=52)
q.txt("empata com\no último GPT", p(8, "empata", d=-.2), x + 230, y + 60, tam=48)
q.num(42, p(8, "42%", d=-.2), x + 230, y + 220, pre="−", suf="%", tam=130, cor=B, d=.3)
q.txt("mais barato\npor tarefa", p(8, "barato", d=-.1), x + 230, y + 390, tam=44, cor=B)
q.traco("cerebro", p(8, "cérebro"), x - 300, y + 360, 220, lw=5)
q.tag("Artificial Analysis, set/2026 · Olhar Digital", p(8, "ranking"), x, y + 560, tam=26)
q.som(p(8, "42%"), E + "impact.wav", .12, dur=.8)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(8, "empata", d=-.3), 2, 1, 1.0, dy=60, rot=-.5)

# 9 o teste: frete errado e show adiado
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("mas no *teste*...", t + .05, x, y - 560, tam=100)
q.recorte("p_teste.jpg", t + .35, x - 190, y - 180, 500, rot=-2)
q.txt("errou o\n*frete*", p(9, "frete", d=-.2), x + 290, y - 280, tam=62); i_frete = q.u
q.gif("204_confuso_confusao_visivel", p(9, "frete", d=.2), x + 290, y + 50, 300)
q.txt("show adiado\npara *2027*", p(9, "show", d=-.2), x - 220, y + 210, tam=56)
q.car("ADIADO", p(9, "2027", d=-.1), x + 260, y + 380, tam=66, rot=-9)
q.tag("Canaltech, teste de 03/12/2026", p(9, "canaltech"), x, y + 560, tam=28)
q.som(p(9, "2027"), E + "hit.wav", .12, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(9, "show", d=-.3), 2, 2, 1.0, dy=60, rot=.5)

# 10 privacidade: conversas treinam a IA
x, y = q.cel(3, 2); t = q.ini[10]
q.txt("*atenção*", t + .05, x, y - 560, tam=110)
q.recorte("p_treino.jpg", t + .35, x, y - 190, 740, rot=1); i_treino = q.u
q.txt("por padrão,\nsuas conversas\n*treinam a IA*", p(10, "padrão", d=-.2), x - 220, y + 120, tam=50)
q.txt("dá pra\n*desligar*", p(10, "desligar", d=-.2), x + 260, y + 150, tam=64)
q.traco("engrenagem", p(10, "configurações", d=-.2), x + 260, y + 420, 170, lw=5)
q.tag("Tecnoblog · Olhar Digital, 03/12/2026", p(10, "padrão"), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(10, "desligar", d=-.4), 3, 2, 1.0, dy=60, rot=-.5)

# 11 quanto custa (respiro: R$ 0 parado)
x, y = q.cel(3, 1); t = q.ini[11]
q.txt("quanto *custa*", t + .05, x, y - 560, tam=100)
q.num(0, p(11, "grátis", d=-.3), x - 250, y - 380, pre="R$ ", tam=170, cor=B, d=.3)
q.txt("no dia a dia", p(11, "grátis"), x - 250, y - 170, tam=48)
q.txt("quem usa *muito*:", p(11, "muito", d=-.2), x, y + 30, tam=54)
q.num(86, p(11, "86", d=-.2), x, y + 140, pre="R$ ", suf="/mês", tam=120, cor=R, d=.3)
q.traco("dinheiro", p(11, "reais"), x - 280, y + 400, 200, lw=5)
q.tag("Tecnoblog · TV Sim Brasil, 03/12/2026", p(11, "86"), x, y + 560, tam=28)
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.4); q.cam(p(11, "muito", d=-.3), 3, 1, 1.0, dy=60, rot=.4)

# 12 resumindo: estagiário 24 h -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[12]
q.txt("*resumindo*", t + .05, x, y - 560, tam=104)
q.foto("estagiario", t + .35, x - 240, y - 160, 340, rot=-2)
q.txt("estagiário\n*24 horas*", p(12, "estagiário", d=-.2), x + 270, y - 300, tam=58)
q.gif("096_robo_real_robo_pb_trabalhando", p(12, "vinte", d=-.1), x + 270, y + 40, 320, base="sem pausa")
q.resgate("CONFIRA", p(12, "confira", d=-.1), x - 10, y + 360, tam=86)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5); q.cam(p(12, "ótimo", d=-.3), 3, 0, 1.0, dy=60, rot=-.5)

# extras da revelação: referências que conversam
# ritmo.py: trechos mortos (24, 39, 46, 53, 62 s) ganham um empurrão de câmera
for tm, r, c, dy in ((24.4, 1, 1, -120), (39.2, 1, 0, 120), (46.3, 2, 0, 170), (53.3, 2, 1, 190), (62.3, 3, 2, 140)):
    q.cam(tm, r, c, 1.07, dy=dy, rot=-.6, d=1.2)
q.ligar(i_carrinho, i_fiscal); q.ligar(i_gratis, i_treino); q.ligar(i_spark, i_frete)
q.revela(p(12, "aprovar", d=.1), "seu *estagiário* 24 h", tam=200)
q.som(p(12, "aprovar", d=.1), E + "sting.wav", .16, dur=.8)
q.C.sort(key=lambda c: c["t"])
q.salvar(cta=p(13, "segue", d=-.1))
