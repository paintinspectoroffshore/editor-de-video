# Padrão 01 (Quadro), 7 células + revela. Rode da raiz: python 04-Projetos/01-12-2026_financas-actual/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "ACTUAL", 6, 7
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


# 0 quem sabe
cena(0, "quem *sabe* do seu dinheiro?", 92, p(0, "dinheiro", d=-.3))
q.imp("p_celular.jpg", t + .35, x - 190, y - 210, 560, rot=-2, ima=VM)
q.gif("165_interessante_conte_me_mais", p(0, "sabe", d=-.1), x + 320, y - 200, 300, rot=4, topo="seu app")
q.txt("o seu app sabe\n*mais que você*", p(0, "mais", d=-.2), x, y + 170, tam=84, vel=36)
# 1 mensalidade
cena(1, "e ainda *cobra*", 120, p(1, "isso", d=-.4))
q.gif("109_engracado_rosto_esticado", t + .35, x - 230, y - 180, 400, rot=-2, topo="a fatura")
q.car("MENSALIDADE", p(1, "mensalidade", d=-.2), x + 270, y - 300, tam=56, rot=-6)
q.tag("todo mês", p(1, "isso", d=-.3), x + 270, y - 140, tam=56, rot=2, ima=VM)
q.txt("pra saber *da sua vida*", p(1, "isso", d=-.1), x, y + 220, tam=76, vel=36)
# 2 Actual Budget
cena(2, "o contrário: *Actual Budget*", 96, p(2, "estrelas", d=-.6))
q.imp("p_github.jpg", t + .35, x, y - 190, 900, rot=-1.5, ima=VM)
q.tag("código aberto", p(2, "código", d=-.2), x - 250, y + 230, tam=56, rot=-2, ima=VD)
q.tag("gestão financeira", p(2, "gestão", d=-.2), x + 250, y + 230, tam=50, rot=2, ima=AZ)
q.txt("30 mil *estrelas*", p(2, "estrelas", d=-.2), x, y + 380, tam=90, vel=36)
# 3 seus dados
cena(3, "seus dados, *seu aparelho*", 100, p(3, "funciona", d=-.4))
q.imp("p_actual2.jpg", t + .35, x, y - 150, 860, rot=1.5, leg="tela do Actual Budget (exemplo)", tl=26, ima=AZ)
q.tag("fica no seu aparelho", p(3, "aparelho", d=-.3), x - 210, y + 170, tam=46, rot=-2, ima=AZ)
q.tag("criptografia opcional", p(3, "criptografia", d=-.2), x + 230, y + 280, tam=44, rot=2, ima=VD)
q.car("SEM INTERNET", p(3, "internet", d=-.2), x, y + 450, tam=96, rot=-4)
# 4 delivery
cena(4, "pra onde foi o *salário*?", 100, p(4, "fugiu", d=-.4))
q.imp("p_actual.jpg", t + .35, x, y - 180, 820, rot=-1.5, ima=VM)
q.tag("importa o extrato", p(4, "extrato", d=-.2), x - 260, y + 90, tam=46, rot=-2, ima=AZ)
q.tag("separa por categoria", p(4, "categoria", d=-.3), x + 230, y + 90, tam=42, rot=2, ima=VD)
q.imp("p_pizza.jpg", p(4, "spoiler", d=-.2), x - 260, y + 370, 360, rot=-3)
q.car("SPOILER: DELIVERY", p(4, "delivery", d=-.2), x + 195, y + 230, tam=50, rot=-6)
q.gif("218_vergonha_mao_nos_olhos", p(4, "delivery", d=.1), x + 300, y + 400, 260, rot=3)
# 5 gratuito
cena(5, "e o preço?", 120, p(5, "servidor", d=-.4))
q.car("GRÁTIS", t + .35, x, y - 260, tam=150, rot=-5)
q.tag("servidor próprio (opcional)", p(5, "servidor", d=-.3), x, y - 70, tam=52, rot=2, ima=AZ)
q.txt("seus dados,\n*suas regras*", p(5, "próprio", d=-.1), x, y + 150, tam=96, vel=34)
# 6 comenta
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(120, int(1000 / (.8 * len(NOME)))), rot=-3)
q.foto("cel_dm", t + .35, x + 310, y + 150, 300, rot=2)
q.foto("cel_dm2", p(F_COM, "link", d=-.1), x + 310, y + 150, 300, rot=2)
q.txt("o link chega\n*no seu direct*", p(F_COM, "envio", d=-.1), x - 270, y - 120, tam=62, vel=40)
q.gif("185_rindo_rindo_com_a_mao_na_boca", p(F_COM, "link", d=-.2), x - 260, y + 250, 300, rot=-2, topo="adeus, planilha")
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *ACTUAL*", tam=250)
q.C[-1]["z"] = .32
a, b = q.cel(2, 1); q.imp("p_github.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 2); q.imp("p_actual2.jpg", tr + .6, a, b - 150, 820, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
