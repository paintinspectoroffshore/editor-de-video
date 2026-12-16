# Padrão 01 (Quadro), 7 células + revela. Rode da raiz: python 04-Projetos/01-12-2026_vigilancia-frigate/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
NOME, F_COM, F_CTA = "FRIGATE", 6, 7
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


# 0 alarme da folha
cena(0, "o alarme da *folha*", 110, p(0, "folha", d=-.4))
q.imp("p_camera.jpg", t + .35, x - 200, y - 230, 540, rot=-2, ima=VM)
q.imp("p_folha.jpg", p(0, "folha", d=-.2), x + 320, y - 230, 340, rot=5)
q.foto("cel_notif", p(0, "apita", d=-.2), x - 330, y + 240, 280, rot=-3)
q.tag("3ª vez hoje", p(0, "folha", d=-.1), x - 20, y + 90, tam=46, rot=3, ima=VM)
q.gif("136_medo_homem_encarando_a_camera", p(0, "folha", d=.1), x + 330, y + 300, 300, rot=3)
# 1 Frigate
cena(1, "*Frigate*: câmera com IA", 96, p(1, "estrelas", d=-.6))
q.imp("p_github.jpg", t + .35, x, y - 190, 900, rot=-1.5, ima=VM)
q.tag("central de câmeras", p(1, "central", d=-.2), x - 230, y + 230, tam=50, rot=-2, ima=AZ)
q.tag("código aberto", p(1, "inteligência", d=-.2), x + 300, y + 230, tam=50, rot=2, ima=VD)
q.txt("com *inteligência artificial*", p(1, "inteligência", d=-.1), x, y + 380, tam=62, vel=40)
# 2 reconhece
cena(2, "ele *reconhece*", 120, p(2, "importa", d=-.5))
q.imp("p_frigate2.jpg", t + .35, x - 160, y - 150, 640, rot=-1.5, leg="detecção do Frigate", tl=26, ima=VM)
for k, w in enumerate(("pessoa", "carro", "cachorro", "gato")):
    q.tag(w, p(2, w, d=-.2), x + 350, y - 360 + k * 115, tam=54, rot=(-1) ** k * 2, ima=(VM, AZ, AM, VD)[k])
q.car("SÓ O QUE IMPORTA", p(2, "importa", d=-.2), x, y + 170, tam=76, rot=-4)
q.gif("019_reacao_nao_me_importo", p(2, "folha", d=-.2), x + 270, y + 400, 300, rot=2, topo="a folha")
q.tag("folha liberada", p(2, "liberada", d=-.2), x - 250, y + 420, tam=56, rot=-2, ima=VD)
# 3 local
cena(3, "*no seu* computador", 110, p(3, "imagens", d=-.3))
q.imp("p_frigate.jpg", t + .35, x, y - 150, 860, rot=1.5, leg="painel do Frigate", tl=26, ima=AZ)
q.txt("nuvem", p(3, "nuvem", d=-.1), x - 260, y + 190, tam=100)
q.add("xis", p(3, "nuvem", d=.25), x - 260, y + 245, s=120, lw=12, d=.2)
q.txt("suas imagens\nficam *com você*", p(3, "imagens", d=-.1), x + 230, y + 190, tam=60, vel=40)
q.car("PRIVACIDADE", p(3, "ninguém", d=-.2), x, y + 450, tam=90, rot=-3)
# 4 sem mensalidade
cena(4, "*sem* mensalidade", 116, p(4, "conversa", d=-.5))
q.num(0, t + .35, x - 240, y - 420, pre="R$ ", suf="/mês", tam=130, cor=R, d=.3)
q.tag("câmeras IP comuns", p(4, "câmeras", d=-.2), x + 290, y - 400, tam=44, rot=2, ima=AZ)
q.tag("+ Home Assistant", p(4, "home", d=-.2), x + 290, y - 280, tam=44, rot=-2, ima=VD)
q.car("SEM ASSINATURA", p(4, "mensalidade", d=.1), x, y - 60, tam=84, rot=-4)
q.gif("144_medo_esponja_na_janela", p(4, "conversa", d=-.2), x - 230, y + 280, 340, rot=-2, topo="o vigia da casa")
q.balao("e não pede\naumento", p(4, "conversa", d=.3), x + 270, y + 230, tam=48, rabo="15%")
q.tag("Frigate+ (modelos extras) é opcional e pago", t + .6, x, y + 550, tam=30)
# 5 evento
cena(5, "busca por *evento*", 110, p(5, "noite", d=-.6))
q.tag("buscar: pessoa", t + .35, x, y - 380, tam=64, rot=-2, ima=AZ)
for k, s in enumerate(("02:14 · pessoa no portão", "02:15 · pessoa no portão", "06:40 · carro na garagem")):
    q.tag(s, p(5, "portão", d=-.3 + k * .3), x, y - 230 + k * 115, tam=48, rot=(-1) ** k * 1.5, ima=(VM, VM, CZ)[k])
q.txt("sem assistir\na *noite inteira*", p(5, "assistir", d=-.2), x, y + 150, tam=84, vel=36)
q.car("ACHOU EM 2 S", p(5, "inteira", d=.1), x, y + 430, tam=80, rot=-4)
# 6 comenta
cena(F_COM, "digite nos *comentários*", 100, p(F_COM, "link", d=-.6))
q.car(NOME, p(F_COM, "comenta", d=.3), x, y - 360, tam=min(120, int(1000 / (.8 * len(NOME)))), rot=-3)
q.foto("cel_com", t + .35, x - 260, y + 190, 320, rot=-2)
q.foto("cel_com2", p(F_COM, "link", d=-.1), x - 260, y + 190, 320, rot=-2)
q.balao("te envio o link\nno direct", p(F_COM, "envio", d=-.1), x + 270, y - 40, tam=50, rabo="15%")
q.lin(p(F_COM, "link", d=.1), [[x + 160, y + 120], [x - 60, y + 130]], lw=9, seta=True, d=.3, cor=R)
# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "comenta *FRIGATE*", tam=250)
q.C[-1]["z"] = .32
a, b = q.cel(2, 1); q.imp("p_github.jpg", tr + .4, a, b - 150, 900, rot=2, ima=VM)
a, b = q.cel(2, 2); q.imp("p_frigate.jpg", tr + .6, a, b - 150, 800, rot=-2, ima=AZ)
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)
