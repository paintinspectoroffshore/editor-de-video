# Gerado por repo_video.py (esteira de repositórios, 09/12/2026). Rode: python padrao01.py previa <slug>
import os, sys, math
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
S = {'slug': 'opencut-editor', 'repo': 'OpenCut-app/OpenCut', 'site': 'https://opencut.app', 'titulo': 'A alternativa aberta ao CapCut', 'nome': 'OpenCut', 'carimbo': 'ABERTO', 'link': 'https://github.com/OpenCut-app/OpenCut', 'destaques': 'CapCut assinatura 100 mil OpenCut', 'pronuncia': 'OpenCut=Ópen Cút; CapCut=Cép Cút; GitHub=Guít rãb', 'falas': ["Editar vídeo sem pagar assinatura nem marca d'água? Esse projeto quer ser o CapCut aberto.", 'O OpenCut é um editor de vídeo de código aberto, que roda no navegador e promete privacidade.', 'Você corta, junta os clipes e coloca texto na linha do tempo. Mas atenção: o projeto ainda está em desenvolvimento.', 'É licença MIT e já tem mais de cem mil estrelas no GitHub, mesmo sendo novo, de dois mil e vinte e cinco.', 'Você trocaria o seu editor por um de código aberto? Comenta OPENCUT que eu te envio o link no direct.'], 'a': [['editar', 'assinatura', 'marca', 'capcut'], ['editor', 'privacidade'], ['desenvolvimento', 'corta'], ['estrelas', 'novo'], ['editor', 'opencut']], 'f': [['corta', 'seta', 'cortar'], ['junta', 'chip', 'juntar'], ['texto', 'cerebro', 'texto']], 't': ['editar *sem* assinatura', 'o *OpenCut*', 'como *funciona*', 'código *aberto*', 'e você?'], 'm': ['243_e_cara_de_dinheiro', '118_engracado_sapo_colorido_gritando', '161_interessante_explosao_mental', '195_rindo_jogador_fazendo_careta'], 'mt': ['assinatura cara', "marca d'água?", 'cem mil estrelas', 'trocaria?'], 'serve': 'editor de vídeo\nno *navegador*', 'chave': 'grátis · em desenvolvimento', 'licenca': 'MIT · código aberto', 'chave_cta': 'OPENCUT', 'pergunta': 'você trocaria\no seu *editor*?', 'revela': 'editor *aberto*', 'legenda': "Editar vídeo sem assinatura nem marca d'água? O OpenCut é um editor de vídeo de código aberto que roda no navegador e quer ser a alternativa ao CapCut. Ainda está em desenvolvimento, mas já tem mais de 100 mil estrelas no GitHub.\n\nVocê trocaria o seu editor por um de código aberto? Comenta OPENCUT que eu te envio o link no direct.\n\n#opencut #capcut #opensource #edicaodevideo #tecnologia", 'estrelas': 100129, 'forks': 10053, 'ano': '2025'}
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
E = "earshot/"
_k = -1
W = S["a"]  # âncoras por cena


def cena(f, titulo, tam=110, meio=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36)
    if f: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)
    if f: q.cam(t + 1.5, r, c, 1.08, dx=-140 * s, dy=-40, d=.5); q.cam(t + 2.9, r, c, 1.08, dx=150 * s, dy=60, d=.5)
    else: q.cam(.9, r, c, 1.2, dx=-200, dy=-60, d=.2); q.cam(1.7, r, c, 1.2, dx=200, dy=40, d=.2); q.cam(2.5, r, c, 1.0, d=.3)


def seta(t, pts, cor=R, lw=7, d=.35): q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True)


def fonte(txt, t): q.txt(txt, t, x, y + 465, tam=28, centro=True, cor="cinza", vel=60)


def elip_num(valor, tam, t, cx, topo, cor=R):
    """número + elipse CENTRADOS no mesmo ponto. O 'numero' ancora (cx, topo) e a altura é ~tam; largura ≈ 0,52·tam por caractere."""
    s = f"{valor:,}".replace(",", ".")
    q.num(valor, t, cx, topo, tam=tam, cor=cor, d=.8)
    rx = len(s) * tam * .26 + 55; ry = tam * .5 + 28
    q.add("elipse", t + 1.0, cx, topo + tam * .5, rx=rx, ry=ry, cor=R if cor != R else "azul", lw=7, d=.4)
    return topo + tam * .5 + ry


# 0 gancho
cena(0, S["t"][0], 100, p(0, W[0][0], d=-.3))
q.imp("p_repo.jpg", .2, x, y - 175, 700, rot=-1)
q.car(S["carimbo"], p(0, W[0][1], d=-.1), x + 220, y + 130, tam=64, rot=-6)
q.tag(S["nome"], p(0, W[0][2], d=-.1), x + 240, y + 300, tam=54, rot=2, ima=AZ)
seta(p(0, W[0][1], d=.2), [[x + 230, y + 195], [x + 235, y + 235]], lw=6, d=.25)
q.gif(S["m"][0], p(0, W[0][3], d=-.2), x - 220, y + 300, 290, rot=-2, topo=S["mt"][0])
q.som(0, E + "boom_grave.wav", .18, dur=.6)
fonte("GitHub · " + S["repo"], p(0, W[0][0], d=.2))

# 1 para que serve
cena(1, S["t"][1], 110, p(1, W[1][1], d=-.3))
q.imp("og.jpg", t + .35, x, y - 190, 640, rot=1)
seta(p(1, W[1][0], d=-.1), [[x, y - 20], [x, y + 40]], lw=7, d=.3)
q.txt(S["serve"], p(1, W[1][0], d=-.1), x, y + 50, tam=62, centro=True)
q.gif(S["m"][1], p(1, W[1][1], d=-.2), x, y + 380, 240, rot=2, topo=S["mt"][1])
q.som(p(1, W[1][0], d=-.1), E + "hit.wav", .12, dur=.5)
fonte("cartão do repositório no GitHub", p(1, W[1][0], d=.3))

# 2 como funciona: 3 passos com seta de fluxo
cena(2, S["t"][2], 110, p(2, W[2][1], d=-.3))
q.imp("p_site.jpg", t + .35, x, y - 250, 560, rot=-1)
for k, (pal, nome, leg) in enumerate(S["f"]):
    xx = x - 360 + k * 360; tt = p(2, pal, d=-.1)
    q.traco(nome, tt, xx, y + 90, 130, lw=4, d=.6, cor=(G, B, R)[k])
    q.txt(leg, tt + .2, xx, y + 190, tam=36, centro=True, vel=50)
    if k: seta(tt - .1, [[xx - 270, y + 90], [xx - 95, y + 90]], cor=B, lw=6, d=.25)
q.tag(S["chave"], p(2, W[2][0], d=-.1), x, y + 380, tam=46, rot=-2, ima=VD)
q.som(p(2, S["f"][0][0], d=-.1), E + "tick.wav", .12, dur=.3)
fonte("site oficial · " + S["site"].split("//")[1].rstrip("/"), p(2, W[2][0], d=.3))

# 3 estrelas (número e elipse centralizados)
cena(3, S["t"][3], 110, p(3, W[3][1], d=-.3))
base = elip_num(S["estrelas"], 170, p(3, W[3][0], d=-.2), x, y - 370)
q.txt("estrelas no *GitHub*", p(3, W[3][0], d=-.1), x, base + 40, tam=54, centro=True)
q.som(p(3, W[3][0], d=-.2), E + "impact.wav", .14, dur=.6)
yy = base + 150
seta(p(3, W[3][1], d=-.4), [[x - 250, base + 80], [x - 250, yy - 25]], lw=6, d=.25)
q.tag(S["licenca"], p(3, W[3][1], d=-.1), x - 250, yy + 30, tam=40, rot=-2, ima=VD)
q.tag(f"{S['forks']:,} forks".replace(",", "."), p(3, W[3][1], d=.3), x - 250, yy + 130, tam=40, rot=2, ima=AZ)
q.tag(f"desde {S['ano']}", p(3, W[3][1], d=.6), x - 250, yy + 230, tam=40, rot=-1, ima=CZ)
q.gif(S["m"][2], p(3, W[3][0], d=.4), x + 250, yy + 180, 320, rot=2, topo=S["mt"][2])
fonte("GitHub · API · 09/12/2026", p(3, W[3][0], d=.3))

# 4 conclusão / pergunta
cena(4, S["t"][4], 100)
q.txt(S["pergunta"], t + .35, x, y - 400, tam=70, centro=True)
q.gif(S["m"][3], p(4, W[4][0], d=-.2), x, y - 10, 380, rot=-1, topo=S["mt"][3])
seta(p(4, W[4][1], d=-.4), [[x, y + 200], [x, y + 290]], lw=7, d=.3)
q.car("COMENTA " + S["chave_cta"], p(4, W[4][1], d=-.1), x, y + 400, tam=(68 if len(S["chave_cta"]) < 9 else 52), rot=-3)
q.som(p(4, W[4][1], d=-.1), E + "sting.wav", .14, dur=.7)

tr = q.ini[5] - .1
q.revela(tr, S["revela"], tam=230)
q.C[-1]["z"] = .32
q.salvar(cta=p(5, "segue", d=-.1), duracaoMax=60.0)
