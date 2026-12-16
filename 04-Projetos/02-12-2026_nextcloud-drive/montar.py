# Padrão 01 — Nextcloud: seu próprio Google Drive. Rode: python padrao01.py previa nextcloud-drive
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
F_CTA = 5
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


def img(nome, t, x, y, w, **k):
    """png recortado → foto; jpg (print) → impresso"""
    if os.path.exists(os.path.join(q.F, nome + ".png")): q.foto(nome, t, x, y, w, **k)
    else: q.imp(nome + ".jpg", t, x, y, w, **k)


def fonte(txt, t):
    q.txt(txt, t, x, y + 490, tam=30, centro=True, cor="cinza", vel=60)


# 0 gancho: o Drive lotou
cena(0, "seu *próprio* Google Drive", 100, p(0, "proprio", d=-.3))
img("f_hd", .2, x - 230, y - 200, 460, rot=-3)
q.num(15, .25, x + 260, y - 280, suf=" GB", tam=150, cor=R, d=.6)
q.car("LOTOU", p(0, "lotou", d=-.1), x + 260, y - 80, tam=70, rot=-8)
q.gif("036_desenho_mao_no_rosto_amarelo", p(0, "novo", d=-.1), x - 230, y + 280, 380, rot=2, topo="meu Drive de novo")
q.tag("sem mensalidade", p(0, "mensalidade", d=-.3), x + 260, y + 260, tam=50, rot=3, ima=VD)

# 1 15 GB grátis, depois R$ 9,99
cena(1, "*15 GB* e depois?", 110, p(1, "passou", d=-.2))
img("p_googleone", t + .35, x - 230, y - 90, 500, rot=1)
q.tag("15 GB grátis", p(1, "quinze", d=-.1), x + 260, y - 300, tam=50, rot=-3, ima=AZ)
q.car("R$ 9,99/mês", p(1, "nove", d=-.1), x + 220, y - 100, tam=60, rot=-6)
q.txt("por *100 GB*", p(1, "cem", d=-.1), x + 260, y + 40, tam=56, centro=True)
q.gif("048_classico_desenho_antigo_careta", p(1, "mes", d=-.2), x + 100, y + 340, 340, topo="todo mês?", rot=-2)
fonte("Google One · planos no Brasil · dez/2026", p(1, "quinze", d=.2))

# 2 o que é o Nextcloud
cena(2, "o *Nextcloud*", 120, p(2, "contatos", d=-.3))
img("logo_nextcloud", t + .35, x - 250, y - 290, 380)
img("f_servidor", p(2, "computador", d=-.1), x + 260, y - 200, 290, rot=3)
q.tag("no seu PC ou servidor", p(2, "servidor", d=-.1), x + 260, y + 50, tam=36, rot=-2, ima=CZ)
for k, (w, nome, leg) in enumerate((("arquivos", "seta", "arquivos"), ("agenda", "calendario", "agenda"),
                                     ("contatos", "pessoa", "contatos"), ("videochamada", "globo", "vídeo"),
                                     ("documentos", "lampada", "documentos"), ("celular", "chip", "app no celular"))):
    tt = p(2, w, d=-.1); xx = x - 340 + (k % 3) * 340; yy = y + 150 + (k // 3) * 180
    q.traco(nome, tt, xx, yy, 150, lw=4, d=.6, cor=(G, B, R)[k % 3])
    q.txt(leg, tt + .2, xx, yy + 95, tam=40, centro=True, vel=50)
fonte("IONOS Guia Digital · nov/2025", p(2, "nextcloud", d=.2))

# 3 grátis, 37 mil estrelas, Alemanha
cena(3, "*grátis* e aberto", 116, p(3, "alemanha", d=-.3))
q.num(37698, p(3, "trinta", d=-.1), x, y - 340, tam=130, cor=AM, d=.8)
q.txt("estrelas no *GitHub*", p(3, "estrelas", d=-.1), x, y - 200, tam=44, centro=True)
q.tag("código aberto · AGPL", p(3, "codigo", d=-.1), x, y - 90, tam=36, rot=2, ima=VD)
img("f_alemanha", p(3, "alemanha", d=-.1), x - 240, y + 250, 420, rot=2)
q.tag("Microsoft", p(3, "microsoft", d=-.1), x + 250, y + 140, tam=54, rot=-3, ima=CZ, risca=p(3, "microsoft", d=.4))
q.car("30 mil PCs", p(3, "computadores", d=-.4), x + 250, y + 330, tam=62, rot=-5)
fonte("GitHub dez/2026 · The Register abr/2024", p(3, "github", d=.1))

# 4 seus arquivos com você
cena(4, "seus arquivos, *com você*", 100)
img("p_olhar", t + .35, x, y - 130, 680, rot=-1)
q.traco("servidor", p(4, "voce", d=-.1), x - 250, y + 250, 260, lw=5, d=.8, cor=B)
q.tag("dados com você", p(4, "voce", d=.1), x - 250, y + 430, tam=44, rot=-2, ima=VD)
q.gif("005_reacao_colegas_rindo_notebook", p(4, "empresa", d=-.3), x + 250, y + 290, 360, rot=2)
fonte("Olhar Digital · jun/2025", p(4, "arquivos", d=.2))

# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "seu *próprio* Drive", tam=250)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
