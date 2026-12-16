# Padrão 01 FIO CONTÍNUO: Muse vendedor, o que é verdade (didático). Rode da raiz:
#   python 04-Projetos/05-12-2026_muse-vendedor/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
D = 1.2  # câmeras lentas (transições suaves)

# 0 gancho: vende enquanto você dorme? metade verdade, metade bloqueia a conta
x, y = q.cel(0, 0); t = 0
q.txt("robô *vendedor*?", 0, x, y - 575, tam=96)
q.imp("dormindo.jpg", .35, x - 190, y - 250, 560, rot=-1)
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.35, E + "hit.wav", .12, dur=.5)
q.txt("zZz", 2.3, x - 330, y - 430, tam=70)
q.traco("cifrao", .9, x + 330, y - 330, 170, lw=5)
q.txt("vende\n*sozinho*?", 1.5, x + 330, y - 130, tam=56)
q.som(.9, E + "pop.wav", .1, dur=.4); q.som(2.3, E + "pop.wav", .1, dur=.4)
# metade x metade: caixa dividida + cota
q.add("caixa", p(0, "metade", d=-.15), x - 450, y + 60, w=430, h=190, cor=B, hach="#c9d6f2", lw=7, d=.35)
q.txt("*verdade*", p(0, "verdade", d=-.1), x - 235, y + 155, tam=60)
q.add("caixa", p(0, "outra", d=-.1), x + 20, y + 60, w=430, h=190, cor=R, hach="#f2cdc8", lw=7, d=.35)
q.txt("exagero", p(0, "outra", d=.1), x + 235, y + 155, tam=60)
q.add("cota", p(0, "metade", d=-.1), x - 450, y + 15, x2=x - 20, y2=y + 15, d=.35)
q.txt("metade", p(0, "metade", d=.1), x - 235, y - 25, tam=40)
q.gif("004_reacao_homem_maos_na_cabeca", p(0, "bloquear", d=-.2), x - 260, y + 410, 280)
q.car("CONTA BLOQUEADA", p(0, "bloquear", d=-.05), x + 150, y + 400, tam=50, rot=-7)
q.som(p(0, "bloquear", d=-.05), E + "hit.wav", .13, dur=.5)
q.cam(0, 0, 0, 1.1, dy=-260, rot=-1.2, d=.01); q.cam(.35, 0, 0, 1.02, dy=-230, rot=.6, d=.45)
q.cam(.85, 0, 0, 1.14, dy=-280, rot=-1.6, d=.3); q.som(.85, E + "whoosh_soft.wav", .08, dur=.4)
q.cam(1.6, 0, 0, 1.13, dy=-170, rot=1.0, d=.35); q.cam(2.5, 0, 0, 1.06, dy=-60, rot=-.8, d=.35)
q.som(2.5, E + "whoosh_soft.wav", .1, dur=.4)
q.cam(p(0, "metade", d=-.3), 0, 0, 1.12, dy=150, rot=1.0, d=.4)
q.cam(p(0, "bloquear", d=-.3), 0, 0, 1.0, dy=120, rot=.5, d=D)

# 1 o Muse: app, site, WhatsApp
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("conheça o *Muse*", t + .05, x, y - 560, tam=88)
q.recorte("p_exame.jpg", t + .35, x, y - 260, 820, rot=-1); i_ex = q.u
q.txt("*Muse*", p(1, "agente", d=-.1), x, y + 130, tam=90)
q.add("elipse", p(1, "agente", d=.1), x, y + 130, rx=190, ry=85, cor=R, lw=8, d=.4)
q.txt("agente de IA\nda *Meta*", p(1, "Meta", d=-.2), x + 330, y + 120, tam=44)
q.lin(p(1, "aplicativo", d=-.2), [[x - 120, y + 210], [x - 330, y + 340]], cor=B, lw=9, seta=True, d=.25)
q.txt("*app*", p(1, "aplicativo", d=0), x - 360, y + 410, tam=62)
q.lin(p(1, "site", d=-.2), [[x, y + 220], [x, y + 340]], cor=B, lw=9, seta=True, d=.25)
q.txt("*site*", p(1, "site", d=0), x, y + 410, tam=62)
q.lin(p(1, "WhatsApp", d=-.25), [[x + 120, y + 210], [x + 330, y + 340]], cor=B, lw=9, seta=True, d=.25)
q.txt("*WhatsApp*", p(1, "WhatsApp", d=0), x + 340, y + 410, tam=62)
q.tag("Meta Brasil · Exame, 03/12/2026", p(1, "robô"), x, y + 555, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5, d=D)
q.cam(p(1, "agente", d=-.1), 0, 1, 1.12, dy=120, rot=-1.0, d=.4)
q.cam(p(1, "aplicativo", d=-.2), 0, 1, 1.0, dy=120, rot=-.5, d=D)

# 2 dicionário: lead, prospectar, CRM
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o *dicionário*", t + .05, x, y - 560, tam=88)
q.traco("pessoa", t + .35, x - 380, y - 340, 150, lw=5)
q.txt("*LEAD* = quem mostrou\n*interesse*", p(2, "lead", d=-.1), x + 120, y - 340, tam=50)
q.imp("vendedor.jpg", p(2, "prospectar", d=-.3), x - 340, y - 20, 300, rot=-2)
q.txt("*PROSPECTAR* =\nir *atrás* dele", p(2, "prospectar", d=0), x + 180, y - 20, tam=54)
q.lin(p(2, "atrás", d=-.1), [[x - 340, y - 170], [x - 375, y - 250]], cor=R, lw=9, seta=True, d=.25)
q.imp("caderno.jpg", p(2, "caderninho", d=-.4), x - 330, y + 320, 330, rot=2)
q.txt("*CRM* = o caderninho\nde cada *conversa*", p(2, "caderninho", d=-.1), x + 180, y + 320, tam=50)
q.som(p(2, "caderninho", d=-.1), E + "pop.wav", .12, dur=.4)
q.tag("RD Station · Rock Content", p(2, "dicionário"), x, y + 555, tam=28)
q.cam(t, 0, 2, 1.0, dy=-90, rot=-.5, d=D)
q.cam(p(2, "prospectar", d=-.1), 0, 2, 1.12, dy=0, rot=1.1, d=.4)
q.cam(p(2, "CRM", d=-.2), 0, 2, 1.04, dy=150, rot=.5, d=D)

# 3 verdade 1: tarefa recorrente
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("verdade *nº 1*", t + .05, x, y - 560, tam=88)
q.recorte("p_tarefas.jpg", t + .35, x, y - 270, 820, rot=1); i_tar = q.u
q.txt("pede *1 vez*", p(3, "pede", d=-.1), x - 250, y - 20, tam=58)
q.lin(p(3, "tarefa", d=-.2), [[x - 40, y - 20], [x + 90, y - 20]], cor=R, lw=10, seta=True, d=.25)
q.txt("vira *tarefa*", p(3, "tarefa", d=0), x + 280, y - 20, tam=58)
for k, dia in enumerate("STQQSSD"):
    tk = p(3, "todo", d=-.15) + k * .1
    q.add("caixa", tk, x - 455 + k * 132, y + 80, w=112, h=112, cor=B, hach="#c9d6f2", lw=6, d=.2, fio=(k == 0))
    q.txt(dia, tk + .05, x - 399 + k * 132, y + 136, tam=50, fio=False)
q.som(p(3, "todo", d=-.1), E + "tick.wav", .1, dur=.4)
q.traco("relogio", p(3, "fechado", d=-.5), x - 330, y + 390, 150, lw=5)
q.txt("mesmo com o\napp *fechado*", p(3, "fechado", d=-.3), x + 20, y + 400, tam=54)
q.car("VERDADE", p(3, "fechado", d=.1), x + 300, y + 250, tam=54, rot=-8)
q.tag("Fast Company Brasil · Central de Ajuda Meta", p(3, "verdade"), x, y + 555, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(3, "tarefa", d=-.1), 1, 2, 1.12, dy=20, rot=-1.1, d=.4)
q.cam(p(3, "semana", d=-.1), 1, 2, 1.03, dy=160, rot=-.5, d=D)

# 4 verdade 2: planilha (CRM de quem não tem CRM)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("verdade *nº 2*", t + .05, x, y - 560, tam=88)
q.add("caixa", t + .35, x - 460, y - 430, w=920, h=470, lw=7, d=.5)
q.lin(t + .6, [[x - 460, y - 330], [x + 460, y - 330]], lw=6, d=.3, fio=False)
q.lin(t + .7, [[x - 130, y - 430], [x - 130, y + 40]], lw=5, d=.3, fio=False)
q.lin(t + .75, [[x + 160, y - 430], [x + 160, y + 40]], lw=5, d=.3, fio=False)
q.txt("cliente", t + .6, x - 295, y - 380, tam=46, fio=False)
q.txt("data", t + .65, x + 15, y - 380, tam=46, fio=False)
q.txt("status", t + .7, x + 310, y - 380, tam=46, fio=False)
linhas = [("Ana", "03/12", "*respondeu*"), ("Bruno", "04/12", "abordado"), ("Carla", "05/12", "*comprou*")]
for k, (a, b, c) in enumerate(linhas):
    tk = p(4, "cliente", d=-.1) + k * .35; yy = y - 260 + k * 110
    q.txt(a, tk, x - 295, yy, tam=46, fio=False); q.txt(b, tk + .08, x + 15, yy, tam=46, fio=False); q.txt(c, tk + .16, x + 310, yy, tam=46, fio=False)
    if k < 2: q.lin(tk + .2, [[x - 460, yy + 55], [x + 460, yy + 55]], lw=3, d=.25, fio=False)
q.add("elipse", p(4, "linha", d=-.1), x, y - 150, rx=500, ry=70, cor=R, lw=8, d=.4, fio=False)
q.txt("1 cliente = *1 linha*", p(4, "linha", d=.1), x - 160, y + 150, tam=56)
q.txt("o CRM de quem\n*não tem CRM*", p(4, "quem", d=-.1), x - 150, y + 380, tam=58)
q.gif("072_robo_comedia_robo_na_reuniao", p(4, "quem", d=-.3), x + 340, y + 330, 280)
q.som(p(4, "quem", d=-.1), E + "pop.wav", .12, dur=.4)
q.tag("Fast Company Brasil · eesel", p(4, "planilha"), x, y + 555, tam=28)
q.cam(t, 1, 1, 1.0, dy=-150, rot=-.5, d=D)
q.cam(p(4, "cliente", d=-.1), 1, 1, 1.12, dy=-120, rot=1.1, d=.4)
q.cam(p(4, "linha", d=.1), 1, 1, 1.03, dy=160, rot=.5, d=D)

# 5 por que importa: 24% em 5 min, 38% nem sabem
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("por que *importa*", t + .05, x, y - 560, tam=88)
q.num(24, p(5, "24", d=-.15), x - 270, y - 330, suf="%", tam=170, cor=R, d=.3); i_24 = q.u
q.txt("das empresas\nrespondem em\naté *5 min*", p(5, "respondem", d=-.2), x + 250, y - 330, tam=54)
q.som(p(5, "24", d=-.15), E + "hit.wav", .12, dur=.5)
q.lin(p(5, "cinco", d=-.3), [[x - 460, y + 30], [x + 460, y + 30]], lw=7, seta=True, d=.4)
q.txt("tempo de resposta →", p(5, "cinco", d=-.2), x + 200, y + 85, tam=36)
q.add("cota", p(5, "cinco", d=-.1), x - 460, y - 30, x2=x - 160, y2=y - 30, cor=R, d=.4)
q.txt("*5 min*", p(5, "minutos", d=-.1), x - 310, y - 85, tam=52)
q.foto("cronometro", p(5, "minutos", d=-.3), x - 300, y + 330, 280, rot=-3)
q.num(38, p(5, "38", d=-.15), x + 120, y + 270, suf="%", tam=130, cor=B, d=.3)
q.txt("nem *sabem*\nquanto demoram", p(5, "sabem", d=-.3), x + 150, y + 430, tam=46)
q.tag("Panorama RD Station 2026 · 1.445 empresas", p(5, "importa"), x, y + 555, tam=28)
q.cam(t, 1, 0, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(5, "cinco", d=-.2), 1, 0, 1.12, dy=0, rot=-1.1, d=.4)
q.cam(p(5, "38", d=-.2), 1, 0, 1.04, dy=180, rot=-.5, d=D)

# 6 exagero: Direct só em 5 países, Brasil fora
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("agora o *exagero*", t + .05, x, y - 560, tam=88)
q.recorte("p_direct.jpg", t + .35, x, y - 270, 820, rot=-1); i_dir = q.u
for k, pais in enumerate(["EUA", "Canadá", "México", "Japão", "Singapura"]):
    tk = p(6, "cinco", d=-.2) + k * .12
    q.traco("bandeira", tk, x - 400 + k * 200, y + 50, 110, lw=4, fio=(k == 0))
    q.txt(pais, tk + .05, x - 400 + k * 200, y + 140, tam=34, fio=False)
q.som(p(6, "cinco", d=-.2), E + "tick.wav", .1, dur=.4)
q.txt("Brasil", p(6, "Brasil", d=-.1), x - 230, y + 320, tam=100)
q.add("xis", p(6, "fora", d=-.1), x - 230, y + 320, s=110, lw=13, d=.25)
q.car("FICOU DE FORA", p(6, "fora", d=.05), x - 230, y + 460, tam=46, rot=-6)
q.gif("098_robo_tombo_atlas_abrindo_porta", p(6, "Brasil", d=-.2), x + 280, y + 350, 300)
q.som(p(6, "fora", d=-.1), E + "glitch.wav", .12, dur=.6)
q.tag("Cut.pro, 24/11/2026 (via TechCrunch)", p(6, "exagero"), x, y + 555, tam=28)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5, d=D)
q.cam(p(6, "cinco", d=-.2), 2, 0, 1.12, dy=0, rot=1.1, d=.4)
q.cam(p(6, "Brasil", d=-.2), 2, 0, 1.04, dy=170, rot=.5, d=D)

# 7 conversa com você, não com o cliente; você aprova
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("fala com *você*", t + .05, x, y - 560, tam=88)
q.traco("pessoa", t + .35, x - 380, y - 330, 160, lw=5)
q.txt("*você*", t + .4, x - 380, y - 200, tam=54)
q.txt("*Muse*", p(7, "conversa", d=-.1), x, y - 330, tam=70)
q.add("caixa", p(7, "conversa", d=-.1), x - 130, y - 390, w=260, h=120, cor=B, lw=7, d=.3)
q.lin(p(7, "você", d=-.1), [[x - 140, y - 330], [x - 290, y - 330]], cor=B, lw=9, seta=True, d=.2)
q.traco("pessoa", p(7, "cliente", d=-.3), x + 380, y - 330, 160, lw=5)
q.txt("cliente", p(7, "cliente", d=-.2), x + 380, y - 200, tam=50)
q.lin(p(7, "cliente", d=-.2), [[x + 140, y - 330], [x + 290, y - 330]], cor=R, lw=9, seta=True, d=.2)
q.add("xis", p(7, "cliente", d=0), x + 215, y - 330, s=55, lw=10, d=.2)
q.conversa("Muse", [("ele", "Posso enviar essa mensagem?", p(7, "Nada", d=-.4)), ("eu", "Pode, aprovado!", p(7, "aprovar", d=-.2))], p(7, "Nada", d=-.9), x - 60, y + 170, 620)
q.car("VOCÊ APROVA", p(7, "aprovar", d=0), x + 300, y + 440, tam=50, rot=-7)
q.tag("Cut.pro · MacRumors, 24/11/2026", p(7, "lá"), x, y + 555, tam=28)
q.cam(t, 2, 1, 1.0, dy=-140, rot=.5, d=D)
q.cam(p(7, "cliente", d=-.2), 2, 1, 1.12, dy=-160, rot=-1.1, d=.4)
q.cam(p(7, "Nada", d=-.2), 2, 1, 1.03, dy=150, rot=-.5, d=D)

# 8 disparo em massa = spam; 1ª multa da ANPD
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("disparo em *massa*", t + .05, x, y - 560, tam=88)
q.foto("megafone", t + .35, x - 280, y - 250, 250, rot=-2)
q.car("SPAM", p(8, "spam", d=-.05), x + 270, y - 320, tam=120, rot=-8)
q.som(p(8, "spam", d=-.05), E + "hit.wav", .13, dur=.5)
q.recorte("p_anpd.jpg", p(8, "multa", d=-.3), x, y + 150, 820, rot=1); i_anpd = q.u
q.txt("1ª multa: *R$ 14,4 mil*", p(8, "ANPD", d=-.1), x, y + 430, tam=56)
q.tag("Canaltech · Tecnoblog, jul/2023", p(8, "massa"), x, y + 555, tam=28)
q.cam(t, 2, 2, 1.0, dy=-140, rot=-.5, d=D)
q.cam(p(8, "spam", d=-.2), 2, 2, 1.12, dy=-180, rot=1.1, d=.4)
q.cam(p(8, "multa", d=-.2), 2, 2, 1.03, dy=180, rot=.5, d=D)

# 9 1 bilhão de tokens: token = pedacinho de texto
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("1 *bilhão* de tokens?", t + .05, x, y - 560, tam=88)
q.imp("lego.jpg", t + .35, x - 330, y - 300, 300, rot=-3)
q.txt("inteligência", p(9, "pedacinho", d=-.6), x + 200, y - 360, tam=64)
for k, (pd, w) in enumerate([("inte", 160), ("lig", 130), ("ência", 190)]):
    tk = p(9, "pedacinho", d=-.2) + k * .15; xx = [x + 10, x + 175, x + 355][k]
    q.add("caixa", tk, xx - w / 2, y - 260, w=w, h=100, cor=R, lw=6, d=.2, fio=(k == 0))
    q.txt(pd, tk + .05, xx, y - 210, tam=50, fio=False)
q.txt("token = *pedacinho*\nde texto", p(9, "texto", d=-.2), x, y - 30, tam=60)
q.som(p(9, "pedacinho", d=-.2), E + "pop.wav", .12, dur=.4)
q.car("SEGUNDO RELATOS", p(9, "relatos", d=-.1), x, y + 200, tam=54, rot=-5)
q.txt("regras: a Meta\n*não publicou*", p(9, "regras", d=-.4), x, y + 400, tam=56)
q.tag("Canaltech · Times Brasil (token)", p(9, "bilhão"), x, y + 555, tam=28)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5, d=D)
q.cam(p(9, "pedacinho", d=-.2), 3, 2, 1.12, dy=-140, rot=-1.1, d=.4)
q.cam(p(9, "convite", d=-.2), 3, 2, 1.03, dy=180, rot=-.5, d=D)

# 10 corrente de código nos comentários
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("a *corrente*", t + .05, x, y - 560, tam=88)
q.foto("corrente", t + .35, x - 230, y - 300, 480, rot=-2)
q.txt("de\n*WhatsApp*", p(10, "WhatsApp", d=-.2), x + 300, y - 320, tam=60)
for k, cod in enumerate(["K7Q2PX", "9ZB4LM", "R2D8TQ"]):
    tk = p(10, "colando", d=-.4) + k * .25
    q.add("cartao", tk, x - 160 + k * 70, y + 20 + k * 150, w=560, pad=26, tam=44, titulo="comentário", ct=R, rot=[-2, 1, -1][k], linhas=["meu código: " + cod])
q.som(p(10, "colando", d=-.3), E + "tick.wav", .1, dur=.4)
q.gif("036_desenho_mao_no_rosto_amarelo", p(10, "código", d=-.2), x + 360, y + 420, 240)
q.cam(t, 3, 1, 1.0, dy=-140, rot=-.4, d=D)
q.cam(p(10, "WhatsApp", d=-.2), 3, 1, 1.12, dy=-60, rot=1.1, d=.4)
q.cam(p(10, "colando", d=-.1), 3, 1, 1.04, dy=180, rot=.4, d=D)

# 11 resumindo: estagiário; cliente é com você -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("*resumindo*", t + .05, x, y - 560, tam=88)
q.imp("estagiario.jpg", t + .35, x - 260, y - 270, 380, rot=-2)
q.txt("Muse =\nótimo\n*estagiário*", p(11, "estagiário", d=-.3), x + 260, y - 290, tam=62)
q.imp("aperto.jpg", p(11, "conversa", d=-.3), x - 240, y + 230, 440, rot=2)
q.txt("o cliente\né com *você*", p(11, "cliente", d=-.2), x + 270, y + 160, tam=62); i_fim = q.u
q.gif("082_robo_ia_robo_pepper", p(11, "você", d=-.3), x + 300, y + 410, 220)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5, d=D)
q.cam(p(11, "estagiário", d=-.1), 3, 0, 1.12, dy=-60, rot=-1.0, d=.4)
q.cam(p(11, "conversa", d=-.2), 3, 0, 1.06, dy=140, rot=-.4, d=D)


# ritmo.py (1º render): gancho fraco + mortos 8-10, 31-33, 53-55, 64-66 s
q.cam(1.2, 0, 0, 1.16, dy=-300, rot=1.5, d=.22); q.cam(2.0, 0, 0, 1.1, dy=-120, rot=-1.4, d=.22)
q.cam(2.9, 0, 0, 1.15, dy=-260, rot=1.2, d=.25); q.som(1.2, E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(1, "inteligência", d=-.1), 0, 1, 1.15, dy=60, rot=1.3, d=.35); q.som(p(1, "inteligência", d=-.1), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(1, "roda", d=-.1), 0, 1, 1.07, dy=200, rot=-.8, d=.35)
q.cam(p(5, "24", d=-.2), 1, 0, 1.16, dy=-220, rot=1.3, d=.3); q.som(p(5, "24", d=-.2), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(5, "respondem", d=-.1), 1, 0, 1.08, dy=-120, rot=-.9, d=.35)
q.car("SÓ 24%", p(5, "lead", d=-.1), q.cel(1, 0)[0] - 260, q.cel(1, 0)[1] - 130, tam=46, rot=-8)
q.cam(p(9, "convite", d=-.15), 3, 2, 1.15, dy=200, rot=1.3, d=.3); q.som(p(9, "convite", d=-.15), E + "whoosh_soft.wav", .08, dur=.4)
q.cam(p(9, "Meta", d=-.1), 3, 2, 1.07, dy=320, rot=-.8, d=.35)

# ligações extras na revelação
q.ligar(i_tar, i_dir); q.ligar(i_24, i_fim); q.ligar(i_ex, i_anpd)
q.revela(p(11, "você", d=.25), "Muse: *verdade* x exagero", tam=150)
q.som(p(11, "você", d=.25), E + "sting.wav", .16, dur=.8)
import quadro as QM
t12 = q.ini[12]
for k, (dt, z, r) in enumerate([(1.2, .30, .8), (2.1, .292, -.6), (3.0, .298, .5), (3.9, .286, 0)]):
    q.C.append(dict(t=round(t12 + dt, 3), d=.45, x=QM.W / 2, y=QM.H / 2 + 80, z=z, r=r))
q.salvar(cta=p(12, "segue", d=-.1))
