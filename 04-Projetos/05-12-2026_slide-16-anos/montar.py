# Padrão 01 fio contínuo (fio fino): o adolescente que fez o Claude criar "o último slide chato do mundo".
# Cada cena = título + 2–3 itens + fonte, na ordem do caminho em S.
#   python 04-Projetos/05-12-2026_slide-16-anos/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True, fio=6, calma=1.5, lento=1.3); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
def punch(tm, r, c, dy=0): q.cam(tm, r, c, 1.1, dy=dy, rot=-1, d=.3)

# 0 gancho: o último slide chato do mundo
x, y = q.cel(0, 0); t = 0
q.txt("o *último* slide\nchato do mundo", .05, x, y - 545, tam=84)
q.txt("PAUTA\n1. resultados\n2. próximos passos", .15, x - 240, y - 200, tam=46, cor=B); i_pauta = q.u
q.gif("047_bicho_gato_no_chapeu", .9, x + 260, y - 210, 300, base="reunião")
q.som(0, E + "boom_grave.wav", .18, dur=.5)
q.foto("adolescente", p(0, "adolescente", d=-.1), x - 240, y + 260, 320, rot=-2)
q.txt("*1* pedido", p(0, "único", d=-.2), x + 260, y + 170, tam=78)
q.car("16 ANOS", p(0, "dezesseis", d=-.05), x + 260, y + 380, tam=66, rot=-8)
q.som(p(0, "dezesseis"), E + "hit.wav", .12, dur=.5)
q.tag("Exame, 05/12/2026", 1.0, x, y + 560, tam=28)
q.cam(0, 0, 0, 1.22, dy=-230, rot=-1.5, d=.01); q.cam(.35, 0, 0, 1.2, dx=-180, dy=-200, rot=-1.2, d=.2)
q.cam(.95, 0, 0, 1.25, dx=200, dy=-180, rot=1.2, d=.2); q.cam(1.8, 0, 0, 1.25, dx=-200, dy=200, rot=-1.2, d=.2)
q.cam(2.5, 0, 0, 1.2, dx=200, dy=200, rot=1, d=.2); q.cam(3.2, 0, 0, 1.0, dy=40, rot=.4, d=.4)

# 1 Nikita, post 25/11, 12 milhões
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o nome: *Nikita*", t + .05, x, y - 560, tam=96)
q.recorte("p_exame.jpg", t + .35, x, y - 200, 680, rot=1.5)
q.txt("postou no X\nem *25/11*", p(1, "novembro", d=-.3), x - 250, y + 250, tam=54)
q.num(12, p(1, "milhões", d=-.4), x + 230, y + 200, suf=" mi", tam=150, cor=R, d=.3); i_views = q.u
q.txt("de visualizações", p(1, "visualizações", d=-.1), x + 230, y + 390, tam=42, fio=False)
q.tag("Exame, 05/12/2026 · post de @fluxxrider", p(1, "postou"), x, y + 560, tam=28)
q.som(p(1, "milhões", d=-.3), E + "impact.wav", .12, dur=.8)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "postou", d=-.3), 0, 1, 1.0, dy=60, rot=-.5)

# 2 o pedido: um só
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o pedido: *um só*", t + .05, x, y - 560, tam=92)
q.balao("explique a\nexplosão de\ninteligência", t + .35, x - 180, y - 260, tam=50)
q.tag("roteiro", p(2, "roteiro", d=-.2), x + 260, y - 120, tam=60, risca=p(2, "roteiro", d=.2))
q.tag("design", p(2, "design", d=-.2), x + 260, y + 40, tam=60, risca=p(2, "design", d=.2))
q.txt("a *IA decide*\ntudo", p(2, "escolhas", d=-.2), x - 160, y + 300, tam=70)
q.tag("Exame · BestHub, nov/2026", p(2, "pedido"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); punch(p(2, "design", d=-.1), 0, 2, -40); q.cam(p(2, "escolhas", d=-.4), 0, 2, 1.0, dy=80, rot=.5)

# 3 + 4 a primeira tela engana -> dominós
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a 1ª tela *engana*", t + .05, x, y - 560, tam=90)
q.imp("reuniao.jpg", t + .35, x - 220, y - 250, 460, rot=-2, base="segunda, 8h")
q.txt("fundo branco\n+ *pauta*", p(3, "pauta", d=-.2), x + 270, y - 300, tam=54)
t4 = q.ini[4]
q.foto("dominos", t4 + .1, x, y + 150, 560, rot=1); i_dom = q.u
q.txt("cada peça derruba\numa *maior*", p(4, "maior", d=-.3), x, y + 420, tam=52)
q.tag("Exame, 05/12/2026", p(4, "gráficos"), x, y + 560, tam=28)
q.som(t4 + .1, E + "whoosh.wav", .12, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-150, rot=.5); q.cam(t4, 1, 2, 1.0, dy=120, rot=-.5); punch(p(4, "dominós", d=-.1), 1, 2, 160)

# 5 explosão de inteligência: IA 1 -> IA 2 -> IA 3
x, y = q.cel(1, 1); t = q.ini[5]
q.txt("explosão de\n*inteligência*", t + .05, x, y - 545, tam=84)
q.txt("IA 1", p(5, "geração", d=-.2), x - 330, y - 230, tam=70)
q.txt("IA 2", p(5, "ajuda", d=-.2), x - 20, y - 130, tam=95)
q.txt("*IA 3*", p(5, "próxima", d=-.2), x + 300, y + 10, tam=130)
q.gif("242_e_explodindo", p(5, "acelera", d=-.2), x - 230, y + 280, 260)
q.txt("o progresso\n*acelera sozinho*", p(5, "acelera", d=-.1), x + 200, y + 320, tam=50); i_exp = q.u
q.tag("hipótese, não fato · Exame", p(5, "explosão"), x, y + 560, tam=28)
q.som(p(5, "acelera"), E + "riser.wav", .12, dur=1.2)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(5, "ajuda", d=-.3), 1, 1, 1.0, dy=60, rot=.5)

# 6 é tudo código
x, y = q.cel(1, 0); t = q.ini[6]
q.txt("é tudo *código*", t + .05, x, y - 560, tam=100)
q.foto("codigo", t + .35, x - 260, y - 60, 340, rot=-1.5); i_cod = q.u
q.txt("animação\n*programada*", p(6, "animação", d=-.2), x + 250, y - 320, tam=56)
q.tag("banco de imagem", p(6, "banco", d=-.2), x + 250, y - 70, tam=44, risca=p(6, "banco", d=.3))
q.tag("vídeo pronto", p(6, "pronto", d=-.3), x + 250, y + 100, tam=44, risca=p(6, "pronto", d=.1))
q.traco("lampada", p(6, "pronto", d=.4), x + 250, y + 340, 180, lw=5)
q.tag("BestHub, 28/11/2026", p(6, "código"), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(6, "animação", d=-.3), 1, 0, 1.0, dy=60, rot=-.5)

# 7 o Claude achou o próprio slide horrível
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("autocrítica *de IA*", t + .05, x, y - 560, tam=90)
q.conversa("Claude", [("eu", "Gostou do slide?", t + .5),
                      ("ele", "Sinceramente? Tá horrível. Vou refazer.", p(7, "horrível", d=-.4))], t + .35, x - 160, y - 230, 560)
q.gif("025_reacao_olhar_de_reprovacao", p(7, "horrível", d=.3), x + 300, y - 160, 290)
q.resgate("HORRÍVEL", p(7, "horrível", d=.1), x, y + 230, tam=84); i_horr = q.u
q.txt("muito chefe *não tem*", p(7, "chefe", d=-.2), x, y + 420, tam=52)
q.tag("relato do Nikita · Sina, 26/11/2026", p(7, "olhou"), x, y + 560, tam=28)
q.som(p(7, "horrível", d=.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 0, 1.0, dy=-130, rot=-.5); punch(p(7, "horrível"), 2, 0, -60); q.cam(p(7, "autocrítica", d=-.3), 2, 0, 1.0, dy=120, rot=.5)

# 8 quanto custou
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("quanto *custou*?", t + .05, x, y - 560, tam=100)
q.foto("dinheiro", t + .35, x - 280, y - 260, 300, rot=-3)
q.num(90, p(8, "noventa", d=-.2), x + 220, y - 300, pre="US$ ", tam=130, cor=B, d=.3)
q.txt("≈ *R$ 500*", p(8, "quinhentos", d=-.2), x + 220, y - 120, tam=80); i_custo = q.u
q.txt("designer no Brasil:", p(8, "designer", d=-.2), x, y + 120, tam=50)
q.txt("R$ 500 a *R$ 5.000*", p(8, "cinco", d=-.3), x, y + 260, tam=72, cor=R)
q.tag("estimativa do Nikita (API Opus 5.5) · FreelaSemCrise", p(8, "estimou"), x, y + 560, tam=26)
q.som(p(8, "noventa", d=-.2), E + "impact.wav", .12, dur=.8)
q.cam(t, 2, 1, 1.0, dy=-100, rot=.5); q.cam(p(8, "designer", d=-.3), 2, 1, 1.0, dy=80, rot=-.5)

# 9 como abrir: setas, A, F (respiro)
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("abre no *navegador*", t + .05, x, y - 560, tam=90)
q.foto("teclado", t + .35, x, y - 250, 560, rot=1.5)
q.txt("← → avançam", p(9, "setas", d=-.2), x, y + 20, tam=66)
q.txt("*A* = automático", p(9, "automático", d=-.4), x - 230, y + 230, tam=54)
q.txt("*F* = tela cheia", p(9, "cheia", d=-.4), x + 240, y + 360, tam=54)
q.tag("Exame, 05/12/2026", p(9, "navegador"), x, y + 560, tam=28)
q.cam(t, 2, 2, 1.0, dy=-90, rot=-.4); q.cam(p(9, "automático", d=-.3), 2, 2, 1.0, dy=70, rot=.4)

# 10 a parte séria: 26%
x, y = q.cel(3, 2); t = q.ini[10]
q.txt("agora, a parte *séria*", t + .05, x, y - 560, tam=84)
q.traco("calendario", t + .35, x - 300, y - 300, 200, lw=5)
q.txt("*agosto*", p(10, "agosto", d=-.1), x - 300, y - 110, tam=56)
q.num(26, p(10, "vinte", d=-.2), x + 200, y - 230, suf="%", tam=230, cor=R, d=.3); i_26 = q.u
q.txt("do trabalho de pesquisa\nde IA já era do *Claude*", p(10, "trabalho", d=-.2), x, y + 160, tam=50)
q.gif("235_e_olhos", p(10, "mede", d=-.4), x + 300, y + 390, 170)
q.tag("índice interno da Anthropic, ago/2026", p(10, "índice"), x, y + 560, tam=28)
q.som(p(10, "vinte", d=-.2), E + "boom_grave.wav", .14, dur=.6)
q.cam(t, 3, 2, 1.0, dy=-120, rot=.5); punch(p(10, "vinte", d=-.1), 3, 2, -180); q.cam(p(10, "trabalho", d=-.3), 3, 2, 1.0, dy=90, rot=-.5)

# 11 + 12 Meta (Wang) e Amazon
x, y = q.cel(3, 1); t = q.ini[11]
q.txt("o dominó é *real*", t + .05, x, y - 560, tam=96)
q.foto("wang", t + .35, x - 280, y - 260, 280, rot=-2)
q.txt("Alexandr Wang (Meta):\n\"a superinteligência\nestá *chegando*\"", p(11, "meta", d=-.3), x + 230, y - 270, tam=42)
t12 = q.ini[12]
q.foto("amazon", t12 + .1, x - 230, y + 230, 400, rot=2); i_amz = q.u
q.txt("*5 dias* depois:\ntexto · planilha\n· slides", p(12, "dias", d=-.3), x + 270, y + 240, tam=48)
q.tag("Wang, nov/2026 · AWS re:Invent, 30/11/2026", p(11, "novembro"), x, y + 560, tam=26)
q.som(t12 + .1, E + "whoosh.wav", .12, dur=.6)
q.cam(t, 3, 1, 1.0, dy=-150, rot=-.5); q.cam(t12, 3, 1, 1.0, dy=150, rot=.5); punch(p(12, "amazon", d=-.1), 3, 1, 200)

# 13 + 14 linha do tempo + resumindo
x, y = q.cel(3, 0); t = q.ini[13]
q.txt("linha do *tempo*", t + .05, x, y - 560, tam=100)
q.txt("set · Claude ganha *slides*", p(13, "setembro", d=-.2), x, y - 420, tam=48)
q.txt("out · até no plano *grátis*", p(13, "outubro", d=-.2), x, y - 320, tam=48)
q.txt("nov · Nikita *viraliza*", p(13, "viralizou", d=-.4), x, y - 220, tam=48)
q.txt("dez · a *Amazon* abre a dela", p(13, "dezembro", d=-.2), x, y - 120, tam=48)
t14 = q.ini[14]
q.gif("085_robo_real_icub_pegando_caixa", t14 + .3, x - 260, y + 160, 300, base="o estagiário")
q.txt("estagiário que\n*não dorme*", p(14, "estagiário", d=-.2), x + 250, y + 130, tam=58); i_est = q.u
q.resgate("VOCÊ DECIDE", p(14, "decidir", d=-.1), x, y + 390, tam=74)
q.tag("Anthropic (changelog) · AWS · Exame", p(13, "setembro"), x, y + 560, tam=28)
q.som(t14 + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-180, rot=.5); q.cam(t14, 3, 0, 1.0, dy=120, rot=-.5); punch(p(14, "decidir", d=-.1), 3, 0, 200)

# ritmo previsto (1º montar): trechos parados ganham empurrão de câmera na célula da cena
CEL = {0: (0, 0), 1: (0, 1), 2: (0, 2), 3: (1, 2), 4: (1, 2), 5: (1, 1), 6: (1, 0), 7: (2, 0), 8: (2, 1), 9: (2, 2),
       10: (3, 2), 11: (3, 1), 12: (3, 1), 13: (3, 0), 14: (3, 0)}
for k, tm in enumerate((4.7, 10.9, 14.5, 20.6, 22.2, 26.7, 41.6, 53.8, 59.4, 66.3, 68.3, 70.1, 74.8, 76.3, 79.8, 82.3, 84.4, 87.4, 90.0)):
    cn = max(i for i in range(15) if q.ini[i] <= tm); r, c = CEL[cn]
    q.cam(tm, r, c, 1.07, dy=(-140 if k % 2 else 140), rot=(.6 if k % 2 else -.6), d=1.0)

# revelação: o quadro fecha, o fio acende
q.ligar(i_pauta, i_dom); q.ligar(i_exp, i_26); q.ligar(i_custo, i_est)
q.revela(p(14, "seu", d=.1), "o slide ganhou um *estagiário*", tam=170)
# ritmo.py (1º render): revelação e CTA parados -> câmera passeia devagar pelo quadro fechado
import quadro as _qm
tr = q.t_rev
for k, (dt, dx, dy, z) in enumerate(((2.4, -160, -200, .32), (5.0, 170, 150, .31), (8.0, -120, 260, .33),
                                      (11.0, 150, -180, .31), (14.0, 0, 0, .295))):
    q.C.append(dict(t=tr + dt, d=1.6, x=_qm.W / 2 + dx, y=_qm.H / 2 + 80 + dy, z=z, r=(.4 if k % 2 else -.4)))
q.som(p(14, "seu", d=.1), E + "sting.wav", .16, dur=.8)
q.C.sort(key=lambda c: c["t"])
q.salvar(cta=p(15, "segue", d=-.1))
