# Padrão 01 (Quadro), 7 células + revela. Rode da raiz: python 04-Projetos/01-12-2026_netflix-jellyfin/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "JELLYFIN", 6, 7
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


# 0 três streamings
cena(0, "3 streamings e *nada*", 110, p(0, "nada", d=-.6))
q.imp("p_controle.jpg", t + .35, x - 210, y - 230, 540, rot=-2, ima=VM)
for k, s in enumerate(("assinatura 1", "assinatura 2", "assinatura 3")):
    q.tag(s, p(0, "três", d=-.1 + k * .25), x + 330, y - 400 + k * 115, tam=46, rot=(-1) ** k * 2, ima=(VM, AZ, AM)[k])
q.gif("028_reacao_cantor_cansado", p(0, "nada", d=-.3), x - 230, y + 300, 360, rot=-2)
q.txt("2 horas escolhendo\n*0 minutos* assistindo", p(0, "assistir", d=-.2), x + 250, y + 130, tam=46, vel=44)
# 1 catálogo
cena(1, "*saiu* do catálogo", 116, p(1, "catálogo", d=-.2))
q.imp("p_tv.jpg", t + .35, x - 210, y - 200, 480, rot=-2)
q.gif("010_reacao_garoto_triste", p(1, "série", d=-.1), x + 300, y - 230, 300, rot=3, topo="minha série")
q.car("SAIU DO CATÁLOGO", p(1, "saiu", d=-.1), x, y + 230, tam=70, rot=-6)
# 2 Jellyfin
cena(2, "sua *Netflix particular*", 100, p(2, "estrelas", d=-.6))
q.imp("p_jf.jpg", t + .35, x, y - 150, 860, rot=1.5, leg="tela inicial do Jellyfin", tl=24, ima=VM)
q.imp("p_github.jpg", p(2, "estrelas", d=-.5), x + 40, y + 330, 620, rot=-2, ima=AZ)
q.tag("Jellyfin", p(2, "netflix", d=-.6), x - 340, y + 150, tam=56, rot=-4, ima=VD)
# 3 organiza
cena(3, "tudo *organizado*", 116, p(3, "capa", d=-.5))
q.imp("p_jf2.jpg", t + .35, x, y - 150, 860, rot=-1.5, leg="sua biblioteca, com capa", tl=24, ima=AZ)
for k, (w, s) in enumerate((("filmes", "filmes"), ("séries", "séries"), ("músicas", "músicas"))):
    q.tag(s, p(3, w, d=-.2), x - 340 + k * 340, y + 150, tam=50, rot=(-1) ** k * 2, ima=(VM, AZ, VD)[k])
q.imp("p_jf3.jpg", p(3, "sinopse", d=-.3), x, y + 390, 540, rot=2, leg="capa, sinopse e elenco", tl=22, ima=VM)
# 4 qualquer tela (chat em mockup de celular)
cena(4, "em *qualquer tela*", 116, p(4, "casa", d=-.6))
for k, w in enumerate(("tv", "celular", "navegador")):
    q.tag(w.upper() if w == "tv" else w, p(4, w, d=-.2), x - 300, y - 400 + k * 125, tam=58, rot=(-1) ** k * 2, ima=(AZ, VM, VD)[k])
q.foto("cel_mae", t + .35, x + 250, y + 40, 320, rot=3)
q.foto("cel_mae2", p(4, "navegador", d=-.1), x + 250, y + 40, 320, rot=3)
q.car("ATÉ FORA DE CASA", p(4, "fora", d=-.2), x - 200, y + 120, tam=48, rot=-5)
# 5 gratuito
cena(5, "*100%* gratuito", 116, p(5, "gratuito", d=-.8))
for k, (w, s) in enumerate((("anúncio", "anúncio"), ("premium", "plano premium"), ("vigiando", "alguém vigiando"))):
    tt = p(5, w, d=-.2)
    q.tag(s, tt, x - 200, y - 330 + k * 130, tam=56, rot=(-1) ** k * 2, ima=CZ)
    q.add("xis", tt + .25, x - 200, y - 290 + k * 130, s=90, lw=11, d=.2)
q.num(100, p(5, "cem", d=-.15), x + 300, y - 360, suf="%", tam=150, cor=R, d=.5)
q.txt("grátis", p(5, "gratuito", d=-.2), x + 300, y - 170, tam=80)
q.gif("193_rindo_gargalhada_de_corpo_todo", p(5, "gratuito", d=.1), x, y + 240, 380, rot=-2, topo="cancelei tudo")
# 6 comenta (carimbo + print + seta)
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(150, int(940 / (.8 * len(NOME)))), rot=-3)
q.tag("link no seu direct", p(F_COM, "link", d=-.3), x - 190, y - 120, tam=54, rot=-2, ima=VM)
q.lin(p(F_COM, "link", d=.1), [[x - 20, y - 90], [x + 140, y + 10]], lw=9, seta=True, d=.3, cor=R)
q.imp("p_jf3.jpg", p(F_COM, "envio", d=-.2), x + 200, y + 180, 560, rot=3, ima=AZ)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *JELLYFIN*", tam=250)
q.C[-1]["z"] = .32
a, b = q.cel(2, 1); q.imp("p_github.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 2); q.imp("p_jf2.jpg", tr + .6, a, b - 150, 820, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
