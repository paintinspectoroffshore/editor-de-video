# Padrão 01 · A teoria da internet morta. Rode: python 04-Projetos/08-12-2026_internet-morta/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_MINORIA, M_AMEM, M_FINGE, M_HUMANO = "058_robo_filme_multidao_de_robos", "151_dor_homem_rezando_sofrendo", "102_robo_danca_atlas_dancando_giro", "088_robo_real_robo_apontando"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


def cena(i, r, c, titulo, tam=100):
    x, y = q.cel(r, c); t = q.ini[i]
    q.txt(titulo, t + .05, x, y - 560, tam=tam)
    return x, y, t


def duas(r, c, t, quando):
    q.cam(t, r, c, 1.0, dy=-90); q.cam(quando, r, c, 1.0, dy=90)


# 0 GANCHO: você é minoria
x, y = q.cel(0, 0)
q.txt("você é *minoria*", 0, x, y - 575, tam=108)
q.som(0, E + "boom_grave.wav", .18, dur=.7)
q.foto("robo", .12, x + 230, y - 180, 340, rot=4, tema=True)
q.txt("robôs\n*53%*", p(0, "metade", d=-.2), x - 240, y - 280, tam=96)
q.add("elipse", p(0, "robô", d=-.1), x - 240, y - 230, rx=230, ry=140, cor=R, lw=8, d=.4)
seta(p(0, "tráfego", d=-.2), [[x - 240, y - 60], [x - 270, y + 30], [x - 230, y + 100]], cor=B)
q.txt("você: 47%", p(0, "robô"), x - 220, y + 180, tam=70, cor=B)
q.gif(M_MINORIA, p(0, "robô", d=.3), x + 230, y + 260, 340)
q.car("SALVA ESSA", p(0, "salva", d=-.1), x - 180, y + 400, tam=52, rot=-6)
q.tag("tráfego da web em 2025 · Thales Bad Bot Report", p(0, "internet"), x, y + 560, tam=28)
q.som(p(0, "robô", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(0, 0, 0, 1.3, dx=-180, dy=-300, d=.01); q.cam(.3, 0, 0, 1.0, dy=-90, d=.22)
q.cam(.9, 0, 0, 1.2, dx=200, dy=-180, d=.2)
q.cam(1.7, 0, 0, 1.2, dx=-200, dy=-200, d=.2)
q.cam(2.5, 0, 0, 1.1, dx=-120, dy=80, d=.2)
q.cam(p(0, "robô", d=.3), 0, 0, 1.0, dy=60, d=.25)

# 1 a origem
x, y, t = cena(1, 0, 1, "nasceu num *fórum*", tam=96)
q.foto("lapide", t + .35, x - 290, y - 230, 360, rot=-3, tema=True)
q.imp("p_canaltech.jpg", p(1, "fórum", d=-.2), x + 180, y - 330, 660, rot=3)
q.car("2021", p(1, "fórum", d=.4), x + 220, y - 90, tam=64, rot=-8)
seta(p(1, "quase", d=-.3), [[x - 130, y - 40], [x - 150, y + 40], [x - 90, y + 100]])
q.txt("“tudo é falso\ne controlado”", p(1, "falso", d=-.3), x - 120, y + 200, tam=62)
q.add("xis", p(1, "prova", d=-.3), x - 120, y + 200, s=240)
q.car("SEM PROVA", p(1, "prova", d=-.1), x + 250, y + 360, tam=64, rot=-9)
q.tag("Canaltech · fórum Agora Road, janeiro de 2021", p(1, "teoria"), x, y + 560, tam=28)
q.som(p(1, "prova", d=-.1), E + "sting.wav", .13, dur=.7)
duas(0, 1, t, p(1, "quase", d=-.5))

# 2 bots são reais
x, y, t = cena(2, 0, 2, "os bots são *reais*", tam=96)
q.imp("p_ciso.jpg", t + .35, x, y - 340, 880, rot=-2)
q.txt("*53%*", p(2, "cinquenta", d=-.15), x - 220, y - 5, tam=200)
q.add("cota", p(2, "tráfego", d=-.2), x - 430, y + 180, x2=x - 10, y2=y + 180, ext=26)
q.txt("do tráfego em 2025", p(2, "tráfego"), x - 220, y + 295, tam=46)
q.foto("robo", p(2, "empresa", d=-.3), x + 290, y + 60, 250, rot=6, esp=True)
seta(p(2, "vende", d=-.2), [[x + 290, y + 240], [x + 240, y + 320], [x + 130, y + 380]], cor=B, lw=6)
q.car("QUEM MEDIU VENDE ANTIBOT", p(2, "proteção", d=-.1), x - 80, y + 420, tam=38, rot=-5)
q.tag("Thales, abril/2026 · CISO Advisor", p(2, "bots"), x, y + 560, tam=28)
q.som(p(2, "cinquenta", d=-.15), E + "boom_grave.wav", .13, dur=.7)
duas(0, 2, t, p(2, "empresa", d=-.5))

# 3 Jesus camarão
x, y, t = cena(3, 1, 2, "*Jesus camarão*", tam=108)
q.imp("p_exame.jpg", t + .35, x, y - 340, 880, rot=2)
q.foto("camarao", p(3, "camarão", d=-.2), x - 240, y + 10, 420, rot=-8)
q.car("FEITO POR IA", p(3, "artificial", d=-.2), x - 240, y + 220, tam=56, rot=-8)
seta(p(3, "curtidas", d=-.5), [[x + 0, y + 20], [x + 100, y - 10], [x + 180, y + 40]])
q.txt("milhões de\n*curtidas*", p(3, "curtidas", d=-.2), x + 270, y + 110, tam=62)
q.gif(M_AMEM, p(3, "amém", d=-.5), x + 200, y + 400, 270, base="amém 🙏")
q.tag("estudo Stanford/Georgetown, 2024 · Exame, CNN Brasil", p(3, "facebook"), x, y + 560, tam=26)
q.som(p(3, "camarão", d=-.2), E + "hit.wav", .13, dur=.5)
duas(1, 2, t, p(3, "ganhando", d=-.5))

# 4 contas falsas
x, y, t = cena(4, 1, 1, "contas *falsas*", tam=110)
q.foto("zuck_robo", t + .35, x - 270, y - 230, 420, rot=-3, tema=True)
q.txt("a própria\n*Meta* diz", p(4, "meta", d=-.1), x + 250, y - 280, tam=66)
seta(p(4, "oitocentos", d=-.4), [[x + 250, y - 150], [x + 290, y - 80], [x + 230, y - 10]])
q.txt("*822 milhões*", p(4, "oitocentos", d=-.15), x, y + 140, tam=130)
q.add("elipse", p(4, "milhões", d=.1), x, y + 140, rx=470, ry=110, cor=R, lw=8, d=.4)
q.add("cota", p(4, "três", d=-.3), x - 380, y + 320, x2=x + 380, y2=y + 320, ext=26)
q.txt("em só 3 meses (2º tri/2026)", p(4, "três", d=-.1), x, y + 410, tam=50)
q.tag("Meta, relatório de transparência · Statista", p(4, "própria"), x, y + 560, tam=28)
q.som(p(4, "oitocentos", d=-.15), E + "boom_grave.wav", .13, dur=.7)
duas(1, 1, t, p(4, "oitocentos", d=-.5))

# 5 empate nos artigos
x, y, t = cena(5, 1, 0, "deu *empate*", tam=110)
q.txt("artigos novos em inglês", t + .35, x, y - 360, tam=54, tema=True)
q.add("caixa", p(5, "metade", d=-.2), x - 450, y - 220, w=420, h=300, lw=7, d=.3)
q.txt("gente\n~50%", p(5, "gente", d=-.2), x - 240, y - 70, tam=80, cor=B)
q.add("caixa", p(5, "máquina", d=-.6), x + 30, y - 220, w=420, h=300, lw=7, d=.3)
q.txt("máquina\n*~50%*", p(5, "máquina", d=-.2), x + 240, y - 70, tam=80)
q.add("cota", p(5, "máquina", d=.1), x - 450, y + 150, x2=x + 450, y2=y + 150, ext=26)
q.foto("robo", p(5, "máquina", d=.2), x + 240, y + 330, 200, rot=5)
q.car("EMPATE", p(5, "máquina", d=.3), x - 200, y + 330, tam=90, rot=-8)
q.tag("Graphite, 1º tri/2026 (estimativa por detector) · Fast Company BR", p(5, "artigos"), x, y + 560, tam=24)
duas(1, 0, t, p(5, "metade", d=-.2))

# 6 Sam Altman
x, y, t = cena(6, 2, 0, "até o *dono* do ChatGPT", tam=84)
q.foto("altman", t + .35, x - 270, y - 230, 420, rot=-3, tema=True)
q.add("cartao", p(6, "reclamou", d=-.2), x + 240, y - 250, w=520, pad=26, tam=40, titulo="Sam Altman, 2025", ct=R, rot=2,
      linhas=["“há muitas contas no", "Twitter tocadas", "por IA”"])
seta(p(6, "padeiro", d=-.4), [[x + 180, y - 40], [x + 80, y + 50], [x - 40, y + 100]])
q.foto("padeiro", p(6, "padeiro", d=-.2), x - 230, y + 230, 420, rot=-4)
q.txt("reclamando\ndo *farelo*", p(6, "farelo", d=-.4), x + 250, y + 200, tam=68)
q.car("IRONIA", p(6, "farelo", d=.1), x + 250, y + 400, tam=60, rot=-9)
q.tag("Tecnoblog, The Decoder · setembro/2025", p(6, "altman"), x, y + 560, tam=28)
duas(2, 0, t, p(6, "padeiro", d=-.6))

# 7 Moltbook
x, y, t = cena(7, 2, 1, "rede *só de IAs*", tam=104)
q.imp("p_tecmundo.jpg", t + .35, x, y - 340, 880, rot=-2)
q.txt("Moltbook", p(7, "moltbook", d=-.1), x - 270, y - 40, tam=80, cor=B)
q.foto("robo", p(7, "inteligências", d=-.2), x - 290, y + 220, 220, rot=-6)
seta(p(7, "humanos", d=-.3), [[x + 160, y + 40], [x + 20, y + 90], [x - 120, y + 160]])
q.gif(M_FINGE, p(7, "humanos", d=-.1), x + 250, y + 140, 340, base="beep boop")
q.car("HUMANO INFILTRADO", p(7, "fingindo", d=-.1), x + 40, y + 420, tam=52, rot=-7)
q.tag("TecMundo, Tecnoblog · fevereiro/2026", p(7, "rede"), x, y + 560, tam=28)
q.som(p(7, "humanos", d=-.1), E + "sting.wav", .13, dur=.7)
duas(2, 1, t, p(7, "humanos", d=-.5))

# 8 slop
x, y, t = cena(8, 2, 2, "palavra do ano: *slop*", tam=84)
q.foto("porco", t + .35, x - 150, y - 230, 560, rot=-3, tema=True)
q.car("2025", p(8, "2025", d=-.1), x + 340, y - 340, tam=70, rot=10)
seta(p(8, "slop", d=-.3), [[x + 220, y - 140], [x + 290, y - 50], [x + 230, y + 30]])
q.txt("*SLOP*", p(8, "slop", d=-.1), x + 180, y + 80, tam=190)
q.add("elipse", p(8, "slop", d=.2), x + 180, y + 80, rx=300, ry=140, cor=R, lw=8, d=.4)
q.txt("lavagem de porco\ndigital", p(8, "lavagem", d=-.2), x - 130, y + 370, tam=62)
q.tag("dicionário Merriam-Webster · Mundo Conectado", p(8, "palavra"), x, y + 560, tam=28)
q.som(p(8, "slop", d=-.1), E + "hit.wav", .13, dur=.5)
duas(2, 2, t, p(8, "slop", d=-.5))

# 9 não morreu: lotada de figurante
x, y, t = cena(9, 3, 2, "não *morreu*", tam=110)
q.imp("multidao.jpg", t + .35, x, y - 180, 380, rot=-2)
q.txt("lotada de\n*figurante*", p(9, "figurante", d=-.4), x - 220, y + 130, tam=80)
q.car("NPC", p(9, "figurante", d=.2), x + 280, y + 120, tam=90, rot=-10)
seta(p(9, "viva", d=-.3), [[x - 220, y + 270], [x - 130, y + 350], [x + 10, y + 370]], cor=B, lw=6)
q.txt("gente viva\ncontinua aqui", p(9, "continua", d=-.2), x + 250, y + 380, tam=56, cor=B)
q.tag("o fenômeno é real; a conspiração, não", p(9, "internet"), x, y + 560, tam=28)
duas(3, 2, t, p(9, "figurante", d=-.5))

# 10 gente ou robô?
x, y, t = cena(10, 3, 1, "gente ou *robô*?", tam=108)
q.add("caixa", p(10, "comentário", d=-.2), x - 380, y - 300, w=760, h=170, lw=6, d=.3)
q.txt("“nossa, que post incrível!”", p(10, "comentário"), x, y - 215, tam=52)
seta(p(10, "gente", d=-.2), [[x - 120, y - 90], [x - 200, y - 30], [x - 240, y + 30]], cor=B)
q.txt("gente?", p(10, "gente"), x - 240, y + 90, tam=64, cor=B)
seta(p(10, "robô", d=-.3), [[x + 120, y - 90], [x + 200, y - 30], [x + 240, y + 30]])
q.txt("*robô?*", p(10, "robô", d=-.1), x + 240, y + 90, tam=64)
q.gif(M_HUMANO, p(10, "conta", d=-.2), x, y + 330, 340, base="prove que é humano")
q.tag("me conta nos comentários 👇", p(10, "seu"), x, y + 560, tam=30)
duas(3, 1, t, p(10, "conta", d=-.5))

# batidas de câmera nos trechos parados
for tt, r, c, z, dx, dy in [(8.7, 0, 1, 1.15, -100, 180), (14.0, 0, 2, 1.15, -200, 0), (26.4, 1, 1, 1.12, 0, 140), (28.0, 1, 1, 1.0, 0, 0),
                            (40.8, 2, 1, 1.15, -200, 60), (48.9, 2, 2, 1.14, 160, 140), (54.4, 3, 2, 1.14, 180, 280)]:
    q.cam(tt, r, c, z, dx=dx, dy=dy, d=.25)

q.revela(p(10, "humano", d=.15), "gente ou\n*robô*?", tam=120)
q.salvar(cta=p(11, "segue", d=-.1))
