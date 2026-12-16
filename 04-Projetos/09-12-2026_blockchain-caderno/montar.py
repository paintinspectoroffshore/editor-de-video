# VÍDEO 01 = DNA OFICIAL DO PADRÃO 01 (09/12/2026, aprovado pelo dono). Copie este arquivo para todo vídeo sem estilo pedido.
# Novidades: Quadro(fina=True) = fio de temas vira SETA FINA de caneta (tema → tema: foto, meme, título forte);
#            Quadro(ponte=.85) = na troca de cena a câmera abre e mostra a cena atual + a que surge, depois entra.
#            Desenhos técnicos finos: q.traco("bloco"|"caderno"|"elos"|"elo_quebrado"|"digital"|"cadeado", ..., lw=3).
# Rode da raiz:  python 04-Projetos/09-12-2026_blockchain-caderno/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3250  # 2 linhas × 3 colunas (6 células); a conclusão é a revela
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_SUSTO, M_APONTA, M_CONTA, M_OLHOS = "146_susto_homem_apavorado_gesticulando", "186_rindo_cachorro_apontando_e_rindo", "209_confuso_coala_fazendo_contas", "235_e_olhos"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    """seta de fluxo FINA (causa → resultado)"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: o Bitcoin é um caderno que ninguém apaga
x, y = q.cel(0, 0); t = 0
q.txt("o Bitcoin é\num *caderno*", 0, x, y - 575, tam=92, tema=True)
q.foto("caderno", .3, x - 230, y - 110, 400, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.balao("salva esse vídeo!", .45, x + 280, y - 360)
q.car("INAPAGÁVEL", .7, x + 270, y - 150, tam=54, rot=8)
q.traco("globo", p(0, "mundo", d=-.2), x + 300, y + 110, 200, lw=3)
seta(p(0, "consegue", d=-.2), [[x + 200, y + 200], [x + 60, y + 270], [x - 70, y + 290]])
q.foto("borracha", p(0, "apagar", d=-.35), x - 250, y + 320, 270, rot=8, tema=True)
q.add("xis", p(0, "apagar", d=.05), x - 250, y + 320, s=150)
q.txt("ninguém\n*apaga*", p(0, "apagar", d=-.1), x + 260, y + 300, tam=62)
# 09/12/2026 (teste do dono): 0–6 s com UM movimento contínuo (sem punch-in, sem sobe-desce): desliza devagar
# na diagonal por cima da foto e do painel e emenda direto na cena 2 (liso=1: sem abrir a câmera na passagem)
q.deslize(0, 0, 0, 3.5)  # câmera contínua (padrão do vídeo 01)
q.som(p(0, "apagar"), E + "hit.wav", .14, dur=.5)

# 1 caderno de fiado da padaria: arrancou a página → dívida some... ou dobra
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o caderno de *fiado*", t + .05, x, y - 560, tam=94, tema=True)
q.foto("padaria", t + .35, x - 250, y - 230, 420, rot=-2, tema=True)
q.add("cartao", p(1, "fiado", d=-.1), x + 260, y - 290, w=420, pad=26, tam=34, titulo="FIADO", ct=R, rot=2,
      linhas=["Zé: R$ 12,50", "Ana: R$ 8,00"])
q.traco("caderno", p(1, "página", d=-.3), x + 270, y + 20, 200, lw=3)
q.add("xis", p(1, "arranca", d=.1), x + 270, y + 20, s=170)
q.som(p(1, "arranca"), E + "whoosh.wav", .12, dur=.5)
seta(p(1, "dívida", d=-.3), [[x + 140, y + 130], [x + 20, y + 200], [x - 90, y + 240]])
q.gif(M_SUSTO, p(1, "dobra", d=-.45), x - 260, y + 320, 330, base="minha dívida dobrou?!", tema=True)
q.txt("some...\nou *dobra*", p(1, "some", d=-.1), x + 270, y + 290, tam=62)
q.tag("exemplo nosso · caderno de papel = 1 dono só", p(1, "dono"), x, y + 560, tam=26)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 o caderno do Bitcoin tem cópia em mais de 20 mil computadores no mundo
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*20 mil* cópias", t + .05, x, y - 560, tam=104, tema=True)
q.foto("servidores", t + .35, x - 250, y - 160, 380, rot=-2, tema=True)
for k in range(6):
    q.traco("caderno", p(2, "cópia", d=-.25) + k * .08, x + 150 + (k % 3) * 125, y - 330 + (k // 3) * 150, 110, lw=2)
seta(p(2, "computadores", d=-.35), [[x + 280, y - 70], [x + 230, y + 30], [x + 160, y + 110]], cor=B)
q.num("+20 mil", p(2, "20", d=-.15), x - 250, y + 120, tam=120, cor=R)
q.add("elipse", p(2, "mil", d=.1), x - 250, y + 180, rx=260, ry=95, cor=R, lw=5, d=.4)
q.txt("computadores", p(2, "computadores", d=-.1), x - 250, y + 300, tam=44)
q.foto("terra", p(2, "mundo", d=-.4), x + 240, y + 290, 320, tema=True)
q.som(p(2, "20", d=-.15), E + "impact.wav", .14, dur=.6)
q.tag("nós alcançáveis · Bitnodes, fev/2026 · estimativa", p(2, "computadores"), x, y + 560, tam=26)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "mil", d=-.1), 0, 2, 1.15, dx=-180, dy=60, d=.3); q.cam(p(2, "mundo", d=-.3), 0, 2, 1.0, dy=90)

# 3 a cada 10 min nasce um bloco, com a impressão digital do anterior
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*10 min* = 1 bloco", t + .05, x, y - 560, tam=100, tema=True)
for k in range(3):
    bx = x - 330 + k * 330
    q.traco("bloco", t + .35 + k * .35, bx, y - 260, 230, lw=3, **({"tema": True} if k == 0 else {}))
    if k: seta(t + .55 + k * .35, [[bx - 220, y - 250], [bx - 120, y - 250]], cor=B, lw=3, d=.25)
q.add("cota", p(3, "10", d=-.1), x - 440, y - 110, x2=x - 220, y2=y - 110, ext=25)
q.txt("≈10 min", p(3, "minutos", d=-.1), x - 330, y - 95, tam=40, cor=B)
q.add("elipse", p(3, "nova", d=-.05), x + 330, y - 260, rx=150, ry=150, cor=R, lw=5, d=.35)
q.foto("digital", p(3, "impressão", d=-.4), x - 260, y + 290, 300, rot=-3, tema=True)
q.traco("digital", p(3, "digital", d=-.2), x + 10, y + 270, 150, lw=2, cor=R)
seta(p(3, "anterior", d=-.4), [[x + 120, y + 130], [x + 70, y + 40], [x + 0, y - 120]])
q.txt("impressão digital\n= *hash*", p(3, "anterior", d=-.2), x + 300, y + 230, tam=42)
q.tag("~1 bloco a cada 10 min · CoinDesk Brasil · Money Times", p(3, "bloco"), x, y + 560, tam=26)
q.som(t + .35, E + "tick.wav", .12, dur=.3); q.som(t + .7, E + "tick.wav", .12, dur=.3); q.som(t + 1.05, E + "tick.wav", .12, dur=.3)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "impressão", d=-.4), 1, 2, 1.0, dy=90)

# 4 mudou um número → a impressão muda → a corrente quebra → todo mundo vê
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("mudou? *quebrou*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("corrente", t + .35, x - 250, y - 230, 400, rot=2, tema=True)
q.tag("5 BTC", p(4, "número", d=-.2), x + 170, y - 350, tam=40, risca=p(4, "número", d=.2))
q.txt("*50* BTC", p(4, "número", d=.25), x + 390, y - 375, tam=44)
q.traco("elo_quebrado", p(4, "corrente", d=-.3), x + 270, y - 140, 290, lw=3)
q.car("FRAUDE!", p(4, "quebra", d=-.05), x + 270, y + 70, tam=62, rot=-7)
seta(p(4, "todo", d=-.35), [[x + 130, y + 150], [x + 20, y + 210], [x - 90, y + 240]])
q.gif(M_APONTA, p(4, "todo", d=-.25), x - 260, y + 320, 330, base="a rede inteira vendo", tema=True)
q.txt("todo mundo\n*vê*", p(4, "vê", d=-.25), x + 270, y + 280, tam=70)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "quebra", d=-.1), 1, 1, 1.15, dx=200, dy=-140, d=.25); q.cam(p(4, "todo", d=-.35), 1, 1, 1.0, dy=90, d=.4)

# 5 pra trapacear: reescrever 979.422 páginas mais rápido que o planeta inteiro
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("pra *trapacear*...", t + .05, x, y - 560, tam=100, tema=True)
q.gif(M_CONTA, t + .35, x - 280, y - 250, 320, base="reescrevendo tudo", tema=True)
q.num("979.422", p(5, "980", d=-.15), x + 230, y - 380, tam=110, cor=R)
q.txt("páginas desde 2009", p(5, "páginas", d=-.1), x + 230, y - 200, tam=40)
q.add("elipse", p(5, "páginas", d=.1), x + 230, y - 300, rx=290, ry=130, cor=R, lw=5, d=.4)
q.som(p(5, "980", d=-.15), E + "impact.wav", .14, dur=.6)
seta(p(5, "rápido", d=-.35), [[x + 230, y - 140], [x + 230, y - 95]], cor=B, lw=3)
q.traco("multidao", p(5, "planeta", d=-.3), x + 230, y + 70, 300, lw=3)
q.txt("o planeta *inteiro*\njunto", p(5, "inteiro", d=-.15), x + 230, y + 240, tam=50)
q.tag("blockchain.info · 09/12/2026", p(5, "páginas"), x - 250, y + 60, tam=26)
q.foto("cofre", p(6, "cofre", d=-.35), x - 250, y + 330, 290, rot=-4, tema=True)
q.add("xis", p(6, "cofre", d=.15), x - 250, y + 330, s=150)
q.txt("não é\num *cofre*", p(6, "segredo", d=-.1), x + 230, y + 420, tam=52)
q.som(p(6, "cofre"), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "980", d=-.3), 1, 0, 1.15, dx=180, dy=-230, d=.3)
q.cam(p(5, "planeta", d=-.5), 1, 0, 1.0, dy=40, d=.5); q.cam(p(6, "segredo", d=-.3), 1, 0, 1.05, dy=150, d=.5)

# 6 conclusão = revela: o mundo todo vigiando o mesmo caderno (o fio acende em vermelho)
tr = p(6, "mundo", d=-.2)
q.revela(tr, "o mundo todo *vigia* o caderno", tam=150)
q.gif(M_OLHOS, tr + 1.4, 1650, 2950, 280, fio=False)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(7, "segue", d=-.1))
