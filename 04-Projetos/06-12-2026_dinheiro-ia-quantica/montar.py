# Padrão 01 clássico (26-empresa-briefing) + FIO FINO só entre os temas principais (tema=True). Rode da raiz:
#   python 04-Projetos/06-12-2026_dinheiro-ia-quantica/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950  # 3 linhas × 3 colunas (9 células)
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"

# 0 gancho: 2 inimigos do seu dinheiro
x, y = q.cel(0, 0); t = 0
q.txt("2 *inimigos* do\nseu dinheiro", 0, x, y - 575, tam=92)
q.foto("carteira", .35, x, y - 165, 480, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.gif("068_robo_filme_robo_nao_sinto_emocao", p(0, "voz", d=-.5), x - 270, y + 300, 330, base="alô, mãe? sou eu")
q.txt("IA que imita\nsua *voz*", p(0, "imita", d=-.2), x - 270, y + 490, tam=46)
q.traco("chip", p(0, "computador", d=-.1), x + 280, y + 260, 220, lw=5)
q.txt("computador\n*quântico*", p(0, "computador"), x + 280, y + 390, tam=46)
q.som(p(0, "computador"), E + "glitch.wav", .1, dur=.6)
q.cam(0, 0, 0, 1.06, dy=-120, d=.01); q.cam(.4, 0, 0, 1.0, dy=-90, d=1.2)
q.cam(p(0, "imita", d=-.3), 0, 0, 1.0, dy=90)
q.cam(4.6, 0, 0, 1.08, dy=200, d=1.2)

# 1 golpes: R$ 10 bi (Febraban) e US$ 893 mi com IA (FBI)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("golpes no *Brasil*", t + .05, x, y - 560, tam=96)
q.num(10, t + .35, x, y - 380, pre="R$ ", suf=" bi", tam=190, cor=R, d=.35, tema=True)
q.txt("em um ano", p(1, "ano", d=-.2), x, y - 125, tam=54)
q.som(t + .35, E + "hit.wav", .14, dur=.6)
q.foto("celular", p(1, "fbi", d=-.3), x - 280, y + 230, 300, rot=-4)
q.num(893, p(1, "893", d=-.2), x + 220, y + 70, pre="US$ ", suf=" mi", tam=96, cor=B, d=.3)
q.txt("golpes com\n*IA* (FBI)", p(1, "golpes", 2, d=-.2), x + 220, y + 235, tam=52)
q.tag("Febraban, 2024 · FBI IC3, abr/2026", p(1, "fbi"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "fbi", d=-.4), 0, 1, 1.0, dy=80)

# 2 deepfake: chefe falso, US$ 25 mi
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o chefe era *falso*", t + .05, x, y - 560, tam=94)
q.foto("videochamada", t + .35, x, y - 210, 600, rot=1.5, tema=True)
q.num(25, p(2, "25", d=-.2), x - 160, y + 190, pre="US$ ", suf=" mi", tam=130, cor=R, d=.3)
q.car("DEEPFAKE", p(2, "deepfake", d=-.1), x - 160, y + 400, tam=70, rot=-7)
q.gif("001_reacao_rapaz_cara_de_choro", p(2, "perdeu", d=.1), x + 320, y + 330, 260, base="o financeiro")
q.tag("Arup, Hong Kong · Fortune, mai/2024", p(2, "chefe"), x, y + 560, tam=28)
q.cam(11.2, 0, 1, 1.08, dy=120, d=1.2); q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "videochamada", d=-.3), 0, 2, 1.0, dy=80)

# 3 Bitcoin nem usa RSA; quântico quebra as duas
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("e o *Bitcoin*?", t + .05, x, y - 560, tam=100)
q.foto("bitcoin", t + .35, x - 260, y - 185, 300, rot=-3)
q.tag("RSA", p(3, "rsa", d=-.1), x + 260, y - 330, tam=70, risca=p(3, "rsa", d=.35), rot=-3)
q.txt("curva\n*elíptica*", p(3, "curva", d=-.2), x + 260, y - 200, tam=64)
q.imp("quantico.png", p(3, "quântico", d=-.4), x - 180, y + 250, 380, rot=2, tema=True)
q.txt("quebra\nas *duas*", p(3, "duas", d=-.3), x + 280, y + 180, tam=72)
q.som(p(3, "duas", d=-.1), E + "impact.wav", .14, dur=.6)
q.tag("Google/IACR 2026/625 · Shor", p(3, "quântico"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "só", d=-.3), 1, 2, 1.0, dy=90)

# 4 Google: meio milhão de qubits; prazo 2029
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a conta do *Google*", t + .05, x, y - 560, tam=94)
q.num(500, t + .35, x, y - 380, suf=" mil qubits", tam=110, cor=B, d=.35)
q.txt("bastariam (estimativa)", p(4, "bastam", d=-.2), x, y - 200, tam=48)
q.txt("*2029*", p(4, "2029", d=-.25), x, y - 80, tam=230, tema=True)
q.txt("prazo para trocar\na *criptografia*", p(4, "trocar", d=-.2), x, y + 250, tam=58)
q.som(p(4, "2029"), E + "hit.wav", .15, dur=.6)
q.tag("Google Research · blog Google, 25/03/2026", p(4, "marcou"), x, y + 560, tam=28)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "marcou", d=-.3), 1, 1, 1.0, dy=70)

# 5 quando chega? Saylor x Vitalik (opiniões)
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("quando *chega*?", t + .05, x, y - 560, tam=100, tema=True)
q.foto("saylor", t + .35, x - 260, y - 190, 320, rot=-2)
q.balao("mais de\n*10 anos*", p(5, "dez", d=-.2), x - 260, y + 140, tam=44)
q.foto("vitalik", p(5, "vitalik", d=-.3), x + 260, y - 190, 360, rot=2)
q.balao("talvez antes\nde *2028*", p(5, "2028", d=-.3), x + 260, y + 140, tam=44)
q.gif("123_engracado_barata_com_sabres", p(5, "talvez", d=-.1), x, y + 360, 300, base="Saylor x Vitalik")
q.tag("opiniões · Coin Stories, fev/2026 · Devconnect", p(5, "saylor"), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "vitalik", d=-.3), 1, 0, 1.0, dy=80)

# 6a faz o básico: chave de acesso no lugar do SMS + palavra-código
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("faz o *básico*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("chave", t + .35, x - 230, y - 240, 360, rot=-3)
q.tag("SMS", p(6, "sms", d=-.1), x + 270, y - 330, tam=72, risca=p(6, "sms", d=.3), rot=3)
q.txt("chave de\n*acesso*", p(6, "chave", d=-.1), x + 270, y - 190, tam=62)
q.txt("*palavra-código*\ncom a família", p(6, "palavra-código", d=-.2), x, y + 120, tam=62)
q.balao("a senha da vó\né *pamonha*", p(6, "família", d=-.1), x, y + 395, tam=44)
q.tag("CISA · FBI", p(6, "família"), x, y + 560, tam=28)
q.som(p(6, "sms", d=.3), E + "zap.wav", .1, dur=.5)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "palavra-código", d=-.3), 2, 0, 1.0, dy=80)

# 6b Pix baixo à noite
x, y = q.cel(2, 1)
q.txt("*Pix* à noite", p(6, "pix", d=-.2), x, y - 560, tam=104)
q.num(1000, p(6, "baixo", d=-.2), x, y - 380, pre="R$ ", tam=150, cor=R, d=.3)
q.txt("limite padrão\n20h às 6h", p(6, "noite", d=-.2), x, y - 160, tam=54)
q.traco("relogio", p(6, "noite"), x, y + 220, 240, lw=5)
q.tag("Banco Central", p(6, "noite", d=.2), x, y + 560, tam=28)
q.cam(p(6, "pix", d=-.4), 2, 1, 1.0, dy=-60)

# 7 cripto: carteira física, endereço novo, nunca tudo num lugar só
x, y = q.cel(2, 2); t = q.ini[7]
q.txt("no *cripto*", t + .05, x, y - 560, tam=104)
q.foto("hwallet", t + .35, x - 200, y - 180, 280, rot=2, tema=True)
q.gif("117_engracado_gatinho_na_coberta", p(7, "física", d=.1), x + 300, y - 230, 260, base="guardada offline")
q.txt("*endereço novo*\na cada uso", p(7, "endereço", d=-.2), x, y + 130, tam=60)
q.resgate("NUNCA TUDO", p(7, "nunca", d=-.1), x, y + 320, tam=74)
q.txt("num lugar *só*", p(7, "lugar", d=-.2), x, y + 430, tam=64)
q.tag("Ledger · Trezor", p(7, "física"), x, y + 560, tam=28)
q.som(p(7, "nunca", d=-.1), E + "sting.wav", .14, dur=.7)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(7, "endereço", d=-.3), 2, 2, 1.0, dy=80)

q.revela(p(7, "só", d=.25), "proteja o *básico* hoje", tam=200)
q.salvar(cta=p(8, "segue", d=-.1))
