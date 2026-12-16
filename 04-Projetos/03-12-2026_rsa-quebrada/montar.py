# Padrão 01 + Fala real (01-B). Rode: python padrao01.py previa rsa-quebrada
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
F_FALA, F_CTA = 7, 10
_k = -1


def cena(f, titulo, tam=110, meio=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36)
    if f: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)


# 0 gancho: quebraram o RSA?
cena(0, "quebraram o *RSA*?", 120, meio=p(0, "bitcoin", d=-.3))
q.imp("p_exame.jpg", -1, x - 150, y - 170, 600, rot=-2, leg="Exame, 03/12/2026", tl=28, ima=VM)
q.foto("cadeado", .35, x + 340, y - 150, 190, rot=6, bug=True)
q.car("BOATO?", p(0, "boato", d=-.1), x + 250, y + 130, tam=80, rot=-8)
q.foto("bitcoin", p(0, "bitcoin", d=-.2), x - 300, y + 330, 260, rot=-4)
q.num(14, p(0, "despencou", d=-.1), x + 120, y + 270, pre="−", suf="%", tam=170, cor=R, d=.25)
q.txt("em 1 dia", p(0, "catorze", d=.2), x + 120, y + 445, tam=48, centro=True)
q.tag("InfoMoney, 03/12/2026", p(0, "catorze", d=.3), x - 300, y + 520, tam=28)
# 1 o que é RSA
cena(1, "o que é *RSA*?", meio=p(1, "desfazer", d=-.3))
q.txt("cadeado de *matemática*", t + .3, x, y - 420, tam=74, centro=True, vel=40)
q.txt("17 × 19 = *323*", p(1, "multiplicar", d=-.1), x - 230, y - 250, tam=72, cor=B)
q.tag("fácil", p(1, "fácil", d=-.1), x - 230, y - 140, tam=50, rot=-3, ima=VD)
q.txt("323 = ? × ?", p(1, "desfazer", d=-.1), x + 250, y - 250, tam=72, cor=R)
q.tag("milhões de anos*", p(1, "milhões", d=-.1), x + 250, y - 115, tam=42, rot=3, ima=VM)
q.txt("*com números de 617 dígitos", p(1, "anos", d=.2), x + 200, y - 50, tam=34, centro=True, cor="cinza")
for k, (nome, w, leg) in enumerate((("globo", "sites", "sites"), ("dinheiro", "bancos", "bancos"), ("pessoa", "senhas", "senhas"))):
    tt = p(1, w, d=-.15)
    q.traco(nome, tt, x - 330 + k * 330, y + 120, 220, lw=5, d=.8, cor=(B, G, R)[k])
    q.txt(leg, tt + .2, x - 330 + k * 330, y + 300, tam=56, centro=True, cor=(B, G, R)[k], vel=40)
q.tag("Olhar Digital, 30/11/2026", p(1, "senhas", d=.3), x, y + 515, tam=30)
# 2 o boato
cena(2, "o *boato* de domingo", meio=p(2, "musk", d=-.3))
q.imp("p_olhar.jpg", t + .35, x - 170, y - 200, 560, rot=-1.5, leg="Olhar Digital, 30/11/2026", tl=28)
q.tag("laboratório sem nome", p(2, "laboratório", d=-.1), x + 260, y - 330, tam=40, rot=4, ima=CZ)
q.car("SEM PROVA", p(2, "prova", d=-.1), x + 250, y - 130, tam=70, rot=-7)
q.foto("musk", p(2, "musk", d=-.2), x - 290, y + 310, 330, rot=-3)
q.balao("ouvi de algumas pessoas", p(2, "ouviu", d=-.1), x + 80, y + 170, tam=54, rabo="20%")
q.gif("139_medo_mulher_gritando_no_cinema", p(2, "pânico", d=-.3), x + 290, y + 380, 330, rot=3, base="o mercado:")
# 3 quem reagiu
cena(3, "quem *reagiu*", meio=p(3, "cloudflare", d=-.3))
q.traco("bandeira", p(3, "alemanha", d=-.2), x - 330, y - 320, 220, lw=5, d=.8, cor=G)
q.txt("Alemanha\n*investiga*", p(3, "alemanha"), x - 330, y - 130, tam=58, centro=True, vel=40)
q.traco("servidor", p(3, "nsa", d=-.2), x + 250, y - 320, 200, lw=5, d=.8, cor=B)
q.txt("NSA: migrem\n*sem ameaça imediata*", p(3, "nsa", d=.2), x + 250, y - 130, tam=50, centro=True, vel=40)
q.traco("pessoa", p(3, "chefe", d=-.2), x - 260, y + 280, 280, lw=5, d=.8, cor=AM)
q.tag("Matthew Prince · CEO da Cloudflare", p(3, "cloudflare", d=-.1), x - 120, y + 450, tam=34, rot=-2, ima=AM)
q.balao("não ignore isso", p(3, "ignore", d=-.2), x + 250, y + 200, tam=64, rabo="15%")
q.tag("Livecoins e CNBC, 02–03/12/2026", p(3, "ignore", d=.4), x + 260, y + 540, tam=26)
# 4 bitcoin
cena(4, "e o *Bitcoin*?", meio=p(4, "caiu", d=-.3))
q.imp("p_infomoney.jpg", t + .35, x - 180, y - 200, 560, rot=2, leg="InfoMoney, 03/12/2026", tl=28)
q.txt("usa *curva elíptica*", p(4, "curva", d=-.1), x + 280, y - 360, tam=52, centro=True, vel=40)
q.tag("prima do RSA", p(4, "prima", d=-.1), x + 280, y - 260, tam=46, rot=3, ima=VM)
q.tag("US$ 56 mil", p(4, "cinquenta", d=-.1), x - 230, y + 170, tam=64, risca=p(4, "um", d=.1), ima=CZ)
q.lin(p(4, "um", d=-.1), [[x - 60, y + 180], [x + 60, y + 250]], lw=8, seta=True, d=.3, cor=R)
q.txt("US$ *51 mil*", p(4, "um", d=.1), x + 250, y + 230, tam=90, vel=30)
q.car("MENOR EM 2 ANOS", p(4, "menor", d=-.1), x - 120, y + 420, tam=60, rot=-5)
q.gif("154_dor_senhor_sorrindo_montanha_russa", p(4, "anos", d=-.2), x + 340, y + 450, 230, rot=4, topo="o holder:")
# 5 ações
cena(5, "quem *caiu* e quem *subiu*", meio=p(5, "comemorou", d=-.3))
for k, (w, nome, v) in enumerate((("coinbase", "Coinbase", "−11%"), ("strategy", "Strategy", "−17%"))):
    tt = p(5, w, d=-.1)
    q.tag(nome, tt, x - 280, y - 390 + k * 230, tam=54, rot=(-1) ** k * 2, ima=CZ)
    q.txt("*" + v + "*", tt + .15, x - 280, y - 300 + k * 230, tam=68, centro=True, vel=30)
q.traco("grafico", p(5, "cadeado", d=-.2), x + 280, y - 310, 260, lw=5, d=.8, cor=VD)
q.txt("quem vende\n*cadeado*", p(5, "cadeado"), x + 280, y - 130, tam=54, centro=True, vel=40)
for k, (w, nome, v) in enumerate((("cloudflare", "Cloudflare", "+15%"), ("crowdstrike", "CrowdStrike", "+14%"), ("ionq", "IonQ", "+20%"))):
    tt = p(5, w, d=-.1)
    q.tag(nome + "  " + v, tt, x - 220, y + 90 + k * 130, tam=48, rot=(-1) ** k * 2, ima=VD)
q.gif("122_engracado_homem_rindo_para_o_alto", p(5, "comemorou", d=-.1), x + 300, y + 260, 320, rot=3)
q.tag("Stock Titan e CNBC · 03/12/2026, durante o pregão", p(5, "vinte", d=.3), x, y + 515, tam=28)
# 6 o aviso é antigo
cena(6, "o aviso não é *novo*")
q.traco("calendario", t + .35, x - 230, y - 250, 360, lw=5, d=1.0, cor=R)
q.txt("*out/2025*", p(6, "outubro", d=-.1), x + 240, y - 300, tam=100, vel=30)
q.tag("Sundar Pichai · CEO do Google", p(6, "google", d=-.2), x, y + 60, tam=54, rot=-2, ima=AZ)
q.txt("no palco, com Marc Benioff", p(6, "google", d=.3), x, y + 190, tam=48, centro=True, cor="cinza")
q.lin(p(6, "passado", d=-.1), [[x + 200, y + 300], [x + 380, y + 520]], lw=8, seta=True, d=.3, cor=R)
# 7 FALA REAL: Pichai
cena(F_FALA, "nas palavras *dele*")
t0 = q.ini[F_FALA] + .05
q.fala("pichai", t0, x, y - 70, 800, ini=1.1, dur=8.1, moldura="tv", nome="Sundar Pichai", cargo="CEO do Google",
       fonte="Dreamforce · out/2025 · dublado pelo YouTube", tf=28, px=50, py=40,
       leg=[(.05, 2.8, "Acho que em 3 a 5 anos teremos aquele momento"),
            (2.8, 8.1, "em que, do ponto de vista criptográfico, teremos que nos adaptar à quântica. Com certeza.")])
for k, (rel, nome, leg) in enumerate(((.7, "relogio", "3 a 5 anos"), (4.9, "chip", "criptografia"), (6.8, "brilho", "quântica"))):
    q.traco(nome, t0 + rel, x - 330 + k * 330, y + 380, 200, lw=4, d=.8, cor=(R, B, G)[k])
    q.txt(leg, t0 + rel + .3, x - 330 + k * 330, y + 500, tam=44, centro=True, cor=(R, B, G)[k], vel=40)
q.cam(t0 + 1.2, *((_k // 3), (_k % 3 if (_k // 3) % 2 == 0 else 2 - _k % 3)), 1.06, d=3.5, dy=-20)
# 8 coletar agora, decifrar depois
cena(8, "coletar agora,\n*decifrar depois*", 92, meio=p(8, "abrem", d=-.3))
q.imp("servidor.jpg", t + .35, x - 230, y - 200, 480, rot=-2, leg="seus dados guardados hoje", tl=28)
q.tag("hoje", p(8, "hoje", d=-.1), x - 230, y + 70, tam=64, rot=-3, ima=CZ)
q.lin(p(8, "abrem", d=-.2), [[x - 60, y - 100], [x + 100, y - 100]], lw=8, seta=True, d=.3, cor=R)
q.foto("quantico", p(8, "quântica", d=-.3), x + 280, y - 180, 340, rot=3)
q.tag("amanhã", p(8, "chegar", d=-.1), x + 280, y + 70, tam=64, rot=3, ima=VM)
q.gif("137_medo_zumbi_na_paisagem", p(8, "chegar", d=.1), x, y + 350, 360, rot=-2, base="a quântica vindo")
q.tag("Exame, 03/12/2026", p(8, "chegar", d=.5), x, y + 515, tam=30)
# 9 resumo
cena(9, "*resumo*", meio=p(9, "corrida", d=-.3))
q.car("RSA NÃO CAIU", p(9, "caiu", d=-.15), x, y - 380, tam=78, rot=-4)
q.gif("174_inteligente_gato_de_oculos_corrigindo", p(9, "resumo", d=.1), x + 340, y + 420, 230, rot=4)
q.txt("mas a *corrida* começou", p(9, "corrida", d=-.1), x, y - 140, tam=70, centro=True, vel=40)
q.tag("padrões novos do NIST: desde 2024", p(9, "trocar", d=-.1), x, y + 0, tam=40, rot=-2, ima=AZ)
q.foto("cadeado", p(9, "cadeado", d=-.2), x - 330, y + 330, 180, rot=-5)
q.balao("e o seu banco, já trocou?", p(9, "banco", d=-.2), x + 40, y + 200, tam=56, rabo="12%")
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "troque o *cadeado*", tam=230)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=75.0)
