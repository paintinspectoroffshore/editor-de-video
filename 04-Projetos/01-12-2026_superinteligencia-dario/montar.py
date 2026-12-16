# Padrão 01 + bloco "Fala real" (teste). Rode: python padrao01.py previa superinteligencia-dario
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
F_FALA, F_CTA = 2, 5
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


# 0 gancho: já marcou a data
cena(0, "a *data* da superinteligência", 104, p(0, "marcou", d=-.4))
q.traco("relogio", 0, x - 250, y - 190, 400, lw=5, d=1.2)
q.tag("CEO de gigante da IA", .2, x + 250, y - 300, tam=44, rot=3, ima=VM)
q.car("DATA MARCADA", p(0, "marcou", d=-.1), x - 200, y + 130, tam=54, rot=-6)
q.gif("050_robo_filme_eu_robo_olhos_vermelhos", .15, x + 250, y + 230, 360, rot=2)
# 1 país de gênios num data center
cena(1, "um *país de gênios*", 116, p(1, "fevereiro", d=-.8))
for k, (w, nome, leg) in enumerate((("pais", "bandeira", "um país"), ("genios", "lampada", "de gênios"), ("data", "servidor", "num data center"))):
    tt = p(1, w, d=-.15)
    q.traco(nome, tt, x - 330 + k * 330, y - 250, 250, lw=5, d=.9, cor=(G, B, G)[k])
    q.tag(leg, tt + .3, x - 330 + k * 330, y - 60, tam=40, rot=(-1) ** k * 2, ima=(VM, AZ, VD)[k])
q.tag("Dario Amodei · CEO da Anthropic", p(1, "dario", d=-.1), x, y + 120, tam=48, rot=-2, ima=CZ)
q.txt("o que ele disse em *fev/2026*:", p(1, "fevereiro", d=-.3), x, y + 330, tam=60, centro=True, vel=60)
q.lin(p(1, "fevereiro", d=.4), [[x + 250, y + 420], [x + 420, y + 540]], lw=8, seta=True, d=.3, cor=R)
# 2 FALA REAL: Dario no podcast, tela de TV + traços finos do que ele cita
cena(F_FALA, "nas palavras *dele*", 110)
t0 = q.ini[F_FALA] + .05
q.fala("dario", t0, x, y - 70, 800, ini=.5, dur=5.6, moldura="tv", nome="Dario Amodei", cargo="CEO da Anthropic",
       fonte="Podcast Dwarkesh Patel · fev/2026 · dublado pelo YouTube", tf=28, px=50, py=40,
       leg=[(.05, 2.35, "Eu acho plausível que, em 2028,"), (2.35, 5.6, "teremos o verdadeiro país dos gênios num data center.")])
for k, (rel, nome, leg) in enumerate(((1.2, "calendario", "2028"), (4.3, "lampada", "gênios"), (4.9, "servidor", "data center"))):
    q.traco(nome, t0 + rel, x - 330 + k * 330, y + 380, 200, lw=4, d=.8, cor=(R, B, G)[k])
    q.txt(leg, t0 + rel + .3, x - 330 + k * 330, y + 500, tam=46, centro=True, cor=(R, B, G)[k], vel=40)
q.cam(t0 + 1.2, 0, 2, 1.06, d=4.5, dy=-20)
# 3 milhões de cópias, mais que um Nobel
cena(3, "*milhões* de cópias", 116, p(3, "nobel", d=-.5))
q.traco("multidao", p(3, "milhoes", d=-.15), x - 260, y - 250, 420, lw=5, d=1.0)
q.traco("cerebro", p(3, "inteligente", d=-.3), x + 270, y - 250, 320, lw=5, d=1.0, cor=B)
q.car("> UM NOBEL", p(3, "nobel", d=-.1), x + 230, y - 30, tam=56, rot=-5)
q.traco("engrenagem", p(3, "trabalhando", d=-.2), x - 280, y + 230, 260, lw=5, d=.9)
q.tag("ao mesmo tempo", p(3, "mesmo", d=-.2), x - 280, y + 420, tam=44, rot=2, ima=AM)
q.gif("053_robo_filme_exmachina_rosto", p(3, "visao", d=-.1), x + 260, y + 300, 330, rot=-2)
q.txt("ensaio de Amodei, out/2024", p(3, "milhoes", d=.2), x, y + 560, tam=30, centro=True, cor="cinza", vel=60)
# 4 faltam dois anos?
cena(4, "faltam *2 anos*?", 116, p(4, "voce", d=-.3))
q.num(2, p(4, "dois", d=-.15), x - 250, y - 330, suf=" anos", tam=150, cor=R, d=.5)
q.txt("2028 − 2026", p(4, "dois", d=.2), x - 250, y - 140, tam=50, centro=True, cor="cinza")
q.traco("calendario", p(4, "certo", d=-.2), x + 280, y - 260, 300, lw=5, d=1.0, cor=R)
q.gif("049_robo_filme_eu_robo_voce_consegue", p(4, "preparado", d=-.6), x, y + 260, 420, rot=-2, topo="a gente tá pronto?")
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "um *país de gênios*", tam=250)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
