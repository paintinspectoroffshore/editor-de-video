# Padrão 01. Rode: python padrao01.py previa paperless-ngx
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
F_CTA = 5
M_PROCURA, M_ACHOU, M_NUVEM = "142_medo_sapo_roendo_unhas", "105_robo_danca_robos_dancando_com_cao", "079_robo_ia_robozinho_dando_tchau"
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


# 0 gancho: cadê a certidão?
cena(0, "achou em *3 segundos*?", 110, p(0, "pensar", d=-.4))
q.foto("gaveta", .1, x - 190, y - 170, 500, rot=-2)
q.traco("relogio", .2, x + 320, y - 330, 260, lw=5, d=1.0, cor=R)
q.car("CERTIDÃO?", p(0, "certidao", d=-.1), x + 250, y - 60, tam=62, rot=-6)
q.gif(M_PROCURA, p(0, "filho", d=-.2), x + 230, y + 300, 380, rot=2)
q.tag("se precisou pensar...", p(0, "pensar", d=-.1), x - 190, y + 330, tam=46, rot=-2, ima=VM)
# 1 o que é
cena(1, "conheça o *Paperless-ngx*", 104, p(1, "transforma", d=-.3))
q.imp("p_ssdnodes.jpg", t + .35, x - 40, y - 250, 760, rot=-1.5, leg="SSD Nodes, guia em português, nov/2026", tl=28)
q.car("GRÁTIS", p(1, "gratuito", d=-.1), x + 290, y - 50, tam=70, rot=8)
q.foto("pilha", p(1, "papelada", d=-.1), x - 260, y + 270, 380, rot=-3)
q.traco("seta", p(1, "arquivo", d=-.4), x + 20, y + 260, 160, lw=5, d=.5)
q.tag("arquivo digital", p(1, "digital", d=-.2), x + 250, y + 260, tam=52, rot=2, ima=AZ)
q.tag("código aberto · licença GPL-3.0", p(1, "digital", d=.2), x, y + 470, tam=36)
# 2 lê o texto sozinho
cena(2, "ele *lê* o texto sozinho", 110, p(2, "texto", d=-.2))
q.foto("celular_doc", t + .35, x - 260, y - 120, 330, rot=-2)
q.traco("cerebro", p(2, "le", d=-.1), x + 290, y - 280, 260, lw=5, d=.8, cor=AZ)
q.num(100, p(2, "cem", d=-.25), x + 10, y + 180, pre="+", suf=" idiomas", tam=140, cor=R, d=.4)
q.tag("leitura de texto (OCR)", p(2, "sozinho", d=-.1), x + 230, y - 60, tam=38, rot=3)
q.txt("documentação oficial do Paperless-ngx", p(2, "idiomas", d=.1), x, y + 500, tam=28, centro=True, cor="cinza", vel=60)
# 3 etiquetas e busca
cena(3, "*etiquetas* sozinho", 112, p(3, "digitou", d=-.3))
for k, (w, s) in enumerate((("luz", "conta de luz"), ("receita", "receita"), ("contrato", "contrato"))):
    q.tag(s, p(3, w, d=-.1), x - 250 + (k % 2) * 60, y - 360 + k * 130, tam=62, rot=(-1) ** k * 3, ima=(VM, AZ, VD)[k])
q.tag("buscar: luz", p(3, "digitou", d=-.1), x + 250, y - 250, tam=58, rot=-2, ima=CZ)
q.car("ACHOU!", p(3, "achou", d=-.1), x + 250, y - 60, tam=86, rot=-6)
q.gif(M_ACHOU, p(3, "achou", d=.05), x, y + 300, 400, rot=-2)
# 4 em casa + estrelas
cena(4, "sem *nuvem*", 120, p(4, "quase", d=-.3))
q.imp("notebook.png", t + .35, x - 230, y - 220, 460, rot=-2, leg="tudo no seu computador", tl=28)
q.car("NA SUA CASA", p(4, "computador", d=-.1), x + 240, y - 330, tam=56, rot=6)
q.gif(M_NUVEM, p(4, "nuvem", d=-.1), x + 270, y - 60, 300, rot=3)
q.num(48862, p(4, "quarenta", d=-.2), x, y + 230, suf=" estrelas", tam=118, cor=R, d=.7)
q.txt("no GitHub, conferido em 02/12/2026", p(4, "github", d=.1), x, y + 380, tam=44, centro=True, cor=AZ)
q.txt("fonte: API do GitHub, 02/12/2026", p(4, "github", d=.3), x, y + 560, tam=30, centro=True, cor="cinza", vel=60)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "papel *em ordem*", tam=250)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
