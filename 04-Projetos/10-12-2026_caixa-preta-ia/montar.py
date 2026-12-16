# Padrão 01 (chega_seta) · caixa preta da IA · 12 falas, 4 linhas × 3 colunas
# Rode da raiz:  python 04-Projetos/10-12-2026_caixa-preta-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_MAOS, M_JOINHA, M_SURPRESA, M_DESCONF = "004_reacao_homem_maos_na_cabeca", "155_dor_senhor_dois_joinhas", "018_reacao_mulher_surpresa", "029_reacao_homem_desconfiado"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: ninguém sabe como a IA pensa
x, y = q.cel(0, 0)
q.txt("ninguém sabe como\na IA *pensa*", 0, x, y - 520, tam=90, tema=True)
q.foto("caixa_preta", .3, x - 230, y - 60, 400, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("NINGUÉM SABE", .8, x + 250, y - 200, tam=54, rot=8)
q.traco("cerebro", p(0, "pensa", d=-.5), x + 250, y + 90, 230, lw=3)
q.txt("?", p(0, "pensa", d=-.2), x + 250, y + 90, tam=120, cor=R)
q.txt("a caixa-preta\né *laranja*", p(0, "admite", d=-.2), x - 230, y + 290, tam=46)
seta(p(0, "direito", d=-.3), [[x + 150, y + 200], [x + 20, y + 270], [x - 40, y + 300]])
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "ninguém"), E + "hit.wav", .14, dur=.5)

# 1 bilhões de peças
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("bilhões de *peças*", t + .05, x, y - 560, tam=96, tema=True)
q.traco("cerebro", t + .5, x - 250, y - 200, 250, lw=3, tema=True)
q.num("175 bi", p(1, "bilhões", d=-.15), x + 260, y - 200, tam=110, cor=R)
q.add("elipse", p(1, "bilhões", d=.25), x + 260, y - 160, rx=230, ry=95, cor=R, lw=5, d=.8)
q.tag("GPT-3 (2020) · OpenAI", p(1, "bilhões", d=.5), x + 260, y - 40, tam=26)
q.txt("aperta o botão\n*funciona*", p(1, "botão", d=-.2), x - 250, y + 150, tam=52)
q.txt("e ninguém\nexplica *por quê*", p(1, "explicam", d=-.3), x + 230, y + 250, tam=52)
q.add("xis", p(1, "explicam", d=.3), x + 230, y + 250, s=170, d=.7)
seta(p(1, "funciona", d=-.4), [[x - 160, y + 220], [x - 30, y + 290], [x + 40, y + 340]], cor=B)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 caixa preta
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a *caixa preta*", t + .05, x, y - 560, tam=100, tema=True)
q.txt("ENTRA", t + .5, x - 340, y - 80, tam=64, cor=B, tema=True)
q.txt("*???*", p(2, "mistério", d=-.6), x, y - 80, tam=110)
q.txt("SAI", p(2, "sai", d=-.1), x + 340, y - 80, tam=64, cor=B)
q.lin(p(2, "entra", d=-.1), [[x - 250, y - 80], [x - 120, y - 80]], cor=B, lw=4, d=.5, seta=True)
q.lin(p(2, "sai", d=-.3), [[x + 120, y - 80], [x + 250, y - 80]], cor=B, lw=4, d=.5, seta=True)
q.foto("caixa_preta", t + .3, x, y + 180, 300, rot=2)
q.car("MISTÉRIO", p(2, "mistério", d=-.1), x + 250, y + 330, tam=50, rot=-7)
q.gif(M_MAOS, p(2, "mistério", d=-.2), x - 260, y + 340, 260, tema=True)
q.som(p(2, "mistério", d=-.05), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "vê", d=-.3), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 husky vs lobo
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*lobo* ou *husky*?", t + .05, x, y - 560, tam=96, tema=True)
q.imp("husky.jpg", t + .5, x - 260, y - 190, 370, rot=-3, tema=True)
q.foto("lobo", p(3, "lobo", d=-.3), x + 260, y - 190, 370, rot=3, tema=True)
q.num("2016", p(3, "dois", d=-.4), x, y + 90, tam=96, cor=B)
q.txt("quase tudo *certo*", p(3, "acertava", d=-.2), x, y + 310, tam=64)
q.add("elipse", p(3, "gênio", d=-.1), x, y + 300, rx=360, ry=85, cor=R, lw=5, d=.9)
q.tag("Ribeiro, Singh e Guestrin · KDD 2016", p(3, "experimento", d=.2), x, y + 560, tam=26)
q.som(p(3, "gênio"), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "acertava", d=-.4), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 detector de neve
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("era um detector\nde *neve*", t + .05, x, y - 540, tam=84, tema=True)
q.imp("neve.jpg", p(4, "neve", d=-.5), x - 240, y - 150, 380, rot=-2, tema=True)
q.car("TINHA NEVE\n= LOBO", p(4, "lobo", d=-.1), x + 250, y - 190, tam=48, rot=7)
q.gif(M_JOINHA, p(4, "detector", d=-.4), x + 250, y + 120, 280, tema=True)
q.add("xis", p(4, "olhava", d=.1), x - 240, y - 150, s=190, d=.7)
q.txt("de *propósito*,\npra provar", p(4, "propósito", d=-.1), x - 240, y + 200, tam=48)
seta(p(4, "olhava", d=-.2), [[x - 130, y + 270], [x + 20, y + 340], [x + 120, y + 330]], cor=B)
q.som(p(4, "detector", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "olhava", d=-.5), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 jogada 37
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("a jogada *37*", t + .05, x, y - 560, tam=100, tema=True)
q.imp("go.jpg", t + .5, x - 250, y - 190, 380, rot=-2, tema=True)
q.foto("leesedol", p(5, "Lee", d=-.3), x + 260, y - 220, 330, rot=3, tema=True)
q.tag("AlphaGo × Lee Sedol · Seul, 2016", p(5, "Lee", d=.4), x + 260, y - 40, tam=26)
q.num("1 em 10 mil", p(5, "mil", d=-.5), x - 250, y + 150, tam=84, cor=R)
q.add("elipse", p(5, "mil", d=.1), x - 250, y + 190, rx=300, ry=85, cor=R, lw=5, d=.9)
q.gif(M_SURPRESA, p(5, "erro", d=-.3), x + 250, y + 270, 280, tema=True)
q.txt("era *genial*", p(5, "genial", d=-.1), x - 240, y + 350, tam=60)
q.som(p(5, "mil", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "erro", d=-.4), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 genial ou boba
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("genial ou *boba*?", t + .05, x, y - 560, tam=96, tema=True)
q.traco("lampada", t + .5, x - 260, y - 200, 220, lw=3, cor=R, tema=True)
q.txt("*ou*", p(6, "ou", d=-.1), x, y - 200, tam=80, cor=B)
q.traco("engrenagem", p(6, "boba", d=-.4), x + 260, y - 200, 220, lw=3, tema=True)
q.txt("só dá pra saber\n*depois*", p(6, "depois", d=-.4), x, y + 130, tam=64)
q.car("SURPRESA!", p(6, "boba", d=.1), x + 250, y + 340, tam=52, rot=-6)
q.traco("relogio", p(6, "descobre", d=-.2), x - 250, y + 340, 170, lw=3)
seta(p(6, "descobre", d=-.3), [[x - 180, y + 260], [x - 60, y + 220], [x + 20, y + 190]], cor=B)
q.som(p(6, "ou", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "depois", d=-.5), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 Amodei
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("o chefe da *Anthropic*", t + .05, x, y - 560, tam=72, tema=True)
q.foto("amodei", t + .5, x - 250, y - 170, 360, rot=-2, tema=True)
q.car("INÉDITO", p(7, "inédito", d=-.2), x + 260, y - 280, tam=62, rot=7)
q.txt("nunca antes na\n*história da tecnologia*", p(7, "história", d=-.3), x + 250, y - 70, tam=40)
q.tag("Amodei · ensaio, abr. 2025", p(7, "Dario", d=.3), x - 200, y + 80, tam=26)
q.txt("criadores\n*não entendem*", p(7, "entendem", d=-.3), x, y + 290, tam=62)
q.add("elipse", p(7, "entendem", d=.1), x, y + 290, rx=300, ry=110, cor=R, lw=5, d=.9)
seta(p(7, "criação", d=-.3), [[x - 170, y + 80], [x - 90, y + 170], [x - 60, y + 200]])
q.som(p(7, "inédito", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "entendem", d=-.5), 2, 1, 1.0, dy=90, d=1.8, e="lin")

# 8 decidindo a sua vida
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("decidindo a *sua vida*", t + .05, x, y - 560, tam=84, tema=True)
q.traco("cifrao", p(8, "crédito", d=-.3), x - 300, y - 220, 190, lw=3, tema=True)
q.txt("*crédito*", p(8, "crédito", d=.0), x - 330, y - 40, tam=44)
q.traco("pessoa", p(8, "diagnóstico", d=-.3), x, y - 220, 200, lw=3)
q.txt("*diagnóstico*", p(8, "diagnóstico", d=.0), x + 10, y + 30, tam=44)
q.traco("calendario", p(8, "emprego", d=-.3), x + 320, y - 220, 190, lw=3)
q.txt("*emprego*", p(8, "emprego", d=.0), x + 320, y - 40, tam=44)
q.gif(M_DESCONF, p(8, "emprego", d=.2), x, y + 290, 290, tema=True)
q.add("xis", p(8, "emprego", d=.8), x, y - 130, s=200, d=.7)
q.som(p(8, "crédito", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "emprego", d=-.4), 2, 2, 1.0, dy=90, d=1.8, e="lin")

# 9 interpretabilidade
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("*interpretabilidade*", t + .05, x, y - 560, tam=78, tema=True)
q.foto("ressonancia", t + .5, x - 250, y - 170, 380, rot=-2, tema=True)
q.traco("cerebro", p(9, "cérebro", d=-.3), x + 260, y - 200, 230, lw=3, tema=True)
q.txt("*ressonância*\npara a máquina", p(9, "ressonância", d=-.2), x - 250, y + 140, tam=50)
q.car("ABRIR A\nCAIXA", p(9, "abrir", d=-.1), x + 260, y + 80, tam=48, rot=6)
q.tag("meta da Anthropic: 2027", p(9, "pensa", d=-.5), x + 260, y + 290, tam=26)
seta(p(9, "pensa", d=-.3), [[x - 120, y + 250], [x + 10, y + 310], [x + 120, y + 300]])
q.som(p(9, "abrir", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "pensa", d=-.4), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "entraria", d=-.5)
q.revela(tr, "você *entraria*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
